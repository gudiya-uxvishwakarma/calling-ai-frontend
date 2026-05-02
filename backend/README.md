# AI Calling Backend

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=your_ai_api_key_here
AI_API_URL=https://api.ai-service.com/v1
NODE_ENV=development
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

### 4. Run Server
```bash
npm start
# or for development with auto-reload
npm run dev
```

## API Endpoints

### Campaign APIs
- `POST /api/ai/campaign` - Create campaign
- `GET /api/ai/campaign` - Get all campaigns
- `GET /api/ai/campaign/:id` - Get single campaign
- `PUT /api/ai/campaign/:id` - Update campaign
- `DELETE /api/ai/campaign/:id` - Delete campaign

### Call APIs
- `POST /api/ai/call` - Trigger call
- `GET /api/ai/call` - Get all calls
- `GET /api/ai/call/:id` - Get single call
- `GET /api/ai/call/live/ongoing` - Get live calls

### Settings APIs
- `GET /api/ai/settings` - Get settings
- `PUT /api/ai/settings` - Update settings

### Webhook
- `POST /webhook/ai-response` - AI response webhook

## Database Schema

### Campaign
```javascript
{
  name: String,
  script: String,
  language: 'hindi' | 'english' | 'tamil',
  voice: 'male' | 'female',
  triggerType: 'auto' | 'manual',
  status: 'active' | 'paused' | 'completed'
}
```

### CallLog
```javascript
{
  campaignId: ObjectId,
  leadId: String,
  name: String,
  phone: String,
  status: 'pending' | 'calling' | 'completed' | 'failed' | 'no-answer',
  duration: Number,
  result: 'interested' | 'not-interested' | 'callback' | 'no-response',
  response: String,
  recordingUrl: String,
  retryCount: Number
}
```

### Settings
```javascript
{
  defaultLanguage: 'hindi' | 'english' | 'tamil',
  retryCount: Number,
  callTimingStart: String,
  callTimingEnd: String,
  voiceSpeed: Number
}
```

## AI Integration

Replace the AI service integration in `services/aiService.js` with your actual AI calling API.

Current implementation is a placeholder that needs to be connected to:
- Twilio
- Vonage
- Custom AI voice service
- Or any other calling API

## Follow-up Logic

The system automatically handles:
- **Interested** → Schedule meeting
- **Not Interested** → Close lead
- **Callback** → Schedule callback
- **No Response** → Retry (based on retry count)
