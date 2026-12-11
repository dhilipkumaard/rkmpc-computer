# Placement Cell – Department of Computer Engineering
Ramakrishna Mission Polytechnic College, Chennai (a unit of Ramakrishna Mission Students' Home)

A static website (plain HTML, CSS and JavaScript, no build step) for the department's placement activities.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home – next drive with countdown, stats, process, student checklist |
| `drives.html` | All drives (upcoming / completed) and the list of placed students |
| `prepare.html` | SOC & NOC Analyst preparation guide – 25 topics, each with What/Why/Where/How, real-world cases, analyst scenarios and interview Q&A; progress tracker; 10-day plan; print to PDF |
| `quiz.html` | Shuffled practice quiz with explanations |

## Updating content
- **New drive / results / placed students:** edit `assets/js/data.js` (`DRIVES` and `PLACED`).
- **Preparation topics & interview Q&A:** `assets/js/prep-content.js`.
- **What/Why/Where/How, real-world cases, analyst scenarios:** `assets/js/prep-deep.js` (keyed by topic `id`).
- **Quiz questions:** the `QUIZ` array in `quiz.html`.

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
