# Bland.ai Integration Guide

## 🎯 Overview

This backend now uses **Bland.ai** (https://api.bland.ai) for real AI phone calling capabilities.

## 🔑 Get Your Bland.ai API Key

### Step 1: Create Account
1. Go to: https://app.bland.ai/register
2. Sign up for a free account
3. Verify your email

### Step 2: Get API Key
1. Login to: https://app.bland.ai
2. Go to **Settings** → **API Keys**
3. Click **Create New API Key**
4. Copy your API key (starts with `sk-...`)

### Step 3: Add Credits
1. Go to **Billing** in dashboard
2. Add credits (starts at $10)
3. Each call costs approximately $0.09-0.12 per minute

## ⚙️ Configuration

### Update .env File

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
BLAND_API_KEY=sk-your-actual-bland-ai-api-key-here
BACKEND_URL=http://localhost:5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
```

**Important:** Replace `sk-your-actual-bland-ai-api-key-here` with your real API key!

## 🚀 Features Integrated

### 1. Real AI Phone Calls
- Bland.ai makes actual phone calls
- Natural conversation with AI
- Multi-language support (English, Hindi, Tamil, Kannada)

### 2. Call Recording
- All calls are automatically recorded
- Recording URL saved in database
- Access recordings from Bland.ai dashboard

### 3. Transcription
- Full conversation transcript
- Saved in database for analysis
- Used for result detection (interested/not-interested)

### 4. Webhook Integration
- Real-time call status updates
- Automatic result detection
- Follow-up scheduling

## 📞 How It Works

### 1. Trigger Call
```javascript
POST /api/ai/call
{
  "campaignId": "campaign_id",
  "leadId": "lead_123",
  "name": "John Doe",
  "phone": "+1234567890"
}
```

### 2. Bland.ai Makes Call
- Uses campaign script as task
- Speaks in selected language
- Records conversation

### 3. Webhook Callback
- Bland.ai sends webhook to `/webhook/ai-response`
- Updates call status
- Saves transcript and recording

### 4. Result Analysis
- Analyzes transcript for keywords
- Determines: interested, not-interested, callback
- Triggers follow-up if needed

## 🌐 Supported Languages

Bland.ai supports multiple languages:

- **English** (en) - Voice: maya, ryan, etc.
- **Hindi** (hi) - Multilingual voices
- **Tamil** (ta) - Multilingual voices
- **Kannada** (kn) - Multilingual voices

## 🎙️ Available Voices

Popular Bland.ai voices:
- `maya` - Female, natural, multilingual
- `ryan` - Male, professional
- `sarah` - Female, friendly
- `john` - Male, authoritative

## 📊 Bland.ai API Endpoints Used

### 1. Create Call
```
POST https://api.bland.ai/v1/calls
Authorization: YOUR_API_KEY
```

### 2. Get Call Details
```
GET https://api.bland.ai/v1/calls/{call_id}
Authorization: YOUR_API_KEY
```

## 🔧 Testing

### Test with Demo Number
```bash
# Start backend
npm start

# Make test call (use your own number)
curl -X POST http://localhost:5000/api/ai/call \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "campaignId": "campaign_id",
    "leadId": "test_001",
    "name": "Test User",
    "phone": "+1234567890"
  }'
```

## 💰 Pricing

Bland.ai Pricing (as of 2024):
- **Pay-as-you-go**: $0.09-0.12 per minute
- **Minimum**: $10 credit purchase
- **Free trial**: Limited credits for testing

## 🔒 Security

### Webhook Security
- Verify webhook source
- Use HTTPS in production
- Validate payload structure

### API Key Security
- Never commit API key to git
- Use environment variables
- Rotate keys regularly

## 🐛 Troubleshooting

### Error: "BLAND_API_KEY not configured"
**Solution:** Add your API key to `.env` file

### Error: "Insufficient credits"
**Solution:** Add credits in Bland.ai dashboard

### Error: "Invalid phone number"
**Solution:** Use E.164 format: +[country code][number]

### Webhook not receiving callbacks
**Solution:** 
1. Use ngrok for local testing: `ngrok http 5000`
2. Update BACKEND_URL in .env with ngrok URL
3. Ensure webhook endpoint is accessible

## 📚 Resources

- **Bland.ai Docs**: https://docs.bland.ai
- **API Reference**: https://docs.bland.ai/api-reference
- **Dashboard**: https://app.bland.ai
- **Support**: support@bland.ai

## 🎯 Next Steps

1. Get Bland.ai API key
2. Update `.env` file
3. Add credits to account
4. Test with your phone number
5. Monitor calls in Bland.ai dashboard

## 📝 Example Call Flow

```
1. User creates campaign with script
2. User triggers call via frontend
3. Backend calls Bland.ai API
4. Bland.ai makes phone call
5. AI converses with customer
6. Call completes
7. Bland.ai sends webhook
8. Backend updates database
9. Frontend shows results
```

## ✅ Production Checklist

- [ ] Get Bland.ai API key
- [ ] Add sufficient credits
- [ ] Configure production webhook URL (HTTPS)
- [ ] Test with real phone numbers
- [ ] Monitor call quality
- [ ] Set up error alerts
- [ ] Review call recordings
- [ ] Analyze transcripts for improvements
