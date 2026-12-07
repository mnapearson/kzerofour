exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: '{"error":"method"}' };
  let data; try { data = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400, body: '{"error":"bad request"}' }; }
  if (data.company) return { statusCode: 200, body: '{"ok":true}' }; // honeypot
  const email = (data.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { statusCode: 422, body: '{"error":"invalid email"}' };
  const key = process.env.MAILERLITE_API_KEY;
  if (!key) return { statusCode: 500, body: '{"error":"not configured"}' };
  try {
    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { 'Content-Type':'application/json','Accept':'application/json','Authorization':`Bearer ${key}` },
      body: JSON.stringify({ email, groups: ['206206620783347674'] })
    });
    return res.ok ? { statusCode: 200, body: '{"ok":true}' } : { statusCode: 502, body: '{"error":"subscribe failed"}' };
  } catch { return { statusCode: 502, body: '{"error":"network"}' }; }
};
