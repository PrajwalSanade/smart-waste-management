#!/bin/bash
# Smart Waste Management - Backend Setup (Linux/macOS)
# Run: chmod +x setup_backend.sh && ./setup_backend.sh

set -e
echo "=== Smart Waste Backend Setup ==="

cd "$(dirname "$0")/Backend"

if ! command -v python3 &> /dev/null; then
    echo "Python 3 not found. Install from https://python.org"
    exit 1
fi

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

source venv/bin/activate
pip install -r requirements.txt

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "Created .env. Edit it if needed."
fi

mkdir -p uploads

echo "Backend setup complete!"
echo "Start with: cd Backend && source venv/bin/activate && uvicorn main:app --reload --host 0.0.0.0 --port 8000"
