import nodemailer from 'nodemailer'
import type { LeadRecord } from '../store/leadStore.js'

export async function sendLeadNotification(lead: LeadRecord): Promise<void> {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const notifyTo = process.env.NOTIFY_EMAIL || 'info@dempirellp.in'

  if (!host || !user || !pass) {
    return
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from: `"D EMPIRE LLP Leads" <${user}>`,
    to: notifyTo,
    subject: `New ${lead.service} enquiry from ${lead.fullName}`,
    text: [
      `Name: ${lead.fullName}`,
      `Email: ${lead.email || 'Not provided (WhatsApp / phone lead)'}`,
      `Phone: ${lead.phone}`,
      `Service: ${lead.service}`,
      `Budget: ${lead.budget || 'Not specified'}`,
      `Source: ${lead.source}`,
      '',
      lead.description,
    ].join('\n'),
  })
}
