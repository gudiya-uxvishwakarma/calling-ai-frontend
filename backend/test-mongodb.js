import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-calling';

console.log('🔍 Testing MongoDB Connection...');
console.log('📍 URI:', MONGODB_URI.replace(/\/\/.*:.*@/, '//<credentials>@')); // Hide password
console.log('');

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('✅ SUCCESS! MongoDB Connected');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🌐 Host:', mongoose.connection.host);
    console.log('🔌 Port:', mongoose.connection.port);
    console.log('');
    console.log('✨ Your backend is ready to start!');
    console.log('💡 Run: npm start');
    process.exit(0);
  })
  .catch(err => {
    console.log('❌ FAILED! MongoDB Connection Error');
    console.log('');
    console.log('Error:', err.message);
    console.log('');
    console.log('📋 Troubleshooting Steps:');
    console.log('');
    console.log('1. Check if MongoDB is installed:');
    console.log('   https://www.mongodb.com/try/download/community');
    console.log('');
    console.log('2. Start MongoDB service:');
    console.log('   net start MongoDB');
    console.log('');
    console.log('3. Verify MongoDB is running:');
    console.log('   sc query MongoDB');
    console.log('');
    console.log('4. Or use MongoDB Atlas (cloud):');
    console.log('   Check backend/QUICK_FIX.md for instructions');
    console.log('');
    process.exit(1);
  });
