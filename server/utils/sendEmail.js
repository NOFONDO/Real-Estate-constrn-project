const nodemailer = require('nodemailer');

// Sends an email notification. Silently no-ops if mail env vars aren't configured,
// so the enquiry flow never breaks just because email hasn't been set up yet.
const sendEmail = async ({ subject, text, html }) => {
  if (!process.env.MAIL_HOST || !process.env.MAIL_USER || !process.env.CONTACT_EMAIL) {
    console.log('[sendEmail] Mail not configured - skipping email notification.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 587,
    secure: Number(process.env.MAIL_PORT) === 465,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASSWORD },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.MAIL_USER,
    to: process.env.CONTACT_EMAIL,
    subject,
    text,
    html,
  });
};

module.exports = sendEmail;
