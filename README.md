# Placement Cell – Department of Computer Engineering
Ramakrishna Mission Polytechnic College, Chennai (a unit of Ramakrishna Mission Students' Home)

A static website (plain HTML, CSS and JavaScript, no build step) for the department's placement activities.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home – next drive with countdown, stats, learning links, cyber fact of the hour |
| `drives.html` | All drives (upcoming / completed) and placed students |
| `prepare.html` | 33 easy-English modules (18 pre-placement topics + 15 extra), each with a one-line meaning, an everyday Indian example, What/Why/Where/How, diagram, real cases, analyst scenarios and interview Q&A; progress tracker; 10-day plan; print to PDF |
| `networking.html` | Networking fundamentals interview Q&A (80+ questions) with diagrams and a subnetting table |
| `glossary.html` | 200+ terms – networking, cybersecurity, ethical hacking – with search and filters |
| `quiz.html` | Shuffled practice quiz with explanations |

Every page shows a **"Cyber fact of the hour"** pop-up (60 facts on attacks, scams, tools, India, careers). It opens once per hour automatically and anytime from the floating button.

## Updating content
| What | File |
|---|---|
| Drives, results, placed students | `assets/js/data.js` |
| Pre-placement topic modules | `assets/js/modules-talk.js` |
| Extra modules | `assets/js/modules-more.js` |
| Diagrams | `assets/js/diagrams.js` |
| Networking Q&A | `assets/js/net-qa.js` |
| Glossary | `assets/js/glossary.js` |
| Hourly facts | `assets/js/facts.js` |
| Quiz | `QUIZ` array in `quiz.html` |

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
