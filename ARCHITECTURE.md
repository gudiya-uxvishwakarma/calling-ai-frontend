# 🏗️ System Architecture

## 📊 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                     http://localhost:5173                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP/REST API
                         │
┌────────────────────────▼────────────────────────────────────┐
│                    REACT FRONTEND                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Components                                          │   │
│  │  • Dashboard      • CampaignSetup                    │   │
│  │  • LiveMonitoring • CallLogs                         │   │
│  │  • Settings                                          │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services                                            │   │
│  │  • api.js (Axios) - API Communication                │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ axios.post/get/put/delete
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   EXPRESS BACKEND                            │
│                  http://localhost:5000                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes (API Endpoints)                              │   │
│  │  • /api/ai/campaign  • /api/ai/call                  │   │
│  │  • /api/ai/settings  • /webhook/ai-response          │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Services (Business Logic)                           │   │
│  │  • aiService.js      - AI integration & processing   │   │
│  │  • followUpService.js - Follow-up & retry logic      │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Models (Database Schemas)                           │   │
│  │  • Campaign.js  • CallLog.js  • Settings.js          │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Mongoose ODM
                         │
┌────────────────────────▼────────────────────────────────────┐
│                      MONGODB                                 │
│                mongodb://localhost:27017                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Collections                                         │   │
│  │  • campaigns  • calllogs  • settings                 │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   EXTERNAL AI SERVICE                        │
│                  (Twilio / Vonage / Custom)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  • Voice Calling API                                 │   │
│  │  • Speech Recognition                                │   │
│  │  • Text-to-Speech                                    │   │
│  │  • Conversation AI                                   │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Webhook Callback
                         │
                         └──────────► /webhook/ai-response
```

## 🔄 Data Flow Diagrams

### 1. Campaign Creation Flow

```
User
  │
  │ 1. Fill form (name, script, language, voice)
  ▼
CampaignSetup.jsx
  │
  │ 2. campaignAPI.create(data)
  ▼
api.js
  │
  │ 3. POST /api/ai/campaign
  ▼
campaign.js (Route)
  │
  │ 4. new Campaign(data)
  ▼
Campaign.js (Model)
  │
  │ 5. save()
  ▼
MongoDB
  │
  │ 6. Success response
  ▼
User (Success message)
```

### 2. Call Trigger Flow

```
API Request
  │
  │ 1. POST /api/ai/call
  │    { campaignId, leadId, name, phone }
  ▼
call.js (Route)
  │
  ├─► 2. Fetch Campaign from DB
  │
  ├─► 3. Process Script
  │    processScript(script, {name, phone})
  │    "Hello {name}" → "Hello John"
  │
  ├─► 4. Create CallLog
  │    status: 'calling'
  │
  └─► 5. Trigger AI Call (async)
       │
       ▼
    aiService.triggerAICall()
       │
       │ 6. Call External AI API
       ▼
    AI Service (External)
       │
       │ 7. Process call
       │    - Dial number
       │    - Play script
       │    - Record conversation
       │    - Analyze response
       │
       │ 8. Send webhook
       ▼
    /webhook/ai-response
       │
       │ 9. Update CallLog
       │    status: 'completed'
       │    result: 'interested'
       │
       └─► 10. Handle Follow-up
            │
            ├─► Interested → Schedule meeting
            ├─► Not Interested → Close lead
            ├─► Callback → Schedule callback
            └─► No Response → Retry
```

### 3. Live Monitoring Flow

```
LiveMonitoring.jsx
  │
  │ Every 5 seconds
  │
  ├─► callAPI.getLive()
  │
  ▼
GET /api/ai/call/live/ongoing
  │
  ▼
CallLog.find({ status: 'calling' })
  │
  ▼
MongoDB
  │
  │ Return active calls
  ▼
LiveMonitoring.jsx
  │
  │ Update UI
  │ - Show caller name
  │ - Show phone number
  │ - Show duration
  │ - Show campaign
  ▼
User sees live calls
```

### 4. Follow-up Logic Flow

```
Webhook Received
  │
  ▼
Check Result
  │
  ├─► Interested
  │    │
  │    └─► Schedule Meeting
  │         • Update CRM
  │         • Send calendar invite
  │         • Notify sales team
  │
  ├─► Not Interested
  │    │
  │    └─► Close Lead
  │         • Mark as closed
  │         • Update status
  │         • Archive record
  │
  ├─► Callback
  │    │
  │    └─► Schedule Callback
  │         • Create reminder
  │         • Set callback time
  │         • Notify agent
  │
  └─► No Response
       │
       └─► Check Retry Count
            │
            ├─► < Max Retries
            │    │
            │    └─► Schedule Retry
            │         • Create new CallLog
            │         • Increment retryCount
            │         • Queue for later
            │
            └─► >= Max Retries
                 │
                 └─► Close Lead
                      • Mark as unreachable
                      • Update status
