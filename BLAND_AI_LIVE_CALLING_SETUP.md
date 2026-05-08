# 🎯 Bland.ai Live Calling Setup - Complete Guide

## ✅ Configuration Applied

Your exact Bland.ai configuration has been integrated:

```javascript
{
  "phone_number": "+919305241794",
  "voice": "45bfac80-786f-409e-acd0-6c424603a12e",
  "wait_for_greeting": false,
  "record": true,
  "answered_by_enabled": true,
  "noise_cancellation": false,
  "interruption_threshold": 500,
  "block_interruptions": false,
  "max_duration": 12,
  "model": "base",
  "language": "babel-en",
  "background_track": "none",
  "endpoint": "https://api.bland.ai",
  "voicemail_action": "hangup"
}
```

## 🚀 Quick Start (3 Steps)

### Step 1: Add Your Bland.ai API Key

Open `calling/backend/.env` and add:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
BLAND_API_KEY=your_actual_bland_api_key_here
BACKEND_URL=http://localhost:5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
```

**Get API Key:** https://app.bland.ai → Settings → API Keys

### Step 2: Test Bland.ai Connection

```bash
cd calling/backend
npm run test-bland
```

This will make a test call to +919305241794 to verify everything works!

### Step 3: Start Backend

```bash
# Start MongoDB
net start MongoDB

# Start backend
npm start
```

## 📞 Language Support

The system now uses Bland.ai's babel language codes:

- **English**: `babel-en`
- **Hindi**: `babel-hi`
- **Tamil**: `babel-ta`
- **Kannada**: `babel-kn`

## 🎙️ Voice Configuration

Voice ID: `45bfac80-786f-409e-acd0-6c424603a12e`

This voice is used for all calls. You can change it in the code if needed.

## 🔧 Call Settings

### Current Configuration:
- ✅ **wait_for_greeting**: false - AI starts speaking immediately
- ✅ **record**: true - All calls recorded
- ✅ **answered_by_enabled**: true - Detects if human or voicemail
- ✅ **noise_cancellation**: false - No noise cancellation
- ✅ **interruption_threshold**: 500ms - AI waits 500ms before responding
- ✅ **block_interruptions**: false - User can interrupt AI
- ✅ **max_duration**: 12 minutes - Maximum call length
- ✅ **model**: base - Using base AI model
- ✅ **background_track**: none - No background music
- ✅ **voicemail_action**: hangup - Hangs up if voicemail detected

## 🧪 Testing

### Test 1: Test Bland.ai API
```bash
cd calling/backend
npm run test-bland
```

Expected output:
```
✅ SUCCESS! Call initiated
📞 Your phone should ring shortly!
🎯 Call ID: xxxxx-xxxxx-xxxxx
```

### Test 2: Test via Frontend

1. Start backend: `npm start`
2. Start frontend: `npm run dev`
3. Login: demo@example.com / demo123
4. Create campaign
5. Trigger call with your phone number
6. Check Live Monitoring

## 📊 Call Flow

```
1. User triggers call from frontend
   ↓
2. Backend receives request
   ↓
3. Backend calls Bland.ai API with your config
   ↓
4. Bland.ai makes phone call to +919305241794
   ↓
5. AI speaks immediately (wait_for_greeting: false)
   ↓
6. Conversation happens
   ↓
7. Call recorded
   ↓
8. Bland.ai sends webhook to backend
   ↓
9. Backend updates database
   ↓
10. Frontend shows results in Live Monitoring
```

## 🎯 API Endpoint

Your backend will call:
```
POST https://api.bland.ai/v1/calls
Authorization: YOUR_API_KEY
Content-Type: application/json

{
  "phone_number": "+919305241794",
  "task": "Your campaign script here",
  "voice": "45bfac80-786f-409e-acd0-6c424603a12e",
  "wait_for_greeting": false,
  "record": true,
  "answered_by_enabled": true,
  "noise_cancellation": false,
  "interruption_threshold": 500,
  "block_interruptions": false,
  "max_duration": 12,
  "model": "base",
  "language": "babel-en",
  "background_track": "none",
  "endpoint": "https://api.bland.ai",
  "voicemail_action": "hangup",
  "webhook": "http://localhost:5000/webhook/ai-response",
  "metadata": {
    "callLogId": "xxxxx"
  }
}
```

## 🔍 Monitoring Calls

### Live Monitoring Page
- Real-time call status
- AI conversation transcript
- Call duration
- Call quality indicators

### Bland.ai Dashboard
- https://app.bland.ai
- View all calls
- Listen to recordings
- Check call analytics

## 💰 Pricing

- **Cost**: $0.09-0.12 per minute
- **12 min max call**: ~$1.44 maximum per call
- **$10 credit**: ~100 minutes = ~8 full calls

## 🐛 Troubleshooting

### Error: "BLAND_API_KEY not configured"
**Solution:** Add API key to `.env` file

### Error: "Insufficient credits"
**Solution:** Add credits at https://app.bland.ai/billing

### Error: "Invalid phone number"
**Solution:** Use E.164 format: +[country code][number]
- ✅ Correct: +919305241794
- ❌ Wrong: 9305241794

### Call not connecting
**Solution:**
1. Verify phone number is correct
2. Check you have credits
3. Verify API key is valid
4. Check Bland.ai dashboard for errors

### Webhook not receiving data
**Solution:**
1. For local testing, use ngrok: `ngrok http 5000`
2. Update BACKEND_URL in .env with ngrok URL
3. Restart backend

## 📝 Files Modified

1. `backend/services/aiService.js` - Your exact Bland.ai config
2. `backend/test-bland-call.js` - Test script
3. `backend/package.json` - Added test-bland script

## ✅ Verification Checklist

- [ ] Bland.ai account created
- [ ] API key obtained
- [ ] Credits added ($10 minimum)
- [ ] API key added to .env file
- [ ] MongoDB running
- [ ] Test script runs successfully: `npm run test-bland`
- [ ] Backend starts without errors
- [ ] Test call received on +919305241794
- [ ] Call appears in Bland.ai dashboard
- [ ] Frontend connects to backend
- [ ] Live Monitoring shows calls

## 🎉 You're Ready!

Your system is now configured with your exact Bland.ai settings and ready to make live calls!

### Next Steps:
1. Add your API key to .env
2. Run test: `npm run test-bland`
3. Start backend: `npm start`
4. Make test call from frontend
5. Monitor in Live Monitoring page

## 📞 Support

- **Bland.ai Docs**: https://docs.bland.ai
- **Dashboard**: https://app.bland.ai
- **API Reference**: https://docs.bland.ai/api-reference
