#!/bin/bash

echo "Installing FluentAI Project..."

echo ""
echo "[1/4] Installing Backend Dependencies..."
cd backend
python3 -m pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "Error installing backend dependencies"
    exit 1
fi

echo ""
echo "[2/4] Installing Frontend Dependencies..."
cd ..
npm install
if [ $? -ne 0 ]; then
    echo "Error installing frontend dependencies"
    exit 1
fi

echo ""
echo "[3/4] Setting up environment..."
if [ ! -f "backend/.env" ]; then
    cp "backend/.env.example" "backend/.env"
    echo "Created backend/.env file - please add your OpenAI API key"
fi

echo ""
echo "[4/4] Installation Complete!"
echo ""
echo "Next steps:"
echo "1. Add your OpenAI API key to backend/.env"
echo "2. Place your model files in backend/model/ directory"
echo "3. Run ./start.sh to launch the application"
echo ""