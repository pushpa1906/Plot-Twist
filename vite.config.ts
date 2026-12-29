/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { IncomingMessage } from 'node:http'
import { defineConfig, loadEnv, type Plugin } from 'vite'

async function readBody(req: IncomingMessage): Promise<string> {
  let body = ''
  for await (const chunk of req) {
    body += chunk
    if (body.length > 50_000) break
  }
  return body
}

/** Serves the api/ functions during `npm run dev`, the way Vercel does when deployed. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      // Server-side only: Vite exposes just VITE_ variables to the browser.
      const env = loadEnv(server.config.mode, server.config.root, 'GEMINI_')
      process.env.GEMINI_API_KEY ||= env.GEMINI_API_KEY

      for (const route of ['/api/suggest', '/api/review', '/api/insights']) {
        server.middlewares.use(route, async (req, res) => {
          try {
            const headers = new Headers()
            for (const [name, value] of Object.entries(req.headers)) {
              if (typeof value === 'string' && !name.startsWith(':')) headers.set(name, value)
            }
            headers.set('x-real-ip', req.socket.remoteAddress ?? 'local')
            const hasBody = req.method === 'POST'
            const request = new Request(`http://${req.headers.host}${route}`, {
              method: req.method,
              headers,
              body: hasBody ? await readBody(req) : undefined,
            })
            const api = await server.ssrLoadModule(`${route}.ts`)
            const response: Response = hasBody ? await api.POST(request) : new Response(null, { status: 405 })
            res.statusCode = response.status
            response.headers.forEach((value, name) => res.setHeader(name, value))
            res.end(await response.text())
          } catch {
            res.statusCode = 500
            res.end()
          }
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  test: {
    environment: 'node',
  },
})
