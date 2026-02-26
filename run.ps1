# PocketBrain Launcher for Tech-Ideathon 2026

echo "Starting PocketBrain Backend (FastAPI)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python -m uvicorn main:app --reload --port 8000"

echo "Starting PocketBrain Frontend (Vite)..."
npm run dev
