import mongoose from 'mongoose';

const callLogSchema = new mongoose.Schema({
  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campaign',
    required: true
  },
  leadId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'calling', 'ringing', 'answered', 'completed', 'failed', 'no-answer'],
    default: 'pending'
  },
  duration: {
    type: Number,
    default: 0
  },
  result: {
    type: String,
    enum: ['interested', 'not-interested', 'callback', 'no-response'],
    default: 'no-response'
  },
  response: {
    type: String,
    default: ''
  },
  recordingUrl: {
    type: String,
    default: ''
  },
  blandCallId: {
    type: String,
    default: ''
  },
  transcript: {
    type: String,
    default: ''
  },
  retryCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  completedAt: {
    type: Date
  }
});

export default mongoose.model('CallLog', callLogSchema);
