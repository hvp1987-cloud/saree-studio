# 🥻 Saree Video Prompt Studio

AI-powered video prompt generator for saree businesses.  
Upload a saree image → AI analyses it → get ready-to-use video prompts for Gemini Veo 3, Kling AI, Pika Labs, Runway, and Luma.

---

## ⚡ Quick Setup (5 minutes)

### 1. Install Node.js
Download from https://nodejs.org (version 18 or above)

### 2. Get your Anthropic API Key
Go to https://console.anthropic.com → API Keys → Create new key

### 3. Install & run
```bash
# In the saree-studio folder:
npm install

# Set your API key (Mac/Linux):
export ANTHROPIC_API_KEY=sk-ant-your-key-here

# Set your API key (Windows):
set ANTHROPIC_API_KEY=sk-ant-your-key-here

# Start the server:
npm start
```

### 4. Open in browser
Visit: http://localhost:3000

---

## 🌐 Deploy for clients (free options)

### Option A — Railway (recommended, free tier)
1. Go to railway.app and sign up free
2. Click "New Project" → "Deploy from GitHub repo"
3. Push this folder to a GitHub repo first
4. In Railway: add environment variable `ANTHROPIC_API_KEY` = your key
5. Railway gives you a public URL to share with clients

### Option B — Render (free tier)
1. Go to render.com → "New Web Service"
2. Connect your GitHub repo
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variable `ANTHROPIC_API_KEY`
6. Deploy — you get a public URL

### Option C — Run locally and share with ngrok
```bash
# Install ngrok from ngrok.com
npm start
# In another terminal:
ngrok http 3000
# Share the https://xxxx.ngrok.io URL with your client
```

---

## 📁 Project structure
```
saree-studio/
├── server.js          ← Node.js backend (handles API calls)
├── package.json       ← Dependencies
├── public/
│   └── index.html     ← Complete frontend UI
└── README.md
```

---

## 💡 How it works
1. Client uploads saree image
2. Backend sends image to Claude AI (vision)
3. Claude returns a hyper-specific textile description
4. Frontend builds a complete video generation prompt using that description + scene settings
5. Client copies the prompt into Gemini Veo 3 / Kling / Pika / Runway / Luma

---

## 🔑 Environment variables
| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key (required) |
| `PORT` | Server port (default: 3000) |
