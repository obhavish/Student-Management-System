const Student = require('../models/Student');

exports.login = (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin123') {
        req.session.isAdmin = true;
        res.redirect('/admin/dashboard');
    } else {
        res.send('Invalid Credentials');
    }
};

exports.getDashboard = async (req, res) => {
    if (!req.session.isAdmin) return res.redirect('/admin/login');
    try {
        const students = await Student.find();
        res.render('admin/dashboard', { students });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// --- NEW: Add Student Logic ---
exports.addStudent = async (req, res) => {
    try {
        const { roll_no, name, email, math, science, english } = req.body;
        await Student.create({
            roll_no,
            name,
            email,
            marks: [
                { subject: 'Mathematics', score: math },
                { subject: 'Science', score: science },
                { subject: 'English', score: english }
            ]
        });
        res.redirect('/admin/dashboard');
    } catch (err) {
        res.status(500).send("Error adding student: " + err.message);
    }
};

// --- NEW: Delete Student Logic ---
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/admin/dashboard');
    } catch (err) {
        res.status(500).send("Error deleting student");
    }
};