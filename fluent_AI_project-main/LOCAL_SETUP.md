# Local Development Setup

## Quick Start

### 1. Backend Setup
```bash
cd backend
pip install -r requirements-simple.txt
cp .env.example .env
# Add your Gemini API key to .env
python start.py
```

### 2. Frontend Setup
```bash
npm install
npm run dev
```

### 3. Access Application
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Demo Credentials
- Admin: `admin` / `admin123`
- User: `demo` / `demo123`

## Environment Variables
Create `backend/.env`:
```
GEMINI_API_KEY=your_api_key_here
SECRET_KEY=your_secret_key_here
```

## Troubleshooting
- If Python packages fail: Use `requirements-simple.txt`
- If audio doesn't work: Allow microphone permissions
- If CORS errors: Check backend is running on port 8000