# Founder Agents — AGENTS.md

## Project
Founder Agents — a full-stack web app for US founders, built for SLAY HACKS 2026 (submission deadline 7 Dec 2026).

## What it does
The user enters one business idea in English. Four AI agents work in sequence, visible in the UI as they work, each producing its own output panel:

1. **Market Research Agent** — US competitors, target customers, market size, pricing in USD.
2. **Pricing Agent** — pricing tiers and revenue model in USD.
3. **Website Agent** — generates a complete landing page for the business (hero, features, pricing, FAQ, call to action).
4. **Legal Agent** — US legal checklist: LLC formation, taxes, licenses, compliance, disclaimers (not legal advice).

Then show a final launch plan combining all four agents, with the generated landing page rendered live.

## Requirements
- React + Node (Vite frontend, plain Node/Express backend if needed; a working demo matters more than a perfect architecture).
- Clean modern design, mobile responsive.
- English UI only, USD only. No Morocco focus, no French/Arabic.
- A "Try a sample idea" button that fills in a sample US business idea (e.g. "A subscription dog-treat box for busy dog owners in Austin, Texas") and runs the agents.
- Agents must be visible working in sequence: show each agent's status (waiting / working / done) and its output as it finishes.
- The app must work in a demo without a real API key: use a built-in demo mode that generates realistic, idea-specific output from the user's input (local generation), with a clear optional field for the user's own LLM API key if they want live AI.
- Keep it a working demo, not a perfect product. Deadline is 7 Dec 2026.

## How to run
- `npm install` then `npm run dev` (or the equivalent the builder sets up). Document the exact commands in README.md.
- No API key, no card, no paid service required to run the demo.

## Files to produce
- Working app source in this folder.
- README.md with setup, run commands, and what each agent does.
- A short note in README.md that this is a demo for SLAY HACKS 2026.
