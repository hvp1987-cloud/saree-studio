const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// POST /analyse — receives image, calls Anthropic, returns saree description
app.post('/analyse', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'ANTHROPIC_API_KEY not set in environment' });

  const base64 = req.file.buffer.toString('base64');
  const mediaType = req.file.mimetype || 'image/jpeg';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: mediaType, data: base64 }
            },
            {
              type: 'text',
              text: `You are an expert in Indian textiles. Look at this saree image carefully and produce a hyper-specific garment description optimised for AI video generation text prompts. Cover every visible detail:
- Primary colour(s) of the body fabric
- Fabric type/texture (silk, cotton, georgette, chanderi etc — infer from sheen and drape)
- Border: width, colour, pattern, motifs (temple, geometric, floral etc)
- Body patterns/butis: size, density, placement, motifs
- Pallu: colour, pattern, motifs
- Zari/embroidery: colour (gold, silver, copper), density, style
- Any contrast colours in threadwork
- Overall style feel (bridal, festive, casual, classical)

Return ONLY one flowing paragraph of 80–120 words. No bullet points, no preamble, no title. Be extremely specific with colours and motifs. Ready to paste directly into a video AI prompt.`
            }
          ]
        }]
      })
    });

    const data = await response.json();
    if (data.content && data.content[0] && data.content[0].text) {
      res.json({ description: data.content[0].text.trim() });
    } else {
      console.error('Anthropic error:', data);
      res.status(500).json({ error: 'Could not analyse image', detail: data });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Saree Studio running on http://localhost:${PORT}`));
