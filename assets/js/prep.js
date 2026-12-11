/* Renders the preparation guide from PREP + PREP_DEEP */
(function () {
  const topics = window.PREP || [];
  const deep = window.PREP_DEEP || {};
  const KEY = "rkmpc-prep-done";
  const done = new Set(store.get(KEY, []));

  const qaBlock = (items, cls) => items.map(x => `
    <details class="qa ${cls || ""}">
      <summary>${esc(x.q)}</summary>
      <div class="ans"><p>${esc(x.a)}</p></div>
    </details>`).join("");

  const deepBlock = (t, d) => {
    if (!d) return "";
    return `
      <h4>Understand it</h4>
      <div class="wwwh">
        <div><b>What?</b>${esc(d.what)}</div>
        <div><b>Why?</b>${esc(d.why)}</div>
        <div><b>Where?</b>${esc(d.where)}</div>
        <div><b>How?</b>${esc(d.how)}</div>
      </div>`;
  };

  const casesBlock = (d) => (d && d.cases && d.cases.length) ? d.cases.map(c => `
      <div class="case">
        <h5>${esc(c.title)}</h5>
        <p>${esc(c.text)}</p>
        <div class="lesson">Lesson: ${esc(c.lesson)}</div>
      </div>`).join("") : `<p class="muted">—</p>`;

  const html = topics.map((t, i) => {
    const d = deep[t.id];
    const n = String(i + 1).padStart(2, "0");
    const tabs = [
      ["notes", "Key notes"],
      ["cases", `Real-world cases${d && d.cases ? ` (${d.cases.length})` : ""}`],
      ["think", `Think like an analyst${d && d.think ? ` (${d.think.length})` : ""}`],
      ["qa", `Interview Q&A (${t.qa.length})`]
    ];
    return `
    <section class="topic" id="${t.id}" data-search="${esc((t.title + " " + t.summary).toLowerCase())}">
      <div class="topic-head">
        <div>
          <span class="topic-num">${n}</span>
          <span class="tag ${t.group === "extra" ? "extra" : ""}">${t.group === "extra" ? "Also prepare" : "Pre-placement topic"}</span>
          <h3>${esc(t.title)}</h3>
        </div>
        <label class="check${done.has(t.id) ? " on" : ""}">
          <input type="checkbox" data-id="${t.id}" ${done.has(t.id) ? "checked" : ""}> Done
        </label>
      </div>
      <p class="summary">${t.summary}</p>
      ${deepBlock(t, d)}
      <div class="tabs" role="tablist">
        ${tabs.map(([k, l], j) => `<button role="tab" data-tab="${k}" aria-selected="${j === 0}">${l}</button>`).join("")}
      </div>
      <div class="tabpanel" data-panel="notes">${t.body}</div>
      <div class="tabpanel" data-panel="cases" hidden>${casesBlock(d)}</div>
      <div class="tabpanel" data-panel="think" hidden>
        <p class="small muted">Try answering each scenario yourself before opening the reasoning.</p>
        ${d && d.think ? qaBlock(d.think, "think") : ""}
      </div>
      <div class="tabpanel" data-panel="qa" hidden>${qaBlock(t.qa)}</div>
    </section>`;
  }).join("");
  document.getElementById("topics").innerHTML = html;

  // Tabs
  document.querySelectorAll(".topic .tabs").forEach(bar => {
    bar.addEventListener("click", e => {
      const btn = e.target.closest("button[data-tab]");
      if (!btn) return;
      const sec = bar.closest(".topic");
      bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", String(b === btn)));
      sec.querySelectorAll(".tabpanel").forEach(p => { p.hidden = p.dataset.panel !== btn.dataset.tab; });
    });
  });

  // TOC
  const tocItem = (t) => `<a href="#${t.id}" data-id="${t.id}" class="${done.has(t.id) ? "done" : ""}"><span class="dot"></span>${esc(t.title)}</a>`;
  document.getElementById("toc-core").innerHTML = topics.filter(t => t.group === "core").map(tocItem).join("");
  document.getElementById("toc-extra").innerHTML = topics.filter(t => t.group === "extra").map(tocItem).join("");

  // Progress
  const updateProgress = () => {
    const n = topics.filter(t => done.has(t.id)).length;
    document.getElementById("prog-label").textContent = `${n} of ${topics.length} topics done`;
    document.getElementById("prog-bar").style.width = (topics.length ? (n / topics.length) * 100 : 0) + "%";
  };
  updateProgress();

  document.getElementById("topics").addEventListener("change", e => {
    const cb = e.target.closest("input[type=checkbox][data-id]");
    if (!cb) return;
    const id = cb.dataset.id;
    cb.checked ? done.add(id) : done.delete(id);
    cb.closest(".check").classList.toggle("on", cb.checked);
    document.querySelectorAll(`.toc a[data-id="${id}"]`).forEach(a => a.classList.toggle("done", cb.checked));
    store.set(KEY, [...done]);
    updateProgress();
  });

  // Search filter
  document.getElementById("filter").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll(".topic[data-search]").forEach(sec => {
      const match = !q || sec.dataset.search.includes(q) || sec.textContent.toLowerCase().includes(q);
      sec.style.display = match ? "" : "none";
      const link = document.querySelector(`.toc a[data-id="${sec.id}"]`);
      if (link) link.style.display = match ? "" : "none";
    });
  });

  // Plan
  document.getElementById("plan-list").innerHTML = (window.PREP_PLAN || [])
    .map(([d, t]) => `<li><b>${esc(d)}</b><span>${esc(t)}</span></li>`).join("");

  // Print: show every tab and open every answer
  window.addEventListener("beforeprint", () => {
    document.querySelectorAll(".tabpanel").forEach(p => { p.dataset.wasHidden = p.hidden ? "1" : ""; p.hidden = false; });
    document.querySelectorAll("details").forEach(d => { d.dataset.wasOpen = d.open ? "1" : ""; d.open = true; });
  });
  window.addEventListener("afterprint", () => {
    document.querySelectorAll(".tabpanel").forEach(p => { p.hidden = p.dataset.wasHidden === "1"; });
    document.querySelectorAll("details").forEach(d => { d.open = d.dataset.wasOpen === "1"; });
  });
})();
