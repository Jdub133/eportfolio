# Jackson Wood — Professional ePortfolio

The professional ePortfolio of **Jackson Wood**, a junior studying Management
Information Systems at Georgia College & State University. It is an
assignment for the **ISCS Professional Development** course and is also built
to be shared with recruiters and professional contacts. (The three projects it
showcases were built in a different course, CBIS 4210.)

> **Status: local preview.** Personal assets (headshot, resume, email,
> LinkedIn, graduation term) and Jackson's approval of drafted text are still
> pending. See [`CONTENT-CHECKLIST.md`](CONTENT-CHECKLIST.md). Nothing has been
> published.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Name, headline, portrait, calls to action |
| About | `about.html` | First-person biography, education, experience, skills |
| Projects | `projects.html` | Three selected projects with a technology filter |
| Resume | `resume.html` | Embedded and downloadable PDF |
| Contact | `contact.html` | Email, LinkedIn, GitHub, resume |
| Case study 01 | `projects/nightshift.html` | NIGHTSHIFT (featured) |
| Case study 02 | `projects/aurelia.html` | AURELIA |
| Case study 03 | `projects/aerion.html` | AERION, Private Aviation |

## Design

An editorial, Swiss-influenced system: one typeface (Instrument Sans,
self-hosted variable font, used at condensed widths for display type, with metric-matched
Arial/DejaVu fallbacks so the font swap does not shift the layout), a
strict 12-column grid, hairline rules, square corners and generous
whitespace. The palette is limited to six colours:

| Token | Value | Use |
|---|---|---|
| `--bg` | `#F8F7F4` | Page background |
| `--surface` | `#FFFFFF` | Frames, panels |
| `--ink` | `#111827` | Text, strong rules |
| `--accent` | `#244C76` | Links, active states, primary button |
| `--muted` | `#475569` | Secondary text |
| `--rule` | `#D6D6D0` | Hairlines and borders |

The projects' own screenshots (NIGHTSHIFT's dark neon, AURELIA's ivory and
gold, AERION's black and champagne aviation imagery) supply contrast inside the
neutral frame.

## Architecture

Plain static files: no framework, no build step, no dependencies.

```
.
├── index.html, about.html, projects.html, resume.html, contact.html
├── projects/                  case studies (nightshift, aurelia, aerion)
├── assets/
│   ├── css/styles.css         design tokens + all styles
│   ├── js/site.js             SITE config, mobile nav, filter, resume, contacts
│   ├── fonts/                 Instrument Sans variable woff2 + OFL licence
│   ├── img/projects/          WebP screenshots (960 and 1600 px, 560 px mobile)
│   ├── img/portrait/          headshot goes here
│   └── resume/                Jackson-Wood-Resume.pdf goes here
├── favicon.svg                JW monogram
└── *.md                       project documentation
```

All paths are relative (`../` from `projects/`), so the site works from a
GitHub Pages project subdirectory such as `https://jdub133.github.io/eportfolio/`.

## Local preview

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/>. (Any static server works. Opening the files
directly with `file://` mostly works too, but the resume check needs a server.)

## Updating personal details

Everything personal is in one object at the top of `assets/js/site.js`:

```js
const SITE = {
  email: "jdub133@outlook.com",
  linkedin: "https://www.linkedin.com/in/jackson-wood-7aa57a309/",
  github: "https://github.com/Jdub133",
  graduation: "May 2027", // shown as "Expected May 2027"
  resume: "assets/resume/Jackson-Wood-Resume.pdf",
  resumeReady: false,
};
```

A `null` value shows a styled "pending" state instead of a broken link. The
same email, LinkedIn URL and graduation term are also written directly into
the HTML (footer, Home, About, Contact) so they work without JavaScript. If
one changes, update it in `site.js` **and** search-and-replace it across the
eight HTML files.

### Updating the resume

The resume is live at `assets/resume/Jackson-Wood-Resume.pdf` (`resumeReady:
true`). Its links are written into the HTML (Home, Resume, Contact), the
Resume page embeds it on desktop, and phones get Open and Download buttons.
To update it, replace the PDF under the same name after checking it for phone
numbers and addresses. See `assets/resume/README.md`.

### Replacing the portrait

The headshot lives in `assets/img/portrait/` as three 4:5 WebP files
(`jackson-wood-portrait-956/640/400.webp`), used on Home and About through
`srcset`. To change the photo, export a new 4:5 image to the same three
filenames. No HTML changes are needed. See `assets/img/portrait/README.md`.

### Removing "pending" markers

Approved draft text is marked with `<span class="pending-tag">…</span>`. After
Jackson approves (or rewrites) the text, delete the tag. `grep -rn pending-tag
*.html projects/` lists every remaining one.

## Editing shared markup

The header and footer are repeated on all eight pages. If you change one,
change all eight in the same commit.

## Deploying to GitHub Pages (only after approval)

1. Commit and push `main` to `github.com/Jdub133/eportfolio`.
2. Repository **Settings → Pages → Build and deployment**: Source *Deploy from
   a branch*, Branch `main`, folder `/ (root)`.
3. Wait for the deployment to finish, then open
   `https://jdub133.github.io/eportfolio/` and work through
   [`LAUNCH-CHECKLIST.md`](LAUNCH-CHECKLIST.md).

## Credits

- Typeface: Instrument Sans, © The Instrument Sans Project Authors, SIL Open
  Font License 1.1 (`assets/fonts/OFL.txt`).
- Project screenshots were captured by the author from his own live
  applications. Third-party photographs visible in them are credited on each
  case study page.
