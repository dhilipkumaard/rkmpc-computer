/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to update the website.
 *  Add new drives to DRIVES, add selected students to PLACED.
 *  After editing, commit & push to GitHub — Vercel redeploys automatically.
 * ─────────────────────────────────────────────────────────────
 */

window.SITE = {
  department: "Department of Computer Engineering",
  college: "Ramakrishna Mission Polytechnic College",
  parent: "A unit of Ramakrishna Mission Students' Home, Chennai",
  academicYear: "2026–27",
  placementBatch: "2027",                          // batch currently being placed (shown in the Placements menu)
  placementStart: "First week of January 2027",   // shown when a drive has no fixed date yet
  placementEmail: "polytechnicplacement@rkmshome.org",
  hodEmail: "hodcomputer@rkmshome.org",
  website: "https://rkmshome.org.in"
};

/*
 * status: "upcoming" | "completed" | "tbc"
 * date:   ISO date (YYYY-MM-DD) once fixed — shows the date and a countdown. Leave "" until confirmed.
 * prepPage: link to a preparation guide for this drive (optional)
 */
window.DRIVES = [
  {
    id: "finstein-2027batch",
    company: "Finstein Advizory Services LLP",
    role: "SOC & NOC Analyst (Fresher)",
    domain: "Cybersecurity · Security & Network Operations",
    date: "",
    dateLabel: "",
    mode: "To be confirmed",
    eligibility: "2027 batch · Diploma in Computer Engineering (final year)",
    ctc: "To be announced",
    location: "To be announced",
    status: "upcoming",
    note: "First company for the 2027 batch. Pre-placement talk completed.",
    prepPage: "placements/prepare.html"   // path from the site root
  }
];

/*
 * Add students here after results are announced, e.g.
 * { name: "Student Name", company: "Finstein Advizory Services LLP", role: "SOC & NOC Analyst", batch: "2027" }
 */
window.PLACED = [];

/*
 * Announcements shown on the department home page (newest first).
 * link is optional and is a path from the site root, e.g. "placements/prepare.html"
 */
window.NEWS = [
  { date: "2026-12-16", title: "Interview Q&A PDF (Networking + Cybersecurity, 198 questions) now available to download", link: "placements/Interview_QA_Networking_Cybersecurity.pdf" },
  { date: "2026-12-12", title: "Placement preparation website launched for the 2027 batch", link: "placements/" },
  { date: "2026-12-11", title: "Pre-placement talk held — Finstein Advizory Services LLP (SOC & NOC Analyst)", link: "placements/drives.html" },
  { date: "2026-12-15", title: "Company placements for the 2027 batch begin in the first week of January 2027", link: "placements/" }
];
