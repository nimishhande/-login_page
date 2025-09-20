@echo off
echo 🚀 Starting Login System Development Environment
echo ================================================

REM Check if we're in the right directory
if not exist "README.md" (
    echo ❌ Please run this script from the project root directory
    pause
    exit /b 1
)

echo 📋 Checking prerequisites...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is required but not installed
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is required but not installed
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is required but not installed
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Setup backend
echo.
echo 🔧 Setting up backend...
cd backend

if not exist "venv" (
    echo 📦 Creating Python virtual environment...
    python -m venv venv
)

echo 📦 Activating virtual environment...
call venv\Scripts\activate.bat

echo 📦 Installing Python dependencies...
pip install -r requirements.txt

if not exist ".env" (
    echo ⚙️  Creating environment file...
    copy env.example .env
    echo ⚠️  Please edit backend\.env with your configuration before running the backend
)

echo ✅ Backend setup complete

REM Setup frontend
echo.
echo 🔧 Setting up frontend...
cd ..\frontend

echo 📦 Installing Node.js dependencies...
npm install

if not exist ".env" (
    echo ⚙️  Creating environment file...
    copy env.example .env
)

echo ✅ Frontend setup complete

REM Start servers
echo.
echo 🚀 Starting development servers...
echo ==================================
echo.
echo Backend will be available at: http://localhost:8000
echo Frontend will be available at: http://localhost:3000
echo API Documentation at: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop all servers
echo.

REM Start backend in new window
start "Backend Server" cmd /k "cd /d %~dp0backend && venv\Scripts\activate.bat && python run.py"

REM Start frontend in new window
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo ✅ Both servers are starting in separate windows
echo You can close this window now
pause
