/* Explore — curated link library. Renders window.LINKS (assets/js/explore-data.js). No backend. */
(function () {
  const cats = window.LINK_CATS || [];
  const all = (window.LINKS || []).slice();
  const iconOf = (name) => (cats.find(c => c.name === name) || {}).icon || "🔗";
  const domainOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; } };

  let activeCat = "All";
  let activeTag = "All";
  let q = "";

  const matches = (l) => {
    if (activeCat !== "All" && l.cat !== activeCat) return false;
    if (activeTag !== "All" && !(l.tags || []).includes(activeTag)) return false;
    if (!q) return true;
    const hay = `${l.name} ${l.desc} ${l.cat} ${(l.tags || []).join(" ")} ${domainOf(l.url)}`.toLowerCase();
    return hay.includes(q);
  };

  const card = (l) => `
    <a class="link-card" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
      <div class="lc-ico" aria-hidden="true">${iconOf(l.cat)}</div>
      <div class="lc-main">
        <div class="lc-head"><h3>${esc(l.name)}</h3><span class="lc-go" aria-hidden="true">↗</span></div>
        <span class="lc-domain">${esc(domainOf(l.url))}</span>
        <p class="lc-desc">${esc(l.desc)}</p>
        <div class="lc-tags">${(l.tags || []).map(t => `<span class="lc-tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </a>`;

  function render() {
    const list = all.filter(matches);
    const el = document.getElementById("ex-list");
    el.innerHTML = list.length
      ? list.map(card).join("")
      : `<p class="muted">No websites match your filter. Try clearing the search or picking "All".</p>`;
    document.getElementById("ex-count").textContent =
      `${list.length} of ${all.length} link${all.length === 1 ? "" : "s"}`;
  }

  // Category chips — all categories that have at least one link
  const usedCats = new Set(all.map(l => l.cat));
  const catChips = document.getElementById("ex-cats");
  catChips.innerHTML = [`<button type="button" data-cat="All" aria-pressed="true">All topics</button>`]
    .concat(cats.filter(c => usedCats.has(c.name)).map(c =>
      `<button type="button" data-cat="${esc(c.name)}" aria-pressed="false">${c.icon} ${esc(c.name)}</button>`))
    .join("");
  catChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]"); if (!b) return;
    activeCat = b.dataset.cat;
    catChips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });

  // Tag chips — unique tags, most common first
  const tagCount = {};
  all.forEach(l => (l.tags || []).forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  const tagsSorted = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a] || a.localeCompare(b));
  const tagChips = document.getElementById("ex-tags");
  tagChips.innerHTML = [`<button type="button" data-tag="All" aria-pressed="true">All tags</button>`]
    .concat(tagsSorted.map(t => `<button type="button" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}</button>`))
    .join("");
  tagChips.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tag]"); if (!b) return;
    activeTag = b.dataset.tag;
    tagChips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });

  const search = document.getElementById("ex-q");
  search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); render(); });

  render();
})();
