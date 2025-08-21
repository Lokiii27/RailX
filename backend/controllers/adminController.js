const User = require('../models/User');
const ConcessionRequest = require('../models/ConcessionRequest');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');



const adminController = {
  // Get all students
  getAllStudents: async (req, res) => {
    try {
      const students = await User.find({ role: 'student' })
        .select('-password')
        .sort({ createdAt: -1 });
      res.json(students);
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get student by ID
  getStudentById: async (req, res) => {
    try {
      const student = await User.findOne({
        _id: req.params.id,
        role: 'student'
      }).select('-password');

      if (!student) {
        return res.status(404).json({ error: 'Student not found' });
      }

      res.json(student);
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get all concession requests
  getAllRequests: async (req, res) => {
    try {
      const { status } = req.query;
      const query = status ? { status } : {};

      const requests = await ConcessionRequest.find(query)
        .populate('student', 'name email studentDetails')
        .sort({ createdAt: -1 });

      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  },

  // // Handle concession request (approve/reject)
  // handleRequest: async (req, res) => {
  //   try {
  //     const { status, adminComment } = req.body;
  //     const request = await ConcessionRequest.findById(req.params.id);

  //     if (!request) {
  //       return res.status(404).json({ error: 'Request not found' });
  //     }

  //     request.status = status;
  //     request.adminComment = adminComment;

  //     if (req.file) {
  //       request.pdfUrl = `/uploads/${req.file.filename}`;
  //     }

  //     await request.save();

  //     res.json(request);
  //   } catch (error) {
  //     res.status(500).json({ error: 'Server error' });
  //   }
  // },





  // Handle concession request (approve/reject)
  handleRequest: async (req, res) => {
    try {
      const { status, adminComment } = req.body;
      const request = await ConcessionRequest.findById(req.params.id).populate('student');

      if (!request) {
        return res.status(404).json({ error: 'Request not found' });
      }

      request.status = status;
      request.adminComment = adminComment;

      // Generate PDF Approval Slip
      const doc = new PDFDocument();
      const filePath = path.join(__dirname, '..', 'uploads', `approval_slip_${request._id}.pdf`);
      doc.pipe(fs.createWriteStream(filePath));

      doc.fontSize(20).text('Concession Slip', { align: 'center' });
      doc.moveDown();
      doc.fontSize(14).text(`Student Name: ${request.student.name}`);
      doc.text(`Concession Duration: ${request.concessionDuration}`);
      doc.text(`Reason: ${request.reason}`);
      doc.text(`Status: ${status}`);
      doc.text(`Admin Comment: ${adminComment}`);
      doc.moveDown();

      // Include Registrar's Signature (image of signature) and College Stamp
      const signaturePath = path.join(__dirname, '..', 'uploads', 'registrar-signature.png');
      const stampPath = path.join(__dirname, '..', 'uploads', 'college-stamp.png');
      if (fs.existsSync(signaturePath)) {
        doc.image(signaturePath, { width: 100, align: 'left' });
      }
      if (fs.existsSync(stampPath)) {
        doc.image(stampPath, { width: 100, align: 'right' });
      }

      doc.end();

      // Update request with the PDF URL
      request.pdfUrl = `/uploads/approval_slip_${request._id}.pdf`;
      await request.save();

      // Send the generated PDF to the client
      res.setHeader('Content-Disposition', `attachment; filename=approval_slip_${request._id}.pdf`);
      res.setHeader('Content-Type', 'application/pdf');
      const pdfStream = fs.createReadStream(filePath);
      pdfStream.pipe(res);

      pdfStream.on('error', (error) => {
        console.error('Error streaming the PDF:', error);
        res.status(500).json({ error: 'Error streaming the PDF' });
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Server error' });
    }
  },




  // Get dashboard statistics
  getDashboardStats: async (req, res) => {
    try {
      const totalStudents = await User.countDocuments({ role: 'student' });
      const pendingRequests = await ConcessionRequest.countDocuments({ status: 'pending' });
      const approvedRequests = await ConcessionRequest.countDocuments({ status: 'approved' });
      const rejectedRequests = await ConcessionRequest.countDocuments({ status: 'rejected' });

      const recentRequests = await ConcessionRequest.find()
        .populate('student', 'name')
        .sort({ createdAt: -1 })
        .limit(5);

      // Log the data to check if it's correct
      console.log({
        totalStudents,
        pendingRequests,
        approvedRequests,
        rejectedRequests,
        recentRequests,
      });

      res.json({
        stats: {
          totalStudents,
          pendingRequests,
          approvedRequests,
          rejectedRequests,
        },
        recentRequests,
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  }

};

module.exports = adminController;