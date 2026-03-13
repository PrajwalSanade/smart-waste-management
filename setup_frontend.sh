#!/bin/bash
# Smart Waste Management - Frontend Setup (Linux/macOS)
# Run: chmod +x setup_frontend.sh && ./setup_frontend.sh

set -e
echo "=== Smart Waste Frontend Setup ==="

cd "$(dirname "$0")/Frontend"

if ! command -v node &> /dev/null; then
    echo "Node.js not found. Install from https://nodejs.org"
    exit 1
fi

npm install

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "Created .env. Edit it if needed."
fi

echo "Frontend setup complete!"
echo "Start with: cd Frontend && npm run dev"
