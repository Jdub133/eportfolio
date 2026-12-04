# Build Log

A factual record of how this ePortfolio was built with **Claude Code**. This
replaces the course's Base44 build log, because the site was built with
Claude Code instead of Base44. Only activity that actually happened is
recorded. No usage or credit figures were tracked, so none are reported.

---

## Session 1 — 2026-12-04

### Prompt

Jackson gave Claude Code one detailed brief, "PROJECT: Jackson Wood —
Professional ePortfolio". In summary, it asked for:

- a static five-page portfolio (Home, About, Projects, Resume, Contact) plus
  three case studies, in HTML, CSS and vanilla JS for GitHub Pages;
- a premium editorial design with a fixed six-colour palette and one sans-serif
  family;
- three projects in a set order (NIGHTSHIFT from `wood-4210-dup-05`, AURELIA
  from `Wood-4210-DUP-04`, and whatever `Wood-4210-DUP-03` really contains),
  every claim verified against the original repositories;
- no invented facts, styled pending states for missing assets, and full
  documentation and QA;
- no pushing, publishing or deploying without approval.

### Step 1: inspect the portfolio repository

- `eportfolio` was an empty, public repository with no commits, on branch `main`, remote `github.com/Jdub133/eportfolio`.
- Available tools: `gh` (authenticated as `Jdub133`), Node 22, Python 3. No Playwright package and no image tooling were installed.

### Step 2: write the rules first

- Wrote `PRD.md` (assignment requirements, acceptance criteria, definition of done) and `CLAUDE.md` (permanent design, privacy, accuracy, accessibility and testing rules) before any page code.

### Step 3: inspect the original repositories (read-only)

- All three are **private**. Cloned with `gh repo clone` into a scratch folder **outside** this repository. Nothing in them was modified, and their visibility was not changed.
- Read each repository's README, PRD, schema, seed data, blueprints, templates, credits files, branch list, commit history and (for NIGHTSHIFT) GitHub issue comments.

Findings:

| Repository | Verified project | Notes |
|---|---|---|
| `wood-4210-dup-05` | **NIGHTSHIFT — Underground Racing League** | 27 commits, 9 issues, 12 feature/task branches merged. 3 tables with `ON DELETE CASCADE`, 10 CHECK constraints, CSRF. Live tests are recorded in the issues: 69/69 bad-data attempts refused by MySQL, 56 CSRF checks, 22 data pages. Seed: 6 teams, 12 cars, 16 entries. Live at `iscs2.gcsu.edu:7132`. |
| `Wood-4210-DUP-04` | **AURELIA — Luxury Hotel Management** | `main` is the **unmodified starter kit**. AURELIA exists only on the unmerged branch `feature-aurelia-rooms` (1 commit, no PR). 1 table (`rooms`), 5 CHECK constraints plus UNIQUE, 17 seed rooms, search and filters, validation in browser, Flask and MySQL. Live at `iscs2.gcsu.edu:7138`. |
| `Wood-4210-DUP-03` | **ATLAS Expeditions** (fictional adventure travel company) | **Not an aviation site.** Five Flask pages, no database, 14 Wikimedia Commons photographs. Live at `iscs2.gcsu.edu:7136`. |

- Because DUP-03 is not aviation, Claude Code checked the other repository READMEs to explain the mismatch. `Wood-4210-DUP-02` is **"AERION | Private Aviation"**. Following the brief ("if it is not an aviation website, use the actual verified project"), the portfolio uses ATLAS Expeditions. Swapping in AERION is flagged for Jackson in `CONTENT-CHECKLIST.md`.
- None of the repositories contained screenshots.

### Step 4: recover visuals

- **Problem:** Playwright's Chromium would not start (missing `libnspr4`, `libnss3`, `libnssutil3`, `libasound`), and `sudo` was not available.
- **Fix:** installed those libraries from conda-forge into a scratch environment and pointed `LD_LIBRARY_PATH` at it.
- Captured 34 screenshots (17 pages × desktop 1440 px and mobile 390 px, at 2× density) from the three live applications using **GET requests only**. No forms were submitted and no data was changed.
- Selected 13 and converted them to WebP (960 and 1600 px wide, 560 px for mobile) with `sharp`: 1.4 MB in total, largest file 168 KB.
- Recorded the credits for third-party photographs visible in the screenshots on each case study.

