const express = require('express');
const session = require('express-session');
const path = require('path');
const connectDB = require('./config/db'); // Points to your MongoDB connection
const app = express();

// 1. Connect to MongoDB
connectDB();

// 2. Middleware
app.use(express.urlencoded({ extended: true })); // To read form data
app.use(express.json()); // To read JSON data
app.use(express.static(path.join(__dirname, 'public'))); // For CSS/Images

// 3. Set up EJS (Frontend)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 4. Session for Admin Login
app.use(session({
    secret: 'my_secret_key',
    resave: false,
    saveUninitialized: true
}));

// 5. Define Routes
const adminRoutes = require('./routes/adminRoutes');
const studentRoutes = require('./routes/studentRoutes');

app.use('/admin', adminRoutes);
app.use('/student', studentRoutes);

// 6. Default Home Route
app.get('/', (req, res) => {
    res.render('index');
});

// 7. Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`);
});