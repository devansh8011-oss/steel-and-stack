// Serverless function for Vercel / Netlify / Node hosting
// Proxies Cortex AI chat requests to Groq Cloud securely so the API key is NEVER exposed to browsers.

import { CORTEX_SYSTEM_PROMPT, CORTEX_CONTACT_LINE } from './_cortexPrompt';

const CANDIDATE_MODELS = [
  'qwen/qwen3.8-27b',
  'openai/gpt-oss-20b',
  'openai/gpt-oss-120b',
  'llama-3.3-70b-versatile',
  'llama-3.1-8b-instant',
];

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Support both server-side GROQ_API_KEY and legacy VITE_GROQ_API_KEY
  const apiKey = (process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY)?.trim();

  if (!apiKey || apiKey === 'your_groq_api_key_here' || apiKey.length < 10) {
    return res.status(503).json({ error: 'Server GROQ_API_KEY is not configured' });
  }

  try {
    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid or missing messages array' });
    }

    // Keep context concise: latest 8 messages, limit message length to prevent abuse
    const recentMessages = messages.slice(-8).map((m: any) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 3000),
    }));

    const configuredModel = (process.env.GROQ_MODEL || process.env.VITE_GROQ_MODEL)?.trim();
    const modelsToTry = [
      ...(configuredModel ? [configuredModel] : []),
      ...CANDIDATE_MODELS,
    ];
    const uniqueModels = Array.from(new Set(modelsToTry));

    let reply = '';
    let lastError = '';

    for (const model of uniqueModels) {
      try {
        const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: CORTEX_SYSTEM_PROMPT },
              ...recentMessages,
            ],
            temperature: 0.4,
            max_tokens: 500,
          }),
        });

        if (groqResponse.ok) {
          const data = await groqResponse.json();
          reply = data.choices?.[0]?.message?.content?.trim() || '';
          if (reply) break;
        } else {
          const errData = await groqResponse.json().catch(() => ({}));
          lastError = errData?.error?.message || `Groq responded with HTTP ${groqResponse.status}`;
        }
      } catch (err: any) {
        lastError = err?.message || 'Error calling Groq API';
      }
    }

    if (!reply) {
      return res.status(502).json({ error: lastError || 'All AI models failed to return a response' });
    }

    // Make sure the visitor always has a way to reach the team
    const lower = reply.toLowerCase();
    if (!lower.includes('contact@steelandstack.com') && !lower.includes('contact form') && !lower.includes('contact section')) {
      reply += `\n\n${CORTEX_CONTACT_LINE}`;
    }

    return res.status(200).json({ reply });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
