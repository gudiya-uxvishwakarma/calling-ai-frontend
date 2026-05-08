import express from 'express';
import CallLog from '../models/CallLog.js';
import { handleFollowUp } from '../services/followUpService.js';

const router = express.Router();

// Bland.ai Webhook Handler
router.post('/ai-response', async (req, res) => {
  try {
    console.log('📥 Bland.ai Webhook Received:', JSON.stringify(req.body, null, 2));

    const blandData = req.body;
    
    // Extract Bland.ai webhook data
    const callId = blandData.call_id;
    const status = blandData.status; // 'completed', 'failed', 'no-answer', etc.
    const duration = blandData.call_length || 0;
    const transcript = blandData.concatenated_transcript || '';
    const recordingUrl = blandData.recording_url || '';
    const callLogId = blandData.metadata?.callLogId;

    if (!callLogId) {
      console.error('❌ No callLogId in webhook metadata');
      return res.status(400).json({ success: false, error: 'Missing callLogId in metadata' });
    }

    // Find Call Log
    const callLog = await CallLog.findById(callLogId);
    if (!callLog) {
      console.error('❌ Call log not found:', callLogId);
      return res.status(404).json({ success: false, error: 'Call log not found' });
    }

    // Map Bland.ai status to our status
    let mappedStatus = 'completed';
    if (status === 'failed' || status === 'error') {
      mappedStatus = 'failed';
    } else if (status === 'no-answer' || status === 'busy') {
      mappedStatus = 'no-answer';
    } else if (status === 'completed') {
      mappedStatus = 'completed';
    }

    // Analyze transcript for result
    let result = 'no-response';
    if (transcript) {
      const lowerTranscript = transcript.toLowerCase();
      if (lowerTranscript.includes('interested') || lowerTranscript.includes('yes')) {
        result = 'interested';
      } else if (lowerTranscript.includes('not interested') || lowerTranscript.includes('no')) {
        result = 'not-interested';
      } else if (lowerTranscript.includes('callback') || lowerTranscript.includes('call back')) {
        result = 'callback';
      }
    }

    // Update Call Log
    callLog.status = mappedStatus;
    callLog.duration = duration;
    callLog.result = result;
    callLog.response = transcript.substring(0, 500); // First 500 chars
    callLog.transcript = transcript;
    callLog.recordingUrl = recordingUrl;
    callLog.blandCallId = callId;
    callLog.completedAt = new Date();

    await callLog.save();

    console.log('✅ Call log updated:', callLog._id);

    // Handle Follow-up Logic
    handleFollowUp(callLog).catch(err => console.error('Follow-up Error:', err));

    res.json({ 
      success: true, 
      message: 'Bland.ai webhook processed successfully',
      data: callLog 
    });
  } catch (error) {
    console.error('❌ Webhook Error:', error);
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;
