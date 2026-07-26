const nodemailer = require('nodemailer');

const sendEmail = async ({ name, phone, email, message }) => {
    const adminEmail = process.env.ADMIN_EMAIL || 'amgabinesh@gmail.com';
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #ffd700; padding: 20px; text-align: center;">
            <h2 style="margin: 0; color: #000;">🏋️ Grand Fitness - New Contact Form Submission</h2>
        </div>
        <div style="padding: 20px; background-color: #ffffff;">
            <p style="font-size: 16px; color: #333;">You have received a new inquiry from your website contact form:</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                <tr style="border-bottom: 1px solid #eeeeee;">
                    <td style="padding: 10px; font-weight: bold; width: 120px; color: #555;">Name:</td>
                    <td style="padding: 10px; color: #333;">${name}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eeeeee;">
                    <td style="padding: 10px; font-weight: bold; color: #555;">Phone:</td>
                    <td style="padding: 10px; color: #333;"><a href="tel:${phone}" style="color: #007bff; text-decoration: none;">${phone}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #eeeeee;">
                    <td style="padding: 10px; font-weight: bold; color: #555;">Email:</td>
                    <td style="padding: 10px; color: #333;"><a href="mailto:${email}" style="color: #007bff; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                    <td style="padding: 10px; font-weight: bold; color: #555; vertical-align: top;">Message:</td>
                    <td style="padding: 10px; color: #333; line-height: 1.5;">${message}</td>
                </tr>
            </table>
        </div>
        <div style="background-color: #222222; padding: 15px; text-align: center; color: #aaaaaa; font-size: 12px;">
            <p style="margin: 0;">Grand Fitness Gym Website Notification System</p>
        </div>
    </div>
    `;

    // Check if SMTP user credentials are configured
    if (!emailUser || emailUser === 'your_email@gmail.com' || emailPass === 'your_app_password') {
        console.log(`\n================= 📧 EMAIL SIMULATION (NO SMTP CONFIGURED) =================`);
        console.log(`To: ${adminEmail}`);
        console.log(`Subject: 🏋️ New Contact Message from ${name}`);
        console.log(`From User: ${email} | Phone: ${phone}`);
        console.log(`Message Content:\n${message}`);
        console.log(`============================================================================\n`);
        return { simulated: true, success: true };
    }

    // Configure Nodemailer Transporter
    const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
            user: emailUser,
            pass: emailPass
        }
    });

    const mailOptions = {
        from: `"${name} via Grand Fitness" <${emailUser}>`,
        to: adminEmail,
        replyTo: email,
        subject: `🏋️ New Inquiry from ${name} (${phone})`,
        html: htmlContent
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[Nodemailer] Email sent successfully! MessageId: ${info.messageId}`);
    return { simulated: false, success: true, messageId: info.messageId };
};

module.exports = sendEmail;