### Step 5: design system

- Self-hosted **Instrument Sans** (variable weight 400–700, width 75–100%, OFL), 56 KB. Display type uses the condensed width (78–85%) for a Swiss/editorial feel. Body text is at 100% width.
- Tokens in `styles.css :root`: the six brief colours, a fluid type scale using `clamp()`, a spacing scale, a 12-column grid and a 1440 px maximum width.
- Components: hairline-ruled fact rows, square buttons, screenshot frames with figure captions, a comparison table, number rows, and a pending tag.
- Favicon: a JW monogram drawn as SVG paths (not text), so it renders the same everywhere. A 180 px PNG version is used for Apple devices.

### Step 6: pages and content

- Built the 8 pages from one generator script kept **outside** the repository, so header and footer are identical everywhere. The repository contains only plain HTML.
- `SITE` object in `site.js` holds email, LinkedIn, GitHub, graduation term and resume path. `null` values render as styled "pending" text, not broken links.
- Projects filter: options were chosen so each one changes the results (MySQL, Foreign keys, Search & filter, No database). It uses `aria-pressed` buttons and a polite live region.
- Wrote the case studies only from verified sources. Each says it is a CBIS 4210 course project for a fictional business. Repositories are described as private and not linked.
- Drafted the headline, biography (244 words) and three reflections, all visibly marked "pending review".
- Word counts were checked with a script: NIGHTSHIFT prose is 434 words. The first biography draft was 209 words, close to the 200 minimum, so two verified sentences were added.

### Step 7: testing, problems and fixes

| Problem found | Fix |
|---|---|
| The resume-existence check (HEAD request) logged a 404 console error while the PDF is missing | The check now runs only when `SITE.resumeReady` is `true`, and still confirms the file exists before enabling links |
| The home name was undersized, leaving empty space at 1440 px | Increased the display size (`--step-5`) |
| On mobile, the portrait placeholder pushed the name below the fold | Capped the mobile portrait width |
| A hidden filter group was still displayed (`display:flex` overrode `hidden`) | Added a global `[hidden] { display: none !important }` |
| Footer "LinkedIn (link pending)" lost its space inside a flex link | Added `gap` |
| Pending tags overflowed at 320–390 px | Allowed them to wrap |
| Lighthouse SEO was 90 on Resume: hidden fallback links had no `href` and no role | Marked them `role="link" aria-disabled="true"`. SEO is now 100 |
| Pending contact rows showed ↗ arrows | Arrows are hidden until a value exists |
| Comparison-table row headers kept their 22% width on mobile | Reset the width in the stacked layout |
| QA script false alarm: filter test joined title and subtitle text | Fixed the test, not the site |

Final results (details in `QA-CHECKLIST.md`): 38/38 automated checks pass
across 8 pages × 7 widths; Lighthouse scores 100/100/100/100 on every page
except Projects (mobile) Performance at 98. Not tested: Safari, Firefox, real
devices and screen readers.

### Not done in this session

- No commits, pushes or deployment (awaiting approval).
- No personal assets: headshot, resume, email, LinkedIn and graduation term are all pending.

---

## Session 2 — 2026-12-04: replace ATLAS Expeditions with AERION

### Prompt

Jackson asked to replace ATLAS Expeditions with **AERION | Private Aviation**
from `Wood-4210-DUP-02`, "because I intend to pursue a career in aviation".
The brief: verify AERION from its repository (read-only), capture real
screenshots, write an evidence-based case study, replace ATLAS everywhere,
give each project at least three captioned visuals, remove unused ATLAS
assets, keep the design system, re-run all tests and Lighthouse, and update
this log and the content checklist. He also said: do not modify AURELIA's
repository, merge branches or change visibility; keep all project
repositories private; do not commit, push or deploy.

### Verification (read-only clone in a scratch folder)

