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
  placementEmail: "polytechnicplacement@rkmshome.org",
  hodEmail: "hodcomputer@rkmshome.org",
  website: "https://rkmshome.org.in"
};

/*
 * status: "upcoming" | "completed" | "tbc"
 * date:   ISO date (YYYY-MM-DD). Used for the countdown on the home page.
 * prepPage: link to a preparation guide for this drive (optional)
 */
window.DRIVES = [
  {
    id: "finstein-2026",
    company: "Finstein Advizory Services LLP",
    role: "SOC & NOC Analyst (Fresher)",
    domain: "Cybersecurity · Security & Network Operations",
    date: "2026-12-21",
    dateLabel: "Monday, 21 December 2026",
    mode: "To be confirmed",
    eligibility: "2026 passouts · Diploma in Computer Engineering",
    ctc: "To be announced",
    location: "To be announced",
    status: "upcoming",
    note: "First company of the 2026–27 placement season. Pre-placement talk completed.",
    prepPage: "prepare.html"
  }
];

/*
 * Add students here after results are announced, e.g.
 * { name: "Student Name", company: "Finstein Advizory Services LLP", role: "SOC & NOC Analyst", batch: "2026" }
 */
window.PLACED = [];
