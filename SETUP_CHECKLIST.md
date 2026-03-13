# Smart Waste Management – Setup Checklist

Follow these steps to run the project locally.

## Pre-requisites

- [ ] **Python 3.9+** – [python.org](https://python.org)
- [ ] **Node.js 18+** – [nodejs.org](https://nodejs.org)
- [ ] **MongoDB** – [mongodb.com](https://www.mongodb.com/try/download/community) or use MongoDB Atlas

## Step 1: Install MongoDB

- **Windows**: Download and run the installer. Start MongoDB service.
- **macOS**: `brew install mongodb-community` then `brew services start mongodb-community`
- **Linux**: Install via package manager and start the service.

Verify: `mongosh` or `mongo` should connect.

## Step 2: Clone / Open Project

```bash
cd "Smart Waste Management"
```

## Step 3: Create Environment Files

**Backend** – Copy `Backend/.env.example` to `Backend/.env`:

```bash
copy Backend\.env.example Backend\.env
```

Edit `Backend/.env` if needed (e.g., MongoDB URI, DB name).

**Frontend** – Copy `Frontend/.env.example` to `Frontend/.env`:

```bash
copy Frontend\.env.example Frontend\.env
```

Ensure `VITE_API_URL=http://127.0.0.1:8000` matches your backend URL.

## Step 4: Install Python Dependencies

```bash
cd Backend
python -m venv venv
.\venv\Scripts\Activate.ps1    # Windows PowerShell
# source venv/bin/activate     # Linux/macOS
pip install -r requirements.txt
cd ..
```

Or use: `.\setup_backend.ps1`

## Step 5: Start Backend Server

```bash
cd Backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Keep this terminal open. You should see: `Uvicorn running on http://0.0.0.0:8000`

## Step 6: Install Frontend Dependencies (New Terminal)

```bash
cd Frontend
npm install --legacy-peer-deps
```

Or use: `.\setup_frontend.ps1`

## Step 7: Start Frontend Dev Server

```bash
cd Frontend
npm run dev
```

Open the URL shown (e.g. `http://localhost:8080`).

## Verification

1. **Report** – Upload image, detect location, click “Detect Garbage”
2. **Detection Result** – View result, click “Add to Map”
3. **Live Map** – New marker should appear
4. **Dashboard** – Stats should reflect the new report

## Troubleshooting

- **MongoDB connection failed**: Ensure MongoDB is running and `MONGO_URI` in `.env` is correct
- **CORS errors**: Backend allows localhost:3000, 5173, 8080. Check `VITE_API_URL` in frontend `.env`
- **Images not loading**: Backend serves `/uploads`. Ensure backend is running and images path is correct
