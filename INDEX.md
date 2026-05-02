# 📚 AI Calling System - Documentation Index

Welcome to the AI Calling & Conversation Engine documentation. This index will help you find the information you need quickly.

## 🚀 Getting Started

**New to the project? Start here:**

1. **[README.md](README.md)** - Project overview and main documentation
2. **[QUICK_START.md](QUICK_START.md)** - 10-minute setup guide
3. **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - What's been built

## 📖 Documentation Files

### Essential Documentation

| File | Purpose | When to Read |
|------|---------|--------------|
| **[README.md](README.md)** | Main project documentation | First time setup |
| **[QUICK_START.md](QUICK_START.md)** | Step-by-step setup guide | Getting started |
| **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** | Complete feature list | Understanding what's built |
| **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** | Architecture & data flow | Understanding the system |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | Visual diagrams & architecture | Deep dive into design |
| **[CHECKLIST.md](CHECKLIST.md)** | Setup & deployment checklist | Before deployment |
| **[backend/README.md](backend/README.md)** | Backend API documentation | Working with APIs |

### Quick Reference

**Need to...**
- **Setup the project?** → [QUICK_START.md](QUICK_START.md)
- **Understand the architecture?** → [ARCHITECTURE.md](ARCHITECTURE.md)
- **See what's implemented?** → [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
- **Deploy to production?** → [CHECKLIST.md](CHECKLIST.md)
- **Work with APIs?** → [backend/README.md](backend/README.md)
- **Understand data flow?** → [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## 🗂️ Project Structure

```
calling/
├── 📄 Documentation Files
│   ├── README.md                    # Main documentation
│   ├── QUICK_START.md              # Setup guide
│   ├── IMPLEMENTATION_SUMMARY.md   # Feature summary
│   ├── PROJECT_STRUCTURE.md        # Architecture details
│   ├── ARCHITECTURE.md             # Visual diagrams
│   ├── CHECKLIST.md                # Deployment checklist
│   └── INDEX.md                    # This file
│
├── 🎨 Frontend (React + Vite + Tailwind)
│   ├── src/
│   │   ├── components/             # 5 main pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CampaignSetup.jsx
│   │   │   ├── LiveMonitoring.jsx
│   │   │   ├── CallLogs.jsx
│   │   │   └── Settings.jsx
│   │   ├── services/
│   │   │   └── api.js             # API service layer
│   │   ├── App.jsx                # Main app
│   │   └── index.css              # Styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── 🔧 Backend (Node.js + Express + MongoDB)
│   └── backend/
│       ├── models/                # Database schemas
│       │   ├── Campaign.js
│       │   ├── CallLog.js
│       │   └── Settings.js
│       ├── routes/                # API endpoints
│       │   ├── campaign.js
│       │   ├── call.js
│       │   ├── settings.js
│       │   └── webhook.js
│       ├── services/              # Business logic
│       │   ├── aiService.js
│       │   └── followUpService.js
│       ├── server.js              # Express server
│       ├── test-data.js           # Sample data script
│       ├── package.json
│       ├── .env.example
│       └── README.md              # Backend docs
│
└── 🚀 Startup Scripts
    ├── start.sh                   # Linux/Mac startup
    └── start.bat                  # Windows startup
```

## 📋 Feature Overview

### ✅ Implemented Features

**Frontend (5 Pages):**
- Dashboard with statistics
- Campaign setup with script editor
- Live call monitoring
- Call logs with filtering
- Settings configuration

**Backend (4 API Groups):**
- Campaign management APIs
- Call trigger & logs APIs
- Settings APIs
- Webhook for AI responses

**Core Functionality:**
- Multi-language support (Hindi, English, Tamil)
- Dynamic script variables
- Voice selection (Male/Female)
- Automatic follow-up logic
- Retry mechanism
- Real-time updates

## 🎯 Common Tasks

### Setup & Installation

```bash
# Quick setup (both frontend & backend)
./start.sh          # Linux/Mac
start.bat           # Windows

# Manual setup
cd calling
npm install
npm run dev

cd calling/backend
npm install
npm start
```

**Detailed Instructions:** [QUICK_START.md](QUICK_START.md)

### Load Test Data

```bash
cd calling/backend
node test-data.js
```

### API Testing

```bash
# Health check
curl http://localhost:5000/health

# Get campaigns
curl http://localhost:5000/api/ai/campaign

# Trigger call
curl -X POST http://localhost:5000/api/ai/call \
  -H "Content-Type: application/json" \
  -d '{"campaignId":"xxx","leadId":"lead_001","name":"John","phone":"+1234567890"}'
```

**Full API Documentation:** [backend/README.md](backend/README.md)

## 🔍 Understanding the System

### System Flow

```
Campaign Created → Lead Assigned → Call Triggered
    ↓
AI Conversation → Response Received → Database Updated
    ↓
Follow-up Action (Interested/Not Interested/Callback/Retry)
```

**Detailed Flow Diagrams:** [ARCHITECTURE.md](ARCHITECTURE.md)

### Data Flow

1. **User creates campaign** → Saved to MongoDB
2. **API triggers call** → AI service processes
3. **AI sends webhook** → Backend updates database
4. **Frontend polls** → Displays real-time data

**Complete Data Flow:** [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## 🔧 Configuration

### Environment Variables

**Frontend (.env):**
```
VITE_API_URL=http://localhost:5000
```

**Backend (.env):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=your_api_key
AI_API_URL=https://api.ai-service.com/v1
NODE_ENV=development
```

**Configuration Guide:** [QUICK_START.md](QUICK_START.md)

## 🚀 Deployment

### Deployment Steps

1. **Setup MongoDB Atlas** (cloud database)
2. **Deploy Backend** (Heroku/AWS/DigitalOcean)
3. **Deploy Frontend** (Vercel/Netlify)
4. **Configure AI Service** (Twilio/Vonage)
5. **Test Everything**

**Complete Checklist:** [CHECKLIST.md](CHECKLIST.md)

### Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database connection working
- [ ] AI service integrated
- [ ] Security measures in place

**Full Checklist:** [CHECKLIST.md](CHECKLIST.md)

## 🔌 AI Integration

### Integration Steps

1. Choose AI service provider (Twilio, Vonage, Custom)
2. Get API credentials
3. Update `backend/services/aiService.js`
4. Configure webhook URL
5. Test integration

**Integration Details:** [backend/README.md](backend/README.md)

### Supported AI Features

- Text-to-speech
- Speech-to-text
- Multi-language (Hindi, English, Tamil)
- Voice selection (Male/Female)
- Call recording
- Conversation AI

## 📊 API Reference

### Campaign APIs

```
POST   /api/ai/campaign      # Create campaign
GET    /api/ai/campaign      # Get all campaigns
GET    /api/ai/campaign/:id  # Get single campaign
PUT    /api/ai/campaign/:id  # Update campaign
DELETE /api/ai/campaign/:id  # Delete campaign
```

### Call APIs

```
POST /api/ai/call              # Trigger call
GET  /api/ai/call              # Get all calls
GET  /api/ai/call/:id          # Get single call
GET  /api/ai/call/live/ongoing # Get active calls
```

**Complete API Docs:** [backend/README.md](backend/README.md)

## 🐛 Troubleshooting

### Common Issues

**Frontend won't start:**
- Check if dependencies are installed
- Verify Node.js version (v18+)
- Check for port conflicts (5173)

**Backend won't start:**
- Check MongoDB connection
- Verify environment variables
- Check for port conflicts (5000)

**Database connection error:**
- Ensure MongoDB is running
- Check connection string
- Verify network access

**Detailed Troubleshooting:** [QUICK_START.md](QUICK_START.md)

## 📚 Learning Resources

### For Beginners

1. Start with [README.md](README.md) for overview
2. Follow [QUICK_START.md](QUICK_START.md) for setup
3. Read [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) to understand features

### For Developers

1. Study [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture
2. Review [ARCHITECTURE.md](ARCHITECTURE.md) for design patterns
3. Check [backend/README.md](backend/README.md) for API details

### For DevOps

1. Follow [CHECKLIST.md](CHECKLIST.md) for deployment
2. Review security sections in [CHECKLIST.md](CHECKLIST.md)
3. Setup monitoring as per [CHECKLIST.md](CHECKLIST.md)

## 🎓 Code Examples

### Create Campaign (Frontend)

```javascript
import { campaignAPI } from '../services/api';

const createCampaign = async () => {
  const data = {
    name: 'Summer Sale',
    script: 'Hello {name}, we have an offer for you',
    language: 'english',
    voice: 'female',
    triggerType: 'auto'
  };
  
  const response = await campaignAPI.create(data);
  console.log(response.data);
};
```

### Trigger Call (Backend)

```javascript
// POST /api/ai/call
{
  "campaignId": "campaign_id_here",
  "leadId": "lead_001",
  "name": "John Doe",
  "phone": "+1234567890"
}
```

**More Examples:** [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## 🔄 Update History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024 | Initial release with all core features |

## 📞 Support

### Getting Help

1. **Check Documentation** - Most answers are here
2. **Review Code Comments** - Code is well-documented
3. **Check Logs** - Frontend console & backend terminal
4. **Test Endpoints** - Use curl or Postman

### Reporting Issues

When reporting issues, include:
- What you were trying to do
- What happened instead
- Error messages (if any)
- Steps to reproduce
- Environment (OS, Node version, etc.)

## 🎉 Quick Links

**Essential:**
- [Main README](README.md)
- [Quick Start](QUICK_START.md)
- [API Docs](backend/README.md)

**Architecture:**
- [Project Structure](PROJECT_STRUCTURE.md)
- [Architecture Diagrams](ARCHITECTURE.md)
- [Implementation Summary](IMPLEMENTATION_SUMMARY.md)

**Deployment:**
- [Deployment Checklist](CHECKLIST.md)
- [Environment Setup](QUICK_START.md)

---

**Need something not listed here?**
Check the [README.md](README.md) or explore the codebase - it's well-organized and documented!

**Ready to start?**
Head to [QUICK_START.md](QUICK_START.md) for a 10-minute setup guide!
