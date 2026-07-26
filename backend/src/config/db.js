const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

let isMongoConnected = false;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/grand_fitness_db', {
            serverSelectionTimeoutMS: 3000 // Quick timeout if MongoDB is not running locally
        });
        isMongoConnected = true;
        console.log(`[Database] MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        isMongoConnected = false;
        console.log(`[Database Note] Local MongoDB server not detected (${error.message}).`);
        console.log(`[Database] Activated file-backed local Database storage fallback: backend/data/contacts.json`);
    }
};

const getIsMongoConnected = () => isMongoConnected;

module.exports = { connectDB, getIsMongoConnected };
