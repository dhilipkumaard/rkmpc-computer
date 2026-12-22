/* Cyber · Unit 3 — Scanning & enumeration. Scan ONLY lab VMs on 192.168.56.0/24. Example outputs show a typical Metasploitable 2 VM. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 3.1 Host discovery
  LK.add("cyber", 2, 0, {
    hero: { icon: "🔦", color: C.b, line: "You can't defend what you don't know exists. Map every live machine on the lab network — the first step of every security assessment.",
      learn: ["Why asset discovery matters", "IP ranges & CIDR (/24)", "Ping sweep with nmap -sn", "ARP on local networks", "Matching IPs to machines", "Drawing a network map"] },
    tools: ["Nmap", "Kali Linux", "VirtualBox (lab network)"],
    explain: [
      "Before testing or defending, a security team asks: <b>what is on this network?</b> Forgotten devices — an old printer, a test server, a CCTV recorder — are often how attackers get in, because nobody updates them. Finding them is called <b>asset discovery</b>.",
      "<b>CIDR notation</b> describes a range: <code>192.168.56.0/24</code> means the first 24 bits are fixed, so the last number can be 0–255 — 256 addresses (254 usable hosts). <code>/16</code> would be 65,536 addresses.",
      "<code>nmap -sn</code> is a <b>ping sweep</b> (host discovery only — no port scan). On a local network Nmap uses <b>ARP</b> requests ('who has 192.168.56.101?'), which every device must answer, so even machines that block ping are found.",
      "The result is a list of live IPs, often with MAC addresses and the network-card maker. VirtualBox VMs show 'Oracle VirtualBox virtual NIC' — a quick way to tell VMs from real hardware.",
      "Write the results into a <b>network map</b>: IP, MAC, machine name, role. Every later scan and report refers to this map."
    ],
    concepts: cards([
      ["🗺️", "Asset discovery", "Finding every device on a network.", "b"],
      ["🔢", "CIDR", "Short way to write an IP range.", "p", "/24 = 256 addresses"],
      ["🔦", "Ping sweep", "Checking which IPs are alive.", "o", "nmap -sn"],
      ["📇", "ARP", "Local protocol: 'who has this IP?'", "t"],
      ["🏷️", "MAC address", "Hardware address of a network card.", "k", "08:00:27:…"],
      ["🏭", "Vendor (OUI)", "First half of MAC → maker.", "y", "Oracle VirtualBox"],
      ["👻", "Shadow IT", "Devices nobody officially knows about.", "r"],
      ["🗺️", "Network map", "Diagram/table of all hosts.", "g"]
    ]),
    visuals: [
      { title: "🔢 CIDR in one picture", html: `<div class="lk-cidr"><div><b>192.168.56</b><span>network part — fixed (24 bits)</span></div><div><b>.0 – .255</b><span>host part — changes (8 bits)</span></div></div>
        ${stats([["/24", "256 addresses · lab network", "b"], ["/16", "65,536 addresses", "p"], ["/32", "exactly 1 address", "g"], [".1", "host PC (VirtualBox)", "o"]])}` },
      { title: "🔦 How nmap -sn finds hosts on a LAN", html: flow([["📢", "ARP: who has 192.168.56.x?", "t"], ["🙋", "Live hosts reply with their MAC", "g"], ["🔇", "No reply → host down / absent", "n"], ["📋", "List: IP · MAC · vendor", "b"]]) },
      { title: "🛠️ Try it: build a safe Nmap command", html: `<div class="wdg" data-widget="nmapb"></div>`, caption: "The builder only accepts lab addresses (192.168.56.x). Real tests need written permission." },
      { after: "steps", title: "🎮 Which nmap option?", html: game("classify", { title: "Pick the right option", options: ["-sn", "-sV", "-O", "-oN", "-p-"],
        items: [["Only find which hosts are alive, no ports", "-sn"], ["Find the software version on each open port", "-sV"], ["Guess the operating system", "-O"], ["Save the output as a normal text file", "-oN"], ["Scan all 65,535 TCP ports", "-p-"]] }) }
    ],
    facts: ["Nmap was first released by Gordon Lyon ('Fyodor') in 1997 and is still the most used network scanner in the world. It has appeared in films like The Matrix Reloaded.",
      "The first half of a MAC address (OUI) identifies the maker — 08:00:27 belongs to VirtualBox virtual network cards.",
      "Many real breaches start from devices the IT team didn't know about — which is why the first section of most audit reports is the asset list."],
    terms: [["Host", "any device with an IP", "🖥️"], ["Host discovery", "finding live hosts", "🔦"], ["CIDR", "IP range notation", "🔢"], ["Subnet", "a block of addresses", "🧱"],
      ["ARP", "IP → MAC lookup on a LAN", "📇"], ["MAC address", "hardware address", "🏷️"], ["OUI", "maker part of a MAC", "🏭"], ["ICMP echo", "the 'ping' message", "📡"], ["Asset inventory", "list of all devices", "📋"]],
    steps: [
      { do: "Start Kali, Metasploitable and the Ubuntu VM (all host-only). On Kali, check your own address first.", cmd: "ip -brief addr show eth0", see: "eth0 UP 192.168.56.10/24" },
      { do: "Run a host-discovery scan of the lab subnet (sudo makes Nmap use ARP and show MACs).", cmd: "sudo nmap -sn 192.168.56.0/24", see: "Several 'Nmap scan report for …' blocks and a final line like '4 hosts up'." },
      { do: "Match each IP to a machine (log in to each VM and run ip a if unsure).", see: "A table: .1 host PC, .10 Kali, .20 Ubuntu, .101 Metasploitable." },
      { do: "Save the result in a grep-friendly format and list only the live IPs.", cmd: "sudo nmap -sn 192.168.56.0/24 -oG hosts.gnmap\ngrep Up hosts.gnmap | cut -d' ' -f2", see: "One IP per line." },
      { do: "Draw your network map (paper or draw.io) with IP, MAC vendor and role for each host.", see: "A labelled diagram in your log book." }
    ],
    example: { run: false, outputLabel: "Typical output in our lab (your IPs/MACs will differ)", title: "Ping sweep of the lab network", code: "sudo nmap -sn 192.168.56.0/24",
      output: "Starting Nmap 7.94SVN ( https://nmap.org )\nNmap scan report for 192.168.56.1\nHost is up (0.00020s latency).\nMAC Address: 0A:00:27:00:00:00 (Unknown)\nNmap scan report for 192.168.56.20\nHost is up (0.00041s latency).\nMAC Address: 08:00:27:3C:5D:7E (Oracle VirtualBox virtual NIC)\nNmap scan report for 192.168.56.101\nHost is up (0.00038s latency).\nMAC Address: 08:00:27:BB:BB:01 (Oracle VirtualBox virtual NIC)\nNmap scan report for 192.168.56.10\nHost is up.\nNmap done: 256 IP addresses (4 hosts up) scanned in 2.05 seconds",
      note: "Kali (192.168.56.10) shows no MAC — Nmap doesn't print your own. '256 IP addresses (4 hosts up)' is the headline for your network map." },
    mistakes: [["'0 hosts up' on the lab", "Kali isn't on the host-only network, or the VMs are off. Check ip a and VirtualBox settings."],
      ["Scanning 192.168.1.0/24 by mistake", "That may be the college LAN — STOP. Only ever use 192.168.56.0/24."],
      ["No MAC addresses shown", "Run with sudo so Nmap can use raw ARP packets."],
      ["Writing /24 when you meant one host", "A single host is /32 or just the plain IP."]],
    practice: "Create an <b>asset inventory</b> spreadsheet for the lab: IP, MAC, vendor, hostname, OS (guess for now), role, owner (which team), and 'should it exist?'. Add a new VM, re-scan, and show that your inventory caught it.",
    quiz: [
      { q: "What does -sn do?", o: ["Scans all ports", "Host discovery only (ping scan), no port scan", "Detects versions", "Saves output"], a: 1, why: "Find who is alive." },
      { q: "How many addresses are in a /24?", o: ["24", "128", "256", "65,536"], a: 2, why: "8 host bits → 2⁸ = 256." },
      { q: "On a local network, Nmap -sn mainly uses…", o: ["DNS", "ARP requests", "Email", "HTTP"], a: 1, why: "Every device must answer ARP." },
      { q: "MAC vendor 'Oracle VirtualBox virtual NIC' tells you…", o: ["It is a printer", "It is a VirtualBox VM", "It is the router", "It is offline"], a: 1, why: "OUI 08:00:27." },
      { q: "Which range is our ONLY allowed scope?", o: ["192.168.1.0/24", "10.0.0.0/8", "192.168.56.0/24", "Any"], a: 2, why: "The host-only lab network." }
    ],
    links: [["Nmap — Host discovery (official book)", "https://nmap.org/book/man-host-discovery.html"], ["Nmap — Reference guide", "https://nmap.org/book/man.html"], ["Cloudflare Learning — What is a subnet?", "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/"]]
  });

  // 3.2 Service and version scans
  LK.add("cyber", 2, 1, {
    hero: { icon: "🔍", color: C.o, line: "Find out exactly which software — and which version — is behind every open door. Old versions are where known vulnerabilities live.",
      learn: ["TCP 3-way handshake", "SYN scan (-sS)", "Version detection (-sV)", "OS detection (-O)", "Reading Nmap output", "Version → CVE lookup"] },
    tools: ["Nmap", "Metasploitable 2", "Kali Linux"],
    explain: [
      "A TCP connection starts with a <b>3-way handshake</b>: client sends <b>SYN</b> ('can we talk?'), server replies <b>SYN-ACK</b> ('yes'), client sends <b>ACK</b> ('ok'). A <b>SYN scan</b> (<code>-sS</code>) sends only the first SYN: a SYN-ACK reply means the port is open; an RST reply means closed; silence means filtered. It never completes the connection, so it is fast.",
      "Knowing a port is open is not enough. <code>-sV</code> (<b>version detection</b>) talks to each service and reads its <b>banner</b> — e.g. 'vsftpd 2.3.4' or 'Apache httpd 2.2.8'. <code>-O</code> guesses the operating system from how the machine's network stack behaves.",
      "Why does the version matter so much? Vulnerabilities are found in <b>specific versions</b>. Each publicly known one gets a <b>CVE</b> number (Unit 5). If you know 'vsftpd 2.3.4', you can look it up in the National Vulnerability Database and see it had a famous backdoor.",
      "Metasploitable 2 deliberately runs many very old services — perfect for practice. A real, well-maintained server should show only a few ports and recent versions.",
      "Always save your scans (<code>-oN</code>) — they are evidence for your report."
    ],
    concepts: cards([
      ["🤝", "3-way handshake", "SYN → SYN-ACK → ACK.", "b"],
      ["⚡", "SYN scan (-sS)", "Half-open scan; needs sudo.", "o"],
      ["🔗", "Connect scan (-sT)", "Full handshake; works without root.", "t"],
      ["🏷️", "Banner", "Text a service sends about itself.", "k", "\"220 (vsFTPd 2.3.4)\""],
      ["🔍", "Version detection (-sV)", "Identifies software and version.", "p"],
      ["🐧", "OS detection (-O)", "Guesses the operating system.", "g"],
      ["🆔", "CVE", "ID of a known vulnerability.", "r", "CVE-2011-2523"],
      ["📚", "NVD", "US database of all CVEs with scores.", "n", "nvd.nist.gov"]
    ]),
    visuals: [
      { title: "🤝 What a SYN scan sees", html: `
        <div class="lk-hs">
          <div><b style="color:${C.g}">Open port</b><p>Kali → <code>SYN</code><br>Target → <code>SYN-ACK</code> ✅<br>Kali → <code>RST</code> (stops)</p></div>
          <div><b style="color:${C.n}">Closed port</b><p>Kali → <code>SYN</code><br>Target → <code>RST-ACK</code> 🙅</p></div>
          <div><b style="color:${C.r}">Filtered port</b><p>Kali → <code>SYN</code><br>… silence … 🧱</p></div>
        </div>`, caption: "You will see exactly these packets in Wireshark in Lesson 4.3." },
      { title: "🛣️ From scan to risk", html: flow([["🚪", "Open port<br>21/tcp", "b"], ["🏷️", "Version<br>vsftpd 2.3.4", "o"], ["📚", "Look up in NVD", "p"], ["🆔", "CVE + CVSS score", "r"], ["📝", "Report & fix", "g"]]) },
      { title: "📊 Metasploitable 2 at a glance (typical -sV result)", html: stats([["23", "open TCP ports in the top 1,000", "r"], ["2008", "era of most service versions", "o"], ["12", "open ports below 1024", "b"], ["1–2", "ports a hardened web server should show", "g"]]) },
      { after: "example", title: "🎮 Safe or risky version?", html: game("classify", { title: "Is this service a high-priority finding?", options: ["High priority", "Lower priority"],
        items: [["21/tcp ftp vsftpd 2.3.4", "High priority", "Very old, famous backdoor (CVE-2011-2523)."], ["23/tcp telnet", "High priority", "Clear-text logins (Lesson 4.2)."], ["22/tcp ssh OpenSSH 9.6p1 (recent)", "Lower priority", "Current version — keep it updated."],
          ["1524/tcp bindshell 'Metasploitable root shell'", "High priority", "A root shell open to anyone!"], ["443/tcp https nginx 1.24 (recent)", "Lower priority", "Expected for a web server; keep patched."]] }) }
    ],
    facts: ["vsftpd 2.3.4 was briefly distributed in 2011 with a malicious backdoor added by an attacker to the download — a famous supply-chain incident.",
      "Nmap's version detection uses a database of thousands of 'probes' and response patterns called nmap-service-probes.",
      "The National Vulnerability Database (NVD) is run by NIST in the USA. India's CERT-In publishes advisories and vulnerability notes for Indian organisations."],
    terms: [["SYN", "connection request flag", "🤝"], ["SYN-ACK", "'yes' reply → open", "✅"], ["RST", "reset → closed", "🙅"], ["-sS", "SYN (stealth) scan", "⚡"],
      ["-sV", "version detection", "🔍"], ["-O", "OS detection", "🐧"], ["Banner grabbing", "reading service banners", "🏷️"], ["CVE", "vulnerability ID", "🆔"], ["NVD", "CVE database", "📚"], ["-oN / -oX", "save as text / XML", "💾"]],
    steps: [
      { do: "Take a snapshot of Metasploitable ('before-unit3'). Then run a SYN scan of the top 1,000 ports.", cmd: "sudo nmap -sS 192.168.56.101", see: "A list of about 23 open ports (21, 22, 23, 25, 53, 80, …)." },
      { do: "Add version and OS detection and save the result.", cmd: "sudo nmap -sS -sV -O 192.168.56.101 -oN unit3-sv.txt", see: "A VERSION column (e.g. vsftpd 2.3.4, OpenSSH 4.7p1, Apache httpd 2.2.8) and 'OS details: Linux 2.6.x'." },
      { do: "Make a table in your log book: port · service · version.", see: "At least 10 rows." },
      { do: "Look up one version on <b>nvd.nist.gov</b> (search 'vsftpd 2.3.4').", see: "CVE-2011-2523 with a CVSS score and description." },
      { do: "Compare with the Ubuntu lab VM after Unit 2 hardening.", cmd: "sudo nmap -sV 192.168.56.20", see: "Only 22/tcp (and 80 if you allowed it) — with recent versions." }
    ],
    example: { run: false, outputLabel: "Typical output for Metasploitable 2 (shortened)", title: "Version and OS scan of the lab target", code: "sudo nmap -sS -sV -O 192.168.56.101 -oN unit3-sv.txt",
      output: "PORT     STATE SERVICE     VERSION\n21/tcp   open  ftp         vsftpd 2.3.4\n22/tcp   open  ssh         OpenSSH 4.7p1 Debian 8ubuntu1 (protocol 2.0)\n23/tcp   open  telnet      Linux telnetd\n25/tcp   open  smtp        Postfix smtpd\n53/tcp   open  domain      ISC BIND 9.4.2\n80/tcp   open  http        Apache httpd 2.2.8 ((Ubuntu) DAV/2)\n111/tcp  open  rpcbind     2 (RPC #100000)\n139/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)\n445/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)\n…\n3306/tcp open  mysql       MySQL 5.0.51a-3ubuntu5\n5432/tcp open  postgresql  PostgreSQL DB 8.3.0 - 8.3.7\n5900/tcp open  vnc         VNC (protocol 3.3)\n8180/tcp open  http        Apache Tomcat/Coyote JSP engine 1.1\nMAC Address: 08:00:27:BB:BB:01 (Oracle VirtualBox virtual NIC)\nOS details: Linux 2.6.9 - 2.6.33",
      note: "Every one of these versions is 15+ years old. That is the lesson: on a real server, an old version number is a red flag." },
    mistakes: [["You requested a scan type which requires root privileges", "-sS and -O need sudo. Without sudo, use -sT."],
      ["Scan takes very long", "Add -T4 on the lab network, or limit ports with -p."],
      ["OS detection: 'too many fingerprints match'", "Normal for VMs; treat it as a guess, not a fact."],
      ["Running -sV against real websites", "Never. Lab targets only — scanning others without permission is an offence."]],
    practice: "Scan <b>all 65,535 ports</b> of Metasploitable (<code>sudo nmap -sS -sV -p- -T4 192.168.56.101 -oN full.txt</code>). Which ports appear that were not in the top-1,000 scan? Look up the versions of three of them in NVD and add CVE IDs to your table.",
    quiz: [
      { q: "Why does the version matter?", o: ["It shows the price", "Specific versions have known vulnerabilities (CVEs)", "It decides the port number", "It doesn't"], a: 1, why: "Version → CVE lookup." },
      { q: "In a SYN scan, a SYN-ACK reply means the port is…", o: ["Closed", "Filtered", "Open", "Down"], a: 2, why: "The service said yes." },
      { q: "Which option detects software versions?", o: ["-sn", "-sV", "-oN", "-T4"], a: 1, why: "Version detection." },
      { q: "-sS without sudo gives an error because…", o: ["It needs root to craft raw packets", "It is illegal", "Kali blocks it", "Nmap is old"], a: 0, why: "Raw packets need privileges." },
      { q: "Where do you look up a CVE's details and score?", o: ["Instagram", "nvd.nist.gov", "The router", "Wikipedia only"], a: 1, why: "National Vulnerability Database." }
    ],
    links: [["Nmap — Service and version detection", "https://nmap.org/book/man-version-detection.html"], ["Nmap — OS detection", "https://nmap.org/book/man-os-detection.html"], ["NIST NVD — search vulnerabilities", "https://nvd.nist.gov/vuln/search"]]
  });

  // 3.3 NSE scripts and reports
  LK.add("cyber", 2, 2, {
    hero: { icon: "📜", color: C.p, line: "Turn Nmap into a vulnerability checker with scripts — then turn raw output into a report a manager can understand.",
      learn: ["Nmap Scripting Engine (NSE)", "Script categories", "--script vuln / default", "Saving -oN, -oX, -oA", "HTML report from XML", "Writing a one-page summary"] },
    tools: ["Nmap", "Metasploitable 2", "Kali Linux"],
    explain: [
      "The <b>Nmap Scripting Engine (NSE)</b> lets Nmap run small programs (written in Lua) against each service — to collect more information or to check for specific known vulnerabilities. Nmap ships with hundreds of scripts.",
      "Scripts are grouped into <b>categories</b>: <code>default</code> (safe, useful info), <code>safe</code>, <code>discovery</code>, <code>vuln</code> (check for known vulnerabilities), <code>auth</code>, <code>brute</code> and <code>intrusive</code>. Some categories can crash services or lock accounts — another reason to use them only in the lab.",
      "<code>-sC</code> runs the default scripts. <code>--script vuln</code> runs the vulnerability checks. Against Metasploitable you'll see several results marked <b>VULNERABLE</b> with CVE numbers.",
      "Raw output is not a report. Save everything with <code>-oA name</code> (text, XML and grepable at once). The XML can be turned into a neat <b>HTML report</b> with <code>xsltproc</code>.",
      "Finally, write a <b>one-page summary</b> for a non-technical reader: what was scanned, top risks in plain words, what to fix first. Managers decide based on this page — not on 500 lines of output."
    ],
    concepts: cards([
      ["📜", "NSE", "Nmap's scripting engine.", "p"],
      ["🗂️", "Script category", "Group of scripts by purpose/risk.", "b", "default, vuln, brute"],
      ["✅", "-sC", "Run default (safe) scripts.", "g"],
      ["🛑", "--script vuln", "Check for known vulnerabilities.", "r"],
      ["⚠️", "Intrusive", "Scripts that may crash or lock things.", "o"],
      ["💾", "-oA", "Save all three formats at once.", "t"],
      ["🌐", "xsltproc", "Turns Nmap XML into HTML.", "y"],
      ["📝", "Executive summary", "One-page plain-language findings.", "n"]
    ]),
    visuals: [
      { title: "🗂️ NSE categories — from safe to risky", html: layers([["default / safe", "useful info, very low risk (-sC)", "g"], ["discovery", "more details about services", "t"], ["vuln", "checks for known vulnerabilities", "o"], ["auth / brute", "tries logins and passwords — can lock accounts", "r"], ["intrusive / dos", "may crash services — never outside the lab", "k"]]) },
      { title: "🛣️ From scan to report", html: flow([["🔍", "Scan<br><code>-sV --script vuln -oA</code>", "p"], ["📄", "unit3.xml", "n"], ["🌐", "<code>xsltproc</code> → HTML", "t"], ["🧮", "Pick top 5 risks", "o"], ["📝", "One-page summary", "g"]]) },
      { title: "💾 Output formats", html: cheat([["-oN scan.txt", "Normal text — easy to read", "b"], ["-oX scan.xml", "XML — for tools and HTML reports", "p"], ["-oG scan.gnmap", "Grepable — one host per line", "o"], ["-oA unit3", "All three: unit3.nmap, unit3.xml, unit3.gnmap", "g"], ["xsltproc unit3.xml -o unit3.html", "Make a browser-friendly report", "t"]]) },
      { after: "example", title: "🔢 Order the reporting workflow", html: game("order", { title: "From scan to management report", steps: ["Confirm written scope (lab VMs only)", "Run the scan and save with -oA", "Convert XML to HTML for reference", "List findings with CVE and severity", "Rank the top 5 risks", "Write the one-page summary with fixes"] }) }
    ],
    facts: ["Nmap's script library has over 600 scripts written in the Lua language — and anyone can write their own.",
      "The 'ftp-vsftpd-backdoor' script checks specifically for the 2011 vsftpd 2.3.4 backdoor (CVE-2011-2523).",
      "Most security reports have two parts: an executive summary for managers and technical details for engineers."],
    terms: [["NSE", "Nmap Scripting Engine", "📜"], ["Lua", "language of NSE scripts", "🌙"], ["-sC", "default scripts", "✅"], ["--script", "choose scripts/categories", "🗂️"],
      ["VULNERABLE", "script confirmed a weakness", "🛑"], ["False positive", "reported but not really vulnerable", "❌"], ["-oA", "save all formats", "💾"], ["XSLT", "transforms XML to HTML", "🌐"], ["Executive summary", "plain-language overview", "📝"]],
    steps: [
      { do: "Run the default scripts with version detection on Metasploitable.", cmd: "sudo nmap -sV -sC 192.168.56.101 -oA unit3-default", see: "Extra lines under ports, e.g. '| ftp-anon: Anonymous FTP login allowed'." },
      { do: "Run the vulnerability scripts (lab only!).", cmd: "sudo nmap -sV --script vuln 192.168.56.101 -oA unit3-vuln", see: "Several blocks marked VULNERABLE with CVE IDs (takes a few minutes)." },
      { do: "Check the three saved files.", cmd: "ls unit3-vuln.*", see: "unit3-vuln.gnmap  unit3-vuln.nmap  unit3-vuln.xml" },
      { do: "Make an HTML report and open it in Firefox.", cmd: "xsltproc unit3-vuln.xml -o unit3-vuln.html\nfirefox unit3-vuln.html &", see: "A colourful table of hosts, ports and script results." },
      { do: "Write the one-page summary (template in the Worked example).", see: "Scope, top 5 findings in plain words, recommended fixes." },
      { do: "Restore Metasploitable to 'before-unit3' if any service crashed.", see: "Target back to a clean state." }
    ],
    example: { run: false, outputLabel: "Typical vuln-script finding on Metasploitable 2 (shortened)", title: "Vulnerability scripts", code: "sudo nmap -sV --script vuln 192.168.56.101 -oA unit3-vuln",
      output: "21/tcp open  ftp  vsftpd 2.3.4\n| ftp-vsftpd-backdoor:\n|   VULNERABLE:\n|   vsFTPd version 2.3.4 backdoor\n|     State: VULNERABLE (Exploitable)\n|     IDs:  CVE:CVE-2011-2523\n|       vsFTPd version 2.3.4 backdoor, this was reported on 2011-07-04.\n…",
      note: "Report it like this: <i>'The FTP server runs a 2011 version that contains a known backdoor (CVE-2011-2523). Anyone on the network could take full control. Fix: remove vsftpd 2.3.4 or upgrade; block port 21 if FTP is not needed.'</i>" },
    mistakes: [["Running brute or dos scripts casually", "They can lock accounts or crash services — only in the lab, with a snapshot."],
      ["Trusting every VULNERABLE line", "Scripts can give false positives; confirm important findings another way."],
      ["Losing scan output", "Always use -oA with a clear name and date."],
      ["xsltproc: command not found", "sudo apt install xsltproc (on Kali it is usually present)."]],
    practice: "Produce a 2-page <b>Unit 3 assessment report</b> for Metasploitable: page 1 = executive summary (scope, date, top 5 risks, priority fixes); page 2 = technical table (port, service, version, CVE, evidence file). Attach the HTML report.",
    quiz: [
      { q: "How do you save Nmap output in normal format?", o: ["-oN filename.txt", "-sN", "-save", "> only"], a: 0, why: "-oN = normal output." },
      { q: "-sC runs…", o: ["All brute-force scripts", "The default (safe) scripts", "Only OS detection", "Nothing"], a: 1, why: "Default script category." },
      { q: "Which category can lock user accounts?", o: ["default", "brute", "discovery", "safe"], a: 1, why: "It tries many passwords." },
      { q: "-oA unit3 creates…", o: ["One file", "unit3.nmap, unit3.xml and unit3.gnmap", "An HTML report", "A PDF"], a: 1, why: "All formats." },
      { q: "Who mainly reads the executive summary?", o: ["Only hackers", "Managers and decision makers", "The Nmap developers", "Nobody"], a: 1, why: "Plain-language priorities." }
    ],
    links: [["Nmap — Scripting Engine (NSE)", "https://nmap.org/book/nse.html"], ["NSE script list (nmap.org)", "https://nmap.org/nsedoc/"], ["Nmap — Output formats", "https://nmap.org/book/man-output.html"]]
  });

  // ── Widget: safe nmap builder ──
  window.FL_WIDGETS.nmapb = (el) => {
    el.innerHTML = `<h5>🛠️ Nmap command builder (lab only)</h5>
      <div class="lk-pb">
        <label>Target<input data-t value="192.168.56.101"></label>
        <label>Scan type<select data-s><option value="-sn">-sn · host discovery only</option><option value="-sS" selected>-sS · SYN port scan (sudo)</option><option value="-sT">-sT · connect scan</option></select></label>
        <label>Ports<select data-p><option value="">top 1,000 (default)</option><option value="-p 21,22,80">-p 21,22,80</option><option value="-p-">-p- · all 65,535</option></select></label>
        <label>Extras<select data-x><option value="">none</option><option value="-sV">-sV · versions</option><option value="-sV -O">-sV -O · versions + OS</option><option value="-sV -sC">-sV -sC · + default scripts</option></select></label>
        <label>Save as<select data-o><option value="">don't save</option><option value="-oN scan.txt" selected>-oN scan.txt</option><option value="-oA scan">-oA scan</option></select></label>
      </div><div class="out" data-r></div>`;
    const draw = () => {
      const t = el.querySelector("[data-t]").value.trim(), s = el.querySelector("[data-s]").value;
      const ok = /^192\.168\.56\.(\d{1,3})(\/(2[4-9]|3[0-2]))?$/.test(t) && +t.split(".")[3].split("/")[0] <= 255 || t === "192.168.56.0/24";
      if (!ok) { el.querySelector("[data-r]").innerHTML = `<span class="err">⛔ Only lab targets (192.168.56.x or 192.168.56.0/24) are allowed. Scanning other networks without written permission is an offence under the IT Act.</span>`; return; }
      const parts = [s === "-sT" ? "nmap" : "sudo nmap", s];
      if (s !== "-sn") { const p = el.querySelector("[data-p]").value, x = el.querySelector("[data-x]").value; if (x) parts.push(x); if (p) parts.push(p); }
      parts.push(t); const o = el.querySelector("[data-o]").value; if (o) parts.push(o);
      const why = { "-sn": "Find live hosts only — no ports are touched.", "-sS": "Half-open scan: sends SYN, reads SYN-ACK/RST.", "-sT": "Full TCP connection — works without root but is noisier." }[s];
      el.querySelector("[data-r]").textContent = `$ ${parts.join(" ")}\n# ${why}`;
    };
    el.addEventListener("input", draw); el.addEventListener("change", draw); draw();
  };
})();
