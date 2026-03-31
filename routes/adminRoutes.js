const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/login', (req, res) => res.render('admin/login'));
router.post('/login', adminController.login);
router.get('/dashboard', adminController.getDashboard);

// New Routes
router.post('/add-student', adminController.addStudent);
router.get('/delete/:id', adminController.deleteStudent);

module.exports = router;