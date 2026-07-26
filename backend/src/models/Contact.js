const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { getIsMongoConnected } = require('../config/db');

// Define Mongoose Schema for MongoDB
const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true
    },
    message: {
        type: String,
        required: [true, 'Message is required']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const MongoContact = mongoose.model('Contact', contactSchema);

// File-backed Local Database helper (d:/gym-website/backend/data/contacts.json)
const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'contacts.json');

const ensureFileStore = () => {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([]), 'utf8');
    }
};

const saveContact = async (contactData) => {
    if (getIsMongoConnected()) {
        const contact = new MongoContact(contactData);
        return await contact.save();
    } else {
        ensureFileStore();
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const list = JSON.parse(raw || '[]');
        const newContact = {
            id: Date.now().toString(),
            ...contactData,
            createdAt: new Date().toISOString()
        };
        list.push(newContact);
        fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
        return newContact;
    }
};

const getContacts = async () => {
    if (getIsMongoConnected()) {
        return await MongoContact.find().sort({ createdAt: -1 });
    } else {
        ensureFileStore();
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(raw || '[]');
    }
};

module.exports = { MongoContact, saveContact, getContacts };
