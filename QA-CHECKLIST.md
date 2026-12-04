# QA Checklist

Measurable acceptance criteria and the **actual** results of the tests run on
**2026-12-04** (session 8: final release. Re-run in full on the local server **and on the published URL** https://jdub133.github.io/eportfolio/; earlier results superseded) against the local preview (`python3 -m http.server`,
`http://127.0.0.1:8000/`). Tooling: Playwright 1.65 (Chromium 1255,
headless) and Lighthouse, run from outside the repository.

Re-run everything after personal assets are added and again on the public
GitHub Pages URL; see `LAUNCH-CHECKLIST.md`.

## 1. Automated page checks: 8 pages × 7 widths = 56 combinations

Pages: `index`, `about`, `projects`, `resume`, `contact`,
`projects/nightshift`, `projects/aurelia`, `projects/aerion`.
Widths: 320, 375, 390, 768, 1024, 1440, 1920 px. Each page was scrolled
top-to-bottom so lazy images load before checking.

| # | Criterion | Method | Result |
|---|---|---|---|
| 1.1 | No horizontal overflow | `scrollWidth − innerWidth > 0` | **Pass**, 56/56 |
| 1.2 | No broken images | every `<img>` complete with `naturalWidth > 0` | **Pass**, 56/56 |
| 1.3 | No stretched images | rendered vs natural aspect ratio (> 2% off, unless `object-fit`) | **Pass**, 56/56 |
| 1.4 | Every image has `alt` | DOM check | **Pass**, 56/56 |
| 1.5 | Exactly one `h1` | DOM check | **Pass**, 56/56 |
| 1.6 | No skipped heading levels | h1→h4 sequence | **Pass**, 56/56 |
| 1.7 | Body text ≥ 16 px | computed size of visible `p, li, dd, td` with > 40 characters, excluding captions, credits and eyebrow labels | **Pass**, 56/56 |
| 1.8 | Touch targets ≥ 24 × 24 px (WCAG 2.5.8) | standalone links and buttons | **Pass**, 56/56. Primary buttons are 52 px tall; nav links and filter buttons 44 px |
| 1.9 | External links open safely | `target="_blank"` + `rel` contains `noopener` | **Pass**, 56/56 |
| 1.10 | Exactly one active nav item (`aria-current="page"`) | DOM check | **Pass**, 56/56 |
| 1.11 | No console errors or uncaught exceptions | Playwright `console` / `pageerror` | **Pass**, 56/56 |
| 1.12 | No HTTP ≥ 400 responses for assets | Playwright `response` | **Pass**, 56/56 |

Design note on 1.7: eyebrow labels (uppercase section labels) are 14 px by
design. They are short labels, not body text. Captions are 15 px.

## 2. Links

