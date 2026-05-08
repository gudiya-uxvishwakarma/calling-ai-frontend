# Backend Start Guide - Fix MongoDB Error

## Your Current Issue:
- You're running from: `C:\Users\adars\Downloads\backend (2)`
- Server shows port 4000 (wrong port)
- MongoDB connection error (wrong URI)

## ✅ SOLUTION 1: Use the Correct Backend Folder

```bash
# Navigate to the correct backend folder
cd C:\Users\adars\Downloads\calling\backend

# Start the server
npm start
```

This folder already has the correct `.env` file configured!

---

## ✅ SOLUTION 2: Fix Your Current Backend (2) Folder

### Step 1: Create .env file
In `C:\Users\adars\Downloads\backend (2)`, create a file named `.env` with this content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=demo_api_key_12345
AI_API_URL=https://api.ai-service.com/v1
BACKEND_URL=http://localhost:5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
```

### Step 2: Install MongoDB
If not installed, download from:
https://www.mongodb.com/try/download/community

### Step 3: Start MongoDB Service
```bash
net start MongoDB
```

### Step 4: Start Backend
```bash
npm start
```

---

## ✅ SOLUTION 3: Use MongoDB Atlas (Cloud - No Local Install)

### Step 1: Create Free Account
https://www.mongodb.com/cloud/atlas/register

### Step 2: Create Free Cluster (M0)
- Click "Build a Database"
- Choose "Free" tier
- Select region
- Click "Create"

### Step 3: Create Database User
- Go to "Database Access"
- Add new user
- Save username and password

### Step 4: Allow Network Access
- Go to "Network Access"
- Add IP Address
- Choose "Allow Access from Anywhere" (0.0.0.0/0)

### Step 5: Get Connection String
- Go to "Database" → "Connect"
- Choose "Connect your application"
- Copy the connection string
- Replace `<password>` with your actual password

### Step 6: Update .env
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-calling?retryWrites=true&w=majority
```

### Step 7: Start Backend
```bash
npm start
```

---

## Quick Check Commands

### Check if MongoDB is running:
```bash
sc query MongoDB
```

### Start MongoDB:
```bash
net start MongoDB
```

### Test MongoDB connection:
```bash
mongosh mongodb://localhost:27017
```

---

## Expected Output When Working:

```
🚀 Server running on http://localhost:5000
📊 Health check: http://localhost:5000/health
🔐 API Base: http://localhost:5000/api
✅ MongoDB Connected Successfully
```

---

## Still Having Issues?

1. Make sure you're in the correct folder
2. Check if `.env` file exists
3. Verify MongoDB is installed and running
4. Check firewall settings
5. Try using MongoDB Atlas instead

For more help, check:
- `backend/QUICK_FIX.md`
- `backend/MONGODB_SETUP.md`
