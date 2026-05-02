# 📊 Excel Data Management Guide

## Overview
The Excel Manager allows you to import leads in bulk and export data for analysis and reporting.

## Features

### 1. 📥 Import Leads from Excel
- Upload Excel files (.xlsx or .xls) with lead data
- Bulk import leads into campaigns
- Automatic validation of data
- Error reporting for invalid entries

### 2. 📤 Export Data to Excel
- **Export Call Logs**: Complete call history with all details
- **Export Campaigns**: Campaign data with performance metrics
- Professional Excel formatting with proper column widths

### 3. 📋 Excel Template
- Download pre-formatted template
- Includes sample data for all 4 languages
- Ensures correct data format

---

## How to Use

### Import Leads

#### Step 1: Download Template
1. Go to **Excel Manager** page
2. Click **"Download Excel Template"** button
3. Template includes sample data for reference

#### Step 2: Fill Excel File
Open the template and add your leads:

| Lead Name | Phone Number | Language |
|-----------|--------------|----------|
| John Doe | 9876543210 | english |
| राज कुमार | 9876543211 | hindi |
| முருகன் | 9876543212 | tamil |
| ರಾಜ್ | 9876543213 | kannada |

**Required Columns:**
- **Lead Name**: Full name of the lead (required)
- **Phone Number**: 10-digit mobile number (required)
- **Language**: english/hindi/tamil/kannada (optional, defaults to english)

#### Step 3: Select Campaign
- Choose the campaign where leads will be added
- Campaign must be created before importing

#### Step 4: Upload File
- Click **"Choose File"** and select your Excel file
- Only .xlsx and .xls files are accepted
- File name will be displayed after selection

#### Step 5: Import
- Click **"Import Leads"** button
- System will validate and import data
- Success message shows number of imported leads
- Any errors will be displayed

---

### Export Data

#### Export Call Logs
1. Go to **Excel Manager** page
2. Click **"Export Call Logs"** button
3. Excel file downloads automatically

**Exported Data Includes:**
- Campaign Name
- Lead Name
- Phone Number
- Call Status
- Duration (seconds)
- Response/Feedback
- Language Used
- Retry Count
- Call Date & Time
- Next Follow-up Date

#### Export Campaigns
1. Go to **Excel Manager** page
2. Click **"Export Campaigns"** button
3. Excel file downloads automatically

**Exported Data Includes:**
- Campaign Name
- Call Script
- Language
- Voice Type
- Trigger Type
- Status
- Total Leads
- Completed Leads
- Success Rate
- Created Date

---

## Excel File Format

### Import File Structure
```
Column A: Lead Name (Text)
Column B: Phone Number (Number/Text)
Column C: Language (Text: english/hindi/tamil/kannada)
```

### Validation Rules
- ✅ Lead Name: Required, any text
- ✅ Phone Number: Required, 10 digits
- ✅ Language: Optional, must be: english/hindi/tamil/kannada
- ❌ Empty rows are skipped
- ❌ Invalid phone numbers are rejected
- ❌ Invalid language values default to 'english'

---

## API Endpoints

### Backend Routes (Port 5000)

#### 1. Export Call Logs
```
GET /api/excel/export/call-logs
Response: Excel file download
```

#### 2. Export Campaigns
```
GET /api/excel/export/campaigns
Response: Excel file download
```

#### 3. Import Leads
```
POST /api/excel/import/leads
Body: FormData with 'file' and 'campaignId'
Response: { success, message, imported, errors }
```

#### 4. Download Template
```
GET /api/excel/template/leads
Response: Excel template file download
```

---

## Technical Details

### Backend Dependencies
```json
{
  "xlsx": "^0.18.5",
  "multer": "^1.4.5-lts.1"
}
```

### Frontend Dependencies
```json
{
  "xlsx": "^0.18.5"
}
```

### File Upload Configuration
- **Max File Size**: Default (no limit set)
- **Allowed Types**: .xlsx, .xls
- **Storage**: Memory (temporary)
- **Validation**: File type checked before processing

---

## Error Handling

### Common Errors

#### Import Errors
- **"No file uploaded"**: Select a file before importing
- **"Campaign ID is required"**: Select a campaign first
- **"Excel file is empty"**: File has no data rows
- **"Only Excel files are allowed"**: Use .xlsx or .xls format
- **"Missing Lead Name or Phone Number"**: Required fields missing in row

#### Export Errors
- **"Export failed"**: Server error, check backend logs
- **Network errors**: Check if backend is running on port 5000

### Success Messages
- ✅ "Successfully imported X leads"
- ✅ "Call logs exported successfully!"
- ✅ "Campaigns exported successfully!"
- ✅ "Template downloaded successfully!"

---

## Best Practices

### For Import
1. ✅ Always download and use the template
2. ✅ Verify phone numbers are 10 digits
3. ✅ Use correct language codes
4. ✅ Remove empty rows
5. ✅ Create campaign before importing
6. ✅ Test with small file first (5-10 leads)

### For Export
1. ✅ Export regularly for backup
2. ✅ Use exported data for analysis
3. ✅ Share reports with team
4. ✅ Track campaign performance over time

---

## Troubleshooting

### Import Not Working
1. Check file format (.xlsx or .xls)
2. Verify required columns exist
3. Ensure campaign is selected
4. Check backend server is running
5. Look for validation errors in response

### Export Not Working
1. Check backend server is running (port 5000)
2. Verify data exists in database
3. Check browser console for errors
4. Try different browser if download fails

### File Not Downloading
1. Check browser download settings
2. Disable popup blockers
3. Try right-click "Save As"
4. Check browser console for errors

---

## Sample Data

### Sample Import File
```
Lead Name          | Phone Number | Language
-------------------|--------------|----------
Rajesh Kumar       | 9876543210   | hindi
Priya Sharma       | 9876543211   | english
Murugan Selvam     | 9876543212   | tamil
Rajesh Gowda       | 9876543213   | kannada
Amit Patel         | 9876543214   | english
```

### Expected Output After Import
```
✅ Successfully imported 5 leads
Campaign: "Summer Sale 2024"
Total Leads: 5
Status: All set to "pending"
```

---

## Security Notes

- 🔒 File uploads are validated for type
- 🔒 Data is sanitized before database insertion
- 🔒 No file is permanently stored on server
- 🔒 Memory storage clears after processing
- 🔒 Campaign ownership should be verified (add auth)

---

## Future Enhancements

- [ ] Support for CSV files
- [ ] Bulk update existing leads
- [ ] Schedule import/export
- [ ] Email export reports
- [ ] Advanced filtering for exports
- [ ] Import history tracking
- [ ] Duplicate detection
- [ ] Data validation preview before import

---

## Support

For issues or questions:
1. Check this guide first
2. Review error messages carefully
3. Check backend logs
4. Verify file format matches template
5. Test with sample data

---

**Last Updated**: 2024
**Version**: 1.0.0
