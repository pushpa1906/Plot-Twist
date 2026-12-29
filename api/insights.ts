import { originRules } from '../src/lib/geminiHandler.js'
import { createInsightsHandler } from '../src/lib/insightsServer.js'

// The key is read on the server only and is never sent to the browser.
const handle = createInsightsHandler({
  getApiKey: () => process.env.GEMINI_API_KEY,
  ...originRules(process.env),
})

export function POST(request: Request): Promise<Response> {
  return handle(request)
}
