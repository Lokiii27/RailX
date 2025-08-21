const mongoose = require('mongoose');

const concessionRequestSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  pdfUrl: {
    type: String
  },
  from: {
    type: String,
    required: [true, 'Starting station is required']
  },
  to: {
    type: String,
    required: [true, 'Destination station is required']
  },
  duration: {
    type: String,
    required: true,
    enum: ['monthly', 'quarterly']
  },
  reason: {
    type: String,
    required: [true, 'Reason for concession is required']
  },
  adminComment: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  validUntil: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model('ConcessionRequest', concessionRequestSchema)