import CallLog from '../models/CallLog.js';

// Process Script with Dynamic Variables
export function processScript(script, variables) {
  let processedScript = script;
  
  // Replace {name}, {phone}, {company} etc.
  Object.keys(variables).forEach(key => {
    const regex = new RegExp(`{${key}}`, 'g');
    processedScript = processedScript.replace(regex, variables[key]);
  });
  
  return processedScript;
}

// Trigger AI Call using Bland.ai API
export async function triggerAICall({ callLogId, phone, script, language, voice }) {
  try {
    const blandApiKey = process.env.BLAND_API_KEY;
    
    if (!blandApiKey) {
      throw new Error('BLAND_API_KEY not configured in .env file');
    }

    // Map language to Bland.ai language codes
    const languageMap = {
      english: 'babel-en',
      hindi: 'babel-hi',
      tamil: 'babel-ta',
      kannada: 'babel-kn'
    };

    // Map voice names to Bland.ai voice IDs
    const voiceMap = {
      maya: '45bfac80-786f-409e-acd0-6c424603a12e', // Default voice
      ryan: '45bfac80-786f-409e-acd0-6c424603a12e',
      sarah: '45bfac80-786f-409e-acd0-6c424603a12e',
      john: '45bfac80-786f-409e-acd0-6c424603a12e',
      male: '45bfac80-786f-409e-acd0-6c424603a12e',
      female: '45bfac80-786f-409e-acd0-6c424603a12e'
    };

    // Prepare Bland.ai API request payload
    const blandPayload = {
      phone_number: phone,
      task: script,
      voice: voiceMap[voice] || '45bfac80-786f-409e-acd0-6c424603a12e',
      wait_for_greeting: false,
      record: true,
      answered_by_enabled: true,
      noise_cancellation: false,
      interruption_threshold: 500,
      block_interruptions: false,
      max_duration: 12,
      model: 'base',
      language: languageMap[language] || 'babel-en',
      background_track: 'none',
      endpoint: 'https://api.bland.ai',
      voicemail_action: 'hangup',
      webhook: `${process.env.BACKEND_URL}/webhook/ai-response`,
      metadata: {
        callLogId: callLogId.toString()
      }
    };

    console.log('🤖 Triggering Bland.ai call for:', phone);
    console.log('📋 Payload:', JSON.stringify(blandPayload, null, 2));

    // Call Bland.ai API
    const response = await fetch('https://api.bland.ai/v1/calls', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': blandApiKey
      },
      body: JSON.stringify(blandPayload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Bland.ai API Error:', errorData);
      throw new Error(`Bland.ai API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('✅ Bland.ai Call Triggered:', data);

    // Update call log with Bland.ai call ID
    await CallLog.findByIdAndUpdate(callLogId, {
      status: 'calling',
      blandCallId: data.call_id,
      response: 'Call initiated via Bland.ai'
    });
    
    return data;
  } catch (error) {
    console.error('❌ Bland.ai Service Error:', error.message);
    
    // Update call log as failed
    await CallLog.findByIdAndUpdate(callLogId, {
      status: 'failed',
      response: error.message
    });
    
    throw error;
  }
}

// Language Detection
export function detectLanguage(text) {
  // Simple language detection (can be enhanced)
  const hindiPattern = /[\u0900-\u097F]/;
  const tamilPattern = /[\u0B80-\u0BFF]/;
  const kannadaPattern = /[\u0C80-\u0CFF]/;
  
  if (hindiPattern.test(text)) return 'hindi';
  if (tamilPattern.test(text)) return 'tamil';
  if (kannadaPattern.test(text)) return 'kannada';
  return 'english';
}

// Multi-language Response Handler
export function getResponseInLanguage(responseType, language) {
  const responses = {
    greeting: {
      english: 'Hello, how can I help you?',
      hindi: 'नमस्ते, मैं आपकी कैसे मदद कर सकता हूं?',
      tamil: 'வணக்கம், நான் உங்களுக்கு எப்படி உதவ முடியும்?',
      kannada: 'ನಮಸ್ಕಾರ, ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?'
    },
    interested: {
      english: 'Thank you for your interest. Our team will contact you soon.',
      hindi: 'आपकी रुचि के लिए धन्यवाद। हमारी टीम जल्द ही आपसे संपर्क करेगी।',
      tamil: 'உங்கள் ஆர்வத்திற்கு நன்றி. எங்கள் குழு விரைவில் உங்களை தொடர்பு கொள்ளும்.',
      kannada: 'ನಿಮ್ಮ ಆಸಕ್ತಿಗೆ ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.'
    },
    callback: {
      english: 'Sure, when would you like us to call back?',
      hindi: 'ज़रूर, आप कब वापस कॉल करना चाहेंगे?',
      tamil: 'நிச்சயமாக, நாங்கள் எப்போது திரும்ப அழைக்க வேண்டும்?',
      kannada: 'ಖಂಡಿತ, ನಾವು ಯಾವಾಗ ಮತ್ತೆ ಕರೆ ಮಾಡಬೇಕು?'
    }
  };
  
  return responses[responseType]?.[language] || responses[responseType]?.english;
}
