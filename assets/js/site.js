/* Shared header, footer and helpers */
(function () {
  const S = window.SITE || {};
  const page = document.body.dataset.page || "";

  const links = [
    ["index.html", "Home", "home"],
    ["drives.html", "Drives", "drives"],
    ["prepare.html", "Prepare", "prepare"],
    ["networking.html", "Networking Q&A", "networking"],
    ["glossary.html", "Glossary", "glossary"],
    ["quiz.html", "Quiz", "quiz"]
  ];

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">
        <img src="assets/img/emblem.png" alt="Ramakrishna Mission emblem" width="38" height="46">
        <div>
          <strong>Placement Cell · Computer Engineering</strong>
          <span>${S.college || ""}</span>
        </div>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav">
        ${links.map(([href, label, key]) =>
          `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
    </div>`;
  document.body.prepend(header);

  const toggle = header.querySelector(".nav-toggle");
  const nav = header.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div>
        <strong>${S.department || ""}</strong><br>
        ${S.college || ""}<br>
        <span class="muted">${S.parent || ""}</span>
      </div>
      <div>
        Placement cell: <a href="mailto:${S.placementEmail}">${S.placementEmail}</a><br>
        HOD, Computer Engineering: <a href="mailto:${S.hodEmail}">${S.hodEmail}</a><br>
        <a href="${S.website}" target="_blank" rel="noopener">${(S.website || "").replace("https://", "")}</a>
      </div>
    </div>`;
  document.body.append(footer);

  // Helpers shared by pages
  window.store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
    }
  };

  window.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  window.statusBadge = (status) => {
    const map = { upcoming: ["badge-up", "Upcoming"], completed: ["badge-done", "Completed"], tbc: ["badge-tbc", "To be confirmed"] };
    const [cls, label] = map[status] || map.tbc;
    return `<span class="badge ${cls}">${label}</span>`;
  };

  // compact = true shows only the date (used on the home page)
  window.driveCard = (d, compact) => `
    <article class="card drive-card">
      ${statusBadge(d.status)}
      <h3 style="margin-top:10px">${esc(d.company)}</h3>
      <p class="muted" style="margin:0">${esc(d.role)} · ${esc(d.domain)}</p>
      <dl class="meta">
        <dt>Date</dt><dd>${esc(d.dateLabel)}</dd>
        ${compact ? "" : `
        <dt>Eligibility</dt><dd>${esc(d.eligibility)}</dd>
        <dt>Mode</dt><dd>${esc(d.mode)}</dd>
        <dt>CTC</dt><dd>${esc(d.ctc)}</dd>
        <dt>Location</dt><dd>${esc(d.location)}</dd>`}
      </dl>
      ${d.note ? `<p class="small muted">${esc(d.note)}</p>` : ""}
      ${d.prepPage ? `<a class="btn btn-primary" href="${d.prepPage}">Preparation guide →</a>` : ""}
    </article>`;
})();
