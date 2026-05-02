# AI Calling System - Project Structure

## 📁 Complete Directory Structure

```
calling/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx          # Main dashboard with stats
│   │   │   ├── CampaignSetup.jsx      # Create/edit campaigns
│   │   │   ├── LiveMonitoring.jsx     # Real-time call monitoring
│   │   │   ├── CallLogs.jsx           # Call history table
│   │   │   └── Settings.jsx           # AI settings configuration
│   │   ├── services/
│   │   │   └── api.js                 # API service layer
│   │   ├── App.jsx                    # Main app with routing
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles + Tailwind
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
└── backend/
    ├── models/
    │   ├── Campaign.js                # Campaign schema
    │   ├── CallLog.js                 # Call log schema
    │   └── Settings.js                # Settings schema
    ├── routes/
    │   ├── campaign.js                # Campaign CRUD APIs
    │   ├── call.js                    # Call trigger & logs APIs
    │   ├── settings.js                # Settings APIs
    │   └── webhook.js                 # AI response webhook
    ├── services/
    │   ├── aiService.js               # AI integration & script processing
    │   └── followUpService.js         # Follow-up logic & retry
    ├── server.js                      # Express server setup
    ├── package.json
    ├── .env.example
    └── README.md
```

## 🎯 Component Responsibilities

### Frontend Components

**Dashboard.jsx**
- Display total calls, active calls, interested/not-interested stats
- Show campaign count and success rate
- Real-time statistics

**CampaignSetup.jsx**
- Create new campaigns
- Configure script with dynamic variables
- Select language, voice, trigger type
- Form validation

**LiveMonitoring.jsx**
- Show ongoing calls in real-time
- Display call duration (updates every 5 seconds)
- Show caller name, phone, campaign
- Auto-refresh functionality

**CallLogs.jsx**
- Display all call history in table format
- Filter by status (all, completed, ongoing, failed, pending)
- Show name, phone, status, duration, result, date
- Color-coded status indicators

**Settings.jsx**
- Configure default language
- Set retry count (0-10)
- Define calling hours (start/end time)
- Adjust voice speed (0.5x - 2.0x)

### Backend Routes

**campaign.js**
- `POST /` - Create campaign
- `GET /` - Get all campaigns
- `GET /:id` - Get single campaign
- `PUT /:id` - Update campaign
- `DELETE /:id` - Delete campaign

**call.js**
- `POST /` - Trigger new call
- `GET /` - Get all calls (with filters)
- `GET /:id` - Get single call
- `GET /live/ongoing` - Get active calls

**settings.js**
- `GET /` - Get settings
- `PUT /` - Update settings

**webhook.js**
- `POST /ai-response` - Receive AI call results

### Backend Services

**aiService.js**
- `processScript()` - Replace dynamic variables
- `triggerAICall()` - Call AI API
- `detectLanguage()` - Detect text language
- `getResponseInLanguage()` - Multi-language responses

**followUpService.js**
- `handleFollowUp()` - Process call results
- `scheduleRetry()` - Create retry call logs
- `isWithinCallingHours()` - Check calling time

## 🔄 Data Flow

### 1. Campaign Creation Flow
```
User fills form → CampaignSetup.jsx
    ↓
campaignAPI.create() → api.js
    ↓
POST /api/ai/campaign → campaign.js
    ↓
Save to MongoDB → Campaign model
    ↓
Return success → Update UI
```

### 2. Call Trigger Flow
```
API call with lead data → call.js
    ↓
Fetch campaign → Campaign model
    ↓
Process script → aiService.processScript()
    ↓
Create call log → CallLog model
    ↓
Trigger AI call → aiService.triggerAICall()
    ↓
AI API processes call (async)
    ↓
AI sends webhook → webhook.js
    ↓
Update call log → CallLog model
    ↓
Handle follow-up → followUpService.handleFollowUp()
```

### 3. Live Monitoring Flow
```
LiveMonitoring.jsx loads
    ↓
Fetch live calls every 5s → callAPI.getLive()
    ↓
GET /api/ai/call/live/ongoing → call.js
    ↓
Query status='calling' → CallLog model
    ↓
Return active calls → Update UI
```

## 🗄️ Database Collections

### campaigns
```javascript
{
  _id: ObjectId,
  name: "Summer Sale Campaign",
  script: "Hello {name}, we have special offer...",
  language: "english",
  voice: "female",
  triggerType: "auto",
  status: "active",
  createdAt: Date,
  updatedAt: Date
}
```

### calllogs
```javascript
{
  _id: ObjectId,
  campaignId: ObjectId,
  leadId: "lead_123",
  name: "John Doe",
  phone: "+1234567890",
  status: "completed",
  duration: 120,
  result: "interested",
  response: "Customer wants callback tomorrow",
  recordingUrl: "https://...",
  retryCount: 0,
  createdAt: Date,
  completedAt: Date
}
```

### settings
```javascript
{
  _id: ObjectId,
  defaultLanguage: "english",
  retryCount: 3,
  callTimingStart: "09:00",
  callTimingEnd: "18:00",
  voiceSpeed: 1.0,
  updatedAt: Date
}
```

## 🔌 API Integration Points

### AI Service Integration
Location: `backend/services/aiService.js`

Replace placeholder with actual AI calling service:
```javascript
const response = await fetch(`${aiApiUrl}/call`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    phone,
    script,
    language,
    voice,
    webhookUrl
  })
});
```

### Webhook Endpoint
Your AI service should call:
```
POST http://your-backend-url/webhook/ai-response
{
  "callLogId": "...",
  "status": "completed",
  "duration": 120,
  "result": "interested",
  "response": "Customer response text",
  "recordingUrl": "https://..."
}
```

## 🚀 Deployment Checklist

### Frontend
- [ ] Set `VITE_API_URL` to production backend URL
- [ ] Run `npm run build`
- [ ] Deploy `dist/` folder to hosting (Vercel, Netlify, etc.)

### Backend
- [ ] Set production MongoDB URI
- [ ] Configure AI API credentials
- [ ] Set `BACKEND_URL` for webhook
- [ ] Deploy to server (Heroku, AWS, DigitalOcean, etc.)
- [ ] Enable HTTPS
- [ ] Set up MongoDB Atlas or managed database

## 🔐 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=your_ai_api_key
AI_API_URL=https://api.ai-service.com/v1
BACKEND_URL=http://localhost:5000
NODE_ENV=development
```

## 📝 Next Steps

1. **Install Dependencies**
   ```bash
   # Frontend
   cd calling
   npm install
   
   # Backend
   cd calling/backend
   npm install
   ```

2. **Setup MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in backend `.env`

3. **Configure AI Service**
   - Get API key from your AI calling provider
   - Update `aiService.js` with actual integration

4. **Start Development**
   ```bash
   # Terminal 1 - Backend
   cd calling/backend
   npm start
   
   # Terminal 2 - Frontend
   cd calling
   npm run dev
   ```

5. **Test the System**
   - Create a campaign
   - Trigger a test call
   - Monitor live calls
   - Check call logs
   - Configure settings
