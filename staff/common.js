/* Staff area — database connection and data helpers shared by the staff app and the report page */
(function () {
  if (!window.ACT || !ACT.ready || !window.supabase) return;
  const sb = window.supabase.createClient(ACT_CONFIG.url, ACT_CONFIG.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });

  const must = ({ data, error }) => { if (error) throw new Error(error.message || "Database error"); return data; };

  window.STAFF = {
    sb,
    must,
    // Returns { user, staff } or null when not logged in / not on the staff list
    async me() {
      const { data } = await sb.auth.getSession();
      const user = data && data.session && data.session.user;
      if (!user) return null;
      const list = must(await sb.from("staff").select("email,name,role"));
      const staff = (list || []).find(s => s.email.toLowerCase() === String(user.email).toLowerCase());
      return { user, staff: staff || null };
    },

    // Activities + winners for reports. opts: { id } or { from, to, cats[], statuses[], internal }
    async reportData(opts) {
      let q = sb.from("activities").select("*");
      if (opts.id) q = q.eq("id", opts.id);
      else {
        q = q.lte("date_from", opts.to).gte("date_to", opts.from).in("status", opts.statuses || ["published"]);
        if (opts.cats && opts.cats.length) q = q.in("category", opts.cats);
        if (!opts.internal) q = q.eq("visibility", "public");
      }
      const acts = must(await q.order("date_from", { ascending: true }));
      const ids = acts.map(a => a.id);
      let winners = [];
      for (let i = 0; i < ids.length; i += 100) {
        const part = must(await sb.from("winners").select("*").in("activity_id", ids.slice(i, i + 100)).order("sort", { ascending: true }));
        winners = winners.concat(part);
      }
      acts.forEach(a => (a.winners = winners.filter(w => w.activity_id === a.id)));
      return acts;
    },

    summary(acts) {
      const by = {};
      acts.forEach(a => {
        const r = (by[a.category] = by[a.category] || { category: a.category, count: 0, students: 0, prizes: 0 });
        r.count++; r.students += a.students_count || 0; r.prizes += (a.winners || []).length;
      });
      const order = ACT.categories.map(c => c.name);
      const rank = (c) => { const i = order.indexOf(c); return i === -1 ? 999 : i; };
      return Object.values(by).sort((x, y) => rank(x.category) - rank(y.category));
    },

    loadScript(src) {
      return new Promise((res, rej) => {
        if (document.querySelector(`script[src="${src}"]`)) return res();
        const s = document.createElement("script");
        s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src));
        document.head.append(s);
      });
    }
  };
})();
