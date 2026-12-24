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

/*
 * ─────────────────────────────────────────────────────────────
 *  NOTICE BOARD — department notices / circulars.
 *  To post a notice: copy one block below, edit it, put it at the TOP
 *  (newest first), then commit & push — Vercel redeploys automatically.
 *
 *  Fields:
 *    date     : ISO date it was posted, "YYYY-MM-DD"              (required)
 *    title    : the headline                                      (required)
 *    category : one of the names in NOTICE_CATS below             (required)
 *    body     : (optional) a few lines of detail — plain text, line breaks kept
 *    link     : (optional) a path/URL, e.g. "placements/file.pdf" or "https://…"
 *    linkText : (optional) label for the link button (default "Open")
 *    pinned   : (optional) true keeps it at the very top as "Important"
 *    until    : (optional) ISO date the notice stays relevant until; after this
 *               it is dimmed and moved to "Past notices"
 *    audience : (optional) e.g. "III Year DCE", "All students", "Staff"
 * ─────────────────────────────────────────────────────────────
 */
window.NOTICE_CATS = [
  { name: "Exam",        icon: "📝" },
  { name: "Circular",    icon: "📋" },
  { name: "Event",       icon: "🎉" },
  { name: "Placement",   icon: "💼" },
  { name: "Timetable",   icon: "🗓️" },
  { name: "Holiday",     icon: "🏖️" },
  { name: "Fees",        icon: "💳" },
  { name: "Scholarship", icon: "🎓" },
  { name: "General",     icon: "📌" }
];

window.NOTICES = [
  {
    date: "2026-12-22",
    title: "Fab Lab (CDIET) sessions continue — Mon & Wed forenoon",
    category: "Event",
    body: "The four Fab Lab tracks (AI, Cybersecurity, IoT, Cloud/DevOps) run on Monday and Wednesday forenoons. Come prepared with your laptop. Online lessons and tool guides are on the Fab Lab menu.",
    link: "fablab/",
    linkText: "Open Fab Lab",
    audience: "III Year DCE",
    until: "2027-03-31"
  },
  {
    date: "2026-12-16",
    title: "Interview Q&A PDF (Networking + Cybersecurity, 198 questions) released",
    category: "Placement",
    body: "A new preparation PDF with 198 questions and simple answers is available to download from the Placements section.",
    link: "placements/Interview_QA_Networking_Cybersecurity.pdf",
    linkText: "Download PDF",
    audience: "III Year DCE"
  },
  {
    date: "2026-12-15",
    title: "Placement season 2027 begins in the first week of January",
    category: "Placement",
    body: "Company placement drives for the 2027 batch start in the first week of January 2027. Finstein Advizory Services LLP (SOC & NOC Analyst) is the first company of the season; the drive date will be announced here.",
    link: "placements/",
    linkText: "Go to Placements",
    pinned: true,
    audience: "III Year DCE"
  }
];
