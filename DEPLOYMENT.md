# Deployment Guide — Frontend (Vercel) + Backend (Render / Railway)

Your portfolio has two deployable layers:
1. **Frontend (`Next.js + Three.js`)** → Deploy to **Vercel**
2. **Backend (`FastAPI` in `backend/`)** → Deploy to **Render** or **Railway**

*(If you only deploy the Frontend to Vercel without setting `NEXT_PUBLIC_API_URL`, `Ask Fayza` and the `Contact` form still work via Next.js API routes. Deploying the FastAPI backend unlocks persistent `/admin` uploads and showcases your Python/FastAPI backend in production.)*

---

## Step 1: Push Your Code to GitHub
```bash
git add .
git commit -m "Prepare full-stack Next.js frontend and FastAPI backend for deployment"
git push origin main
```

---

## Step 2: Deploy the FastAPI Backend (`backend/`) on Render
1. Go to [render.com](https://render.com) → **New +** → **Blueprint** (or **Web Service**).
2. Connect your GitHub repository (`render.yaml` is already included at the root!).
3. If creating manually:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Set environment variables in Render:
   - `ALLOWED_ORIGINS` = `https://your-vercel-domain.vercel.app,http://localhost:3000`
   - `ADMIN_PASSCODE` = choose a strong secret for `/admin`
   - `GROQ_API_KEY` *(optional)* = your Groq API key
   - `RESEND_API_KEY` *(optional)* = your Resend API key
5. Verify your backend URL works by opening `https://<your-render-url>/health`.

---

## Step 3: Deploy the Next.js Frontend on Vercel
1. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repository.
2. Keep **Root Directory** as `.` (Next.js auto-detected).
3. Add Environment Variables in Vercel:
   - `NEXT_PUBLIC_API_URL` = `https://<your-render-url>`
   - `BACKEND_API_URL` = `https://<your-render-url>`
4. Click **Deploy**!
5. Copy your live Vercel URL and add it to `ALLOWED_ORIGINS` in Render.

---

## Run Both Locally (Optional)
Terminal 1 — FastAPI Backend:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Terminal 2 — Next.js Frontend:
```powershell
npm run dev
```
