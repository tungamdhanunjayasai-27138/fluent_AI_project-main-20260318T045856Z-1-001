import requests
import time
import subprocess
import sys
import os

# Start the backend server
print("Starting backend server...")
backend_process = subprocess.Popen([
    sys.executable, "start.py"
], cwd=os.getcwd())

# Wait for server to start
time.sleep(3)

try:
    # Test health endpoint
    print("Testing health endpoint...")
    response = requests.get("http://localhost:8000/health")
    print(f"Health check status: {response.status_code}")
    print(f"Health check response: {response.json()}")
    
    # Test root endpoint
    print("\nTesting root endpoint...")
    response = requests.get("http://localhost:8000/")
    print(f"Root status: {response.status_code}")
    print(f"Root response: {response.json()}")
    
except Exception as e:
    print(f"Error testing backend: {e}")
finally:
    # Stop the backend
    print("\nStopping backend server...")
    backend_process.terminate()
    backend_process.wait()