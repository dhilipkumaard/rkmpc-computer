/* Fab Lab course page — renders COURSES[<body data-lab>] like an online course */
(function () {
  const id = document.body.dataset.lab;
  const C = (window.COURSES || {})[id];
  const root = document.getElementById("lab");
  if (!C || !root) return;
  const F = "../fablab/";
  document.title = `${C.title} · Fab Lab Course · Computer Department`;

  const KEY = `fablab-${id}-done`;
  const done = new Set(store.get(KEY, []));
  const lessons = [];
  C.units.forEach((u, ui) => u.lessons.forEach((l, li) => lessons.push({ key: `${ui + 1}.${li + 1}`, ui, li, l })));
  const totalMin = lessons.reduce((n, x) => n + x.l.min, 0);
  const cats = [...new Set(C.tools.map(t => t.cat))];
  const code = (c) => `<div class="codebox"><button class="copy" type="button">Copy</button><pre><code>${esc(c)}</code></pre></div>`;
  const list = (arr, tag = "ol") => arr && arr.length ? `<${tag} class="small steps-ol">${arr.map(s => `<li>${esc(s)}</li>`).join("")}</${tag}>` : "";
  const isDemo = (ui, li) => C.demo && C.demo.unit === ui && C.demo.lesson === li;

  // Official tool logos + links (fablab/tool-meta.js)
  const TM = window.TOOL_META || {};
  const logo = (name, cls = "tl") => {
    const m = TM[name]; if (!m) return "";
    if (m.icons) return `<span class="${cls}">${m.icons.map(f => `<img src="${F}icons/${f}" alt="" loading="lazy">`).join("")}</span>`;
    return `<span class="${cls} tl-tile" style="--tc:${m.color}">${esc(m.tile)}</span>`;
  };
  const toolLinks = (name) => {
    const m = TM[name]; if (!m) return "";
    return `<div class="tg-links">${m.links.map(([l, u], i) => `<a class="tg-link${i === 0 ? " main" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${i === 0 ? "🌐" : "📘"} ${esc(l)} <span aria-hidden="true">↗</span></a>`).join("")}</div>`;
  };

  // Full (detailed) lesson — used when a lesson has a `full` object; HTML in these fields is authored by us.
  const vis = (f, at) => (f.visuals || []).filter(v => (v.after || "concepts") === at).map(v => `
      <div class="fl-sec fl-vis fx">${v.title ? `<h4>${v.title}</h4>` : ""}${v.html}${v.caption ? `<p class="fl-cap">${v.caption}</p>` : ""}</div>`).join("");
  const fullHTML = (key, ui, li, l, f) => `
    <div class="fl-full">
      ${f.hero ? `<div class="fl-hero fx" style="--hc:${f.hero.color || "#6d28d9"}">
        <div class="fh-icon" aria-hidden="true">${f.hero.icon}</div>
        <div class="fh-body"><p class="fh-tag">${f.hero.tag || "In this lesson"}</p><p class="fh-line">${f.hero.line}</p>
          <ul class="fh-chips">${f.hero.learn.map((x, i) => `<li style="--d:${i * 70}ms">${x}</li>`).join("")}</ul>
          <p class="fh-meta"><span>⏱ ${l.min} min</span><span>🎯 ${f.hero.level || "Beginner"}</span>${(f.tools || []).length ? `<span class="fh-tools">${f.tools.map(t => logo(t, "tl tl-sm")).join("")}</span>` : ""}</p></div>
      </div>` : ""}
      <div class="fl-sec fx"><h4>📖 Understand</h4>${f.explain.map(p => `<p>${p}</p>`).join("")}</div>
      ${f.concepts ? `<div class="fl-sec fx"><h4>🧱 Fundamentals</h4><div class="fl-concepts">${f.concepts.map((c, i) => `
        <div class="fc" style="--cc:${c.color}; --d:${i * 60}ms"><span class="fc-i" aria-hidden="true">${c.icon}</span><b>${c.t}</b><p>${c.d}</p>${c.eg ? `<p class="fc-eg">${c.eg}</p>` : ""}</div>`).join("")}</div></div>` : ""}
      ${vis(f, "concepts")}
      ${f.diagram ? `<div class="fl-sec fl-diagram fx">${f.diagram}</div>` : ""}
      ${(f.facts || []).length ? `<div class="fl-facts fx">${f.facts.map((x, i) => `<div class="fl-fact" style="--fcol:${["#0891b2", "#db2777", "#ca8a04", "#16a34a"][i % 4]}"><b>💡 Did you know?</b> ${x}</div>`).join("")}</div>` : ""}
      ${f.terms ? `<div class="fl-sec fx"><h4>📒 Glossary <span class="muted small">— tap a card to see the meaning</span></h4><div class="fl-gloss">${f.terms.map(([t, m, ic], i) => `
        <button type="button" class="gc" aria-pressed="false" style="--gcol:${["#6d28d9", "#0891b2", "#db2777", "#ea580c", "#16a34a", "#2563eb", "#ca8a04"][i % 7]}"><span class="gc-in"><span class="gc-f"><span aria-hidden="true">${ic || "🔤"}</span>${esc(t)}</span><span class="gc-b">${esc(m)}</span></span></button>`).join("")}</div></div>` : ""}
      ${(f.tools || []).length ? `<div class="fl-sec fx"><h4>🧰 Tools in this lesson</h4><div class="fl-tools">${f.tools.map(t => `<div class="fl-tool">${logo(t)}<div><b>${esc(t)}</b>${toolLinks(t)}</div></div>`).join("")}</div></div>` : ""}
      ${f.dataset ? `<div class="fl-sec fl-data fx"><h4>📁 Dataset for this lesson <span class="muted small">(sample data made for practice)</span></h4><ul>${f.dataset.map(([n, d, h]) => `<li>${h ? `<a href="${h}" download>⬇ ${esc(n)}</a>` : `<b>${esc(n)}</b>`} — ${esc(d)}</li>`).join("")}</ul></div>` : ""}
      <div class="fl-sec fx"><h4>🛠️ Step by step</h4>
        <ol class="fl-steps">${f.steps.map(s => `<li><div class="fs-do">${s.do}</div>${s.cmd ? code(s.cmd) : ""}<div class="fs-see"><span>👀 You should see</span>${s.see}</div></li>`).join("")}</ol>
        ${isDemo(ui, li) ? `<a class="btn btn-primary" href="${C.demo.href}">▶ Open the full demo session</a>` : ""}</div>
      ${vis(f, "steps")}
      <div class="fl-sec fl-example fx"><h4>💡 Worked example — ${esc(f.example.title)}</h4>${code(f.example.code)}
        ${f.example.output ? `<div class="fl-out"><span>${esc(f.example.outputLabel || "Output")}</span><pre>${esc(f.example.output)}</pre></div>` : ""}
        ${(f.example.images || []).map(([src, cap]) => `<figure class="fl-img"><img src="${src}" alt="${esc(cap)}" ><figcaption>${esc(cap)}</figcaption></figure>`).join("")}
        ${f.example.note ? `<p class="fl-note">${f.example.note}</p>` : ""}</div>
      ${vis(f, "example")}
      <div class="fl-sec fx"><h4>⚠️ Common mistakes and fixes</h4>
        <div class="fl-mistakes">${f.mistakes.map(([p, s]) => `<div><code>${esc(p)}</code><p>${esc(s)}</p></div>`).join("")}</div></div>
      <div class="fl-sec fl-practice fx"><h4>✍️ Practice task</h4><p>${f.practice}</p></div>
      <div class="fl-sec fx"><h4>❓ Quick quiz</h4>
        ${f.quiz.map((q, qi) => `<div class="fl-q" data-a="${q.a}"><p><b>Q${qi + 1}.</b> ${esc(q.q)}</p>
          <div class="fl-opts">${q.o.map((o, oi) => `<button type="button" data-i="${oi}">${esc(o)}</button>`).join("")}</div>
          <p class="fl-why" hidden>${esc(q.why)}</p></div>`).join("")}</div>
      ${f.links ? `<div class="fl-sec fx"><h4>🔗 Learn more (free)</h4><ul class="fl-links">${f.links.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join("")}</ul></div>` : ""}
      <label class="check${done.has(key) ? " on" : ""}"><input type="checkbox" data-key="${key}" ${done.has(key) ? "checked" : ""}> Mark lesson complete</label>
    </div>`;

  const lessonHTML = (x) => {
    const { key, ui, li, l } = x;
    const head = `
    <details class="lesson-item${done.has(key) ? " is-done" : ""}${l.full ? " is-full" : ""}" id="l-${key.replace(".", "-")}">
      <summary>
        <span class="l-num">${key}</span>
        <span class="l-title">${esc(l.t)}${l.full ? ` <span class="l-full-tag">Full lesson</span>` : ""}</span>
        <span class="l-min">⏱ ${l.min} min</span>
        <span class="l-tick" aria-hidden="true">✓</span>
      </summary>`;
    if (l.full) return head + `<div class="l-body">${fullHTML(key, ui, li, l, l.full)}</div></details>`;
    return head + `
      <div class="l-body">
        <div class="l-sec"><b>📖 Learn</b><p>${esc(l.learn)}</p></div>
        <div class="l-sec"><b>🛠️ Do</b>${list(l.do)}
          ${isDemo(ui, li) ? `<a class="btn btn-primary" href="${C.demo.href}">▶ Open the full demo session</a>` : ""}</div>
        <div class="l-sec"><b>❓ Check yourself</b><p>${esc(l.q)}</p>
          <button class="btn btn-ghost reveal" type="button">Show answer</button><p class="answer" hidden>✅ ${esc(l.a)}</p></div>
        <label class="check${done.has(key) ? " on" : ""}"><input type="checkbox" data-key="${key}" ${done.has(key) ? "checked" : ""}> Mark lesson complete</label>
      </div>
    </details>`;
  };

  const toolHTML = (t, i) => `
    <details class="tool-guide" data-cat="${esc(t.cat)}" data-search="${esc((t.name + " " + t.what + " " + t.cat).toLowerCase())}">
      <summary>
        ${logo(t.name, "tl tg-logo") || `<span class="tl tg-logo tl-tile" style="--tc:#64748b">${esc(t.name.slice(0, 2))}</span>`}
        <span class="tg-name">${esc(t.name)}</span>
        <span class="tg-what">${esc(t.what)}</span>
        <span class="tg-tags"><span class="tag">${esc(t.cat)}</span>${t.extra ? `<span class="tag extra">Added</span>` : ""}</span>
      </summary>
      <div class="tg-body">
        ${toolLinks(t.name)}
        <p class="small muted">Licence / cost: <b>${esc(t.lic)}</b></p>
        <div class="tg-steps">
          <div><h5>① Install</h5>${list(t.install && t.install.steps)}${t.install && t.install.cmd ? code(t.install.cmd) : ""}</div>
          <div><h5>② Configure</h5>${list(t.config && t.config.steps)}${t.config && t.config.cmd ? code(t.config.cmd) : ""}${!t.config ? `<p class="small muted">No configuration needed.</p>` : ""}</div>
          <div><h5>③ Use</h5>${list(t.use && t.use.steps)}${t.use && t.use.cmd ? code(t.use.cmd) : ""}</div>
          <div><h5>④ Check it works</h5><p class="small">${esc(t.verify || "")}</p></div>
          ${t.fix && t.fix.length ? `<div><h5>⑤ If something goes wrong</h5><div class="table-wrap"><table><tbody>${t.fix.map(f => `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td></tr>`).join("")}</tbody></table></div></div>` : ""}
        </div>
      </div>
    </details>`;

  const lvl = { Beginner: "badge-done", Intermediate: "badge-tbc", Advanced: "badge-up" };
  const problemHTML = (p, i) => `
    <article class="card problem" data-level="${p.level}">
      <div class="tool-head"><span class="topic-num">PS-${C.code.split("-")[1]}-${String(i + 1).padStart(2, "0")}</span><span class="badge ${lvl[p.level] || ""}">${esc(p.level)}</span></div>
      <h3>${esc(p.t)}</h3>
      <p class="small"><b>🇮🇳 The problem:</b> ${esc(p.ctx)}</p>
      <p class="small"><b>🛠️ Build:</b> ${esc(p.build)}</p>
      <p class="small"><b>📊 Data / hardware:</b> ${esc(p.data)}</p>
      <p class="small" style="margin:0"><b>🧰 Tools:</b> ${esc(p.tools)}</p>
    </article>`;

  root.innerHTML = `
  <section class="hero course-hero">
    <div class="wrap">
      <span class="eyebrow"><a href="${F}" style="color:inherit">Fab Lab</a> · CDIET · Course ${esc(C.code)}</span>
      <h1><span aria-hidden="true">${C.icon}</span> ${esc(C.title)}</h1>
      <p class="lead">${esc(C.intro)}</p>
      <div class="meta-row">
        <span>📚 ${C.units.length} units</span><span>🎬 ${lessons.length} lessons</span><span>⏱️ ~${Math.round(totalMin / 60)} hours</span>
        <span>🧰 ${C.tools.length} tool guides</span><span>🇮🇳 ${C.problems.length} problem statements</span>
      </div>
      <div class="course-progress">
        <div class="small"><b id="cp-label"></b></div>
        <div class="progress"><i id="cp-bar"></i></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="continue" type="button">▶ Start learning</button>
        ${C.demo ? `<a class="btn btn-ghost" href="${C.demo.href}">Demo session</a>` : ""}
      </div>
    </div>
  </section>

  <nav class="course-tabs" aria-label="Course sections"><div class="wrap">
    <a href="#course" data-tab="course">📚 Course</a>
    <a href="#tools" data-tab="tools">🧰 Tools &amp; setup</a>
    <a href="#problems" data-tab="problems">🇮🇳 Problem statements</a>
    <a href="#about" data-tab="about">📋 About &amp; assessment</a>
  </div></nav>

  <section class="block tabsec" data-sec="course"><div class="wrap course-layout">
    <aside class="toc course-toc">${C.units.map((u, ui) => `<a href="#u-${ui + 1}" data-unit="${ui}"><span class="dot"></span><span><b>Unit ${ui + 1}</b> ${esc(u.t)}</span><span class="u-count"></span></a>`).join("")}</aside>
    <div>${C.units.map((u, ui) => `
      <section class="unit" id="u-${ui + 1}">
        <div class="unit-head"><span class="topic-num">UNIT ${ui + 1}</span><h2>${esc(u.t)}</h2><span class="u-count small muted" data-unit="${ui}"></span></div>
        ${lessons.filter(x => x.ui === ui).map(lessonHTML).join("")}
      </section>`).join("")}</div>
  </div></section>

  <section class="block tabsec" data-sec="tools" hidden><div class="wrap">
    <div class="section-head"><span class="eyebrow">Tools &amp; setup</span><h2>${C.tools.length} tools — install, configure, use, check, fix</h2>
      <p class="muted small">Click a tool to open its guide. <span class="tag extra">Added</span> = extra tools beyond the framework PDF. Commands are for Ubuntu/Debian unless noted. Version numbers change — if a command fails, check the tool's official documentation.</p></div>
    <div class="toolbar"><input id="tool-q" type="search" placeholder="Search tools…" aria-label="Search tools"></div>
    <div class="chips" id="tool-cats"><button data-c="all" aria-pressed="true">All</button>${cats.map(c => `<button data-c="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>
    <div id="tool-list">${C.tools.map(toolHTML).join("")}</div>
  </div></section>

  <section class="block tabsec" data-sec="problems" hidden><div class="wrap">
    <div class="section-head"><span class="eyebrow">Projects</span><h2>Problem statements from India</h2>
      <p class="muted small">Pick one per team for the end-of-course project. Collect data only with permission, and never use real personal data without consent.</p></div>
    <div class="chips" id="lvl"><button data-l="all" aria-pressed="true">All levels</button><button data-l="Beginner" aria-pressed="false">Beginner</button><button data-l="Intermediate" aria-pressed="false">Intermediate</button><button data-l="Advanced" aria-pressed="false">Advanced</button></div>
    <div class="grid grid-2" id="plist">${C.problems.map(problemHTML).join("")}</div>
  </div></section>

  <section class="block tabsec" data-sec="about" hidden><div class="wrap">
    <div class="grid grid-2">
      <div class="card"><h3>🎯 By the end, students can</h3><ul class="small" style="padding-left:1.2em;margin:0">${C.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
        <p class="small" style="margin-top:12px"><b>Before you start:</b> ${esc(C.prereq)}</p></div>
      <div class="card"><h3>⚠️ Lab rules</h3><ul class="small" style="padding-left:1.2em;margin:0">${C.rules.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
      <div class="card"><h3>👥 How sessions run</h3><ul class="small" style="padding-left:1.2em;margin:0">
        <li>Teams of 3–4 from the students present; roles rotate: Driver, Navigator, Tester, Scribe.</li>
        <li>Each team keeps one Git repository and a log book — whoever attends continues from the last commit.</li>
        <li>Every lesson ends with the 'Check yourself' question and a commit or screenshot as evidence.</li>
        <li>Final 3–4 sessions: team project from the Problem statements tab, with a demo day.</li></ul></div>
      <div class="card"><h3>📊 Assessment</h3><div class="table-wrap"><table><tbody>
        <tr><td>Lesson evidence (commits / screenshots / log book)</td><td>30%</td></tr>
        <tr><td>Unit check questions &amp; viva</td><td>20%</td></tr>
        <tr><td>Team project — working demo</td><td>30%</td></tr>
        <tr><td>Project documentation (README, diagram, BOM/costs)</td><td>10%</td></tr>
        <tr><td>Teamwork &amp; lab discipline</td><td>10%</td></tr></tbody></table></div></div>
    </div>
  </div></section>`;

  // ── Progress ─────────────────────────────────────
  const update = () => {
    const n = lessons.filter(x => done.has(x.key)).length;
    document.getElementById("cp-label").textContent = `Your progress: ${n} of ${lessons.length} lessons complete`;
    document.getElementById("cp-bar").style.width = `${(n / lessons.length) * 100}%`;
    C.units.forEach((u, ui) => {
      const k = lessons.filter(x => x.ui === ui), d = k.filter(x => done.has(x.key)).length;
      root.querySelectorAll(`.u-count[data-unit="${ui}"], .course-toc a[data-unit="${ui}"] .u-count`).forEach(e => (e.textContent = `${d}/${k.length}`));
      const a = root.querySelector(`.course-toc a[data-unit="${ui}"]`); if (a) a.classList.toggle("done", d === k.length);
    });
    const next = lessons.find(x => !done.has(x.key));
    const btn = document.getElementById("continue");
    btn.textContent = n === 0 ? "▶ Start learning" : next ? `▶ Continue: Lesson ${next.key}` : "🎉 Course complete — review";
    btn.dataset.target = next ? next.key : "1.1";
  };
  update();

  root.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-key]"); if (!cb) return;
    cb.checked ? done.add(cb.dataset.key) : done.delete(cb.dataset.key);
    cb.closest(".check").classList.toggle("on", cb.checked);
    cb.closest(".lesson-item").classList.toggle("is-done", cb.checked);
    store.set(KEY, [...done]); update();
  });

  // ── Tabs ─────────────────────────────────────────
  const show = (tab) => {
    if (!["course", "tools", "problems", "about"].includes(tab)) tab = "course";
    root.querySelectorAll(".tabsec").forEach(s => (s.hidden = s.dataset.sec !== tab));
    root.querySelectorAll(".course-tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
  };
  const fromHash = () => {
    const h = location.hash.slice(1);
    if (h.startsWith("u-") || h.startsWith("l-")) { show("course"); return; }
    show(h || "course");
  };
  window.addEventListener("hashchange", fromHash); fromHash();

  document.getElementById("continue").addEventListener("click", (e) => {
    show("course");
    const el = document.getElementById(`l-${e.currentTarget.dataset.target.replace(".", "-")}`);
    if (el) { el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  // ── Interactions ─────────────────────────────────
  root.addEventListener("click", (e) => {
    const r = e.target.closest(".reveal");
    if (r) { const a = r.nextElementSibling; a.hidden = !a.hidden; r.textContent = a.hidden ? "Show answer" : "Hide answer"; }
    const opt = e.target.closest(".fl-opts button");
    if (opt) {
      const box = opt.closest(".fl-q"), ans = +box.dataset.a;
      box.querySelectorAll(".fl-opts button").forEach((btn, i) => { btn.disabled = true; if (i === ans) btn.classList.add("ok"); });
      if (+opt.dataset.i !== ans) opt.classList.add("bad");
      const w = box.querySelector(".fl-why"); w.hidden = false;
      w.textContent = (+opt.dataset.i === ans ? "✅ Correct. " : "❌ Not quite. ") + w.textContent.replace(/^(✅ Correct\. |❌ Not quite\. )/, "");
    }
    const g = e.target.closest(".gc");
    if (g) { const on = g.getAttribute("aria-pressed") !== "true"; g.setAttribute("aria-pressed", String(on)); }
    const b = e.target.closest(".copy");
    if (b) {
      const txt = b.nextElementSibling.innerText;
      try { navigator.clipboard.writeText(txt).then(() => { b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = "Copy"), 1500); }, () => {}); } catch (err) { /* no clipboard */ }
    }
  });

  let cat = "all";
  const filterTools = () => {
    const q = (document.getElementById("tool-q").value || "").trim().toLowerCase();
    root.querySelectorAll(".tool-guide").forEach(t => {
      t.style.display = (cat === "all" || t.dataset.cat === cat) && (!q || t.dataset.search.includes(q)) ? "" : "none";
    });
  };
  document.getElementById("tool-q").addEventListener("input", filterTools);
  document.getElementById("tool-cats").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-c]"); if (!b) return;
    cat = b.dataset.c; root.querySelectorAll("#tool-cats button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); filterTools();
  });
  document.getElementById("lvl").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-l]"); if (!b) return;
    root.querySelectorAll("#lvl button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    root.querySelectorAll(".problem").forEach(p => (p.style.display = b.dataset.l === "all" || p.dataset.level === b.dataset.l ? "" : "none"));
  });

  // ── Interactive widgets (data-widget="name" → window.FL_WIDGETS[name](el)) ──
  root.querySelectorAll("[data-widget]").forEach(el => {
    const w = (window.FL_WIDGETS || {})[el.dataset.widget];
    if (w && !el.dataset.ready) { el.dataset.ready = "1"; try { w(el); } catch (err) { console.error(err); } }
  });

  // ── Reveal-on-scroll animation for lesson blocks ──
  const fx = root.querySelectorAll(".fx");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((ents) => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    fx.forEach(el => io.observe(el));
  } else fx.forEach(el => el.classList.add("in"));

  window.addEventListener("beforeprint", () => {
    fx.forEach(el => el.classList.add("in"));
    root.querySelectorAll(".tabsec").forEach(s => (s.hidden = false));
    root.querySelectorAll("details").forEach(d => (d.open = true));
    root.querySelectorAll(".answer, .fl-why").forEach(a => (a.hidden = false));
  });
})();