| # | Criterion | Result |
|---|---|---|
| 2.1 | Every internal link resolves (HTTP 200) | **Pass**: all internal pages, assets and anchors found on the 8 pages |
| 2.2 | External links resolve | **Pass**: `github.com/Jdub133` 200; live demos `iscs2.gcsu.edu:7132` 200, `:7138` 200, `:7134` 200 (valid TLS); Creative Commons BY 4.0, BY-SA 2.0 and BY-SA 4.0 licence pages 200 |
| 2.5 | Every external link opens securely in a new tab | **Pass**: all 32 external links on the 8 pages have `target="_blank"`, `rel="noopener noreferrer"` and announce "(opens in a new tab)" to screen readers. A real click on AERION's demo button opened a new tab with `window.opener === null` while the portfolio tab stayed put |
| 2.7 | Personal details consistent (JavaScript on **and** off) | **Pass**: the one `mailto:` link is exactly `jdub133@outlook.com`; all 10 LinkedIn links are exactly `…/in/jackson-wood-7aa57a309/`; all 11 graduation mentions read May 2027; B.B.A. shown on Home and About; no email/LinkedIn "pending" text remains |
| 2.8 | LinkedIn URL reachable | **Not machine-verifiable**: linkedin.com answers automated requests with HTTP 999. The URL format matches what Jackson supplied; Jackson to click it once |
| 2.9 | Headshot on Home and About | **Pass** at 320, 390, 768, 1280, 1440 and 1920 px: loads, visible without scrolling, correct `srcset` file chosen, descriptive alt text, `object-fit: cover` (never stretched). Ratio 0.80 on About and on all mobile/tablet layouts; 0.73–0.76 on desktop Home, where the frame matches the text height (sides trimmed slightly, face stays centred). Lighthouse LCP: Home 1.2 s mobile / 0.4 s desktop, About 1.5 s / 0.4 s |
| 2.6 | View Live Demo buttons | **Pass** at 1440 and 390 px: one per case study (52 px tall, primary style) and one per project card (44 px), each visible with the correct URL |
| 2.3 | Resume links work | **Pass** (19/19, full Chromium 159): the PDF is served as `application/pdf` (64,049 bytes). Each download button (Home, Resume ×2, Contact) at 1440 and 390 px saved `Jackson-Wood-Resume.pdf`, SHA-256-identical to the supplied file. "Open in new tab" and "Open resume" open the PDF. The Resume page embeds it at 1440 px (rendered in Chrome's PDF viewer); at 390 px the embed is hidden and Open/Download are shown. No console errors. Note: Playwright's default headless shell has no PDF viewer, so viewing tests must use full Chromium |
| 2.4 | Relative paths only (GitHub Pages subdirectory) | **Pass**: no root-relative (`/…`) URLs in HTML, CSS or JS |

## 3. Interaction and keyboard

| # | Criterion | Result |
|---|---|---|
| 3.1 | Menu button visible at 390 px; nav hidden until opened | **Pass** |
| 3.2 | Opening sets `aria-expanded="true"` and moves focus to the first link | **Pass** |
| 3.3 | Escape closes the menu and returns focus to the button | **Pass** |
| 3.4 | Menu link navigates (Projects) | **Pass** |
| 3.5 | Filter by keyboard (Enter): MySQL → NIGHTSHIFT, AURELIA; Foreign keys → NIGHTSHIFT; Search & filter → AURELIA; Static HTML & CSS → AERION; All → all three | **Pass**. `aria-pressed` updates, and a polite live region announces e.g. "Showing 2 of 3 projects · MySQL" |
| 3.6 | First Tab reaches "Skip to content"; activating it focuses `<main>` | **Pass** |
| 3.7 | Visible focus outline on each of the first 12 Tab stops | **Pass** |
| 3.8 | `prefers-reduced-motion: reduce` disables transitions | **Pass** (computed 0.00001 s) |
| 3.9 | With JavaScript disabled, nav links are visible and the inert filter is hidden | **Pass** |

## 4. Pending-state and filled-state behaviour

Tested on a **temporary copy** of the site in a scratch folder (deleted
afterwards) with a dummy PDF and example contact values. No dummy data was
added to this repository.

| # | Criterion | Result |
|---|---|---|
| 4.1 | With `resumeReady: true` and the PDF present, Home, Resume and Contact buttons get the PDF `href` (+ `download`) | **Pass** |
| 4.2 | Resume page embeds the PDF on desktop (1440 px) | **Pass**: iframe visible |
| 4.3 | Resume page shows Open/Download instead of the embed on phones (390 px) | **Pass**: iframe hidden, two buttons shown |
| 4.4 | Email becomes a `mailto:` link; LinkedIn opens in a new tab with `noopener noreferrer` and screen-reader text "(opens in a new tab)" | **Pass** |
| 4.5 | Graduation term replaces "Expected 2027" everywhere | **Pass** ("Graduating May 2027") |

## 5. Content requirements

| # | Criterion | Result |
|---|---|---|
| 5.1 | Exactly five primary nav items in order: Home, About, Projects, Resume, Contact | **Pass** (all 8 pages) |
| 5.2 | NIGHTSHIFT case study prose 300–500 words | **Pass**: 434 words (lead + Problem, Approach, Result, Reflection; excludes captions, tables and metadata) |
| 5.3 | NIGHTSHIFT has ≥ 3 real visuals | **Pass**: 5 screenshots of the live app |
| 5.3a | Every project has ≥ 3 authentic, captioned visuals | **Pass**: NIGHTSHIFT 5, AURELIA 4 (live app), AERION 6 (rendered from its original source with its own `Procfile` server command, because the class-server app was stopped) |
| 5.3b | AERION case study prose | 433 words |
| 5.4 | About biography 200–300 words, first person | **Pass**: 250 words |
| 5.5 | Every project card has a real screenshot, name, one-line result, tags and a link | **Pass** |
| 5.6 | Pending content is visibly marked | **Pass**: headline, biography and three reflections carry a "pending" tag |
| 5.7 | No ATLAS Expeditions references or assets remain in the site | **Pass**: `grep -ri atlas` over HTML/CSS/JS returns nothing; `projects/atlas.html` and `assets/img/projects/atlas/` deleted |

## 6. Lighthouse (actual scores, local server)

Targets: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO ≥ 95.

| Page | Form factor | Perf | A11y | Best pr. | SEO |
|---|---|---|---|---|---|
| index.html | mobile | 100 | 100 | 100 | 100 |
| index.html | desktop | 100 | 100 | 100 | 100 |
| about.html | mobile | 100 | 100 | 100 | 100 |
| about.html | desktop | 100 | 100 | 100 | 100 |
| projects.html | mobile | 100 | 100 | 100 | 100 |
| projects.html | desktop | 100 | 100 | 100 | 100 |
| resume.html | mobile | 100 | 100 | 100 | 100 |
| resume.html | desktop | 95 | 100 | 100 | 100 |
| contact.html | mobile | 100 | 100 | 100 | 100 |
| contact.html | desktop | 100 | 100 | 100 | 100 |
| projects/nightshift.html | mobile | 100 | 100 | 100 | 100 |
| projects/nightshift.html | desktop | 100 | 100 | 100 | 100 |
| projects/aurelia.html | mobile | 100 | 100 | 100 | 100 |
| projects/aurelia.html | desktop | 100 | 100 | 100 | 100 |
| projects/aerion.html | mobile | 100 | 100 | 100 | 100 |
| projects/aerion.html | desktop | 100 | 100 | 100 | 100 |

All targets met on the local server (session 7 run). Every page scores 100 except Resume (desktop) Performance at **95**. Lighthouse reports CLS 0.141 there, but its own debug data shows **main-frame CLS 0.000**: the shift happens inside Chrome's built-in PDF viewer in the embed (toolbar and thumbnails laying out), which the site cannot control. Main-frame CLS is 0.000 on all 16 runs. Scores on GitHub Pages will differ
(network, caching, the real headshot and PDF) and must be re-measured.

## 7. Visual review (second pass)

Done by inspecting screenshots at 1440 and 390 px (and case studies in full).
Issues found and **fixed**:

- Home: the name was too small for the space; it now scales to about 210 px at 1440.
- Home (mobile): the portrait placeholder pushed the name below the fold. It is now smaller, so name, headline and school are visible on load at 390 × 844.
- Footer: the space before "(link pending)" collapsed inside flex links. Fixed with `gap`.
- Draft tags overflowed at 320–390 px (`nowrap`). They now wrap.
- Resume (mobile): a redundant disabled "Open in new tab" button was hidden while the PDF is pending.
- Contact: pending rows showed a ↗ arrow, implying a link. Arrows are now hidden until the detail exists.
- About (mobile): the placeholder portrait was oversized and is now capped.
- Case study tables (mobile): row headers kept the 22% desktop width when stacked. Fixed.

Session 2 (AERION) review: the AERION case study and the updated Projects page were
inspected at 1440 px. Fixes made: screenshot crops were re-taken because
AERION's smooth scrolling had produced mid-scroll frames, a photo credit was
corrected (G650ER cabin, not Global 7500), and the Demo 2 description was
corrected to five pages (it also had a Technology page).

Screenshots of each primary page (desktop 1440 px, mobile 390 px) are in
`docs/qa-screenshots/`.

## 8. Visual refinement measurements (session 4)

Measured with Playwright before and after the refinement (`getBoundingClientRect`).

| Measure | Before | After | Target |
|---|---|---|---|
| Home name size at 1440 × 900 | 205 px | 179 px (−13%) | −10 to −15% |
| Home: bottom of last action button, 1280 × 720 | 843 px (below fold) | 654 px | above fold |
| Home: bottom of last action button, 1366 × 768 | 871 px (below fold) | 676 px | above fold |
| Home: bottom of last action button, 1440 × 900 | 893 px (barely visible) | 725 px | above fold |
| Home: portrait top / name top (1440) | 366 / 228 px | 170 / 170 px | aligned |
| Home: portrait bottom / last button bottom (1440) | 893 / 893 px | 725 / 725 px | aligned |
| Footer height, desktop | 363 px | 220 px (−39%) | −35 to −40% |
| Footer height, 390 px mobile | 585 px | 299 px (−49%) | smaller |
| About page height (1440) | 3,343 px | 2,216 px (−34%) | less empty space |
| Projects page height (1440) | 2,442 px | 2,272 px | layout preserved |

Preserved and re-verified: all 5 pending tags, every pending email, LinkedIn, portrait and resume indicator, the 250-word biography, case-study word counts (NIGHTSHIFT 434), all screenshots, tags, filters, case-study links and live demo buttons.

On a 390 × 844 phone, the home portrait, name, headline and first button are above the fold. The Contact button sits just below it (bottom at 873 px).

## 9. Published-site verification (session 8, https://jdub133.github.io/eportfolio/)

| Check | Result |
|---|---|
| Full automated suite against the public URL | **54/54 pass** (same checks as §1–3, plus live demos, external-link security and personal-detail consistency) |
| Resume suite against the public URL (full Chromium) | **19/19 pass**: served as `application/pdf` (64,946 bytes); all 7 visible download actions saved byte-identical files; embed renders on desktop; Open/Download fallback on phones |
| Unauthenticated access | All 8 pages and the CSS, JS, font, portrait, screenshot and favicon return HTTP 200 with no cookies; `http://` returns 301 → `https://` |
| Visible placeholder or draft text | None found on any of the 8 published pages (text scan for pending, draft, coming soon, TODO, placeholder) |
| Live demos | `:7132`, `:7138` and `:7134` all HTTP 200 |
| LinkedIn | Not machine-verifiable (HTTP 999 to bots); Jackson to click once |

Lighthouse on the **published** URL:

| Page | Mobile (P / A / BP / SEO) | Desktop (P / A / BP / SEO) |
|---|---|---|
| index.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| about.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| projects.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| resume.html | 100 / 100 / 100 / 100 | **95** / 100 / 100 / 100 |
| contact.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| projects/nightshift.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| projects/aurelia.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| projects/aerion.html | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

Resume desktop: CLS 0.141 measured inside Chrome's PDF viewer subframe; main-frame CLS 0.000.

## 10. Not tested

- Safari, Firefox and real phones (Chromium only, emulated viewports).
- Screen readers (NVDA, VoiceOver). Semantics were checked structurally only.
- Colour contrast by a dedicated tool beyond Lighthouse's audit. The palette
  pairs used for text (ink, muted and accent on `#F8F7F4` / `#FFFFFF`) are all
  above 4.5:1 by calculation.
