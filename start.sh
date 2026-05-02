#!/bin/bash

# AI Calling System - Startup Script
# This script starts both frontend and backend

echo "🚀 Starting AI Calling System..."
echo ""

# Check if node_modules exists in frontend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

# Check if node_modules exists in backend
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend
    npm install
    cd ..
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚙️  Creating frontend .env file..."
    cp .env.example .env
fi

if [ ! -f "backend/.env" ]; then
    echo "⚙️  Creating backend .env file..."
    cp backend/.env.example backend/.env
    echo "⚠️  Please configure backend/.env with your MongoDB URI and AI API credentials"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Starting services..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Start backend in background
echo "🔧 Starting Backend on http://localhost:5000"
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Wait a bit for backend to start
sleep 3

# Start frontend
echo "🎨 Starting Frontend on http://localhost:5173"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ AI Calling System is running!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend:  http://localhost:5000"
echo "📊 Health:   http://localhost:5000/health"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
