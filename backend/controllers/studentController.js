// controllers/studentController.js
const User = require('../models/User');
const ConcessionRequest = require('../models/ConcessionRequest');

const studentController = {
    // Get student profile
    getProfile: async (req, res) => {
        try {
            const user = await User.findById(req.user.id).select('-password');
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json(user);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    },

    // Update student profile
    updateProfile: async (req, res) => {
        try {
            const { rollNumber, department, year, age, address } = req.body;
            
            // Check if roll number already exists
            const existingUser = await User.findOne({ 
                'studentDetails.rollNumber': rollNumber,
                _id: { $ne: req.user.id }
            });
            
            if (existingUser) {
                return res.status(400).json({ error: 'Roll number already exists' });
            }

            const user = await User.findById(req.user.id);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }

            user.studentDetails = {
                rollNumber,
                department,
                year,
                age,
                address
            };
            
            await user.save();
            res.json(user);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    },

    // Create concession request
    createRequest: async (req, res) => {
        try {
            const { from, to, duration, reason } = req.body;
            
            // Calculate validUntil date based on duration
            const validUntil = new Date();
            validUntil.setMonth(validUntil.getMonth() + (duration === 'quarterly' ? 3 : 1));

            // Check if user has completed their profile
            const user = await User.findById(req.user.id);
            if (!user.studentDetails || !user.studentDetails.rollNumber) {
                return res.status(400).json({ error: 'Please complete your profile before requesting concession' });
            }

            const request = new ConcessionRequest({
                student: req.user.id,
                from,
                to,
                duration,
                reason,
                validUntil
            });

            await request.save();
            res.status(201).json(request);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    },

    // Get student's concession requests
    getRequests: async (req, res) => {
        try {
            const requests = await ConcessionRequest.find({ student: req.user.id })
                .sort({ createdAt: -1 });
            res.json(requests);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    },

    // Get single request details
    getRequestDetails: async (req, res) => {
        try {
            const request = await ConcessionRequest.findById(req.params.id);
            
            if (!request) {
                return res.status(404).json({ error: 'Request not found' });
            }

            if (request.student.toString() !== req.user.id) {
                return res.status(403).json({ error: 'Not authorized' });
            }

            res.json(request);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }
};

module.exports = studentController;