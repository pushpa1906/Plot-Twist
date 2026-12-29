# 🔀 Plot Twist

**Find out which version your readers love.**

Plot Twist is a landing-page testing tool for marketing teams. You type a few headlines, button texts and accent colors, and Plot Twist builds every combination as a real landing page. You can preview each version on desktop and mobile, get AI suggestions and an AI design review, and see how the versions compare.

The landing pages belong to **Bookish Bunny**, a made-up book subscription brand.

**Live demo:** https://tryplottwist.vercel.app

Try the AI features right in the browser, no sign-up or key needed. If the free daily AI limit is reached, the app switches to clearly labeled sample suggestions.

---

## Features

| Feature | What it does |
|---|---|
| **Explore** | Experiment library with search, status filter, sort, and demo experiments you can load or remove |
| **Create** | Build an experiment from 1–4 headlines, CTAs and colors, with a live "2 × 2 × 3 = 12 variations" summary |
| **AI Suggestions** | Gemini suggests headlines, CTAs or colors based on the experiment name and description |
| **Preview** | Every variation as a real Bookish Bunny landing page, on desktop and mobile, with full-screen view |
| **AI Design Review** | Gemini tips on visual hierarchy and CTA clarity, plus an automated WCAG contrast check |
| **Insights** | Simulated results with a bar chart, a variations table, and a Gemini-written summary |

All simulated data and AI output is labeled as such in the app.

---

## How I built it

### 1. Design first, in Figma

I designed the app myself in Figma before writing code:

1. **Wireframes** for the four main screens
2. **A design system:** colors, typography, components, and the bookshelf navigation
3. **Final UI and prototype** for every screen, including the AI modals and empty states

The bookshelf navigation (each page is a book on a shelf) came from the book theme of the demo brand.

### 2. Built with Claude Code

I used Claude Code as an AI pair programmer. Every change was AI-assisted and reviewed by me. My workflow:

- **A spec and rules file.** `SPEC.md` describes every screen and flow from my Figma design. `CLAUDE.md` sets the rules: stack, accessibility, "plan before coding", and "never use a real company's branding".
- **Plan first, then build.** For each screen, Claude Code proposed a short plan, I reviewed it and often changed it, and only then it wrote code.
- **One screen at a time,** compared side by side with the Figma frames before committing.

### 3. Decisions I made along the way

- **Rejected the first design.** Claude Code's first styling attempt used emojis as icons and looked generic. I scrapped it and designed the screens myself in Figma.
- **Renamed the demo brand.** The first name, "Chapter Box", turned out to be a real product, so I renamed it to Bookish Bunny after checking the new name wasn't in use.
- **Keyboard navigation (my idea).** Arrow keys move through lists, options and variants, using the WAI-ARIA roving tabindex pattern. Enter adds a new option row, and Backspace on an empty row removes it.
- **Adjusted my own design for accessibility.** I darkened the input borders and placeholder text to meet WCAG contrast, and the landing-page button text switches between black and white automatically.
- **Free AI.** I wanted real AI features at no cost, so the app uses the Gemini API free tier through a serverless function.
- **My Design Review feature found a bug in my design.** It flagged that the mobile headline was barely larger than the subtitle, so I made it bigger.

---

## How it works

```
Browser (React app)  →  /api/suggest, /api/review, /api/insights  →  Gemini API
                         (Vercel serverless functions,
                          API key stored on the server)
```

Experiments are saved in the browser (localStorage), so no account or database is needed.

---

## AI, used safely

- **The API key stays on the server.** The browser calls `/api/suggest`, `/api/review` and `/api/insights` (Vercel serverless functions), which call Gemini.
- **Prompt injection guard.** What users type (experiment name and description) is sent as data, not as instructions, and length-limited.
- **Validated output.** Suggestions are checked (length, valid hex colors, no duplicates) before they're shown.
- **The AI never does the math.** In Insights, my code calculates every number. Gemini only writes the explanation, and every number it mentions is checked against the real data. If anything doesn't match, the app uses rule-based text instead.
- **Honest labels and fallbacks.** If Gemini is busy or rate-limited, the app shows sample suggestions or automated tips, clearly labeled.
- **Quota protection.** A cooldown between requests, a per-visitor limit, an allowed-origins check, and caching of identical requests.

---

## Tech stack

React · TypeScript (strict) · Vite · Tailwind CSS · React Router · Vitest · Vercel serverless functions · Gemini API

---

## Run it locally

```bash
npm install
npm run dev
```

To run the AI features on your own computer, you need a free Gemini API key from Google AI Studio. Create a `.env.local` file in the project folder:

```
GEMINI_API_KEY=your-key-here
```

Without a key, the app still works and uses the labeled sample suggestions and automated tips.

Run the tests:

```bash
npm test
```

---

## What I'd build next

- **Real visitor tracking:** a public landing page per experiment that counts real views and clicks, stored in a database
- **Start / pause / complete controls** for experiments
- **A statistical significance check** before calling a winner

---

*Bookish Bunny is a fictional brand created for this project.*
