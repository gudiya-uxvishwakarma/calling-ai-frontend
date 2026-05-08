# 🚀 Bland.ai Quick Start Guide

## ✅ Step-by-Step Setup (5 Minutes)

### Step 1: Get Bland.ai API Key (2 min)

1. **Sign up**: https://app.bland.ai/register
2. **Login**: https://app.bland.ai
3. **Get API Key**: Settings → API Keys → Create New
4. **Copy key**: Starts with `sk-...`

### Step 2: Add Credits (1 min)

1. Go to **Billing** in Bland.ai dashboard
2. Add **$10 minimum** (covers ~100 minutes of calls)
3. Each call costs ~$0.09-0.12 per minute

### Step 3: Configure Backend (1 min)

Open `calling/backend/.env` and update:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
BLAND_API_KEY=sk-your-actual-api-key-here
BACKEND_URL=http://localhost:5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
```

**Replace** `sk-your-actual-api-key-here` with your real API key!

### Step 4: Start Backend (1 min)

```bash
# Option 1: Install MongoDB locally
net start MongoDB
cd calling/backend
npm start

# Option 2: Use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with Atlas connection string
cd calling/backend
npm start
```

### Step 5: Start Frontend

```bash
cd calling
npm run dev
```

## 🎯 Test Your First Call

### 1. Login
- Email: `demo@example.com`
- Password: `demo123`

### 2. Create Campaign
- Go to **Campaign Setup**
- Name: "Test Campaign"
- Script: "Hello {name}, this is a test call from our AI system. How are you today?"
- Language: English
- Voice: maya
- Click **Create Campaign**

### 3. Make Test Call
- Go to **Dashboard**
- Click **Start Campaign**
- Enter your phone number (with country code: +1234567890)
- Click **Call Now**

### 4. Monitor Call
- Go to **Live Monitoring**
- Watch real-time call status
- See AI conversation transcript

### 5. Check Results
- Go to **Call Logs**
- View call details
- Listen to recording
- Read full transcript

## 📱 Phone Number Format

Always use **E.164 format**:
- ✅ Correct: `+1234567890` (USA)
- ✅ Correct: `+919876543210` (India)
- ❌ Wrong: `1234567890`
- ❌ Wrong: `(123) 456-7890`

## 🌐 Supported Languages

- **English**: Full support
- **Hindi**: Multilingual voice
- **Tamil**: Multilingual voice
- **Kannada**: Multilingual voice

## 💡 Tips

1. **Test with your own number first**
2. **Keep scripts concise** (30-60 seconds)
3. **Use natural language** in scripts
4. **Monitor first few calls** to optimize
5. **Check Bland.ai dashboard** for detailed analytics

## 🐛 Common Issues

### "BLAND_API_KEY not configured"
→ Add API key to `.env` file

### "Insufficient credits"
→ Add credits in Bland.ai dashboard

### "MongoDB connection error"
→ Install MongoDB or use MongoDB Atlas

### "Port 4000 instead of 5000"
→ Make sure `.env` file exists in backend folder

## 📊 What You Get

✅ Real AI phone calls
✅ Natural conversations
✅ Multi-language support
✅ Call recordings
✅ Full transcripts
✅ Automatic result detection
✅ Follow-up scheduling
✅ Real-time monitoring

## 🎉 You're Ready!

Your AI calling system is now powered by Bland.ai and ready to make real phone calls!

## 📚 Learn More

- **Full Guide**: `backend/BLAND_AI_SETUP.md`
- **Bland.ai Docs**: https://docs.bland.ai
- **Dashboard**: https://app.bland.ai
