# Quick Fix for MongoDB Connection Error

## Problem
```
Error connecting to MongoDB: Error: querySrv ECONNREFUSED
```

## Solution (Choose One)

### ✅ Option 1: Install MongoDB Locally (Best for Development)

#### Step 1: Download MongoDB
https://www.mongodb.com/try/download/community

#### Step 2: Install
- Run the installer
- Choose "Complete" installation
- Install as Windows Service (default)

#### Step 3: Start MongoDB
```bash
net start MongoDB
```

#### Step 4: Verify
```bash
mongosh
```

#### Step 5: Start Backend
```bash
cd backend
npm start
```

---

### ✅ Option 2: Use MongoDB Atlas (Cloud - Free)

#### Step 1: Create Account
https://www.mongodb.com/cloud/atlas/register

#### Step 2: Create Free Cluster
- Click "Build a Database"
- Choose "Free" tier (M0)
- Select region closest to you
- Click "Create"

#### Step 3: Create Database User
- Go to "Database Access"
- Add new user with username and password
- Save credentials

#### Step 4: Allow Network Access
- Go to "Network Access"
- Click "Add IP Address"
- Choose "Allow Access from Anywhere" (0.0.0.0/0)

#### Step 5: Get Connection String
- Go to "Database" → "Connect"
- Choose "Connect your application"
- Copy connection string
- Replace `<password>` with your password

#### Step 6: Update .env File
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-calling?retryWrites=true&w=majority
```

#### Step 7: Start Backend
```bash
cd backend
npm start
```

---

### ✅ Option 3: Use Docker (If you have Docker)

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then start backend:
```bash
cd backend
npm start
```

---

## Check if MongoDB is Running

### Windows:
```bash
sc query MongoDB
```

### Start MongoDB Service:
```bash
net start MongoDB
```

### Stop MongoDB Service:
```bash
net stop MongoDB
```

---

## Still Having Issues?

1. Make sure `.env` file exists in `backend` folder
2. Check MongoDB URI in `.env` file
3. Verify MongoDB service is running
4. Check firewall settings
5. Try restarting your computer

---

## Quick Test

After MongoDB is running, test the connection:

```bash
cd backend
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/ai-calling').then(() => console.log('✅ Connected!')).catch(err => console.log('❌ Error:', err.message));"
```
