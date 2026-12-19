/* Activities — helpers shared by the public pages, the staff area and reports */
(function () {
  const C = window.ACT_CONFIG || { categories: [] };
  const base = (C.url || "").replace(/\/+$/, "");
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const parse = (d) => { const [y, m, dd] = String(d).split("-").map(Number); return { y, m, d: dd }; };
  const fmt = (d) => { if (!d) return ""; const p = parse(d); return `${p.d} ${MON[p.m - 1]} ${p.y}`; };

  window.ACT = {
    ready: !!(base && C.anonKey),
    base,
    categories: C.categories,
    cat(name) { return C.categories.find(c => c.name === name) || { name, icon: "📌" }; },
    photoUrl(path) { return `${base}/storage/v1/object/public/activity-photos/${String(path).split("/").map(encodeURIComponent).join("/")}`; },
    fmtDate: fmt,
    fmtRange(a, b) {
      if (!b || a === b) return fmt(a);
      const x = parse(a), y = parse(b);
      if (x.y === y.y && x.m === y.m) return `${x.d}–${y.d} ${MON[y.m - 1]} ${y.y}`;
      if (x.y === y.y) return `${x.d} ${MON[x.m - 1]} – ${y.d} ${MON[y.m - 1]} ${y.y}`;
      return `${fmt(a)} – ${fmt(b)}`;
    },
    // Academic year runs June → May, e.g. 2026-12-10 → "2026–27"
    academicYear(d) { const p = parse(d); const s = p.m >= 6 ? p.y : p.y - 1; return `${s}–${String(s + 1).slice(2)}`; },
    ayRange(label) { const s = +label.slice(0, 4); return [`${s}-06-01`, `${s + 1}-05-31`]; },
    today() { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; },

    // Public read (no login) — uses the database's public views only
    async publicGet(view, query) {
      // New "sb_publishable_…" keys go in the apikey header only; old anon (JWT) keys also need Authorization
      const headers = { apikey: C.anonKey };
      if (!String(C.anonKey).startsWith("sb_")) headers.Authorization = `Bearer ${C.anonKey}`;
      const r = await fetch(`${base}/rest/v1/${view}?${query}`, { headers });
      if (!r.ok) throw new Error(`Could not load (${r.status})`);
      return r.json();
    },

    // Card used on the Activities page and the home page
    card(a, root) {
      const c = this.cat(a.category);
      const ph = (a.photos || [])[0];
      return `<a class="act-card" href="${root}activities/view.html?id=${encodeURIComponent(a.id)}">
        <div class="act-thumb">${ph ? `<img src="${this.photoUrl(ph.path)}" alt="${esc(ph.caption || a.title)}" loading="lazy">` : `<span>${c.icon}</span>`}</div>
        <div class="act-body">
          <span class="act-cat">${c.icon} ${esc(a.category)}</span>
          <h3>${esc(a.title)}</h3>
          <p class="act-meta">📅 ${this.fmtRange(a.date_from, a.date_to)}${a.venue ? ` · 📍 ${esc(a.venue)}` : ""}</p>
        </div>
      </a>`;
    }
  };
})();
