import json
import os
from datetime import datetime

# Simple file-based persistence
DATA_DIR = os.path.join("..", "user_data")  # Use root user_data directory
REPORTS_FILE = os.path.join(DATA_DIR, "reports.json")
USERS_FILE = os.path.join(DATA_DIR, "users.json")

def ensure_data_dir():
    os.makedirs(DATA_DIR, exist_ok=True)

def save_reports(user_reports):
    ensure_data_dir()
    with open(REPORTS_FILE, 'w') as f:
        json.dump(user_reports, f, indent=2)

def load_reports():
    if os.path.exists(REPORTS_FILE):
        with open(REPORTS_FILE, 'r') as f:
            return json.load(f)
    return {}

def save_users(users_db):
    ensure_data_dir()
    with open(USERS_FILE, 'w') as f:
        json.dump(users_db, f, indent=2)

def load_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return {}