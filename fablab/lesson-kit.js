/*
 * Lesson kit — shared building blocks for the colourful "full" Fab Lab lessons.
 * Load after course-<lab>.js and before the lesson files and lab.js.
 *
 *   LK.add("ai", 1, 0, { …lesson… })   → attaches to Unit 2, Lesson 1 (0-based indexes)
 *   LK.flow([...]), LK.cycle([...]), LK.layers([...]), LK.vs(a, b), LK.timeline([...]),
 *   LK.stats([...]), LK.tree(q, [...]), LK.cheat([...]), LK.cards([...]), LK.out(title, text)
 *   LK.game("classify" | "order", cfg)  → reusable mini-games
 */
(function () {
  const C = { p: "#6d28d9", t: "#0891b2", k: "#db2777", o: "#ea580c", g: "#16a34a", b: "#2563eb", y: "#ca8a04", n: "#1f2d4d", r: "#dc2626" };
  const PAL = [C.p, C.t, C.k, C.o, C.g, C.b, C.y, C.n];
  const col = (c, i) => C[c] || c || PAL[i % PAL.length];
  const h = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const LK = {
    C, h,
    add(lab, ui, li, full) {
      const c = (window.COURSES || {})[lab];
      if (c && c.units[ui] && c.units[ui].lessons[li]) c.units[ui].lessons[li].full = full;
    },
    // Concept cards: [icon, title, meaning, colour, example]
    cards: (arr) => arr.map(([icon, t, d, color, eg], i) => ({ icon, t, d, color: col(color, i), eg })),
    // Linear flowchart: [icon, html, colour] — first/last become rounded start/end
    flow: (nodes) => `<div class="flow">${nodes.map(([i, t, c], n) => (n ? `<span class="fa" aria-hidden="true">➜</span>` : "") +
      `<div class="fn${n === 0 ? " start" : n === nodes.length - 1 ? " end" : ""}" style="--nc:${col(c, n)}; --i:${n}"><span class="fi" aria-hidden="true">${i}</span>${t}</div>`).join("")}</div>`,
    // Repeating cycle (loop) — numbered steps with a return arrow
    cycle: (nodes, centre) => `<div class="lk-cycle">${centre ? `<div class="lk-cyc-c">${centre}</div>` : ""}<ol>${nodes.map(([i, t, c], n) =>
      `<li style="--nc:${col(c, n)}; --i:${n}"><span class="fi" aria-hidden="true">${i}</span><span>${t}</span></li>`).join("")}</ol><p class="lk-cyc-back" aria-hidden="true">↺ repeat</p></div>`,
    // Stacked layers (top → bottom): [title, detail, colour]
    layers: (arr) => `<div class="lk-layers">${arr.map(([t, d, c], i) => `<div style="--nc:${col(c, i)}; --i:${i}"><b>${t}</b><span>${d}</span></div>`).join("")}</div>`,
    // Side-by-side comparison: {title, icon, colour, points[]}
    vs: (a, b) => `<div class="lk-vs">${[a, b].map((x, i) => `<div style="--nc:${col(x.color, i)}"><p class="lk-vs-h"><span aria-hidden="true">${x.icon || ""}</span> ${x.title}</p><ul>${x.points.map(p => `<li>${p}</li>`).join("")}</ul></div>`).join(`<span class="lk-vs-mid" aria-hidden="true">VS</span>`)}</div>`,
    // Timeline: [year/label, text, colour]
    timeline: (arr) => `<ol class="lk-tl">${arr.map(([y, t, c], i) => `<li style="--nc:${col(c, i)}; --i:${i}"><b>${y}</b><span>${t}</span></li>`).join("")}</ol>`,
    // Big number tiles: [value, label, colour]
    stats: (arr) => `<div class="lk-stats">${arr.map(([v, l, c], i) => `<div style="--nc:${col(c, i)}; --i:${i}"><b>${v}</b><span>${l}</span></div>`).join("")}</div>`,
    // Decision tree: question + [[condition, answer, colour]]
    tree: (q, kids) => `<div class="dtree"><div class="dt-q">❓ ${q}</div><div class="dt-kids">${kids.map(([cond, ans, c], i) =>
      `<div class="dt-k" style="--nc:${col(c, i)}; --i:${i}"><i>${cond}</i><b>${ans}</b></div>`).join("")}</div></div>`,
    // Cheat cards: [code, meaning, colour]
    cheat: (arr) => `<div class="cheat">${arr.map(([c, d, k], i) => `<div style="--cc:${col(k, i)}"><code>${h(c)}</code><span>${d}</span></div>`).join("")}</div>`,
    // Terminal-style output box
    out: (title, text) => `<div class="fl-out"><span>${title}</span><pre>${h(text)}</pre></div>`,
    // Reusable mini-games
    game: (name, cfg) => `<div class="wdg" data-widget="${name}" data-cfg="${h(JSON.stringify(cfg))}"></div>`
  };
  window.LK = LK;

  // ── Reusable widgets ───────────────────────────────────────────
  const W = (window.FL_WIDGETS = window.FL_WIDGETS || {});
  const cfgOf = (el) => { try { return JSON.parse(el.dataset.cfg || "{}"); } catch (e) { return {}; } };
  // stable shuffle so the order is mixed but the same for everyone
  const mix = (arr) => arr.map((x, i) => [x, (i * 7919 + 13) % 101]).sort((a, b) => a[1] - b[1]).map(x => x[0]);

  // classify: {title, options[], items:[[text, answer]], why:{option: reason}}
  W.classify = (el) => {
    const c = cfgOf(el); let i = 0, score = 0;
    const show = () => {
      if (i >= c.items.length) {
        el.innerHTML = `<h5>${h(c.title || "Sort it")}</h5><p class="scen">🏁 Done! You scored ${score} / ${c.items.length}. ${score === c.items.length ? "Perfect! 🎉" : "Try again to get all right."}</p><button type="button" class="btn btn-ghost" data-again>Play again</button>`;
        return;
      }
      el.innerHTML = `<h5>${h(c.title || "Sort it")} <span class="score">— ${i + 1} of ${c.items.length} · score ${score}</span></h5>
        <p class="scen">${h(c.items[i][0])}</p><div class="opts">${c.options.map(o => `<button type="button" data-o="${h(o)}">${h(o)}</button>`).join("")}</div><p class="hint" aria-live="polite"></p>`;
    };
    el.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-again]")) { i = 0; score = 0; show(); return; }
      const b = ev.target.closest("button[data-o]"); if (!b || b.disabled) return;
      const ans = c.items[i][1], ok = b.dataset.o === ans;
      el.querySelectorAll("button[data-o]").forEach(x => { x.disabled = true; if (x.dataset.o === ans) x.classList.add("ok"); });
      if (ok) score++; else b.classList.add("bad");
      const why = (c.items[i][2]) || (c.why || {})[ans] || "";
      el.querySelector(".hint").textContent = (ok ? "✅ Correct! " : `❌ Answer: ${ans}. `) + why;
      setTimeout(() => { i++; show(); }, ok ? 1300 : 2300);
    });
    show();
  };

  // order: {title, steps[] (in the correct order)}
  W.order = (el) => {
    const c = cfgOf(el); let next = 0;
    const left = mix(c.steps.map((s, i) => ({ s, i })));
    const draw = (msg) => {
      el.innerHTML = `<h5>${h(c.title || "Put the steps in order")}</h5>
        <p class="hint" style="margin-top:0">Click the steps in the correct order.</p>
        <ol class="lk-ord-done">${c.steps.slice(0, next).map(s => `<li>${h(s)}</li>`).join("")}</ol>
        ${next < c.steps.length ? `<div class="lk-ord-left">${left.filter(x => x.i >= next).map(x => `<button type="button" data-i="${x.i}">${h(x.s)}</button>`).join("")}</div>`
        : `<p class="scen">🏁 All ${c.steps.length} steps in order — well done! <button type="button" class="btn btn-ghost" data-again>Again</button></p>`}
        <p class="hint" aria-live="polite">${msg || ""}</p>`;
    };
    el.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-again]")) { next = 0; draw(); return; }
      const b = ev.target.closest("button[data-i]"); if (!b) return;
      if (+b.dataset.i === next) { next++; draw("✅ Yes!"); }
      else { b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 600); el.querySelector(".hint").textContent = "❌ Not yet — think what must happen first."; }
    });
    draw();
  };
})();
