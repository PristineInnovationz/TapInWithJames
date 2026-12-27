# Tap In With James — Vercel Ready (v10.9-v18)

Zero-CORS deployment for Vercel using a same-origin serverless function (`/api/gemini`).

## Deploy to Vercel
1. Upload/push all files from this ZIP (including `api/gemini.js` and `vercel.json`) to your GitHub repo.
2. Go to Vercel → Add New Project → Import your repo (leave Framework Preset as **Other**).
3. In Vercel → **Settings → Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: *(your Google AI Studio Gemini API key)*
4. Deploy. Open your `.vercel.app` URL and test **Social Media & Reels Studio → Generate Content With Gemini** or **AI Ops → Ask Live Gemini**.
