# PRD — Jackson Wood Professional ePortfolio

| | |
|---|---|
| **Owner** | Jackson Wood |
| **Context** | ISCS Professional Development course assignment, Georgia College & State University. (The three showcased projects come from separate CBIS 4210 coursework.) |
| **Audience** | Course instructor, recruiters, professional contacts |
| **Hosting** | GitHub Pages (static) |

## 1. Purpose

A public, professionally designed ePortfolio that tells a visitor within ten
seconds who Jackson Wood is — a junior pursuing a B.B.A. in Management
Information Systems at Georgia College & State University, graduating May 2027 — and shows three verified academic
projects. It must satisfy the assignment and be good enough to share with real
recruiters. Jackson's stated career interest is aviation; the site presents
his MIS education and technical work as professional skills without claiming a
technology career goal.

## 2. Assignment requirements

| # | Requirement | Where it is met |
|---|---|---|
| A1 | Exactly five primary pages, in order: Home, About, Projects, Resume, Contact | Header nav on every page |
| A2 | Publicly accessible, no authentication | GitHub Pages, static files |
| A3 | Works on desktop and mobile | Responsive CSS; tested 320–1920 px |
| A4 | Identity and background clear within ten seconds | Home hero: name, headline, school, major |
| A5 | Three strong academic projects | `projects.html` + three case studies |
| A6 | Featured case study of 300–500 words | `projects/nightshift.html` |
| A7 | Three actual visuals for the featured project | NIGHTSHIFT case study (five live screenshots) |
| A8 | 200–300-word first-person About section | `about.html` |
| A9 | Embedded and downloadable resume PDF | `resume.html`, `assets/resume/Jackson-Wood-Resume.pdf` |
| A10 | Professional contact links | `contact.html`, footer |
| A11 | Consistent navigation and footer | All eight pages |
| A12 | Matches LinkedIn and resume once confirmed | `CONTENT-CHECKLIST.md`, `LAUNCH-CHECKLIST.md` |
| A13 | Documented build log | `BUILD-LOG.md` |
| A14 | Completed launch checklist | `LAUNCH-CHECKLIST.md` |

Out of scope: a video page (the pitch video is a separate deliverable),
contact forms, blog, testimonials, additional primary pages.

## 3. Content requirements

**Home** — "Jackson Wood" as the largest heading; concise headline; headshot;
View Projects (primary), Download Resume (secondary), Contact. Headshot above
the introduction on mobile. No long biography.

**About** — 200–300-word first-person biography; photograph; education;
work experience (Coosa Country Club, Unique Interiors of Rome, Sam's Club);
technical knowledge; career interests; LinkedIn and GitHub links.

**Projects** — three projects in this order: NIGHTSHIFT (featured), AURELIA,
AERION (Private Aviation, from `Wood-4210-DUP-02`; replaced ATLAS Expeditions
on 2026-12-04 at Jackson's request). Each card: real screenshot, official name, verified
one-line result, technology tags, Read more link. Working technology filter.

**Visuals** — at least three authentic, captioned screenshots per project.

**Case studies** — Overview (title, result, role, technologies, date,
stakeholders, live link, repository status), Problem, Approach (with a
before/after comparison), Result (verified numbers only), Reflection (marked
for approval), captioned screenshots.

**Resume** — embedded PDF, Download button, mobile fallback; no broken link
while the file is missing.

**Contact** — email (mailto), LinkedIn, GitHub, optional resume link. No
phone, address, date of birth or contact form.

## 4. Technical requirements

- Semantic HTML5, modern CSS (custom properties, grid, `clamp()`), vanilla JS.
- No frameworks, no dependencies, no backend, no build step.
- Relative paths only; works from a GitHub Pages project subdirectory.
- Centralised design tokens (`styles.css :root`) and contact data
  (`site.js SITE`).
- Self-hosted variable font (Instrument Sans, OFL).
- Images: WebP, sized with `srcset`, explicit dimensions, lazy-loaded below
  the fold.
- SVG favicon (JW monogram) plus PNG apple-touch icon.

## 5. Design requirements

Premium editorial direction — luxury brand, architecture studio and Swiss
graphic design references. Palette: `#F8F7F4`, `#FFFFFF`, `#111827`,
`#244C76`, `#475569`, `#D6D6D0`. Large type, strong hierarchy, hairline rules,
strict grid, generous whitespace, square corners, minimal motion. The three
projects' own visual identities (NIGHTSHIFT dark neon, AURELIA ivory and gold,
AERION black and champagne aviation imagery) provide contrast inside the neutral frame.

## 6. Accessibility, SEO and performance

- WCAG 2.2 AA: contrast, skip links, visible focus, accessible mobile menu
  and filters, reduced motion, logical headings, descriptive alt text.
- Unique `<title>` and meta description per page; Open Graph tags.
- Targets (if Lighthouse is available): Performance ≥ 95, Accessibility 100,
  Best Practices ≥ 95, SEO ≥ 95. Targets, not claims.

## 7. Acceptance criteria

1. All eight pages load with no console errors and no 404s for local assets.
2. No horizontal overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px.
3. Navigation works by mouse, touch and keyboard; mobile menu traps nothing,
   closes on Escape, and reports its state with `aria-expanded`.
4. The project filter changes the visible projects, announces the result, and
   works by keyboard.
5. NIGHTSHIFT case study prose is 300–500 words with at least three real
   screenshots; About biography is 200–300 words.
6. Every numerical claim matches a source recorded in `BUILD-LOG.md`.
7. No placeholder, unverified or pending content remains at launch
   (`CONTENT-CHECKLIST.md` is empty).
8. Resume buttons never point to a missing file.

## 8. Definition of done

Status 2026-12-04: met for everything Claude Code can verify. Published at https://jdub133.github.io/eportfolio/. Jackson's remaining personal tasks are in `LAUNCH-CHECKLIST.md` §B.


- Acceptance criteria 1–6 and 8 verified and recorded in `QA-CHECKLIST.md`.
- Jackson has supplied and approved: headline, biography, reflections,
  headshot, resume PDF, email, LinkedIn URL, graduation term.
- `CONTENT-CHECKLIST.md` has no open items; `LAUNCH-CHECKLIST.md` is complete.
- Jackson approves publication; the site is pushed and the public URL is
  verified on a phone and a desktop.
