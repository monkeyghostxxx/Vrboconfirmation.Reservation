export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, numero } = req.body || {};

  const ip = req.headers['x-forwarded-for']?.split(',')[0] || 
             req.headers['x-real-ip'] || 
             req.socket?.remoteAddress || 
             'IP desconocida';

  const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;

  if (!TELEGRAM_TOKEN || !CHAT_ID) {
    return res.status(500).json({ ok: false });
  }

  let mensaje = '';

  if (email) {
    mensaje = `📧 Nuevo email\n\nEmail: ${email}\nIP: ${ip}`;
  } else if (numero && /^\d{6}$/.test(numero)) {
    mensaje = `🔢 Nuevo código de 6 dígitos\n\nCódigo: ${numero}\nIP: ${ip}`;
  } else {
    return res.status(400).json({ ok: false, error: 'Datos inválidos' });
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: mensaje
      })
    });

    const data = await response.json();
    return res.status(data.ok ? 200 : 500).json({ ok: data.ok });
  } catch (error) {
    return res.status(500).json({ ok: false });
  }
}
