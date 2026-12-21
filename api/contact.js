import { sendContactEmail } from '../lib/sendContactEmail.js'

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}')

  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  let payload
  try {
    payload = await readJsonBody(req)
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON payload' })
  }

  const result = await sendContactEmail(payload, process.env)
  if (!result.ok) {
    return res.status(result.status).json({ ok: false, error: result.error })
  }

  return res.status(200).json({ ok: true, message: 'Message sent successfully.' })
}

