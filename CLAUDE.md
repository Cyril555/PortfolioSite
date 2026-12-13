# Personal Portfolio — Dr. Cyrilkumaar Vijayakumar

## Project Overview
Personal portfolio for a medical doctor and LSE Master's student (GMiM). The site is structured around three professional domains — Medicine, Technology, and Strategy — positioning the user at their intersection. All projects are framed as case studies with Problem → Approach → Outcome structure.

## Target Audience
Management consulting recruiters (McKinsey, BCG, Bain), health-tech companies, and MedTech investors. The site must communicate impact-first: quantified results visible within 10 seconds, structured thinking evident throughout, and leadership signals in every project.

## Tech Stack
- Framework: Next.js 16 (App Router)
- Styling: CSS Modules + CSS custom properties (no Tailwind)
- Fonts: Libre Baskerville (`--font-serif`, all h1-h3 via `globals.css`) and Instrument Sans (`--font-sans`, body, labels, buttons), both via `next/font/google`. `--mono` is now an alias of the sans.
- Icons: line SVGs in `src/components/ProjectIcon.tsx` (one per project slug). No emojis, no screenshots as thumbnails.
- Project sketches: every project has an animated SVG diagram in `src/components/sketches/` (`drawings.ts` maps slug to sketch; base CSS = finished state, keyframes start from the "before" state). `Sketch` plays on hover of the nearest `[data-sketch-host]`, or while in view on touch screens and case pages. Add one for every new project.
- Deployment: Vercel via GitHub integration (every push to `main` deploys to production at https://www.cyrilv.com; other branches get preview URLs). The canonical origin lives in `src/lib/site.ts`
- Package manager: npm (package-lock.json is the lockfile in use)

## Common Commands
- `npm run dev` — start dev server on localhost:3000
- `npm run build` — production build
- `npx tsc --noEmit` — type-check

## Design System

### Aesthetic Direction (revamped Dec 2026)
Editorial and warm: Baskerville headlines over a clean sans, warm paper background, deep navy bands, and colour that always means something. Labels are sentence case (no all-caps). Ruled cells and 1px lines stay; soft radii on cards, pills and buttons are fine. No purple gradients, no shadows, no parallax.

### Colour Palette (CSS Variables in `src/app/globals.css`)
- Light body: `--bg #fbf8f3`, `--panel #f2ece2`, `--fg #1c2333`, `--fg-soft`, `--muted`, `--line #e3dccf`, `--line-strong`
- Discipline colours: `--medicine` (teal), `--technology` (blue), `--strategy` (coral), each with a `-soft` tint; `--sun` (amber) for calls to action. Colour encodes discipline; don't use it decoratively
- Deep bands (nav, hero, experience, contact, footer): `--ink #14203a`, `--ink-2`, `--ink-fg`, `--ink-muted`, `--ink-line`, `--ink-grid`
- The site always opens in light. Dark is opt-in via the toggle in `Nav.tsx` (stored in localStorage). Dark overrides live under `[data-theme='dark']`

### Typography Rules
- Headings: Libre Baskerville 400, letter-spacing about -0.01em
- Body: Instrument Sans 400, 14-18px; labels 13-14px sentence case
- Never use Inter, Roboto or Arial

### Layout and Grid
- Max width 1240px (`--max`), 40px gutter (`--gutter`, 20px on mobile)
- Sections alternate light and dark: `<section className="band">` or `<section className="band tone-dark">`, each wrapping a `<div className="frame">`. `.tone-dark` re-scopes the colour tokens, so components never need dark-specific styles
- `.frame` draws side rules on the container, a full-bleed bottom rule, and crosshair marks where they meet (all in `globals.css`)
- Sections open with `SectionHead`: small mono label stacked above a left-aligned light title, both on the section's left gutter so every heading lines up
- Content lives in ruled cells that share 1px borders; hover fills a cell with `--panel` or inverts to `--ink`
- Hero and contact use a fading 48px grid background; the portrait is a small round byline photo in the hero

### Animation
- `Reveal` component: intersection-observer fade and 28px rise, easing cubic-bezier(0.22, 1, 0.36, 1)
- Hover: tinted fills in the discipline colour, small arrow nudges, and sketches that play. Respect prefers-reduced-motion (sketches then show their finished state).

## Information Architecture

### Navigation
Logo (square mark + "Cyril Vijayakumar", in `Nav.tsx`) → Work → Experience → Articles (route) → Contact (+ "Get in touch" CTA, theme toggle). `Nav` takes `mode="home"` for in-page anchors or `mode="page"` to point anchors back to the homepage, and `current` to mark the active item.

### Logo
A small square outline with a filled inner square, followed by the name "Cyril Vijayakumar". The same mark is `src/app/icon.svg`. A CV monogram was tried and rejected; do not reintroduce it.

### Homepage (`src/app/page.tsx`), tone in brackets
1. **Hero** (dark) — portrait byline, headline, one-line positioning, "Projects" and "Download CV" buttons, the Triage mini game (`TriageGame.tsx`, cases in `src/lib/triage.ts`, labelled as simplified teaching cases), and a 4-cell metrics row (labels and numbers share rows via CSS subgrid).
2. **Selected work** (light, `Highlights.tsx`) — a "living index": exactly three rows, one per discipline (Medicine, Technology, Strategy), each with a discipline pill, title, subtitle, metric and its sketch, which plays on hover. Plus a quiet "See more work →" link to `/work`. Keep it to three; quantity is not the point.
3. **Experience** (dark) — dated timeline from `src/lib/experience.ts`; the current Synthax role lives here, marked "Now"
4. **Education and skills** (light)
5. **Contact** (dark) — email (Outlook address) and LinkedIn rows over a faint grid
6. **Footer** (dark)

### Articles (`src/app/articles/page.tsx`)
`/articles` redirects to `/work`. Featured case studies show their sketch; then a quiet list: every case study as a row (date, icon, title, one-line summary, domains), then publications from `src/lib/publications.ts`. Case study pages live at `/projects/[slug]`, open with `CaseStage` (the large live sketch with a Replay button), and link back to `/articles` and on to the next case study.

### SEO and sharing
- `src/app/sitemap.ts`, `src/app/robots.ts`, and static `opengraph-image.png` / `twitter-image.png` (1200x630, same design language) in `src/app`
- Page metadata sets canonical URLs; titles use the "%s — Cyril Vijayakumar" template
- `src/app/not-found.tsx` is the custom 404 in the hero style

### CV download
`public/Cyrilkumaar-Vijayakumar-CV.pdf` was generated from the site's own content (no phone number). The user may replace it with their own file at the same path. Do not publish the master CV directly: it contains [CONFIRM] notes and a phone number.

### Content rules
- The master CV is the source of truth, with the user's corrections recorded at the top of `src/lib/projects.ts`
- Never name the client of the Castore Consulting engagement
- TASKR is removed from the site
- Articles are sorted newest first by each project's `sortDate`; reading time is computed by `readingTime()`, never typed by hand
- Article bodies must not restate the Problem, Approach, Outcome or metrics shown above them
- No citations in the Reframe article; the hackathon build is a "24-hour prototype"

### Case Study Template (Problem → Approach → Outcome)
Every project must follow this structure. A recruiter reads these like mini-consulting cases. Always include at least one quantified metric per case study.

## Content Data
- Full name: Dr. Cyrilkumaar Vijayakumar
- Email: 
- LinkedIn: 
- Phone: 
- Location: London, UK
- Languages: English (native), Mandarin, Spanish, Tamil (professional)
- Positioning: "Doctor · Technologist · Strategist"

## Code Conventions
- TypeScript for all files
- Components: `src/components/` PascalCase
- Pages: `src/app/` App Router conventions
- Styles: CSS Modules (`ComponentName.module.css`)
- Global vars: `src/app/globals.css`
- Max 150 lines per component — extract sub-components
- Images: `public/images/` kebab-case

## Git Workflow
- Imperative commit messages: "Add case study filter", "Fix mobile nav"
- Branch naming: `feature/section-name` or `fix/description`

## Current Focus
- [ ] Convert to multi-page Next.js app with shared layout
- [x] Add portrait photo to hero
- [ ] Add blog/articles section for published pieces
- [x] Add downloadable CV (PDF) link
- [x] Set up Vercel deployment
- [ ] Add page transition animations
