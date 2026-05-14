const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productsRoute');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();

// Security & Utility Middlewares
app.use(cors()); // Allows your future frontend to talk to this backend
app.use(helmet()); // Adds security headers
app.use(express.json()); // Parses incoming JSON data

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

// A simple test route
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Sahara Backend is running in JavaScript! 🚀' });
});

// Start Server and Connect to Database
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const startServer = async () => {
    try {
        // 1. Connect to MongoDB
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB successfully');

        // 2. Start listening for HTTP requests
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Error starting server:', error);
        process.exit(1); // Stop the app if we can't connect to the DB
    }
};

startServer();
