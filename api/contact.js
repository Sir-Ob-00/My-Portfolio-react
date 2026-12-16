const recentSubmissions = new Map();

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  const body = request.body || {};
  const { name, email, category, subject, message, website } = body;
  const clean = (value) => typeof value === 'string' ? value.trim() : '';

  if (clean(website)) return response.status(400).json({ error: 'Unable to accept this submission.' });
  if (clean(name).length < 2 || clean(name).length > 100) return response.status(400).json({ error: 'Please enter a valid name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(email)) || clean(email).length > 254) return response.status(400).json({ error: 'Please enter a valid email address.' });
  if (clean(subject).length < 3 || clean(subject).length > 200) return response.status(400).json({ error: 'Please enter a valid subject.' });
  if (clean(message).length < 10 || clean(message).length > 5000) return response.status(400).json({ error: 'Please enter a message between 10 and 5000 characters.' });

  const ip = request.headers['x-forwarded-for']?.split(',')[0]?.trim() || request.headers['x-real-ip'] || 'unknown';
  const now = Date.now();
  const rateKey = `${ip}:${clean(email).toLowerCase()}`;
  const previous = recentSubmissions.get(rateKey);
  if (previous && now - previous < 60_000) return response.status(429).json({ error: 'Please wait a minute before sending another message.' });
  recentSubmissions.set(rateKey, now);
  for (const [key, timestamp] of recentSubmissions) if (now - timestamp > 5 * 60_000) recentSubmissions.delete(key);

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !toEmail || !fromEmail) return response.status(503).json({ error: 'Email delivery is not configured. Please contact Owusu directly by email.' });

  const payload = {
    from: fromEmail,
    to: [toEmail],
    reply_to: clean(email),
    subject: `[Portfolio] ${clean(subject)}`,
    text: `Name: ${clean(name)}\nEmail: ${clean(email)}\nCategory: ${clean(category) || 'General Enquiry'}\n\n${clean(message)}`
  };

  try {
    const provider = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!provider.ok) {
      const detail = await provider.text();
      console.error('Resend rejected contact email', provider.status, detail);
      return response.status(502).json({ error: 'The email provider could not accept the message. Please try again later.' });
    }
  } catch (error) {
    console.error('Contact email delivery failed', error);
    return response.status(502).json({ error: 'The email provider could not accept the message. Please try again later.' });
  }

  return response.status(200).json({ accepted: true });
}
