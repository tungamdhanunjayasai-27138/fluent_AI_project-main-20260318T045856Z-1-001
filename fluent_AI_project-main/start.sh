#!/bin/bash

echo "Starting FluentAI Project..."

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "Servers stopped."
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

echo "Starting Backend Server..."
cd backend
python3 start.py &
BACKEND_PID=$!
cd ..

sleep 3

echo "Starting Frontend Server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "Both servers are running..."
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers..."

# Wait for user interrupt
wait