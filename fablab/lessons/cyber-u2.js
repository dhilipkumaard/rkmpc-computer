/* Cyber · Unit 2 — Network security basics. Practise only on lab VMs (host-only network). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 2.1 Ports, services and attack surface
  LK.add("cyber", 1, 0, {
    hero: { icon: "🚪", color: C.o, line: "Every open port is a door into a computer. Learn to count the doors, know what's behind each, and close the ones you don't need.",
      learn: ["IP address + port", "TCP vs UDP", "Common port numbers", "Services & listening sockets", "Attack surface", "Reducing it on Ubuntu"] },
    tools: ["Ubuntu Server", "Nmap", "Kali Linux"],
    explain: [
      "An <b>IP address</b> finds the computer; a <b>port number</b> (0–65535) finds the program inside it. Think of an apartment building: the IP is the building address, the port is the flat number. Port 22 is where SSH lives, port 80 is the web server, port 443 is the secure web server.",
      "A program that waits for connections on a port is called a <b>service</b> and the port is <b>listening</b> (open). If nothing listens, the port is <b>closed</b>. A firewall can also make a port <b>filtered</b> — the knock gets no answer at all.",
      "Ports come in two families: <b>TCP</b> (connection first, reliable — web, SSH, email) and <b>UDP</b> (no connection, fast — DNS, video calls, online games).",
      "Your <b>attack surface</b> is every way an attacker could get in: open ports, running services, user accounts, old software. Each extra open port is one more door to guard. Security rule number one: <b>if you don't need it, turn it off</b>.",
      "On Linux, <code>ss -tulpn</code> lists every listening port and which program owns it. Compare that list with what the server is actually supposed to do — and close the rest."
    ],
    concepts: cards([
      ["🏢", "IP address", "Finds the computer on the network.", "b", "192.168.56.101"],
      ["🚪", "Port", "Number that finds a program on that computer.", "o", "0–65535"],
      ["👂", "Listening / open", "A service is waiting on that port.", "g"],
      ["🔒", "Closed", "Nothing listens — the computer replies 'no'.", "n"],
      ["🧱", "Filtered", "A firewall blocks — no reply at all.", "r"],
      ["🔗", "TCP", "Connection-based, reliable.", "p", "SSH, HTTP"],
      ["📨", "UDP", "No connection, fast.", "t", "DNS, video calls"],
      ["🎯", "Attack surface", "All possible ways in.", "k"]
    ]),
    visuals: [
      { title: "🏢 IP address = building, port = flat number", html: `
        <div class="lk-flats">${[["21", "FTP", "file transfer", C.r], ["22", "SSH", "remote login", C.g], ["23", "Telnet", "old remote login", C.r], ["25", "SMTP", "email sending", C.b], ["53", "DNS", "name lookup", C.t], ["80", "HTTP", "web", C.o], ["443", "HTTPS", "secure web", C.g], ["445", "SMB", "Windows file sharing", C.p], ["3306", "MySQL", "database", C.y], ["3389", "RDP", "Windows remote desktop", C.k]].map(([p, n, d, c], i) => `
          <div style="--nc:${c}; --i:${i}"><b>${p}</b><span>${n}</span><small>${d}</small></div>`).join("")}</div>
        <p class="small center">🏢 Building address: <b>192.168.56.101</b> — each flat is a port. Red = clear-text or risky if exposed.</p>` },
      { title: "🚪 Open · Closed · Filtered", html: `<div class="lk-3s">${[["👂", "Open", "A service answers. Nmap: <code>open</code>", C.g], ["🙅", "Closed", "Computer answers 'nobody here' (TCP RST). Nmap: <code>closed</code>", C.n], ["🧱", "Filtered", "Firewall drops the knock — silence. Nmap: <code>filtered</code>", C.r]].map(([i, t, d, c], k) => `<div style="--nc:${c}; --i:${k}"><span>${i}</span><b>${t}</b><p>${d}</p></div>`).join("")}</div>` },
      { title: "📉 Shrinking the attack surface", html: flow([["📋", "List listening ports<br><code>ss -tulpn</code>", "n"], ["❓", "Which are really needed?", "y"], ["🛑", "Stop & disable the rest<br><code>systemctl disable --now</code>", "r"], ["🧱", "Firewall the needed ones", "b"], ["🔁", "Re-check from Kali", "g"]]) },
      { after: "steps", title: "🎮 Port quiz", html: game("classify", { title: "Which service usually uses this port?", options: ["SSH", "HTTP", "HTTPS", "DNS", "RDP"],
        items: [["Port 22", "SSH"], ["Port 443", "HTTPS"], ["Port 53", "DNS"], ["Port 3389", "RDP"], ["Port 80", "HTTP"], ["Your browser shows a 🔒 padlock — which port?", "HTTPS"], ["A system admin logs into a Linux server from far away", "SSH"]] }) }
    ],
    facts: ["Port numbers 0–1023 are 'well-known ports', assigned by IANA (the Internet Assigned Numbers Authority) to standard services.",
      "Exposed RDP (3389) and SMB (445) are among the most attacked services on the internet — ransomware gangs scan for them constantly.",
      "Telnet (23) and FTP (21) send passwords in clear text. Modern systems replace them with SSH (22) and SFTP."],
    terms: [["IP address", "computer's network address", "🏢"], ["Port", "program's door number", "🚪"], ["Service", "program listening on a port", "👂"], ["Socket", "IP + port + protocol", "🔌"],
      ["TCP", "reliable, connection-based", "🔗"], ["UDP", "fast, connectionless", "📨"], ["Well-known ports", "0–1023", "📖"], ["Attack surface", "all ways in", "🎯"], ["Hardening", "reducing attack surface", "🛡️"], ["systemctl", "controls services on Linux", "⚙️"]],
    steps: [
      { do: "On your Ubuntu lab VM (192.168.56.20), list listening ports and their programs.", cmd: "sudo ss -tulpn", see: "Lines with LISTEN, local address like 0.0.0.0:22, and users:((\"sshd\",…))." },
      { do: "Install two extra services to have something to reduce.", cmd: "sudo apt install -y apache2 vsftpd\nsudo ss -tulpn | grep -E ':(21|22|80)\\b'", see: "Ports 21 (vsftpd), 22 (sshd) and 80 (apache2) listening." },
      { do: "From Kali, scan the Ubuntu VM.", cmd: "nmap 192.168.56.20", see: "21/tcp open ftp · 22/tcp open ssh · 80/tcp open http" },
      { do: "Decide: this server only needs SSH. Stop and disable FTP and the web server.", cmd: "sudo systemctl disable --now vsftpd apache2", see: "Removed …/vsftpd.service and …/apache2.service symlinks." },
      { do: "Scan again from Kali and compare.", cmd: "nmap 192.168.56.20", see: "Only 22/tcp open ssh — attack surface reduced from 3 doors to 1." }
    ],
    example: { run: false, outputLabel: "Example output (on the Ubuntu lab VM)", title: "Find what is listening", code: "sudo ss -tulpn",
      output: "Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process\nudp   UNCONN 0      0      127.0.0.53%lo:53         0.0.0.0:*     users:((\"systemd-resolve\",pid=512,fd=13))\ntcp   LISTEN 0      4096   127.0.0.53%lo:53         0.0.0.0:*     users:((\"systemd-resolve\",pid=512,fd=14))\ntcp   LISTEN 0      32           0.0.0.0:21         0.0.0.0:*     users:((\"vsftpd\",pid=1180,fd=3))\ntcp   LISTEN 0      4096         0.0.0.0:22         0.0.0.0:*     users:((\"sshd\",pid=801,fd=3))\ntcp   LISTEN 0      511                *:80               *:*     users:((\"apache2\",pid=1102,fd=4))",
      note: "<b>-t</b> TCP, <b>-u</b> UDP, <b>-l</b> listening, <b>-p</b> program, <b>-n</b> numbers (don't convert to names). 127.0.0.53 means only this machine can reach that DNS port; 0.0.0.0 or * means every network can." },
    mistakes: [["ss shows no program names", "Run it with sudo — process names need root."],
      ["Stopped a service but it came back after reboot", "Use disable --now (stops now AND at boot), not just stop."],
      ["Disabled sshd on a remote server", "You lose access! Never stop the service you are connected through."],
      ["Confusing closed with filtered", "Closed = host says no; filtered = firewall silence."]],
    practice: "Make an <b>attack-surface table</b> for Metasploitable 2 using <code>nmap 192.168.56.101</code>: port, service, needed for a real server? (yes/no), risk (high/medium/low). Count how many doors you would close if it were your server.",
    quiz: [
      { q: "What is 'attack surface'?", o: ["The screen size", "All the ways an attacker could get in — ports, services, accounts", "The firewall", "The router"], a: 1, why: "More doors = more risk." },
      { q: "Which port does HTTPS use?", o: ["80", "22", "443", "3389"], a: 2, why: "443 = secure web." },
      { q: "Which command lists listening ports on Linux?", o: ["ls -ports", "ss -tulpn", "ping -p", "chmod 777"], a: 1, why: "ss = socket statistics." },
      { q: "A filtered port means…", o: ["A service is answering", "The host replied 'closed'", "A firewall dropped the probe — no reply", "The port number is invalid"], a: 2, why: "Silence = filtered." },
      { q: "Best rule for unneeded services:", o: ["Leave them running", "Disable them", "Change their port", "Hide them in a folder"], a: 1, why: "If you don't need it, turn it off." }
    ],
    links: [["IANA — Service name and port number registry", "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml"], ["Ubuntu — ss manual page", "https://manpages.ubuntu.com/manpages/noble/man8/ss.8.html"], ["Nmap — Port scanning basics", "https://nmap.org/book/man-port-scanning-basics.html"]]
  });

  // 2.2 Firewalls in practice
  LK.add("cyber", 1, 1, {
    hero: { icon: "🧱", color: C.r, line: "Build a security guard for your server: allow only the traffic you need, block everything else, and watch the logs.",
      learn: ["What a firewall does", "Default deny", "Rules: allow/deny by port & IP", "ufw on Ubuntu", "Rule order", "Testing from Kali", "Network firewalls (OPNsense)"] },
    tools: ["ufw (Ubuntu firewall)", "OPNsense (lab firewall)", "Nmap"],
    explain: [
      "A <b>firewall</b> is a security guard at the gate. Every packet arrives with a 'visitor slip' — source IP, destination port — and the guard checks the <b>rules</b>: allow or deny.",
      "The safest setting is <b>default deny incoming</b>: block everything, then allow only what is needed (e.g. SSH from the lab, web from one IP). It is much safer than 'allow everything and block the bad things' — you can never list every bad thing.",
      "On Ubuntu, <b>ufw</b> (Uncomplicated Firewall) makes this easy. Important: <b>allow SSH before enabling ufw</b>, or you will lock yourself out of a remote server.",
      "Rules are checked <b>top to bottom; the first match wins</b>. So a specific 'allow from 192.168.56.10' must come before a general 'deny port 80'.",
      "A <b>host firewall</b> (ufw) protects one machine. A <b>network firewall</b> like <b>OPNsense</b> sits between networks and protects many machines at once — colleges and companies use both (defence in depth)."
    ],
    concepts: cards([
      ["🧱", "Firewall", "Allows or blocks traffic by rules.", "r"],
      ["🚫", "Default deny", "Block everything unless allowed.", "n"],
      ["✅", "Allow rule", "Lets matching traffic in.", "g", "allow 22/tcp"],
      ["⛔", "Deny rule", "Blocks matching traffic.", "r", "deny 80"],
      ["📍", "Source IP", "Where traffic comes from.", "b", "from 192.168.56.10"],
      ["🔢", "Rule order", "First match wins.", "y"],
      ["🖥️", "Host firewall", "Protects one machine (ufw).", "t"],
      ["🌐", "Network firewall", "Protects a whole network (OPNsense).", "p"]
    ]),
    visuals: [
      { title: "🧱 How a firewall decides", html: tree("A packet arrives: from 192.168.56.10 to port 80. Which rule matches first?", [["Rule 1: allow 22/tcp", "no match → next rule", "n"], ["Rule 2: allow from 192.168.56.10 to port 80", "✅ MATCH → ALLOW", "g"], ["Rule 3: deny 80", "never reached for this packet", "y"], ["No rule matched", "default policy → DENY", "r"]]) },
      { title: "🛡️ Defence in depth", html: layers([["🌍 Internet", "untrusted", "n"], ["🌐 Network firewall (OPNsense)", "blocks most traffic for the whole lab", "p"], ["🖥️ Host firewall (ufw)", "each server allows only its own services", "r"], ["⚙️ Hardened services", "updated, strong passwords, minimal ports", "g"], ["💾 Data", "backups and encryption", "b"]]), caption: "Several layers — if one fails, the next still protects." },
      { title: "📋 ufw commands", html: cheat([["sudo ufw default deny incoming", "Block all incoming by default", "r"], ["sudo ufw default allow outgoing", "Let the server reach out (updates)", "g"], ["sudo ufw allow OpenSSH", "Allow SSH (do this BEFORE enable!)", "b"], ["sudo ufw allow from 192.168.56.10 to any port 80", "Allow web only from Kali", "p"], ["sudo ufw deny 80", "Block web for everyone else", "o"], ["sudo ufw enable", "Turn the firewall on", "n"], ["sudo ufw status numbered", "See rules with numbers", "t"], ["sudo ufw delete 3", "Remove rule number 3", "y"]]) },
      { after: "steps", title: "🔢 Safe firewall setup — order matters", html: game("order", { title: "Set up ufw without locking yourself out", steps: ["sudo ufw default deny incoming", "sudo ufw default allow outgoing", "sudo ufw allow OpenSSH", "sudo ufw enable", "sudo ufw status numbered", "Test from Kali with nmap"] }) }
    ],
    facts: ["ufw is a friendly front-end for Linux's built-in packet filter (nftables/iptables) — the same engine used in many routers.",
      "OPNsense is an open-source firewall based on FreeBSD; many schools and small businesses run it on a small PC with two network ports.",
      "Locking yourself out with a firewall is a rite of passage for system admins — which is why cloud providers offer an emergency web console."],
    terms: [["Firewall", "traffic guard", "🧱"], ["Policy", "default action", "📜"], ["Rule", "one allow/deny line", "📏"], ["Inbound / outbound", "into / out of the machine", "↔️"],
      ["ufw", "Ubuntu's firewall tool", "🛡️"], ["nftables / iptables", "Linux packet-filter engine", "⚙️"], ["Stateful", "remembers connections, allows replies", "🧠"], ["OPNsense", "open-source network firewall", "🌐"], ["Defence in depth", "many layers of protection", "🧅"]],
    steps: [
      { do: "On the Ubuntu lab VM, re-enable apache2 for this exercise and check ufw.", cmd: "sudo systemctl enable --now apache2\nsudo ufw status", see: "Status: inactive" },
      { do: "Set safe defaults and allow SSH FIRST.", cmd: "sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow OpenSSH", see: "Default incoming policy changed to 'deny' … Rules updated" },
      { do: "Enable the firewall.", cmd: "sudo ufw enable\nsudo ufw status numbered", see: "Firewall is active … [1] OpenSSH ALLOW IN Anywhere" },
      { do: "From Kali, scan ports 22 and 80.", cmd: "nmap -p 22,80 192.168.56.20", see: "22/tcp open ssh · 80/tcp filtered http — the firewall is silently dropping web traffic." },
      { do: "Allow web only from Kali's IP, then scan again from Kali.", cmd: "sudo ufw allow from 192.168.56.10 to any port 80 proto tcp", see: "80/tcp open http (from Kali). From the host PC (192.168.56.1) it would still be filtered." },
      { do: "Turn on logging and watch blocked attempts.", cmd: "sudo ufw logging on\nsudo tail -f /var/log/ufw.log", see: "[UFW BLOCK] lines with SRC= and DPT= when something is blocked." }
    ],
    example: { run: false, outputLabel: "Example output", title: "Final rule list", code: "sudo ufw status numbered",
      output: "Status: active\n\n     To                         Action      From\n     --                         ------      ----\n[ 1] OpenSSH                    ALLOW IN    Anywhere\n[ 2] 80/tcp                     ALLOW IN    192.168.56.10\n[ 3] OpenSSH (v6)               ALLOW IN    Anywhere (v6)",
      note: "Everything not listed is denied by the default policy. Read it like a guard's list: SSH from anywhere in the lab, web only from Kali." },
    mistakes: [["Locked out of SSH after ufw enable", "You forgot ufw allow OpenSSH. Use the VM console (VirtualBox window) to add it."],
      ["Rule added but still blocked", "Check order with status numbered; a deny above it matches first. Delete and re-insert (ufw insert 1 …)."],
      ["Testing from the same machine", "Rules apply to incoming traffic — test from Kali, not from the server itself."],
      ["ufw status shows nothing for Docker ports", "Docker adds its own rules that bypass ufw — remember this in the Cloud lab."]],
    practice: "Write a firewall plan for a <b>college web server</b>: allow HTTPS from everyone, SSH only from the admin PC (192.168.56.10), and nothing else. Apply it with ufw on your lab VM, prove it with three Nmap scans (from Kali and from the host), and paste the outputs in your log book.",
    quiz: [
      { q: "What is the safe default for incoming traffic?", o: ["Allow all", "Deny all, then allow only what is needed", "Allow web only", "No firewall"], a: 1, why: "Default deny." },
      { q: "Before running 'ufw enable' on a remote server you must…", o: ["Reboot", "Allow SSH", "Delete all rules", "Install Apache"], a: 1, why: "Or you lock yourself out." },
      { q: "ufw rules are checked…", o: ["Randomly", "Bottom to top", "Top to bottom — first match wins", "Only the last rule"], a: 2, why: "Order matters." },
      { q: "Nmap shows 80/tcp filtered. This means…", o: ["Web server is open", "A firewall is dropping the traffic", "The server is off", "Port 80 does not exist"], a: 1, why: "Silence from a firewall." },
      { q: "OPNsense is an example of a…", o: ["Host firewall", "Network firewall", "Web browser", "Vulnerability scanner"], a: 1, why: "Protects a whole network." }
    ],
    links: [["Ubuntu — UFW community help", "https://help.ubuntu.com/community/UFW"], ["OPNsense — docs", "https://docs.opnsense.org"], ["Nmap — Port states explained", "https://nmap.org/book/man-port-scanning-basics.html"]]
  });

  // 2.3 Network operations basics
  LK.add("cyber", 1, 2, {
    hero: { icon: "📡", color: C.t, line: "Step into a Network Operations Centre: watch every service, get alerted the moment something goes down, and fix it fast.",
      learn: ["NOC vs SOC", "Availability & uptime", "Latency, bandwidth, packet loss", "Monitors and alerts", "Uptime Kuma", "Incident timeline"] },
    tools: ["Uptime Kuma", "Docker Engine", "Ubuntu Server"],
    explain: [
      "A <b>NOC</b> (Network Operations Centre) keeps systems <b>available</b> — is the website up, is the internet link slow, is the disk full? A <b>SOC</b> (Security Operations Centre) watches for <b>attacks</b>. Many Indian IT companies run both, 24×7. NOC and SOC jobs are common first jobs for diploma holders.",
      "Key numbers: <b>uptime</b> (percentage of time a service works — 99.9% means about 8.8 hours of downtime per year), <b>latency</b> (delay in milliseconds), <b>bandwidth</b> (data per second) and <b>packet loss</b> (packets that never arrive).",
      "A <b>monitor</b> checks a service every minute: ping the server, open the web page, connect to a port. If the check fails several times, an <b>alert</b> is sent (Telegram, email, SMS).",
      "<b>Uptime Kuma</b> is a free, self-hosted monitoring tool with a clean dashboard. It can watch HTTP(S) pages, TCP ports, ping, DNS and more, and keep a history of response times.",
      "When something breaks, NOC engineers record an <b>incident timeline</b>: when it failed, when it was noticed, what was done, when it was fixed. This helps prevent the next outage."
    ],
    concepts: cards([
      ["📡", "NOC", "Team that keeps networks and services running.", "t"],
      ["🛡️", "SOC", "Team that watches for attacks.", "r"],
      ["⏱️", "Uptime", "% of time a service is available.", "g", "99.9%"],
      ["🐢", "Latency", "Delay, in milliseconds.", "o", "ping time"],
      ["🚚", "Bandwidth", "How much data per second.", "b", "100 Mbps"],
      ["📉", "Packet loss", "Packets that never arrive.", "k"],
      ["👀", "Monitor", "An automatic regular check.", "p"],
      ["🔔", "Alert", "Notification when a check fails.", "y"]
    ]),
    visuals: [
      { title: "📡 NOC vs 🛡️ SOC", html: vs(
        { title: "NOC — availability", icon: "📡", color: C.t, points: ["Is it UP?", "Is it FAST?", "Links, servers, disks, CPU", "Tools: Uptime Kuma, Grafana, Zabbix"] },
        { title: "SOC — security", icon: "🛡️", color: C.r, points: ["Is someone ATTACKING?", "Logs, alerts, intrusions", "Malware, logins, data leaks", "Tools: Wazuh, Suricata, SIEM"] }) },
      { title: "⏱️ What 'nines' of uptime really mean", html: stats([["99%", "≈ 3.65 days down per year", "r"], ["99.9%", "≈ 8.8 hours down per year", "o"], ["99.99%", "≈ 53 minutes down per year", "b"], ["99.999%", "≈ 5 minutes down per year", "g"]]) },
      { title: "🔁 Monitor → alert → fix", html: cycle([["👀", "Check every 60 s", "t"], ["❌", "Fails 3 times", "r"], ["🔔", "Alert to Telegram/email", "y"], ["🛠️", "Engineer fixes", "o"], ["✅", "Back up — log the incident", "g"]]) },
      { after: "steps", title: "🎮 NOC or SOC?", html: game("classify", { title: "Which team handles this first?", options: ["NOC", "SOC"],
        items: [["The college website is loading very slowly", "NOC"], ["1,000 failed login attempts on the email server in 5 minutes", "SOC"], ["The server's disk is 98% full", "NOC"], ["A user downloaded a file flagged as malware", "SOC"], ["The internet link has 30% packet loss", "NOC"], ["An unknown device appeared and is scanning ports", "SOC"]] }) }
    ],
    facts: ["99.9% uptime still allows about 8 hours 46 minutes of downtime in a year — that is why big services aim for 99.99% or more.",
      "Uptime Kuma was created by a single developer (Louis Lam) in 2021 and became one of the most-starred monitoring projects on GitHub.",
      "NOC and SOC analyst roles are among the most common entry-level IT jobs in Chennai, Bengaluru and Hyderabad tech parks."],
    terms: [["NOC", "network operations centre", "📡"], ["SOC", "security operations centre", "🛡️"], ["Uptime", "availability %", "⏱️"], ["Downtime", "time a service is unavailable", "⛔"],
      ["Latency", "delay (ms)", "🐢"], ["Bandwidth", "data rate (Mbps)", "🚚"], ["Packet loss", "lost packets %", "📉"], ["Monitor", "regular automatic check", "👀"],
      ["SLA", "service level agreement — promised uptime", "📜"], ["Incident", "an unplanned outage or problem", "🚨"]],
    steps: [
      { do: "On the Ubuntu lab VM, install Docker (the Cloud lab covers it in depth) and start Uptime Kuma.", cmd: "sudo apt install -y docker.io\nsudo docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:1", see: "A long container ID. (The VM needs NAT for this download, then switch back to host-only.)" },
      { do: "From Kali's browser open http://192.168.56.20:3001 and create the admin account.", see: "The Uptime Kuma dashboard." },
      { do: "Add monitors: <b>Ping</b> 192.168.56.101 (Metasploitable), <b>HTTP(s)</b> http://192.168.56.20 (Apache), <b>TCP Port</b> 192.168.56.20 port 22. Interval 20 seconds.", see: "Three green monitors with response-time graphs." },
      { do: "Stop Apache on the Ubuntu VM and watch.", cmd: "sudo systemctl stop apache2", see: "After a few checks the HTTP monitor turns red ⛔ and shows an error like ECONNREFUSED." },
      { do: "Start it again and note the downtime duration.", cmd: "sudo systemctl start apache2", see: "Green again; the event list shows when it went down and came back." },
      { do: "Write an incident timeline in your log book (see Worked example).", see: "Your first incident report." }
    ],
    example: { run: false, outputLabel: "Example incident timeline", title: "Incident report — web server down", code: "INC-001  ·  Lab web server (192.168.56.20:80)",
      output: "10:32:10  Apache stopped (planned test by Team 3)\n10:32:51  Uptime Kuma: HTTP monitor DOWN — ECONNREFUSED\n10:33:00  Alert seen on dashboard by NOC student\n10:35:20  Cause found: apache2 service inactive (systemctl status apache2)\n10:35:40  Fix: sudo systemctl start apache2\n10:36:01  Monitor UP — total downtime ≈ 3 min 10 s\nLesson:   enable apache2 at boot (systemctl enable) and add a Telegram alert",
      note: "Real NOC reports look exactly like this. The 'Lesson' line is the most important — how do we stop it happening again?" },
    mistakes: [["Cannot open port 3001 from Kali", "ufw is blocking it. Allow it from the lab: sudo ufw allow from 192.168.56.0/24 to any port 3001."],
      ["docker: permission denied", "Use sudo, or add your user to the docker group and log in again."],
      ["Monitor flaps up and down", "Interval too short or network unstable — increase retries before alerting."],
      ["Monitoring only ping", "Ping can succeed while the website is broken. Monitor the actual service (HTTP, port)."]],
    practice: "Set up a <b>status page</b> in Uptime Kuma for 'RKM Fab Lab Services' showing your three monitors. Then add a Telegram notification (Settings → Notifications) using a bot your staff in-charge creates. Simulate two incidents and write both timelines.",
    quiz: [
      { q: "Name two things a NOC monitors.", o: ["Up/down status and latency", "Student marks and fees", "Movie downloads", "Exam timetable"], a: 0, why: "Availability and performance." },
      { q: "99.9% uptime allows roughly how much downtime per year?", o: ["5 minutes", "53 minutes", "8.8 hours", "3.65 days"], a: 2, why: "0.1% of a year ≈ 8.8 h." },
      { q: "Which team investigates 1,000 failed logins in 5 minutes?", o: ["NOC", "SOC", "HR", "Accounts"], a: 1, why: "That's a security event." },
      { q: "Why monitor the HTTP page instead of only ping?", o: ["Ping is illegal", "A server can answer ping while the website is down", "HTTP is faster", "Uptime Kuma can't ping"], a: 1, why: "Monitor what users actually use." },
      { q: "Uptime Kuma's default web port in our command is…", o: ["80", "3001", "8080", "22"], a: 1, why: "-p 3001:3001" }
    ],
    links: [["Uptime Kuma — GitHub & wiki", "https://github.com/louislam/uptime-kuma/wiki"], ["Cloudflare Learning — What is latency?", "https://www.cloudflare.com/learning/performance/glossary/what-is-latency/"], ["Google SRE book — free online", "https://sre.google/sre-book/table-of-contents/"]]
  });
})();
