import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  defaultLanguage: {
    type: String,
    enum: ['hindi', 'english', 'tamil', 'kannada'],
    default: 'english'
  },
  retryCount: {
    type: Number,
    default: 3,
    min: 0,
    max: 10
  },
  callTimingStart: {
    type: String,
    default: '09:00'
  },
  callTimingEnd: {
    type: String,
    default: '18:00'
  },
  voiceSpeed: {
    type: Number,
    default: 1.0,
    min: 0.5,
    max: 2.0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Settings', settingsSchema);
