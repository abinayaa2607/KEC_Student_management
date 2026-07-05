// API Routes for Student Management System
const express = require('express');
const router = express.Router();

// Example routes
router.get('/students', (req, res) => {
    res.json({ message: 'Get all students', data: [] });
});

router.post('/students', (req, res) => {
    res.json({ message: 'Create new student', data: req.body });
});

router.get('/students/:id', (req, res) => {
    res.json({ message: `Get student ${req.params.id}`, data: {} });
});

router.put('/students/:id', (req, res) => {
    res.json({ message: `Update student ${req.params.id}`, data: req.body });
});

router.delete('/students/:id', (req, res) => {
    res.json({ message: `Delete student ${req.params.id}` });
});

module.exports = router;
