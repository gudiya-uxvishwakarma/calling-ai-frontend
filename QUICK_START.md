# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Step 1: Frontend Setup (5 minutes)

```bash
# Navigate to project
cd calling

# Dependencies already installed, just create .env
cp .env.example .env

# Edit .env (optional, default works for local development)
# VITE_API_URL=http://localhost:5000

# Start frontend
npm run dev
```

Frontend will run on: **http://localhost:5173**

## Step 2: Backend Setup (5 minutes)

```bash
# Open new terminal
cd calling/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=test_key_for_now
AI_API_URL=https://api.example.com/v1
NODE_ENV=development
```

```bash
# Start backend
npm start
```

Backend will run on: **http://localhost:5000**

## Step 3: Start MongoDB

### Option A: Local MongoDB
```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## Step 4: Test the System

### 1. Open Frontend
Visit: http://localhost:5173

### 2. Create Campaign
- Click "Campaign" in navigation
- Fill in:
  - **Name**: Test Campaign
  - **Script**: Hello {name}, this is a test call from our company.
  - **Language**: English
  - **Voice**: Female
  - **Trigger**: Manual
- Click "Create Campaign"

### 3. Trigger Test Call (Using API)

Open new terminal:
```bash
curl -X POST http://localhost:5000/api/ai/call \
  -H "Content-Type: application/json" \
  -d '{
    "campaignId": "YOUR_CAMPAIGN_ID",
    "leadId": "lead_001",
    "name": "John Doe",
    "phone": "+1234567890"
  }'
```

**Note**: Replace `YOUR_CAMPAIGN_ID` with actual ID from campaign creation response.

### 4. View Results
- **Dashboard**: See statistics
- **Live**: Monitor active calls
- **Logs**: View call history
- **Settings**: Configure system

## 🎯 What's Working

✅ **Frontend**
- All pages render correctly
- Navigation works
- Forms submit data
- Tables display data
- Real-time updates (5s interval)

✅ **Backend**
- All APIs functional
- Database operations work
- Webhook endpoint ready
- Follow-up logic implemented

⚠️ **What Needs Configuration**

🔧 **AI Integration** (Required for actual calls)
- Currently using placeholder
- Need to integrate real AI calling service
- Edit: `backend/services/aiService.js`
- Options: Twilio, Vonage, Custom API

## 📱 Testing Without AI Service

You can test the system without AI integration:

### Manual Webhook Test
```bash
# Simulate AI response
curl -X POST http://localhost:5000/webhook/ai-response \
  -H "Content-Type: application/json" \
  -d '{
    "callLogId": "YOUR_CALL_LOG_ID",
    "status": "completed",
    "duration": 120,
    "result": "interested",
    "response": "Customer is interested in the product",
    "recordingUrl": "https://example.com/recording.mp3"
  }'
```

This will:
- Update call status
- Set result
- Trigger follow-up logic
- Update UI

## 🔍 Verify Everything Works

### Check Backend Health
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "AI Calling Backend Running"
}
```

### Check Frontend
1. Dashboard shows stats
2. Campaign page loads form
3. Live page shows "No active calls"
4. Logs page shows empty table
5. Settings page loads configuration

### Check Database
```bash
# Connect to MongoDB
mongosh

# Switch to database
use ai-calling

# Check collections
show collections

# View campaigns
db.campaigns.find()

# View call logs
db.calllogs.find()
```

## 🐛 Troubleshooting

### Frontend won't start
```bash
cd calling
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend won't start
```bash
cd calling/backend
rm -rf node_modules package-lock.json
npm install
npm start
```

### MongoDB connection error
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Try: `mongodb://127.0.0.1:27017/ai-calling`

### CORS errors
- Backend already has CORS enabled
- Check if backend is running on port 5000
- Verify `VITE_API_URL` in frontend `.env`

### API calls fail
- Check backend console for errors
- Verify MongoDB is connected
- Check network tab in browser DevTools

## 📚 Next Steps

1. **Integrate Real AI Service**
   - Choose provider (Twilio, Vonage, etc.)
   - Get API credentials
   - Update `backend/services/aiService.js`

2. **Add Authentication**
   - Implement user login
   - Add JWT tokens
   - Protect routes

3. **Deploy to Production**
   - Frontend: Vercel, Netlify
   - Backend: Heroku, AWS, DigitalOcean
   - Database: MongoDB Atlas

4. **Add More Features**
   - Campaign scheduling
   - Analytics dashboard
   - Export call logs
   - SMS notifications
   - Email reports

## 🎉 You're Ready!

Your AI Calling System is now running locally. Start creating campaigns and testing the workflow!

**Need Help?**
- Check `README.md` for detailed documentation
- See `PROJECT_STRUCTURE.md` for architecture details
- Review `backend/README.md` for API documentation
