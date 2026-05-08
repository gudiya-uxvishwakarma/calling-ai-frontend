import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const BLAND_API_KEY = process.env.BLAND_API_KEY;
const TEST_PHONE = '+919305241794'; // Your phone number

console.log('🧪 Testing Bland.ai API Call...\n');

if (!BLAND_API_KEY) {
  console.error('❌ BLAND_API_KEY not found in .env file');
  console.log('Please add your Bland.ai API key to .env file');
  process.exit(1);
}

console.log('✅ API Key found:', BLAND_API_KEY.substring(0, 10) + '...');
console.log('📞 Test phone number:', TEST_PHONE);
console.log('');

// Bland.ai API payload
const payload = {
  phone_number: TEST_PHONE,
  task: 'Hello! This is a test call from your AI calling system. How are you today?',
  voice: '45bfac80-786f-409e-acd0-6c424603a12e',
  wait_for_greeting: false,
  record: true,
  answered_by_enabled: true,
  noise_cancellation: false,
  interruption_threshold: 500,
  block_interruptions: false,
  max_duration: 12,
  model: 'base',
  language: 'babel-en',
  background_track: 'none',
  endpoint: 'https://api.bland.ai',
  voicemail_action: 'hangup'
};

console.log('📋 Request Payload:');
console.log(JSON.stringify(payload, null, 2));
console.log('');

async function testBlandCall() {
  try {
    console.log('🚀 Sending request to Bland.ai...\n');
    
    const response = await fetch('https://api.bland.ai/v1/calls', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': BLAND_API_KEY
      },
      body: JSON.stringify(payload)
    });

    console.log('📡 Response Status:', response.status, response.statusText);
    console.log('');

    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ API Error:');
      console.error(JSON.stringify(data, null, 2));
      console.log('');
      console.log('Common Issues:');
      console.log('1. Invalid API key');
      console.log('2. Insufficient credits');
      console.log('3. Invalid phone number format');
      console.log('4. Phone number not verified');
      process.exit(1);
    }

    console.log('✅ SUCCESS! Call initiated:');
    console.log(JSON.stringify(data, null, 2));
    console.log('');
    console.log('📞 Your phone should ring shortly!');
    console.log('🎯 Call ID:', data.call_id);
    console.log('');
    console.log('Check call status at: https://app.bland.ai');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('');
    console.log('Troubleshooting:');
    console.log('1. Check your internet connection');
    console.log('2. Verify API key is correct');
    console.log('3. Ensure you have credits in Bland.ai account');
    console.log('4. Check phone number format (+country_code + number)');
    process.exit(1);
  }
}

testBlandCall();
