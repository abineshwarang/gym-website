const express = require('express');
const router = express.Router();
const { submitContact, fetchContacts } = require('../controllers/contactController');

// Route for submitting contact form
router.post('/', submitContact);

// Route for fetching all contact inquiries
router.get('/', fetchContacts);

module.exports = router;
