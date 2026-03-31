const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.get('/search', (req, res) => res.render('student/search'));

router.post('/result', async (req, res) => {
    try {
        const student = await Student.findOne({ roll_no: req.body.roll_no });
        if (!student) return res.send("Student not found");

        let total = student.marks.reduce((acc, curr) => acc + curr.score, 0);
        let per = (total / (student.marks.length * 100)) * 100;
        
        res.render('student/result', { student, total, per: per.toFixed(2) });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Don't forget this!
module.exports = router;