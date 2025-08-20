import os

# Base directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Direct DB connection string (no .env)
DATABASE_URL = "postgresql+psycopg2://postgres:123456@localhost:5432/patient_portal"

# File upload settings
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
MAX_CONTENT_LENGTH_MB = 16

# Allowed file types
ALLOWED_EXTENSIONS = {".pdf"}
