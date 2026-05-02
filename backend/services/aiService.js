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

// Trigger AI Call
export async function triggerAICall({ callLogId, phone, script, language, voice }) {
  try {
    // AI API Integration
    const aiApiUrl = process.env.AI_API_URL;
    const apiKey = process.env.AI_API_KEY;

    // Simulate AI API Call (Replace with actual AI service)
    const response = await fetch(`${aiApiUrl}/call`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        phone,
        script,
        language,
        voice,
        webhookUrl: `${process.env.BACKEND_URL}/webhook/ai-response`,
        callLogId
      })
    });

    if (!response.ok) {
      throw new Error('AI API call failed');
    }

    const data = await response.json();
    console.log('AI Call Triggered:', data);
    
    return data;
  } catch (error) {
    console.error('AI Service Error:', error);
    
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
