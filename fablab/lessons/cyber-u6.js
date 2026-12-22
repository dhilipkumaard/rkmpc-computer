/* Cyber · Unit 6 — Web application security. OWASP Top 10:2025 list checked against owasp.org (Dec 2026). Python example in 6.3 run and output copied. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  const TOP10 = [
    ["A01", "Broken Access Control", "Seeing or changing data you shouldn't.", "Change ?roll=23CE05 to 23CE06 in the result URL and see a classmate's marks.", "r"],
    ["A02", "Security Misconfiguration", "Unsafe default settings, open admin pages, debug on.", "A college ERP still using admin/admin and showing error pages with file paths.", "o"],
    ["A03", "Software Supply Chain Failures", "Risky libraries, packages or build tools.", "A fake npm package with a similar name steals the developer's keys.", "p"],
    ["A04", "Cryptographic Failures", "Data not encrypted or weakly protected.", "Aadhaar numbers stored in plain text; passwords stored with MD5.", "y"],
    ["A05", "Injection", "Input treated as a command (SQL, OS, …).", "Typing ' OR '1'='1 in a login box logs you in without a password.", "k"],
    ["A06", "Insecure Design", "The idea itself is unsafe, not just the code.", "An OTP with no attempt limit — 10,000 guesses finds any 4-digit code.", "b"],
    ["A07", "Authentication Failures", "Weak login, no lockout, bad session handling.", "Shop site lets you try unlimited passwords and never logs you out.", "t"],
    ["A08", "Software or Data Integrity Failures", "Trusting updates or data without checking them.", "An app downloads updates over HTTP without verifying a signature.", "n"],
    ["A09", "Security Logging & Alerting Failures", "Attacks happen but nobody is told.", "1,000 failed logins overnight and no alert to the admin.", "g"],
    ["A10", "Mishandling of Exceptional Conditions", "Errors that fail open or leak details.", "Payment gateway times out and the order is marked 'paid' anyway.", "r"]
  ];

  // 6.1 OWASP Top 10
  LK.add("cyber", 5, 0, {
    hero: { icon: "🔟", color: C.r, line: "The ten biggest risks for websites and apps — explained with Indian examples you'll recognise.",
      learn: ["What OWASP is", "All 10 categories of the 2025 list", "Real-life examples", "Broken access control (#1)", "OWASP Juice Shop", "How developers prevent each"] },
    tools: ["OWASP Juice Shop", "Burp Suite Community"],
    explain: [
      "<b>OWASP</b> (Open Worldwide Application Security Project) is a free, non-profit community. Its <b>Top 10</b> list is the world's most used awareness document for web security — developers, testers and auditors all refer to it. The current edition is <b>OWASP Top 10:2025</b>.",
      "<b>#1 is Broken Access Control</b>: the website does not properly check <i>who</i> is allowed to see or do something. Example: a results page at <code>…/result?roll=23CE05</code> — if you change the number and see another student's marks, access control is broken. (SSRF, a separate category earlier, is now part of A01.)",
      "Two categories are <b>new</b> in 2025: <b>A03 Software Supply Chain Failures</b> (dangerous libraries and build tools) and <b>A10 Mishandling of Exceptional Conditions</b> (what happens when things go wrong).",
      "To practise safely we use <b>OWASP Juice Shop</b> — a deliberately insecure online shop with over 100 challenges and a score board. It runs in Docker on your own PC, so you never touch a real website.",
      "Remember: these are <b>categories</b>, not single bugs. Each one maps to many CWEs (from Unit 5)."
    ],
    concepts: cards([
      ["🌍", "OWASP", "Free community for web security.", "b"],
      ["🔟", "Top 10:2025", "Current list of the 10 biggest web risks.", "r"],
      ["🚪", "Access control", "Who may see/do what.", "o"],
      ["💉", "Injection", "Input that becomes a command.", "k"],
      ["🔗", "Supply chain", "Libraries and tools your app depends on.", "p"],
      ["🧃", "Juice Shop", "Insecure practice shop with challenges.", "g"],
      ["🏆", "Score board", "Juice Shop's hidden challenge list.", "y"],
      ["🛡️", "Secure coding", "Writing code that prevents these risks.", "t"]
    ]),
    visuals: [
      { title: "🔟 OWASP Top 10:2025 — tap to learn", html: `<div class="lk-owasp">${TOP10.map(([id, n, d, eg, c], i) => `<details style="--nc:${LK.C[c]}; --i:${i}"><summary><b>${id}</b> ${n}</summary><p>${d}</p><p class="eg">🇮🇳 ${eg}</p></details>`).join("")}</div>`, caption: "Source: owasp.org/Top10/2025. NEW in 2025: A03 and A10." },
      { title: "🚪 Broken access control in one picture", html: flow([["🧑‍🎓", "Arun logs in<br><code>roll=23CE01</code>", "b"], ["✏️", "Edits URL to<br><code>roll=23CE02</code>", "o"], ["❌", "Server doesn't check owner", "r"], ["😱", "Fathima's marks shown", "r"]]) },
      { title: "🛡️ How developers stop the top risks", html: cheat([["Check permission on the SERVER for every request", "A01 Broken Access Control", "r"], ["Change defaults, turn off debug, remove sample pages", "A02 Misconfiguration", "o"], ["Use lock files, audit packages (npm audit)", "A03 Supply chain", "p"], ["HTTPS everywhere; hash passwords with bcrypt/Argon2", "A04 Crypto", "y"], ["Parameterised queries, never string-joined SQL", "A05 Injection", "k"], ["Rate limits, MFA, lockouts", "A07 Authentication", "t"]]) },
      { after: "steps", title: "🎮 Which OWASP category?", html: game("classify", { title: "Match the story to the category", options: ["A01 Access Control", "A05 Injection", "A07 Authentication", "A09 Logging & Alerting"],
        items: [["Changing invoice_id=1001 to 1002 shows another customer's bill", "A01 Access Control"], ["Typing ' OR '1'='1 in the search box lists all users", "A05 Injection"], ["Login allows 10,000 guesses with no lockout", "A07 Authentication"], ["A hacker tried for 3 days; nobody noticed", "A09 Logging & Alerting"], ["Normal user opens /admin and it works", "A01 Access Control"]] }) }
    ],
    facts: ["OWASP was founded in 2001 and all its material is free. The Top 10 list is updated every few years; the 2025 edition replaced the 2021 one.",
      "Broken Access Control has been #1 since 2021 — in OWASP's data, almost every tested application had some form of it.",
      "Juice Shop was created by Björn Kimminich and is one of OWASP's flagship projects — it's used in training by companies worldwide."],
    terms: [["OWASP", "Open Worldwide Application Security Project", "🌍"], ["Access control", "rules for who can do what", "🚪"], ["IDOR", "changing an ID to reach others' data", "🔢"], ["Injection", "input executed as code", "💉"],
      ["Supply chain", "everything your software depends on", "🔗"], ["Misconfiguration", "unsafe settings", "⚙️"], ["MFA", "multi-factor authentication", "📱"], ["Hashing", "one-way scramble for passwords", "#️⃣"], ["Juice Shop", "practice target", "🧃"]],
    steps: [
      { do: "On a lab PC with Docker, start Juice Shop.", cmd: "docker run -d --name juice -p 3000:3000 bkimminich/juice-shop", see: "A long container ID. Wait ~20 s." },
      { do: "Open <b>http://localhost:3000</b> in the browser.", see: "The OWASP Juice Shop store with fruit juices." },
      { do: "Find the hidden <b>Score Board</b> (hint: look at the page's JavaScript or guess the URL path).", see: "http://localhost:3000/#/score-board — a list of challenges by star level." },
      { do: "Register a user and log in. Add something to the basket. Watch the URL and network requests (F12 → Network).", see: "Requests like /rest/basket/6 — notice the number." },
      { do: "For each of the 10 categories, write one Indian example in your own words (like the cards above).", see: "Ten examples in your log book." }
    ],
    example: { run: false, outputLabel: "What a broken check looks like (pseudo-code)", title: "Access control: the bug and the fix", code: "# ❌ Bug: trusts the roll number in the URL\nroll = request.args['roll']\nreturn get_marks(roll)\n\n# ✅ Fix: use the logged-in user's own roll on the server\nroll = session['user_roll']\nreturn get_marks(roll)",
      output: "Bug  → any logged-in student can read anyone's marks by editing the URL\nFix  → the server ignores the URL value and uses who you really are",
      note: "Rule: never trust anything the browser sends (URL, form, cookies, hidden fields). Always decide permissions on the server." },
    mistakes: [["Port 3000 already in use", "Stop the other app or run with -p 3001:3000 and open localhost:3001."],
      ["Thinking 'hidden' buttons are secure", "Hiding a link in the page is not access control — the server must check."],
      ["Testing real websites 'just to see'", "Illegal under the IT Act. Only Juice Shop, DVWA and lab VMs."],
      ["Memorising names without examples", "For each category, be able to tell a one-line story."]],
    practice: "Solve <b>three 1-star challenges</b> in Juice Shop (e.g. find the Score Board, see a confidential document, trigger an error). For each, write: the category (A01–A10), what you did, and how the developer should fix it.",
    quiz: [
      { q: "What is #1 in OWASP Top 10:2025?", o: ["Injection", "Broken Access Control", "Cryptographic Failures", "Insecure Design"], a: 1, why: "A01 — still the most common." },
      { q: "Which category is NEW in 2025?", o: ["Injection", "Software Supply Chain Failures", "Broken Access Control", "Security Misconfiguration"], a: 1, why: "A03 is new (A10 is new too)." },
      { q: "Changing ?invoice=1001 to 1002 shows another person's bill. Category?", o: ["A01 Broken Access Control", "A04 Cryptographic Failures", "A08 Integrity", "A09 Logging"], a: 0, why: "Missing ownership check." },
      { q: "Where must permission checks happen?", o: ["In hidden HTML fields", "On the server for every request", "In the browser only", "In the URL"], a: 1, why: "Never trust the client." },
      { q: "OWASP Juice Shop is…", o: ["A real shop", "A deliberately insecure practice app", "A firewall", "A password manager"], a: 1, why: "Safe to attack on your own PC." }
    ],
    links: [["OWASP Top 10:2025", "https://owasp.org/Top10/2025/"], ["OWASP Juice Shop", "https://owasp.org/www-project-juice-shop/"], ["Pwning OWASP Juice Shop (free book)", "https://pwning.owasp-juice.shop/"]]
  });

  // 6.2 ZAP & Burp
  LK.add("cyber", 5, 1, {
    hero: { icon: "🕸️", color: C.b, line: "Put a 'man in the middle' you control between the browser and the site — and see, pause and change every request.",
      learn: ["What an intercepting proxy is", "HTTP requests & responses", "ZAP automated scan", "Burp Proxy & built-in browser", "Repeater: edit & resend", "Reading alerts"] },
    tools: ["ZAP", "Burp Suite Community", "OWASP Juice Shop"],
    explain: [
      "Every click in a browser sends an <b>HTTP request</b> (method, URL, headers, sometimes a body) and gets a <b>response</b> (status code, headers, HTML/JSON). Normally you never see them.",
      "An <b>intercepting proxy</b> sits between your browser and the website. Every request passes through it, so you can <b>see</b> it, <b>pause</b> it, <b>change</b> it and <b>send it again</b>. Testers use this to check whether the server trusts things it shouldn't — a price, a user ID, a role.",
      "<b>ZAP</b> (Zed Attack Proxy, free, now maintained by Checkmarx with the community) can also run an <b>automated scan</b>: a spider finds the pages, then an active scanner tries known attacks and lists <b>alerts</b> by risk (High/Medium/Low/Informational).",
      "<b>Burp Suite Community</b> (free edition by PortSwigger) is the professional favourite for manual testing. It has a <b>built-in browser</b> already set up for the proxy, and <b>Repeater</b> to edit and resend one request again and again.",
      "Both tools are only for targets you own or have permission to test — here, Juice Shop on <code>localhost:3000</code>."
    ],
    concepts: cards([
      ["🕸️", "Proxy", "Sits between browser and server.", "b"],
      ["✋", "Intercept", "Pause a request before it's sent.", "o"],
      ["📨", "Request", "Method + URL + headers + body.", "t", "POST /rest/user/login"],
      ["📬", "Response", "Status + headers + content.", "g", "200 OK / 401 Unauthorized"],
      ["🕷️", "Spider", "Finds all pages and links.", "y"],
      ["⚡", "Active scan", "Sends attack tests automatically.", "r"],
      ["🔁", "Repeater", "Edit and resend one request.", "p"],
      ["🚨", "Alert", "A possible problem with a risk level.", "k"]
    ]),
    visuals: [
      { title: "🕸️ Where the proxy sits", html: flow([["🌐", "Browser", "b"], ["🕸️", "ZAP / Burp<br>127.0.0.1:8080", "o"], ["🧃", "Juice Shop<br>localhost:3000", "g"]]), caption: "You see every request and response in the middle." },
      { title: "📨 Anatomy of a login request", html: layers([["Request line", "POST /rest/user/login HTTP/1.1", "b"], ["Headers", "Host: localhost:3000 · Content-Type: application/json · Cookie: …", "o"], ["Blank line", "(separates headers from body)", "n"], ["Body", '{"email":"arun@test.in","password":"Lab@123"}', "r"]]) },
      { title: "⚖️ ZAP vs Burp Community", html: vs(
        { title: "ZAP", icon: "⚡", color: C.b, points: ["Free & open source", "Automated scan (spider + active)", "Good for a quick first report", "HUD and scripts"] },
        { title: "Burp Community", icon: "🔧", color: C.o, points: ["Free edition of a pro tool", "Excellent manual testing: Proxy, Repeater", "Built-in browser, no setup", "Scanner only in paid version"] }) },
      { after: "steps", title: "🔢 Intercept and modify", html: game("order", { title: "Order the Burp steps", steps: ["Open Burp → Proxy → Open browser", "Turn Intercept ON", "Submit the login form in the browser", "Read the paused request", "Send to Repeater (Ctrl+R)", "Change a value and click Send", "Compare the responses"] }) }
    ],
    facts: ["The HTTP status 418 'I'm a teapot' is a real (joke) code from a 1998 April Fools' RFC — Juice Shop even has a challenge about it.",
      "Burp Suite was first released by Dafydd Stuttard in 2003; he also co-wrote 'The Web Application Hacker's Handbook'.",
      "Bug bounty hunters — including many from India — earn rewards for responsibly reporting bugs found with these tools, only on programmes that allow testing."],
    terms: [["HTTP method", "GET, POST, PUT, DELETE…", "📨"], ["Status code", "200 OK, 302 redirect, 401, 403, 404, 500", "🔢"], ["Header", "extra info about a request/response", "🏷️"], ["Cookie", "small data the browser sends back", "🍪"],
      ["Session token", "proves you're logged in", "🎫"], ["Spider/crawler", "finds pages automatically", "🕷️"], ["Active scan", "automated attack tests", "⚡"], ["Repeater", "Burp's resend tool", "🔁"], ["Bug bounty", "reward for reporting bugs legally", "💰"]],
    steps: [
      { do: "Make sure Juice Shop is running (Lesson 6.1). On Kali, start ZAP.", cmd: "zaproxy &", see: "ZAP opens; choose 'No, I do not want to persist this session'." },
      { do: "Quick Start → <b>Automated Scan</b> → URL <code>http://localhost:3000</code> (or the lab PC's IP) → Attack.", see: "Spider progress, then Active Scan progress; Alerts tab fills up." },
      { do: "Open the <b>Alerts</b> tab. Click two alerts and read Description, Evidence and Solution.", see: "Alerts with flags (red High, orange Medium, yellow Low, blue Info) — e.g. Content Security Policy header not set." },
      { do: "Now Burp: open Burp Suite Community → Temporary project → Proxy → <b>Open browser</b>. Go to Juice Shop.", see: "Requests appear in Proxy → HTTP history." },
      { do: "Turn <b>Intercept on</b>, try to log in with any email/password, and look at the paused request.", see: "POST /rest/user/login with your email and password in JSON." },
      { do: "Right-click → Send to Repeater. Change the password, click Send, and compare responses. Turn Intercept off when done.", see: "401 Unauthorized ('Invalid email or password') for wrong passwords." }
    ],
    example: { run: false, outputLabel: "Typical Repeater result (wrong password)", title: "A login request in Repeater", code: "POST /rest/user/login HTTP/1.1\nHost: localhost:3000\nContent-Type: application/json\n\n{\"email\":\"arun@test.in\",\"password\":\"wrong\"}",
      output: "HTTP/1.1 401 Unauthorized\nContent-Type: text/html; charset=utf-8\n\nInvalid email or password.",
      note: "A good login gives the same message for 'wrong email' and 'wrong password' — otherwise attackers can find which emails are registered." },
    mistakes: [["Browser shows certificate warnings for HTTPS", "Use Burp's built-in browser, or install the proxy's CA certificate only in a lab browser profile."],
      ["Nothing appears in Burp", "Intercept/browser not using the proxy — use Proxy → Open browser."],
      ["Website hangs", "Intercept is ON and waiting — click Forward or turn Intercept off."],
      ["Running ZAP active scans on real sites", "Never — active scans send real attacks."]],
    practice: "Run a ZAP automated scan on Juice Shop and export the report (Report → Generate Report → HTML). Pick the <b>top 3 alerts</b> and explain each in plain English with the fix. Then use Burp to solve one Juice Shop challenge that needs a modified request.",
    quiz: [
      { q: "What does an intercepting proxy let you do?", o: ["Speed up the internet", "See, pause and change requests between browser and server", "Encrypt files", "Block viruses"], a: 1, why: "Core of web testing." },
      { q: "Which Burp tool edits and resends one request?", o: ["Repeater", "Decoder", "Comparer", "Extender"], a: 0, why: "Repeater." },
      { q: "Status 401 means…", o: ["OK", "Not found", "Unauthorized", "Server error"], a: 2, why: "Not authenticated." },
      { q: "ZAP's spider is used to…", o: ["Find pages and links", "Crack passwords", "Scan ports", "Capture Wi-Fi"], a: 0, why: "Crawls the site." },
      { q: "Default proxy address for both tools?", o: ["127.0.0.1:8080", "localhost:3000", "192.168.1.1:80", "8.8.8.8:53"], a: 0, why: "Both listen on 8080 by default." }
    ],
    links: [["ZAP — Getting started", "https://www.zaproxy.org/getting-started/"], ["PortSwigger — Burp Suite documentation", "https://portswigger.net/burp/documentation"], ["PortSwigger Web Security Academy (free labs)", "https://portswigger.net/web-security"]]
  });

  // 6.3 SQLi & XSS
  LK.add("cyber", 5, 2, {
    hero: { icon: "💉", color: C.k, line: "Two classic attacks, one root cause: the app mixes data with code. See them break DVWA — and write the two-line fixes.",
      learn: ["How SQL injection works", "How XSS works", "DVWA security levels", "Parameterised queries", "Output encoding", "Defence in depth"] },
    tools: ["DVWA", "Burp Suite Community", "Python 3 + venv"],
    explain: [
      "<b>SQL injection (SQLi):</b> a website builds a database query by gluing in what you typed. If you type SQL syntax, it becomes part of the command. Classic input: <code>' OR '1'='1</code> — the condition is always true, so the query returns <b>every row</b>.",
      "<b>Cross-site scripting (XSS):</b> a website puts what you typed back into a page without encoding it. If you type <code>&lt;script&gt;…&lt;/script&gt;</code>, the victim's browser runs it — attackers use this to steal session cookies or show fake login boxes.",
      "Both have the same root cause: <b>input is treated as code</b>. And both have simple, reliable fixes: <b>parameterised queries</b> for SQL (input is always data), and <b>output encoding</b> for HTML (<code>&lt;</code> becomes <code>&amp;lt;</code>, so it's shown, not run).",
      "<b>DVWA</b> (Damn Vulnerable Web Application) has security levels Low, Medium, High and Impossible. 'Impossible' shows the secure code — compare it with Low to learn the fix.",
      "Add more layers too: input validation (roll number must match <code>23CE\\d\\d</code>), least-privilege database accounts, and a Content Security Policy. That's <b>defence in depth</b>."
    ],
    concepts: cards([
      ["💉", "SQL injection", "Input changes the SQL command.", "k", "' OR '1'='1"],
      ["📜", "XSS", "Input runs as JavaScript in a browser.", "r", "<script>alert(1)</script>".replace(/</g, "&lt;")],
      ["🔒", "Parameterised query", "SQL with ? placeholders — input is data.", "g"],
      ["🔤", "Output encoding", "Convert &lt; &gt; to safe text.", "t"],
      ["✅", "Input validation", "Accept only expected formats.", "b"],
      ["🪞", "Reflected XSS", "Payload comes back in the same response.", "o"],
      ["💾", "Stored XSS", "Payload saved and shown to everyone.", "p"],
      ["🎚️", "DVWA levels", "Low · Medium · High · Impossible.", "y"]
    ]),
    visuals: [
      { title: "💉 How the query changes", html: `<div class="lk-sqli">
        <div><b>Code</b><code>"SELECT * FROM students WHERE roll = '" + input + "'"</code></div>
        <div style="--nc:${C.g}"><b>Normal input: 23CE02</b><code>… WHERE roll = '<mark>23CE02</mark>'</code><span>→ 1 row ✅</span></div>
        <div style="--nc:${C.r}"><b>Attack: x' OR '1'='1</b><code>… WHERE roll = '<mark>x' OR '1'='1</mark>'</code><span>→ ALL rows 😱</span></div></div>`, caption: "The quote ' closes the string early, and OR '1'='1' is always true." },
      { title: "📜 XSS: raw vs encoded", html: vs(
        { title: "Raw output", icon: "😱", color: C.r, points: ["&lt;p&gt;&lt;script&gt;alert('hacked')&lt;/script&gt;&lt;/p&gt;", "Browser RUNS the script", "Can steal cookies / fake login"] },
        { title: "Encoded output", icon: "🛡️", color: C.g, points: ["&amp;lt;script&amp;gt;alert(…)&amp;lt;/script&amp;gt;", "Browser SHOWS the text", "Nothing runs"] }) },
      { title: "🧱 Defence in depth", html: layers([["Parameterised queries / ORM", "stops SQLi at the root", "g"], ["Output encoding (templates auto-escape)", "stops XSS at the root", "t"], ["Input validation", "reject unexpected formats", "b"], ["Least-privilege DB user", "limits the damage", "o"], ["Content Security Policy + WAF", "extra safety nets", "p"]]) },
      { after: "steps", title: "🎮 Which fix?", html: game("classify", { title: "Pick the right fix", options: ["Parameterised query", "Output encoding"],
        items: [["Search box: ' OR 1=1 -- shows all users", "Parameterised query"], ["Comment shows a popup for every visitor", "Output encoding"], ["Login form logs in with admin'--", "Parameterised query"], ["Name field <b>Arun</b> appears in bold on the profile page", "Output encoding"]] }) }
    ],
    facts: ["SQL injection was publicly described in 1998 — more than 25 years later it's still found in real apps, which is why it remains in the OWASP Top 10 (A05 Injection).",
      "Modern frameworks (Django, Laravel, React) escape output by default — most XSS today comes from developers turning that protection off.",
      "Using SQLi or XSS on a website without permission is an offence under the IT Act, 2000 (Sections 43 and 66)."],
    terms: [["SQL", "language to query databases", "🗄️"], ["Payload", "the attack input", "📦"], ["Parameterised query", "placeholders, input stays data", "🔒"], ["Prepared statement", "same idea, precompiled", "📝"],
      ["XSS", "cross-site scripting", "📜"], ["Escaping / encoding", "making special characters harmless", "🔤"], ["CSP", "Content Security Policy header", "🛡️"], ["WAF", "web application firewall", "🧱"], ["ORM", "library that builds safe queries", "🧩"]],
    steps: [
      { do: "Open DVWA on Metasploitable: <b>http://192.168.56.101/dvwa/</b>. Log in as admin / password. DVWA Security → <b>low</b> → Submit.", see: "'Security level is currently: low'." },
      { do: "SQL Injection page: enter <code>1</code>, then enter the attack below.", cmd: "1' OR '1'='1", see: "With 1: one user (admin). With the attack: all users listed (admin, Gordon, Hack, Pablo, Bob)." },
      { do: "XSS (Reflected) page: enter a name, then the script below.", cmd: "<script>alert('XSS in lab')</script>", see: "A popup 'XSS in lab' — the browser ran your input." },
      { do: "Set security to <b>medium</b> and retry. SQLi now uses a dropdown (intercept with Burp and change id to <code>1 OR 1=1</code>); XSS filters lowercase &lt;script&gt; — try <code>&lt;img src=x onerror=alert(1)&gt;</code>.", see: "Filters are bypassed: blocklists are weak protection." },
      { do: "Click <b>View Source</b> at Low and at Impossible (set level to impossible). Compare.", see: "Impossible uses PDO prepare() with bound parameters, and htmlspecialchars() on output." },
      { do: "Run the Python example below to see the same attack and fix in 15 lines.", see: "Unsafe query returns all rows; safe query returns none." }
    ],
    example: { outputLabel: "Output (verified)", title: "SQLi and XSS — the attack and the fix in Python", code: "import sqlite3, html\n\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE students (roll TEXT, name TEXT, marks INT)\")\ndb.executemany(\"INSERT INTO students VALUES (?,?,?)\",\n               [(\"23CE01\", \"Arun\", 82), (\"23CE02\", \"Fathima\", 91), (\"23CE03\", \"Karthik\", 67)])\n\nattack = \"x' OR '1'='1\"\n\n# ❌ Unsafe: input is glued into the SQL text\nunsafe = f\"SELECT name, marks FROM students WHERE roll = '{attack}'\"\nprint(\"Unsafe SQL :\", unsafe)\nprint(\"Rows       :\", db.execute(unsafe).fetchall())\n\n# ✅ Safe: parameterised query — input is only ever data\nsafe = \"SELECT name, marks FROM students WHERE roll = ?\"\nprint(\"Safe rows  :\", db.execute(safe, (attack,)).fetchall())\nprint(\"Real roll  :\", db.execute(safe, (\"23CE02\",)).fetchall())\n\n# XSS: encode output before putting it in HTML\ncomment = \"<script>alert('hacked')</script>\"\nprint(\"Raw HTML   :\", f\"<p>{comment}</p>\")\nprint(\"Encoded    :\", f\"<p>{html.escape(comment)}</p>\")",
      output: "Unsafe SQL : SELECT name, marks FROM students WHERE roll = 'x' OR '1'='1'\nRows       : [('Arun', 82), ('Fathima', 91), ('Karthik', 67)]\nSafe rows  : []\nReal roll  : [('Fathima', 91)]\nRaw HTML   : <p><script>alert('hacked')</script></p>\nEncoded    : <p>&lt;script&gt;alert(&#x27;hacked&#x27;)&lt;/script&gt;</p>",
      note: "The fix is not 'filter bad words' — it's changing <b>how</b> input is used: a <code>?</code> placeholder for SQL, and <code>html.escape()</code> (or your framework's auto-escaping) for HTML." },
    mistakes: [["DVWA says 'Database not set up'", "Click Setup / Reset DB on the DVWA setup page, then log in again."],
      ["Popup doesn't appear", "Check the security level is low; some browsers block popups — look for the browser's console message."],
      ["Trying to 'fix' with a blocklist", "Medium level shows blocklists fail — use parameterised queries and encoding."],
      ["Testing college or public sites", "Never. DVWA and Juice Shop only."]],
    practice: "For DVWA's SQL Injection and XSS (Reflected) pages, write a <b>finding card</b> each: title, OWASP category, CWE (89 and 79), steps to reproduce, impact, and the <b>secure code fix</b> (copy the idea from the Impossible-level source). Bonus: make the Python example's search use <code>LIKE ?</code> safely.",
    quiz: [
      { q: "What is the reliable fix for SQL injection?", o: ["Blocklist the word OR", "Parameterised queries", "Hide the search box", "Use a longer password"], a: 1, why: "Input can never become SQL." },
      { q: "What is the reliable fix for XSS?", o: ["Output encoding / auto-escaping", "Bigger server", "Disable images", "Use HTTP"], a: 0, why: "< shown as text, not run." },
      { q: "Why does ' OR '1'='1 return all rows?", o: ["It deletes the table", "The condition becomes always true", "It's a password", "It crashes the server"], a: 1, why: "'1'='1' is true for every row." },
      { q: "Which DVWA level shows secure code?", o: ["Low", "Medium", "High", "Impossible"], a: 3, why: "Compare it with Low." },
      { q: "Stored XSS is more dangerous than reflected because…", o: ["It's faster", "It's saved and runs for every visitor", "It needs no browser", "It only works offline"], a: 1, why: "One payload, many victims." }
    ],
    links: [["OWASP — SQL Injection Prevention Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"], ["OWASP — XSS Prevention Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"], ["DVWA on GitHub", "https://github.com/digininja/DVWA"]]
  });
})();
