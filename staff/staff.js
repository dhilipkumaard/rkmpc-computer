/* Staff area — login, submit activity, my submissions, review (admin), all activities, reports, staff list */
(function () {
  const app = document.getElementById("staff-app");
  const R = "../";
  if (!window.STAFF) {
    app.innerHTML = `<div class="card"><h2>🚧 Not connected yet</h2>
      <p>The activities database is not connected. The administrator must paste the Supabase Project URL and anon key into
      <code>assets/js/act-config.js</code> (see <code>setup/SETUP.md</code>).</p></div>`;
    return;
  }
  const { sb, must } = STAFF;
  let ME = null;               // { user, staff }
  const isAdmin = () => ME && ME.staff && ME.staff.role === "admin";
  const STATUS = { pending: ["badge-tbc", "Waiting for approval"], published: ["badge-done", "Published"], rejected: ["badge-up", "Sent back"] };
  const badge = (s) => `<span class="badge ${STATUS[s][0]}">${STATUS[s][1]}</span>`;
  const msg = (el, text, kind = "info") => { el.innerHTML = text ? `<div class="st-msg st-${kind}">${text}</div>` : ""; };
  const v = (id) => (document.getElementById(id) || {}).value || "";
  const trimOrNull = (s) => (s && s.trim()) || null;
  const intOrNull = (s) => (s === "" || s == null ? null : Math.max(0, parseInt(s, 10) || 0));

  // ── Auth screens ─────────────────────────────────────────────
  const loginView = (note = "") => {
    app.innerHTML = `
      <div class="st-auth card">
        <h2>Staff login</h2>
        <p class="muted small">For department staff only. Students and visitors can see all published activities on the <a href="${R}activities/">Activities page</a>.</p>
        <div id="auth-msg">${note}</div>
        <form id="login-form" class="st-form">
          <label>Email<input type="email" id="li-email" autocomplete="username" required></label>
          <label>Password<input type="password" id="li-pass" autocomplete="current-password" required></label>
          <button class="btn btn-primary" type="submit">Log in</button>
          <button class="btn-link" type="button" id="forgot">Forgot password?</button>
        </form>
      </div>`;
    const m = document.getElementById("auth-msg");
    document.getElementById("login-form").onsubmit = async (e) => {
      e.preventDefault();
      msg(m, "Logging in…");
      const { error } = await sb.auth.signInWithPassword({ email: v("li-email").trim(), password: v("li-pass") });
      if (error) return msg(m, "❌ Email or password is wrong.", "err");
      start();
    };
    document.getElementById("forgot").onclick = async () => {
      const email = v("li-email").trim();
      if (!email) return msg(m, "Type your email above first, then click 'Forgot password?'.", "err");
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
      msg(m, error ? "❌ " + esc(error.message) : "📧 If this email is on the staff list, a reset link has been sent. Open it on this device.", error ? "err" : "ok");
    };
  };

  const passwordView = (title) => {
    app.innerHTML = `
      <div class="st-auth card">
        <h2>${title}</h2>
        <div id="pw-msg"></div>
        <form id="pw-form" class="st-form">
          <label>New password (at least 8 characters)<input type="password" id="pw1" minlength="8" autocomplete="new-password" required></label>
          <label>Type it again<input type="password" id="pw2" minlength="8" autocomplete="new-password" required></label>
          <button class="btn btn-primary" type="submit">Save password</button>
          ${ME ? `<button class="btn btn-ghost" type="button" id="pw-cancel">Cancel</button>` : ""}
        </form>
      </div>`;
    const m = document.getElementById("pw-msg");
    const c = document.getElementById("pw-cancel"); if (c) c.onclick = () => { location.hash = "#new"; render(); };
    document.getElementById("pw-form").onsubmit = async (e) => {
      e.preventDefault();
      if (v("pw1") !== v("pw2")) return msg(m, "❌ The two passwords are not the same.", "err");
      const { error } = await sb.auth.updateUser({ password: v("pw1") });
      if (error) return msg(m, "❌ " + esc(error.message), "err");
      msg(m, "✅ Password saved.", "ok");
      setTimeout(start, 900);
    };
  };

  sb.auth.onAuthStateChange((ev) => { if (ev === "PASSWORD_RECOVERY") passwordView("Set a new password"); });

  async function start() {
    try { ME = await STAFF.me(); } catch (e) { ME = null; }
    if (!ME) return loginView();
    if (!ME.staff) {
      await sb.auth.signOut();
      ME = null;
      return loginView(`<div class="st-msg st-err">This account is not on the department staff list. Please ask the HOD to add you.</div>`);
    }
    render();
  }

  // ── Shell with tabs ──────────────────────────────────────────
  const TABS = () => [
    ["new", "➕ New activity"],
    ["mine", "📋 My submissions"],
    ...(isAdmin() ? [["review", "✅ Review"]] : []),
    ["all", "🗂️ All activities"],
    ["reports", "📊 Reports"],
    ...(isAdmin() ? [["people", "👥 Staff"]] : [])
  ];

  async function render() {
    const h = location.hash.replace("#", "");
    const [tab, arg] = h.split("=");
    if (tab === "password") return passwordView("Change password");
    const tabs = TABS();
    const cur = tab === "edit" ? "edit" : (tabs.find(t => t[0] === tab) ? tab : "new");
    app.innerHTML = `
      <div class="st-bar">
        <div><b>${esc(ME.staff.name)}</b> <span class="badge ${isAdmin() ? "badge-done" : "badge-tbc"}">${isAdmin() ? "Admin" : "Coordinator"}</span>
          <span class="muted small">${esc(ME.user.email)}</span></div>
        <div><a href="#password">Change password</a> · <button class="btn-link" id="logout" type="button">Log out</button></div>
      </div>
      <nav class="st-tabs" aria-label="Staff sections">
        ${tabs.map(([k, l]) => `<a href="#${k}"${k === cur ? ' aria-current="page"' : ""}>${l}${k === "review" ? ' <span class="st-count" id="pending-count"></span>' : ""}</a>`).join("")}
      </nav>
      <div id="tab"></div>`;
    // clicking the tab you are already on (e.g. "New activity" after submitting) reloads it
    app.querySelector(".st-tabs").addEventListener("click", (e) => {
      const l = e.target.closest("a[href^='#']");
      if (l && l.getAttribute("href") === location.hash) { e.preventDefault(); render(); }
    });
    document.getElementById("logout").onclick = async () => { await sb.auth.signOut(); ME = null; location.hash = ""; loginView(); };
    const box = document.getElementById("tab");
    if (isAdmin()) countPending();
    try {
      if (cur === "new") formView(box, null);
      else if (cur === "edit") await editView(box, arg);
      else if (cur === "mine") await listView(box, "mine");
      else if (cur === "review") await listView(box, "review");
      else if (cur === "all") await listView(box, "all");
      else if (cur === "reports") reportsView(box);
      else if (cur === "people") await peopleView(box);
    } catch (e) { msg(box, "❌ " + esc(e.message), "err"); }
  }
  window.addEventListener("hashchange", () => { if (ME) render(); });

  async function countPending() {
    const rows = must(await sb.from("activities").select("id").eq("status", "pending"));
    const el = document.getElementById("pending-count");
    if (el) el.textContent = rows.length ? rows.length : "";
  }

  // ── Activity form (new + edit) ───────────────────────────────
  async function compress(file) {
    if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type) && !/\.(jpe?g|png|webp)$/i.test(file.name)) throw new Error(`"${file.name}" is not a photo.`);
    let img;
    try { img = await createImageBitmap(file, { imageOrientation: "from-image" }); }
    catch (e) { throw new Error(`"${file.name}" cannot be read. Please use JPG or PNG photos.`); }
    const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error("Photo could not be processed."))), "image/jpeg", 0.82));
  }
  const safeName = (n) => n.replace(/[^\w.\-]+/g, "_").slice(-80);
  const rand = () => Math.random().toString(36).slice(2, 8);

  function formView(box, a, winners = []) {
    const editing = !!a;
    a = a || { date_from: ACT.today(), date_to: ACT.today(), visibility: "public", photos: [], docs: [], links: [], coordinator: ME.staff.name };
    let photos = (a.photos || []).map(p => ({ ...p, url: ACT.photoUrl(p.path) }));
    const removedPaths = [];
    let docs = (a.docs || []).map(d => ({ ...d }));
    let wins = winners.map(w => ({ ...w }));
    const catOpts = ACT.categories.map(c => `<option${c.name === a.category ? " selected" : ""}>${esc(c.name)}</option>`).join("") +
      (a.category && !ACT.categories.some(c => c.name === a.category) ? `<option selected>${esc(a.category)}</option>` : "");

    box.innerHTML = `
      <form id="act-form" class="st-form st-card" novalidate>
        <h2>${editing ? "Edit activity" : "New activity"}</h2>
        ${editing && a.status === "rejected" && a.review_note ? `<div class="st-msg st-err">Sent back by admin: ${esc(a.review_note)}</div>` : ""}
        <p class="muted small">Fields marked * are required. Takes about 2 minutes. ${isAdmin() ? "" : "Your entry will appear on the website after the admin approves it."}</p>

        <fieldset><legend>1. What and when</legend>
          <label class="full">Title *<input id="f-title" maxlength="200" required value="${esc(a.title)}" placeholder="e.g. Guest lecture on SOC careers by Finstein Advizory"></label>
          <label>Type *<select id="f-cat" required><option value="">— choose —</option>${catOpts}</select></label>
          <label>Venue / place *<input id="f-venue" required value="${esc(a.venue)}" placeholder="e.g. Seminar Hall / XYZ Ltd, Guindy"></label>
          <label>From date *<input type="date" id="f-from" required value="${esc(a.date_from)}"></label>
          <label>To date *<input type="date" id="f-to" required value="${esc(a.date_to)}"></label>
        </fieldset>

        <fieldset><legend>2. People</legend>
          <label>Organised by<input id="f-org" value="${esc(a.organised_by)}" placeholder="e.g. Dept. of Computer Engg. / IEEE / XYZ College"></label>
          <label>Resource person / company<input id="f-res" value="${esc(a.resource_person)}" placeholder="Name, designation, organisation"></label>
          <label>For (audience)<input id="f-aud" value="${esc(a.audience)}" placeholder="e.g. III Year DCE"></label>
          <label>Staff coordinator<input id="f-coord" value="${esc(a.coordinator)}"></label>
          <label>No. of students<input type="number" min="0" id="f-stu" value="${a.students_count ?? ""}" inputmode="numeric"></label>
          <label>No. of staff<input type="number" min="0" id="f-staff" value="${a.staff_count ?? ""}" inputmode="numeric"></label>
        </fieldset>

        <fieldset><legend>3. Details</legend>
          <label class="full">What happened? *<textarea id="f-desc" rows="5" required placeholder="Topics covered, what students did, highlights…">${esc(a.description)}</textarea></label>
          <label class="full">Outcome / what students gained<textarea id="f-out" rows="3" placeholder="e.g. Learnt how a SOC team handles alerts; 12 students registered for the drive">${esc(a.outcome)}</textarea></label>
        </fieldset>

        <fieldset id="win-set"><legend>4. Prize winners <span class="muted small">(name and class are shown on the website; roll no. and phone are kept private)</span></legend>
          <div id="wins" class="full"></div>
          <button type="button" class="btn btn-ghost" id="add-win">+ Add a winner</button>
        </fieldset>

        <fieldset><legend>5. Photos <span class="muted small">(up to 8 — they are resized automatically)</span></legend>
          <div class="full">
            <label class="st-drop">📷 Choose photos<input type="file" id="f-photos" accept="image/*" multiple hidden></label>
            <div id="photo-list" class="st-photos"></div>
          </div>
        </fieldset>

        <fieldset><legend>6. Documents <span class="muted small">(private — circular, attendance, certificate · PDF/JPG/PNG, max 10 MB)</span></legend>
          <div class="full">
            <label class="st-drop">📎 Attach documents<input type="file" id="f-docs" accept=".pdf,image/jpeg,image/png" multiple hidden></label>
            <ul id="doc-list" class="st-docs"></ul>
          </div>
          <label class="full">Link (optional — news article, LinkedIn post, event page)
            <input type="url" id="f-link" value="${esc((a.links[0] || {}).url)}" placeholder="https://…"></label>
        </fieldset>

        <fieldset><legend>7. Show on website?</legend>
          <label class="radio"><input type="radio" name="vis" value="public"${a.visibility !== "internal" ? " checked" : ""}> Yes — show on the public Activities page</label>
          <label class="radio"><input type="radio" name="vis" value="internal"${a.visibility === "internal" ? " checked" : ""}> No — internal only (appears in staff reports only)</label>
        </fieldset>

        <div id="form-msg"></div>
        <div class="btn-row">
          ${isAdmin()
            ? `<button class="btn btn-primary" type="submit" data-mode="publish">${editing ? "Save" : "Save & publish"}</button>
               ${editing ? "" : `<button class="btn btn-ghost" type="submit" data-mode="pending">Save as draft (not published)</button>`}`
            : `<button class="btn btn-primary" type="submit" data-mode="pending">${editing ? "Save & send for approval" : "Submit for approval"}</button>`}
          ${editing ? `<a class="btn btn-ghost" href="#${isAdmin() ? "all" : "mine"}">Cancel</a>` : ""}
        </div>
      </form>`;

    const form = document.getElementById("act-form");
    const m = document.getElementById("form-msg");

    // "To date" follows "From date" unless it was set to something different
    const fFrom = document.getElementById("f-from"), fTo = document.getElementById("f-to");
    let prevFrom = fFrom.value;
    fFrom.addEventListener("change", () => {
      if (!fTo.value || fTo.value === prevFrom || fTo.value < fFrom.value) fTo.value = fFrom.value;
      prevFrom = fFrom.value;
    });

    // winners
    const winBox = document.getElementById("wins");
    const drawWins = () => {
      winBox.innerHTML = wins.length ? wins.map((w, i) => `
        <div class="st-win" data-i="${i}">
          <input placeholder="Student name *" data-k="student_name" value="${esc(w.student_name)}">
          <input placeholder="Class (e.g. III DCE)" data-k="class" value="${esc(w.class)}">
          <input placeholder="Event (e.g. Paper presentation)" data-k="event" value="${esc(w.event)}">
          <input placeholder="Prize * (e.g. 1st Prize)" data-k="prize" value="${esc(w.prize)}">
          <input placeholder="Roll no. (private)" data-k="roll_no" value="${esc(w.roll_no)}">
          <input placeholder="Phone (private)" data-k="phone" value="${esc(w.phone)}" inputmode="tel">
          <button type="button" class="btn-link st-del" aria-label="Remove winner">✕ Remove</button>
        </div>`).join("") : `<p class="muted small">No winners added.</p>`;
    };
    winBox.addEventListener("input", (e) => { const r = e.target.closest(".st-win"); if (r) wins[+r.dataset.i][e.target.dataset.k] = e.target.value; });
    winBox.addEventListener("click", (e) => { if (e.target.closest(".st-del")) { wins.splice(+e.target.closest(".st-win").dataset.i, 1); drawWins(); } });
    document.getElementById("add-win").onclick = () => { wins.push({ class: "" }); drawWins(); };
    const syncWinSet = () => {
      const c = ACT.cat(v("f-cat"));
      document.getElementById("win-set").classList.toggle("st-dim", !c.winners && !wins.length);
    };
    document.getElementById("f-cat").addEventListener("change", syncWinSet);
    drawWins(); syncWinSet();

    // photos
    const pList = document.getElementById("photo-list");
    const drawPhotos = () => {
      pList.innerHTML = photos.map((p, i) => `
        <div class="st-photo" data-i="${i}">
          <img src="${p.url}" alt="">
          <input placeholder="Caption (optional)" value="${esc(p.caption)}" data-cap>
          <div class="st-photo-btns">
            ${i > 0 ? `<button type="button" class="btn-link" data-act="first" title="Use as cover photo">★ Cover</button>` : `<span class="small muted">Cover photo</span>`}
            <button type="button" class="btn-link st-del" data-act="del">✕</button>
          </div>
        </div>`).join("");
    };
    pList.addEventListener("input", (e) => { if (e.target.dataset.cap !== undefined) photos[+e.target.closest(".st-photo").dataset.i].caption = e.target.value; });
    pList.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]"); if (!b) return;
      const i = +b.closest(".st-photo").dataset.i;
      if (b.dataset.act === "del") { const [p] = photos.splice(i, 1); if (p.path) removedPaths.push(p.path); }
      else photos.unshift(photos.splice(i, 1)[0]);
      drawPhotos();
    });
    document.getElementById("f-photos").addEventListener("change", async (e) => {
      const files = [...e.target.files]; e.target.value = "";
      for (const f of files) {
        if (photos.length >= 8) { msg(m, "Only 8 photos are allowed. Choose the best ones.", "err"); break; }
        try { const blob = await compress(f); photos.push({ blob, caption: "", url: URL.createObjectURL(blob) }); msg(m, ""); }
        catch (err) { msg(m, "❌ " + esc(err.message), "err"); }
      }
      drawPhotos();
    });
    drawPhotos();

    // docs
    const dList = document.getElementById("doc-list");
    const drawDocs = () => {
      dList.innerHTML = docs.map((d, i) => `<li data-i="${i}">📄 ${esc(d.name)} ${d.file ? `<span class="muted small">(new)</span>` : ""} <button type="button" class="btn-link st-del">✕</button></li>`).join("");
    };
    dList.addEventListener("click", (e) => { if (e.target.closest(".st-del")) { const [d] = docs.splice(+e.target.closest("li").dataset.i, 1); if (d.path) removedPaths.push("doc:" + d.path); drawDocs(); } });
    document.getElementById("f-docs").addEventListener("change", (e) => {
      [...e.target.files].forEach(f => {
        if (f.size > 10 * 1024 * 1024) return msg(m, `❌ "${esc(f.name)}" is larger than 10 MB.`, "err");
        if (!/\.(pdf|jpe?g|png)$/i.test(f.name)) return msg(m, `❌ "${esc(f.name)}" must be a PDF, JPG or PNG.`, "err");
        if (docs.length >= 5) return msg(m, "Only 5 documents are allowed.", "err");
        docs.push({ name: f.name, file: f });
      });
      e.target.value = ""; drawDocs();
    });
    drawDocs();

    // submit
    let mode = "pending";
    form.querySelectorAll("button[type=submit]").forEach(b => b.addEventListener("click", () => (mode = b.dataset.mode)));
    form.onsubmit = async (e) => {
      e.preventDefault();
      const f = {
        title: v("f-title").trim(), category: v("f-cat"), venue: v("f-venue").trim(),
        date_from: v("f-from"), date_to: v("f-to") || v("f-from"),
        organised_by: trimOrNull(v("f-org")), resource_person: trimOrNull(v("f-res")), audience: trimOrNull(v("f-aud")),
        coordinator: trimOrNull(v("f-coord")), students_count: intOrNull(v("f-stu")), staff_count: intOrNull(v("f-staff")),
        description: v("f-desc").trim(), outcome: trimOrNull(v("f-out")),
        visibility: (form.querySelector("input[name=vis]:checked") || {}).value || "public"
      };
      const missing = [["title", "Title"], ["category", "Type"], ["venue", "Venue"], ["date_from", "From date"], ["description", "What happened?"]]
        .filter(([k]) => !f[k]).map(([, l]) => l);
      if (missing.length) return msg(m, "Please fill: " + missing.join(", "), "err");
      if (f.title.length < 3) return msg(m, "Title is too short.", "err");
      if (f.date_to < f.date_from) return msg(m, "'To date' cannot be before 'From date'.", "err");
      const cleanWins = wins.filter(w => (w.student_name || "").trim() || (w.prize || "").trim());
      if (cleanWins.some(w => !(w.student_name || "").trim() || !(w.prize || "").trim())) return msg(m, "Each winner needs a student name and a prize.", "err");
      const link = v("f-link").trim();
      if (link && !/^https?:\/\/\S+$/i.test(link)) return msg(m, "The link must start with http:// or https://", "err");

      const btns = form.querySelectorAll("button"); btns.forEach(b => (b.disabled = true));
      try {
        const id = editing ? a.id : crypto.randomUUID();
        const finalPhotos = [];
        for (let i = 0; i < photos.length; i++) {
          const p = photos[i];
          if (p.path) { finalPhotos.push({ path: p.path, caption: p.caption || "" }); continue; }
          msg(m, `⏫ Uploading photo ${i + 1} of ${photos.length}…`);
          const path = `${id}/${Date.now()}-${rand()}.jpg`;
          must(await sb.storage.from("activity-photos").upload(path, p.blob, { contentType: "image/jpeg", upsert: false }));
          p.path = path; finalPhotos.push({ path, caption: p.caption || "" });
        }
        const finalDocs = [];
        for (const d of docs) {
          if (d.path) { finalDocs.push({ path: d.path, name: d.name }); continue; }
          msg(m, `⏫ Uploading ${esc(d.name)}…`);
          const path = `${id}/${Date.now()}-${safeName(d.name)}`;
          must(await sb.storage.from("activity-docs").upload(path, d.file, { contentType: d.file.type || "application/pdf", upsert: false }));
          d.path = path; delete d.file; finalDocs.push({ path, name: d.name });
        }
        msg(m, "💾 Saving…");
        const row = { ...f, photos: finalPhotos, docs: finalDocs, links: link ? [{ label: "More details", url: link }] : [] };
        if (!editing) {
          row.id = id;
          row.status = isAdmin() && mode === "publish" ? "published" : "pending";
          must(await sb.from("activities").insert(row));
        } else {
          if (!isAdmin()) { row.status = "pending"; row.review_note = null; }
          must(await sb.from("activities").update(row).eq("id", id));
          must(await sb.from("winners").delete().eq("activity_id", id));
        }
        if (cleanWins.length) {
          must(await sb.from("winners").insert(cleanWins.map((w, i) => ({
            activity_id: id, student_name: w.student_name.trim(), class: trimOrNull(w.class), event: trimOrNull(w.event),
            prize: w.prize.trim(), roll_no: trimOrNull(w.roll_no), phone: trimOrNull(w.phone), sort: i
          }))));
        }
        if (isAdmin() && removedPaths.length) {
          const ph = removedPaths.filter(p => !p.startsWith("doc:"));
          const dc = removedPaths.filter(p => p.startsWith("doc:")).map(p => p.slice(4));
          if (ph.length) await sb.storage.from("activity-photos").remove(ph);
          if (dc.length) await sb.storage.from("activity-docs").remove(dc);
        }
        const published = isAdmin() && (editing ? a.status === "published" : mode === "publish");
        box.innerHTML = `<div class="st-card st-done">
          <h2>✅ ${editing ? "Saved" : "Submitted"}</h2>
          <p>${published ? "It is now live on the Activities page." : isAdmin() ? "Saved. It is not public yet." : "Thank you. The admin will review it and publish it on the website."}</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="#new" id="another">➕ Add another activity</a>
            ${published && f.visibility === "public" ? `<a class="btn btn-ghost" href="${R}activities/view.html?id=${id}" target="_blank">View on website ↗</a>` : ""}
            <a class="btn btn-ghost" href="report.html?id=${id}" target="_blank">📄 Activity report</a>
          </div></div>`;
        document.getElementById("another").onclick = (ev) => { ev.preventDefault(); location.hash = "#new"; render(); };
        window.scrollTo(0, 0);
      } catch (err) {
        msg(m, "❌ Could not save: " + esc(err.message) + ". Please check your internet and try again.", "err");
        btns.forEach(b => (b.disabled = false));
      }
    };
  }

  async function editView(box, id) {
    const [a] = must(await sb.from("activities").select("*").eq("id", id));
    if (!a) return msg(box, "Activity not found.", "err");
    if (!isAdmin() && (a.created_by !== ME.user.id || a.status === "published")) return msg(box, "Published activities can only be edited by the admin.", "err");
    const winners = must(await sb.from("winners").select("*").eq("activity_id", id).order("sort", { ascending: true }));
    formView(box, a, winners);
  }

  // ── Lists ────────────────────────────────────────────────────
  async function listView(box, kind) {
    const titles = { mine: "My submissions", review: "Waiting for approval", all: "All activities" };
    box.innerHTML = `<div class="st-card">
      <h2>${titles[kind]}</h2>
      ${kind === "all" ? `<div class="st-filters">
        <input type="search" id="lf-q" placeholder="🔍 Search title, venue…">
        <select id="lf-cat"><option value="">All types</option>${ACT.categories.map(c => `<option>${esc(c.name)}</option>`).join("")}</select>
        <select id="lf-st"><option value="">Any status</option><option value="published">Published</option><option value="pending">Waiting</option><option value="rejected">Sent back</option></select>
      </div>` : ""}
      <div id="lst"><p class="muted">Loading…</p></div></div>`;
    let q = sb.from("activities").select("*");
    if (kind === "mine") q = q.eq("created_by", ME.user.id);
    if (kind === "review") q = q.eq("status", "pending");
    const rows = must(await q.order("date_from", { ascending: false }));
    const lst = document.getElementById("lst");
    const draw = () => {
      let r = rows;
      if (kind === "all") {
        const s = v("lf-q").toLowerCase(), c = v("lf-cat"), st = v("lf-st");
        r = rows.filter(a => (!c || a.category === c) && (!st || a.status === st) && (!s || `${a.title} ${a.venue} ${a.coordinator}`.toLowerCase().includes(s)));
      }
      lst.innerHTML = r.length ? r.map(a => itemHTML(a, kind)).join("") :
        `<p class="muted">${kind === "review" ? "🎉 Nothing waiting. All caught up!" : kind === "mine" ? "You have not submitted any activity yet." : "No activities match."}</p>`;
    };
    if (kind === "all") ["lf-q", "lf-cat", "lf-st"].forEach(id => document.getElementById(id).addEventListener("input", draw));
    draw();

    lst.addEventListener("toggle", async (e) => {
      const d = e.target; if (!d.matches || !d.matches("details.st-item") || !d.open || d.dataset.loaded) return;
      d.dataset.loaded = "1";
      const a = rows.find(x => x.id === d.dataset.id);
      const w = must(await sb.from("winners").select("*").eq("activity_id", a.id).order("sort", { ascending: true }));
      d.querySelector(".st-more").innerHTML = detailHTML(a, w);
    }, true);

    lst.addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-do]"); if (!b) return;
      const a = rows.find(x => x.id === b.closest("[data-id]").dataset.id);
      const act = b.dataset.do;
      try {
        if (act === "doc") {
          const { data, error } = await sb.storage.from("activity-docs").createSignedUrl(b.dataset.path, 300);
          if (error) throw new Error(error.message);
          window.open(data.signedUrl, "_blank", "noopener");
          return;
        }
        if (act === "publish") must(await sb.from("activities").update({ status: "published", review_note: null }).eq("id", a.id));
        if (act === "unpublish") must(await sb.from("activities").update({ status: "pending" }).eq("id", a.id));
        if (act === "reject") {
          const note = prompt("Why are you sending it back? (the coordinator will see this)", "Please add photos / correct the date");
          if (note === null) return;
          must(await sb.from("activities").update({ status: "rejected", review_note: note.trim() || "Please correct and resubmit." }).eq("id", a.id));
        }
        if (act === "delete") {
          if (!confirm(`Delete "${a.title}" permanently? Photos and documents will also be deleted.`)) return;
          const ph = (a.photos || []).map(p => p.path), dc = (a.docs || []).map(d => d.path);
          if (ph.length) await sb.storage.from("activity-photos").remove(ph);
          if (dc.length) await sb.storage.from("activity-docs").remove(dc);
          must(await sb.from("activities").delete().eq("id", a.id));
        }
        render();
      } catch (err) { alert("Could not complete: " + err.message); }
    });
  }

  function itemHTML(a, kind) {
    const c = ACT.cat(a.category);
    const ph = (a.photos || [])[0];
    const own = a.created_by === ME.user.id;
    const canEdit = isAdmin() || (own && a.status !== "published");
    return `<details class="st-item" data-id="${a.id}">
      <summary>
        <span class="st-thumb">${ph ? `<img src="${ACT.photoUrl(ph.path)}" alt="" loading="lazy">` : c.icon}</span>
        <span class="st-main"><b>${esc(a.title)}</b>
          <span class="small muted">${c.icon} ${esc(a.category)} · ${ACT.fmtRange(a.date_from, a.date_to)} · ${esc(a.venue)}${a.visibility === "internal" ? " · 🔒 internal" : ""}</span>
          ${kind !== "mine" ? `<span class="small muted">Submitted by ${esc(a.created_by_email || "")}</span>` : ""}
          ${a.status === "rejected" && a.review_note ? `<span class="small st-note">Admin note: ${esc(a.review_note)}</span>` : ""}
        </span>
        ${badge(a.status)}
      </summary>
      <div class="st-more"><p class="muted small">Loading…</p></div>
      <div class="st-actions">
        ${isAdmin() && a.status !== "published" ? `<button class="btn btn-primary" data-do="publish" type="button">✅ Publish</button>` : ""}
        ${isAdmin() && a.status === "pending" ? `<button class="btn btn-ghost" data-do="reject" type="button">↩ Send back</button>` : ""}
        ${canEdit ? `<a class="btn btn-ghost" href="#edit=${a.id}">✏️ Edit</a>` : ""}
        <a class="btn btn-ghost" href="report.html?id=${a.id}" target="_blank">📄 Report</a>
        ${a.status === "published" && a.visibility === "public" ? `<a class="btn btn-ghost" href="${R}activities/view.html?id=${a.id}" target="_blank">🌐 View</a>` : ""}
        ${isAdmin() && a.status === "published" ? `<button class="btn-link" data-do="unpublish" type="button">Unpublish</button>` : ""}
        ${isAdmin() || (own && a.status === "pending") ? `<button class="btn-link st-danger" data-do="delete" type="button">Delete</button>` : ""}
      </div>
    </details>`;
  }

  function detailHTML(a, w) {
    const row = (k, val) => val || val === 0 ? `<dt>${k}</dt><dd>${esc(val)}</dd>` : "";
    return `
      <dl class="meta">${row("Organised by", a.organised_by)}${row("Resource person", a.resource_person)}${row("Audience", a.audience)}
        ${row("Students", a.students_count)}${row("Staff", a.staff_count)}${row("Coordinator", a.coordinator)}</dl>
      <div class="act-text">${esc(a.description)}</div>
      ${a.outcome ? `<p><b>Outcome:</b> ${esc(a.outcome)}</p>` : ""}
      ${w.length ? `<div class="table-scroll"><table class="act-table"><thead><tr><th>Student</th><th>Class</th><th>Roll no.</th><th>Phone</th><th>Event</th><th>Prize</th></tr></thead><tbody>
        ${w.map(x => `<tr><td>${esc(x.student_name)}</td><td>${esc(x.class)}</td><td>${esc(x.roll_no)}</td><td>${esc(x.phone)}</td><td>${esc(x.event)}</td><td>${esc(x.prize)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      ${(a.photos || []).length ? `<div class="st-photos st-photos-sm">${a.photos.map(p => `<a href="${ACT.photoUrl(p.path)}" target="_blank" rel="noopener"><img src="${ACT.photoUrl(p.path)}" alt="${esc(p.caption)}" loading="lazy"></a>`).join("")}</div>` : `<p class="small muted">No photos.</p>`}
      ${(a.docs || []).length ? `<p class="small"><b>Documents:</b> ${a.docs.map(d => `<button type="button" class="btn-link" data-do="doc" data-path="${esc(d.path)}">📄 ${esc(d.name)}</button>`).join(" ")}</p>` : ""}
      ${(a.links || []).map(l => `<p class="small">🔗 <a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.url)}</a></p>`).join("")}`;
  }

  // ── Reports ──────────────────────────────────────────────────
  function reportsView(box) {
    const t = ACT.today(), y = +t.slice(0, 4), mo = +t.slice(5, 7);
    const pad = (n) => String(n).padStart(2, "0");
    const lastDay = (yy, mm) => new Date(yy, mm, 0).getDate();
    const pm = mo === 1 ? [y - 1, 12] : [y, mo - 1];
    const ay = ACT.ayRange(ACT.academicYear(t));
    const presets = [
      ["This month", `${y}-${pad(mo)}-01`, `${y}-${pad(mo)}-${lastDay(y, mo)}`],
      ["Last month", `${pm[0]}-${pad(pm[1])}-01`, `${pm[0]}-${pad(pm[1])}-${lastDay(pm[0], pm[1])}`],
      [`Academic year ${ACT.academicYear(t)}`, ay[0], ay[1]],
      [`Calendar year ${y}`, `${y}-01-01`, `${y}-12-31`]
    ];
    box.innerHTML = `<div class="st-card">
      <h2>Reports</h2>
      <p class="muted small">Choose the period and types, then download. Reports include private details (roll numbers) — share them only with management.</p>
      <div class="st-presets">${presets.map(([l, a, b]) => `<button type="button" class="btn btn-ghost" data-a="${a}" data-b="${b}">${l}</button>`).join("")}</div>
      <div class="st-form st-grid2">
        <label>From<input type="date" id="r-from" value="${presets[0][1]}"></label>
        <label>To<input type="date" id="r-to" value="${presets[0][2]}"></label>
      </div>
      <fieldset class="st-cats"><legend>Types <button type="button" class="btn-link" id="r-allcats">select all / none</button></legend>
        ${ACT.categories.map(c => `<label class="radio"><input type="checkbox" value="${esc(c.name)}" checked> ${c.icon} ${esc(c.name)}</label>`).join("")}
      </fieldset>
      <div class="st-opts">
        <label class="radio"><input type="checkbox" id="r-pending"> Also include activities waiting for approval</label>
        <label class="radio"><input type="checkbox" id="r-internal" checked> Include internal-only activities</label>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" type="button" id="r-pdf">📄 PDF report</button>
        <button class="btn btn-ghost" type="button" id="r-xlsx">📊 Excel</button>
        <button class="btn btn-ghost" type="button" id="r-pptx">📽️ PowerPoint slides</button>
      </div>
      <div id="r-msg"></div>
      <div id="r-preview"></div>
    </div>`;
    const m = document.getElementById("r-msg");
    box.querySelector(".st-presets").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      document.getElementById("r-from").value = b.dataset.a; document.getElementById("r-to").value = b.dataset.b; preview();
    });
    const catBoxes = () => [...box.querySelectorAll(".st-cats input[type=checkbox]")];
    document.getElementById("r-allcats").onclick = () => { const all = catBoxes().every(c => c.checked); catBoxes().forEach(c => (c.checked = !all)); preview(); };
    const opts = () => {
      const cats = catBoxes().filter(c => c.checked).map(c => c.value);
      return {
        from: v("r-from"), to: v("r-to"),
        cats: cats.length === ACT.categories.length ? [] : cats,
        statuses: document.getElementById("r-pending").checked ? ["published", "pending"] : ["published"],
        internal: document.getElementById("r-internal").checked
      };
    };
    const check = (o) => {
      if (!o.from || !o.to) { msg(m, "Choose both dates.", "err"); return false; }
      if (o.to < o.from) { msg(m, "'To' date is before 'From' date.", "err"); return false; }
      if (!catBoxes().some(c => c.checked)) { msg(m, "Choose at least one type.", "err"); return false; }
      return true;
    };
    let last = null;
    async function preview() {
      const o = opts(); if (!check(o)) return;
      msg(m, "");
      const p = document.getElementById("r-preview");
      p.innerHTML = `<p class="muted small">Counting…</p>`;
      try {
        const acts = await STAFF.reportData(o); last = { o, acts };
        const s = STAFF.summary(acts);
        p.innerHTML = acts.length ? `<h3>${acts.length} activit${acts.length === 1 ? "y" : "ies"} · ${ACT.fmtDate(o.from)} – ${ACT.fmtDate(o.to)}</h3>
          <div class="table-scroll"><table class="act-table"><thead><tr><th>Type</th><th>Activities</th><th>Student participations</th><th>Prizes</th></tr></thead><tbody>
          ${s.map(r => `<tr><td>${ACT.cat(r.category).icon} ${esc(r.category)}</td><td>${r.count}</td><td>${r.students}</td><td>${r.prizes}</td></tr>`).join("")}
          </tbody></table></div>
          <ol class="small">${acts.map(a => `<li>${ACT.fmtRange(a.date_from, a.date_to)} — ${esc(a.title)}${a.status !== "published" ? " <i>(waiting)</i>" : ""}</li>`).join("")}</ol>`
          : `<p class="muted">No activities in this period.</p>`;
      } catch (e) { p.innerHTML = ""; msg(m, "❌ " + esc(e.message), "err"); }
    }
    box.querySelectorAll("#r-from,#r-to,.st-cats input,#r-pending,#r-internal").forEach(el => el.addEventListener("change", preview));
    preview();

    const qs = (o) => new URLSearchParams({ from: o.from, to: o.to, cats: o.cats.join("|"), st: o.statuses.join("|"), int: o.internal ? "1" : "0" }).toString();
    document.getElementById("r-pdf").onclick = () => { const o = opts(); if (check(o)) window.open("report.html?" + qs(o), "_blank"); };
    const download = async (kind) => {
      const o = opts(); if (!check(o)) return;
      try {
        msg(m, "⏳ Preparing file…");
        const acts = last && JSON.stringify(last.o) === JSON.stringify(o) ? last.acts : await STAFF.reportData(o);
        if (!acts.length) return msg(m, "No activities in this period.", "err");
        if (kind === "xlsx") { await STAFF.loadScript("../assets/vendor/xlsx.mini.min.js"); await REPORTS.excel(acts, o); }
        else { await STAFF.loadScript("../assets/vendor/pptxgen.bundle.js"); await REPORTS.pptx(acts, o, (t) => msg(m, "⏳ " + t)); }
        msg(m, "✅ Downloaded. Check your Downloads folder.", "ok");
      } catch (e) { msg(m, "❌ " + esc(e.message), "err"); }
    };
    document.getElementById("r-xlsx").onclick = () => download("xlsx");
    document.getElementById("r-pptx").onclick = () => download("pptx");
  }

  // ── Staff list (admin) ───────────────────────────────────────
  async function peopleView(box) {
    const rows = must(await sb.from("staff").select("*").order("name", { ascending: true }));
    box.innerHTML = `<div class="st-card">
      <h2>Staff who can log in</h2>
      <div class="table-scroll"><table class="act-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead><tbody>
        ${rows.map(s => `<tr data-email="${esc(s.email)}"><td>${esc(s.name)}</td><td>${esc(s.email)}</td>
          <td><select data-role${s.email.toLowerCase() === ME.user.email.toLowerCase() ? " disabled" : ""}><option value="coordinator"${s.role === "coordinator" ? " selected" : ""}>Coordinator</option><option value="admin"${s.role === "admin" ? " selected" : ""}>Admin</option></select></td>
          <td>${s.email.toLowerCase() === ME.user.email.toLowerCase() ? `<span class="small muted">you</span>` : `<button type="button" class="btn-link st-danger" data-rm>Remove</button>`}</td></tr>`).join("")}
      </tbody></table></div>
      <h3>Add a staff member</h3>
      <form id="add-staff" class="st-form st-grid3">
        <label>Name<input id="s-name" required></label>
        <label>Email<input type="email" id="s-email" required></label>
        <label>Role<select id="s-role"><option value="coordinator">Coordinator — submits activities</option><option value="admin">Admin — approves & manages</option></select></label>
        <button class="btn btn-primary" type="submit">Add</button>
      </form>
      <div id="s-msg"></div>
      <div class="st-msg st-info small"><b>Also create their login (one time):</b> Supabase → <i>Authentication → Users → Add user → Create new user</i>
        → enter the same email and a temporary password, tick <i>Auto Confirm User</i>. Give them the password; they can change it here using <i>Change password</i>.</div>
    </div>`;
    const m = document.getElementById("s-msg");
    document.getElementById("add-staff").onsubmit = async (e) => {
      e.preventDefault();
      try {
        must(await sb.from("staff").insert({ name: v("s-name").trim(), email: v("s-email").trim().toLowerCase(), role: v("s-role") }));
        render();
      } catch (err) { msg(m, "❌ " + esc(err.message), "err"); }
    };
    box.addEventListener("change", async (e) => {
      if (!e.target.matches("select[data-role]")) return;
      try { must(await sb.from("staff").update({ role: e.target.value }).eq("email", e.target.closest("tr").dataset.email)); msg(m, "✅ Role updated.", "ok"); }
      catch (err) { msg(m, "❌ " + esc(err.message), "err"); }
    });
    box.addEventListener("click", async (e) => {
      if (!e.target.matches("[data-rm]")) return;
      const em = e.target.closest("tr").dataset.email;
      if (!confirm(`Remove ${em}? They will no longer be able to use the staff area.`)) return;
      try { must(await sb.from("staff").delete().eq("email", em)); render(); } catch (err) { msg(m, "❌ " + esc(err.message), "err"); }
    });
  }

  start();
})();
