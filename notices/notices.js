/* Notice Board — renders window.NOTICES (from assets/js/data.js). No backend needed. */
(function () {
  const root = window.SITE_ROOT || "../";
  const cats = window.NOTICE_CATS || [];
  const iconOf = (name) => (cats.find(c => c.name === name) || {}).icon || "📌";

  const fmt = (iso) => {
    const d = new Date(iso + "T00:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };
  const todayISO = new Date().toISOString().slice(0, 10);
  const DAY = 86400000;
  const isNew = (iso) => (Date.now() - new Date(iso + "T00:00:00").getTime()) < 7 * DAY;
  const isPast = (n) => n.until && n.until < todayISO;

  // Resolve a link to an absolute-from-root path (leave full URLs and anchors alone)
  const href = (l) => (/^(https?:|mailto:|#|\/)/.test(l) ? l : root + l);

  const all = (window.NOTICES || []).slice().sort((a, b) => {
    if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;   // pinned first
    return (b.date || "").localeCompare(a.date || "");          // then newest
  });

  let q = "";
  let activeCat = "All";

  const matches = (n) => {
    if (activeCat !== "All" && n.category !== activeCat) return false;
    if (!q) return true;
    const hay = `${n.title} ${n.body || ""} ${n.category || ""} ${n.audience || ""}`.toLowerCase();
    return hay.includes(q);
  };

  const card = (n) => {
    const past = isPast(n);
    const tags = [];
    if (n.pinned && !past) tags.push('<span class="badge badge-up">📌 Important</span>');
    if (isNew(n.date) && !past) tags.push('<span class="nb-new">NEW</span>');
    const body = n.body
      ? `<p class="nb-body">${esc(n.body).replace(/\n/g, "<br>")}</p>` : "";
    const link = n.link
      ? `<a class="btn btn-ghost nb-link" href="${href(n.link)}"${/^https?:/.test(n.link) ? ' target="_blank" rel="noopener"' : ""}>${esc(n.linkText || "Open")} →</a>` : "";
    const until = n.until
      ? `<span class="nb-until">${past ? "Ended" : "Valid until"} ${fmt(n.until)}</span>` : "";
    return `
      <article class="notice-card${n.pinned && !past ? " pinned" : ""}${past ? " past" : ""}">
        <div class="nb-cat" title="${esc(n.category || "")}">${iconOf(n.category)}</div>
        <div class="nb-main">
          <div class="nb-top">
            <time datetime="${esc(n.date)}">${fmt(n.date)}</time>
            <span class="nb-chip">${iconOf(n.category)} ${esc(n.category || "General")}</span>
            ${n.audience ? `<span class="nb-aud">👥 ${esc(n.audience)}</span>` : ""}
            ${tags.join(" ")}
          </div>
          <h3>${esc(n.title)}</h3>
          ${body}
          <div class="nb-foot">${link}${until}</div>
        </div>
      </article>`;
  };

  function render() {
    const current = all.filter(n => !isPast(n)).filter(matches);
    const past = all.filter(isPast).filter(matches);

    const list = document.getElementById("nb-list");
    list.innerHTML = current.length
      ? current.map(card).join("")
      : `<p class="muted">No notices${activeCat !== "All" || q ? " match your filter" : " yet"}.</p>`;

    const pastWrap = document.getElementById("nb-past-wrap");
    document.getElementById("nb-past").innerHTML = past.map(card).join("");
    pastWrap.hidden = past.length === 0;
  }

  // Category chips — only categories that actually appear
  const used = [...new Set(all.map(n => n.category))];
  const chipCats = ["All", ...cats.map(c => c.name).filter(n => used.includes(n))];
  const chips = document.getElementById("nb-cats");
  chips.innerHTML = chipCats.map(c =>
    `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === "All"}">${c === "All" ? "All" : iconOf(c) + " " + esc(c)}</button>`
  ).join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]"); if (!b) return;
    activeCat = b.dataset.cat;
    chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });

  const search = document.getElementById("nb-q");
  search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); render(); });

  render();
})();
