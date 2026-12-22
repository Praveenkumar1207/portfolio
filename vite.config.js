import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { sendContactEmail } from './lib/sendContactEmail.js'

function devContactApiPlugin(env) {
  return {
    name: 'dev-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') {
          if (req.method === 'GET') return next()
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }))
          return
        }

        try {
          const chunks = []
          for await (const chunk of req) {
            chunks.push(chunk)
          }
          const raw = Buffer.concat(chunks).toString('utf8')
          const payload = raw ? JSON.parse(raw) : {}
          const result = await sendContactEmail(payload, env)

          res.statusCode = result.status
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify(
              result.ok
                ? { ok: true, message: 'Message sent successfully.' }
                : { ok: false, error: result.error }
            )
          )
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Invalid request payload.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), devContactApiPlugin(env)],
    server: {
      allowedHosts: ['nonfiguratively-cinerary-peg.ngrok-free.dev', '.ngrok-free.dev'],
    },
  }
})