- `Wood-4210-DUP-02`: private, one branch (`main`), 4 commits, all by `Jdub133`. Its history shows Demo 2, a military aviation site (Home, Bombers, Fighter Jets, Helicopters, Technology), transformed into AERION (commit `f068110`, 2026-11-11), then revised after grading feedback (commit `46b172e`): a VIP Experience page, a self-hosted video, table captions, `vip.css`, and inline styles removed.
- **Technologies (verified in source):** HTML5 and CSS3 only. `grep` finds 0 `<script>` tags and 0 inline `style` attributes. Google Fonts (Cormorant Garamond, Manrope; Italiana on the VIP page), HTML5 `<video>` with MP4 and WebM, and a Python static file server via `Procfile` on Dokku.
- **Functionality (verified):** 6 content pages plus `thank-you.html`; 4 aircraft; 2 tables with `<caption>` and scoped headers; an FAQ of 5 `<details>` elements; a quote form using GET to the confirmation page; 3 Jet Card tiers; a New York to Monaco itinerary. Prices, phone and email are invented (reserved 555-01xx range and `.example` domain), and the footer states the company is fictional.
- **Deployment:** the README names Dokku app `jackson-wood-dup-2` on port 7134. On 2026-12-04, `https://iscs2.gcsu.edu:7134/` **refused connections** (app stopped), while the other apps on 7132, 7136 and 7138 returned 200. Claude Code did not start or stop anything on the class server.

### Screenshots

- Because the live app was down, the **unmodified** repository was served locally with the same command its `Procfile` uses (`python -m http.server --directory public`) and captured with Playwright. The case study and its credits say so.
- **Problems:** (1) The first section crops were centred on very tall sections. (2) The second set were mid-scroll frames, because AERION uses CSS smooth scrolling. **Fix:** force `scroll-behavior: auto` and `scrollIntoView({behavior: 'instant'})`.
- The headless Chromium could not play the MP4 (no H.264 codec in this build). It fell back to the WebM source and poster; this does not affect the site.
- Found a real AERION flaw while capturing: on phones, the comparison-table caption is squeezed into a narrow column. It is mentioned in the draft reflection, and the shot was not used as a showcase image.
- Kept 6 visuals: home hero, fleet preview, comparison table, Jet Card tiers, VIP film section, mobile home. 11 WebP files, 424 KB.

### Changes to the portfolio

- New `projects/aerion.html` (433 words of prose, 6 figures, Demo 2 → AERION comparison, numbers row, credits). No live link: the overview says the deployment was stopped when checked.
- Projects page: AERION card replaces ATLAS. The filter option "No database" became "Static HTML & CSS". The heading changed from "Three applications" to "Three projects" (AERION is a website, not a Flask application), and the intro now says AERION's screenshots come from its source. Meta description updated.
- About biography rewritten where it said all three projects were planned with a PRD and built in Flask, which is not true of AERION. Now 250 words.
- Removed `projects/atlas.html` and `assets/img/projects/atlas/` (7 files). No ATLAS references remain in HTML, CSS or JS.
- Corrections caught during review: the cabin photo in the comparison screenshot is the **G650ER** seat (not the Global 7500), and Demo 2 had **five** pages, not four.
- Updated `README.md`, `PRD.md`, `QA-CHECKLIST.md`, `LAUNCH-CHECKLIST.md`, `CONTENT-CHECKLIST.md`, and `docs/qa-screenshots/`.

### Testing (re-run in full)

- Automated suite: **39/39 pass**: 8 pages × 7 widths, 14 links, mobile nav, keyboard filter (including "Static HTML & CSS" → AERION), skip link, focus, reduced motion, no-JS.
- Lighthouse: 100/100/100/100 on every page and form factor, except Projects (mobile) Performance at 97.

### Not done

- No commits, pushes or deployment. Original repositories untouched and still private; no branches merged.

---

## Session 3 — 2026-12-04: live demo links

### Prompt

Jackson reported that he had restarted AERION and confirmed it works at
`https://iscs2.gcsu.edu:7134/`. He asked to add its live link, verify the
NIGHTSHIFT and AURELIA links, add clearly visible View Live Demo buttons for
all three projects, verify that every external link opens securely in a new
tab, update the checklists and this log, and run a final check. Original
repositories stay private and untouched. No commit, push or deploy.

### Verification

- All three live sites returned **HTTP 200 with a valid TLS certificate** and the expected page titles: 7132 (NIGHTSHIFT), 7138 (AURELIA), 7134 (AERION; `fleet.html` and `vip.html` also checked).
- The live AERION `index`, `fleet`, `experience`, `membership`, `vip` and `contact` pages, `styles.css` and `vip.css` are **byte-identical** (SHA-256) to the repository source used for the screenshots. Captions were updated to say so.

