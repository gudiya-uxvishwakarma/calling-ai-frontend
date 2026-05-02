import express from 'express';
import multer from 'multer';
import xlsx from 'xlsx';
import CallLog from '../models/CallLog.js';
import Campaign from '../models/Campaign.js';

const router = express.Router();

// Configure multer for file upload
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
        file.mimetype === 'application/vnd.ms-excel') {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files are allowed!'), false);
    }
  }
});

// Export Call Logs to Excel
router.get('/export/call-logs', async (req, res) => {
  try {
    const callLogs = await CallLog.find()
      .populate('campaignId', 'name')
      .sort({ createdAt: -1 });

    // Prepare data for Excel
    const excelData = callLogs.map(log => ({
      'Campaign Name': log.campaignId?.name || 'N/A',
      'Lead Name': log.leadName,
      'Phone Number': log.phoneNumber,
      'Status': log.status,
      'Duration (sec)': log.duration,
      'Response': log.response,
      'Language': log.language,
      'Retry Count': log.retryCount,
      'Call Date': new Date(log.createdAt).toLocaleString('en-IN'),
      'Next Follow-up': log.nextFollowUp ? new Date(log.nextFollowUp).toLocaleString('en-IN') : 'N/A'
    }));

    // Create workbook and worksheet
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(excelData);

    // Set column widths
    ws['!cols'] = [
      { wch: 20 }, // Campaign Name
      { wch: 20 }, // Lead Name
      { wch: 15 }, // Phone Number
      { wch: 12 }, // Status
      { wch: 12 }, // Duration
      { wch: 30 }, // Response
      { wch: 10 }, // Language
      { wch: 12 }, // Retry Count
      { wch: 20 }, // Call Date
      { wch: 20 }  // Next Follow-up
    ];

    xlsx.utils.book_append_sheet(wb, ws, 'Call Logs');

    // Generate buffer
    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

    // Send file
    res.setHeader('Content-Disposition', `attachment; filename=call-logs-${Date.now()}.xlsx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export Campaigns to Excel
router.get('/export/campaigns', async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });

    const excelData = campaigns.map(campaign => ({
      'Campaign Name': campaign.name,
      'Script': campaign.script,
      'Language': campaign.language,
      'Voice Type': campaign.voiceType,
      'Trigger Type': campaign.triggerType,
      'Status': campaign.status,
      'Total Leads': campaign.totalLeads,
      'Completed': campaign.completedLeads,
      'Success Rate': campaign.totalLeads > 0 ? 
        `${((campaign.completedLeads / campaign.totalLeads) * 100).toFixed(2)}%` : '0%',
      'Created Date': new Date(campaign.createdAt).toLocaleString('en-IN')
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(excelData);

    ws['!cols'] = [
      { wch: 25 }, { wch: 50 }, { wch: 12 }, { wch: 12 }, 
      { wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, 
      { wch: 15 }, { wch: 20 }
    ];

    xlsx.utils.book_append_sheet(wb, ws, 'Campaigns');

    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Disposition', `attachment; filename=campaigns-${Date.now()}.xlsx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);

  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Import Leads from Excel
router.post('/import/leads', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { campaignId } = req.body;
    if (!campaignId) {
      return res.status(400).json({ error: 'Campaign ID is required' });
    }

    // Read Excel file
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      return res.status(400).json({ error: 'Excel file is empty' });
    }

    // Validate and create call logs
    const leads = [];
    const errors = [];

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      
      // Validate required fields
      if (!row['Lead Name'] || !row['Phone Number']) {
        errors.push(`Row ${i + 2}: Missing Lead Name or Phone Number`);
        continue;
      }

      // Create call log entry
      leads.push({
        campaignId,
        leadName: row['Lead Name'],
        phoneNumber: String(row['Phone Number']),
        status: 'pending',
        duration: 0,
        response: '',
        language: row['Language'] || 'english',
        retryCount: 0
      });
    }

    if (leads.length === 0) {
      return res.status(400).json({ 
        error: 'No valid leads found', 
        details: errors 
      });
    }

    // Insert leads
    const insertedLeads = await CallLog.insertMany(leads);

    // Update campaign
    await Campaign.findByIdAndUpdate(campaignId, {
      $inc: { totalLeads: insertedLeads.length }
    });

    res.json({
      success: true,
      message: `Successfully imported ${insertedLeads.length} leads`,
      imported: insertedLeads.length,
      errors: errors.length > 0 ? errors : undefined
    });

  } catch (error) {
    console.error('Import error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Download Excel Template
router.get('/template/leads', (req, res) => {
  try {
    const templateData = [
      {
        'Lead Name': 'John Doe',
        'Phone Number': '9876543210',
        'Language': 'english'
      },
      {
        'Lead Name': 'राज कुमार',
        'Phone Number': '9876543211',
        'Language': 'hindi'
      },
      {
        'Lead Name': 'முருகன்',
        'Phone Number': '9876543212',
        'Language': 'tamil'
      },
      {
        'Lead Name': 'ರಾಜ್',
        'Phone Number': '9876543213',
        'Language': 'kannada'
      }
    ];

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(templateData);

    ws['!cols'] = [
      { wch: 25 },
      { wch: 15 },
      { wch: 12 }
    ];

    xlsx.utils.book_append_sheet(wb, ws, 'Leads Template');

    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Disposition', 'attachment; filename=leads-template.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);

  } catch (error) {
    console.error('Template error:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
