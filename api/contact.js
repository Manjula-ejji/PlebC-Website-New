const nodemailer = require('nodemailer');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIST(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(date);
  const get = t => (parts.find(p => p.type === t) || {}).value || '';
  return `${get('day')} ${get('month')} ${get('year')}, ${get('hour')}:${get('minute')}:${get('second')} ${get('dayPeriod').toLowerCase()} (IST)`;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, msg } = req.body || {};
  if (!name || !String(name).trim() || !email || !String(email).trim() || !msg || !String(msg).trim()) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const cleanName = String(name).trim();
    const cleanPhone = phone ? String(phone).trim() : 'Not provided';
    const cleanEmail = String(email).trim();
    const cleanMsg = String(msg).trim();
    const istTime = formatIST(new Date());

    const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 12px;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">
    <tr>
      <td style="background:#5b2d90;padding:20px 24px;">
        <h1 style="margin:0;font-size:18px;line-height:1.4;font-weight:700;color:#ffffff;">New Contact Form Submission &ndash; PlebC Website</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">A visitor submitted a new message through the PlebC website contact form.</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:22px;font-size:14px;line-height:1.6;">
          <tr>
            <td style="padding:6px 12px 6px 0;font-weight:700;color:#374151;width:140px;vertical-align:top;">Visitor Name:</td>
            <td style="padding:6px 0;color:#111827;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding:6px 12px 6px 0;font-weight:700;color:#374151;vertical-align:top;">Phone Number:</td>
            <td style="padding:6px 0;color:#111827;">${escapeHtml(cleanPhone)}</td>
          </tr>
          <tr>
            <td style="padding:6px 12px 6px 0;font-weight:700;color:#374151;vertical-align:top;">Email Address:</td>
            <td style="padding:6px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color:#5b2d90;text-decoration:underline;">${escapeHtml(cleanEmail)}</a></td>
          </tr>
          <tr>
            <td style="padding:6px 12px 6px 0;font-weight:700;color:#374151;vertical-align:top;">Date &amp; Time:</td>
            <td style="padding:6px 0;color:#111827;">${escapeHtml(istTime)}</td>
          </tr>
        </table>
        <div style="background:#f5f2fa;border-left:3px solid #5b2d90;border-radius:8px;padding:16px 18px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:.08em;color:#5b2d90;text-transform:uppercase;margin-bottom:8px;">MESSAGE</div>
          <div style="font-size:14px;line-height:1.6;color:#111827;">${escapeHtml(cleanMsg).replace(/\r?\n/g, '<br>')}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>`;

    await transporter.sendMail({
      from: `"PlebC Website" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_TO || 'plebcinnovations@gmail.com',
      replyTo: cleanEmail,
      subject: 'New Contact Form Submission – PlebC Website',
      text: [
        'A visitor submitted a new message through the PlebC website contact form.',
        '',
        `Visitor Name: ${cleanName}`,
        `Phone Number: ${cleanPhone}`,
        `Email Address: ${cleanEmail}`,
        `Date & Time: ${istTime}`,
        '',
        'MESSAGE:',
        cleanMsg,
      ].join('\n'),
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact email error:', err);
    return res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
};
