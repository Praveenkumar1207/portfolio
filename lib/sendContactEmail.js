const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sanitizeHeader(str) {
  return String(str).replace(/[\r\n]+/g, ' ').trim()
}

export async function sendContactEmail(payload, env) {
  const { name = '', email = '', message = '', website = '' } = payload || {}

  // Honeypot check: pretend success without sending mail to avoid tipping off bots.
  if (String(website).trim().length > 0) {
    return { ok: true, status: 200 }
  }

  const cleanName = sanitizeHeader(name)
  const cleanEmail = sanitizeHeader(email)
  const cleanMessage = String(message).trim()

  if (!cleanName || cleanName.length > 100) {
    return { ok: false, status: 400, error: 'Please provide a valid name (1–100 characters).' }
  }
  if (!cleanEmail || cleanEmail.length > 254 || !EMAIL_REGEX.test(cleanEmail)) {
    return { ok: false, status: 400, error: 'Please provide a valid email address.' }
  }
  if (!cleanMessage || cleanMessage.length > 5000) {
    return { ok: false, status: 400, error: 'Please provide a message (1–5000 characters).' }
  }

  const apiKey = env.BREVO_API_KEY
  const senderEmail = env.BREVO_SENDER_EMAIL
  const senderName = env.BREVO_SENDER_NAME || 'Portfolio Contact'
  const recipientEmail = env.CONTACT_RECIPIENT_EMAIL || senderEmail

  if (!apiKey || !senderEmail || !recipientEmail) {
    return {
      ok: false,
      status: 500,
      error: 'Mail service is not configured on the server.',
    }
  }

  const escapedName = escapeHtml(cleanName)
  const escapedEmail = escapeHtml(cleanEmail)
  const escapedMessage = escapeHtml(cleanMessage).replace(/\n/g, '<br />')

  const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: {
        name: senderName,
        email: senderEmail,
      },
      to: [
        {
          email: recipientEmail,
          name: 'Praveen Kumar V',
        },
      ],
      replyTo: {
        email: cleanEmail,
        name: cleanName,
      },
      subject: `Portfolio Inquiry from ${cleanName}`,
      textContent: `New portfolio message\n\nName: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`,
      htmlContent: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin: 0 0 12px; color: #DC0000;">New Portfolio Inquiry</h2>
          <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapedName}</p>
          <p style="margin: 0 0 16px;"><strong>Email:</strong> ${escapedEmail}</p>
          <div style="padding: 14px; background: #f6f6f6; border-left: 3px solid #DC0000;">
            ${escapedMessage}
          </div>
        </div>
      `,
    }),
  })

  if (!brevoResponse.ok) {
    const errText = await brevoResponse.text().catch(() => '')
    console.error('Brevo API error:', brevoResponse.status, errText)
    return {
      ok: false,
      status: 502,
      error: 'Unable to send message right now. Please email directly.',
    }
  }

  return { ok: true, status: 200 }
}

