# PragyanAI — GitHub & Netlify Deployment Guide

## Step 1: Prepare Your Folder
Ensure these files are in one folder:
- `index.html`, `rag_groq_backend.py`, `requirements.txt`, `.env.example`, `netlify.toml`, `.gitignore`, `README.md`, `DEPLOYMENT_GUIDE.md`, `package_and_upload.py`
- Plus your 3 media files: `PragyanAI_Transperent.png`, `Passed Out Student Program - Pitch.pdf`, `PragyanAI - 6 Month Plus 6 Months - Unique Programs.pdf`

## Step 2: Upload to GitHub
Open `https://github.com/pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month`, click **Add file → Upload files**, drag all files, and commit to `main` (or run `python package_and_upload.py`).

## Step 3: Deploy Frontend on Netlify
1. Log in to [Netlify](https://app.netlify.com/) → **Add new site → Import an existing project → GitHub**.
2. Select `pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month`.
3. Leave **Build command** blank, set **Publish directory** to `.`, and click **Deploy site**.

## Step 4: (Optional) Deploy Groq + LangChain Backend on Render
1. Log in to [Render](https://render.com/) → **New Web Service** → connect the same repo.
2. **Build Command:** `pip install -r requirements.txt`
3. **Start Command:** `uvicorn rag_groq_backend:app --host 0.0.0.0 --port $PORT`
4. Add Environment Variables: `GROQ_API_KEY`, `GROQ_MODEL=llama-3.3-70b-versatile`, `GITHUB_TOKEN`, `GITHUB_REPO=pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month`, `GITHUB_BRANCH=main`.
5. Copy your Render URL into `BACKEND_BASE_URL` in `index.html` and commit to GitHub.
