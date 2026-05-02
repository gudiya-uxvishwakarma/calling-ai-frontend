import express from 'express';
import CallLog from '../models/CallLog.js';
import { handleFollowUp } from '../services/followUpService.js';

const router = express.Router();

// AI Response Webhook
router.post('/ai-response', async (req, res) => {
  try {
    const { callLogId, status, duration, result, response, recordingUrl } = req.body;

    // Update Call Log
    const callLog = await CallLog.findById(callLogId);
    if (!callLog) {
      return res.status(404).json({ success: false, error: 'Call log not found' });
    }

    callLog.status = status || 'completed';
    callLog.duration = duration || 0;
    callLog.result = result || 'no-response';
    callLog.response = response || '';
    callLog.recordingUrl = recordingUrl || '';
    callLog.completedAt = new Date();

    await callLog.save();

    // Handle Follow-up Logic
    handleFollowUp(callLog).catch(err => console.error('Follow-up Error:', err));

    res.json({ 
      success: true, 
      message: 'Webhook processed successfully',
      data: callLog 
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;
