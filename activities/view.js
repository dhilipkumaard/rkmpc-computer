/* Public single-activity page — details, photos, prize winners (name + class only) */
(async function () {
  const box = document.getElementById("act-view");
  const R = window.SITE_ROOT || "../";
  const id = new URLSearchParams(location.search).get("id") || "";
  const fail = (msg) => { box.innerHTML = `<section class="block"><div class="wrap"><div class="card"><p>${msg}</p><a class="btn btn-ghost" href="${R}activities/">← All activities</a></div></div></section>`; };
  if (!ACT.ready) return fail("Department activities will appear here shortly.");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return fail("This activity link is not valid.");

  let a, winners = [];
  try {
    [a] = await ACT.publicGet("public_activities", `select=*&id=eq.${id}`);
    if (a) winners = await ACT.publicGet("public_winners", `select=student_name,class,event,prize&activity_id=eq.${id}&order=sort.asc`);
  } catch (e) { return fail("⚠️ This activity could not be loaded right now. Please try again later."); }
  if (!a) return fail("This activity was not found. It may have been removed.");

  document.title = `${a.title} · Department Activities · RKM Polytechnic College`;
  const c = ACT.cat(a.category);
  const photos = a.photos || [];
  const row = (k, v) => v || v === 0 ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : "";
  const people = [a.students_count ? `${a.students_count} students` : "", a.staff_count ? `${a.staff_count} staff` : ""].filter(Boolean).join(" · ");

  box.innerHTML = `
  <section class="hero hero-sm">
    <div class="wrap">
      <a class="small" href="${R}activities/">← All activities</a>
      <span class="act-cat act-cat-lg">${c.icon} ${esc(a.category)}</span>
      <h1 class="act-title">${esc(a.title)}</h1>
      <p class="lead">📅 ${ACT.fmtRange(a.date_from, a.date_to)} · 📍 ${esc(a.venue)}</p>
    </div>
  </section>
  <section class="block">
    <div class="wrap act-detail">
      <div>
        <div class="act-text">${esc(a.description)}</div>
        ${a.outcome ? `<h3>What students gained</h3><div class="act-text">${esc(a.outcome)}</div>` : ""}
        ${winners.length ? `<h3>🏆 Prize winners</h3>
          <div class="table-scroll"><table class="act-table"><thead><tr><th>Student</th><th>Class</th><th>Event</th><th>Prize</th></tr></thead><tbody>
          ${winners.map(w => `<tr><td>${esc(w.student_name)}</td><td>${esc(w.class)}</td><td>${esc(w.event)}</td><td><b>${esc(w.prize)}</b></td></tr>`).join("")}
          </tbody></table></div>` : ""}
        ${photos.length ? `<h3>📸 Photos</h3><div class="act-gallery">${photos.map((p, i) =>
          `<button type="button" data-i="${i}"><img src="${ACT.photoUrl(p.path)}" alt="${esc(p.caption || a.title)}" loading="lazy">${p.caption ? `<span>${esc(p.caption)}</span>` : ""}</button>`).join("")}</div>` : ""}
      </div>
      <aside class="card act-facts">
        <dl class="meta">
          ${row("Date", ACT.fmtRange(a.date_from, a.date_to))}
          ${row("Venue", a.venue)}
          ${row("Organised by", a.organised_by)}
          ${row("Resource person", a.resource_person)}
          ${row("For", a.audience)}
          ${row("Participants", people)}
        </dl>
        ${(a.links || []).filter(l => /^https?:\/\//.test(l.url)).map(l => `<a class="btn btn-ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || "Link")} ↗</a>`).join("")}
      </aside>
    </div>
  </section>`;

  // Lightbox
  const lb = document.getElementById("lightbox");
  if (!photos.length || !lb) return;
  let cur = 0;
  const show = (i) => {
    cur = (i + photos.length) % photos.length;
    lb.querySelector("img").src = ACT.photoUrl(photos[cur].path);
    lb.querySelector("img").alt = photos[cur].caption || a.title;
    lb.querySelector(".lb-cap").textContent = `${photos[cur].caption || ""}  (${cur + 1}/${photos.length})`;
  };
  box.querySelector(".act-gallery").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    show(+b.dataset.i);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  });
  lb.querySelector(".lb-close").onclick = () => lb.close();
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
})();
