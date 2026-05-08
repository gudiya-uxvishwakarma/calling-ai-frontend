import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import campaignRoutes from './routes/campaign.js';
import callRoutes from './routes/call.js';
import settingsRoutes from './routes/settings.js';
import webhookRoutes from './routes/webhook.js';
import excelRoutes from './routes/excel.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-calling';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.log('⚠️  Make sure MongoDB is installed and running locally');
    console.log('💡 Install MongoDB: https://www.mongodb.com/try/download/community');
    console.log('💡 Or start MongoDB service: net start MongoDB');
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai/campaign', campaignRoutes);
app.use('/api/ai/call', callRoutes);
app.use('/api/ai/settings', settingsRoutes);
app.use('/webhook', webhookRoutes);
app.use('/api/excel', excelRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Calling Backend Running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 API Base: http://localhost:${PORT}/api`);
});
