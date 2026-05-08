# MongoDB Setup Guide

## Option 1: Install MongoDB Locally (Recommended)

### Windows:
1. Download MongoDB Community Server:
   https://www.mongodb.com/try/download/community

2. Install MongoDB (use default settings)

3. Start MongoDB Service:
   ```bash
   net start MongoDB
   ```

4. Verify MongoDB is running:
   ```bash
   mongosh
   ```

### Check if MongoDB is Running:
```bash
# Check service status
sc query MongoDB

# Or try connecting
mongosh mongodb://localhost:27017
```

## Option 2: Use MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai-calling?retryWrites=true&w=majority
   ```

## Option 3: Use Docker

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Troubleshooting

### Error: ECONNREFUSED
- MongoDB service is not running
- Start MongoDB: `net start MongoDB`

### Error: querySrv ECONNREFUSED
- Wrong MongoDB URI in .env file
- Check your connection string

### Port Already in Use
- Change PORT in .env file
- Or stop the process using that port

## Quick Start (After MongoDB is Running)

```bash
cd backend
npm start
```

Server will run on: http://localhost:5000
