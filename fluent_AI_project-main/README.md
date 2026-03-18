
# FluentAI Project
AI-powered speech fluency and pronunciation analyzer with real-time feedback and scoring.
## Features

- 🎤 Real-time audio recording and analysis
- 🤖 AI-powered pronunciation scoring
- 📊 Fluency assessment with detailed feedback
- 🎯 Multiple difficulty levels (Easy, Medium, Hard)
- 🎨 Modern, responsive UI with neon-themed design
- 🔊 Audio visualization during recording
- 📈 Detailed performance reports

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Google Gemini 2.0 Flash** - AI-powered audio transcription
- **Librosa** - Audio processing and feature extraction
- **Scikit-learn** - Machine learning models
- **Uvicorn** - ASGI server

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Quick Start

### Prerequisites
- Python 3.8-3.11 (3.13 has compatibility issues - see INSTALL_FIX.md)
- Node.js 18+
- npm or yarn
- Google Gemini API key

### Installation

#### Windows
```bash
# Run the installation script
install.bat
```

#### macOS/Linux
```bash
# Make scripts executable
chmod +x install.sh start.sh

# Run the installation script
./install.sh
```

#### Manual Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fluent_AI_project-main
   ```

2. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   cp .env.example .env
   # Add your Gemini API key to .env
   ```

3. **Frontend Setup**
   ```bash
   cd ..
   npm install
   ```

### Configuration

1. **Gemini API Key**
   - Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Add it to `backend/.env`:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

2. **Model Files**
   - Place your trained model files in `backend/model/`
   - Supported formats: `speech_model.pkl` or `speech_model.dill`

### Running the Application

#### Using Start Scripts

**Windows:**
```bash
start.bat
```

**macOS/Linux:**
```bash
./start.sh
```

#### Manual Start

**Backend:**
```bash
cd backend
python start.py
# or
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
npm run dev
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

## Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build
```

## API Endpoints

- `GET /` - Health check
- `GET /health` - Detailed health status
- `POST /predict/` - Audio analysis with ML model
- `POST /analyze` - Audio transcription and fluency analysis

## Project Structure

```
fluent_AI_project-main/
├── app/                    # Next.js app directory
│   ├── components/         # Reusable React components
│   ├── practice/          # Practice pages (easy/medium/hard)
│   ├── jam/               # Jam session pages
│   └── ...
├── backend/               # FastAPI backend
│   ├── model/             # ML model files
│   ├── main.py            # FastAPI application
│   ├── start.py           # Startup script
│   └── requirements.txt   # Python dependencies
├── components/            # Shared components
├── public/                # Static assets
├── package.json           # Node.js dependencies
├── docker-compose.yml     # Docker configuration
└── README.md             # This file
```

## Development

### Backend Development
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Development
```bash
npm run dev
```

### Building for Production
```bash
# Frontend
npm run build
npm start

# Backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Troubleshooting

### Common Issues

1. **Python 3.13 pip installation errors**
   - Use Python 3.11 instead, or
   - Try: `pip install -r requirements-simple.txt`
   - See INSTALL_FIX.md for detailed solutions

2. **Model not found error**
   - Ensure model files are in `backend/model/` directory
   - Check file names: `speech_model.pkl` or `speech_model.dill`

2. **Gemini API errors**
   - Verify API key in `backend/.env`
   - Check API key permissions and quota limits

3. **Audio recording issues**
   - Allow microphone permissions in browser
   - Use HTTPS in production for microphone access

4. **CORS errors**
   - Backend CORS is configured for localhost:3000
   - Update CORS origins in `backend/main.py` for different domains

### Logs
- Backend logs: Check terminal running the FastAPI server
- Frontend logs: Check browser developer console

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation at http://localhost:8000/docs
3. Open an issue on GitHub
