# Computer Department – Department of Computer Engineering
Ramakrishna Mission Polytechnic College, Chennai (a unit of Ramakrishna Mission Students' Home)

The Computer Department website (plain HTML, CSS and JavaScript, no build step). Placement content lives under `/placements`.

## Pages
| File | URL | Purpose |
|---|---|---|
| `index.html` | `/` | Department home – announcements, next drive, sections |
| `placements/index.html` | `/placements` | Placements overview (current batch: 2027) |
| `placements/drives.html` | `/placements/drives` | Drives & results, placed students |
| `placements/prepare.html` | `/placements/prepare` | 33-module SOC & NOC preparation guide |
| `placements/networking.html` | `/placements/networking` | Networking interview Q&A |
| `placements/glossary.html` | `/placements/glossary` | Glossary |
| `placements/quiz.html` | `/placements/quiz` | Practice quiz |
| `activities/index.html` | `/activities` | Public list of department activities (filter by type, year, search) |
| `activities/view.html` | `/activities/view?id=…` | One activity: details, photos, prize winners (name + class only) |
| `staff/index.html` | `/staff` | Staff login: submit activities, approve, reports, staff list |
| `staff/report.html` | `/staff/report?…` | Printable A4 report (Save as PDF) — staff only |
| `fablab/…` | `/fablab` | Fab Lab (CDIET) courses |

## Activities system
Activities are entered once through the staff form and appear on the website after an admin approves them.
Data, photos and logins live in a free **Supabase** database — see **`setup/SETUP.md`** for the one-time setup.

| File | Purpose |
|---|---|
| `assets/js/act-config.js` | Supabase URL + publishable key, list of activity types |
| `assets/js/act-core.js` | Shared helpers (dates, cards, public reads) |
| `activities/*.js` | Public pages |
| `staff/staff.js`, `staff/common.js` | Staff app (login, form, review, lists, staff) |
| `staff/reports.js`, `staff/report.*` | Excel, PowerPoint and printable PDF reports |
| `setup/supabase-setup.sql` | Database tables, security rules, storage (run once in Supabase) |
| `assets/vendor/` | supabase-js 2.120.1, SheetJS 0.18.5 (mini), PptxGenJS 4.0.1 — served locally |
| `.github/workflows/keep-activities-awake.yml` | Pings the database every 3 days so the free project does not pause |

Old links (`/prepare`, `/drives`, `/networking`, `/glossary`, `/quiz`) redirect to the new `/placements/...` addresses (see `vercel.json`).

To add a new department section later (e.g. Faculty, Labs), create its page, give its `<body>` the right `data-root` (`""` at the root, `"../"` inside a folder), and add a link in `assets/js/site.js`.

Every page shows a **"Cyber fact of the hour"** pop-up (60 facts on attacks, scams, tools, India, careers). It opens once per hour automatically and anytime from the floating button.

## Updating content
| What | File |
|---|---|
| Drives, results, placed students, announcements, current placement batch | `assets/js/data.js` |
| Pre-placement topic modules | `assets/js/modules-talk.js` |
| Extra modules | `assets/js/modules-more.js` |
| Diagrams | `assets/js/diagrams.js` |
| Networking Q&A | `assets/js/net-qa.js` |
| Glossary | `assets/js/glossary.js` |
| Hourly facts | `assets/js/facts.js` |
| Quiz | `QUIZ` array in `placements/quiz.html` |

Commit and push — Vercel redeploys automatically.

## Deploy (GitHub + Vercel)
1. Create a new repository on GitHub, e.g. `rkmpc-ce-placements`.
2. Upload the contents of this folder (so `index.html` sits at the repository root), or from a terminal:
   ```bash
   git init
   git add .
   git commit -m "Placement cell website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/rkmpc-ce-placements.git
   git push -u origin main
   ```
3. On vercel.com → **Add New… → Project** → import the repository.
4. Framework preset: **Other**. Leave the build command empty and the output directory as the root. Click **Deploy**.
5. Optional custom domain: Vercel project → **Settings → Domains** → add e.g. `placements.rkmshome.org.in`, then create the CNAME record shown by Vercel at your DNS provider.

## Local preview
Open `index.html` directly in a browser, or run `npx serve .` in this folder.

## Fab Lab courses
Four labs — **AI**, **Cybersecurity**, **IoT** and **Cloud/DevOps** — each with 9 units of 3 lessons (108 lessons in all), at `fablab/{ai,cyber,iot,cloud}.html`.
Every lesson is a full, diploma-level walkthrough with fundamentals, flowcharts/infographics, an animated reveal, a flip-card glossary, a mini-game, official tool icons + help links, and a worked example. Lesson content lives in `fablab/lessons/<lab>-uN.js` and is rendered by `fablab/lab.js` using the shared toolkit in `fablab/lesson-kit.js`.
Every runnable worked example was executed and its output checked against the lesson (see the helper scripts used during development); hardware/GUI examples are marked as illustrative. Cyber content stresses authorised, isolated lab use only.

## Fab Lab tool logos
`fablab/icons/` holds the official logos shown next to each tool, mapped in `fablab/tool-meta.js` (with website and docs links).
Logos are trademarks of their owners and are shown only to identify each tool. Sources: [Devicon](https://devicon.dev) (MIT),
[Simple Icons](https://simpleicons.org) (CC0) and the projects' own repositories. Tools without a published logo show a coloured letter tile.
