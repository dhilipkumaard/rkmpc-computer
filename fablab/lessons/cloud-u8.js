/* Cloud · Unit 8 — Monitoring & reliability. Percentile example in 8.3 run and output copied. Prometheus/Kuma shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 8.1 Prometheus + Grafana
  LK.add("cloud", 7, 0, {
    hero: { icon: "📈", color: C.o, line: "You can't fix what you can't see. Prometheus collects metrics from your systems; Grafana turns them into dashboards and alerts.",
      learn: ["Why monitoring", "Metrics & time series", "Prometheus scraping", "Exporters", "Grafana dashboards", "Alerting on thresholds"] },
    tools: ["Prometheus + Grafana", "Docker Compose"],
    explain: [
      "<b>Monitoring</b> tells you how your systems are doing — CPU, memory, disk, request rate, errors — so you spot trouble before users do (or explain it after).",
      "<b>Prometheus</b> collects <b>metrics</b>: numbers measured over time (<b>time series</b>), like <code>cpu_usage</code> every 15 seconds. It <b>scrapes</b> (pulls) these from targets that expose a <code>/metrics</code> page.",
      "An <b>exporter</b> is a small program that publishes metrics Prometheus can read — e.g. <b>node_exporter</b> for a server's CPU/RAM/disk, or your own app exposing custom metrics.",
      "<b>Grafana</b> reads Prometheus and draws <b>dashboards</b> — graphs, gauges and tables — and can send <b>alerts</b> (email, Slack) when a metric crosses a threshold, e.g. disk over 90% or error rate rising.",
      "You met Grafana in the IoT lab for sensor data; here it watches your servers and apps. It's the same tool, a different source."
    ],
    concepts: cards([
      ["📈", "Monitoring", "See system health over time.", "o"],
      ["🔢", "Metric", "A number measured repeatedly.", "b"],
      ["⏱️", "Time series", "Values stamped with time.", "t"],
      ["🧲", "Scrape", "Prometheus pulls /metrics.", "p"],
      ["📤", "Exporter", "Publishes metrics to scrape.", "y"],
      ["📊", "Grafana", "Dashboards + alerts.", "g"],
      ["🔔", "Alert", "Fires when a threshold is crossed.", "r"],
      ["🔎", "PromQL", "Query language for metrics.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Metrics → dashboards → alerts", html: flow([["🖥️", "node_exporter (/metrics)", "y"], ["🧲", "Prometheus scrapes", "p"], ["🗄️", "stores time series", "b"], ["📊", "Grafana dashboards", "g"], ["🔔", "alert if over threshold", "r"]]) },
      { title: "🔢 What to watch (the 'golden signals')", html: cheat([["Latency", "how slow requests are", "o"], ["Traffic", "requests per second", "b"], ["Errors", "failed requests", "r"], ["Saturation", "CPU/RAM/disk fullness", "y"], ["Up/down", "is the service alive?", "g"]]) },
      { title: "📤 Exporters expose metrics", html: layers([["node_exporter", "server CPU, RAM, disk", "y"], ["your app", "requests, errors, custom counts", "b"], ["cAdvisor", "container metrics", "o"], ["Prometheus", "scrapes all of them on a schedule", "p"]]) },
      { after: "steps", title: "🎮 Metric, exporter or alert?", html: game("classify", { title: "What is it?", options: ["Metric", "Exporter", "Alert"],
        items: [["cpu_usage over time", "Metric"], ["node_exporter publishing /metrics", "Exporter"], ["Fire when disk > 90%", "Alert"], ["http_requests_total", "Metric"], ["Email when the service is down", "Alert"]] }) }
    ],
    facts: ["Prometheus came out of SoundCloud in 2012 and is now a graduated CNCF project — a standard for metrics.",
      "Prometheus <b>pulls</b> metrics (scrapes targets) rather than having them pushed — simpler to reason about and secure.",
      "Google's 'four golden signals' (latency, traffic, errors, saturation) are a great starting checklist for what to monitor."],
    terms: [["monitoring", "observing health", "📈"], ["metric", "a measured number", "🔢"], ["time series", "values over time", "⏱️"], ["scrape", "pull metrics", "🧲"],
      ["exporter", "publishes metrics", "📤"], ["PromQL", "Prometheus query language", "🔎"], ["Grafana", "dashboards/alerts", "📊"], ["threshold", "alert trigger level", "📏"], ["golden signals", "latency/traffic/errors/saturation", "🏅"]],
    steps: [
      { do: "With Docker Compose, run <b>Prometheus</b>, <b>Grafana</b> and <b>node_exporter</b> together.", see: "Three services up; Prometheus on :9090, Grafana on :3000." },
      { do: "Configure Prometheus to <b>scrape</b> node_exporter (a scrape target in prometheus.yml).", see: "node_exporter shows as 'UP' in Prometheus → Targets." },
      { do: "In Prometheus, run a query (PromQL).", cmd: "node_memory_MemAvailable_bytes", see: "A graph of available memory over time." },
      { do: "Open Grafana (admin/admin), add Prometheus as a data source, and import a node_exporter dashboard.", see: "A ready-made server dashboard with CPU/RAM/disk." },
      { do: "Create an <b>alert</b>: notify when disk usage goes above 90%.", see: "An alert rule that would fire on low disk." },
      { do: "Stress the server a little and watch the graphs move.", see: "CPU/memory graphs respond in real time." }
    ],
    example: { run: false, outputLabel: "Prometheus /metrics (excerpt)", title: "Metrics a server exposes", code: "# node_exporter publishes lines like these at /metrics:\ncurl -s localhost:9100/metrics | grep -E 'node_(load1|filesystem_avail)'",
      output: "node_load1 0.42\nnode_filesystem_avail_bytes{mountpoint=\"/\"} 2.1e+10\nnode_memory_MemAvailable_bytes 1.3e+09\n# Prometheus scrapes these every 15s and stores them as time series;\n# Grafana graphs them and alerts when they cross a threshold.",
      note: "Each line is a metric + value (and labels). Prometheus turns these snapshots into history; Grafana makes them a dashboard you can watch and alert on." },
    mistakes: [["Target shows 'DOWN'", "Wrong address/port in the scrape config, or the exporter isn't running."],
      ["Grafana shows 'No data'", "Add Prometheus as a data source and check the time range."],
      ["Alerting on noise", "Alert on sustained thresholds (e.g. 5 min over 90%), not single spikes."],
      ["Monitoring nothing useful", "Start with the golden signals, not every metric that exists."]],
    practice: "Run Prometheus + Grafana + node_exporter with Compose. Import a server dashboard, write one PromQL query, and create an alert for high disk usage. Then add a second scrape target (another container or your app) and confirm it appears 'UP'.",
    quiz: [
      { q: "Prometheus collects…", o: ["Log files only", "Metrics (numbers over time)", "Passwords", "Images"], a: 1, why: "Time-series metrics." },
      { q: "Prometheus gets metrics by…", o: ["Waiting to be pushed", "Scraping (pulling) /metrics", "Email", "SSH"], a: 1, why: "Pull model." },
      { q: "An exporter…", o: ["Draws dashboards", "Publishes metrics for Prometheus to scrape", "Sends alerts", "Stores backups"], a: 1, why: "e.g. node_exporter." },
      { q: "Grafana is used for…", o: ["Scanning ports", "Dashboards and alerts", "Compiling code", "Backups"], a: 1, why: "Visualise + alert." },
      { q: "A good alert fires on…", o: ["Every tiny spike", "A sustained threshold breach", "Nothing", "Random times"], a: 1, why: "Avoid alert noise." }
    ],
    links: [["Prometheus — Getting started", "https://prometheus.io/docs/prometheus/latest/getting_started/"], ["Grafana — Getting started", "https://grafana.com/docs/grafana/latest/getting-started/"], ["Google SRE — The four golden signals", "https://sre.google/sre-book/monitoring-distributed-systems/"]]
  });

  // 8.2 Uptime monitoring & status page
  LK.add("cloud", 7, 1, {
    hero: { icon: "🟢", color: C.g, line: "Know the moment a site goes down — and tell your users honestly. Uptime Kuma checks every minute and publishes a status page.",
      learn: ["Uptime vs metrics", "Monitors (HTTP, ping, port)", "Check interval & alerts", "What SLA % really means", "A public status page", "Honest incident comms"] },
    tools: ["Uptime Kuma", "Docker Engine"],
    explain: [
      "Metrics (8.1) show <i>how</i> a system is doing; <b>uptime monitoring</b> answers the blunt question <b>is it up right now?</b> — checked from outside, every minute.",
      "<b>Uptime Kuma</b> is a free, self-hosted tool. You add <b>monitors</b>: check a website (HTTP 200), ping a host, or test a port, every N seconds. If a check fails, it <b>alerts</b> you (Telegram, email, etc.) within a minute.",
      "It tracks your <b>uptime percentage</b>. The '<b>number of nines</b>' matters: 99% allows ~3.65 days of downtime a year; 99.9% ~8.8 hours; 99.99% ~53 minutes. Each extra nine is much harder.",
      "Kuma can publish a <b>status page</b>: a public page showing which services are up/down and recent incidents. During an outage, an honest status page reduces panic and support load.",
      "Good incident communication is part of reliability: acknowledge quickly, say what's affected, give updates, and post a short summary afterwards."
    ],
    concepts: cards([
      ["🟢", "Uptime", "Is it up right now?", "g"],
      ["🔍", "Monitor", "An HTTP/ping/port check.", "b"],
      ["⏱️", "Interval", "How often to check.", "o"],
      ["🔔", "Alert", "Notify on failure.", "r"],
      ["9️⃣", "Nines", "99% vs 99.9% vs 99.99%.", "y"],
      ["📰", "Status page", "Public up/down + incidents.", "t"],
      ["📣", "Incident comms", "Tell users honestly.", "p"],
      ["📉", "SLA", "Promised availability.", "k"]
    ]),
    visuals: [
      { title: "9️⃣ What each 'nine' allows (downtime/year)", html: stats([["99%", "~3.65 days", "r"], ["99.9%", "~8.8 hours", "o"], ["99.99%", "~53 minutes", "y"], ["99.999%", "~5 minutes", "g"]]) },
      { title: "🔍 Kinds of monitor", html: cheat([["HTTP(s)", "expect 200 OK from a URL", "b"], ["Ping", "host responds to ICMP", "t"], ["TCP port", "a port is open", "o"], ["Keyword", "page contains expected text", "g"], ["Interval 60s", "check every minute", "y"]]) },
      { title: "📰 A status page", html: layers([["Website", "🟢 Operational", "g"], ["Results API", "🟡 Degraded (slow)", "y"], ["Login service", "🔴 Down — investigating", "r"], ["Incident note", "'We are aware and working on it (10:05)'", "o"]]) },
      { after: "steps", title: "🎮 Which monitor type?", html: game("classify", { title: "Pick the check", options: ["HTTP", "Ping", "TCP port", "Keyword"],
        items: [["Is the website returning 200?", "HTTP"], ["Is the server reachable at all?", "Ping"], ["Is the database port 5432 open?", "TCP port"], ["Does the page still show 'Welcome'?", "Keyword"]] }) }
    ],
    facts: ["99.9% ('three nines') sounds great but still allows nearly 9 hours of downtime a year — which nine you need depends on how critical the service is.",
      "Checking from outside your network matters: a site can be 'up' on the server but unreachable to users due to a firewall or DNS issue.",
      "A calm, honest status page during an outage builds more trust than silence or vague reassurance."],
    terms: [["uptime", "availability", "🟢"], ["monitor", "a repeated check", "🔍"], ["interval", "check frequency", "⏱️"], ["alert", "failure notification", "🔔"],
      ["nines", "availability levels", "9️⃣"], ["SLA", "service-level agreement", "📉"], ["status page", "public health page", "📰"], ["incident", "an outage/problem", "🚨"], ["degraded", "working but impaired", "🟡"]],
    steps: [
      { do: "Run Uptime Kuma in Docker.", cmd: "docker run -d -p 3001:3001 -v kuma:/app/data --name kuma louislam/uptime-kuma:1", see: "Kuma at http://localhost:3001; create an admin account." },
      { do: "Add an <b>HTTP monitor</b> for a website (e.g. your department site), interval 60s.", see: "A green 'Up' status with a response-time graph." },
      { do: "Add a <b>ping</b> and a <b>TCP port</b> monitor for a lab server.", see: "Each checked every minute." },
      { do: "Set up an <b>alert</b> (e.g. Telegram or email) so a failure notifies you.", see: "A test notification arrives." },
      { do: "Stop the monitored service briefly and watch Kuma detect it.", see: "Status flips to 🔴 Down and you get an alert within a minute." },
      { do: "Create a <b>status page</b> listing your services and publish it.", see: "A public page showing up/down and uptime %." }
    ],
    example: { run: false, outputLabel: "Uptime Kuma dashboard", title: "Monitors and uptime", code: "Uptime Kuma -> Add Monitor -> HTTP(s), URL, interval 60s",
      output: "Website        🟢 Up    99.95% (30d)   avg 118 ms\nResults API    🟢 Up    99.80% (30d)   avg 240 ms\nLab server     🔴 Down  (since 10:03)  -> alert sent\n\nStatus page published at /status",
      note: "Checked from outside every minute, with alerts and a public status page. 99.95% over 30 days is about 22 minutes of downtime — know what your target needs." },
    mistakes: [["False 'down' alerts", "Too-short timeouts or a flaky check — tune the interval/timeout, or require 2 failures."],
      ["Only monitoring from inside", "Also check from outside so you catch DNS/firewall issues users hit."],
      ["No alerting set up", "A monitor with no alert won't wake anyone — configure a notification."],
      ["Silent outages", "Use the status page and post honest updates during incidents."]],
    practice: "Run Uptime Kuma and add three monitors (HTTP, ping, TCP) for lab services, with alerts. Cause a short outage and confirm the alert and the status change. Publish a status page, and write a 3-line incident update you'd post during a real outage.",
    quiz: [
      { q: "Uptime monitoring answers…", o: ["How fast is the CPU?", "Is the service up right now?", "What's the disk size?", "Who logged in?"], a: 1, why: "Availability." },
      { q: "99.9% uptime allows roughly…", o: ["5 minutes/year down", "8.8 hours/year down", "3.65 days/year down", "No downtime"], a: 1, why: "Three nines." },
      { q: "An HTTP monitor checks…", o: ["Disk space", "That a URL returns 200", "CPU load", "The password"], a: 1, why: "Site responding." },
      { q: "A status page is for…", o: ["Hiding outages", "Honestly showing service health to users", "Storing backups", "Scanning ports"], a: 1, why: "Transparent comms." },
      { q: "Best practice during an outage?", o: ["Say nothing", "Acknowledge and give honest updates", "Blame users", "Delete logs"], a: 1, why: "Builds trust." }
    ],
    links: [["Uptime Kuma — GitHub", "https://github.com/louislam/uptime-kuma"], ["Atlassian — Incident communication", "https://www.atlassian.com/incident-management/incident-communication"], ["Uptime % cheat sheet", "https://uptime.is/"]]
  });

  // 8.3 Load testing
  LK.add("cloud", 7, 2, {
    hero: { icon: "🏋️", color: C.r, line: "Results-day traffic crashes many Indian exam portals. Load testing finds the breaking point before real users do.",
      learn: ["Why load test", "Virtual users & RPS", "Latency percentiles (p95/p99)", "Why averages mislead", "k6 basics", "Finding the limit safely"] },
    tools: ["k6 (load testing)"],
    explain: [
      "Exam-results days famously overwhelm portals: thousands of students hit the site at once. <b>Load testing</b> simulates that traffic <b>before</b> the real day, so you find and fix the limits in advance.",
      "A load test runs many <b>virtual users (VUs)</b> making requests, measuring <b>throughput</b> (requests per second) and <b>response time</b>. You ramp up until something gives.",
      "Judge latency by <b>percentiles</b>, not the average. <b>p95</b> = 95% of requests were at least this fast; <b>p99</b> catches the worst 1%. A good average can hide a slow tail — the example below has a median of 120 ms but a p95 of 980 ms.",
      "<b>k6</b> is a popular free load-testing tool: you write a small JavaScript script of what a user does, set the number of VUs and duration, and it reports throughput and p95/p99.",
      "Test <b>safely</b>: only hit systems you own, on a test/staging environment, and never load-test someone else's site (that's effectively a denial-of-service attack — recall the Cyber lab's rules)."
    ],
    concepts: cards([
      ["🏋️", "Load test", "Simulate heavy traffic.", "r"],
      ["👥", "Virtual users", "Simulated concurrent users.", "b"],
      ["🚀", "Throughput", "Requests per second.", "o"],
      ["⏱️", "Latency", "Response time.", "t"],
      ["📊", "p95 / p99", "Tail latency, not the average.", "p"],
      ["📉", "Average lies", "Hides slow outliers.", "y"],
      ["🧪", "k6", "Script-based load tool.", "g"],
      ["⚠️", "Only your own", "Never test others' sites.", "k"]
    ]),
    visuals: [
      { title: "📊 Why percentiles beat the average", html: stats([["120 ms", "median (p50)", "g"], ["980 ms", "p95 — the slow tail", "r"], ["~230 ms", "mean (misleading)", "y"], ["17%", "requests over 500 ms", "o"]]) },
      { title: "🛣️ A load test", html: flow([["📝", "write k6 script", "b"], ["📈", "ramp up VUs", "o"], ["📊", "measure RPS + p95/p99", "p"], ["🧱", "find the breaking point", "r"], ["🛠️", "fix & retest", "g"]]) },
      { title: "📉 Average vs percentiles", html: vs(
        { title: "Average", icon: "📉", color: C.y, points: ["One number for everyone", "A few slow requests get hidden", "Looks fine when some users suffer", "Don't rely on it alone"] },
        { title: "p95 / p99", icon: "📊", color: C.g, points: ["What the slowest users see", "Exposes the slow tail", "The real user experience", "Set targets on these"] }) },
      { after: "steps", title: "🎮 Safe to load test?", html: game("classify", { title: "Allowed?", options: ["OK", "Not OK"],
        items: [["Your own staging site", "OK"], ["A classmate's project with permission, on test", "OK"], ["A public exam portal you don't own", "Not OK"], ["A government website 'to see if it's fast'", "Not OK"], ["Your app in a lab environment", "OK"]] }) }
    ],
    facts: ["Indian exam-results portals (board results, counselling sites) regularly slow or crash under results-day load — exactly what load testing is meant to prevent.",
      "Load-testing a site you don't own is effectively a denial-of-service attack and is illegal under the IT Act — only test your own systems.",
      "The 'slow tail' (p99) often comes from things like database locks or a cold cache that a simple average completely hides."],
    terms: [["load test", "simulate traffic", "🏋️"], ["VU", "virtual user", "👥"], ["RPS", "requests per second", "🚀"], ["latency", "response time", "⏱️"],
      ["percentile", "p50/p95/p99", "📊"], ["throughput", "work per second", "📈"], ["ramp", "increase load over time", "📐"], ["breaking point", "where it fails", "🧱"], ["k6", "load-test tool", "🧪"]],
    steps: [
      { do: "Install k6. Write a small script that requests your <b>staging</b> site's homepage.", see: "A test.js with a default function doing http.get." },
      { do: "Run it with a few virtual users for 30 seconds.", cmd: "k6 run --vus 10 --duration 30s test.js", see: "A summary: requests, RPS, and http_req_duration with p90/p95." },
      { do: "Ramp up VUs (e.g. 10 → 100 → 300) and watch p95/p99 climb.", see: "Latency rising as load increases." },
      { do: "Find the point where p95 breaches your target (say 500 ms) or errors appear.", see: "Your app's practical limit." },
      { do: "Run the Python example to understand percentiles on sample response times.", see: "median 120 ms but p95 980 ms — the tail." },
      { do: "Improve something (add caching / more replicas from Unit 6) and <b>retest</b> to show the gain.", see: "Lower p95 at the same load." }
    ],
    example: { outputLabel: "Output (verified)", title: "Percentiles reveal the slow tail", code: "import math\ntimes = [120, 95, 110, 140, 130, 600, 105, 115, 125, 980, 100, 135]  # ms\ns = sorted(times); n = len(s)\n\ndef pct(p):\n    k = max(0, math.ceil(p/100*n) - 1)\n    return s[k]\n\nprint(f'requests     : {n}')\nprint(f'min          : {min(times)} ms')\nprint(f'median (p50) : {pct(50)} ms')\nprint(f'p95          : {pct(95)} ms')\nprint(f'p99          : {pct(99)} ms')\nprint(f'max          : {max(times)} ms')\nslow = sum(1 for t in times if t > 500)\nprint(f'slow (>500ms): {slow} of {n} ({slow/n*100:.0f}%)')",
      output: "requests     : 12\nmin          : 95 ms\nmedian (p50) : 120 ms\np95          : 980 ms\np99          : 980 ms\nmax          : 980 ms\nslow (>500ms): 2 of 12 (17%)",
      note: "The median looks great (120 ms) but p95 is 980 ms — nearly 1 in 5 requests was slow. Always judge by percentiles, not the average, and set targets on p95/p99." },
    mistakes: [["Judging by the average only", "Use p95/p99 — averages hide the slow tail real users feel."],
      ["Load-testing production during busy hours", "Test on staging; never surprise real users (or crash the real site)."],
      ["Testing someone else's site", "Illegal — only your own systems, with permission."],
      ["One huge spike, no ramp", "Ramp up gradually to find where it degrades, not just whether it dies."]],
    practice: "Load-test your <b>own</b> staging app with k6: ramp from 10 to a few hundred virtual users and record RPS and p95/p99. Find the load where p95 exceeds 500 ms. Make one improvement (caching or extra replicas) and retest to show a lower p95. Never test a site you don't own.",
    quiz: [
      { q: "Load testing is for…", o: ["Breaking other sites", "Finding your own system's limits before real traffic", "Backups", "Scanning ports"], a: 1, why: "Prepare for spikes." },
      { q: "p95 latency means…", o: ["The average", "95% of requests were at least this fast", "The fastest request", "95 requests"], a: 1, why: "A percentile." },
      { q: "Why not trust the average latency?", o: ["It's always wrong", "It hides a slow tail some users feel", "It's too high", "It needs k6"], a: 1, why: "Use percentiles." },
      { q: "k6 tests are written in…", o: ["YAML", "JavaScript", "Python only", "HTML"], a: 1, why: "JS scripts." },
      { q: "You may load-test…", o: ["Any website", "Only systems you own/have permission for", "Government portals", "Banks"], a: 1, why: "Others = illegal DoS." }
    ],
    links: [["k6 — Documentation", "https://grafana.com/docs/k6/latest/"], ["k6 — Get started", "https://grafana.com/docs/k6/latest/get-started/running-k6/"], ["Google SRE — Latency & percentiles", "https://sre.google/sre-book/monitoring-distributed-systems/"]]
  });
})();
