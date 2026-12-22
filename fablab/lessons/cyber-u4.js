/* Cyber · Unit 4 — Packet analysis. The two practice captures were generated for this course and their answers checked with tshark (Wireshark 4.2). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;
  const DATA = "../fablab/data/";

  // 4.1 Wireshark first capture
  LK.add("cyber", 3, 0, {
    hero: { icon: "🦈", color: C.b, line: "See the network with X-ray eyes: capture real packets and read what computers say to each other.",
      learn: ["What a packet is", "Layers: Ethernet · IP · TCP/UDP · App", "Capturing on the right interface", "Display filters", "Ping request/reply pairs", "Saving pcaps"] },
    tools: ["Wireshark", "Kali Linux"],
    explain: [
      "Data on a network travels in small pieces called <b>packets</b>. Each packet is like a parcel with several labels stuck on top of each other: an <b>Ethernet</b> label (MAC addresses — next door), an <b>IP</b> label (source and destination computers), a <b>TCP/UDP</b> label (ports — which program) and finally the <b>application data</b> (the web page, the DNS question…).",
      "<b>Wireshark</b> captures every packet passing a network card and shows these layers one by one. It is the most used network analysis tool in the world — network engineers, SOC analysts and developers all use it.",
      "Pick the right <b>interface</b>: in our lab that is <code>eth0</code> on Kali (or the vboxnet0 / host-only adapter on the host PC). A busy network produces thousands of packets per second, so we use <b>display filters</b> to see only what matters: <code>icmp</code>, <code>ip.addr == 192.168.56.101</code>, <code>tcp.port == 80</code>, <code>http</code>, <code>dns</code>.",
      "A <b>ping</b> creates a neat pair: an ICMP <i>Echo (ping) request</i> and an <i>Echo (ping) reply</i>. Wireshark links them and shows the time between them — the round-trip time.",
      "Save captures as <b>.pcap / .pcapng</b> files. They are evidence, and you can open them again later — like the two practice captures in this unit."
    ],
    concepts: cards([
      ["📦", "Packet", "A small piece of data with address labels.", "b"],
      ["🦈", "Wireshark", "Captures and decodes packets.", "t"],
      ["🔌", "Interface", "The network card you capture on.", "o", "eth0"],
      ["🧅", "Layers", "Ethernet → IP → TCP/UDP → application.", "p"],
      ["🔍", "Display filter", "Shows only matching packets.", "g", "ip.addr == 192.168.56.101"],
      ["🎣", "Capture filter", "Records only matching packets.", "y", "host 192.168.56.101"],
      ["📡", "ICMP", "Protocol used by ping.", "k"],
      ["💾", "pcap", "Saved capture file.", "n"]
    ]),
    visuals: [
      { title: "🧅 One packet, four labels", html: layers([["Ethernet (Layer 2)", "Src MAC 08:00:27:aa:aa:10 → Dst MAC 08:00:27:bb:bb:01", "n"], ["IP (Layer 3)", "Src 192.168.56.10 → Dst 192.168.56.101", "b"], ["TCP (Layer 4)", "Src port 51544 → Dst port 80 · flags PSH, ACK", "o"], ["HTTP (Layer 7)", "POST /dvwa/login.php … username=student&password=…", "r"]]), caption: "This is the real HTTP packet from the practice capture you'll open in Lesson 4.2." },
      { title: "🖥️ Wireshark's three panes", html: `<div class="lk-ws"><div style="--nc:${C.b}"><b>① Packet list</b><span>one line per packet: No. · Time · Source · Destination · Protocol · Info</span></div><div style="--nc:${C.o}"><b>② Packet details</b><span>the layers of the selected packet, expandable ▸</span></div><div style="--nc:${C.n}"><b>③ Packet bytes</b><span>raw hexadecimal and text</span></div></div>` },
      { title: "🔍 Display filters you'll use every day", html: cheat([["icmp", "Only ping traffic", "k"], ["ip.addr == 192.168.56.101", "Anything to or from one host", "b"], ["tcp.port == 80", "Web traffic on port 80", "o"], ["http.request", "Only HTTP requests", "r"], ["dns", "Name lookups", "t"], ["tcp.flags.syn == 1 && tcp.flags.ack == 0", "Connection attempts (SYN only)", "p"], ["!(arp or icmp)", "Hide ARP and ICMP noise", "n"]]) },
      { after: "steps", title: "🎮 Write the right filter", html: game("classify", { title: "Which display filter fits?", options: ["icmp", "dns", "http.request", "ip.addr == 192.168.56.101"],
        items: [["Show only ping packets", "icmp"], ["Show every packet to/from Metasploitable", "ip.addr == 192.168.56.101"], ["Show only web page requests (GET/POST)", "http.request"], ["Show which website names were looked up", "dns"]] }) }
    ],
    facts: ["Wireshark started in 1998 as 'Ethereal', created by Gerald Combs. It was renamed Wireshark in 2006 and is free and open source.",
      "Display filters (what you see) and capture filters (what is recorded) use different syntax — a common exam and interview question.",
      "Capturing other people's traffic without permission is illegal and unethical. In the lab, capture only the host-only network."],
    terms: [["Packet", "piece of network data", "📦"], ["Frame", "a packet at the Ethernet level", "🖼️"], ["Interface", "network card to capture on", "🔌"], ["Promiscuous mode", "capture all frames, not only yours", "👀"],
      ["Display filter", "hide non-matching packets", "🔍"], ["Capture filter", "record only matching packets", "🎣"], ["ICMP", "ping protocol", "📡"], ["RTT", "round-trip time", "⏱️"], ["pcap / pcapng", "capture file formats", "💾"]],
    steps: [
      { do: "On Kali, open Wireshark (Applications → Sniffing & Spoofing → wireshark) or run it from a terminal.", cmd: "sudo wireshark &", see: "A list of interfaces with tiny activity graphs." },
      { do: "Double-click <b>eth0</b> (the host-only interface) to start capturing.", see: "Packets start appearing (maybe just a few ARP and broadcast packets)." },
      { do: "In a terminal, ping Metasploitable 4 times.", cmd: "ping -c 4 192.168.56.101", see: "4 replies in the terminal." },
      { do: "Type the display filter <code>icmp</code> and press Enter.", see: "8 packets: 4 'Echo (ping) request' and 4 'Echo (ping) reply'." },
      { do: "Click one request. Expand Ethernet, IP and ICMP in the details pane. Note the TTL and the 'Response frame' link.", see: "Source/destination MACs and IPs, TTL 64, and a link to the matching reply." },
      { do: "Stop the capture (red ■) and save it: File → Save As → <code>unit4-ping.pcapng</code>.", see: "A capture file you can reopen any time." }
    ],
    example: { run: false, outputLabel: "Typical packet list after the icmp filter", title: "Ping request/reply pairs", code: "Display filter:  icmp",
      output: "No.  Time      Source           Destination      Protocol  Info\n 12  3.0091    192.168.56.10    192.168.56.101   ICMP      Echo (ping) request  id=0x05a1, seq=1/256, ttl=64\n 13  3.0096    192.168.56.101   192.168.56.10    ICMP      Echo (ping) reply    id=0x05a1, seq=1/256, ttl=64\n 15  4.0103    192.168.56.10    192.168.56.101   ICMP      Echo (ping) request  id=0x05a1, seq=2/512, ttl=64\n 16  4.0107    192.168.56.101   192.168.56.10    ICMP      Echo (ping) reply    id=0x05a1, seq=2/512, ttl=64\n…",
      note: "Matching <b>seq</b> numbers pair each request with its reply. The time difference (here about 0.5 ms) is the round-trip time — tiny because both VMs are on the same PC." },
    mistakes: [["No interfaces listed / permission denied", "Run Wireshark with sudo, or add your user to the wireshark group and log in again."],
      ["Captured on the wrong interface", "Choose the host-only interface (eth0 on Kali); the graph moves when you ping."],
      ["Filter bar turns red", "Syntax error — e.g. use == not =, and ip.addr not ip.address."],
      ["Too many packets", "Use display filters; stop the capture as soon as you have what you need."]],
    practice: "Capture while you open <b>http://192.168.56.101</b> in Kali's browser. Using filters, answer: how many DNS packets were there (if any), how many HTTP requests, and what was the Server header in the response? Save the capture and paste screenshots into your log book.",
    quiz: [
      { q: "Filter to show only one IP?", o: ["ip == 192.168.56.101", "ip.addr == 192.168.56.101", "host 192.168.56.101 only", "show ip"], a: 1, why: "ip.addr matches source or destination." },
      { q: "Which protocol does ping use?", o: ["TCP", "UDP", "ICMP", "HTTP"], a: 2, why: "ICMP echo request/reply." },
      { q: "Which pane shows the layers of one packet?", o: ["Packet list", "Packet details", "Packet bytes", "Status bar"], a: 1, why: "Expandable Ethernet/IP/TCP…" },
      { q: "Display filter vs capture filter:", o: ["They are the same", "Display hides packets; capture decides what is recorded", "Capture filters are for display only", "Only display filters exist"], a: 1, why: "Different purposes and syntax." },
      { q: "Wireshark was originally called…", o: ["Ethereal", "Nmap", "Snort", "Shark"], a: 0, why: "Renamed in 2006." }
    ],
    links: [["Wireshark — User's Guide", "https://www.wireshark.org/docs/wsug_html_chunked/"], ["Wireshark — Display filter reference", "https://www.wireshark.org/docs/dfref/"], ["Wireshark — Sample captures", "https://wiki.wireshark.org/SampleCaptures"]]
  });

  // 4.2 Why clear-text protocols are dangerous
  LK.add("cyber", 3, 1, {
    hero: { icon: "👀", color: C.r, line: "Watch a password fly across the network in plain text — and learn why HTTPS, SSH and SFTP exist.",
      learn: ["Clear-text vs encrypted", "HTTP form logins", "Follow TCP Stream", "FTP & Telnet risks", "SSH/HTTPS: what changes", "Choosing safe protocols"] },
    tools: ["Wireshark", "Metasploitable 2", "DVWA"],
    explain: [
      "Many old protocols send everything — including usernames and passwords — as <b>clear text</b>. Anyone who can capture the traffic on the path (a hacked router, a shared Wi-Fi, a curious admin) can simply read them. HTTP, FTP and Telnet all work this way.",
      "Open the practice capture <b>http_login_sample.pcap</b>. It contains a login to the DVWA page on our lab target. One HTTP POST packet carries the form data — and Wireshark shows the username and password in plain text. We checked: it reads <code>username=student</code> and <code>password=Lab@123</code>.",
      "<b>Follow TCP Stream</b> (right-click a packet) rebuilds the whole conversation as readable text: the browser's request in red and the server's reply in blue. For clear-text protocols this is like reading someone's letter.",
      "Encrypted protocols — <b>HTTPS</b> (HTTP inside TLS), <b>SSH</b> (replacing Telnet) and <b>SFTP</b> (replacing FTP) — scramble the data with keys known only to the two ends. Wireshark still sees the packets, but the contents look like random bytes.",
      "Rule for life: never type a password on a page without the 🔒 padlock (HTTPS), and never run Telnet or plain FTP on a real server."
    ],
    concepts: cards([
      ["📄", "Clear text", "Readable data sent without encryption.", "r"],
      ["🔐", "Encryption", "Scrambling data so only the right person can read it.", "g"],
      ["📨", "HTTP POST", "How a browser sends a form (login) to a server.", "o"],
      ["🧵", "Follow TCP Stream", "Rebuilds the whole conversation as text.", "b"],
      ["📂", "FTP (21)", "Old file transfer — clear text.", "k"],
      ["⌨️", "Telnet (23)", "Old remote login — clear text.", "y"],
      ["🔑", "SSH (22)", "Encrypted remote login.", "t"],
      ["🔒", "HTTPS (443)", "HTTP protected by TLS encryption.", "p"]
    ]),
    visuals: [
      { title: "📄 Clear-text vs 🔐 encrypted — what a sniffer sees", html: vs(
        { title: "HTTP (port 80)", icon: "📄", color: C.r, points: ["POST /dvwa/login.php", "username=student", "password=Lab%40123  (%40 = @)", "Anyone on the path can read it"] },
        { title: "HTTPS (port 443)", icon: "🔐", color: C.g, points: ["TLS handshake, then…", "17 03 03 01 9a 6f e2 91 c4 …", "Random-looking bytes", "Only browser and server have the keys"] }) },
      { title: "🔄 Replace the old with the safe", html: `<div class="lk-swap">${[["Telnet 23", "SSH 22"], ["FTP 21", "SFTP (over SSH 22)"], ["HTTP 80", "HTTPS 443"], ["POP3 110 / IMAP 143", "POP3S 995 / IMAPS 993"]].map(([a, b], i) => `<div style="--i:${i}"><s>${a}</s><span>➜</span><b>${b}</b></div>`).join("")}</div>` },
      { title: "🧪 Verified answers for the practice capture", html: stats([["8", "packets in http_login_sample.pcap", "b"], ["1", "HTTP POST (the login)", "o"], ["student", "username in clear text", "r"], ["Lab@123", "password in clear text", "r"]]) },
      { after: "steps", title: "🎮 Clear text or encrypted?", html: game("classify", { title: "Can a sniffer read the password?", options: ["Readable", "Encrypted"],
        items: [["Logging in to a site at http://…", "Readable"], ["Logging in to netbanking at https://…", "Encrypted"], ["telnet 192.168.56.101", "Readable"], ["ssh msfadmin@192.168.56.101", "Encrypted"], ["ftp 192.168.56.101", "Readable"], ["sftp user@server", "Encrypted"]] }) }
    ],
    facts: ["Today almost all big websites use HTTPS; browsers like Chrome and Firefox label plain HTTP pages as 'Not secure'.",
      "Telnet was created in 1969 — long before people worried about eavesdropping. SSH was created in 1995 by Tatu Ylönen after a password-sniffing attack at his university.",
      "Even with HTTPS, public Wi-Fi can be risky if you ignore browser certificate warnings — never click 'proceed anyway' on a login page."],
    terms: [["Clear text", "unencrypted readable data", "📄"], ["Sniffing", "capturing traffic to read it", "👃"], ["Credential", "username + password", "🔑"], ["URL encoding", "%40 = @, %20 = space", "🔣"],
      ["TLS", "encryption layer behind HTTPS", "🔐"], ["SSH", "secure shell", "🔑"], ["SFTP", "secure file transfer over SSH", "📂"], ["Certificate", "proves a site's identity", "📜"], ["Man-in-the-middle", "attacker between two parties", "🕵️"]],
    dataset: [["http_login_sample.pcap", "8 packets: a DVWA login over plain HTTP in our lab (made for this course with fake lab credentials)", DATA + "http_login_sample.pcap"]],
    steps: [
      { do: "Download <b>http_login_sample.pcap</b> and open it in Wireshark (File → Open).", see: "8 packets between 192.168.56.10 and 192.168.56.101." },
      { do: "Apply the filter <code>http.request.method == \"POST\"</code>.", see: "One packet: POST /dvwa/login.php HTTP/1.1" },
      { do: "Expand <b>HTML Form URL Encoded</b> in the details pane.", see: "Form item: \"username\" = \"student\" and \"password\" = \"Lab@123\"." },
      { do: "Right-click the packet → <b>Follow → TCP Stream</b>.", see: "The full request (red) including username=student&password=Lab%40123, and the reply (blue): HTTP/1.1 302 Found, Server: Apache/2.2.8." },
      { do: "Now do it live in the lab: capture on eth0 and log in to Metasploitable with Telnet (msfadmin / msfadmin), then Follow TCP Stream.", cmd: "telnet 192.168.56.101", see: "Your typed username and password visible in the stream (Telnet sends one character per packet)." },
      { do: "Repeat with SSH and compare.", cmd: "ssh -o HostKeyAlgorithms=+ssh-rsa -o PubkeyAcceptedAlgorithms=+ssh-rsa \\\n    -o KexAlgorithms=+diffie-hellman-group1-sha1 msfadmin@192.168.56.101", see: "SSHv2 'Encrypted packet' lines — no readable password." }
    ],
    example: { run: false, outputLabel: "Real output from tshark on the practice capture", title: "Read the form fields from the command line", code: "tshark -r http_login_sample.pcap -Y 'http.request.method == \"POST\"' \\\n  -T fields -e ip.src -e ip.dst -e http.request.uri -e urlencoded-form.key -e urlencoded-form.value",
      output: "192.168.56.10\t192.168.56.101\t/dvwa/login.php\tusername,password,Login\tstudent,Lab@123,Login",
      note: "<code>tshark</code> is Wireshark's command-line version — the same filters, but scriptable. This exact output was produced from the file you downloaded." },
    mistakes: [["No HTTP packets in your own capture", "The site used HTTPS, or you filtered the wrong interface. In the lab, DVWA runs on plain HTTP."],
      ["SSH to Metasploitable fails: no matching host key type", "Metasploitable's SSH is very old; add the -o …ssh-rsa options shown in step 6."],
      ["Thinking HTTPS hides everything", "The IP addresses, ports and timing are still visible — only the content is encrypted."],
      ["Capturing classmates' real logins", "Never. Use only the lab and the practice files."]],
    practice: "Capture an <b>FTP</b> login to Metasploitable (<code>ftp 192.168.56.101</code>, user msfadmin). Find the USER and PASS commands with the filter <code>ftp</code>. Then write a 5-line memo to a (pretend) company explaining why they must replace FTP and Telnet, using your captures as evidence.",
    quiz: [
      { q: "Which protocol should replace Telnet?", o: ["FTP", "HTTP", "SSH", "ICMP"], a: 2, why: "SSH encrypts the session." },
      { q: "In the practice capture, the password is…", o: ["Hidden", "Lab@123 — readable in clear text", "Encrypted with TLS", "Not sent"], a: 1, why: "HTTP has no encryption." },
      { q: "Follow TCP Stream does what?", o: ["Deletes packets", "Rebuilds the conversation as readable text", "Encrypts the stream", "Starts a capture"], a: 1, why: "Very useful for clear-text protocols." },
      { q: "%40 in 'Lab%40123' stands for…", o: ["#", "@", "%", "space"], a: 1, why: "URL encoding of @." },
      { q: "With HTTPS, what can a sniffer still see?", o: ["Your password", "The page text", "IP addresses and ports, but not the content", "Nothing at all"], a: 2, why: "Content is encrypted; addressing isn't." }
    ],
    links: [["Wireshark — Following streams", "https://www.wireshark.org/docs/wsug_html_chunked/ChAdvFollowStreamSection.html"], ["Cloudflare Learning — What is HTTPS?", "https://www.cloudflare.com/learning/ssl/what-is-https/"], ["SSH Academy — What is SSH?", "https://www.ssh.com/academy/ssh"]]
  });

  // 4.3 Spotting scans in a capture
  LK.add("cyber", 3, 2, {
    hero: { icon: "🕵️", color: C.p, line: "Switch sides: be the defender. Spot a port scan hiding in 2,000 packets and find out who did it and what they found.",
      learn: ["What a SYN scan looks like", "Flag filters", "Statistics → Conversations", "Counting probes", "Finding the open ports", "Writing an alert note"] },
    tools: ["Wireshark", "Nmap", "Suricata"],
    explain: [
      "In Lesson 3.2 you ran scans. Now look at them from the defender's side. A <b>SYN scan</b> leaves a clear pattern: <b>one source</b> sends SYN packets to <b>many different ports</b> on a target in a very short time, and almost none of the handshakes are completed.",
      "Each probe gets one of three answers: <b>SYN-ACK</b> (port open — the scanner then sends RST to cancel), <b>RST-ACK</b> (port closed) or nothing (filtered). So counting SYN-ACK replies tells you exactly which ports the attacker found open.",
      "The practice file <b>scan_sample.pcap</b> has 2,062 packets in about 1.2 seconds. Using flag filters we verified: <b>1,024</b> SYN probes from 192.168.56.10, <b>12</b> SYN-ACK replies (open ports 21, 22, 23, 25, 53, 80, 111, 139, 445, 512, 513, 514) and <b>1,012</b> RST-ACK replies (closed).",
      "<b>Statistics → Conversations</b> shows who talked to whom and how many packets. A single pair with a thousand packets in one second is a strong clue. <b>Statistics → Endpoints</b> and the I/O graph help too.",
      "SOC tools like <b>Suricata</b> (Unit 8) detect this pattern automatically. Today you do it by hand, so you'll understand what those alerts really mean."
    ],
    concepts: cards([
      ["🚩", "TCP flags", "Bits that mark packet purpose: SYN, ACK, RST, FIN.", "p"],
      ["🔍", "SYN-only filter", "tcp.flags.syn==1 && tcp.flags.ack==0", "b"],
      ["✅", "SYN-ACK", "Reply from an open port.", "g"],
      ["🙅", "RST-ACK", "Reply from a closed port.", "n"],
      ["💬", "Conversations", "Traffic totals per pair of hosts.", "o"],
      ["📈", "I/O graph", "Packets per second over time.", "t"],
      ["🎯", "Indicator", "A clue that an attack happened.", "r", "1,000 SYNs in 1 s"],
      ["📝", "Alert note", "Short write-up of what was seen.", "y"]
    ]),
    visuals: [
      { title: "🕵️ The scan pattern", html: `
        <svg class="lk-scan" viewBox="0 0 480 190" role="img" aria-label="Kali sends SYN arrows to many ports; most return RST, a few return SYN-ACK">
          <rect x="10" y="70" width="100" height="50" rx="10" fill="#dbeafe" stroke="${C.b}" stroke-width="2"/><text x="60" y="92" text-anchor="middle" font-weight="700" font-size="12">Kali</text><text x="60" y="108" text-anchor="middle" font-size="10.5">192.168.56.10</text>
          <rect x="370" y="10" width="100" height="170" rx="10" fill="#fef2f2" stroke="${C.r}" stroke-width="2"/><text x="420" y="30" text-anchor="middle" font-weight="700" font-size="12">Target .101</text>
          ${[[21, 1], [22, 1], [23, 1], [24, 0], [79, 0], [80, 1], [81, 0], [443, 0], [445, 1], [1000, 0]].map(([p, o], i) => `<line class="ln" x1="110" y1="95" x2="368" y2="${42 + i * 13.5}" style="stroke:${o ? C.g : "#cbd5e1"}"/><text x="376" y="${46 + i * 13.5}" font-size="10" fill="${o ? C.g : "#64748b"}" font-weight="${o ? 700 : 400}">${p} ${o ? "SYN-ACK ✓" : "RST"}</text>`).join("")}
        </svg>`, caption: "Grey = closed (RST-ACK). Green = open (SYN-ACK). One source, many ports, very fast." },
      { title: "📊 Verified facts from scan_sample.pcap", html: stats([["2,062", "packets in 1.24 seconds", "n"], ["1,024", "SYN probes (ports 1–1024)", "p"], ["12", "SYN-ACK → open ports", "g"], ["1,012", "RST-ACK → closed ports", "b"]]) },
      { title: "🛣️ Investigation steps", html: flow([["📂", "Open the pcap", "n"], ["💬", "Statistics → Conversations", "o"], ["🚩", "Filter SYN-only", "p"], ["✅", "Filter SYN-ACK → open ports", "g"], ["📝", "Write the alert note", "r"]]) },
      { after: "steps", title: "🎮 Scan or normal traffic?", html: game("classify", { title: "Is this pattern a scan?", options: ["Likely scan", "Normal"],
        items: [["One IP sends SYNs to 500 different ports in 2 seconds", "Likely scan"], ["A browser opens 6 connections to port 443 of one server", "Normal"], ["Pings to all 254 addresses of a subnet in 3 seconds", "Likely scan", "A ping sweep (host discovery)."], ["A PC repeatedly asks the DNS server for different names", "Normal"], ["SYNs to port 22 on every host in the subnet", "Likely scan", "Looking for SSH servers."]] }) }
    ],
    facts: ["Nmap's default scan of 1,000 ports finishes in about a second on a LAN — fast enough that a human watching a screen would never notice. That's why automated detection matters.",
      "Ports 512, 513 and 514 (rexec, rlogin, rsh) are 1980s remote-access services with very weak security — finding them open is a serious finding.",
      "SOC analysts call this kind of evidence an 'indicator' — one indicator alone can be innocent, several together tell a story."],
    terms: [["SYN scan", "half-open port scan", "⚡"], ["TCP flags", "SYN, ACK, RST, FIN, PSH", "🚩"], ["Probe", "one test packet", "🔦"], ["Conversation", "traffic between two endpoints", "💬"],
      ["Endpoint", "one IP/port that sends or receives", "📍"], ["I/O graph", "traffic rate over time", "📈"], ["Indicator", "clue of malicious activity", "🎯"], ["IDS", "intrusion detection system", "🚨"], ["tshark", "Wireshark on the command line", "🦈"]],
    dataset: [["scan_sample.pcap", "2,062 packets: a SYN scan of ports 1–1024 against the lab target (generated for this course)", DATA + "scan_sample.pcap"]],
    steps: [
      { do: "Download and open <b>scan_sample.pcap</b> in Wireshark.", see: "2,062 packets in about 1.2 seconds." },
      { do: "Statistics → <b>Conversations</b> → IPv4 tab.", see: "One pair: 192.168.56.10 ↔ 192.168.56.101 with 2,062 packets." },
      { do: "Filter connection attempts only.", cmd: "tcp.flags.syn == 1 && tcp.flags.ack == 0", see: "Displayed: 1,024 (status bar at the bottom)." },
      { do: "Filter the open-port replies.", cmd: "tcp.flags.syn == 1 && tcp.flags.ack == 1", see: "Displayed: 12 — source ports 21, 22, 23, 25, 53, 80, 111, 139, 445, 512, 513, 514." },
      { do: "Filter the closed-port replies.", cmd: "tcp.flags.reset == 1 && tcp.flags.ack == 1", see: "Displayed: 1,012." },
      { do: "Live in the lab: capture on eth0 while a teammate runs <code>sudo nmap -sS 192.168.56.101</code>, and repeat steps 2–4.", see: "The same pattern in your own capture — with Metasploitable's real open ports." }
    ],
    example: { run: false, outputLabel: "Real output from tshark on the practice capture", title: "Count probes and list open ports from the command line", code: "tshark -r scan_sample.pcap -Y 'tcp.flags.syn==1 && tcp.flags.ack==0' | wc -l\ntshark -r scan_sample.pcap -Y 'tcp.flags.syn==1 && tcp.flags.ack==1' -T fields -e tcp.srcport | sort -n | tr '\\n' ' '; echo\ntshark -r scan_sample.pcap -Y 'tcp.flags.reset==1 && tcp.flags.ack==1' | wc -l",
      output: "1024\n21 22 23 25 53 80 111 139 445 512 513 514 \n1012",
      note: "12 open + 1,012 closed = 1,024 probes — every probe is accounted for. Your alert note: 'At 14:00:00 host 192.168.56.10 performed a TCP SYN scan of ports 1–1024 on 192.168.56.101 in 1.2 s and found 12 open ports.'" },
    mistakes: [["Counting packets by eye", "Use filters and the 'Displayed:' count in the status bar."],
      ["Using tcp.flags.syn == 1 alone", "That also matches SYN-ACK replies. Add && tcp.flags.ack == 0 for probes."],
      ["Blaming the target", "The source of the SYNs is the scanner; the target is the one sending SYN-ACK/RST."],
      ["Forgetting UDP scans look different", "UDP scans show many UDP packets and ICMP 'port unreachable' replies instead."]],
    practice: "Write a <b>SOC alert note</b> for scan_sample.pcap: time window, attacker IP, target IP, scan type, ports probed, ports found open, risk level, and recommended action (block the source, close unneeded ports 512–514 and 23). Keep it under 10 lines.",
    quiz: [
      { q: "What pattern shows a SYN scan?", o: ["Long HTTP downloads", "One source sending SYNs to many ports with few completed handshakes", "DNS queries", "ICMP replies only"], a: 1, why: "Many probes, quick, half-open." },
      { q: "Which filter shows open-port replies?", o: ["tcp.flags.syn==1 && tcp.flags.ack==1", "icmp", "tcp.flags.reset==1", "dns"], a: 0, why: "SYN-ACK = open." },
      { q: "In scan_sample.pcap, how many ports were open?", o: ["1,024", "1,012", "12", "0"], a: 2, why: "12 SYN-ACK replies." },
      { q: "Which Wireshark menu shows packet totals per host pair?", o: ["Edit → Preferences", "Statistics → Conversations", "View → Zoom", "Help → About"], a: 1, why: "Conversations view." },
      { q: "RST-ACK from the target means…", o: ["Open", "Closed", "Filtered", "Encrypted"], a: 1, why: "'Nobody listens here.'" }
    ],
    links: [["Wireshark — Statistics: Conversations", "https://www.wireshark.org/docs/wsug_html_chunked/ChStatConversations.html"], ["Nmap — TCP SYN scan explained", "https://nmap.org/book/synscan.html"], ["tshark manual", "https://www.wireshark.org/docs/man-pages/tshark.html"]]
  });
})();
