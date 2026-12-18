import { createClient } from '@supabase/supabase-js'
import { contactRequestSchema } from '../_shared/contact.ts'

const allowedOrigins = (Deno.env.get('CONTACT_ALLOWED_ORIGINS') ?? '').split(',').map((origin) => origin.trim()).filter(Boolean)
const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY')
const rateSecret = Deno.env.get('CONTACT_RATE_SECRET')
const supabaseUrl = Deno.env.get('SUPABASE_URL')
const serviceKey = getServiceKey()

function getServiceKey() {
  const named = Deno.env.get('SUPABASE_SECRET_KEYS')
  if (named) {
    try {
      const key = JSON.parse(named).default
      if (typeof key === 'string' && key) return key
    } catch {
      return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    }
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
}
const database = supabaseUrl && serviceKey ? createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
}) : null
const encoder = new TextEncoder()
const hmacKey = rateSecret && rateSecret.length >= 32
  ? crypto.subtle.importKey('raw', encoder.encode(rateSecret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  : null

async function readBody(request: Request) {
  const limit = 16384
  const reader = request.body?.getReader()
  if (!reader) throw new Error('Missing body')
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let body = ''
  let bytes = 0
  try {
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.length
      if (bytes > limit) {
        await reader.cancel()
        throw new Error('Payload too large')
      }
      body += decoder.decode(value, { stream: true })
    }
    return JSON.parse(body + decoder.decode()) as unknown
  } finally {
    reader.releaseLock()
  }
}

async function keyFor(secret: CryptoKey, value: string) {
  return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', secret, encoder.encode(value))),
    (byte) => byte.toString(16).padStart(2, '0')).join('')
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin') ?? ''
  const allowed = allowedOrigins.includes(origin)
  const headers = {
    ...(allowed ? { 'Access-Control-Allow-Origin': origin } : {}),
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'apikey, authorization, content-type, x-client-info',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  }
  const respond = (status: number, message?: string) => Response.json(
    status === 201 ? { ok: true } : { error: message },
    { status, headers },
  )

  if (!allowed) return respond(403, 'Origin not allowed.')
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (request.method !== 'POST') return respond(405, 'Method not allowed.')
  if (!turnstileSecret || !hmacKey || !database) return respond(503, 'Contact service unavailable.')
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return respond(415, 'JSON required.')

  let payload: unknown
  try { payload = await readBody(request) } catch { return respond(400, 'Invalid submission.') }
  const parsed = contactRequestSchema.safeParse(payload)
  if (!parsed.success) return respond(400, 'Check your enquiry details and try again.')

  const input = parsed.data
  const edgeIp = request.headers.get('cf-connecting-ip')?.trim()
  const ip = edgeIp && /^[0-9a-f:.]{3,45}$/i.test(edgeIp) ? edgeIp : undefined
  try {
    const challenge = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: turnstileSecret, response: input.captcha, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(7000),
    })
    if (!challenge.ok) return respond(503, 'Verification temporarily unavailable.')
    const verification = await challenge.json()
    if (!verification.success || verification.action !== 'contact' || verification.hostname !== new URL(origin).hostname) {
      return respond(403, 'Verification failed.')
    }

    const secret = await hmacKey
    const [emailHash, networkHash] = await Promise.all([
      keyFor(secret, `email:${input.email.toLowerCase()}`),
      ip ? keyFor(secret, `network:${ip}`) : null,
    ])
    const { error } = await database.rpc('submit_daka_enquiry', {
      p_id: input.request_id,
      p_full_name: input.full_name,
      p_email: input.email,
      p_phone: input.phone,
      p_subject: input.subject,
      p_message: input.message,
      p_consent: input.consent,
      p_email_hash: emailHash,
      p_network_hash: networkHash,
    })
    if (error?.code === 'PT429') return respond(429, 'Too many enquiries. Please try again later.')
    if (error) return respond(503, 'Unable to receive the enquiry.')
    return respond(201)
  } catch {
    return respond(503, 'Unable to receive the enquiry.')
  }
})
