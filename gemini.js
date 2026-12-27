export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY environment variable in Vercel.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const prompt = (body.prompt || '').trim();
    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt.' });
    }

    const model = body.model || 'gemini-2.5-flash';
    const payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    };
    if (body.systemInstruction) {
      payload.systemInstruction = { parts: [{ text: String(body.systemInstruction) }] };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const gemRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await gemRes.json().catch(() => ({ error: 'Invalid JSON from Gemini API' }));
    return res.status(gemRes.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Server error calling Gemini API.' });
  }
}
