#!/usr/bin/env python3
"""
Startup script for the FluentAI backend server
"""
import uvicorn
import os
import sys

def main():
    """Start the FastAPI server"""
    # Check if model files exist
    model_files = ["model/speech_model.dill", "model/speech_model.pkl"]
    model_exists = any(os.path.exists(f) for f in model_files)
    
    if not model_exists:
        print("Warning: No model files found in model/ directory")
        print("   The /predict endpoint will not work properly")
        print("   Please ensure you have either speech_model.dill or speech_model.pkl")
    
    # Check for Gemini API key
    if not os.getenv("GEMINI_API_KEY"):
        print("Warning: GEMINI_API_KEY not found in environment variables")
        print("   The /analyze endpoint will not work")
        print("   Please set your Gemini API key in .env file")
    
    print("Starting FluentAI Backend Server...")
    print("Server will be available at: http://localhost:8000")
    print("API docs available at: http://localhost:8000/docs")
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )

if __name__ == "__main__":
    main()