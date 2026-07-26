const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const { connectDB } = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Helper to ensure assets are copied into frontend/src/assets
function ensureFrontendAssets() {
    const srcAssets = path.join(__dirname, '../../src/assets');
    const destAssets = path.join(__dirname, '../../frontend/src/assets');

    function copyRecursive(src, dest) {
        if (!fs.existsSync(src)) return;
        if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
        const items = fs.readdirSync(src);
        items.forEach(item => {
            const sPath = path.join(src, item);
            const dPath = path.join(dest, item);
            if (fs.lstatSync(sPath).isDirectory()) {
                copyRecursive(sPath, dPath);
            } else if (!fs.existsSync(dPath)) {
                fs.copyFileSync(sPath, dPath);
            }
        });
    }

    try {
        copyRecursive(srcAssets, destAssets);
        console.log('[Assets] Frontend assets synchronized successfully.');
    } catch (err) {
        console.error('[Assets Warning] Asset copy note:', err.message);
    }
}

// Sync assets
ensureFrontendAssets();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/contact', contactRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/contact', contactRoutes);

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: '🏋️ Grand Fitness Backend API is running smoothly!',
        timestamp: new Date()
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n🚀 Grand Fitness Backend Server running on http://localhost:${PORT}`);
    console.log(`📬 Contact API Endpoint: http://localhost:${PORT}/api/contact\n`);
});
