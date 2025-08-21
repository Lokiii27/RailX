// routes/student.js
const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const auth = require('../middleware/auth');
const studentController = require('../controllers/studentController');

// Ensure user is authenticated for all routes
router.use(auth);

// @route   GET api/student/profile
// @desc    Get current student profile
// @access  Private
router.get('/profile', studentController.getProfile);

// @route   PUT api/student/profile
// @desc    Update student profile
// @access  Private
router.put('/profile', [
    check('rollNumber', 'Roll number is required').notEmpty(),
    check('department', 'Department is required').notEmpty(),
    check('year', 'Year is required').notEmpty(),
    check('age', 'Age must be between 16 and 25').isInt({ min: 16, max: 25 }),
    check('address', 'Address is required').notEmpty()
], studentController.updateProfile);

// @route   POST api/student/requests
// @desc    Create new concession request
// @access  Private
router.post('/requests', [
    check('from', 'Starting station is required').notEmpty(),
    check('to', 'Destination station is required').notEmpty(),
    check('duration', 'Duration must be either monthly or quarterly').isIn(['monthly', 'quarterly']),
    check('reason', 'Reason is required').notEmpty()
], studentController.createRequest);

// @route   GET api/student/requests
// @desc    Get all requests of student
// @access  Private
router.get('/requests', studentController.getRequests);

// @route   GET api/student/requests/:id
// @desc    Get single request details
// @access  Private
router.get('/requests/:id', studentController.getRequestDetails);

module.exports = router;