### Changes

- Case studies: a primary **View Live Demo ↗** button under the lead paragraph on all three.
- Projects page: each card now has a **Read case study →** (primary) and **View Live Demo ↗** (outline) button pair, replacing the plain text link. Added a `.btn--sm` variant (44 px tall) to the existing design system; no new colours or fonts.
- AERION overview: "Deployment … no live link" became a **Live application** link, and the Result text now says the site is live.
- **Bug found by the new test:** `site.js` skipped the screen-reader note "(opens in a new tab)" on any link that already contained visually hidden text. The new buttons do (the project name), so they were not announcing the new tab. Fixed by checking for a dedicated `.new-tab-note` class.
- Updated `CONTENT-CHECKLIST.md`, `LAUNCH-CHECKLIST.md` and `QA-CHECKLIST.md`, and refreshed `docs/qa-screenshots/`.

### Testing

- QA suite extended with live-demo checks (visible, correct URL, ≥ 44 px, `target`/`rel`, new-tab announcement at 1440 and 390 px), a real click test (new tab, `opener` null), and an audit of every external link on all 8 pages.
- First run: 41 passed, 9 failed, all caused by the new-tab announcement bug above. After the fix: **50/50 pass**.
- Lighthouse: **100/100/100/100 on all 8 pages, mobile and desktop.**
- Original repositories re-checked: still private, no local changes, AURELIA branches at their original commits, no PRs.

---

## Session 4 — 2026-12-04: final visual refinement

### Prompt

Jackson asked for a creative-director refinement (not a redesign): a smaller
home name with the portrait aligned and all actions above the fold; a more
balanced, compact About page; the Projects heading changed to "Selected
work." / "From concept to implementation." with verified project highlights;
a footer 35–40% shorter; and a global spacing and consistency pass. Then
re-run all tests and Lighthouse, verify the live demos, and update this log
and the QA checklist. Pending indicators stay. No commit, push or deploy.

### Evidence check for the highlights

- **NIGHTSHIFT:** the requested wording was "69 of 69 invalid data submissions rejected". Issue #7 records "69 of 69 bad-data attempts were refused directly by MySQL in transactions that were rolled back". Those were direct database attempts, not form submissions, so the highlight reads "**69/69** invalid-data attempts refused by MySQL in documented live testing".
- **AURELIA:** 17 rooms in `seed_data.sql`, and the live dashboard shows "Total rooms 17". Highlight: "**17** sample rooms managed through the live room inventory".
- **AERION:** six content pages in the README and source. Highlight: "**6** core website pages built with HTML and CSS".

### Changes (same tokens, palette, font and architecture)

- **Home:** name scale reduced about 13% (`--step-5`), capped at `20vh` for short screens. The eyebrow moved to its own row so the portrait stretches exactly from the top of the name to the bottom of the buttons. Hero padding and internal gaps tightened, and the headline measure widened to 40ch. Tried a wider portrait column; reverted because it made the portrait almost square. Removed the fixed "4 : 5" label from the placeholder, since the frame now follows the text height.
- **About:**
  - LinkedIn/GitHub buttons moved under the photograph to balance the columns.
  - Biography set at 18 px / 1.7 line height, 62ch measure, with the first paragraph as a lead.
  - Each ledger now has a short label (e.g. "Summer positions, 2023–2025").
  - Experience and interests use three columns; technical knowledge uses four on desktop and two on phones.
  - Vertical padding reduced throughout.
- **Projects:** new heading and subtitle; the eyebrow is now "Projects" (no duplicate wording); the coursework context stays in the description. Each card gets one highlight between hairlines: small label, accent figure, short text. Buttons are equal-width on phones. Screenshots, tags, filters, links and demo buttons are unchanged.
- **Footer:** rebuilt as two rows. Row one has the name, degree, university and graduation term, with inline navigation. Row two has © and the LinkedIn/GitHub links. The duplicated "Pages" column and the "Designed and built…" line were removed.
- **Global:** `--section` rhythm, page-head, case-study head and Projects grid spacing tightened; a `.btn--sm` size is used consistently for card and profile buttons.

### Testing

