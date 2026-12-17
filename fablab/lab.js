/* Renders one Fab Lab division page from LABS[<body data-lab>] */
(function () {
  const id = document.body.dataset.lab;
  const L = (window.LABS || {})[id];
  const root = document.getElementById("lab");
  if (!L || !root) return;
  const F = "../fablab/";
  document.title = `${L.title} · Fab Lab · Computer Department`;

  const codeBlock = (c) => `<div class="codebox"><button class="copy" type="button">Copy</button><pre><code>${esc(c)}</code></pre></div>`;

  root.innerHTML = `
  <section class="hero">
    <div class="wrap">
      <span class="eyebrow"><a href="${F}" style="color:inherit">Fab Lab</a> · CDIET · Division</span>
      <h1><span aria-hidden="true">${L.icon}</span> ${esc(L.title)}</h1>
      <p class="lead">${esc(L.intro)}</p>
      <div class="btn-row">
        ${id === "cloud" ? `<a class="btn btn-primary" href="${F}demo-cloud.html">▶ Demo session</a>` : ""}
        <a class="btn ${id === "cloud" ? "btn-ghost" : "btn-primary"}" href="#tools">Tools &amp; how to use them</a>
        <a class="btn btn-ghost" href="#exercises">Lab exercises</a>
        <a class="btn btn-ghost" href="${F}lms.html">LMS &amp; lab platform</a>
      </div>
    </div>
  </section>

  <section class="block"><div class="wrap">
    <div class="grid grid-2">
      <div class="card"><h3>🎯 By the end, students can</h3><ul class="small" style="padding-left:1.2em;margin:0">${L.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
      <div class="card"><h3>⚠️ Lab rules</h3><ul class="small" style="padding-left:1.2em;margin:0">${L.rules.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
    </div>
  </div></section>

  <section class="block" id="path"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Learning path</span><h2>${L.modules.length} units, from basics to projects</h2></div>
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>Unit</th><th>What we cover</th><th>Practical</th></tr></thead>
      <tbody>${L.modules.map((m, i) => `<tr><td>${i + 1}</td><td><b>${esc(m[0])}</b></td><td>${esc(m[1])}</td><td>${esc(m[2])}</td></tr>`).join("")}</tbody>
    </table></div>
  </div></section>

  <section class="block" id="tools"><div class="wrap">
    <div class="section-head"><span class="eyebrow">Tools</span><h2>${L.tools.length} tools — what they are for and how to start</h2>
      <p class="muted small">Tools marked <span class="tag extra">Added</span> are extra tools beyond the framework PDF. Commands are for Ubuntu/Debian unless noted.</p></div>
    <div class="grid grid-2 tools">${L.tools.map(t => `
      <article class="card tool">
        <div class="tool-head"><h3>${esc(t.name)}</h3>${t.extra ? `<span class="tag extra">Added</span>` : ""}</div>
        <p class="small muted" style="margin:0 0 8px">${esc(t.use)} · <b>${esc(t.lic)}</b></p>
        <ol class="small steps-ol">${t.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
        ${t.cmd ? codeBlock(t.cmd) : ""}
      </article>`).join("")}</div>
  </div></section>

  <section class="block" id="exercises"><div class="wrap">
    <div class="grid grid-2">
      <div><div class="section-head"><span class="eyebrow">Practice</span><h2>Lab exercises</h2></div>
        <ol class="ex">${L.exercises.map(e => `<li>${/^DEMO SESSION/.test(e) ? `<a href="${F}demo-cloud.html"><b>${esc(e)}</b></a>` : esc(e)}</li>`).join("")}</ol></div>
      <div><div class="section-head"><span class="eyebrow">Build</span><h2>Mini-project ideas</h2></div>
        <ul class="ex">${L.projects.map(e => `<li>${esc(e)}</li>`).join("")}</ul>
        <div class="card" style="margin-top:16px">
          <h3>📊 How every task is assessed</h3>
          <div class="table-wrap"><table><tbody>
            <tr><td>Working output / demo</td><td>40%</td></tr>
            <tr><td>Documentation (README, screenshots, steps)</td><td>20%</td></tr>
            <tr><td>Git usage (regular, meaningful commits)</td><td>15%</td></tr>
            <tr><td>Viva — can explain what and why</td><td>15%</td></tr>
            <tr><td>Teamwork, log book, lab discipline</td><td>10%</td></tr>
          </tbody></table></div>
        </div>
      </div>
    </div>
  </div></section>`;

  root.addEventListener("click", (e) => {
    const b = e.target.closest(".copy"); if (!b) return;
    const txt = b.nextElementSibling.innerText;
    const done = () => { b.textContent = "Copied ✓"; setTimeout(() => (b.textContent = "Copy"), 1500); };
    try { navigator.clipboard.writeText(txt).then(done, () => {}); } catch (err) { /* clipboard unavailable */ }
  });
})();
