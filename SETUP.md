# Smart Garbage Detection and Management System - Setup Guide

This guide will walk you through the process of setting up and running the application locally.

## Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- MongoDB (Running locally on default port 27017)

---

## 1. MongoDB Setup
Ensure you have MongoDB Community Server installed and running locally.
- Connection URI should be: `mongodb://localhost:27017`

---

## 2. Backend Setup (FastAPI)

1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Verify your `.env` variables (created via automation):
   ```ini
   MONGO_URI=mongodb://localhost:27017
   DB_NAME=smart_waste
   UPLOAD_DIR=uploads
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```
   *The backend will be available at `http://127.0.0.1:8000`*

---

## 3. Frontend Setup (React + Vite)

1. Navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install the node modules (dependencies such as leaflet are included):
   ```bash
   npm install --legacy-peer-deps
   ```
3. Verify your `.env` variables (created via automation):
   ```ini
   VITE_API_URL=http://127.0.0.1:8000
   ```
4. Run the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at `http://localhost:5173`*

---

## 4. Usage Flow
- Go to `http://localhost:5173`
- Click **Report Garbage** and upload an image.
- The Python AI (or simulated detector depending on backend setup) will process the image.
- A newly created report is pushed to MongoDB with coordinates.
- Go to **Live Map** to see the interactive OpenStreetMap plotting the valid locations. Turn on the **Heatmap** for density checks.
- View real-time analytics on the **Dashboard** connecting to FastApi backend.
