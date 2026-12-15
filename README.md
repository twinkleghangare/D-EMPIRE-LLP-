# D EMPIRE LLP — Website Redevelopment

Modern React + TypeScript + Vite frontend and Node.js + Express + TypeScript backend for **D EMPIRE LLP** (Hadapsar, Pune, India).

## Stack
- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, GSAP, Lenis, Lucide React
- **Backend:** Node.js, Express 5, TypeScript, Zod, Helmet, CORS, `express-rate-limit`, Nodemailer
- **Typography:** Montserrat (`700`, `800`) + Inter (`400`, `500`, `600`) + JetBrains Mono + Cormorant Garamond

## Local Development

### 1. Backend (`server/`)
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend (root)
```bash
cp .env.example .env
npm install
npm run dev
```

## Key Routes
- `/` — Homepage (Hero, Services Bento Grid, Stack Builder, About, Portfolio, Process, Testimonials, Pricing, Instagram, FAQ, Contact)
- `/services/:slug` — Service detail pages (7 verified services)
- `/blog` & `/blog/:slug` — SEO insights & guides
- `/admin` — Protected Lead Management Dashboard (`x-admin-key`)
