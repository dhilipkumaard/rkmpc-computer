/* Renders the preparation modules (MODULES + DIAGRAMS) on prepare.html */
/* 10-day plan */
window.PREP_PLAN = [
  ["Day 1", "Networking basics (Networking Q&A page — sections 1 to 4), ports, TCP vs UDP, Nmap."],
  ["Day 2", "Networking Q&A sections 5 to 10. Security fundamentals (CIA, MFA). Common attacks."],
  ["Day 3", "SOC, SIEM, managed SOC, L1/L2/L3. Alerts & logs — learn the Windows Event IDs."],
  ["Day 4", "Wazuh and custom rules. If possible, install Wazuh in VirtualBox and see real alerts."],
  ["Day 5", "EDR/XDR, IDS/IPS, firewall/VPN, SOAR, DLP."],
  ["Day 6", "CVE, CWE, CVSS (decode 3 vectors from nvd.nist.gov), Nessus, vulnerability management."],
  ["Day 7", "MITRE ATT&CK (15 tactics), threat intelligence, email security & phishing analysis."],
  ["Day 8", "Incident response, the 3 playbooks — say them aloud. Linux and Windows commands."],
  ["Day 9", "NOC topics, cloud basics, web security, ethical hacking basics. Mock interview in pairs."],
  ["Day 10", "Practice quiz, Glossary revision, HR answers, resume print-outs, documents ready. Sleep well."]
];

(function () {
  const mods = window.MODULES || [];
  const KEY = "rkmpc-prep-done-v2";
  const done = new Set(store.get(KEY, []));

  const qa = (items, cls) => (items || []).map(x => `
    <details class="qa ${cls || ""}">
      <summary>${esc(x.q)}</summary>
      <div class="ans"><p>${esc(x.a)}</p></div>
    </details>`).join("");

  const cases = (items) => (items || []).map(c => `
    <div class="case">
      <h5>${esc(c.t)}</h5>
      <p>${esc(c.x)}</p>
      <div class="lesson">✅ Lesson: ${esc(c.l)}</div>
    </div>`).join("");

  const card = (m, i) => {
    const n = String(i + 1).padStart(2, "0");
    const tabs = [["notes", "📝 Key points"]];
    if (m.cases && m.cases.length) tabs.push(["cases", `🌍 Real cases (${m.cases.length})`]);
    if (m.think && m.think.length) tabs.push(["think", `🧠 Think like an analyst (${m.think.length})`]);
    tabs.push(["qa", `🎤 Interview Q&A (${m.qa.length})`]);
    const pts = (m.points && m.points.length) ? `<ul class="pts">${m.points.map(p => `<li>${p}</li>`).join("")}</ul>` : "";
    return `
    <section class="topic" id="${m.id}" data-search="${esc((m.title + " " + m.simple).toLowerCase())}">
      <div class="topic-head">
        <div class="topic-title">
          <span class="topic-icon" aria-hidden="true">${m.icon}</span>
          <div>
            <span class="topic-num">${n}</span>
            <span class="tag ${m.group === "more" ? "extra" : ""}">${m.group === "more" ? "Extra module" : "Pre-placement topic"}</span>
            <h3>${esc(m.title)}</h3>
          </div>
        </div>
        <label class="check${done.has(m.id) ? " on" : ""}">
          <input type="checkbox" data-id="${m.id}" ${done.has(m.id) ? "checked" : ""}> Done
        </label>
      </div>

      <div class="simple"><b>In simple words:</b> ${m.simple}</div>
      <div class="story"><span class="story-icon" aria-hidden="true">💡</span><div><b>Everyday example</b><br>${m.story}</div></div>

      <div class="wwwh">
        <div><b>❓ What is it?</b>${m.what}</div>
        <div><b>🎯 Why is it needed?</b>${m.why}</div>
        <div><b>📍 Where is it used?</b>${m.where}</div>
        <div><b>⚙️ How does it work?</b>${m.how}</div>
      </div>

      ${m.diagram ? DIAGRAMS.render(m.diagram) : ""}

      <div class="tabs" role="tablist">
        ${tabs.map(([k, l], j) => `<button role="tab" data-tab="${k}" aria-selected="${j === 0}">${l}</button>`).join("")}
      </div>
      <div class="tabpanel" data-panel="notes">${pts}${m.extra || ""}</div>
      <div class="tabpanel" data-panel="cases" hidden>${cases(m.cases)}</div>
      <div class="tabpanel" data-panel="think" hidden>
        <p class="small muted">Try to answer each situation yourself first. Then open it to check your thinking.</p>
        ${qa(m.think, "think")}
      </div>
      <div class="tabpanel" data-panel="qa" hidden>
        <p class="small muted">Read the question, answer aloud, then open the model answer.</p>
        ${qa(m.qa)}
      </div>
    </section>`;
  };

  document.getElementById("topics").innerHTML = mods.map(card).join("");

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

  // Table of contents
  const tocItem = (m) => `<a href="#${m.id}" data-id="${m.id}" class="${done.has(m.id) ? "done" : ""}"><span class="dot"></span><span class="ti">${m.icon}</span>${esc(m.title)}</a>`;
  document.getElementById("toc-core").innerHTML = mods.filter(m => m.group === "talk").map(tocItem).join("");
  document.getElementById("toc-extra").innerHTML = mods.filter(m => m.group === "more").map(tocItem).join("");

  const updateProgress = () => {
    const n = mods.filter(m => done.has(m.id)).length;
    document.getElementById("prog-label").textContent = `${n} of ${mods.length} modules done`;
    document.getElementById("prog-bar").style.width = (mods.length ? (n / mods.length) * 100 : 0) + "%";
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

  document.getElementById("filter").addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll(".topic[data-search]").forEach(sec => {
      const match = !q || sec.textContent.toLowerCase().includes(q);
      sec.style.display = match ? "" : "none";
      const link = document.querySelector(`.toc a[data-id="${sec.id}"]`);
      if (link) link.style.display = match ? "" : "none";
    });
  });

  const plan = document.getElementById("plan-list");
  if (plan) plan.innerHTML = (window.PREP_PLAN || []).map(([d, t]) => `<li><b>${esc(d)}</b><span>${esc(t)}</span></li>`).join("");

  window.addEventListener("beforeprint", () => {
    document.querySelectorAll(".tabpanel").forEach(p => { p.dataset.wasHidden = p.hidden ? "1" : ""; p.hidden = false; });
    document.querySelectorAll("details").forEach(d => { d.dataset.wasOpen = d.open ? "1" : ""; d.open = true; });
  });
  window.addEventListener("afterprint", () => {
    document.querySelectorAll(".tabpanel").forEach(p => { p.hidden = p.dataset.wasHidden === "1"; });
    document.querySelectorAll("details").forEach(d => { d.open = d.dataset.wasOpen === "1"; });
  });
})();

