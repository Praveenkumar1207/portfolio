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

  if (!apiKey || !senderEmail) {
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
          email: senderEmail,
          name: 'Praveen Kumar V',
        },
      ],
      replyTo: {
        email: cleanEmail,
        name: cleanName,
      },
      subject: `Portfolio Contact: ${cleanName}`,
      textContent: [
        'New Portfolio Message',
        '---------------------',
        `Name:  ${cleanName}`,
        `Email: ${cleanEmail}`,
        '',
        'Message:',
        cleanMessage,
        '',
        '---',
        `Reply to this email to respond directly to ${cleanName}.`,
      ].join('\n'),
      htmlContent: `
        <div style="margin: 0; padding: 32px 16px; background-color: #f5f5f4; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #171717;">
          <div style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e5e5e5; border-top: 3px solid #b91c1c; border-radius: 10px; overflow: hidden;">
            <div style="padding: 24px 28px 18px; border-bottom: 1px solid #e5e5e5;">
              <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #b91c1c;">
                Portfolio Contact
              </p>
              <h2 style="margin: 0; font-size: 20px; font-weight: 600; color: #171717;">
                New message from ${escapedName}
              </h2>
            </div>

            <div style="padding: 22px 28px;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
                <tr>
                  <td style="padding: 6px 0; width: 72px; color: #525252; font-weight: 500; vertical-align: top;">Name</td>
                  <td style="padding: 6px 0; color: #171717; font-weight: 600;">${escapedName}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; width: 72px; color: #525252; font-weight: 500; vertical-align: top;">Email</td>
                  <td style="padding: 6px 0;">
                    <a href="mailto:${escapedEmail}" style="color: #b91c1c; text-decoration: none;">${escapedEmail}</a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 8px; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #525252;">
                Message
              </p>
              <div style="padding: 16px 18px; background-color: #fafafa; border: 1px solid #e5e5e5; border-radius: 8px; font-size: 15px; line-height: 1.65; color: #404040;">
                ${escapedMessage}
              </div>
            </div>

            <div style="padding: 14px 28px; background-color: #fafafa; border-top: 1px solid #e5e5e5; font-size: 12px; color: #525252;">
              Reply directly to this email to respond to ${escapedName}.
            </div>
          </div>
        </div>
      `,
    }),
  })

  if (!brevoResponse.ok) {
    return {
      ok: false,
      status: 502,
      error: 'Unable to send message right now. Please email directly.',
    }
  }

  return { ok: true, status: 200 }
}

