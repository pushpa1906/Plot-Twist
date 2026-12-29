import { createReviewHandler } from '../src/lib/reviewServer.js'

// The key is read on the server only and is never sent to the browser.
const handle = createReviewHandler({ getApiKey: () => process.env.GEMINI_API_KEY })

export function POST(request: Request): Promise<Response> {
  return handle(request)
}
