# 🤖 AI Calling & Conversation Engine

> Complete AI-powered calling system with multi-language support, live monitoring, and automated follow-ups.

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**📚 [Documentation Index](INDEX.md)** | **🚀 [Quick Start](QUICK_START.md)** | **📋 [Checklist](CHECKLIST.md)** | **🏗️ [Architecture](ARCHITECTURE.md)**

## 🚀 Features

### Frontend (React + Vite + Tailwind)
- ✅ Campaign Setup Page
- ✅ AI Script Editor with dynamic variables
- ✅ Live Call Monitoring Dashboard
- ✅ Call Logs with filtering
- ✅ AI Settings Configuration
- ✅ Real-time updates

### Backend (Node.js + Express + MongoDB)
- ✅ Campaign Management APIs
- ✅ Call Trigger & Processing
- ✅ AI Integration Layer
- ✅ Multi-language Support (Hindi, English, Tamil)
- ✅ Webhook for AI responses
- ✅ Automatic Follow-up Logic
- ✅ Retry Mechanism

## 📦 Installation

### Frontend Setup
```bash
cd calling
npm install
cp .env.example .env
npm run dev
```

### Backend Setup
```bash
cd calling/backend
npm install
cp .env.example .env
npm start
```

## 🔧 Configuration

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=your_ai_api_key_here
AI_API_URL=https://api.ai-service.com/v1
NODE_ENV=development
```

## 📱 Usage

### 1. Create Campaign
- Go to Campaign page
- Enter campaign name and script
- Use variables: `{name}`, `{phone}`, `{company}`
- Select language and voice
- Choose trigger type (Auto/Manual)

### 2. Trigger Calls
Make API call:
```javascript
POST /api/ai/call
{
  "campaignId": "campaign_id",
  "leadId": "lead_123",
  "name": "John Doe",
  "phone": "+1234567890"
}
```

### 3. Monitor Live Calls
- Visit Live Monitoring page
- See ongoing calls in real-time
- Track call duration and status

### 4. View Call Logs
- Check all call history
- Filter by status
- See results and responses

### 5. Configure Settings
- Set default language
- Configure retry count
- Set calling hours
- Adjust voice speed

## 🔄 System Flow

```
Campaign Created
    ↓
Lead Assigned
    ↓
Call Trigger
    ↓
AI Conversation
    ↓
Response Received
    ↓
Database Update
    ↓
Follow-up Action
```

## 🎯 Follow-up Logic

- **Interested** → Schedule meeting
- **Not Interested** → Close lead
- **Callback** → Schedule callback
- **No Response** → Retry (max 3 times)

## 🔐 Security

- API keys stored in backend
- HTTPS communication
- Environment variables for sensitive data
- Role-based access (to be implemented)

## 🛠️ Tech Stack

**Frontend:**
- React 19
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide Icons

**Backend:**
- Node.js
- Express
- MongoDB
- Mongoose

## 📊 Database Schema

### Campaign
- name, script, language, voice, triggerType, status

### CallLog
- campaignId, leadId, name, phone, status, duration, result, response, recordingUrl

### Settings
- defaultLanguage, retryCount, callTimingStart, callTimingEnd, voiceSpeed

## 🔌 AI Integration

Replace the placeholder in `backend/services/aiService.js` with your actual AI calling service:
- Twilio
- Vonage
- Custom AI voice API
- Or any other provider

## 📝 API Documentation

See `backend/README.md` for detailed API documentation.

## 🚦 Development

**Frontend:**
```bash
npm run dev     # Start dev server
npm run build   # Build for production
npm run preview # Preview production build
```

**Backend:**
```bash
npm start       # Start server
npm run dev     # Start with auto-reload
```

## 📄 License

MIT
