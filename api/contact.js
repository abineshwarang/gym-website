const sendEmail = require('../backend/src/utils/sendEmail');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  try {
    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    let { name, phone, email, message } = body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, phone, email, message) are required.',
      });
    }

    name = String(name).trim();
    phone = String(phone).trim();
    email = String(email).trim();
    message = String(message).trim();

    const phoneRegex = /^[0-9+\s\-()]{7,15}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid phone number (at least 7 to 10 digits).',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    let emailResult = { success: false };
    try {
      emailResult = await sendEmail({ name, phone, email, message });
    } catch (emailErr) {
      console.error('[Nodemailer Error] Could not send email:', emailErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Your message has been received! We will contact you soon.',
      data: {
        id: Date.now().toString(),
        name,
        phone,
        email,
        message,
        createdAt: new Date().toISOString(),
      },
      emailSent: Boolean(emailResult && emailResult.success),
    });
  } catch (error) {
    console.error('[Vercel Contact API Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while processing your message. Please try again later.',
    });
  }
};
