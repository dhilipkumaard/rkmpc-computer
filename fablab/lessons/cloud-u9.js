/* Cloud · Unit 9 — Cloud & full-stack project. REST routing example in 9.2 run and output copied. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 9.1 Cloud fundamentals
  LK.add("cloud", 8, 0, {
    hero: { icon: "☁️", color: C.b, line: "The cloud is renting computers, storage and services by the hour. Learn the big ideas so the jargon stops being scary.",
      learn: ["What 'the cloud' really is", "Regions & availability zones", "IaaS / PaaS / SaaS", "Pay-as-you-go", "Scaling & managed services", "Avoiding surprise bills"] },
    tools: ["Cloud platforms (student access)", "Vercel / Netlify"],
    explain: [
      "<b>The cloud</b> is just someone else's computers that you <b>rent</b> over the internet — servers, storage, databases and ready-made services — paying for what you use instead of buying hardware.",
      "Providers run data centres in <b>regions</b> (geographic areas, e.g. Mumbai) made of <b>availability zones</b> (separate buildings), so your app can survive one failing. Pick a region near your users for speed.",
      "Three service levels: <b>IaaS</b> (rent raw servers — you manage the OS up), <b>PaaS</b> (rent a platform — just push code, like Vercel), <b>SaaS</b> (use finished software — like Gmail). Higher up = less to manage.",
      "<b>Pay-as-you-go</b> is powerful but can surprise you: an always-on big server, or data transfer, adds up. Set <b>budgets and alerts</b>, turn off what you don't use, and prefer free tiers for learning.",
      "The cloud's big wins: <b>scale on demand</b> (Unit 6), <b>managed services</b> (databases, queues you don't maintain), and global reach — the same DevOps skills from this lab, on rented infrastructure."
    ],
    concepts: cards([
      ["☁️", "Cloud", "Rented computers & services.", "b"],
      ["🌏", "Region", "A geographic area of data centres.", "o"],
      ["🏢", "Availability zone", "Separate buildings in a region.", "t"],
      ["🧱", "IaaS", "Rent raw servers.", "p"],
      ["🛝", "PaaS", "Push code, platform manages the rest.", "g"],
      ["📧", "SaaS", "Use finished software.", "y"],
      ["💳", "Pay-as-you-go", "Pay for what you use.", "r"],
      ["🔔", "Budget alerts", "Avoid surprise bills.", "k"]
    ]),
    visuals: [
      { title: "🧱 IaaS vs 🛝 PaaS vs 📧 SaaS", html: layers([["SaaS — use it (Gmail, Classroom)", "you just use the software", "y"], ["PaaS — push code (Vercel, App Engine)", "platform runs & scales it", "g"], ["IaaS — rent servers (EC2, Compute)", "you manage the OS upward", "p"], ["On-prem — your own hardware", "you manage everything", "n"]]) },
      { title: "🌏 Regions & zones", html: flow([["🌏", "Region (Mumbai)", "o"], ["🏢", "Zone A", "t"], ["🏢", "Zone B", "t"], ["🛡️", "survive one zone failing", "g"]]) },
      { title: "💳 Don't get a surprise bill", html: cheat([["Use free tiers for learning", "most providers offer them", "g"], ["Set a budget + alert", "email when spend crosses a limit", "o"], ["Turn off idle resources", "a forgotten server bills 24×7", "r"], ["Watch data transfer", "egress can cost more than compute", "y"], ["Prefer managed free hosts", "Vercel/Netlify for static/Node", "b"]]) },
      { after: "steps", title: "🎮 IaaS, PaaS or SaaS?", html: game("classify", { title: "Which model is it?", options: ["IaaS", "PaaS", "SaaS"],
        items: [["Rent a bare Linux VM you fully manage", "IaaS"], ["Push a Node app to Vercel; it runs it", "PaaS"], ["Use Gmail in a browser", "SaaS"], ["A managed Kubernetes/compute instance", "IaaS"], ["Google Classroom", "SaaS"]] }) }
    ],
    facts: ["Major providers have regions in India (e.g. Mumbai, Hyderabad, Delhi) — choosing a nearby region lowers latency for Indian users.",
      "The biggest cloud bill shocks usually come from forgotten always-on servers and data-transfer (egress) charges, not from the obvious compute.",
      "For student projects, free tiers plus free hosts like Vercel/Netlify cover almost everything you need."],
    terms: [["cloud", "rented computing", "☁️"], ["region", "geographic area", "🌏"], ["availability zone", "isolated data centre", "🏢"], ["IaaS", "infrastructure as a service", "🧱"],
      ["PaaS", "platform as a service", "🛝"], ["SaaS", "software as a service", "📧"], ["elasticity", "scale up/down on demand", "↔️"], ["managed service", "provider runs it for you", "🤝"], ["egress", "data leaving the cloud (billed)", "📤"]],
    steps: [
      { do: "List the services your projects need: a web host, maybe a database, storage, a domain.", see: "A short requirements list." },
      { do: "For each, decide the model: would PaaS (push code) or a managed service save you work vs IaaS (a raw server)?", see: "A model chosen per service." },
      { do: "Create a free account on a student-friendly platform (and/or Vercel/Netlify for the frontend).", see: "Access to a free tier." },
      { do: "Deploy a simple static site to <b>Vercel/Netlify</b> to feel PaaS (you did this in Unit 5.3).", see: "A live URL in minutes, no server to manage." },
      { do: "Set a <b>budget alert</b> (even a small one) so you're emailed if spend starts.", see: "A safety net against surprise bills." },
      { do: "Note which region is nearest your users and why it matters.", see: "A region choice with a reason (latency)." }
    ],
    example: { run: false, outputLabel: "Choosing a model", title: "Which service model fits each need?", code: "Need                     -> Model   -> Example",
      output: "Host a React/Node app     -> PaaS    -> Vercel / Netlify (just push)\nA Linux box you control    -> IaaS    -> a cloud VM (you patch it)\nEmail for the dept         -> SaaS    -> a hosted email service\nA database you don't manage-> managed -> a managed Postgres\nStore files/images         -> managed -> object storage (S3-like)",
      note: "Pick the highest level that fits — less to manage, fewer mistakes. Use IaaS only when you truly need control. For learning, free tiers + Vercel/Netlify go a long way." },
    mistakes: [["Surprise bill", "Set budgets/alerts, use free tiers, and turn off idle resources."],
      ["Choosing IaaS for everything", "PaaS/managed services remove huge amounts of maintenance."],
      ["Ignoring region", "A far region adds latency; pick one near your users."],
      ["Leaving test servers running", "They bill 24×7 — shut them down when done."]],
    practice: "For your full-stack project, write a one-page plan: which parts go to PaaS/managed services vs a server you manage, which region, and your free-tier + budget-alert strategy. Deploy the frontend to Vercel/Netlify to experience PaaS.",
    quiz: [
      { q: "The cloud is basically…", o: ["Magic", "Renting computers & services over the internet", "Only storage", "A VPN"], a: 1, why: "Pay-as-you-go computing." },
      { q: "PaaS means…", o: ["Rent raw servers", "Push code; the platform runs it", "Finished software", "Your own hardware"], a: 1, why: "e.g. Vercel." },
      { q: "A region is divided into…", o: ["Containers", "Availability zones", "Pods", "Branches"], a: 1, why: "Separate buildings for resilience." },
      { q: "Surprise cloud bills usually come from…", o: ["Reading docs", "Forgotten always-on resources & egress", "Free tiers", "Budgets"], a: 1, why: "Idle servers + data transfer." },
      { q: "For Indian users you should pick a region…", o: ["Anywhere", "Near them (e.g. Mumbai)", "The cheapest only", "In another continent"], a: 1, why: "Lower latency." }
    ],
    links: [["AWS — What is cloud computing?", "https://aws.amazon.com/what-is-cloud-computing/"], ["Google Cloud — Regions & zones", "https://cloud.google.com/docs/geography-and-regions"], ["Red Hat — IaaS vs PaaS vs SaaS", "https://www.redhat.com/en/topics/cloud-computing/iaas-vs-paas-vs-saas"]]
  });

  // 9.2 REST API + React frontend
  LK.add("cloud", 8, 1, {
    hero: { icon: "🔗", color: C.t, line: "How modern apps are built: a backend serves data over a REST API, and a React frontend fetches and shows it.",
      learn: ["What a REST API is", "Methods & status codes", "JSON", "Express endpoints", "React fetching data", "CORS & the /api path"] },
    tools: ["Node.js + Express", "React (Vite)"],
    explain: [
      "Modern apps split in two: a <b>backend</b> that holds the data and logic, and a <b>frontend</b> that users see. They talk over a <b>REST API</b> — URLs (endpoints) the frontend calls to get or change data.",
      "REST uses HTTP <b>methods</b>: <b>GET</b> (read), <b>POST</b> (create), <b>PUT/PATCH</b> (update), <b>DELETE</b> (remove), and returns <b>status codes</b>: 200 OK, 201 Created, 404 Not Found, 405 Method Not Allowed, 500 error. Data is usually <b>JSON</b>.",
      "The backend (here <b>Node + Express</b>) defines endpoints: <code>GET /api/students</code> returns the list, <code>GET /api/students/23CE01</code> returns one, <code>POST /api/students</code> creates one. The example below models exactly this routing.",
      "The <b>React</b> frontend <code>fetch()</code>es those endpoints and renders the result — a list of students, a form to add one. It never touches the database directly; it only talks to the API.",
      "Two practical things: handle <b>CORS</b> (the browser's cross-origin rules) or serve both behind one domain (the Nginx <code>/api</code> proxy from Unit 4.2), and never trust input — validate on the backend (recall the Cyber lab)."
    ],
    concepts: cards([
      ["🔗", "REST API", "URLs the frontend calls.", "t"],
      ["🔧", "Methods", "GET/POST/PUT/DELETE.", "b"],
      ["🔢", "Status codes", "200/201/404/500…", "o"],
      ["🧾", "JSON", "The data format.", "g"],
      ["🖥️", "Express", "Node backend framework.", "p"],
      ["⚛️", "React", "The frontend library.", "y"],
      ["📡", "fetch()", "Frontend calls the API.", "r"],
      ["🔀", "/api proxy", "One domain via Nginx.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Frontend ↔ API ↔ data", html: flow([["⚛️", "React (fetch)", "y"], ["📡", "GET /api/students", "r"], ["🖥️", "Express handler", "p"], ["🗄️", "data / DB", "o"], ["🧾", "JSON back", "g"]]) },
      { title: "🔧 Methods & status codes", html: cheat([["GET /api/students", "list all → 200", "b"], ["GET /api/students/:id", "one → 200, or 404", "t"], ["POST /api/students", "create → 201", "g"], ["PUT /api/students/:id", "update → 200", "o"], ["DELETE /api/students/:id", "remove → 200/204", "r"], ["bad method", "→ 405 Method Not Allowed", "y"]]) },
      { title: "⚛️ React fetching the API", html: out("App.jsx (excerpt)", "const [students, setStudents] = useState([]);\nuseEffect(() => {\n  fetch('/api/students')\n    .then(r => r.json())\n    .then(setStudents);\n}, []);\nreturn <ul>{students.map(s =>\n  <li key={s.roll}>{s.name} — {s.marks}</li>)}</ul>;") },
      { after: "steps", title: "🎮 Method → status code", html: game("classify", { title: "What should the API return?", options: ["200 OK", "201 Created", "404 Not Found", "405 Not Allowed"],
        items: [["GET an existing student", "200 OK"], ["POST a new student", "201 Created"], ["GET a student that doesn't exist", "404 Not Found"], ["DELETE on a read-only list endpoint", "405 Not Allowed"]] }) }
    ],
    facts: ["REST was described by Roy Fielding in 2000; its simplicity (plain HTTP + JSON) is why it became the default way apps talk.",
      "Returning the right status code matters: frontends and tools rely on 200 vs 404 vs 500 to behave correctly.",
      "Serving the frontend and API under one domain (via the Nginx /api proxy) avoids most CORS headaches."],
    terms: [["REST", "HTTP-based API style", "🔗"], ["endpoint", "a URL the API serves", "📍"], ["method", "GET/POST/PUT/DELETE", "🔧"], ["status code", "200/404/500…", "🔢"],
      ["JSON", "data format", "🧾"], ["Express", "Node web framework", "🖥️"], ["React", "UI library", "⚛️"], ["fetch", "browser HTTP call", "📡"], ["CORS", "cross-origin rules", "🔀"]],
    steps: [
      { do: "Build a small <b>Express</b> backend with <code>GET /api/students</code> and <code>POST /api/students</code> returning JSON.", see: "curl localhost:3000/api/students returns a JSON array." },
      { do: "Add <code>GET /api/students/:roll</code> that returns one student or 404.", see: "A known roll → 200; an unknown roll → 404." },
      { do: "Create a <b>React (Vite)</b> frontend that fetches /api/students and lists them.", see: "The students shown in the browser." },
      { do: "Add a form that POSTs a new student and refreshes the list.", see: "Submitting adds a student (201) and it appears." },
      { do: "Serve both behind <b>Nginx</b> (static site at /, API at /api) — your Unit 4.2 setup — to avoid CORS.", see: "One domain; the frontend calls /api with no CORS issues." },
      { do: "Run the Python example to see the routing + status-code logic the backend follows.", see: "Each method/path mapped to a status and response." }
    ],
    example: { outputLabel: "Output (verified) — REST routing logic", title: "How an endpoint maps method + path → status", code: "students = {'23CE01': {'name': 'Arun', 'marks': 82}}\n\ndef handle(method, path):\n    if method == 'GET' and path == '/api/students':\n        return 200, list(students.values())\n    if method == 'GET' and path.startswith('/api/students/'):\n        roll = path.rsplit('/', 1)[1]\n        if roll in students: return 200, students[roll]\n        return 404, {'error': 'not found'}\n    if method == 'POST' and path == '/api/students':\n        return 201, {'created': True}\n    return 405, {'error': 'method not allowed'}\n\nfor m, p in [('GET','/api/students'), ('GET','/api/students/23CE01'),\n             ('GET','/api/students/99XX99'), ('POST','/api/students'),\n             ('DELETE','/api/students')]:\n    code, body = handle(m, p)\n    print(f'{m:6} {p:22} -> {code} {body}')",
      output: "GET    /api/students          -> 200 [{'name': 'Arun', 'marks': 82}]\nGET    /api/students/23CE01   -> 200 {'name': 'Arun', 'marks': 82}\nGET    /api/students/99XX99   -> 404 {'error': 'not found'}\nPOST   /api/students          -> 201 {'created': True}\nDELETE /api/students          -> 405 {'error': 'method not allowed'}",
      note: "This is exactly what Express does: match the method and path, return the right status and JSON. The React frontend just fetches these endpoints and renders the JSON." },
    mistakes: [["CORS errors in the browser", "Serve both under one domain (Nginx /api proxy), or set CORS headers on the backend."],
      ["Always returning 200", "Use correct codes — 201 for created, 404 for missing, 400 for bad input."],
      ["Frontend talks to the DB", "It should only call the API; the backend owns the data."],
      ["Trusting input", "Validate on the backend — never rely on the frontend (Cyber lab)."]],
    practice: "Build a small full-stack app: an Express API with GET/POST (and a :id route returning 404 when missing), and a React frontend that lists items and adds one via a form. Serve both behind Nginx so the frontend calls <code>/api</code>. Test each endpoint with curl and check the status codes.",
    quiz: [
      { q: "A REST API is…", o: ["A database", "URLs the frontend calls to get/change data", "A firewall", "A container"], a: 1, why: "HTTP endpoints + JSON." },
      { q: "Which method creates a resource?", o: ["GET", "POST", "DELETE", "HEAD"], a: 1, why: "POST → 201." },
      { q: "A request for a missing item returns…", o: ["200", "201", "404", "500"], a: 2, why: "Not Found." },
      { q: "The React frontend gets data using…", o: ["SQL directly", "fetch() to the API", "SSH", "Docker"], a: 1, why: "It calls the API." },
      { q: "To avoid CORS you can…", o: ["Disable the API", "Serve frontend + API under one domain (/api proxy)", "Use FTP", "Nothing"], a: 1, why: "Same origin." }
    ],
    links: [["Express — Routing", "https://expressjs.com/en/guide/routing.html"], ["React — Fetching data (useEffect)", "https://react.dev/reference/react/useEffect"], ["MDN — HTTP methods & status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods"]]
  });

  // 9.3 Ship it
  LK.add("cloud", 8, 2, {
    hero: { icon: "🚀", color: C.g, line: "The capstone: take your full-stack app and ship it properly — Compose, CI/CD, HTTPS, monitoring and backups, all together.",
      learn: ["Putting the lab together", "Containerise the whole app", "Pipeline to deploy", "HTTPS + domain", "Monitoring & uptime", "Backups & a runbook"] },
    tools: ["Docker Compose", "GitHub Actions", "Prometheus + Grafana", "restic (backups)"],
    explain: [
      "This is where every unit of the Cloud lab comes together. You take the full-stack app (Unit 9.2) and <b>ship it</b> the way a real team would — reliably, securely and repeatably.",
      "<b>Package</b> it with <b>Docker Compose</b> (Unit 4): frontend, backend, database and an Nginx reverse proxy, started with one command.",
      "<b>Automate</b> with a <b>CI/CD pipeline</b> (Unit 5): every push runs tests, builds images, and deploys on green. Add <b>HTTPS</b> and a domain (Unit 4.3) so it's secure.",
      "<b>Operate</b> it: <b>monitoring</b> (Prometheus + Grafana, Unit 8.1), <b>uptime</b> checks and a status page (8.2), and tested <b>backups</b> (Unit 7.3). Write a short <b>runbook</b>: how to deploy, how to roll back, who to call.",
      "Finish with the documentation habits from the IoT lab: a clear README, architecture diagram and a demo. That's a project you can show an employer — and the whole point of the Fab Lab."
    ],
    concepts: cards([
      ["🧩", "Compose", "Package the whole app.", "b"],
      ["⚙️", "CI/CD", "Test → build → deploy.", "o"],
      ["🔒", "HTTPS + domain", "Secure and reachable.", "t"],
      ["📈", "Monitoring", "Metrics + dashboards.", "p"],
      ["🟢", "Uptime", "Checks + status page.", "g"],
      ["💾", "Backups", "Automatic + tested.", "y"],
      ["📓", "Runbook", "Deploy/rollback/on-call.", "r"],
      ["📦", "Docs + demo", "Show it off.", "k"]
    ]),
    visuals: [
      { title: "🧱 The shipped app", html: layers([["Nginx (HTTPS, /api proxy)", "the front door — Units 4.2, 4.3", "t"], ["React frontend", "the UI — Unit 9.2", "y"], ["Express API", "the backend — Unit 9.2", "p"], ["Database (+ volume)", "data, backed up — Units 4.1, 7.3", "o"], ["Monitoring + uptime", "Prometheus/Grafana/Kuma — Unit 8", "g"]]) },
      { title: "🛣️ From push to live, safely", html: flow([["⬆️", "git push", "b"], ["🧪", "CI: test + build", "o"], ["🚢", "deploy (on green)", "g"], ["🔒", "HTTPS", "t"], ["📈", "monitor + alert", "p"]]) },
      { title: "📓 A tiny runbook", html: cheat([["Deploy", "push to main → pipeline deploys", "g"], ["Rollback", "redeploy previous version / revert", "o"], ["Health", "Grafana dashboard + Kuma status page", "b"], ["Backups", "restic daily, tested monthly", "y"], ["On-call", "who to contact, how", "r"]]) },
      { after: "steps", title: "🎮 Which unit gave you this?", html: game("classify", { title: "Trace each piece back", options: ["Compose/Nginx (U4)", "CI/CD (U5)", "Monitoring (U8)", "Backups (U7)"],
        items: [["Multi-container app + reverse proxy", "Compose/Nginx (U4)"], ["Deploy automatically on green", "CI/CD (U5)"], ["Dashboards and uptime checks", "Monitoring (U8)"], ["Automatic, tested restores", "Backups (U7)"]] }) }
    ],
    facts: ["Everything in this capstone is something you already built earlier in the lab — shipping is assembling the pieces, not learning ten new tools.",
      "A one-page runbook (deploy, rollback, health, on-call) is what turns 'it works on my laptop' into 'the team can run it'.",
      "The department website you've been editing is itself a small version of this: Git → CI → deploy → live."],
    terms: [["ship", "deliver to production", "🚀"], ["Compose", "multi-container packaging", "🧩"], ["CI/CD", "automated test→deploy", "⚙️"], ["HTTPS", "secure traffic", "🔒"],
      ["monitoring", "metrics + alerts", "📈"], ["uptime", "availability checks", "🟢"], ["backups", "recoverable copies", "💾"], ["runbook", "operational guide", "📓"], ["capstone", "final integrating project", "🏔️"]],
    steps: [
      { do: "Write a <b>docker-compose.yml</b> for the whole app: frontend, backend, database (with a volume) and Nginx (reverse proxy + HTTPS).", see: "docker compose up brings the full app online." },
      { do: "Add a <b>CI/CD pipeline</b>: on push, test, build images, and deploy on green (Unit 5).", see: "A push results in a live update." },
      { do: "Put it on a <b>domain with HTTPS</b> (Certbot, Unit 4.3).", see: "The padlock on your app's URL." },
      { do: "Add <b>monitoring</b> (Prometheus + Grafana) and <b>uptime</b> (Kuma + status page).", see: "Dashboards and an up/down status page." },
      { do: "Set up <b>automatic, tested backups</b> of the database (restic, Unit 7.3).", see: "Daily backups with a verified restore." },
      { do: "Write the <b>README</b>, an architecture diagram, a short <b>runbook</b>, and record a demo.", see: "A complete, presentable, operable project." }
    ],
    example: { run: false, outputLabel: "The whole stack, one command", title: "Bringing the shipped app up", code: "docker compose up -d\ndocker compose ps",
      output: "NAME            SERVICE    STATUS    PORTS\nmyapp-nginx-1   nginx      Up        0.0.0.0:443->443/tcp, 80->80\nmyapp-web-1     web        Up        (internal)\nmyapp-api-1     api        Up        (internal)\nmyapp-db-1      db         Up        (internal, volume: dbdata)\n# + CI deploys on push, Grafana watches it, Kuma checks uptime, restic backs up the DB",
      note: "Frontend, API, database and HTTPS proxy — one command, one domain. Add the pipeline, monitoring and backups and you have a professionally shipped app built entirely from this lab's skills." },
    mistakes: [["Trying to learn new tools now", "It's assembly — reuse Compose, CI/CD, HTTPS, monitoring, backups you already built."],
      ["No rollback or runbook", "Write how to deploy and undo, and keep backups — ops matters as much as code."],
      ["Secrets in the repo/images", "Use env/Secrets (Units 2.3, 6.3); never commit them."],
      ["Shipping without monitoring/backups", "An app you can't observe or restore isn't really production-ready."]],
    practice: "Capstone: ship your full-stack app end to end — Compose (frontend + API + DB + Nginx/HTTPS), a CI/CD pipeline that deploys on green, Prometheus/Grafana + Uptime Kuma, and tested restic backups of the database. Deliver a README, an architecture diagram, a one-page runbook and a short demo video.",
    quiz: [
      { q: "'Shipping' the app mostly means…", o: ["Learning ten new tools", "Assembling the pieces you already built", "Rewriting everything", "Deleting tests"], a: 1, why: "Integration capstone." },
      { q: "The whole app is packaged with…", o: ["A single Dockerfile only", "Docker Compose (several services)", "FTP", "A VM image"], a: 1, why: "Multi-container." },
      { q: "Deploys happen…", o: ["By hand each time", "Automatically on a green pipeline", "Never", "Once a year"], a: 1, why: "CI/CD." },
      { q: "A runbook covers…", o: ["Only the code", "Deploy, rollback, health, backups, on-call", "The logo", "Nothing"], a: 1, why: "How to operate it." },
      { q: "A production-ready app also needs…", o: ["Just code", "Monitoring, uptime checks and tested backups", "More colours", "Fewer tests"], a: 1, why: "Observable + recoverable." }
    ],
    links: [["Docker — Multi-container apps", "https://docs.docker.com/get-started/workshop/07_multi_container/"], ["GitHub Actions — Deployments", "https://docs.github.com/en/actions/deployment"], ["Google SRE — Writing runbooks/playbooks", "https://sre.google/workbook/engagement-model/"]]
  });
})();