```

## 🗂️ Component Hierarchy

```
App.jsx
│
├─► Navigation Bar
│    ├─► Dashboard Link
│    ├─► Campaign Link
│    ├─► Live Link
│    ├─► Logs Link
│    └─► Settings Link
│
└─► Routes
     │
     ├─► / → Dashboard.jsx
     │        ├─► StatCard (Total Calls)
     │        ├─► StatCard (Active Calls)
     │        ├─► StatCard (Interested)
     │        ├─► StatCard (Not Interested)
     │        └─► Quick Stats Panel
     │
     ├─► /campaign → CampaignSetup.jsx
     │                ├─► Campaign Name Input
     │                ├─► Script Textarea
     │                ├─► Language Select
     │                ├─► Voice Select
     │                ├─► Trigger Type Select
     │                └─► Submit Button
     │
     ├─► /live → LiveMonitoring.jsx
     │            ├─► Active Call Count Badge
     │            └─► Call Cards (map)
     │                 ├─► Caller Info
     │                 ├─► Duration Timer
     │                 └─► Status Badge
     │
     ├─► /logs → CallLogs.jsx
     │            ├─► Filter Dropdown
     │            └─► Call Table
     │                 ├─► Table Header
     │                 └─► Table Rows (map)
     │                      ├─► Name
     │                      ├─► Phone
     │                      ├─► Status Icon
     │                      ├─► Duration
     │                      ├─► Result Badge
     │                      └─► Date
     │
     └─► /settings → Settings.jsx
                      ├─► Language Select
                      ├─► Retry Count Input
                      ├─► Call Timing Inputs
                      ├─► Voice Speed Slider
                      └─► Save Button
```

## 🔌 API Endpoints Map

```
Backend Server (Express)
│
├─► /health
│    └─► GET - Health check
│
├─► /api/ai/campaign
│    ├─► POST   - Create campaign
│    ├─► GET    - Get all campaigns
│    ├─► GET    /:id - Get single campaign
│    ├─► PUT    /:id - Update campaign
│    └─► DELETE /:id - Delete campaign
│
├─► /api/ai/call
│    ├─► POST - Trigger call
│    ├─► GET  - Get all calls (with filters)
│    ├─► GET  /:id - Get single call
│    └─► GET  /live/ongoing - Get active calls
│
├─► /api/ai/settings
│    ├─► GET - Get settings
│    └─► PUT - Update settings
│
└─► /webhook/ai-response
     └─► POST - Receive AI call results
```

## 💾 Database Schema Relationships

```
┌─────────────────────┐
│     campaigns       │
│─────────────────────│
│ _id (ObjectId)      │◄─────┐
│ name                │      │
│ script              │      │
│ language            │      │
│ voice               │      │
│ triggerType         │      │
│ status              │      │
│ createdAt           │      │
│ updatedAt           │      │
└─────────────────────┘      │
                             │
                             │ campaignId (FK)
                             │
┌─────────────────────┐      │
│     calllogs        │      │
│─────────────────────│      │
│ _id (ObjectId)      │      │
│ campaignId          │──────┘
│ leadId              │
│ name                │
│ phone               │
│ status              │
│ duration            │
│ result              │
│ response            │
│ recordingUrl        │
│ retryCount          │
│ createdAt           │
│ completedAt         │
└─────────────────────┘

┌─────────────────────┐
│      settings       │
│─────────────────────│
│ _id (ObjectId)      │
│ defaultLanguage     │
│ retryCount          │
│ callTimingStart     │
│ callTimingEnd       │
│ voiceSpeed          │
│ updatedAt           │
└─────────────────────┘
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────┐
│           Security Layers               │
├─────────────────────────────────────────┤
│                                         │
│  1. Environment Variables               │
│     • API keys not in code              │
│     • Database credentials secured      │
│     • .env files in .gitignore          │
│                                         │
│  2. CORS Configuration                  │
│     • Controlled origin access          │
│     • Configured in Express             │
│                                         │
│  3. Input Validation                    │
│     • Mongoose schema validation        │
│     • Required field checks             │
│     • Enum constraints                  │
│                                         │
│  4. Error Handling                      │
│     • Try-catch blocks                  │
│     • Proper error responses            │
│     • No sensitive data in errors       │
│                                         │
│  5. API Security (To Implement)         │
│     • JWT authentication                │
│     • Rate limiting                     │
│     • Request validation                │
│                                         │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCTION                            │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Frontend (Vercel/Netlify)                              │
│  • Static files from /dist                              │
│  • CDN distribution                                     │
│  • HTTPS enabled                                        │
│  • Environment: VITE_API_URL=https://api.domain.com    │
│                                                          │
│  Backend (Heroku/AWS/DigitalOcean)                      │
│  • Node.js server                                       │
│  • Environment variables configured                     │
│  • HTTPS enabled                                        │
│  • Auto-scaling enabled                                 │
│                                                          │
│  Database (MongoDB Atlas)                               │
│  • Managed MongoDB cluster                              │
│  • Automatic backups                                    │
│  • Replica sets                                         │
│  • Connection string in env                             │
│                                                          │
│  AI Service (External)                                  │
│  • Twilio/Vonage/Custom                                 │
│  • API credentials in env                               │
│  • Webhook configured                                   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 📈 Scalability Considerations

```
Current Architecture → Future Scaling

1. Single Server
   → Load Balancer + Multiple Servers

2. Direct MongoDB Connection
   → Connection Pooling + Read Replicas

3. Synchronous Processing
   → Queue System (Bull/RabbitMQ)

4. In-Memory State
   → Redis Cache

5. Manual Retry
   → Automated Job Scheduler

6. Single Region
   → Multi-Region Deployment

7. No Monitoring
   → APM (New Relic/DataDog)
```

This architecture provides a solid foundation for a production-ready AI calling system with room for growth and optimization.
