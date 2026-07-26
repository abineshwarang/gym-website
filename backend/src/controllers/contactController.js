const { saveContact, getContacts } = require('../models/Contact');
const sendEmail = require('../utils/sendEmail');

// @desc    Submit Contact Form
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res) => {
    try {
        let { name, phone, email, message } = req.body;

        // Validation
        if (!name || !phone || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields (name, phone, email, message) are required.'
            });
        }

        name = name.trim();
        phone = phone.trim();
        email = email.trim();
        message = message.trim();

        // Phone Format Validation (7 to 15 digits/symbols)
        const phoneRegex = /^[0-9+\s\-()]{7,15}$/;
        if (!phoneRegex.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid phone number (at least 7 to 10 digits).'
            });
        }

        // Basic Email Format Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email address.'
            });
        }

        // 1. Save contact message into Database
        const savedContact = await saveContact({ name, phone, email, message });
        console.log(`[Contact Controller] Saved contact entry to Database for ${name}`);

        // 2. Send Email Notification via Nodemailer
        let emailResult = { success: false };
        try {
            emailResult = await sendEmail({ name, phone, email, message });
        } catch (emailErr) {
            console.error('[Nodemailer Error] Could not send email:', emailErr.message);
            // We still return success for DB saving, but mention email status
        }

        return res.status(201).json({
            success: true,
            message: 'Your message has been received! We will contact you soon.',
            data: savedContact,
            emailSent: emailResult.success
        });
    } catch (error) {
        console.error('[Contact Controller Error]:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error while processing your message. Please try again later.'
        });
    }
};

// @desc    Get all contact inquiries (Admin)
// @route   GET /api/contact
// @access  Public / Admin
const fetchContacts = async (req, res) => {
    try {
        const contacts = await getContacts();
        return res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        console.error('[Fetch Contacts Error]:', error);
        return res.status(500).json({
            success: false,
            message: 'Server error while fetching contacts.'
        });
    }
};

module.exports = { submitContact, fetchContacts };
