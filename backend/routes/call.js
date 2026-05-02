import express from 'express';
import CallLog from '../models/CallLog.js';
import Campaign from '../models/Campaign.js';
import { triggerAICall, processScript } from '../services/aiService.js';

const router = express.Router();

// Trigger Call
router.post('/', async (req, res) => {
  try {
    const { campaignId, leadId, name, phone } = req.body;

    // Get Campaign
    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({ success: false, error: 'Campaign not found' });
    }

    // Create Call Log
    const callLog = new CallLog({
      campaignId,
      leadId,
      name,
      phone,
      status: 'calling'
    });
    await callLog.save();

    // Process Script with dynamic variables
    const processedScript = processScript(campaign.script, { name, phone });

    // Trigger AI Call (async)
    triggerAICall({
      callLogId: callLog._id,
      phone,
      script: processedScript,
      language: campaign.language,
      voice: campaign.voice
    }).catch(err => console.error('AI Call Error:', err));

    res.status(201).json({ 
      success: true, 
      data: callLog,
      message: 'Call initiated successfully' 
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Get All Calls
router.get('/', async (req, res) => {
  try {
    const { status, campaignId } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (campaignId) filter.campaignId = campaignId;

    const calls = await CallLog.find(filter)
      .populate('campaignId', 'name')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, data: calls });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Single Call
router.get('/:id', async (req, res) => {
  try {
    const call = await CallLog.findById(req.params.id).populate('campaignId');
    if (!call) {
      return res.status(404).json({ success: false, error: 'Call not found' });
    }
    res.json({ success: true, data: call });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Live Calls (Ongoing)
router.get('/live/ongoing', async (req, res) => {
  try {
    const liveCalls = await CallLog.find({ status: 'calling' })
      .populate('campaignId', 'name')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, data: liveCalls });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
