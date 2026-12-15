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
  placementBatch: "2027",          // batch currently being placed (shown in the Placements menu)
  placementEmail: "polytechnicplacement@rkmshome.org",
  hodEmail: "hodcomputer@rkmshome.org",
  website: "https://rkmshome.org.in"
};

/*
 * status: "upcoming" | "completed" | "tbc"
 * date:   ISO date (YYYY-MM-DD). Used for the countdown.
 * prepPage: link to a preparation guide for this drive (optional)
 */
window.DRIVES = [
  {
    id: "finstein-2027batch",
    company: "Finstein Advizory Services LLP",
    role: "SOC & NOC Analyst (Fresher)",
    domain: "Cybersecurity · Security & Network Operations",
    date: "2026-12-21",
    dateLabel: "Monday, 21 December 2026",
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
  { date: "2026-12-12", title: "Placement preparation website launched for the 2027 batch", link: "placements/" },
  { date: "2026-12-11", title: "Pre-placement talk held — Finstein Advizory Services LLP (SOC & NOC Analyst)", link: "placements/drives.html" },
  { date: "2026-12-21", title: "Campus drive: Finstein Advizory Services LLP — Monday, 21 December 2026", link: "placements/prepare.html" }
];
