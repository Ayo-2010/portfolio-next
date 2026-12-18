interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  company?: unknown
}

interface RateEntry {
  count: number
  resetAt: number
}

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

// In-memory only. A single Node process is the deployment target here; a
// multi-region serverless deployment would need a shared store instead.
const rateLimit = new Map<string, RateEntry>()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function asString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function consume(ip: string) {
  const now = Date.now()

  for (const [key, entry] of rateLimit) {
    if (entry.resetAt <= now) rateLimit.delete(key)
  }

  const entry = rateLimit.get(ip)
  if (!entry || entry.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return { allowed: true, remaining: MAX_PER_WINDOW - 1 }
  }

  if (entry.count >= MAX_PER_WINDOW) {
    return { allowed: false, remaining: 0, retryAfter: Math.ceil((entry.resetAt - now) / 1000) }
  }

  entry.count += 1
  return { allowed: true, remaining: MAX_PER_WINDOW - entry.count }
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)

  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const limit = consume(ip)

  if (!limit.allowed) {
    setResponseHeader(event, 'Retry-After', String(limit.retryAfter ?? 600))
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests',
      data: {
        ok: false,
        message: 'Too many messages from this connection. Please try again later, or email me directly.'
      }
    })
  }

  const body = (await readBody(event)) as ContactPayload

  // Honeypot: a real person never fills a field they cannot see.
  if (asString(body.company).length > 0) {
    return { ok: true, message: 'Message received.' }
  }

  const name = asString(body.name)
  const email = asString(body.email)
  const subject = asString(body.subject)
  const message = asString(body.message)

  const fields: Record<string, string> = {}

  if (name.length < 2) fields.name = 'Please enter your name.'
  else if (name.length > 80) fields.name = 'That name is a little too long.'

  if (!EMAIL_RE.test(email)) fields.email = 'Please enter a valid email address.'
  else if (email.length > 160) fields.email = 'That email address is too long.'

  if (subject.length < 3) fields.subject = 'Please add a short subject.'
  else if (subject.length > 140) fields.subject = 'Please keep the subject under 140 characters.'

  if (message.length < 20) fields.message = 'Please add a little more detail (20 characters minimum).'
  else if (message.length > 5000) fields.message = 'Please keep the message under 5,000 characters.'

  if (Object.keys(fields).length > 0) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Validation failed',
      data: {
        ok: false,
        message: 'Please check the highlighted fields and try again.',
        fields
      }
    })
  }

  const apiKey = String(config.resendApiKey || '')

  if (!apiKey) {
    // Never fake a success. Say what happened and give a working route.
    throw createError({
      statusCode: 503,
      statusMessage: 'Email delivery is not configured',
      data: {
        ok: false,
        message:
          'Email delivery is not configured on this deployment. Please email me directly at ayoabdullah13@gmail.com and I will reply from there.'
      }
    })
  }

  const to = String(config.contactTo || 'ayoabdullah13@gmail.com')
  const from = String(config.contactFrom || 'Portfolio Contact <onboarding@resend.dev>')

  const html = `
    <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #171717;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New portfolio enquiry</h2>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 0 0 8px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e7e7e4;" />
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `

  let response: Response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry — ${subject}`,
        html
      })
    })
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Email provider unreachable',
      data: {
        ok: false,
        message: 'The email provider could not be reached. Please email me directly at ayoabdullah13@gmail.com.'
      }
    })
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    console.error('[contact] Resend rejected the message', response.status, detail.slice(0, 300))
    throw createError({
      statusCode: 502,
      statusMessage: 'Email delivery failed',
      data: {
        ok: false,
        message: 'The message could not be delivered. Please email me directly at ayoabdullah13@gmail.com.'
      }
    })
  }

  return { ok: true, message: 'Message sent.' }
})
