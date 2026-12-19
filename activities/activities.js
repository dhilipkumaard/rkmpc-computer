/* Public Activities page — list, filter by type / academic year / search */
(async function () {
  const list = document.getElementById("act-list");
  const R = window.SITE_ROOT || "../";
  if (!ACT.ready) {
    list.innerHTML = `<div class="card"><h3>🚧 Coming soon</h3><p class="muted">Department activities will appear here shortly.</p></div>`;
    document.querySelector(".act-tools").hidden = true;
    return;
  }

  let all = [];
  try {
    all = await ACT.publicGet("public_activities", "select=id,title,category,date_from,date_to,venue,description,photos,students_count&order=date_from.desc&limit=1000");
  } catch (e) {
    list.innerHTML = `<div class="card"><p>⚠️ Activities could not be loaded right now. Please try again later.</p></div>`;
    return;
  }

  const years = [...new Set(all.map(a => ACT.academicYear(a.date_from)))];
  const curAY = ACT.academicYear(ACT.today());
  if (!years.includes(curAY)) years.unshift(curAY);
  years.sort().reverse();
  const yearSel = document.getElementById("act-year");
  yearSel.innerHTML = `<option value="">All years</option>` + years.map(y => `<option value="${y}">Academic year ${y}</option>`).join("");
  yearSel.value = all.some(a => ACT.academicYear(a.date_from) === curAY) ? curAY : "";

  let cat = new URLSearchParams(location.search).get("type") || "";
  const q = document.getElementById("act-q");
  const catBox = document.getElementById("act-cats");

  const render = () => {
    const y = yearSel.value, s = q.value.trim().toLowerCase();
    const inYear = all.filter(a => !y || ACT.academicYear(a.date_from) === y);
    const counts = {};
    inYear.forEach(a => (counts[a.category] = (counts[a.category] || 0) + 1));
    const used = ACT.categories.filter(c => counts[c.name]);
    Object.keys(counts).forEach(n => { if (!used.some(c => c.name === n)) used.push(ACT.cat(n)); });
    if (cat && !counts[cat]) cat = "";
    catBox.innerHTML = `<button type="button" data-c="" aria-pressed="${!cat}">All (${inYear.length})</button>` +
      used.map(c => `<button type="button" data-c="${esc(c.name)}" aria-pressed="${cat === c.name}">${c.icon} ${esc(c.name)} (${counts[c.name]})</button>`).join("");

    const students = inYear.reduce((n, a) => n + (a.students_count || 0), 0);
    document.getElementById("act-stats").innerHTML = inYear.length ? `
      <div><b>${inYear.length}</b><span>${inYear.length === 1 ? "activity" : "activities"}${y ? ` in ${y}` : ""}</span></div>
      ${used.slice(0, 3).map(c => `<div><b>${counts[c.name]}</b><span>${esc(c.name)}</span></div>`).join("")}
      ${students ? `<div><b>${students}</b><span>student participations</span></div>` : ""}` : "";

    const shown = inYear.filter(a => (!cat || a.category === cat) &&
      (!s || `${a.title} ${a.venue} ${a.category} ${a.description}`.toLowerCase().includes(s)));
    list.innerHTML = shown.length ? shown.map(a => ACT.card(a, R)).join("")
      : `<div class="card act-empty"><p class="muted">No activities found${y ? ` for ${y}` : ""}. Try another year or type.</p></div>`;
  };

  catBox.addEventListener("click", (e) => { const b = e.target.closest("button[data-c]"); if (!b) return; cat = b.dataset.c; render(); });
  yearSel.addEventListener("change", render);
  q.addEventListener("input", render);
  render();
})();
