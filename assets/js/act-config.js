/*
 * ─────────────────────────────────────────────────────────────
 *  Activities system — connection settings
 *  Paste your Supabase "Project URL" and "Publishable key" here
 *  (Supabase → Project Settings → API Keys). Both are safe to publish:
 *  the database security rules decide what anyone can see or change.
 *  NEVER put a "secret" (sb_secret_…) or "service_role" key here.
 * ─────────────────────────────────────────────────────────────
 */
window.ACT_CONFIG = {
  url: "https://hyztrmwxdacgpgiuylsg.supabase.co",   // Supabase Project URL (base, no /rest/v1)
  anonKey: "sb_publishable_fnJNioyupRYXLTKQlcnbsA_Jc3y_-nr",   // Publishable key — safe to be public

  // Activity types — add or rename freely (existing entries keep their old name)
  categories: [
    { name: "Guest Lecture",        icon: "🎤" },
    { name: "Industrial Visit",     icon: "🏭" },
    { name: "Project Review",       icon: "🧪" },
    { name: "Competition & Prizes", icon: "🏆", winners: true },
    { name: "Paper Presentation",   icon: "📄", winners: true },
    { name: "Placement Activity",   icon: "💼" },
    { name: "Workshop / Training",  icon: "🛠️" },
    { name: "Seminar / Webinar",    icon: "🖥️" },
    { name: "Fab Lab",              icon: "🔬" },
    { name: "Other",                icon: "📌" }
  ]
};
