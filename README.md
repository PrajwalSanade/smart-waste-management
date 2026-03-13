# ♻️ Smart Waste Management System

An **AI-powered garbage detection and waste management platform** that allows citizens to report waste, automatically detects garbage in uploaded images, and visualizes reports on a live map with real-time analytics.

---

## 🚀 Overview

Urban waste management often suffers from delayed reporting, inefficient collection routes, and lack of real-time visibility.

This project solves these issues by combining **AI-based garbage detection, real-time reporting, and map visualization**.

### Key Capabilities

* 📷 **AI Garbage Detection** from uploaded images
* 📍 **Automatic location tagging** of garbage reports
* 🗺 **Live Map Visualization** of all reports
* 📊 **Dashboard Analytics** for monitoring waste reports
* ⚠️ **Alert System** for unattended waste
* 🚛 **Route Optimization** for garbage collection

---

# 🧠 Tech Stack

| Layer    | Technology                       |
| -------- | -------------------------------- |
| Frontend | React 18, Vite, TypeScript       |
| UI       | TailwindCSS, Framer Motion       |
| Backend  | FastAPI (Python)                 |
| Database | MongoDB                          |
| AI/ML    | OpenCV, YOLO (Ultralytics ready) |
| Maps     | React-Leaflet                    |

---

# 🏗 System Architecture

```
┌─────────────────┐
│  React Frontend │
│ (Vite + TS)     │
└───────┬─────────┘
        │
        ▼
┌──────────────────┐
│ FastAPI Backend  │
│  Python API      │
└───────┬──────────┘
        │
        ▼
┌─────────────┐
│  MongoDB    │
│ Database    │
└─────────────┘
```

### API Services

```
/api/detect-garbage
/api/report-garbage
/api/reports
/api/dashboard
/api/alerts
/api/optimize-route
```

---

# 📁 Project Structure

```
Smart Waste Management/
│
├── Backend/
│   ├── app/
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── uploads/
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── lib/
│   │   └── data/
│   │
│   ├── package.json
│   ├── vite.config.ts
│   └── .env.example
│
├── setup_backend.ps1
├── setup_frontend.ps1
└── README.md
```

---

# 🔌 API Endpoints

| Method | Endpoint              | Description                       |
| ------ | --------------------- | --------------------------------- |
| POST   | `/api/detect-garbage` | Upload image and detect garbage   |
| POST   | `/api/report-garbage` | Save garbage report with location |
| GET    | `/api/reports`        | Fetch all garbage reports         |
| GET    | `/api/dashboard`      | Dashboard statistics              |
| GET    | `/api/alerts`         | Reports pending > 48 hours        |
| POST   | `/api/optimize-route` | Calculate optimal cleaning route  |

---

# ⚙️ Installation Guide

## Prerequisites

Install the following:

* **Python 3.9+**
* **Node.js 18+**
* **MongoDB**

---

# 🗄 Install MongoDB

Download from:

```
https://www.mongodb.com/try/download/community
```

Start MongoDB service.

---

# 🔧 Backend Setup

### Option 1 – Setup Script

```
.\setup_backend.ps1
```

### Option 2 – Manual Setup

```
cd Backend
python -m venv venv
```

Activate environment:

```
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```
pip install -r requirements.txt
```

Create environment file:

```
copy .env.example .env
```

Edit `.env` if required.

---

# 🌐 Frontend Setup

### Option 1 – Setup Script

```
.\setup_frontend.ps1
```

### Option 2 – Manual Setup

```
cd Frontend
npm install --legacy-peer-deps
```

Create environment file:

```
copy .env.example .env
```

---

# 🔑 Environment Variables

### Backend (.env)

```
MONGO_URI=mongodb://localhost:27017
DB_NAME=smart_waste
UPLOAD_DIR=uploads
PORT=8000
```

### Frontend (.env)

```
VITE_API_URL=http://127.0.0.1:8000
```

---

# ▶ Running the Project

### Start Backend

```
cd Backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
```

Backend runs at:

```
http://127.0.0.1:8000
```

Swagger API Docs:

```
http://127.0.0.1:8000/docs
```

---

### Start Frontend

```
cd Frontend
npm run dev
```

Open:

```
http://localhost:8080
```

---

# 🧪 Demo Flow

1️⃣ Open **Report Page**
2️⃣ Upload garbage image
3️⃣ Click **Detect Garbage**
4️⃣ View detection result
5️⃣ Click **Add to Map**
6️⃣ Marker appears on **Live Map**
7️⃣ Dashboard updates statistics

---

# 📊 Dashboard Features

* Total reports
* Pending cleanup
* Cleaned reports
* Alert detection

---

# 🛠 Future Improvements

* Real **YOLOv8 garbage detection model**
* **Heatmap visualization**
* **Truck route optimization**
* **Mobile app version**
* **Push notifications**

---

# 📸 Screenshots

Add screenshots of:

* Report Page
* Detection Result
* Live Map
* Dashboard

---

# 📜 License

MIT License

---

# 👨‍💻 Author

Developed for **Hackathon Project – Smart Waste Management System**

Using **React + FastAPI + MongoDB + AI Detection**
