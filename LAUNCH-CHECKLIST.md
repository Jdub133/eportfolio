# Launch Checklist

Final assignment and publishing requirements. Work through it **after**
`CONTENT-CHECKLIST.md` is complete. Nothing is published until Jackson approves.

Legend: [x] done and verified · [ ] not done yet

## Before publishing

- [x] All five primary pages exist: Home, About, Projects, Resume, Contact (local, 2026-12-04)
- [x] Three case study pages exist; NIGHTSHIFT is 434 words with five real screenshots; every project has 4–6 captioned screenshots
- [x] Navigation and footer consistent on all eight pages (automated check)
- [x] No horizontal overflow, broken images or console errors at 320–1920 px (local)
- [x] Build log written (`BUILD-LOG.md`)
- [x] Headshot added on Home and About (2026-12-04)
- [x] Resume PDF added and checked: no phone number, no home address; `resumeReady: true`; downloads byte-identical; embed verified (2026-12-04)
- [ ] Sam's Club job title made identical on the resume and the site
- [x] Email, LinkedIn URL, graduation term (May 2027) and degree (B.B.A.) set in `site.js` and the HTML (2026-12-04)
- [ ] LinkedIn link clicked once by Jackson (LinkedIn blocks automated checks)
- [ ] Headline, biography and the three reflections approved; all `pending-tag` markers removed
- [x] Project 03 decided: AERION replaces ATLAS Expeditions (2026-12-04)
- [x] AERION restarted by Jackson; live link added (2026-12-04)
- [ ] No remaining placeholders: `grep -rn "pending\|Placeholder" *.html projects/` shows nothing visible on a page
- [ ] No sensitive personal information anywhere in the repository (phone, address, date of birth, student ID, credentials)
- [x] Live demo links verified: 7132, 7138, 7134 all HTTP 200 (2026-12-04)
- [ ] Live demo links rechecked again on submission day
- [ ] Jackson approves publication

## Publishing (GitHub Pages)

- [ ] Commit and push `main` to `github.com/Jdub133/eportfolio` (public repository)
- [ ] Settings → Pages → Deploy from branch `main`, folder `/ (root)`
- [ ] **Public URL** recorded here: `https://jdub133.github.io/eportfolio/` (confirm after deployment)
- [ ] URL opens without signing in (test in a private/incognito window)

## After publishing: verify on the live URL

- [ ] Desktop test (Chrome or Edge, and Safari if available): every page, every link
- [ ] Mobile test on a real phone: menu opens and closes, all pages readable, no sideways scrolling
- [ ] All five primary pages load
- [ ] Navigation works from every page, including the case studies (`../` paths)
- [ ] **Resume download works** on desktop and phone, and the embed shows on desktop
- [ ] Project links verified on the public site: three View Live Demo buttons open in a new tab; no private repository links
- [ ] Email link opens a new message to the correct address
- [ ] LinkedIn and GitHub links open the correct profiles
- [ ] Lighthouse re-run on the public URL; scores recorded in `QA-CHECKLIST.md`

## Consistency across profiles

- [ ] **LinkedIn headline** matches the site headline
- [ ] **Portfolio URL added to the resume**, and the updated PDF re-uploaded to the site
- [ ] **Portfolio URL added to LinkedIn → Featured**
- [ ] **Portfolio URL added to GitHub profile** (Settings → Public profile → URL, or profile README)
- [ ] Graduation term, job titles and dates match across site, resume and LinkedIn

## Assignment deliverables

- [ ] Public URL submitted
- [x] Build log documented (`BUILD-LOG.md`); review it and add your own notes before submitting
- [ ] This launch checklist completed
- [ ] **Virtual pitch video recorded and ready for submission** (separate deliverable; no video page on the site)
