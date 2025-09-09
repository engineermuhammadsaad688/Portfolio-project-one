require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch'); // or global fetch in newer node
const app = express();
app.use(express.json());

app.post('/api/verify-recaptcha', async (req, res) => {
  const token = req.body.token;
  if (!token) return res.status(400).json({ success: false, message: "No token" });

  const secret = process.env.RECAPTCHA_SECRET; // apni secret key yahan rakho

  try {
    const params = new URLSearchParams();
    params.append('secret', secret);
    params.append('response', token);

    const r = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      body: params
    });

    const data = await r.json();

    // data: { success: boolean, score?: number, action?: string, challenge_ts, hostname, ... }
    if (data.success) {
      // Agar aap additional checks chahein: hostname match, action, etc.
      return res.json({ success: true, ...data });
    } else {
      return res.status(400).json({ success: false, ...data });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
