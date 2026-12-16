import { Router, type Request, type Response } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'

export const assistantRouter = Router()

const chatSchema = z.object({
  message: z.string().trim().min(1, 'Message is required').max(600),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(800),
      }),
    )
    .max(10)
    .optional(),
})

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many assistant requests. Please try again shortly.' },
})

const dailyChatLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Daily AI assistant quota reached for today. Please message us on WhatsApp (+91 92266 81570).' },
})

const VERIFIED_COMPANY_CONTEXT = `
You are the D EMPIRE LLP Project Assistant (Pune, Maharashtra, India).
Only state verified facts below. Never invent pricing, client names, or guarantees.
- Services:
  1. Website Development (Static, Dynamic, E-commerce)
  2. Android App Development (Customer & internal apps like WardCare Nagarsevak App, Office Entry App)
  3. Digital Marketing (SEO, Google Ads, Social Media)
  4. SMS & Voice Call Services (Transactional & promotional outreach)
  5. IT Training (Hands-on training for students and teams)
  6. NFC Business Cards (Tap-to-share profiles & Google Review cards)
  7. Billing & Custom Software (Billing, inventory, gym/fitness & workflow tools)
- Published Pricing:
  - Websites (one-time build; 1st yr domain & hosting included): Starter Boost Static ₹12,000 | Growth Accelerator Dynamic ₹17,500 | Market Leader E-commerce ₹50,000.
  - Android Apps (one-time build): Small App ₹30,000 | Dynamic Android App ₹50,500 | E-commerce/Enterprise App ₹90,000.
  - Digital Marketing (billed quarterly): Starter ₹30,000/mo | Accelerator ₹50,500/mo | Premium ₹70,000/mo.
- Contact: Office-1, B6, Kalepadal, Hadapsar, Pune - 411028 | 9:00 AM – 9:00 PM IST | Phone/WhatsApp: +91 92266 81570 | Email: info@dempirellp.in.
Keep replies concise (2-3 sentences), note that figures are starter estimates confirmed after discovery, and offer a quick enquiry or WhatsApp handoff.
`.trim()

function getFallbackReply(rawMessage: string): {
  reply: string
  suggestions: string[]
  triggerQualification?: boolean
} {
  const q = rawMessage.toLowerCase().trim()

  if (/^(hi|hello|hey|hlo|namaste|good morning|good evening|helo)\b/.test(q)) {
    return {
      reply:
        'Hello! Welcome to D EMPIRE LLP (Pune). We build business websites, Android apps, custom billing software, NFC smart cards, and digital marketing systems. What are you looking to build today?',
      suggestions: ['Website pricing packages', 'NFC Business Cards', 'Start a project enquiry'],
    }
  }

  if (/(who are you|about|company|where|pune|location|address|office|kahan|kidhar)/.test(q)) {
    return {
      reply:
        'D EMPIRE LLP is an IT & digital solutions company incorporated in Oct 2020, based at Office-1, B6, Kalepadal, Hadapsar, Pune - 411028. Call/WhatsApp: +91 92266 81570 or email info@dempirellp.in.',
      suggestions: ['Website pricing packages', 'Start a project enquiry', 'Chat on WhatsApp'],
    }
  }

  if (/(time|duration|kitne din|how long|delivery|launch)/.test(q)) {
    return {
      reply:
        'Static business websites typically go live in 1–2 weeks after content approval. Dynamic websites, custom billing software, and Android apps are scheduled with clear milestones during the Plan phase.',
      suggestions: ['Website pricing packages', 'Start a project enquiry'],
    }
  }

  if (/(price|pricing|cost|package|rate|kitna|charge|₹|budget|fees)/.test(q)) {
    return {
      reply:
        'Starter estimates: Websites are ₹12,000 (Static), ₹17,500 (Dynamic), or ₹50,000 (E-commerce) one-time build with 1st yr domain & hosting included. Android Apps start at ₹30,000 one-time and Digital Marketing starts at ₹30,000/mo. Final quote is confirmed by our team (9:00 AM – 9:00 PM IST).',
      suggestions: ['Start a project enquiry', 'Tell me about NFC Cards', 'Chat on WhatsApp'],
    }
  }

  if (/(nfc|card|review)/.test(q)) {
    return {
      reply:
        'D EMPIRE LLP offers smart tap-to-share NFC Business Cards and Google Review NFC Cards with updatable digital profiles and QR fallback—no app required for your customers.',
      suggestions: ['Start a project enquiry', 'Website pricing packages'],
    }
  }

  if (/(app|android|mobile|wardcare|office entry)/.test(q)) {
    return {
      reply:
        'We build custom Android applications for customer engagement and internal operations—including workflow apps like WardCare and Office Entry systems—paired with admin dashboards.',
      suggestions: ['Start a project enquiry', 'Billing & Custom Software'],
    }
  }

  if (/(billing|software|erp|gym|fitness|custom)/.test(q)) {
    return {
      reply:
        'We develop custom billing and business management software tailored to your exact invoice, inventory, or operational workflow.',
      suggestions: ['Start a project enquiry', 'Website pricing packages'],
    }
  }

  if (/(seo|marketing|ads|social|sms|voice|training)/.test(q)) {
    return {
      reply:
        'We provide Digital Marketing (local SEO, Google Ads, social campaigns), Bulk SMS & Voice Call outreach, and practical IT Training for teams and students.',
      suggestions: ['Start a project enquiry', 'Chat on WhatsApp'],
    }
  }

  if (/(enquir|quote|start|project|book|call|contact|hire)/.test(q)) {
    return {
      reply:
        'I can help qualify your requirement in 4 quick steps and send it directly to our Pune team.',
      suggestions: ['Start a project enquiry'],
      triggerQualification: true,
    }
  }

  return {
    reply:
      'D EMPIRE LLP (Pune) builds Websites, Android Apps, Custom Billing Software, NFC Business Cards, Digital Marketing, SMS Services, and IT Training. How can we help your business today?',
    suggestions: [
      'Website pricing packages',
      'NFC Business Cards',
      'Start a project enquiry',
    ],
  }
}

assistantRouter.post('/chat', dailyChatLimiter, chatLimiter, async (req: Request, res: Response) => {
  const parsed = chatSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid message.' })
    return
  }

  const { message, history = [] } = parsed.data
  const apiKey = process.env.OPENAI_API_KEY
  const baseUrl = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
  const model = process.env.AI_MODEL || 'gpt-4o-mini'

  if (!apiKey) {
    res.json({ mode: 'fallback', ...getFallbackReply(message) })
    return
  }

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 260,
        messages: [
          { role: 'system', content: VERIFIED_COMPANY_CONTEXT },
          ...history.slice(-6),
          { role: 'user', content: message },
        ],
      }),
    })

    if (!response.ok) {
      res.json({ mode: 'fallback', ...getFallbackReply(message) })
      return
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }
    const aiText = data.choices?.[0]?.message?.content?.trim()
    if (!aiText) {
      res.json({ mode: 'fallback', ...getFallbackReply(message) })
      return
    }

    res.json({
      mode: 'ai',
      reply: aiText,
      suggestions: ['Start a project enquiry', 'Website pricing packages'],
    })
  } catch {
    res.json({ mode: 'fallback', ...getFallbackReply(message) })
  }
})
