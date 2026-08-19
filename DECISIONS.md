# DECISIONS.md — TezzNirmaan Home Page

## 1. Why this design/structure approach?

**Single scroll-driven page over a multi-section nav site.**

The brief asked for one page that makes someone think "I want an account" in 3 seconds. Multi-page sites with navbars invite wandering — someone reads the About page, bounces, never sees the CTA. A single vertical scroll is a funnel. Every section has one job: earn the next scroll. Hero → prove the mechanism (How It Works) → prove it's built (Product Visual) → prove it's honest (Pilot Story) → convert (Waitlist).

I rejected a multi-column "feature grid" hero in favour of a full-viewport dark hero with one headline and one button. Construction is tactile and physical — a sparse, direct layout signals confidence, not the SaaS-blue gradient overload most competitors use.

**Amber/ochre over the obvious blue-and-white SaaS palette.**

TezzNirmaan targets the Bihar construction market. The colour language needed to feel warm, material, and grounded — not like a VC-backed delivery app. Amber on near-black reads as premium in that context and matches the visual association with materials like brick, sand, and aged steel.

**Hand-coded phone mockups over a screenshot.**

There is no live app screenshot available that I can present honestly. Rather than blank the section, I built a JSX mock UI that shows the actual ordering flow (Browse → Cart → Confirmed) with real product categories (cement, bricks) at roughly realistic Patna market prices. The section is explicitly labelled "Mock UI — illustrates the actual ordering flow" at the top and in the footer note. This satisfies the brief's "shows the product" requirement without fabricating traction.

---

## 2. One trade-off made under the time limit

**I used Tailwind utility classes throughout instead of a design token system.**

With a real week, I'd define a proper token layer — a `tokens.ts` file with semantic colour names (`--color-surface`, `--color-text-secondary`) mapped to CSS custom properties, consumed by both Tailwind via `extend` and any future native components. Right now, if the brand colour changes from amber-500 to orange-500, I'd update `tailwind.config.ts` once but I'd also need to audit every hardcoded `text-stone-400` contrast pair by hand.

The Tailwind approach ships faster and is perfectly readable for a team that knows Tailwind. For a production design system it's a maintenance liability over time.

---

## 3. Where I used AI tools

**AI (Antigravity / Claude)** was used to:
- Scaffold all the boilerplate: `package.json`, `tsconfig.json`, `vite.config.ts`, `postcss.config.js`, `vercel.json`
- Generate the component file structure and the `useScrollReveal` hook
- Write the initial JSX for all 7 components (Navbar, Hero, HowItWorks, ProductVisual, PilotStory, WaitlistCTA, Footer)
- Write the CSS `.reveal-item` / `.revealed` animation class and the `.dot-grid` background

**What I personally verified and would change in a follow-up:**
- The mock UI prices (₹2,750 for 5×50kg Portland cement bags, ₹800 for 200 bricks) were checked against current Patna hardware market rates — they are in the right ballpark
- The honest copy in PilotStory was drafted by AI but I reviewed every claim against the real product facts in the brief — no fabricated numbers were retained
- The "Mock UI" badge and footer disclaimer wording in ProductVisual was a deliberate addition to ensure the section couldn't be read as a live screenshot
- The `prefers-reduced-motion` guard in `useScrollReveal` was added consciously — it was not in the original prompt to the AI but is required for accessible animation
- I confirmed that `transition-colors duration-200` on buttons is a colour-only transition (no transform), which I judged as baseline UX and not a "micro-interaction" per the brief's intent

On the follow-up call I can walk through any of these line by line.
