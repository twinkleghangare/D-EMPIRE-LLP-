# Environment Variables Reference

## Frontend (`.env`)
| Variable | Purpose | Example / Default |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:4000` |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 ID | `G-S6638P52KK` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number (digits only) | `919226681570` |
| `VITE_INSTAGRAM_URL` | Official Instagram profile URL | `https://www.instagram.com/` |
| `VITE_LINKEDIN_URL` | Official LinkedIn profile URL | `https://www.linkedin.com/` |
| `VITE_YOUTUBE_URL` | Official YouTube channel URL | `https://www.youtube.com/` |

## Backend (`server/.env`)
| Variable | Purpose | Required |
| :--- | :--- | :--- |
| `PORT` | Express server port | Yes (`4000`) |
| `CORS_ORIGIN` | Comma-separated allowed frontend origins | Yes |
| `ADMIN_API_KEY` | Secret key for `/api/leads` admin endpoints | Yes |
| `OPENAI_API_KEY` | Server-side LLM key (falls back to FAQ engine if blank) | Optional |
| `OPENAI_BASE_URL` | OpenAI-compatible API base URL | Optional |
| `AI_MODEL` | Model name (e.g. `gpt-4o-mini`) | Optional |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL` | Lead email notifications | Optional |
