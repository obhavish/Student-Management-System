const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    roll_no: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: String,
    marks: [{
        subject: String,
        score: Number
    }]
});

module.exports = mongoose.model('Student', StudentSchema);