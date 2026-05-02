// Test Data Script - Run this to populate sample data
// Usage: node test-data.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Connect to MongoDB
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-calling');
console.log('✅ Connected to MongoDB');

// Define schemas inline for testing
const campaignSchema = new mongoose.Schema({
  name: String,
  script: String,
  language: String,
  voice: String,
  triggerType: String,
  status: String,
  createdAt: { type: Date, default: Date.now }
});

const callLogSchema = new mongoose.Schema({
  campaignId: mongoose.Schema.Types.ObjectId,
  leadId: String,
  name: String,
  phone: String,
  status: String,
  duration: Number,
  result: String,
  response: String,
  recordingUrl: String,
  retryCount: Number,
  createdAt: { type: Date, default: Date.now },
  completedAt: Date
});

const settingsSchema = new mongoose.Schema({
  defaultLanguage: String,
  retryCount: Number,
  callTimingStart: String,
  callTimingEnd: String,
  voiceSpeed: Number
});

const Campaign = mongoose.model('Campaign', campaignSchema);
const CallLog = mongoose.model('CallLog', callLogSchema);
const Settings = mongoose.model('Settings', settingsSchema);

// Clear existing data
await Campaign.deleteMany({});
await CallLog.deleteMany({});
await Settings.deleteMany({});
console.log('🗑️  Cleared existing data');

// Create sample campaigns
const campaigns = await Campaign.insertMany([
  {
    name: 'Summer Sale Campaign',
    script: 'Hello {name}, we are calling from TechCorp. We have an exclusive summer sale offer for you. Are you interested?',
    language: 'english',
    voice: 'female',
    triggerType: 'auto',
    status: 'active'
  },
  {
    name: 'Product Demo Campaign',
    script: 'Hi {name}, this is Sarah from TechCorp. Would you like to schedule a free product demo?',
    language: 'english',
    voice: 'female',
    triggerType: 'manual',
    status: 'active'
  },
  {
    name: 'Hindi Support Campaign',
    script: 'नमस्ते {name}, हम TechCorp से कॉल कर रहे हैं। क्या आप हमारी सेवाओं में रुचि रखते हैं?',
    language: 'hindi',
    voice: 'male',
    triggerType: 'manual',
    status: 'active'
  }
]);
console.log(`✅ Created ${campaigns.length} campaigns`);

// Create sample call logs
const callLogs = await CallLog.insertMany([
  {
    campaignId: campaigns[0]._id,
    leadId: 'lead_001',
    name: 'John Doe',
    phone: '+1234567890',
    status: 'completed',
    duration: 120,
    result: 'interested',
    response: 'Customer is interested and wants more information',
    recordingUrl: 'https://example.com/recording1.mp3',
    retryCount: 0,
    completedAt: new Date()
  },
  {
    campaignId: campaigns[0]._id,
    leadId: 'lead_002',
    name: 'Jane Smith',
    phone: '+1234567891',
    status: 'completed',
    duration: 45,
    result: 'not-interested',
    response: 'Customer declined the offer',
    recordingUrl: 'https://example.com/recording2.mp3',
    retryCount: 0,
    completedAt: new Date()
  },
  {
    campaignId: campaigns[1]._id,
    leadId: 'lead_003',
    name: 'Bob Johnson',
    phone: '+1234567892',
    status: 'calling',
    duration: 30,
    result: 'no-response',
    response: '',
    recordingUrl: '',
    retryCount: 0
  },
  {
    campaignId: campaigns[1]._id,
    leadId: 'lead_004',
    name: 'Alice Williams',
    phone: '+1234567893',
    status: 'completed',
    duration: 90,
    result: 'callback',
    response: 'Customer requested callback tomorrow at 2 PM',
    recordingUrl: 'https://example.com/recording3.mp3',
    retryCount: 0,
    completedAt: new Date()
  },
  {
    campaignId: campaigns[2]._id,
    leadId: 'lead_005',
    name: 'Rajesh Kumar',
    phone: '+919876543210',
    status: 'completed',
    duration: 150,
    result: 'interested',
    response: 'ग्राहक उत्पाद में रुचि रखता है',
    recordingUrl: 'https://example.com/recording4.mp3',
    retryCount: 0,
    completedAt: new Date()
  },
  {
    campaignId: campaigns[0]._id,
    leadId: 'lead_006',
    name: 'Sarah Connor',
    phone: '+1234567894',
    status: 'failed',
    duration: 0,
    result: 'no-response',
    response: 'Call failed - number not reachable',
    recordingUrl: '',
    retryCount: 1
  }
]);
console.log(`✅ Created ${callLogs.length} call logs`);

// Create settings
const settings = await Settings.create({
  defaultLanguage: 'english',
  retryCount: 3,
  callTimingStart: '09:00',
  callTimingEnd: '18:00',
  voiceSpeed: 1.0
});
console.log('✅ Created settings');

// Display summary
console.log('\n📊 Test Data Summary:');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`Campaigns: ${campaigns.length}`);
campaigns.forEach(c => console.log(`  - ${c.name} (${c.language})`));
console.log(`\nCall Logs: ${callLogs.length}`);
console.log(`  - Completed: ${callLogs.filter(c => c.status === 'completed').length}`);
console.log(`  - Calling: ${callLogs.filter(c => c.status === 'calling').length}`);
console.log(`  - Failed: ${callLogs.filter(c => c.status === 'failed').length}`);
console.log(`\nResults:`);
console.log(`  - Interested: ${callLogs.filter(c => c.result === 'interested').length}`);
console.log(`  - Not Interested: ${callLogs.filter(c => c.result === 'not-interested').length}`);
console.log(`  - Callback: ${callLogs.filter(c => c.result === 'callback').length}`);
console.log(`  - No Response: ${callLogs.filter(c => c.result === 'no-response').length}`);
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('\n✨ Test data created successfully!');
console.log('🚀 Start your frontend and backend to see the data\n');

// Close connection
await mongoose.connection.close();
process.exit(0);
