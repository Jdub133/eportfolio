# CLAUDE.md — Jackson Wood ePortfolio

Permanent rules for anyone (human or Claude Code) working on this repository.
Read `PRD.md` for what the site must contain. This file says how to work on it.

## What this is

A static, five-page professional ePortfolio for Jackson Wood (MIS, Georgia
College & State University), hosted on GitHub Pages. Plain HTML, CSS and
JavaScript. No build step, no framework, no backend.

## Architecture rules

- Semantic HTML5, one shared stylesheet (`assets/css/styles.css`), one shared
  script (`assets/js/site.js`).
- Design tokens live at the top of `styles.css` (`:root`). Never hard-code a
  colour, font size or spacing value that a token already covers.
- Personal details (email, LinkedIn, graduation term, resume path) live in the
  `SITE` object at the top of `assets/js/site.js`. Change them there only.
- Every path is relative. Pages in `projects/` use `../`. Never use a leading
  `/` — the site must work from a GitHub Pages repository subdirectory.
- Primary navigation is exactly: Home, About, Projects, Resume, Contact. Do not
  add primary pages. Case studies live in `projects/`.
- The header and footer markup is repeated on every page. When one changes,
  change all eight (`index`, `about`, `projects`, `resume`, `contact`, and the
  three case studies) in the same commit.
- No dependencies. Do not add npm packages, CDNs or analytics to the site.
  (Tooling used for testing lives outside the repo.)

## Design rules

- Palette: `#F8F7F4` background, `#FFFFFF` surface, `#111827` ink,
  `#244C76` accent, `#475569` secondary text, `#D6D6D0` rules. Nothing else
  except the projects' own screenshots.
- One font family: Instrument Sans (self-hosted, variable, OFL).
- Editorial, Swiss-influenced: hairline rules, a strict grid, generous
  whitespace, large confident type. Square corners.
- Not allowed: gradients, glassmorphism, glows, heavy shadows, rounded "card"
  stacks, skill percentage bars, stock photography, decorative animation,
  fake testimonials or statistics.
- Motion is limited to short colour/underline transitions and is removed under
  `prefers-reduced-motion`.

## Factual accuracy rules

- Never invent qualifications, achievements, employers, dates, metrics,
  users, revenue or reflections.
- Every project claim must be traceable to the original repository (README,
  PRD, schema, issues, or the live app). Sources are recorded in `BUILD-LOG.md`.
- The three projects are fictional businesses built as CBIS 4210 coursework.
  Say so on every case study.
- Jackson's career interest is aviation. Do not present him as seeking a
  technology career.
- Text Jackson has not approved carries the `pending` marker
  (`<span class="pending-tag">`) and is listed in `CONTENT-CHECKLIST.md`.

## Privacy and security rules

- Never publish phone numbers, home addresses, date of birth, student records,
  credentials, environment variables, connection strings or private
  repository source code.
- The original project repositories are private and read-only. Never modify
  them or their visibility. Do not link to them unless Jackson makes them
  public and approves the link.
- Review the resume PDF for phone number and address before it is committed.

## Accessibility rules (WCAG 2.2 AA)

- One `h1` per page; headings never skip a level.
- Every image has meaningful `alt` text, explicit `width`/`height`, and
  `loading="lazy"` unless it is above the fold.
- Visible focus on every interactive element; skip link on every page.
- Touch targets at least 44×44 px. Body text at least 16 px (1rem).
- Colour is never the only signal (active nav uses an underline and
  `aria-current="page"`).

## Testing

- Preview: `python3 -m http.server 8000` from the repo root, open
  <http://localhost:8000/>.
- Before calling work done: check all eight pages at 320, 375, 390, 768, 1024,
  1440 and 1920 px for horizontal overflow, broken images, console errors and
  broken links. Record real results in `QA-CHECKLIST.md`. Never record a test
  as passed unless it was run.

## Git

- Do not push, publish or deploy without Jackson's explicit approval.
- The site is live on GitHub Pages (`main`, root). Every push to `main` goes
  public within about 20 seconds; test locally first.
- Commit with the GitHub noreply address
  (`git -c user.email=320661600+Jdub133@users.noreply.github.com commit …`)
  so the student email is not published.
