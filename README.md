# 🤖 AI CALLING CRM SYSTEM

A complete AI-powered calling and CRM system with multi-language support, automated follow-ups, and comprehensive lead management.

![Status](https://img.shields.io/badge/Status-Ready%20to%20Use-success)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green)
![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue)
![Database](https://img.shields.io/badge/Database-MongoDB-brightgreen)

---

## 🎯 QUICK START

### Option 1: Automated Startup (Recommended)
```bash
# Windows Batch
start-app.bat

# Or PowerShell
./start-app.ps1
```

### Option 2: Manual Startup
```bash
# 1. Start MongoDB
net start MongoDB

# 2. Start Backend (Terminal 1)
cd calling/backend
npm start

# 3. Start Frontend (Terminal 2)
cd calling
npm run dev
```

### 🔐 Login Credentials
- **Email:** demo@example.com
- **Password:** demo123

---

## ✨ FEATURES

### 🎨 User Interface
- **Modern Design:** Professional UI with #23436c and #3a97e3 color scheme
- **Left Sidebar Navigation:** 280px width with animated icons
- **Responsive Layout:** Works on desktop, tablet, and mobile
- **Dark Theme:** Eye-friendly dark mode
- **Smooth Animations:** Hover effects and transitions

### 🔐 Authentication System
- **Secure Login/Signup:** JWT token-based authentication
- **Password Hashing:** Bcrypt with 10 salt rounds
- **Session Management:** 7-day token expiration
- **Protected Routes:** Middleware authentication
- **User Profiles:** Avatar, role, and settings

### 📞 AI Calling Features
- **Multi-Language Support:** Hindi, English, Kannada
- **Sentiment Analysis:** Real-time emotion detection
- **Call Recording:** Automatic recording and transcription
- **Live Monitoring:** Real-time call status dashboard
- **Auto Follow-up:** Scheduled callbacks based on call outcome
- **Call Transfer:** Transfer to owner when requested
- **Call Analytics:** Duration, outcome, sentiment tracking

### 👥 Lead Management
- **CRUD Operations:** Create, Read, Update, Delete leads
- **Import/Export:** Excel and Google Sheets integration
- **Lead Scoring:** AI-powered lead quality scoring
- **Status Tracking:** New, Contacted, Qualified, Converted
- **Custom Fields:** 30+ fields including demographics
- **Bulk Operations:** Mass update and delete
- **Search & Filter:** Advanced filtering options

### 📊 CRM Pipeline
- **Drag & Drop:** Visual pipeline management
- **Multiple Stages:** Customizable deal stages
- **Deal Tracking:** Revenue and probability tracking
- **Pipeline Analytics:** Conversion rates and metrics
- **Activity Timeline:** Complete interaction history

### 💬 WhatsApp Integration
- **Auto Messaging:** Automated message sending
- **Template Management:** Pre-defined message templates
- **Bulk Messaging:** Send to multiple contacts
- **Message Scheduling:** Schedule messages for later
- **Delivery Status:** Track message delivery

### 📈 Analytics & Reports
- **Call Statistics:** Total calls, duration, success rate
- **Conversion Metrics:** Lead to customer conversion
- **Performance Charts:** Visual data representation
- **Export Reports:** PDF and Excel export
- **Real-time Dashboard:** Live stats and KPIs

### 📅 Calendar & Scheduling
- **Appointment Booking:** Schedule calls and meetings
- **Reminder System:** Email and SMS reminders
- **Calendar View:** Day, week, month views
- **Sync Integration:** Google Calendar sync

---

## 🏗️ ARCHITECTURE

### Backend Stack
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT + Bcrypt
- **API Integration:** Bland AI, Twilio, WhatsApp
- **File Processing:** XLSX, Google Sheets API

### Frontend Stack
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Styling:** CSS3 with CSS Variables
- **State Management:** React Hooks

### Database Schema
```
Users
├── name, email, password (hashed)
├── role (user/admin)
├── avatar, isActive
└── timestamps

Leads
├── Basic Info (name, email, phone)
├── Demographics (age, gender, location)
├── Business Info (company, designation)
├── Status & Score
└── timestamps

CallLogs
├── Lead reference
├── Call details (duration, status)
├── AI data (language, sentiment, summary)
├── Recording URL
└── timestamps

Settings
├── API Keys (Bland AI, Twilio, WhatsApp)
├── Owner phones
├── Business settings
└── timestamps
```

---

## 📁 PROJECT STRUCTURE

```
calling/
├── backend/                    # Backend Server
│   ├── models/                # Database Models
│   │   ├── User.js           # User authentication
│   │   ├── Lead.js           # Lead management
│   │   ├── CallLog.js        # Call records
│   │   ├── Campaign.js       # Campaign data
│   │   └── Settings.js       # App settings
│   │
│   ├── routes/               # API Routes
│   │   ├── auth.js          # Authentication
│   │   ├── leads.js         # Lead CRUD
│   │   ├── call.js          # AI calling
│   │   ├── campaign.js      # Campaigns
│   │   ├── settings.js      # Settings
│   │   ├── webhook.js       # Webhooks
│   │   └── excel.js         # Excel import/export
│   │
│   ├── services/            # Business Logic
│   │   ├── aiService.js     # AI features
│   │   ├── twilioService.js # Calling service
│   │   ├── whatsappService.js # WhatsApp
│   │   ├── googleSheetsService.js # Sheets
│   │   └── followUpService.js # Follow-ups
│   │
│   ├── .env                 # Environment variables
│   ├── server.js            # Main server file
│   └── package.json         # Dependencies
│
├── src/                      # Frontend Source
│   ├── components/          # React Components
│   │   ├── Login.jsx       # Login page
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── LeadsManager.jsx # Lead management
│   │   ├── CRMPipeline.jsx # Pipeline view
│   │   ├── Analytics.jsx   # Analytics
│   │   ├── Calendar.jsx    # Calendar
│   │   ├── WhatsAppManager.jsx # WhatsApp
│   │   └── *.css           # Component styles
│   │
│   ├── App.jsx             # Main app component
│   ├── App.css             # Global styles
│   └── main.jsx            # Entry point
│
├── start-app.bat            # Windows startup script
├── start-app.ps1            # PowerShell startup script
├── START_APPLICATION.md     # Startup guide
├── LOGIN_TESTING_GUIDE.md   # Login testing
└── README.md               # This file
```

---

## 🔌 API ENDPOINTS

### Authentication
```
POST   /api/auth/signup          # Create account
POST   /api/auth/login           # Login
GET    /api/auth/me              # Get current user
PUT    /api/auth/profile         # Update profile
PUT    /api/auth/change-password # Change password
POST   /api/auth/logout          # Logout
```

### Leads
```
GET    /api/leads                # Get all leads
POST   /api/leads                # Create lead
GET    /api/leads/:id            # Get single lead
PUT    /api/leads/:id            # Update lead
DELETE /api/leads/:id            # Delete lead
POST   /api/leads/import         # Import from Excel
GET    /api/leads/export         # Export to Excel
GET    /api/leads/stats          # Get statistics
```

### AI Calling
```
POST   /api/ai/call/initiate     # Start AI call
POST   /api/ai/call/webhook      # Call status webhook
POST   /api/ai/call/transfer     # Transfer to owner
GET    /api/ai/call/analytics    # Call analytics
GET    /api/ai/call/logs         # Get call logs
```

### Settings
```
GET    /api/ai/settings          # Get settings
PUT    /api/ai/settings          # Update settings
```

---

## 🎨 COLOR SCHEME

```css
/* Primary Colors */
--primary-dark: #23436c;    /* Sidebar, headers, cards */
--primary-blue: #3a97e3;    /* Buttons, active states */
--light-blue: #5ab0f0;      /* Gradients, hover effects */
--white: #ffffff;           /* Text, icons */

/* Semantic Colors */
--success: #10b981;         /* Success states */
--warning: #f59e0b;         /* Warning states */
--error: #ef4444;           /* Error states */
--info: #3b82f6;            /* Info states */
```

---

## 🔧 CONFIGURATION

### Environment Variables (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ai-calling

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_in_production

# AI Services
BLAND_API_KEY=your_bland_ai_api_key_here

# Backend URL
BACKEND_URL=http://localhost:5000
```

### Required API Keys
1. **Bland AI:** Get from https://bland.ai
2. **Twilio:** Get from https://twilio.com
3. **WhatsApp Business API:** Get from Meta
4. **Google Sheets API:** Get from Google Cloud Console

---

## 📦 INSTALLATION

### Prerequisites
- Node.js 18+ installed
- MongoDB installed and running
- Git installed

### Steps
```bash
# 1. Clone repository
git clone <repository-url>
cd calling

# 2. Install frontend dependencies
npm install

# 3. Install backend dependencies
cd backend
npm install

# 4. Configure environment
cp .env.example .env
# Edit .env with your API keys

# 5. Create demo user
node create-demo-user.js

# 6. Start application
cd ..
./start-app.bat  # or start-app.ps1
```

---

## 🧪 TESTING

### Test Login
```bash
# API Test
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo123"}'

# Expected Response
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Test Health
```bash
curl http://localhost:5000/health

# Expected Response
{
  "status": "OK",
  "message": "AI Calling Backend Running"
}
```

---

## 🐛 TROUBLESHOOTING

### MongoDB Connection Error
```bash
# Check if MongoDB is running
Get-Service -Name MongoDB

# Start MongoDB
net start MongoDB

# Check MongoDB logs
C:\Program Files\MongoDB\Server\<version>\log\mongod.log
```

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

### Login Not Working
1. Verify MongoDB is running
2. Verify backend is running on port 5000
3. Check browser console for errors
4. Recreate demo user: `node create-demo-user.js`

---

## 📚 DOCUMENTATION

- **[START_APPLICATION.md](START_APPLICATION.md)** - Quick start guide
- **[LOGIN_TESTING_GUIDE.md](LOGIN_TESTING_GUIDE.md)** - Login testing
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[AUTH_GUIDE.md](AUTH_GUIDE.md)** - Authentication guide
- **[BLAND_AI_SETUP.md](backend/BLAND_AI_SETUP.md)** - Bland AI setup
- **[MONGODB_SETUP.md](backend/MONGODB_SETUP.md)** - MongoDB setup

---

## 🚀 DEPLOYMENT

### Production Checklist
- [ ] Change JWT_SECRET to strong random string
- [ ] Update MONGODB_URI to production database
- [ ] Add all API keys to .env
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up MongoDB backups
- [ ] Configure logging
- [ ] Set up monitoring

### Deployment Platforms
- **Backend:** Heroku, AWS, DigitalOcean, Railway
- **Frontend:** Vercel, Netlify, AWS S3 + CloudFront
- **Database:** MongoDB Atlas, AWS DocumentDB

---

## 📄 LICENSE

This project is proprietary software. All rights reserved.

---

## 👨‍💻 SUPPORT

For issues or questions:
1. Check documentation files
2. Review troubleshooting section
3. Check MongoDB and backend logs
4. Verify all environment variables

---

## 🎉 YOU'RE READY!

Your AI Calling CRM system is fully configured and ready to use!

**Quick Start:**
1. Run `start-app.bat`
2. Open http://localhost:5173
3. Login with demo@example.com / demo123
4. Start managing your leads! 🚀

---

**Made with ❤️ for efficient lead management and AI-powered calling**
