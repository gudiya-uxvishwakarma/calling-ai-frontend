import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import campaignRoutes from './routes/campaign.js';
import callRoutes from './routes/call.js';
import settingsRoutes from './routes/settings.js';
import webhookRoutes from './routes/webhook.js';
import excelRoutes from './routes/excel.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-calling')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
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
  console.log(`🚀 Server running on port ${PORT}`);
});