- Automated suite: **50/50 pass** (8 pages × 7 widths, 15 links including the three live demos at HTTP 200, keyboard, mobile menu, filter, live-demo buttons, external-link security, reduced motion, no-JS).
- Lighthouse: 100 in all categories on every page and form factor, except Projects (mobile) Performance at 98.
- Before and after measurements are recorded in `QA-CHECKLIST.md` §8. Updated screenshots are in `docs/qa-screenshots/`.

---

## Session 5 — 2026-12-04: confirmed personal details

### Prompt

Jackson supplied confirmed details: email `jdub133@outlook.com`, expected
graduation May 2027, B.B.A. in Management Information Systems at Georgia
College & State University, LinkedIn `…/in/jackson-wood-7aa57a309/`, GitHub
`Jdub133`, career interest aviation. He clarified that the portfolio is for
his **ISCS Professional Development** class, not CBIS 4210. He authorized
using his LinkedIn profile photo, if publicly retrievable without hotlinking
or bypassing restrictions, and asked for his public LinkedIn headline to be
reported for approval. The resume stays pending. No commit, push or deploy.

### LinkedIn (photo and headline)

- One logged-out request to the profile URL with a generic browser user agent returned **HTTP 999** with LinkedIn's sign-in wall. Neither the photo nor the headline is publicly accessible.
- Per the instructions, nothing further was tried (no other user agents, caches, search-engine copies or logins). The placeholders remain, and Jackson will supply the photo. Three headline options are in `CONTENT-CHECKLIST.md` for his choice.

### Changes

- `site.js` `SITE`: email, LinkedIn and graduation ("May 2027") filled in. The graduation display is now "Expected May 2027", and the unused `graduationFallback` field was removed.
- The same values are also written directly into the HTML (footer, Home facts, About education and links, Contact rows), so they work without JavaScript. All email/LinkedIn "pending" markup was removed.
- Degree shown as "B.B.A. in Management Information Systems" (Home "Degree" fact, About education, every footer). The About Education label is now "Bachelor of Business Administration".
- Biography first sentence updated to the B.B.A. and May 2027. It stays marked as a draft because it is not yet approved (253 words).
- Meta descriptions for Home and About now mention the B.B.A. and May 2027.
- Course context: the site never labelled the portfolio as CBIS 4210. Its CBIS 4210 references describe the projects' origin, which matches their repositories, so they were kept. PRD and README now name ISCS Professional Development.
- Still pending, unchanged: headline, biography and reflection draft tags, portrait placeholders, and the resume "coming soon" state.

### Testing

- QA suite extended with a personal-details check run with JavaScript on and off: exact `mailto:` and LinkedIn hrefs, every graduation mention reads May 2027, the B.B.A. is present, and no pending email/LinkedIn text remains. The link checker now labels LinkedIn's 999 as "not verifiable by bot" instead of pass/fail.
- Result: **53/53 pass**. 32 external links all open in a new tab with `noopener noreferrer`; the three live demos return HTTP 200.
- Lighthouse: **100 in all four categories on all 8 pages, mobile and desktop.**

---

## Session 6 — 2026-12-04: headshot

### Prompt

Jackson asked to use his headshot (said to be at
`assets/img/portrait/headshot.jpg`) on Home and About, cropped to 4:5 with
the face centred and some scenic background kept, optimized to WebP, with
no alteration of his features or background. Placeholders and pending
photo labels to be removed. No commit, push or deploy.

### Problem

- `assets/img/portrait/headshot.jpg` did not exist (that folder held only its README), and no headshot file was found under Downloads, Desktop or Pictures.
- The same photo was attached to the message. Claude Code used that copy (2037 × 1206 PNG, no EXIF/GPS metadata) and reported the substitution to Jackson. The source copy is kept outside the repository.

### Changes

- Crop: full usable height (1195 px, excluding an 8 px black strip at the bottom and thin dark edges on the sides), 956 px wide = exactly 4:5, centred on the face (x = 965). No other edits.
- Exported `jackson-wood-portrait-956/640/400.webp` (quality 86): 86, 46 and 24 KB.
- Home and About now show the photo with `srcset`/`sizes`, explicit dimensions, `fetchpriority="high"` and alt text. `object-position: 50% 35%` keeps the face in frame when the Home frame follows the text height.
- Removed the placeholder markup and its 28 lines of CSS (`.portrait--pending`, monogram and note styles).
- Updated `assets/img/portrait/README.md`, `README.md`, `CONTENT-CHECKLIST.md`, `LAUNCH-CHECKLIST.md`, `QA-CHECKLIST.md`, and `docs/qa-screenshots/`.

