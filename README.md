# 🏋️ Grand Fitness Gym Website - Full Stack Application

This project contains a separate **Frontend** (React + Bootstrap) and **Backend** (Node.js + Express + Database + Nodemailer).

---

## 📁 Directory Structure
```
gym-website/
├── frontend/             # Dedicated React Frontend
│   ├── src/
│   │   ├── api/api.js    # API connector pointing to backend (port 5000)
│   │   ├── components/   # React components (Contact, Navbar, Hero, etc.)
│   │   ├── styles/       # CSS styling
│   │   └── assets/       # Gym images and branding
│   ├── public/
│   └── package.json
├── backend/              # Dedicated Node.js Express Backend
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js     # Database Connection (MongoDB + JSON/SQLite Fallback)
│   │   ├── controllers/
│   │   │   └── contactController.js # Contact form submission logic
│   │   ├── models/
│   │   │   └── Contact.js# Contact Data Model (Schema & DB persistence)
│   │   ├── routes/
│   │   │   └── contactRoutes.js     # API endpoints (/api/contact)
│   │   ├── utils/
│   │   │   └── sendEmail.js # Nodemailer HTML Email Notification Utility
│   │   └── server.js     # Express App Entry Point
│   ├── data/             # Local database storage fallback
│   ├── package.json
│   ├── .env
│   └── .env.example
├── setup.js              # Automatic asset sync script
├── package.json          # Root package.json
└── README.md
```

---

## 🚀 Quick Start Guide

### 1️⃣ Start the Backend Server
```bash
cd backend
npm install
npm start
```
The backend server will run on **`http://localhost:5000`**.

### 2️⃣ Start the Frontend Application
Open a new terminal window:
```bash
cd frontend
npm install
npm start
```
The React frontend application will launch on **`http://localhost:3000`**.

---

## 🗄️ Database Connection
The backend is configured to connect to **MongoDB** via Mongoose:
- **MongoDB URI**: `mongodb://127.0.0.1:27017/grand_fitness_db` (configurable in `backend/.env`).
- **Automatic Fallback**: If MongoDB is not running locally, the backend automatically uses a local file-backed database (`backend/data/contacts.json`), so messages are saved even without running a local MongoDB service!

---

## 📧 Email Setup (Nodemailer)
When a user submits the Contact Form, the backend saves the entry to the Database AND dispatches an email notification.

### To receive real emails in your inbox:
1. Open `backend/.env`.
2. Enter your email and App Password:
```env
ADMIN_EMAIL=your_gym_owner_email@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=your_sending_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```
*(Note: For Gmail, generate an **App Password** from your Google Account -> Security settings).*

---

## 🧪 Testing Contact Form Submission
1. Open the website in browser: `http://localhost:3000/contact`
2. Fill in Name, Phone, Email, and Message.
3. Click **Send Message**.
4. You will see a success notification: "Your message has been sent to our team and saved!"
5. Check backend terminal logs and database records.

---

## 🛠️ API Endpoints
- `POST /api/contact` -> Submit contact form (`name`, `phone`, `email`, `message`)
- `GET /api/contact` -> Fetch all contact submissions from Database
