// routes/admin.js
const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/admin');
const upload = require('../middleware/upload');
const adminController = require('../controllers/adminController');

// Apply both auth and adminAuth middleware to all routes
router.use(auth, adminAuth);

// @route   GET api/admin/students
// @desc    Get all students
// @access  Private/Admin
router.get('/students', adminController.getAllStudents);

// @route   GET api/admin/students/:id
// @desc    Get student by ID
// @access  Private/Admin
router.get('/students/:id', adminController.getStudentById);

// @route   GET api/admin/requests
// @desc    Get all concession requests
// @access  Private/Admin
router.get('/requests', adminController.getAllRequests);

// @route   PUT api/admin/requests/:id
// @desc    Handle concession request
// @access  Private/Admin
router.put('/requests/:id', [
  upload.single('pdf'),
  check('status', 'Status must be either approved or rejected').isIn(['approved', 'rejected']),
  check('adminComment', 'Admin comment is required').notEmpty()
], adminController.handleRequest);

// @route   GET api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/dashboard', adminController.getDashboardStats);

module.exports = router;