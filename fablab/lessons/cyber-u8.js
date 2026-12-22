/* Cyber · Unit 8 — SOC: Wazuh & Suricata. Ports/paths checked against documentation.wazuh.com and docs.suricata.io (Dec 2026). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 8.1 Install Wazuh and add agents
  LK.add("cyber", 7, 0, {
    hero: { icon: "🛰️", color: C.b, line: "Build a real Security Operations Centre: one dashboard that watches many computers and raises alerts when something is wrong.",
      learn: ["What a SOC and a SIEM are", "Wazuh parts: manager, indexer, dashboard, agents", "The all-in-one install", "Adding an agent", "Agent ports 1514/1515", "Finding your first alert"] },
    tools: ["Wazuh", "Ubuntu Server", "Kali Linux"],
    explain: [
      "A <b>SOC</b> (Security Operations Centre) is the team and tools that watch an organisation's computers all day for signs of attack. Its main tool is a <b>SIEM</b> — Security Information and Event Management — which collects logs from everywhere, applies rules, and shows <b>alerts</b>.",
      "<b>Wazuh</b> is a free, open-source SIEM used by real SOCs. It has four parts: tiny <b>agents</b> on each watched computer; the <b>manager</b> that receives their logs and applies rules; the <b>indexer</b> that stores and searches events; and the <b>dashboard</b> you look at in a browser.",
      "On a lab Ubuntu VM you install all of these together with the <b>all-in-one</b> script. It needs a fair amount of RAM (4 GB+), so give the VM enough memory and take a snapshot first.",
      "Each watched computer runs an <b>agent</b>. A Wazuh 4.x agent <b>enrolls</b> on port <b>1515/TCP</b> (once) and then <b>sends events</b> on port <b>1514/TCP</b>. (Wazuh 5.x uses a single port, 1517/TCP.) The dashboard runs on <b>HTTPS 443</b> and the manager's API on <b>55000/TCP</b>.",
      "Once an agent is connected, everything it logs — logins, errors, file changes — flows to one place. That single pane of glass is what makes a SOC possible."
    ],
    concepts: cards([
      ["🏢", "SOC", "Team + tools watching for attacks.", "b"],
      ["🗂️", "SIEM", "Collects logs, applies rules, alerts.", "t"],
      ["🛰️", "Wazuh manager", "Receives logs, runs rules.", "o"],
      ["📇", "Indexer", "Stores and searches events.", "p"],
      ["🖥️", "Dashboard", "The screen you watch (HTTPS 443).", "g"],
      ["📡", "Agent", "Small program on each computer.", "y", "enroll 1515 · send 1514"],
      ["🚨", "Alert", "A rule matched — something to check.", "r"],
      ["📊", "Rule level", "0–15, higher = more serious.", "k"]
    ]),
    visuals: [
      { title: "🛰️ How Wazuh fits together", html: flow([["💻", "Agents<br>(watched PCs)", "y"], ["🛰️", "Manager<br>(rules)", "o"], ["📇", "Indexer<br>(storage)", "p"], ["🖥️", "Dashboard<br>(you watch)", "g"]]), caption: "Agents → Manager on 1514/1515; you open the Dashboard on https://&lt;server&gt;." },
      { title: "🔌 The ports to remember", html: cheat([["1514/TCP", "Agent sends events to the manager", "o"], ["1515/TCP", "Agent enrollment (one time, Wazuh 4.x)", "y"], ["1517/TCP", "Wazuh 5.x: enrollment + events in one port", "b"], ["443/TCP", "Dashboard in your browser (HTTPS)", "g"], ["55000/TCP", "Manager REST API", "p"]]) },
      { title: "📊 Alert levels (rule severity)", html: stats([["0–3", "low / informational", "g"], ["4–7", "worth noticing", "y"], ["8–11", "important", "o"], ["12–15", "critical", "r"]]) },
      { after: "steps", title: "🔢 Order the setup", html: game("order", { title: "Stand up a Wazuh SOC", steps: ["Snapshot the Ubuntu VM and give it 4 GB+ RAM", "Run the Wazuh all-in-one installer", "Open the dashboard on https and log in", "Install the agent on a second computer", "Point the agent at the manager's IP", "Watch the agent turn 'Active' on the dashboard"] }) }
    ],
    facts: ["Wazuh grew out of the older OSSEC project and became Wazuh in 2015; it's now one of the most popular open-source security platforms in the world.",
      "A 'single pane of glass' — one screen showing everything — is a phrase you'll hear a lot in real SOCs.",
      "Large SOCs run 24×7 in shifts, often following the 'sun' across countries so someone is always awake and watching."],
    terms: [["SOC", "security operations centre", "🏢"], ["SIEM", "log collection + alerting", "🗂️"], ["Agent", "program that ships logs", "📡"], ["Manager", "receives logs, runs rules", "🛰️"],
      ["Indexer", "stores/searches events", "📇"], ["Decoder", "pulls fields out of a log line", "🧩"], ["Rule", "condition that raises an alert", "📏"], ["Enrollment", "registering an agent once", "🪪"], ["Active/Disconnected", "agent status", "🔵"]],
    steps: [
      { do: "Snapshot a fresh Ubuntu Server VM (4 GB+ RAM). With internet (NAT), run the all-in-one installer as root.", cmd: "curl -sO https://packages.wazuh.com/4.x/wazuh-install.sh\nsudo bash ./wazuh-install.sh -a", see: "It installs manager, indexer and dashboard; at the end it prints the admin username and a password — copy them!" },
      { do: "Find the dashboard. Open it in the browser.", cmd: "https://<ubuntu-vm-ip>", see: "The Wazuh login page (accept the self-signed certificate). Log in with the printed admin password." },
      { do: "Switch the VM back to host-only. On a second VM (or Kali), install the agent, pointing it at the manager.", cmd: "WAZUH_MANAGER='192.168.56.30' apt-get install wazuh-agent    # after adding the Wazuh apt repo\nsudo systemctl enable --now wazuh-agent", see: "The agent service starts." },
      { do: "On the dashboard, go to <b>Agents</b>.", see: "Your agent appears with status Active (blue dot) within a minute." },
      { do: "Generate some events: on the agent machine, fail to log in by SSH a few times.", cmd: "ssh baduser@localhost   # type a wrong password 5 times", see: "Failed-login events arrive." },
      { do: "On the dashboard open <b>Threat Hunting</b> / <b>Security events</b> and search for the failed logins.", see: "Alerts like 'sshd: authentication failed' with a rule level — your first SOC detection!" }
    ],
    example: { run: false, outputLabel: "Example alert (JSON, trimmed)", title: "What one alert looks like", code: "Dashboard → Security events → (click an alert) → JSON",
      output: '{\n  "rule": { "level": 5, "description": "sshd: authentication failed.",\n            "id": "5716", "groups": ["authentication_failed"] },\n  "agent": { "name": "ubuntu-lab", "ip": "192.168.56.40" },\n  "data": { "srcip": "192.168.56.10", "srcuser": "baduser" },\n  "full_log": "Failed password for invalid user baduser from 192.168.56.10 port 51022 ssh2"\n}',
      note: "Every alert tells you WHAT (rule + level), WHERE (agent), WHO (srcip/srcuser) and the raw log. Many '5716' alerts from one srcip in a minute = a brute-force attempt." },
    mistakes: [["Installer fails or dashboard won't load", "Not enough RAM — give the VM 4 GB+, snapshot, and re-run. Use https:// and accept the certificate."],
      ["Agent stays 'Never connected'", "Wrong manager IP, or ports 1514/1515 blocked — check host-only network and WAZUH_MANAGER value."],
      ["Lost the admin password", "Re-run the installer's password tool (wazuh-passwords-tool) or restore the snapshot and reinstall."],
      ["Exposing the dashboard to the internet", "Keep it on the host-only lab network only."]],
    practice: "Add a <b>Windows</b> agent (or a second Linux agent) and confirm it goes Active. Then create 5 failed SSH logins from Kali and find the exact alerts on the dashboard. Note the rule ID and level, and write one line on what a real SOC analyst would do next.",
    quiz: [
      { q: "What does a SIEM do?", o: ["Blocks all traffic", "Collects logs, applies rules and raises alerts", "Replaces the firewall", "Encrypts passwords"], a: 1, why: "Central log + alerting." },
      { q: "Which port does a Wazuh 4.x agent use to SEND events?", o: ["443", "1514/TCP", "55000", "22"], a: 1, why: "1514 for communication; 1515 for enrollment." },
      { q: "The four Wazuh parts are…", o: ["Router, switch, hub, modem", "Agent, manager, indexer, dashboard", "Spider, scanner, proxy, shell", "SQL, XSS, CSRF, SSRF"], a: 1, why: "Core architecture." },
      { q: "A rule level of 12–15 means…", o: ["Informational", "Critical", "Disabled", "A test"], a: 1, why: "Higher = more serious." },
      { q: "You watch Wazuh in…", o: ["A terminal only", "A browser dashboard (HTTPS)", "The BIOS", "A PDF"], a: 1, why: "Dashboard on 443." }
    ],
    links: [["Wazuh — Quickstart (all-in-one)", "https://documentation.wazuh.com/current/quickstart.html"], ["Wazuh — Required ports", "https://documentation.wazuh.com/current/getting-started/architecture.html"], ["Wazuh — Proof of Concept guide", "https://documentation.wazuh.com/current/proof-of-concept-guide/index.html"]]
  });

  // 8.2 FIM and custom rules
  LK.add("cyber", 7, 1, {
    hero: { icon: "🔎", color: C.o, line: "Teach your SOC what matters to you: watch important files for changes, and write a rule that catches a brute-force attack.",
      learn: ["File Integrity Monitoring (FIM)", "Watching a folder in real time", "Seeing added/modified/deleted", "Decoders vs rules", "Writing a custom rule", "Frequency rules (5 fails = alert)"] },
    tools: ["Wazuh", "Ubuntu Server"],
    explain: [
      "<b>File Integrity Monitoring (FIM)</b> watches important files and folders and alerts when they are <b>added, changed or deleted</b>. Attackers often change web pages, add backdoors, or edit <code>/etc/passwd</code> — FIM catches that.",
      "Wazuh's FIM module is called <b>syscheck</b>. You list the paths to watch in the agent's config; <code>check_all=\"yes\"</code> records size, permissions, owner and a content hash. Add <code>realtime=\"yes\"</code> to be alerted the moment a file changes.",
      "When a log or event arrives, a <b>decoder</b> pulls out the useful fields (like the source IP), and a <b>rule</b> decides whether to alert and at what level. Wazuh ships thousands of rules; you add your own in <code>/var/ossec/etc/rules/local_rules.xml</code>.",
      "A <b>frequency rule</b> fires only when something happens many times quickly — perfect for brute force: 'if rule 5716 (SSH auth failed) happens 5 times in 60 seconds from the same source, raise a level-10 alert'.",
      "Custom rules turn raw events into meaning for <i>your</i> college: watch <code>/var/www</code> for website tampering, or alert when someone edits the student-records folder."
    ],
    concepts: cards([
      ["🔎", "FIM / syscheck", "Watches files for changes.", "o"],
      ["⚡", "Realtime", "Alert the instant a file changes.", "r"],
      ["#️⃣", "Hash check", "Detects changed content.", "b"],
      ["🧩", "Decoder", "Extracts fields from a log.", "p"],
      ["📏", "Rule", "Decides alert + level.", "t"],
      ["🔁", "Frequency rule", "Fires after N events in T seconds.", "y", "5 in 60 s"],
      ["📂", "local_rules.xml", "Where your custom rules live.", "g"],
      ["🆔", "Rule ID", "Number identifying a rule.", "k", "100100"]
    ]),
    visuals: [
      { title: "🔎 FIM: what it reports", html: flow([["📝", "File added", "g"], ["✏️", "File modified<br>(hash changed)", "o"], ["🗑️", "File deleted", "r"], ["🚨", "Alert on dashboard", "p"]]) },
      { title: "🧩 From log line to alert", html: layers([["Raw log", "Failed password for invalid user baduser from 192.168.56.10", "n"], ["Decoder", "pulls out srcuser=baduser, srcip=192.168.56.10", "b"], ["Base rule 5716", "'sshd authentication failed' (level 5)", "o"], ["Your frequency rule", "5× from same srcip in 60 s → level 10 alert", "r"]]) },
      { title: "📏 A custom frequency rule", html: out("local_rules.xml", '<group name="local,syslog,sshd,">\n  <rule id="100100" level="10" frequency="5" timeframe="60">\n    <if_matched_sid>5716</if_matched_sid>\n    <same_source_ip />\n    <description>Possible SSH brute force: 5 failures in 60s from same IP</description>\n  </rule>\n</group>') },
      { after: "steps", title: "🎮 FIM event or brute-force rule?", html: game("classify", { title: "Which detection catches this?", options: ["FIM", "Frequency rule"],
        items: [["Someone edits /var/www/index.html", "FIM"], ["200 SSH login failures in one minute", "Frequency rule"], ["A new file appears in the records folder", "FIM"], ["The same IP fails the web login 50 times fast", "Frequency rule"], ["/etc/passwd is modified at 2 a.m.", "FIM"]] }) }
    ],
    facts: ["Changing a website's files (defacement) is one of the most common attacks on Indian college and government sites — FIM on /var/www catches it immediately.",
      "Wazuh rule IDs below 100000 are reserved for the built-in ruleset; use 100000+ for your own, so updates don't overwrite them.",
      "FIM can run on a schedule (every few hours) or in realtime; realtime uses the OS's file-watch feature (inotify on Linux)."],
    terms: [["FIM", "file integrity monitoring", "🔎"], ["syscheck", "Wazuh's FIM module", "🧰"], ["realtime", "instant file alerts", "⚡"], ["baseline", "known-good state to compare against", "📐"],
      ["decoder", "extracts fields", "🧩"], ["rule", "alert condition", "📏"], ["frequency/timeframe", "N events in T seconds", "⏱️"], ["if_matched_sid", "build on another rule", "🔗"], ["same_source_ip", "count per attacker", "🎯"]],
    steps: [
      { do: "On the agent, edit <code>/var/ossec/etc/ossec.conf</code> and add a realtime FIM watch inside &lt;syscheck&gt;.", cmd: "<directories check_all=\"yes\" realtime=\"yes\">/var/www,/home/student/records</directories>", see: "Config saved." },
      { do: "Restart the agent.", cmd: "sudo systemctl restart wazuh-agent", see: "Agent restarts; FIM baseline is built." },
      { do: "Change a watched file and watch the dashboard (Modules → File Integrity Monitoring, or Security events).", cmd: "echo 'test change' | sudo tee -a /var/www/index.html", see: "An alert: 'Integrity checksum changed' for /var/www/index.html, with the old and new hash." },
      { do: "On the <b>manager</b>, add the brute-force rule to <code>/var/ossec/etc/rules/local_rules.xml</code> (the rule shown above).", see: "File saved with rule id 100100." },
      { do: "Check the rule syntax and restart the manager.", cmd: "sudo /var/ossec/bin/wazuh-logtest\nsudo systemctl restart wazuh-manager", see: "logtest reports no errors; manager restarts." },
      { do: "From Kali, fail SSH 5 times quickly, then find your alert.", cmd: "for i in 1 2 3 4 5; do ssh baduser@192.168.56.40; done", see: "A level-10 alert with your description 'Possible SSH brute force…' and rule id 100100." }
    ],
    example: { run: false, outputLabel: "wazuh-logtest result for the custom rule", title: "Testing the rule before you trust it", code: "sudo /var/ossec/bin/wazuh-logtest\n# then paste a failed-login log line 5 times",
      output: "**Phase 3: Completed filtering (rules).\n   Rule id: '100100'\n   Level: '10'\n   Description: 'Possible SSH brute force: 5 failures in 60s from same IP'\n   Groups: ['local', 'syslog', 'sshd']",
      note: "wazuh-logtest lets you feed sample logs and see exactly which rule fires — always test a new rule here before relying on it." },
    mistakes: [["No FIM alert when a file changes", "realtime only works on listed directories; for quick tests, trigger a manual scan or wait for the scheduled run."],
      ["Custom rule never fires", "Check it builds on the right base SID (5716), the ID is 100000+, and you restarted the MANAGER (not just the agent)."],
      ["XML error on restart", "Run wazuh-logtest / check the XML tags — a missing &lt;/rule&gt; stops the manager."],
      ["Watching huge folders in realtime", "Too many files slows things down — watch only what matters."]],
    practice: "Write <b>two</b> custom rules: (1) a FIM rule that raises the level when anything under <code>/var/www</code> changes, and (2) a frequency rule for failed <b>web</b> logins (build on the right base rule). Test both with wazuh-logtest, then trigger them for real and screenshot the alerts.",
    quiz: [
      { q: "What does FIM detect?", o: ["Open ports", "Files being added, changed or deleted", "Weak passwords", "Slow networks"], a: 1, why: "Integrity of files." },
      { q: "A frequency rule is for…", o: ["One single event", "Many events in a short time (e.g. brute force)", "Encrypting files", "Scanning ports"], a: 1, why: "N in T seconds." },
      { q: "Custom rules go in which file?", o: ["ossec.conf", "local_rules.xml", "rockyou.txt", "index.html"], a: 1, why: "Manager's local rules." },
      { q: "After adding a manager rule you must restart…", o: ["The agent", "The manager", "The router", "The browser"], a: 1, why: "Rules run on the manager." },
      { q: "Which tool tests a rule with sample logs?", o: ["nmap", "wazuh-logtest", "john", "tshark"], a: 1, why: "Phase 1/2/3 output." }
    ],
    links: [["Wazuh — File Integrity Monitoring", "https://documentation.wazuh.com/current/user-manual/capabilities/file-integrity/index.html"], ["Wazuh — Custom rules", "https://documentation.wazuh.com/current/user-manual/ruleset/rules/custom.html"], ["Wazuh — Testing rules (wazuh-logtest)", "https://documentation.wazuh.com/current/user-manual/ruleset/testing.html"]]
  });

  // 8.3 Network IDS with Suricata
  LK.add("cyber", 7, 2, {
    hero: { icon: "🚦", color: C.g, line: "Add a network guard that reads traffic and shouts when it sees an attack — then feeds its alerts into your Wazuh dashboard.",
      learn: ["IDS vs IPS", "How Suricata uses rules", "Signatures & SIDs", "A simple local rule", "Reading fast.log / eve.json", "Sending alerts to Wazuh"] },
    tools: ["Suricata", "Wazuh", "Nmap"],
    explain: [
      "An <b>IDS</b> (Intrusion Detection System) watches network traffic and <b>alerts</b> on suspicious patterns. An <b>IPS</b> (Intrusion Prevention System) can also <b>block</b> it. <b>Suricata</b> is a free, fast engine that can do both; in the lab we use it as an IDS.",
      "Suricata matches traffic against <b>rules</b> (also called signatures). Each rule has an action, the traffic it matches, and options including a message and a unique <b>SID</b> (signature ID). Community rule sets (like Emerging Threats) give thousands of ready rules.",
      "A simple rule to detect any ping to your network looks like: <code>alert icmp any any -&gt; $HOME_NET any (msg:\"ICMP ping detected\"; sid:1000001; rev:1;)</code>. Local rules use SIDs from 1,000,000 up.",
      "Suricata writes alerts to <b>fast.log</b> (one short line each) and detailed events to <b>eve.json</b> (rich JSON). You can read these directly, or — better — have <b>Wazuh</b> read eve.json so Suricata's network alerts appear on the same dashboard as everything else.",
      "Now you have two kinds of eyes: host-based (Wazuh agents, FIM) and network-based (Suricata). Real SOCs use both."
    ],
    concepts: cards([
      ["🚦", "IDS", "Detects and alerts.", "g"],
      ["🛑", "IPS", "Detects and blocks.", "r"],
      ["📜", "Signature/rule", "Pattern that triggers an alert.", "b"],
      ["🆔", "SID", "Signature ID (local: 1000000+).", "o", "sid:1000001"],
      ["🏠", "$HOME_NET", "Your network to protect.", "t"],
      ["⚡", "fast.log", "One short line per alert.", "y"],
      ["🗄️", "eve.json", "Detailed JSON events.", "p"],
      ["🔗", "Wazuh integration", "Suricata alerts in Wazuh.", "k"]
    ]),
    visuals: [
      { title: "🚦 IDS vs IPS", html: vs(
        { title: "IDS (detect)", icon: "👀", color: C.g, points: ["Watches a copy of traffic", "Raises an alert", "Doesn't stop the packet", "Safe for learning"] },
        { title: "IPS (prevent)", icon: "🛑", color: C.r, points: ["Sits in the traffic path", "Can drop/block packets", "Stops the attack", "Mistakes can break the network"] }) },
      { title: "📜 Parts of a Suricata rule", html: layers([["Action", "alert (or drop / reject)", "b"], ["Protocol", "icmp / tcp / http / dns", "o"], ["Direction", "src → $HOME_NET", "t"], ["Options", 'msg:"…"; sid:1000001; rev:1;', "p"]]) },
      { title: "🛣️ Suricata → Wazuh", html: flow([["🌐", "Network traffic", "b"], ["🚦", "Suricata rules", "g"], ["🗄️", "eve.json", "p"], ["🛰️", "Wazuh reads it", "o"], ["🖥️", "One dashboard", "y"]]) },
      { after: "steps", title: "🎮 IDS or IPS behaviour?", html: game("classify", { title: "Detect only, or block?", options: ["IDS (alert)", "IPS (block)"],
        items: [["Logs a port scan but lets it through", "IDS (alert)"], ["Drops the malicious packet so it never arrives", "IPS (block)"], ["Suricata in our lab setup", "IDS (alert)"], ["A rule with action 'drop' inline", "IPS (block)"]] }) }
    ],
    facts: ["Suricata is developed by the non-profit OISF (Open Information Security Foundation) and can use multiple CPU cores to inspect fast networks.",
      "Suricata can read the same rule format as the older Snort IDS, so most community rules work in both.",
      "An IDS only helps if someone reads the alerts — which is exactly why you send them to a SIEM like Wazuh."],
    terms: [["IDS", "intrusion detection system", "🚦"], ["IPS", "intrusion prevention system", "🛑"], ["signature/rule", "attack pattern", "📜"], ["SID", "signature ID", "🆔"],
      ["$HOME_NET", "protected network variable", "🏠"], ["fast.log", "short text alerts", "⚡"], ["eve.json", "detailed JSON events", "🗄️"], ["ruleset", "collection of rules (ET Open)", "📚"], ["false positive", "harmless traffic flagged", "❌"]],
    steps: [
      { do: "On an Ubuntu VM, install Suricata and note the host-only interface name.", cmd: "sudo apt install -y suricata\nip -br addr    # find the interface, e.g. enp0s8", see: "Suricata installed; you know the interface name." },
      { do: "Add a simple local rule.", cmd: "echo 'alert icmp any any -> $HOME_NET any (msg:\"ICMP ping detected\"; sid:1000001; rev:1;)' | sudo tee -a /etc/suricata/rules/local.rules", see: "The rule is added to local.rules (already referenced by suricata.yaml)." },
      { do: "Set HOME_NET and the interface in <code>/etc/suricata/suricata.yaml</code> (HOME_NET: \"[192.168.56.0/24]\"), then test the config.", cmd: "sudo suricata -T -c /etc/suricata/suricata.yaml -v", see: "'Configuration provided was successfully loaded.'" },
      { do: "Run Suricata on the interface.", cmd: "sudo suricata -c /etc/suricata/suricata.yaml -i enp0s8", see: "Suricata starts and begins inspecting traffic." },
      { do: "From Kali, ping the VM, then read the alerts.", cmd: "# on Kali:  ping -c 3 192.168.56.40\nsudo tail -f /var/log/suricata/fast.log", see: "Lines like '[**] [1:1000001:1] ICMP ping detected [**]' with the source and destination IPs." },
      { do: "(Integration) On the Wazuh agent of this VM, add eve.json as a log source so alerts reach the dashboard.", cmd: "<localfile><log_format>json</log_format><location>/var/log/suricata/eve.json</location></localfile>", see: "After restarting the agent, Suricata alerts appear in Wazuh under Security events." }
    ],
    example: { run: false, outputLabel: "fast.log after an Nmap scan from Kali", title: "Suricata catching a scan", code: "# on Kali:  sudo nmap -sS 192.168.56.40\nsudo tail /var/log/suricata/fast.log",
      output: "12/22/2026-10:04:11.233 [**] [1:1000001:1] ICMP ping detected [**] {ICMP} 192.168.56.10 -> 192.168.56.40\n12/22/2026-10:04:12.880 [**] [1:2210008:2] SURICATA STREAM 3way handshake ... [**] {TCP} 192.168.56.10 -> 192.168.56.40",
      note: "The format is [gid:sid:rev] message {protocol} source -> destination. Your custom rule (sid 1000001) fires on pings; community rules catch scan patterns." },
    mistakes: [["Suricata starts but no alerts", "Wrong interface (-i), or HOME_NET doesn't include the target — check suricata.yaml."],
      ["'rule file not found'", "Make sure local.rules is listed under rule-files in suricata.yaml."],
      ["eve.json not reaching Wazuh", "Agent localfile path wrong, or agent not restarted — check /var/log/suricata/eve.json exists and is readable."],
      ["Running Suricata as IPS on the lab gateway by accident", "Use alert (IDS) mode in the lab; drop mode can break the network."]],
    practice: "Write one more Suricata rule (e.g. alert on any TCP connection to port 23/Telnet), test the config, run a scan from Kali, and confirm the alert appears in <b>both</b> fast.log and the Wazuh dashboard. Explain the difference between your rule's SID and a community rule's SID.",
    quiz: [
      { q: "IDS vs IPS:", o: ["IDS blocks, IPS alerts", "IDS alerts, IPS can block", "They are identical", "Both only encrypt"], a: 1, why: "Detection vs prevention." },
      { q: "Local Suricata rules use SIDs from…", o: ["1 upward", "1,000,000 upward", "22 only", "443"], a: 1, why: "Avoids clashing with community rules." },
      { q: "Short one-line alerts are written to…", o: ["eve.json", "fast.log", "ossec.conf", "rockyou.txt"], a: 1, why: "fast.log; eve.json is detailed JSON." },
      { q: "Why send Suricata alerts to Wazuh?", o: ["To delete them", "One dashboard for host + network alerts", "To slow the network", "To encrypt them"], a: 1, why: "Single pane of glass." },
      { q: "$HOME_NET means…", o: ["Your home Wi-Fi password", "The network range you are protecting", "A rule action", "The internet"], a: 1, why: "Defines 'us'." }
    ],
    links: [["Suricata — Quickstart", "https://docs.suricata.io/en/latest/quickstart.html"], ["Suricata — Rules introduction", "https://docs.suricata.io/en/latest/rules/intro.html"], ["Wazuh — Integration with Suricata", "https://documentation.wazuh.com/current/user-manual/capabilities/malware-detection/integration-detection-nids.html"]]
  });
})();
