// Vercel serverless function: sends one question to a Lyzr agent.
// The keys are read from Vercel environment variables. They never go in the page or in chat.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Use POST.' });
    return;
  }

  const apiKey = process.env.LYZR_API_KEY;
  const agentId = process.env.LYZR_AGENT_ID;
  if (!apiKey || !agentId) {
    res.status(500).json({ error: 'Chat is not set up yet.' });
    return;
  }

  const body = req.body || {};
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 2000) {
    res.status(400).json({ error: 'Type a question of up to 2,000 characters.' });
    return;
  }

  try {
    const upstream = await fetch('https://agent-prod.studio.lyzr.ai/v3/inference/chat/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({
        user_id: process.env.LYZR_USER_ID || 'campaign-planner-user',
        agent_id: agentId,
        session_id: String(body.sessionId || 'web-session').slice(0, 100),
        message,
      }),
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      res.status(502).json({ error: 'The chat service did not reply. Try again.' });
      return;
    }

    // Assumption: the reply text is in data.response. Check this on the first live test.
    const reply = data.response || data.message || '';
    res.status(200).json({ reply: reply || 'The assistant returned an empty reply.' });
  } catch (err) {
    res.status(502).json({ error: 'The chat service could not be reached. Try again.' });
  }
}
