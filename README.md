# Founder Agents

A demo for **SLAY HACKS 2026**.

Enter one business idea in English. Four agents run in sequence — visibly, in the UI — and each produces its own output. At the end you get a combined 30-day launch plan and your generated landing page rendered live, as an actual webpage inside the app.

| # | Agent | What it produces |
|---|-------|------------------|
| 1 | **Market Research** | Real US competitor set with positioning and USD pricing, target customer segments, US market size and growth, a positioning statement, and where the business can win. |
| 2 | **Pricing** | Three USD pricing tiers, the revenue model, unit economics (CAC, LTV, margin, payback), a 6-month forecast, and a launch offer. |
| 3 | **Website** | A complete landing page: hero, features, how-it-works, pricing, testimonial, FAQ, CTA, and footer — displayed as copy in the agent panel and rendered as a live page at the bottom of the launch plan. |
| 4 | **Legal** | A US legal checklist for the business's state: LLC formation, EIN, bank account, licenses and permits, taxes, compliance, and a clear “not legal advice” disclaimer. |

Then the **launch plan** combines everything: three first moves, four phases (validate / build / launch / grow), a startup budget, and day-30 KPIs.

## Run it

Requires Node.js 18+ (developed on Node 24).

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually **http://localhost:5173**.

To check a production build:

```bash
npm run build
npm run preview
```

No API key, card, account, or paid service is required. There is **no backend** — the app is a single-page React/Vite app and demo mode runs entirely in the browser.

## Demo mode (default)

With no API key, the app uses a local generator in `src/lib/`. It parses the idea (category, city/state, audience, brand name) against a built-in knowledge base of ten US business categories and produces realistic, idea-specific research, pricing, landing-page copy, and a state-aware legal checklist. Each agent is shown as **Waiting → Working → Done**, with a short processing pause so the sequence is visible in a demo. The brand is deterministic for a given input, so re-running the same idea is stable.

Try the **“Try a sample idea”** button to fill in and run:

> A subscription dog-treat box for busy dog owners in Austin, Texas — small-batch, vet-approved treats delivered monthly.

Other ideas that exercise different categories well:

- “A same-day specialty coffee subscription in Denver, Colorado.”
- “A bookkeeping service for solo founders in Chicago, Illinois.”
- “An AI workflow tool for small marketing teams in Seattle, Washington.”

## Optional live AI

Expand **“Use your own AI key (optional)”** under the idea field and paste an OpenAI API key. Choose a model (default `gpt-4o-mini`). The key is kept in React state in that browser tab only — it is never written to storage or sent anywhere except `api.openai.com`. Each agent makes one JSON-mode request, using earlier agents' output as context.

If a live call fails (bad key, rate limit, malformed JSON), that agent silently falls back to demo output and a notice explains what happened, so the demo never breaks mid-run.

## Project layout

```
index.html
src/
  main.jsx              React entry point
  App.jsx               Hero, idea form, sequential agent runner, results
  styles.css            Dark app UI + the light landing-page renderer
  lib/
    idea.js             Category knowledge base, idea/location parsing, sample idea
    generate.js         Local demo-mode generators for all four agents + launch plan
    live.js             Optional OpenAI call, response normalization, fallback safety
  components/
    AgentCard.jsx       Per-agent status card (Waiting / Working / Done)
    AgentOutputs.jsx    Research, pricing, website, and legal output views
    LaunchPlan.jsx      Combined plan, budget, KPIs
    LandingPreview.jsx  Live rendered landing page in a browser frame
```

## Notes and limits

- Market sizes, unit economics, and forecasts are illustrative benchmarks, not verified research or financial projections.
- The legal checklist is not legal or tax advice. Rules vary by city and state; confirm with a licensed attorney or CPA.
- Demo mode content covers ten broad categories; an unusual idea falls back to the general consumer-product category, and free text details are reflected through the parsed audience/location and brand name.
- Output is English-only and USD-only.

Built for SLAY HACKS 2026 (submission deadline 7 December 2026).
