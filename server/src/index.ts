import 'dotenv/config'
import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import helmet from 'helmet'
import { assistantRouter } from './routes/assistant.js'
import { leadsRouter } from './routes/leads.js'

const app = express()
const port = Number(process.env.PORT || 4000)

app.set('trust proxy', 1)

const allowedOrigins = (
  process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173,http://127.0.0.1:4173'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use((helmet as unknown as () => import('express').RequestHandler)())
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) {
        cb(null, true)
      } else {
        cb(new Error('Not allowed by CORS'))
      }
    },
  }),
)
app.use(express.json({ limit: '64kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'd-empire-llp-api' })
})

app.use('/api/leads', leadsRouter)
app.use('/api/assistant', assistantRouter)

// Global JSON error handler (prevents leaking HTML stack traces in production)
app.use((err: Error & { status?: number; type?: string }, _req: Request, res: Response, _next: NextFunction) => {
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Malformed JSON request body.' })
    return
  }
  if (err.message === 'Not allowed by CORS') {
    res.status(403).json({ error: 'Origin not allowed by CORS.' })
    return
  }
  console.error('Unhandled server error:', err)
  res.status(err.status || 500).json({ error: 'Internal server error.' })
})

app.listen(port, () => {
  console.log(`D EMPIRE LLP API running on http://localhost:${port}`)
})
