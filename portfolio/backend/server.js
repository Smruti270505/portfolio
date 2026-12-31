const express = require('express');
const path = require('path');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '../frontend')));

const hits = new Map(); // IP -> times of recent messages

app.post('/api/contact', async (req, res) => {
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ ok: true }); // hidden field: only bots fill it
  const valid = [name, email, message].every(v => typeof v === 'string' && v.trim())
    && name.length <= 100 && message.length <= 3000 && email.length <= 200
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!valid) return res.status(400).json({ error: 'Check your details.' });

  const recent = (hits.get(req.ip) || []).filter(t => Date.now() - t < 3600000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many messages.' });
  hits.set(req.ip, [...recent, Date.now()]);

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Portfolio <onboarding@resend.dev>',
        to: [process.env.CONTACT_EMAIL],
        reply_to: email,
        subject: 'New message from your portfolio',
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })
    });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    res.json({ ok: true });
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: 'Could not send.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Portfolio running on http://localhost:${port}`));
