/* Cloud · Unit 4 — Docker Compose & Nginx. YAML/config shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 4.1 Multi-container apps
  LK.add("cloud", 3, 0, {
    hero: { icon: "🎼", color: C.b, line: "Real apps are several containers — app, database, proxy. Docker Compose starts them all together with one file and one command.",
      learn: ["Why multiple containers", "docker-compose.yml", "services, ports, volumes", "A container network", "depends_on & env vars", "up / down / logs"] },
    tools: ["Docker Compose", "Docker Engine"],
    explain: [
      "A real application is usually <b>several containers</b>: the web app, a database, maybe a cache and a proxy. Starting each by hand with long <code>docker run</code> commands is error-prone.",
      "<b>Docker Compose</b> describes the whole app in one <b>docker-compose.yml</b> file: each container is a <b>service</b>, with its image, ports, volumes and settings. Then <code>docker compose up</code> starts everything together.",
      "Compose automatically puts the services on a private <b>network</b> where they reach each other <b>by service name</b> — the app connects to the database at host <code>db</code>, no IP needed.",
      "Useful keys: <code>ports</code> (publish to the host), <code>volumes</code> (persist data), <code>environment</code> (settings/passwords via env vars), and <code>depends_on</code> (start order).",
      "Daily commands: <code>docker compose up -d</code> (start in background), <code>docker compose logs -f</code> (watch output), <code>docker compose down</code> (stop and remove). One file, one command — the whole stack."
    ],
    concepts: cards([
      ["🎼", "Compose", "Define multi-container apps.", "b"],
      ["📄", "compose.yml", "One file for the whole stack.", "o"],
      ["🧩", "Service", "One container in the app.", "g"],
      ["🕸️", "Compose network", "Services reach each other by name.", "t"],
      ["🔧", "environment", "Settings & secrets as env vars.", "p"],
      ["⛓️", "depends_on", "Start order.", "y"],
      ["💾", "volumes", "Persist data (e.g. the DB).", "r"],
      ["🚀", "up / down", "Start / stop the whole app.", "k"]
    ]),
    visuals: [
      { title: "🎼 One file, several services", html: flow([["🌐", "web (app)", "b"], ["🗄️", "db (database)", "o"], ["🔀", "proxy (nginx)", "p"], ["🚀", "docker compose up", "g"]]) },
      { title: "📄 A docker-compose.yml", html: out("docker-compose.yml", "services:\n  web:\n    build: .\n    ports: [\"3000:3000\"]\n    environment:\n      - DB_HOST=db\n    depends_on: [db]\n  db:\n    image: postgres:16\n    environment:\n      - POSTGRES_PASSWORD=${DB_PASSWORD}\n    volumes:\n      - dbdata:/var/lib/postgresql/data\nvolumes:\n  dbdata:") },
      { title: "🕸️ Services talk by name", html: layers([["web connects to 'db'", "no IP needed — Compose DNS", "b"], ["Private network", "created automatically", "t"], ["ports: only where published", "3000 reachable from your PC", "g"], ["db not published", "only web can reach it (safer)", "o"]]) },
      { after: "steps", title: "🎮 Which compose key?", html: game("classify", { title: "What does each key do?", options: ["ports", "volumes", "environment", "depends_on"],
        items: [["Publish 3000 to the host", "ports"], ["Keep the database data", "volumes"], ["Set a password via a variable", "environment"], ["Start db before web", "depends_on"]] }) }
    ],
    facts: ["Compose creates a default network for your app, so you almost never deal with container IPs.",
      "Not publishing the database port (no ports: for db) means only your app can reach it — a simple security win.",
      "docker compose (v2, a plugin) replaced the older docker-compose (v1) command; the file format is the same."],
    terms: [["Compose", "multi-container tool", "🎼"], ["service", "a container definition", "🧩"], ["compose file", "docker-compose.yml", "📄"], ["network", "private link between services", "🕸️"],
      ["volume", "persistent data", "💾"], ["environment", "env-var settings", "🔧"], ["depends_on", "start order", "⛓️"], ["up/down", "start/stop stack", "🚀"], [".env file", "values for ${VARS}", "🗝️"]],
    steps: [
      { do: "In your app folder, create a <b>docker-compose.yml</b> with a web service (your image) and a db service (postgres).", see: "A compose file like the example." },
      { do: "Put the DB password in a <b>.env</b> file (and .gitignore it).", cmd: "echo 'DB_PASSWORD=lab_secret' > .env", see: "${DB_PASSWORD} will be filled from here." },
      { do: "Start the whole app in the background.", cmd: "docker compose up -d", see: "'Creating web ... done', 'Creating db ... done'." },
      { do: "Check status and watch logs.", cmd: "docker compose ps\ndocker compose logs -f web", see: "Both services running; web's log output." },
      { do: "Confirm web reaches db <b>by name</b> (host 'db') — no IPs.", see: "The app connects to the database successfully." },
      { do: "Stop and remove everything.", cmd: "docker compose down", see: "Containers and the network removed (the named volume stays)." }
    ],
    example: { run: false, outputLabel: "docker compose up", title: "Starting the whole stack", code: "docker compose up -d\ndocker compose ps",
      output: "[+] Running 3/3\n ✔ Network myapp_default  Created\n ✔ Container myapp-db-1   Started\n ✔ Container myapp-web-1  Started\nNAME           IMAGE        STATUS         PORTS\nmyapp-web-1    myapp        Up             0.0.0.0:3000->3000/tcp\nmyapp-db-1     postgres:16  Up             5432/tcp",
      note: "One command brought up the app, the database and a private network. Note db has no published host port — only web (on 3000) is reachable from outside." },
    mistakes: [["web can't reach db", "Use the service name ('db') as the host, and depends_on for order."],
      ["Password hard-coded in the YAML", "Use ${VARS} and a .env file (gitignored)."],
      ["Data lost on down", "Named volumes survive 'down'; use 'down -v' only when you really want to delete data."],
      ["Old 'docker-compose' errors", "Use the v2 'docker compose' (space) command."]],
    practice: "Write a docker-compose.yml for your app + a Postgres (or MySQL) database. Use a .env for the password, a volume for the data, and depends_on. Bring it up, confirm the app talks to the DB by name, then down it — proving the data survives when you bring it back up.",
    quiz: [
      { q: "Docker Compose lets you…", o: ["Run one container only", "Define and start several containers together", "Replace Git", "Scan ports"], a: 1, why: "Multi-container apps." },
      { q: "Services reach each other by…", o: ["IP address only", "Service name (Compose DNS)", "MAC address", "Email"], a: 1, why: "Name-based networking." },
      { q: "To keep the database data, use…", o: ["ports", "a volume", "depends_on", "environment"], a: 1, why: "Volumes persist data." },
      { q: "Passwords should go in…", o: ["The YAML directly", "A .env file (gitignored)", "The README", "A comment"], a: 1, why: "Keep secrets out of Git." },
      { q: "Start the whole app with…", o: ["docker run", "docker compose up", "git push", "nginx"], a: 1, why: "One command." }
    ],
    links: [["Docker Compose — Overview", "https://docs.docker.com/compose/"], ["Compose — file reference", "https://docs.docker.com/reference/compose-file/"], ["Docker — Multi-container apps", "https://docs.docker.com/get-started/workshop/07_multi_container/"]]
  });

  // 4.2 Nginx reverse proxy
  LK.add("cloud", 3, 1, {
    hero: { icon: "🔀", color: C.g, line: "One door for everything: Nginx serves your website and quietly forwards /api to the backend — the standard web setup.",
      learn: ["What a reverse proxy is", "Serving static files", "Forwarding /api to the app", "proxy_pass", "Why use a proxy", "In Docker Compose"] },
    tools: ["Nginx", "Docker Compose"],
    explain: [
      "<b>Nginx</b> is a fast web server often used as a <b>reverse proxy</b>: it sits in front of your apps as the single public entry point and decides where each request goes.",
      "Typical setup: Nginx <b>serves the static website</b> (HTML/CSS/JS) directly, and <b>forwards</b> requests that start with <code>/api</code> to the backend app container. The browser only ever talks to Nginx.",
      "The key directive is <b>proxy_pass</b>: <code>location /api/ { proxy_pass http://web:3000/; }</code> sends /api requests to the app service (by name, in Compose).",
      "Why bother? One public port for everything, the backend stays private, you can add <b>HTTPS</b> in one place (Lesson 4.3), serve static files efficiently, and later load-balance across several app copies.",
      "In Compose you add an <b>nginx</b> service that publishes port 80 and mounts your config — now it's the front door for your whole stack."
    ],
    concepts: cards([
      ["🔀", "Reverse proxy", "Front door that routes requests.", "g"],
      ["🌐", "Nginx", "Fast web server / proxy.", "b"],
      ["📄", "Static files", "HTML/CSS/JS served directly.", "t"],
      ["➡️", "proxy_pass", "Forward to the backend.", "o"],
      ["🧭", "location", "Rule for a URL path.", "p"],
      ["🔒", "One entry point", "Backend stays private.", "y"],
      ["🏷️", "upstream", "The app it forwards to.", "r"],
      ["⚖️", "Load balance", "Spread across copies (later).", "k"]
    ]),
    visuals: [
      { title: "🔀 One front door", html: flow([["🌍", "Browser", "b"], ["🔀", "Nginx :80", "g"], ["📄", "/ → static site", "t"], ["➡️", "/api → web:3000", "o"]]), caption: "Nginx serves the site and forwards API calls to the backend." },
      { title: "📄 An Nginx proxy config", html: out("nginx.conf (server block)", "server {\n  listen 80;\n  location / {\n    root /usr/share/nginx/html;   # the static website\n    try_files $uri /index.html;\n  }\n  location /api/ {\n    proxy_pass http://web:3000/;  # forward to the app service\n    proxy_set_header Host $host;\n  }\n}") },
      { title: "🔒 Why a reverse proxy?", html: cheat([["One public port (80/443)", "simpler, safer", "g"], ["Backend not exposed", "only Nginx is public", "o"], ["HTTPS in one place", "terminate TLS here (4.3)", "t"], ["Serve static files fast", "Nginx is great at this", "b"], ["Load balancing", "spread to many app copies", "p"]]) },
      { after: "steps", title: "🎮 Who handles this request?", html: game("classify", { title: "Static file or proxied to the app?", options: ["Served by Nginx", "Proxied to app"],
        items: [["GET / (index.html)", "Served by Nginx"], ["GET /api/students", "Proxied to app"], ["GET /style.css", "Served by Nginx"], ["POST /api/login", "Proxied to app"], ["GET /logo.png", "Served by Nginx"]] }) }
    ],
    facts: ["Nginx powers a huge share of the world's busiest websites, partly because it handles many connections very efficiently.",
      "A reverse proxy (client → proxy → server) is the mirror image of a forward proxy (like the one in the Cyber lab, which sat in front of the browser).",
      "Because the browser only talks to Nginx, you can change or scale the backend without the browser noticing."],
    terms: [["Reverse proxy", "front-of-server router", "🔀"], ["Nginx", "web server/proxy", "🌐"], ["static files", "pre-made HTML/CSS/JS", "📄"], ["proxy_pass", "forward directive", "➡️"],
      ["location", "URL path rule", "🧭"], ["upstream", "backend target", "🏷️"], ["server block", "a site's config", "🧱"], ["TLS termination", "handle HTTPS at the proxy", "🔒"], ["load balancing", "spread requests", "⚖️"]],
    steps: [
      { do: "Add an <b>nginx</b> service to your docker-compose.yml, publishing port 80 and mounting a config file.", see: "nginx:80 as the new front door." },
      { do: "Write <b>nginx.conf</b>: serve static files at <code>/</code> and proxy <code>/api/</code> to <code>http://web:3000/</code>.", see: "A server block like the example." },
      { do: "Put a simple index.html in the static folder Nginx serves.", see: "A home page to test." },
      { do: "Bring the stack up.", cmd: "docker compose up -d", see: "nginx, web and db all running." },
      { do: "Test both paths.", cmd: "curl http://localhost/\ncurl http://localhost/api/health", see: "/ returns your page; /api/health is answered by the backend." },
      { do: "Confirm the backend is <b>not</b> directly reachable (no published port for web).", see: "Only Nginx (port 80) is public." }
    ],
    example: { run: false, outputLabel: "Two paths, one door", title: "Static site + proxied API", code: "curl http://localhost/\ncurl http://localhost/api/health",
      output: "$ curl http://localhost/\n<!DOCTYPE html><html>... Student Portal home ...</html>\n\n$ curl http://localhost/api/health\n{\"status\":\"ok\"}        # served by the backend via proxy_pass",
      note: "The browser only ever hits Nginx on port 80. '/' is a static file; '/api/...' is quietly forwarded to the app container — exactly how most web apps are deployed." },
    mistakes: [["502 Bad Gateway", "The backend name/port in proxy_pass is wrong, or the app isn't up yet — check the service name and depends_on."],
      ["/api returns the static page", "Your location /api/ block is missing or ordered wrong."],
      ["Backend still public", "Remove the published port from the web service; let Nginx be the only entry."],
      ["Config changes ignored", "Reload Nginx (docker compose restart nginx) after editing the config."]],
    practice: "Add Nginx to your Compose stack as a reverse proxy: serve a static home page at <code>/</code> and forward <code>/api/</code> to your backend. Remove the backend's public port so only Nginx is exposed. Test both paths with curl and a browser.",
    quiz: [
      { q: "A reverse proxy…", o: ["Hides your browser", "Is the front door that routes requests to backends", "Encrypts files", "Is a database"], a: 1, why: "Client → proxy → server." },
      { q: "proxy_pass does what?", o: ["Serves a static file", "Forwards the request to a backend", "Blocks the request", "Logs in"], a: 1, why: "Sends to the app." },
      { q: "In Compose, Nginx forwards to the app using…", o: ["Its IP", "The service name (e.g. web)", "Its MAC", "localhost"], a: 1, why: "Compose DNS." },
      { q: "A benefit of a reverse proxy is…", o: ["More public ports", "One entry point + backend stays private", "Slower sites", "No HTTPS"], a: 1, why: "Simpler and safer." },
      { q: "GET /style.css is…", o: ["Proxied to the app", "Served by Nginx as a static file", "Blocked", "A database query"], a: 1, why: "Static content." }
    ],
    links: [["Nginx — Beginner's guide", "https://nginx.org/en/docs/beginners_guide.html"], ["Nginx — Reverse proxy", "https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/"], ["Docker — Nginx official image", "https://hub.docker.com/_/nginx"]]
  });

  // 4.3 HTTPS basics
  LK.add("cloud", 3, 2, {
    hero: { icon: "🔒", color: C.r, line: "The padlock explained: how TLS certificates secure a site, and how Let's Encrypt gives you one free and automatically.",
      learn: ["What HTTPS/TLS does", "Certificates & the CA", "The handshake (simple)", "Let's Encrypt (free certs)", "Certbot & auto-renewal", "HTTP → HTTPS redirect"] },
    tools: ["Nginx", "Let's Encrypt"],
    explain: [
      "<b>HTTPS</b> is HTTP wrapped in <b>TLS</b> encryption (you met clear-text vs encrypted in the Cyber lab). It does two things: <b>encrypts</b> traffic so no one on the path can read it, and <b>proves identity</b> so you know you're really talking to the right site.",
      "Identity comes from a <b>certificate</b> issued by a <b>Certificate Authority (CA)</b> that browsers trust. The certificate links your domain name to a public key; the padlock means the browser verified it.",
      "The <b>TLS handshake</b> (simplified): the browser checks the certificate, they agree on keys, and from then on everything is encrypted — like HTTPS in the Cyber lab, but now you're the one setting it up.",
      "<b>Let's Encrypt</b> is a free, automated CA. The <b>Certbot</b> tool requests a certificate, proves you control the domain, installs it into Nginx, and sets up <b>automatic renewal</b> (certs last 90 days).",
      "Finish by <b>redirecting HTTP → HTTPS</b> so everyone always uses the secure version. Encryption + a trusted certificate + auto-renewal = a properly secured site."
    ],
    concepts: cards([
      ["🔒", "HTTPS/TLS", "Encrypted, authenticated HTTP.", "r"],
      ["📜", "Certificate", "Links domain to a public key.", "b"],
      ["🏛️", "CA", "Trusted issuer of certificates.", "o"],
      ["🤝", "Handshake", "Agree keys, then encrypt.", "t"],
      ["🆓", "Let's Encrypt", "Free, automated CA.", "g"],
      ["🤖", "Certbot", "Gets & installs the cert.", "p"],
      ["🔄", "Auto-renew", "Certs last 90 days.", "y"],
      ["↪️", "HTTP→HTTPS", "Always use the secure URL.", "k"]
    ]),
    visuals: [
      { title: "🤝 The HTTPS handshake (simple)", html: flow([["🌍", "Browser connects", "b"], ["📜", "Server sends certificate", "o"], ["✅", "Browser verifies (CA)", "g"], ["🔑", "Agree keys", "t"], ["🔒", "Encrypted traffic", "r"]]) },
      { title: "🔒 What HTTPS gives you", html: vs(
        { title: "HTTP", icon: "📄", color: C.r, points: ["Clear text on the wire", "Anyone on the path can read it", "No identity proof", "'Not secure' in browsers"] },
        { title: "HTTPS", icon: "🔒", color: C.g, points: ["Encrypted (TLS)", "Content is private", "Certificate proves identity", "The padlock"] }) },
      { title: "🤖 Certbot does the work", html: cheat([["Request a cert", "for your domain", "b"], ["Prove domain control", "Let's Encrypt challenge", "o"], ["Install into Nginx", "edits the config for you", "g"], ["Auto-renew", "every 90 days via a timer", "y"], ["Redirect HTTP→HTTPS", "optional, recommended", "t"]]) },
      { after: "steps", title: "🎮 True about HTTPS?", html: game("classify", { title: "True or false?", options: ["True", "False"],
        items: [["HTTPS encrypts the traffic", "True"], ["A certificate proves the site's identity", "True"], ["Let's Encrypt certificates cost money", "False"], ["HTTPS hides the IP addresses too", "False"], ["Certbot can auto-renew certificates", "True"]] }) }
    ],
    facts: ["Let's Encrypt (from the non-profit ISRG) issues hundreds of millions of certificates and helped make most of the web HTTPS.",
      "Let's Encrypt certs are valid for 90 days on purpose — short lifetimes push everyone to automate renewal.",
      "Even with HTTPS, the IP addresses and the domain are still visible — only the content is encrypted (as you saw in the Cyber lab)."],
    terms: [["HTTPS", "HTTP over TLS", "🔒"], ["TLS", "transport encryption", "🔐"], ["certificate", "domain↔key proof", "📜"], ["CA", "certificate authority", "🏛️"],
      ["handshake", "set up encryption", "🤝"], ["Let's Encrypt", "free CA", "🆓"], ["Certbot", "cert tool", "🤖"], ["renewal", "refresh the cert", "🔄"], ["redirect", "HTTP→HTTPS", "↪️"]],
    steps: [
      { do: "Make sure your site is served by Nginx on a real <b>domain name</b> (needed for a public cert) on a server reachable on port 80.", see: "http://yourdomain works." },
      { do: "Install Certbot and the Nginx plugin.", cmd: "sudo apt install -y certbot python3-certbot-nginx", see: "Certbot available." },
      { do: "Request and install a certificate.", cmd: "sudo certbot --nginx -d yourdomain -d www.yourdomain", see: "Certbot gets the cert and edits Nginx; choose to redirect HTTP→HTTPS." },
      { do: "Visit <b>https://yourdomain</b> — check the padlock.", see: "A secure connection with a valid certificate." },
      { do: "Test automatic renewal.", cmd: "sudo certbot renew --dry-run", see: "'Congratulations, all simulated renewals succeeded'." },
      { do: "(No public domain? ) Make a <b>self-signed</b> cert for the lab to practise the Nginx TLS config.", see: "HTTPS works locally (browser warns it's self-signed)." }
    ],
    example: { run: false, outputLabel: "Certbot output", title: "Getting a free certificate", code: "sudo certbot --nginx -d portal.rkmpc.example\nsudo certbot renew --dry-run",
      output: "Successfully received certificate.\nCertificate is saved at: /etc/letsencrypt/live/portal.rkmpc.example/fullchain.pem\nDeploying certificate to Nginx and enabling HTTPS redirect...\nCongratulations! You have successfully enabled HTTPS.\n\n(renew --dry-run)\nAll simulated renewals succeeded.",
      note: "Certbot requested the cert, installed it into Nginx, set up the HTTP→HTTPS redirect, and scheduled auto-renewal — the whole padlock, free and automated." },
    mistakes: [["Certbot fails to validate", "Port 80 must be reachable from the internet and the domain must point to your server."],
      ["No domain name", "Public certs need a real domain; for the lab, use a self-signed cert to practise the config."],
      ["Cert expired", "Renewal wasn't automated — certbot's timer should run; test with renew --dry-run."],
      ["Mixed content warnings", "Serve all resources over HTTPS; redirect HTTP to HTTPS."]],
    practice: "On a server with a domain (or a free subdomain), use Certbot to get a Let's Encrypt certificate for your Nginx site, enable the HTTP→HTTPS redirect, and confirm the padlock. Run <code>certbot renew --dry-run</code> and explain why 90-day certs encourage automation. (No domain? Do it with a self-signed cert locally.)",
    quiz: [
      { q: "HTTPS adds which two things to HTTP?", o: ["Speed and colour", "Encryption and identity proof", "Ads and cookies", "Nothing"], a: 1, why: "Privacy + authentication." },
      { q: "A certificate is issued by a…", o: ["Browser", "Certificate Authority (CA)", "Router", "Database"], a: 1, why: "Trusted CA." },
      { q: "Let's Encrypt certificates are…", o: ["Expensive", "Free and automated", "Manual only", "Fake"], a: 1, why: "Free CA." },
      { q: "Certbot helps you…", o: ["Scan ports", "Get, install and renew certs", "Write HTML", "Build Docker images"], a: 1, why: "Automates HTTPS." },
      { q: "Even with HTTPS, what stays visible?", o: ["Your password", "The page content", "IP addresses and domain", "Nothing"], a: 2, why: "Only content is encrypted." }
    ],
    links: [["Let's Encrypt — Getting started", "https://letsencrypt.org/getting-started/"], ["Certbot — Instructions", "https://certbot.eff.org/"], ["Cloudflare — What is HTTPS?", "https://www.cloudflare.com/learning/ssl/what-is-https/"]]
  });
})();
