/* Report downloads — Excel (SheetJS) and PowerPoint (PptxGenJS). Libraries are loaded on demand. */
(function () {
  const S = window.SITE || {};
  const fname = (o, ext) => `Activities_${o.from}_to_${o.to}.${ext}`;
  const range = (a) => ACT.fmtRange(a.date_from, a.date_to);

  async function toDataUrl(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error("photo " + r.status);
    const b = await r.blob();
    return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(b); });
  }

  const imgSize = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res([i.naturalWidth || 4, i.naturalHeight || 3]); i.onerror = () => res([4, 3]); i.src = src; });

  window.REPORTS = {
    async excel(acts, o) {
      const X = window.XLSX;
      const wb = X.utils.book_new();
      const sum = STAFF.summary(acts);
      const sumRows = [
        [`${S.department} — ${S.college}`], [`Activities report: ${ACT.fmtDate(o.from)} to ${ACT.fmtDate(o.to)}`], [],
        ["Type", "Activities", "Student participations", "Prizes"],
        ...sum.map(r => [r.category, r.count, r.students, r.prizes]),
        ["Total", acts.length, sum.reduce((n, r) => n + r.students, 0), sum.reduce((n, r) => n + r.prizes, 0)]
      ];
      const ws0 = X.utils.aoa_to_sheet(sumRows); ws0["!cols"] = [{ wch: 28 }, { wch: 12 }, { wch: 22 }, { wch: 10 }];
      X.utils.book_append_sheet(wb, ws0, "Summary");

      const head = ["S.No", "Title", "Type", "From", "To", "Venue", "Organised by", "Resource person", "Audience", "Students", "Staff",
        "Coordinator", "Description", "Outcome", "Prize winners", "Photos", "Status", "Visibility", "Submitted by"];
      const rows = acts.map((a, i) => [i + 1, a.title, a.category, a.date_from, a.date_to, a.venue, a.organised_by || "", a.resource_person || "",
        a.audience || "", a.students_count ?? "", a.staff_count ?? "", a.coordinator || "", a.description || "", a.outcome || "",
        (a.winners || []).length, (a.photos || []).length, a.status, a.visibility, a.created_by_email || ""]);
      const ws1 = X.utils.aoa_to_sheet([head, ...rows]);
      ws1["!cols"] = [6, 40, 20, 11, 11, 24, 24, 28, 16, 9, 7, 20, 60, 40, 8, 7, 10, 10, 26].map(w => ({ wch: w }));
      ws1["!autofilter"] = { ref: `A1:S${rows.length + 1}` };
      X.utils.book_append_sheet(wb, ws1, "Activities");

      const wins = [];
      acts.forEach(a => (a.winners || []).forEach(w => wins.push([a.date_from, a.title, w.student_name, w.class || "", w.roll_no || "", w.phone || "", w.event || "", w.prize])));
      const ws2 = X.utils.aoa_to_sheet([["Date", "Activity", "Student", "Class", "Roll no.", "Phone", "Event", "Prize"], ...wins]);
      ws2["!cols"] = [11, 40, 24, 12, 12, 14, 26, 16].map(w => ({ wch: w }));
      X.utils.book_append_sheet(wb, ws2, "Prize winners");

      X.writeFile(wb, fname(o, "xlsx"));
    },

    async pptx(acts, o, progress) {
      const P = new window.PptxGenJS();
      P.layout = "LAYOUT_WIDE";               // 13.33 × 7.5 in
      P.title = `Activities ${o.from} to ${o.to}`;
      const NAVY = "1F2D4D", SAFF = "C8581A", INK = "1C1D22", MUTED = "6B7080";
      let emblem = null;
      try { emblem = await toDataUrl("../assets/img/emblem.png"); } catch (e) { /* no emblem */ }

      P.defineSlideMaster({
        title: "ACT", background: { color: "FFFFFF" },
        objects: [
          { rect: { x: 0, y: 7.05, w: 13.33, h: 0.45, fill: { color: NAVY } } },
          { text: { text: `${S.department} · ${S.college}`, options: { x: 0.4, y: 7.07, w: 10, h: 0.4, fontSize: 11, color: "FFFFFF", fontFace: "Calibri" } } }
        ],
        slideNumber: { x: 12.3, y: 7.07, w: 0.7, h: 0.4, fontSize: 11, color: "FFFFFF", align: "right" }
      });

      // Title slide
      const t = P.addSlide();
      t.background = { color: NAVY };
      if (emblem) t.addImage({ data: emblem, x: 6.17, y: 0.7, w: 1.0, h: 1.2 });
      t.addText(S.college || "", { x: 0.5, y: 2.1, w: 12.33, h: 0.6, fontSize: 24, bold: true, color: "FFFFFF", align: "center", fontFace: "Calibri" });
      t.addText(S.department || "", { x: 0.5, y: 2.7, w: 12.33, h: 0.5, fontSize: 18, color: "F5D7C4", align: "center", fontFace: "Calibri" });
      t.addText("Department Activities", { x: 0.5, y: 3.6, w: 12.33, h: 0.9, fontSize: 40, bold: true, color: "FFFFFF", align: "center", fontFace: "Georgia" });
      t.addText(`${ACT.fmtDate(o.from)} – ${ACT.fmtDate(o.to)}`, { x: 0.5, y: 4.5, w: 12.33, h: 0.6, fontSize: 20, color: "FFFFFF", align: "center", fontFace: "Calibri" });

      // Summary slide
      const sum = STAFF.summary(acts);
      const s = P.addSlide({ masterName: "ACT" });
      s.addText("At a glance", { x: 0.5, y: 0.35, w: 12, h: 0.7, fontSize: 30, bold: true, color: NAVY, fontFace: "Georgia" });
      const hdr = (x) => ({ text: x, options: { bold: true, color: "FFFFFF", fill: { color: SAFF } } });
      s.addTable([
        [hdr("Type"), hdr("Activities"), hdr("Student participations"), hdr("Prizes")],
        ...sum.map(r => [`${ACT.cat(r.category).icon} ${r.category}`, String(r.count), String(r.students), String(r.prizes)]),
        [{ text: "Total", options: { bold: true } }, { text: String(acts.length), options: { bold: true } },
          { text: String(sum.reduce((n, r) => n + r.students, 0)), options: { bold: true } }, { text: String(sum.reduce((n, r) => n + r.prizes, 0)), options: { bold: true } }]
      ], { x: 0.5, y: 1.3, w: 12.33, colW: [5.5, 2.1, 2.9, 1.83], fontSize: 16, fontFace: "Calibri", color: INK, border: { type: "solid", color: "DDDDDD", pt: 1 }, rowH: 0.45 });

      // One slide per activity
      for (let i = 0; i < acts.length; i++) {
        const a = acts[i];
        if (progress) progress(`Making slide ${i + 1} of ${acts.length}…`);
        const sl = P.addSlide({ masterName: "ACT" });
        const c = ACT.cat(a.category);
        sl.addText(`${c.icon} ${a.category.toUpperCase()}`, { x: 0.5, y: 0.3, w: 8, h: 0.35, fontSize: 13, bold: true, color: SAFF, fontFace: "Calibri" });
        sl.addText(a.title, { x: 0.5, y: 0.62, w: 12.33, h: 0.9, fontSize: 26, bold: true, color: NAVY, fontFace: "Georgia", fit: "shrink", valign: "top" });
        const photos = (a.photos || []).slice(0, 3);
        const textW = photos.length ? 6.3 : 12.33;
        const facts = [
          ["📅 Date", range(a)], ["📍 Venue", a.venue], ["🏢 Organised by", a.organised_by], ["🎤 Resource person", a.resource_person],
          ["👥 Participants", [a.audience, a.students_count ? `${a.students_count} students` : "", a.staff_count ? `${a.staff_count} staff` : ""].filter(Boolean).join(" · ")]
        ].filter(([, val]) => val);
        const desc = (a.description || "").length > 420 ? a.description.slice(0, 417).trim() + "…" : a.description;
        sl.addText([
          ...facts.flatMap(([k, val]) => [{ text: `${k}: `, options: { bold: true } }, { text: val, options: { breakLine: true } }]),
          { text: " ", options: { breakLine: true, fontSize: 6 } },
          { text: desc, options: { color: INK } },
          ...(a.outcome ? [{ text: " ", options: { breakLine: true, fontSize: 6 } }, { text: "Outcome: ", options: { bold: true, breakLine: false } }, { text: a.outcome.length > 220 ? a.outcome.slice(0, 217) + "…" : a.outcome }] : [])
        ], { x: 0.5, y: 1.6, w: textW, h: 5.3, fontSize: 16, color: "333333", fontFace: "Calibri", valign: "top", fit: "shrink", paraSpaceAfter: 3 });

        // photos on the right: 1 big, or 1 big + 2 small
        const box = [[7.1, 1.6, 5.73, 3.4], [7.1, 5.1, 2.81, 1.8], [10.02, 5.1, 2.81, 1.8]];
        if (photos.length === 1) box[0] = [7.1, 1.6, 5.73, 5.3];
        if (photos.length === 2) { box[0] = [7.1, 1.6, 5.73, 2.6]; box[1] = [7.1, 4.3, 5.73, 2.6]; }
        for (let j = 0; j < photos.length; j++) {
          try {
            const data = await toDataUrl(ACT.photoUrl(photos[j].path));
            const [nw, nh] = await imgSize(data);
            const [x, y, bw, bh] = box[j];
            // w/h = picture's own proportions; sizing = the box it is cropped to fill
            sl.addImage({ data, x, y, w: bw, h: bw * nh / nw, sizing: { type: "cover", w: bw, h: bh }, altText: photos[j].caption || a.title });
          } catch (e) { /* skip photo that cannot be loaded */ }
        }

        if ((a.winners || []).length) {
          const ws = P.addSlide({ masterName: "ACT" });
          ws.addText(`🏆 Prize winners — ${a.title}`, { x: 0.5, y: 0.35, w: 12.33, h: 0.8, fontSize: 24, bold: true, color: NAVY, fontFace: "Georgia", fit: "shrink" });
          ws.addTable([
            [hdr("Student"), hdr("Class"), hdr("Event"), hdr("Prize")],
            ...a.winners.map(w => [w.student_name, w.class || "", w.event || "", { text: w.prize, options: { bold: true } }])
          ], { x: 0.5, y: 1.4, w: 12.33, colW: [4, 2, 4, 2.33], fontSize: 16, fontFace: "Calibri", color: INK, border: { type: "solid", color: "DDDDDD", pt: 1 }, rowH: 0.45, autoPage: true });
        }
      }
      if (progress) progress("Saving file…");
      await P.writeFile({ fileName: fname(o, "pptx") });
    }
  };
})();
