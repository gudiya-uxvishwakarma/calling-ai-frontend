import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  script: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['hindi', 'english', 'tamil', 'kannada'],
    default: 'english'
  },
  voice: {
    type: String,
    enum: ['maya', 'ryan', 'sarah', 'john', 'male', 'female'],
    default: 'maya'
  },
  triggerType: {
    type: String,
    enum: ['auto', 'manual'],
    default: 'manual'
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'completed'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

campaignSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model('Campaign', campaignSchema);
