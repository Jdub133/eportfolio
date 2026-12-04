# Submission — ISCS Professional Development ePortfolio

| | |
|---|---|
| **Student** | Jackson Wood |
| **University** | Georgia College & State University |
| **Degree** | B.B.A. in Management Information Systems (expected May 2027) |
| **Assignment** | ISCS Professional Development ePortfolio |
| **Public ePortfolio URL** | **https://jdub133.github.io/eportfolio/** |
| **Portfolio repository** | https://github.com/Jdub133/eportfolio |
| **Published** | 2026-12-04 via GitHub Pages (`main` branch, root folder) |

## Pages

Home · About · Projects · Resume · Contact, plus three case studies:

| # | Project | Case study | Live application |
|---|---|---|---|
| 01 (featured) | NIGHTSHIFT, Underground Racing League | [projects/nightshift.html](https://jdub133.github.io/eportfolio/projects/nightshift.html) | https://iscs2.gcsu.edu:7132/ |
| 02 | AURELIA, Luxury Hotel Management | [projects/aurelia.html](https://jdub133.github.io/eportfolio/projects/aurelia.html) | https://iscs2.gcsu.edu:7138/ |
| 03 | AERION, Private Aviation | [projects/aerion.html](https://jdub133.github.io/eportfolio/projects/aerion.html) | https://iscs2.gcsu.edu:7134/ |

All three are academic projects from CBIS 4210 coursework, each for a
fictional business. Their source repositories are private.

## Final verified test results (published URL, 2026-12-04)

- **Automated suite: 54/54 pass.** It covers 8 pages × 7 widths (320–1920 px): no horizontal overflow, all images load, no stretched images, alt text, one `h1` and correct heading order, body text ≥ 16 px, touch targets, `aria-current` navigation, and no console errors or failed requests. It also checks all links (including the three live demos at HTTP 200), the mobile menu, keyboard use of the filters, the skip link, focus outlines, reduced motion, no-JS behaviour, View Live Demo buttons, the security of all 32 external links, and personal-detail consistency with JS on and off.
- **Resume suite: 19/19 pass** (full Chromium). The PDF is served as `application/pdf`; every download button saves a file byte-identical to the published PDF; the embed renders on desktop; phones get Open/Download.
- **Public access:** all 8 pages and their assets return HTTP 200 with no cookies or login; HTTP redirects to HTTPS. No pending, draft or placeholder text is visible on any page.
- **Lighthouse (published URL):** 100 / 100 / 100 / 100 (Performance / Accessibility / Best Practices / SEO) on all 8 pages, mobile and desktop, **except** Resume (desktop) Performance at **95**. That page itself has zero layout shift; the measured shift happens inside Chrome's built-in PDF viewer in the embed.
- **Content:** NIGHTSHIFT case study 436 words (target 300–500); About biography 241 words (target 200–300); visuals per project: 5 / 4 / 6.

Full details: `QA-CHECKLIST.md`.

## Development process

The site was built in eight recorded sessions with Claude Code (an AI coding
assistant), directed and reviewed by Jackson. The work began with a PRD and
project rules. The three original project repositories were then inspected
read-only, so that every project claim could be verified. The live
applications were screenshotted, and an editorial design system was built in
plain HTML, CSS and JavaScript. Each change was followed by automated
browser testing and Lighthouse. Jackson made the key decisions: replacing
ATLAS Expeditions with the aviation project AERION, restarting AERION's
server, supplying his details, headshot and resume, and the final content
choices. Every session is recorded in `BUILD-LOG.md`.

## AI assistance disclosure

- **This ePortfolio** was designed, written and coded with substantial assistance from Claude Code (Anthropic), working from Jackson's written instructions. Jackson supplied all personal information, the headshot and the resume, made the decisions listed above, and authorized publication. Commits credit Claude as co-author.
- **The three showcased projects** were built by Jackson with AI assistance from Claude Code; the case studies say so and cite the repositories' co-author records.
- **The resume PDF** was generated with ChatGPT (its embedded Content Credentials record says so). Claude Code later added the portfolio URL to its contact line.
- The site contains no fabricated statistics, qualifications or experiences. Numbers come from the project repositories, and personal facts from Jackson.

## Remaining manual submission requirements (Jackson)

- [ ] View the live site once on your own phone and computer, and click the LinkedIn link.
- [ ] Update the LinkedIn headline to match, if needed, and add the portfolio URL to LinkedIn → Featured.
- [ ] Add the portfolio URL to your GitHub profile.
- [ ] Recheck the three live demos on submission day.
- [ ] Record the **virtual pitch video** (separate deliverable).
- [ ] Complete any required peer or instructor review.
- [ ] Submit this URL and the documents your instructor requires (for example `BUILD-LOG.md` and `LAUNCH-CHECKLIST.md`).
