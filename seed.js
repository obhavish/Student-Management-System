const mongoose = require('mongoose');
const Student = require('./models/Student'); // Ensure this path is correct

// 1. Connection String (This will create 'student_mgmt' if it doesn't exist)
const dbURI = 'mongodb://127.0.0.1:27017/student_mgmt';

const seedData = [
    {
        roll_no: "101",
        name: "Arjun Kumar",
        email: "arjun@example.com",
        marks: [
            { subject: "Mathematics", score: 85 },
            { subject: "Science", score: 92 },
            { subject: "English", score: 78 }
        ]
    },
    {
        roll_no: "102",
        name: "Sita Sharma",
        email: "sita@test.com",
        marks: [
            { subject: "Mathematics", score: 95 },
            { subject: "Science", score: 88 },
            { subject: "English", score: 91 }
        ]
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(dbURI);
        console.log("Connected to MongoDB for seeding...");

        // Optional: Clears existing data so you don't get duplicates
        await Student.deleteMany({}); 

        await Student.insertMany(seedData);
        console.log("✅ Data Seeded Successfully!");
        
        mongoose.connection.close();
        console.log("Connection closed.");
    } catch (err) {
        console.error("❌ Error seeding data:", err);
    }
};

seedDB();