### Testing

- Full QA suite: **53/53 pass**.
- Portrait check at 6 viewport sizes × 2 pages: all loaded, visible without scrolling, not stretched (see `QA-CHECKLIST.md` 2.9).
- Lighthouse: Home and About **100/100/100/100** on mobile and desktop.

---

## Session 7 — 2026-12-04: resume PDF

### Prompt

Jackson supplied his resume and asked to embed it, activate all download
buttons, set `resumeReady: true`, remove resume pending labels, verify display
and download on desktop and mobile, check it matches the site (education,
graduation, contact details, project names, employment), update the
checklists and this log, and run the tests. No commit, push or deploy.

### Review before publishing

- The PDF was at `Downloads/Jackson-Wood-Resume.pdf` (not yet in `assets/resume/`). It was read in full: one page, **no phone number or home address**.
- Link targets: `mailto:jdub133@outlook.com`, the confirmed LinkedIn URL and `github.com/Jdub133`.
- Properties: title "Jackson Wood | Resume", author "Jackson Wood", producer ReportLab. No usernames or paths.
- No scripts or launch actions. One embedded file: a C2PA "Content Credentials" manifest stating it was generated by ChatGPT (no personal data). Published unmodified; reported to Jackson.
- Copied into `assets/resume/` byte-identical (SHA-256 checked).

### Consistency check (resume vs site)

- Match: name, email, LinkedIn, GitHub, GCSU, B.B.A. in MIS, Expected May 2027, the three project names and subtitles, the project facts (3 tables, 17 rooms, 6 pages), and the Unique Interiors and Coosa titles and dates.
- **Conflict:** Sam's Club title is "Part-Time Associate" on the resume and "Cart Associate / Personal Shopper" on the site. Not changed; Jackson to decide.
- Resume-only (not on site): GPA, HOPE Scholarship, Tableau Essential Training (2025), and several extra skills. Not added without approval. The headline differs ("… | Aspiring Pilot"); still pending his choice.

### Changes

- Resume links are now written into the HTML: Home "Download Resume", Resume "Download PDF" and "Open in new tab", the mobile Open/Download fallback, and the Contact row. The Resume page embeds the PDF with `src` set. `resumeReady: true`. All "coming soon" markup removed. The viewer bar reads "PDF · 1 page · 63 KB".

### Problem found and fixed: font-swap layout shift

- Lighthouse (desktop) gave Resume Performance 95 with CLS 0.14. Investigation found two separate things:
  1. **A real shift in the site.** Reproduced with throttled network and CPU: before Instrument Sans loaded, the wider fallback font wrapped the Resume header buttons onto two lines (116 → 52 px when the font arrived); Contact had a milder version. **Fix:** metric-matched fallback faces. `size-adjust`/`ascent-override`/`descent-override` were computed from each font's average character width: Arial 104.56% (using Arial's published metrics) and DejaVu Sans 89.92% (measured from its font file with fontkit), against Instrument Sans read from the woff2. Throttled CLS dropped from 0.0178 → 0.0000 (Resume) and 0.0143 → 0.0003 (Contact). This benefits every page.
  2. **Not the site.** The remaining 0.141 is in a subframe. Lighthouse's debug data shows main-frame CLS 0.000; it comes from Chrome's built-in PDF viewer laying out inside the embed. Accepted: 95 meets the ≥95 target. Recorded in `QA-CHECKLIST.md`.
- A temporary `flex-wrap: nowrap` guard was tried and removed: no longer needed, and it could overflow between 1100 and about 1200 px.

### Testing

- Full QA suite: **54/54 pass**.
- Resume suite in full Chromium: **19/19 pass** (downloads identical, embed renders, new tab opens, mobile fallback). The headless shell cannot view PDFs (4 viewing checks fail there), which is a test-browser limitation, confirmed with screenshots of the PDF rendering in full Chromium.
- Lighthouse: 100 in all categories on every page and form factor, except Resume desktop Performance 95 (explained above). Main-frame CLS 0.000 everywhere.

---

## Session 8 — 2026-12-04: final release and publication

### Prompt

