@echo off
echo Installing FluentAI Project...

echo.
echo [1/4] Installing Backend Dependencies...
cd backend
python -m pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing Frontend Dependencies...
cd ..
npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo [3/4] Setting up environment...
if not exist "backend\.env" (
    copy "backend\.env.example" "backend\.env"
    echo Created backend\.env file - please add your OpenAI API key
)

echo.
echo [4/4] Installation Complete!
echo.
echo Next steps:
echo 1. Add your OpenAI API key to backend\.env
echo 2. Place your model files in backend\model\ directory
echo 3. Run start.bat to launch the application
echo.
pause