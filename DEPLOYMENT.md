# Deployment Guide (PART 11)

> **Important:** Deploy to a staging/preview URL first. Do **not** point `dempirellp.in` DNS to the new deployment until all staging checks pass and explicit authorization is given.

## 1. Backend Deployment (Render / Railway / Node Host)
- **Root Directory:** `server`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start` (`node dist/index.js`)
- **Required Env Vars:** `PORT`, `CORS_ORIGIN` (set to your Vercel staging URL), `ADMIN_API_KEY`, plus optional `OPENAI_API_KEY` & `SMTP_*` (see `ENVIRONMENT.md`).

## 2. Frontend Deployment (Vercel)
- **Root Directory:** `.`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Required Env Vars:** `VITE_API_BASE_URL` (your deployed backend URL), `VITE_GA_MEASUREMENT_ID`, `VITE_WHATSAPP_NUMBER`, social URLs.
- **SPA Routing:** Add `vercel.json` rewrite `{ "source": "/(.*)", "destination": "/index.html" }` when deploying to Vercel so `/services/:slug`, `/blog/:slug`, and `/admin` resolve on direct refresh.

## 3. Pre-Migration Checklist
- [ ] Backend `/api/health` returns `200 { ok: true }`
- [ ] Contact form `POST /api/leads` persists lead & appears in `/admin`
- [ ] AI Assistant `POST /api/assistant/chat` responds in fallback or AI mode
- [ ] Mobile keyboard tested on Android & iOS with zero viewport blocking
- [ ] `robots.txt` & `sitemap.xml` accessible at root
- [ ] Official Instagram, LinkedIn, and YouTube URLs verified in `.env`