Jackson authorized the final release: finalize all content with verified
information (headline "Management Information Systems Student | Aspiring
Pilot", GPA 3.2, Sam's Club title "Part-Time Associate", HOPE Scholarship,
Tableau Essential Training, resume skills); remove every draft label; use
conservative authorship wording that acknowledges AI assistance; add the
portfolio URL to the resume if it can be done reliably; run all tests;
commit, push and publish on GitHub Pages; verify the live site; and create
`SUBMISSION.md`. The original repositories stay private and untouched; no
Dokku/ISCS2 deployment.

### Content finalized

- Headline set to the exact wording. Biography rewritten (241 words) from the brief, resume and repositories only: GPA, HOPE Scholarship, certification, resume skills, Part-Time Associate duties, AI assistance (Claude Code), aspiring pilot / aviation. Interpretive lines removed.
- About: Education now lists the degree (with GPA), HOPE Scholarship and Tableau Essential Training (2025). Sam's Club is shown as Part-Time Associate with the four duties. Skills are regrouped to include all resume skills (PostgreSQL, database design, JavaScript, requirements gathering, SDLC, technical writing, data analysis). Interest descriptions are factual.
- Roles: "sole developer" replaced with "Individual course project built with AI assistance (Claude Code)", plus verified commit facts: NIGHTSHIFT 13 of 27 commits credit Claude as co-author; AURELIA 1 of 2; AERION 3 of 4.
- Reflections: replaced with documented facts (PRD trade-off and untested areas; README next steps; AERION grading-feedback revision and known mobile caption issue).
- All `pending-tag` usages removed. Live scan: none on any page.

### Privacy and security review (before the first push)

- Pattern scans found no secrets or credentials, no local paths, no phone numbers or addresses, and no private project source code. The PDF and image metadata were already reviewed (sessions 6–7).
- Found: git would have recorded Jackson's **student email** in public commits. Fixed by committing with his GitHub noreply address (`…+Jdub133@users.noreply.github.com`) via per-command `-c` flags; global git config unchanged.
- The `eportfolio` repository was already public and empty; no visibility change was needed. Added `.nojekyll`.

### Publication

- `4b6bc68` Build Jackson Wood professional ePortfolio → pushed to `main`.
- GitHub Pages enabled via `gh api` (branch `main`, path `/`, HTTPS enforced). Built in 21 s. URL: **https://jdub133.github.io/eportfolio/**.

### Resume: portfolio URL added

- Method: a **PDF incremental update**. The original 64,049 bytes are unchanged. Appended: a replacement page object (adds one content stream and one link), a 193-byte content stream drawing "| jdub133.github.io/eportfolio" with the resume's own embedded Lato-Regular subset (all glyphs present; position computed from the font's width table, which reproduces the existing layout exactly, e.g. GitHub = 32.100 pt), a link annotation, and a new xref/trailer chaining to the previous one. The file had already been incrementally updated once (C2PA attachment), so this is the format's standard mechanism.
- Validation: xref offsets checked; strict parse with pdf-lib; metadata unchanged (title, author, producer, creation date); 4 links. Chromium render diff against the original: **1,032 changed pixels, all within the contact-line strip**; nothing else moved.
- Side effect, stated honestly: the C2PA Content Credentials record is kept, but because the document changed after it was signed, a C2PA validator will report it as modified. This is expected for any edit.
- `8c7dc2a` Add portfolio URL to resume contact line → pushed; Pages rebuilt in about 15 s.

### Published-site verification

- Full automated suite **54/54** and resume suite **19/19** against the public URL. All pages and assets return HTTP 200 without authentication, and HTTP redirects to HTTPS. No visible placeholders. All three live demos return 200.
- Lighthouse (published): 100 in every category on all pages and form factors, except Resume desktop Performance 95 (PDF-viewer subframe; main-frame CLS 0.000).
- Original repositories re-checked: private, no local changes, no PRs, AURELIA branch heads unchanged.

### Not done (cannot be done by Claude Code)

- LinkedIn headline/Featured update, GitHub profile URL, real-device check, the pitch video, peer/instructor review, and submission. These are listed in `LAUNCH-CHECKLIST.md` §B and `SUBMISSION.md`.

---

## Template for later sessions

```
## Session N — YYYY-MM-DD
### Prompt
### Decisions
### Changes
### Problems and fixes
### Testing (what was actually run, and results)
```
