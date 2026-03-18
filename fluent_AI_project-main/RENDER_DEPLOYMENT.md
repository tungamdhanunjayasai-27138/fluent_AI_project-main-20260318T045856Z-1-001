# Deploy FluentAI to Render

## 🚀 Step-by-Step Deployment Guide

### 1. Prepare Repository
```bash
# Remove unused files/folders
rm -rf frontend/
rm -rf .next/
rm -rf backend/venv311/
rm -rf backend/temp/
rm -rf backend/user_audio/
rm -rf backend/user_data/
rm -rf backend/temp_audio/
rm setup.py validate.py
```

### 2. Create Production Files

**Create `render.yaml`:**
```yaml
services:
  - type: web
    name: fluentai-backend
    env: python
    buildCommand: "cd backend && pip install -r requirements-simple.txt"
    startCommand: "cd backend && python -m uvicorn main:app --host 0.0.0.0 --port $PORT"
    envVars:
      - key: GEMINI_API_KEY
        sync: false
      - key: SECRET_KEY
        generateValue: true
    
  - type: web
    name: fluentai-frontend
    env: node
    buildCommand: "npm install && npm run build"
    startCommand: "npm start"
    envVars:
      - key: NEXT_PUBLIC_API_URL
        value: https://fluentai-backend.onrender.com
```

**Update `backend/main.py` CORS:**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://fluentai-frontend.onrender.com",
        "https://*.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 3. Deploy on Render

#### Backend Deployment:
1. Go to [render.com](https://render.com) → Sign up/Login
2. Click **"New"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `fluentai-backend`
   - **Environment**: `Python 3`
   - **Build Command**: `cd backend && pip install -r requirements-simple.txt`
   - **Start Command**: `cd backend && python -m uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Root Directory**: Leave empty

#### Environment Variables (Backend):
- `GEMINI_API_KEY`: Your Gemini API key
- `SECRET_KEY`: Auto-generated secure key

#### Frontend Deployment:
1. Click **"New"** → **"Web Service"**
2. Connect same repository
3. Configure:
   - **Name**: `fluentai-frontend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`

#### Environment Variables (Frontend):
- `NEXT_PUBLIC_API_URL`: `https://fluentai-backend.onrender.com`

### 4. Update Frontend API Calls

**Create `lib/config.ts`:**
```typescript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
```

**Update all fetch calls:**
```typescript
// Replace http://localhost:8000 with
import { API_BASE_URL } from '@/lib/config';

const response = await fetch(`${API_BASE_URL}/analyze`, {
  method: "POST",
  body: formData,
});
```

### 5. Production Optimizations

**Update `backend/requirements-simple.txt`:**
```
fastapi==0.104.1
uvicorn[standard]==0.24.0
python-multipart==0.0.6
google-generativeai==0.8.3
python-dotenv==1.0.0
passlib[bcrypt]==1.7.4
python-jose[cryptography]==3.3.0
pydub==0.25.1
```

**Create `backend/Procfile`:**
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### 6. Database Persistence (Optional)

For production, consider using PostgreSQL:

**Add to requirements:**
```
psycopg2-binary==2.9.7
sqlalchemy==2.0.23
```

**Update data persistence:**
```python
# Replace JSON files with PostgreSQL
DATABASE_URL = os.getenv("DATABASE_URL")
```

### 7. Deployment Checklist

- [ ] Remove unused files
- [ ] Update CORS origins
- [ ] Set environment variables
- [ ] Test API endpoints
- [ ] Verify frontend builds
- [ ] Check audio upload limits
- [ ] Test authentication flow

### 8. Post-Deployment

**Test URLs:**
- Backend: `https://fluentai-backend.onrender.com/health`
- Frontend: `https://fluentai-frontend.onrender.com`
- API Docs: `https://fluentai-backend.onrender.com/docs`

**Demo Credentials:**
- Admin: `admin` / `admin123`
- User: `demo` / `demo123`

### 9. Custom Domain (Optional)

1. Go to service settings
2. Add custom domain
3. Update DNS records
4. Update CORS origins

## 🎯 Quick Deploy Commands

```bash
# 1. Clean project
rm -rf frontend/ .next/ backend/venv311/ backend/temp/

# 2. Push to GitHub
git add .
git commit -m "Production ready"
git push origin main

# 3. Deploy on Render (use web interface)
```

## 📊 Expected Costs

- **Free Tier**: 750 hours/month (sufficient for demo)
- **Starter**: $7/month per service
- **Pro**: $25/month per service (recommended for production)

The app will be live at:
- **Backend**: `https://your-app-backend.onrender.com`
- **Frontend**: `https://your-app-frontend.onrender.com`