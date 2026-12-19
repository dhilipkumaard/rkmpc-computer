/* Printable activities report (period or single activity) — staff only */
(async function () {
  const doc = document.getElementById("doc");
  const S = window.SITE || {};
  const fail = (t) => { doc.innerHTML = `<div class="page"><p class="loading">${t}</p></div>`; };
  if (!window.STAFF) return fail("The activities database is not connected yet.");
  let me;
  try { me = await STAFF.me(); } catch (e) { me = null; }
  if (!me || !me.staff) return fail(`Please <a href="./">log in to the staff area</a> first, then open the report again.`);

  const p = new URLSearchParams(location.search);
  const single = p.get("id");
  const opts = single ? { id: single } : {
    from: p.get("from"), to: p.get("to"),
    cats: (p.get("cats") || "").split("|").filter(Boolean),
    statuses: (p.get("st") || "published").split("|").filter(Boolean),
    internal: p.get("int") !== "0"
  };
  if (!single && !(opts.from && opts.to)) return fail("Report period missing. Please open the report from the staff area.");

  let acts;
  try { acts = await STAFF.reportData(opts); } catch (e) { return fail("❌ " + esc(e.message)); }
  if (!acts.length) return fail(single ? "Activity not found." : "No activities in this period.");

  const sum = STAFF.summary(acts);
  const now = new Date();
  const generated = `${ACT.fmtDate(ACT.today())}, ${now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
  const title = single ? "Activity Report" : "Department Activities Report";
  const period = single ? ACT.fmtRange(acts[0].date_from, acts[0].date_to) : `${ACT.fmtDate(opts.from)} to ${ACT.fmtDate(opts.to)}`;
  document.title = `${title} · ${period}`;

  const row = (k, v) => (v || v === 0 ? `<tr><th>${k}</th><td>${esc(v)}</td></tr>` : "");
  const people = (a) => [a.students_count ? `${a.students_count} students` : "", a.staff_count ? `${a.staff_count} staff` : ""].filter(Boolean).join(", ");

  const render = () => {
    const nPhotos = +document.getElementById("o-photos").value;
    const brk = document.getElementById("o-break").checked;
    const sign = document.getElementById("o-sign").checked;
    doc.innerHTML = `
    <div class="page">
      <header class="lh">
        <img src="../assets/img/emblem.png" alt="">
        <div>
          <h1>${esc((S.college || "").toUpperCase())}</h1>
          <p>${esc(S.parent || "")}</p>
          <p class="dept">${esc(S.department || "")}</p>
        </div>
      </header>
      <h2 class="rt">${title}</h2>
      <p class="period">${single ? "Date" : "Period"}: <b>${period}</b>${!single && opts.statuses.includes("pending") ? " · includes entries waiting for approval" : ""}</p>

      ${single ? "" : `
      <h3>Summary</h3>
      <table class="grid">
        <thead><tr><th>S.No</th><th>Type of activity</th><th>No. of activities</th><th>Student participations</th><th>Prizes won</th></tr></thead>
        <tbody>${sum.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.category)}</td><td>${r.count}</td><td>${r.students}</td><td>${r.prizes}</td></tr>`).join("")}
          <tr class="tot"><td></td><td>Total</td><td>${acts.length}</td><td>${sum.reduce((n, r) => n + r.students, 0)}</td><td>${sum.reduce((n, r) => n + r.prizes, 0)}</td></tr></tbody>
      </table>
      <h3>List of activities</h3>
      <table class="grid list">
        <thead><tr><th>S.No</th><th>Date</th><th>Activity</th><th>Type</th><th>Venue</th></tr></thead>
        <tbody>${acts.map((a, i) => `<tr><td>${i + 1}</td><td class="nw">${ACT.fmtRange(a.date_from, a.date_to)}</td><td>${esc(a.title)}${a.status !== "published" ? " <i>(waiting)</i>" : ""}</td><td>${esc(a.category)}</td><td>${esc(a.venue)}</td></tr>`).join("")}</tbody>
      </table>
      <h3 class="${brk ? "pb" : ""}">Details of activities</h3>`}

      ${acts.map((a, i) => `
      <section class="act${brk && i > 0 ? " pb" : ""}">
        <h4>${single ? "" : `${i + 1}. `}${esc(a.title)}</h4>
        <table class="kv">
          ${row("Type", a.category)}${row("Date", ACT.fmtRange(a.date_from, a.date_to))}${row("Venue", a.venue)}
          ${row("Organised by", a.organised_by)}${row("Resource person", a.resource_person)}${row("Audience", a.audience)}
          ${row("Participants", people(a))}${row("Coordinator", a.coordinator)}
        </table>
        <p class="desc">${esc(a.description)}</p>
        ${a.outcome ? `<p class="desc"><b>Outcome:</b> ${esc(a.outcome)}</p>` : ""}
        ${(a.winners || []).length ? `<p class="sub">Prize winners</p>
          <table class="grid"><thead><tr><th>S.No</th><th>Student</th><th>Class</th><th>Roll no.</th><th>Event</th><th>Prize</th></tr></thead>
          <tbody>${a.winners.map((w, j) => `<tr><td>${j + 1}</td><td>${esc(w.student_name)}</td><td>${esc(w.class)}</td><td>${esc(w.roll_no)}</td><td>${esc(w.event)}</td><td><b>${esc(w.prize)}</b></td></tr>`).join("")}</tbody></table>` : ""}
        ${nPhotos && (a.photos || []).length ? `<div class="photos">${a.photos.slice(0, nPhotos).map(ph => `<figure><img src="${ACT.photoUrl(ph.path)}" alt="">${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}
      </section>`).join("")}

      ${sign ? `<div class="sign">
        <div><span></span>${single ? "Activity Coordinator" : "Prepared by"}</div>
        <div><span></span>HOD, Computer Engineering</div>
        <div><span></span>Principal</div>
      </div>` : ""}
      <p class="foot">Generated on ${generated} by ${esc(me.staff.name)} · ${acts.length} activit${acts.length === 1 ? "y" : "ies"}</p>
    </div>`;
  };
  ["o-photos", "o-break", "o-sign"].forEach(id => document.getElementById(id).addEventListener("change", render));
  if (single) { document.getElementById("o-photos").value = "8"; }
  document.getElementById("print").onclick = () => window.print();
  render();
})();
