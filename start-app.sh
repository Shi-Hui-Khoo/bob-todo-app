#!/bin/bash

# Todo App Startup Script
# This script starts both the backend and provides instructions for the frontend

echo "🚀 Starting Todo App..."
echo ""

# Start Backend
echo "📦 Starting Backend Server..."
cd backend
source venv/bin/activate
python3 app.py &
BACKEND_PID=$!
cd ..

echo "✅ Backend started on http://localhost:5000"
echo "   Process ID: $BACKEND_PID"
echo ""

# Frontend Instructions
echo "🌐 To start the Frontend:"
echo ""
echo "Option 1 - Python Simple Server:"
echo "  cd frontend && python3 -m http.server 8000"
echo "  Then open: http://localhost:8000"
echo ""
echo "Option 2 - Open directly in browser:"
echo "  open frontend/index.html"
echo ""
echo "Option 3 - VS Code Live Server:"
echo "  Right-click frontend/index.html and select 'Open with Live Server'"
echo ""
echo "📝 Press Ctrl+C to stop the backend server"
echo ""

# Wait for user interrupt
wait $BACKEND_PID

# Made with Bob
