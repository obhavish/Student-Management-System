const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Replace with your MongoDB Atlas URI or local string
        await mongoose.connect('mongodb://127.0.0.1:27017/student_mgmt');
        console.log('✅ MongoDB Connected...');
    } catch (err) {
        console.error('❌ Connection Error:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;