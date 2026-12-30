/* Shared header, footer and helpers */
(function () {
  const S = window.SITE || {};
  const page = document.body.dataset.page || "";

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


  const root = document.body.dataset.root || "";
  const section = document.body.dataset.section || "";
  window.SITE_ROOT = root;

  // Placements sub-pages (shown in the dropdown and as a sub-menu on placement pages)
  const P = [
    ["placements/", "Overview", "p-home"],
    ["placements/drives.html", "Drives & Results", "drives"],
    ["placements/prepare.html", "Preparation Guide", "prepare"],
    ["placements/networking.html", "Networking Q&A", "networking"],
    ["placements/glossary.html", "Glossary", "glossary"],
    ["placements/quiz.html", "Practice Quiz", "quiz"]
  ];
  const cur = (k) => (k === page ? ' aria-current="page"' : "");

  // Fab Lab sub-pages
  const FL = [
    ["fablab/", "Overview", "fablab"],
    ["fablab/ai.html", "🤖 AI & Generative AI", "ai"],
    ["fablab/cyber.html", "🛡️ Cybersecurity & Network Ops", "cyber"],
    ["fablab/iot.html", "📡 IoT & Smart Systems", "iot"],
    ["fablab/cloud.html", "☁️ Cloud, DevOps & SE", "cloud"],
    ["fablab/demo-cloud.html", "▶ Demo session", "fablab-demo"]
  ];
  const lab = document.body.dataset.lab || "";
  const curFL = (h) => {
    const k = FL.find(x => x[0] === h)[2];
    const on = lab ? k === lab : k === page;
    return on ? ' aria-current="page"' : "";
  };

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="${root || "./"}">
        <img src="${root}assets/img/emblem.png" alt="Ramakrishna Mission emblem" width="38" height="46">
        <div>
          <strong>Computer Department</strong>
          <span>${S.college || ""}</span>
        </div>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav">
        <a href="${root || "./"}"${cur("home")}>Home</a>
        <a href="${root}about/"${cur("about")}>About us <span class="soon-badge">Soon</span></a>
        <a href="${root}notices/"${cur("notices")}>Notice Board</a>
        <a href="${root}explore/"${cur("explore")}>Explore</a>
        <a href="${root}activities/"${cur("activities")}>Activities</a>
        <div class="dd${section === "placements" ? " active" : ""}">
          <a href="${root}placements/" class="dd-top"${section === "placements" ? ' aria-current="page"' : ""}>Placements <span aria-hidden="true">▾</span></a>
          <div class="dd-menu">
            <span class="dd-label">${esc(S.placementBatch || "")} Batch</span>
            ${P.map(([h, l, k]) => `<a href="${root}${h}"${cur(k)}>${l}</a>`).join("")}
          </div>
        </div>
        <div class="dd${section === "fablab" ? " active" : ""}">
          <a href="${root}fablab/" class="dd-top"${section === "fablab" ? ' aria-current="page"' : ""}>Fab Lab <span aria-hidden="true">▾</span></a>
          <div class="dd-menu">
            <span class="dd-label">CDIET</span>
            ${FL.map(([h, l, k]) => `<a href="${root}${h}"${curFL(h)}>${l}</a>`).join("")}
          </div>
        </div>
      </nav>
    </div>`;
  document.body.prepend(header);

  if (section === "placements") {
    const sub = document.createElement("nav");
    sub.className = "subnav";
    sub.setAttribute("aria-label", "Placements");
    sub.innerHTML = `<div class="wrap"><span class="subnav-title">🎓 Placements · ${esc(S.placementBatch || "")} Batch</span>
      ${P.map(([h, l, k]) => `<a href="${root}${h}"${cur(k)}>${l}</a>`).join("")}</div>`;
    header.after(sub);
  }

  if (section === "fablab") {
    const sub = document.createElement("nav");
    sub.className = "subnav";
    sub.setAttribute("aria-label", "Fab Lab");
    sub.innerHTML = `<div class="wrap"><span class="subnav-title">🔬 Fab Lab · CDIET</span>
      ${FL.map(([h, l]) => `<a href="${root}${h}"${curFL(h)}>${l}</a>`).join("")}</div>`;
    header.after(sub);
  }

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
        <a href="${S.website}" target="_blank" rel="noopener">${(S.website || "").replace("https://", "")}</a><br>
        <a class="staff-link" href="${root}staff/">Staff login</a>
      </div>
    </div>`;
  document.body.append(footer);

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
      ${(() => {
        const rows = (d.dateLabel ? `<dt>Date</dt><dd>${esc(d.dateLabel)}</dd>` : "") + (compact ? "" : `
        <dt>Eligibility</dt><dd>${esc(d.eligibility)}</dd>
        <dt>Mode</dt><dd>${esc(d.mode)}</dd>
        <dt>CTC</dt><dd>${esc(d.ctc)}</dd>
        <dt>Location</dt><dd>${esc(d.location)}</dd>`);
        return rows ? `<dl class="meta">${rows}</dl>` : `<div style="height:10px"></div>`;
      })()}
      ${d.note ? `<p class="small muted">${esc(d.note)}</p>` : ""}
      ${d.prepPage ? `<a class="btn btn-primary" href="${(window.SITE_ROOT || "") + d.prepPage}">Preparation guide →</a>` : ""}
    </article>`;
})();
