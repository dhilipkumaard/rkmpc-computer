/* Cyber · Unit 1 — Safe lab setup & ethics. All practical work is ONLY on the isolated host-only lab network. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 1.1 Why ethics comes first
  LK.add("cyber", 0, 0, {
    hero: { icon: "⚖️", color: C.n, line: "The same skills that protect a bank can rob it. Learn the rules, the law and the mindset of an ethical security professional.",
      learn: ["White hat vs black hat", "Permission & scope", "IT Act, 2000 (India)", "Responsible disclosure", "Lab code of conduct", "Reporting cyber crime"] },
    tools: ["India cyber resources", "Kali Linux"],
    explain: [
      "A security tool is like a kitchen knife — it can cook food or hurt someone. A <b>port scanner</b> can help a company find its weak doors, or help a criminal plan a break-in. What makes it ethical is <b>permission</b>.",
      "<b>Ethical hackers</b> (white hats, penetration testers) test systems <b>only with written permission</b> from the owner and only inside an agreed <b>scope</b> — which systems, which dates, which tests. Anyone who tests without permission is breaking the law, even if they 'meant well'.",
      "In India, the <b>Information Technology Act, 2000</b> covers this. Section 43 makes unauthorised access, downloading data or introducing viruses a civil wrong with compensation; Section 66 makes the same acts, done dishonestly or fraudulently, a crime punishable with up to 3 years in jail and/or a fine up to ₹5 lakh. Sections 66C (identity theft) and 66D (cheating by impersonation) are also common.",
      "If you find a weakness in a real website or the college network by accident, do <b>not</b> test further. Report it privately to the owner or staff — this is called <b>responsible disclosure</b>. In India, CERT-In (the national cyber security agency) also accepts vulnerability reports.",
      "In this Fab Lab, every attack exercise happens only inside our <b>isolated lab network</b> on our own virtual machines. That is our scope. Outside it — nothing."
    ],
    concepts: cards([
      ["🎩", "White hat", "Tests with permission to make systems safer.", "g"],
      ["🕶️", "Black hat", "Attacks without permission for gain or harm.", "r"],
      ["📝", "Permission", "Written approval from the system owner.", "b"],
      ["🎯", "Scope", "Exactly what may be tested, how and when.", "p", "only 192.168.56.0/24"],
      ["⚖️", "IT Act, 2000", "India's main cyber law.", "n", "Sections 43, 66, 66C, 66D"],
      ["📣", "Responsible disclosure", "Privately reporting a flaw so it can be fixed.", "t"],
      ["🛡️", "CERT-In", "India's national agency for cyber incidents.", "o"],
      ["☎️", "1930", "National cyber-crime helpline (financial fraud).", "k"]
    ]),
    visuals: [
      { title: "🎩 White hat vs 🕶️ black hat", html: vs(
        { title: "Ethical hacker", icon: "🎩", color: C.g, points: ["Written permission + scope", "Tests only agreed systems", "Reports every finding to the owner", "Helps fix problems", "Career: SOC analyst, pentester"] },
        { title: "Criminal hacker", icon: "🕶️", color: C.r, points: ["No permission", "Any system they can reach", "Steals, sells or destroys data", "Causes harm and loss", "Ends in arrest under the IT Act"] }) },
      { title: "📜 Before ANY test — the permission checklist", html: flow([["✍️", "Written permission from the owner", "b"], ["🎯", "Clear scope: IPs, dates, tests", "p"], ["🚫", "Out-of-scope list", "r"], ["📞", "Emergency contact", "o"], ["✅", "Only then: begin", "g"]]) },
      { title: "⚖️ IT Act, 2000 — sections every student should know", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th>Section</th><th>What it covers</th><th>Example</th></tr></thead><tbody>
        <tr><td><b>43</b></td><td>Unauthorised access, copying data, spreading viruses, damage — compensation to the victim</td><td>Logging into a friend's Instagram without permission</td></tr>
        <tr><td><b>66</b></td><td>Same acts done dishonestly or fraudulently — up to 3 years jail and/or fine up to ₹5 lakh</td><td>Scanning and breaking into a company server</td></tr>
        <tr><td><b>66C</b></td><td>Identity theft — using someone's password, signature or ID</td><td>Using a classmate's college portal password</td></tr>
        <tr><td><b>66D</b></td><td>Cheating by impersonation using a computer</td><td>Fake 'bank officer' calls asking for OTP</td></tr>
        <tr><td><b>66E</b></td><td>Violation of privacy — capturing/sharing private images</td><td>Sharing someone's private photos</td></tr></tbody></table></div>`, caption: "Simplified for students. For exact legal wording, read the Act on indiacode.nic.in." },
      { after: "steps", title: "🎮 Allowed in our lab — or never?", html: game("classify", { title: "Allowed in the Fab Lab, or never?", options: ["Allowed", "Never"],
        items: [["Scanning Metasploitable on the host-only network", "Allowed", "It is our own VM inside the agreed scope."], ["Scanning the college Wi-Fi to 'see what's there'", "Never", "Not in scope, no permission — an offence."],
          ["Testing DVWA on your lab VM", "Allowed", "Built for practice, isolated network."], ["Trying passwords on a friend's email account", "Never", "Unauthorised access — IT Act 43/66."], ["Reporting a bug you noticed on a real website to its owner, without testing more", "Allowed", "Responsible disclosure."], ["Running a scanner on a shopping website 'to learn'", "Never", "Not your system, no permission."]] }) }
    ],
    facts: ["CERT-In (Indian Computer Emergency Response Team) was set up in 2004 under MeitY. Since 2022, organisations must report many types of cyber incidents to CERT-In within 6 hours.",
      "Victims of online financial fraud in India should call <b>1930</b> immediately and report at cybercrime.gov.in — quick reporting improves the chance of stopping the money.",
      "Big companies run <b>bug bounty</b> programmes that pay ethical hackers for responsibly reported flaws — the legal way to earn from hacking skills."],
    terms: [["Ethical hacking", "security testing with permission", "🎩"], ["Penetration test", "an authorised simulated attack", "🧪"], ["Scope", "what may be tested", "🎯"], ["Rules of engagement", "how testing will be done", "📜"],
      ["Authorisation", "written permission", "✍️"], ["Responsible disclosure", "private report to the owner", "📣"], ["Bug bounty", "rewards for reported flaws", "💰"], ["IT Act, 2000", "India's cyber law", "⚖️"],
      ["CERT-In", "national cyber security agency", "🛡️"], ["Cyber crime", "crime using computers/networks", "🚨"]],
    steps: [
      { do: "Read the Fab Lab code of conduct (Lab rules in the About tab) with your team.", see: "Four rules — test only lab VMs, never the college network, never bridge vulnerable VMs, report real findings." },
      { do: "Sign the lab code of conduct (staff will give the printed sheet).", see: "Your signed sheet filed by the staff in-charge." },
      { do: "Make a T-chart in your log book: 3 things you MAY do, 3 things you must NEVER do.", see: "Six clear points." },
      { do: "Each team finds one recent Indian cyber-crime news story (OTP fraud, data leak, ransomware). Identify which IT Act section applies.", see: "A 5-line summary with the section number." },
      { do: "Write a sample <b>scope</b> for our lab (see Worked example) in your log book.", see: "Your first scope document." }
    ],
    example: { run: false, outputLabel: "Sample scope for the Fab Lab", title: "A simple testing scope (rules of engagement)", code: "Fab Lab — Cybersecurity practice scope",
      output: "Owner / approver:   Staff in-charge, Cybersecurity & Network Ops lab\nIn scope:           VMs on host-only network 192.168.56.0/24 only\n                    (Kali 192.168.56.10, Metasploitable 2, DVWA, Juice Shop)\nOut of scope:       College LAN and Wi-Fi, internet sites, classmates' devices,\n                    the host PC itself\nAllowed tests:      Scanning, vulnerability scanning, web testing, exploitation\n                    of lab VMs, password cracking of lab hashes\nNot allowed:        Denial-of-service, any traffic leaving the host-only network\nTime:               Fab Lab sessions only (Mon & Wed forenoon)\nIf something odd:   Stop, write it in the log book, tell the staff in-charge",
      note: "Real penetration tests start with a document just like this, signed by the client. Without it, even professionals are breaking the law." },
    mistakes: [["'I was only learning, so it's fine'", "Intent does not matter to the law — permission does. Learn only on lab systems."],
      ["Testing the college network to 'help'", "Report concerns to staff; never test real systems without written permission."],
      ["Sharing a found password or flaw publicly", "Report privately to the owner; public posting can cause harm and legal trouble."],
      ["Using real personal data in lab exercises", "Use sample data only."]],
    practice: "Write a one-page <b>personal ethics pledge</b> for your cybersecurity career: what you will always do, what you will never do, and how you will report problems. Then role-play: one student 'finds' a flaw on the college website — the team acts out the right way to report it.",
    quiz: [
      { q: "What must you have before testing any system?", o: ["A fast laptop", "Written permission from its owner, with a clear scope", "Kali Linux", "A VPN"], a: 1, why: "Permission + scope = legal testing." },
      { q: "Which IT Act section covers dishonest unauthorised access as a crime?", o: ["Section 66", "Section 80", "Section 12", "Section 302"], a: 0, why: "66 = computer-related offences." },
      { q: "You notice a flaw on a real website by accident. You should…", o: ["Test it more to be sure", "Post it on social media", "Stop and report it privately to the owner", "Ignore it forever"], a: 2, why: "Responsible disclosure." },
      { q: "Using a classmate's portal password is…", o: ["Allowed if they don't know", "Identity theft (Section 66C)", "Ethical hacking", "A bug bounty"], a: 1, why: "Using someone's password = identity theft." },
      { q: "In our lab, scope means…", o: ["Any network you can reach", "Only VMs on the isolated host-only network", "The college Wi-Fi", "Your phone"], a: 1, why: "192.168.56.0/24 only." }
    ],
    links: [["India Code — Information Technology Act, 2000", "https://www.indiacode.nic.in/handle/123456789/1999"], ["CERT-In", "https://www.cert-in.org.in"], ["National Cyber Crime Reporting Portal", "https://cybercrime.gov.in"]]
  });

  // 1.2 Build the isolated lab network
  LK.add("cyber", 0, 1, {
    hero: { icon: "🧪", color: C.t, line: "Build a safe cyber range inside your PC: attacker and target VMs that can talk to each other but never to the real world.",
      learn: ["Virtual machines", "NAT vs bridged vs host-only", "192.168.56.0/24", "Importing Kali & Metasploitable", "Checking with ping and ip", "Drawing the lab network"] },
    tools: ["VirtualBox (lab network)", "Kali Linux", "Metasploitable 2"],
    explain: [
      "A <b>virtual machine (VM)</b> is a complete computer running inside your computer. <b>VirtualBox</b> lets us run several VMs at once: <b>Kali Linux</b> (the tester's toolbox) and deliberately weak targets like <b>Metasploitable 2</b>.",
      "Each VM has a virtual network card. How it connects decides how safe the lab is. <b>NAT</b>: the VM can reach the internet but others can't reach it. <b>Bridged</b>: the VM sits directly on the college network like a real PC — <b>never use this for vulnerable VMs</b>. <b>Host-only</b>: VMs can talk only to each other and to the host PC.",
      "Our lab uses a <b>host-only network 192.168.56.0/24</b>. It's like a closed classroom: the students inside can talk, but nothing goes out to the corridor. Vulnerable machines stay locked inside.",
      "VirtualBox's host-only network gives addresses automatically (DHCP). The host PC is 192.168.56.1, and VMs usually get addresses from 192.168.56.101 upwards. We can also set Kali to a fixed address like 192.168.56.10.",
      "Kali needs the internet only to <b>update</b> — switch it to NAT, update, then switch back to host-only. Metasploitable must <b>never</b> leave host-only."
    ],
    concepts: cards([
      ["🖥️", "Virtual machine", "A computer running inside your computer.", "t"],
      ["📦", "Hypervisor", "Software that runs VMs.", "b", "VirtualBox"],
      ["🐉", "Kali Linux", "Linux with hundreds of security tools.", "n"],
      ["🎯", "Metasploitable 2", "An intentionally vulnerable Linux VM for practice.", "r"],
      ["🌐", "NAT", "VM can reach out; nobody can reach in.", "o"],
      ["🔌", "Bridged", "VM joins the real LAN — dangerous for targets.", "k"],
      ["🔒", "Host-only", "VMs talk only to each other and the host.", "g"],
      ["/24", "Subnet", "192.168.56.0/24 = 256 addresses (.0–.255).", "p"]
    ]),
    visuals: [
      { title: "🗺️ Our lab network", html: `
        <svg class="lk-netmap" viewBox="0 0 520 250" role="img" aria-label="Host-only network 192.168.56.0/24 with host PC, Kali and Metasploitable; a red barrier blocks the college LAN and internet">
          <rect x="10" y="40" width="340" height="200" rx="16" fill="#ecfeff" stroke="${C.t}" stroke-width="2.5" stroke-dasharray="8 6"/>
          <text x="180" y="62" text-anchor="middle" font-weight="700" fill="${C.t}">Host-only network 192.168.56.0/24</text>
          <rect x="140" y="80" width="80" height="44" rx="8" fill="#fff" stroke="${C.n}" stroke-width="2"/><text x="180" y="99" text-anchor="middle" font-size="12" font-weight="700">💻 Host PC</text><text x="180" y="115" text-anchor="middle" font-size="11">192.168.56.1</text>
          <rect x="30" y="170" width="120" height="50" rx="8" fill="#fff" stroke="${C.b}" stroke-width="2"/><text x="90" y="191" text-anchor="middle" font-size="12" font-weight="700">🐉 Kali</text><text x="90" y="208" text-anchor="middle" font-size="11">192.168.56.10</text>
          <rect x="200" y="170" width="140" height="50" rx="8" fill="#fff" stroke="${C.r}" stroke-width="2"/><text x="270" y="191" text-anchor="middle" font-size="12" font-weight="700">🎯 Metasploitable</text><text x="270" y="208" text-anchor="middle" font-size="11">192.168.56.101</text>
          <path class="ln" d="M150 195 H200"/><path class="ln" d="M90 170 V150 H180 V124"/><path class="ln" d="M270 170 V150 H180"/>
          <rect x="380" y="40" width="130" height="80" rx="10" fill="#fef2f2" stroke="${C.r}" stroke-width="2"/><text x="445" y="70" text-anchor="middle" font-size="12" font-weight="700">🏫 College LAN</text><text x="445" y="90" text-anchor="middle" font-size="12" font-weight="700">🌍 Internet</text>
          <line x1="362" y1="40" x2="362" y2="240" stroke="${C.r}" stroke-width="5"/><text x="445" y="150" text-anchor="middle" font-size="22">⛔</text><text x="445" y="175" text-anchor="middle" font-size="11" fill="${C.r}" font-weight="700">no path out</text>
        </svg>` },
      { title: "🔌 The three network modes", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th>Mode</th><th>VM → internet</th><th>College PCs → VM</th><th>VM ↔ VM</th><th>Use for</th></tr></thead><tbody>
        <tr><td><b>NAT</b></td><td>✅</td><td>❌</td><td>❌ (separate)</td><td>Updating Kali</td></tr>
        <tr style="background:#fef2f2"><td><b>Bridged</b></td><td>✅</td><td>✅ ⚠️</td><td>✅</td><td><b>Never</b> for vulnerable VMs</td></tr>
        <tr style="background:#ecfdf5"><td><b>Host-only</b></td><td>❌</td><td>❌</td><td>✅</td><td>All lab exercises ✔</td></tr></tbody></table></div>` },
      { title: "🛣️ Building the lab", html: flow([["🗂️", "Create host-only network", "t"], ["🐉", "Import Kali", "b"], ["🎯", "Import Metasploitable", "r"], ["🔒", "Set both to Host-only", "g"], ["📡", "Ping test", "o"], ["📸", "Snapshot 'clean'", "p"]]) },
      { after: "steps", title: "🎮 Which network mode?", html: game("classify", { title: "Pick the right network mode", options: ["NAT", "Host-only", "Never bridged!"],
        items: [["Kali needs to download updates", "NAT", "Then switch back to host-only."], ["Scanning Metasploitable from Kali", "Host-only"], ["Connecting Metasploitable so a friend in another lab can attack it", "Never bridged!", "A vulnerable VM on the real network can be attacked by anyone."], ["DVWA web practice", "Host-only"], ["Downloading a new tool on Kali", "NAT"]] }) }
    ],
    facts: ["Metasploitable 2 was released by Rapid7 in 2012 and is deliberately full of security holes — that is why it must never touch a real network.",
      "VirtualBox's host-only network by default uses 192.168.56.0/24 with the host at 192.168.56.1.",
      "Professional 'cyber ranges' used for training soldiers and SOC teams are just bigger versions of this — many VMs on isolated virtual networks."],
    terms: [["VM", "virtual machine", "🖥️"], ["Hypervisor", "runs VMs", "📦"], ["Guest / host", "the VM / your real PC", "🏠"], ["Host-only", "isolated VM network", "🔒"],
      ["NAT", "outbound-only access", "🌐"], ["Bridged", "VM on the real LAN", "🔌"], ["DHCP", "gives IP addresses automatically", "🔢"], ["Subnet /24", "a block of 256 addresses", "/24"], ["OVA / appliance", "a packaged VM to import", "📥"], ["ping", "checks if a host replies", "📡"]],
    steps: [
      { do: "VirtualBox → <b>File → Tools → Network Manager → Host-only Networks → Create</b>. Set IPv4 192.168.56.1, mask 255.255.255.0, DHCP server enabled.", see: "vboxnet0 (Linux) or 'VirtualBox Host-Only Ethernet Adapter' (Windows) in the list." },
      { do: "Download the Kali VirtualBox image from kali.org/get-kali → <b>File → Import Appliance</b> (or add the .vbox). Give it 2 CPUs and 4 GB RAM.", see: "Kali listed in VirtualBox." },
      { do: "Download Metasploitable 2 (Rapid7 / SourceForge), unzip, create a new Linux VM using the existing .vmdk disk, 512 MB–1 GB RAM.", see: "Metasploitable listed. Before starting: Settings → Network → Adapter 1 → <b>Host-only Adapter</b>." },
      { do: "Set Kali's Adapter 1 to Host-only too. Start both VMs. Log in to Metasploitable (msfadmin / msfadmin) and find its IP.", cmd: "ip a        # on Metasploitable you may need: ifconfig", see: "inet 192.168.56.101 (your number may differ)." },
      { do: "On Kali (login kali / kali — change it with passwd), check your IP and ping the target.", cmd: "ip -brief addr\nping -c 3 192.168.56.101", see: "3 packets transmitted, 3 received, 0% packet loss." },
      { do: "Prove isolation: from Metasploitable, try to reach the internet.", cmd: "ping -c 2 8.8.8.8", see: "Network is unreachable / 100% packet loss — good, it is isolated!" }
    ],
    example: { run: false, outputLabel: "Example output on Kali (addresses may differ)", title: "Checking the lab from Kali", code: "ip -brief addr\nping -c 3 192.168.56.101",
      output: "lo               UNKNOWN        127.0.0.1/8 ::1/128\neth0             UP             192.168.56.10/24 fe80::a00:27ff:feaa:aa10/64\nPING 192.168.56.101 (192.168.56.101) 56(84) bytes of data.\n64 bytes from 192.168.56.101: icmp_seq=1 ttl=64 time=0.61 ms\n64 bytes from 192.168.56.101: icmp_seq=2 ttl=64 time=0.48 ms\n64 bytes from 192.168.56.101: icmp_seq=3 ttl=64 time=0.52 ms\n\n--- 192.168.56.101 ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss, time 2003ms",
      note: "Write both IP addresses in your log book and draw the network diagram — every later lesson uses them." },
    mistakes: [["Kali shows no 192.168.56.x address", "Adapter 1 is not Host-only, or the host-only network has DHCP off. Fix in Settings → Network, then reboot the VM."],
      ["VT-x/AMD-V not available", "Enable virtualisation in the PC's BIOS/UEFI settings."],
      ["Ping fails between VMs", "Both VMs must use the SAME host-only network (e.g. vboxnet0)."],
      ["Metasploitable can reach the internet", "Danger — it is on NAT or Bridged. Power it off and set Host-only."],
      ["Mouse stuck inside the VM", "Press the Host key (Right Ctrl) to release it."]],
    practice: "Add a third VM — an Ubuntu Server (you'll use it as the 'defender' in Unit 2). Put it on the same host-only network, give it a fixed IP 192.168.56.20, and draw the final lab diagram with all three machines and their IPs.",
    quiz: [
      { q: "Why host-only instead of bridged?", o: ["Host-only is faster", "Host-only keeps vulnerable VMs away from the real network", "Bridged has no IP", "Host-only gives internet"], a: 1, why: "Isolation protects real networks." },
      { q: "Which mode should Kali use while updating?", o: ["Bridged", "NAT", "Host-only", "None"], a: 1, why: "NAT for internet, then back to host-only." },
      { q: "The default host-only host address in VirtualBox is…", o: ["192.168.1.1", "10.0.0.1", "192.168.56.1", "127.0.0.1"], a: 2, why: "192.168.56.0/24 network." },
      { q: "Metasploitable 2 should…", o: ["Be bridged so classmates can reach it", "Never leave the host-only network", "Be on the internet", "Run on your phone"], a: 1, why: "It is full of holes." },
      { q: "0% packet loss in ping means…", o: ["Nothing replied", "All replies came back — connected", "The VM is off", "DNS failed"], a: 1, why: "3 sent, 3 received." }
    ],
    links: [["VirtualBox — Networking modes (manual)", "https://www.virtualbox.org/manual/topics/networkingdetails.html"], ["Kali — VirtualBox images", "https://www.kali.org/get-kali/#kali-virtual-machines"], ["Rapid7 — Metasploitable 2", "https://docs.rapid7.com/metasploit/metasploitable-2/"]]
  });

  // 1.3 Snapshots and lab hygiene
  LK.add("cyber", 0, 2, {
    hero: { icon: "📸", color: C.y, line: "Break things fearlessly — and undo them in 10 seconds. Snapshots and a good log book are a professional's safety net.",
      learn: ["What a snapshot saves", "Take / restore / delete", "Clean baseline", "Lab log book", "Evidence: screenshots & hashes"] },
    tools: ["VirtualBox (lab network)", "Kali Linux"],
    explain: [
      "A <b>snapshot</b> is a photo of a VM's complete state — disk, settings and (if running) memory — at one moment. Later you can <b>restore</b> it and the VM goes back exactly to that moment, as if nothing happened.",
      "This makes the lab fearless: before every exercise take a snapshot; if an exploit crashes the target or you misconfigure a firewall, restore and continue. Name snapshots clearly: <i>clean</i>, <i>before-unit3</i>, <i>wazuh-installed</i>.",
      "A snapshot is <b>not a backup</b>. It lives on the same disk as the VM; if the disk fails, both are lost. Too many snapshots also slow the VM down and use disk space.",
      "Professionals keep a <b>log book</b>: date, time, target, command, result, and screenshots. It proves what you did (important for reports and for staying within scope) and helps you repeat a successful step.",
      "Good <b>lab hygiene</b>: shut down VMs after class, never store personal files on lab VMs, change default passwords on your own Kali, and keep evidence files organised by date."
    ],
    concepts: cards([
      ["📸", "Snapshot", "Saved state of a VM at a moment.", "y"],
      ["⏪", "Restore", "Go back to a snapshot.", "b"],
      ["🧼", "Clean baseline", "A fresh, unmodified starting state.", "g", "'clean' snapshot"],
      ["🌳", "Snapshot tree", "Snapshots can branch like a tree.", "t"],
      ["💾", "Backup", "Copy stored somewhere else — survives disk failure.", "p"],
      ["📓", "Log book", "Record of every action and result.", "o"],
      ["🖼️", "Evidence", "Screenshots, saved output files.", "k"],
      ["#️⃣", "Hash", "A fingerprint proving a file wasn't changed.", "n", "sha256sum"]
    ]),
    visuals: [
      { title: "🔁 The safe exercise loop", html: cycle([["📸", "Snapshot before", "y"], ["🧪", "Do the exercise", "o"], ["📓", "Log commands & results", "b"], ["⏪", "Restore to clean", "g"]], "Repeat for every lab task") },
      { title: "📸 Snapshot vs backup", html: vs(
        { title: "Snapshot", icon: "📸", color: C.y, points: ["Instant undo point", "Same disk as the VM", "Great for experiments", "Not safe if the disk fails"] },
        { title: "Backup / export", icon: "💾", color: C.p, points: ["Full copy elsewhere (USB, server)", "Survives disk failure", "Slower to make", "File → Export Appliance (.ova)"] }) },
      { title: "📓 A good log-book entry", html: `
        <div class="lk-pp"><p class="lk-json-h" style="--nc:${C.o}">Log book — 2026-12-22 · Session 7</p><pre>10:05  Snapshot 'before-unit3' taken on Metasploitable
10:12  nmap -sn 192.168.56.0/24          → 3 hosts up (.1, .10, .101)
10:20  sudo nmap -sV 192.168.56.101 -oN unit3-sv.txt
       → 23 open ports; vsftpd 2.3.4 on 21 (old version!)
10:41  Screenshot: evidence/2026-12-22/nmap-sv.png
11:30  Restored 'before-unit3'. Shut down VMs.</pre></div>` },
      { after: "steps", title: "🔢 Put the snapshot routine in order", html: game("order", { title: "Order the snapshot routine", steps: ["Shut down or pause the VM", "Take snapshot 'before-exercise'", "Do the exercise and log every command", "Save screenshots and output files", "Restore the snapshot", "Write the result in the log book"] }) }
    ],
    facts: ["Malware analysts always work in VMs with snapshots — they run the malware, watch what it does, then restore to a clean state.",
      "A SHA-256 hash is 64 hexadecimal characters. Change even one letter in a file and the hash changes completely.",
      "Courts and auditors trust evidence more when there is a clear record of who collected it, when and how — called the 'chain of custody'."],
    terms: [["Snapshot", "saved VM state", "📸"], ["Restore", "return to a snapshot", "⏪"], ["Baseline", "known-good starting state", "🧼"], ["Backup", "copy kept elsewhere", "💾"],
      ["Export appliance (.ova)", "a complete portable copy of a VM", "📦"], ["Log book", "record of actions", "📓"], ["Evidence", "proof of what happened", "🖼️"], ["Hash (SHA-256)", "file fingerprint", "#️⃣"], ["Chain of custody", "record of who handled evidence", "🔗"]],
    steps: [
      { do: "Power off Metasploitable. In VirtualBox select it → <b>Snapshots</b> (☰ menu → Snapshots) → <b>Take</b> → name it <code>clean</code>.", see: "A snapshot named 'clean' in the tree, with 'Current State' below it." },
      { do: "Take a <code>clean</code> snapshot of Kali too.", see: "Both VMs have a clean baseline." },
      { do: "Break something on purpose in Kali: delete a harmless folder you created.", cmd: "mkdir ~/break-me && touch ~/break-me/test.txt\nrm -r ~/break-me\nls ~", see: "break-me is gone." },
      { do: "Power off Kali, select the 'clean' snapshot → <b>Restore</b>, then start Kali again.", see: "Kali is back exactly as it was at the snapshot." },
      { do: "Start a log book (paper or a Markdown file). Make your first entry with time, VM, action, result.", see: "Your first log entry." },
      { do: "Save an evidence file and fingerprint it.", cmd: "echo \"lab test\" > evidence.txt\nsha256sum evidence.txt", see: "a32d15b5c19dee7d23e00a50b1138ca12993f6739ffc33cdb500a87f185473b5  evidence.txt — the same hash as the first line of the Worked example, because the content is identical." }
    ],
    example: { title: "Fingerprint evidence files with SHA-256", code: "import hashlib\n\ndef sha256(text):\n    return hashlib.sha256(text.encode()).hexdigest()\n\nprint(sha256(\"lab test\\n\"))\nprint(sha256(\"lab test!\\n\"))   # one character changed",
      output: "a32d15b5c19dee7d23e00a50b1138ca12993f6739ffc33cdb500a87f185473b5\n9fe0ed611b2cd8c2d321083ee9d165a5a6a38e6cdbc3ccd42a4a032839bad9f3",
      note: "The two hashes are completely different even though only one character changed. That is why hashes prove a file was not modified." },
    mistakes: [["Snapshot button greyed out", "Select the VM first, then open Snapshots from the ☰ (tools) menu."],
      ["Restored but changes still there", "You restored a snapshot taken after the change, or didn't power off first. Check the snapshot tree."],
      ["Disk full after many snapshots", "Delete old snapshots you no longer need (right-click → Delete)."],
      ["Thinking snapshots are backups", "Export important VMs (File → Export Appliance) to another drive."]],
    practice: "Create a snapshot tree for Metasploitable: <i>clean</i> → <i>unit2-firewall</i> and <i>clean</i> → <i>unit3-scans</i> (two branches). Restore between them and note in your log book what was different. Also export Kali as an .ova backup to a USB drive (if allowed).",
    quiz: [
      { q: "When should you take a snapshot?", o: ["Once a year", "Before every exercise or risky change", "Only after a crash", "Never"], a: 1, why: "So you can undo instantly." },
      { q: "Is a snapshot a backup?", o: ["Yes, exactly the same", "No — it lives on the same disk; export for a real backup", "Only on Windows", "Only for Kali"], a: 1, why: "Disk failure loses both." },
      { q: "Why keep a log book?", o: ["Teachers like paper", "To prove what you did, stay in scope and repeat steps", "It speeds up Nmap", "It is required by VirtualBox"], a: 1, why: "Professional evidence." },
      { q: "A SHA-256 hash changes when…", o: ["You rename the file only", "Even one character in the content changes", "You open the file", "Never"], a: 1, why: "Content fingerprint." },
      { q: "Which VirtualBox action makes a portable full copy of a VM?", o: ["Take snapshot", "Export Appliance (.ova)", "Pause", "Clone network"], a: 1, why: "A real backup file." }
    ],
    links: [["VirtualBox manual — Snapshots", "https://www.virtualbox.org/manual/topics/Introduction.html#snapshots"], ["Kali — docs", "https://www.kali.org/docs/"], ["NIST — Glossary: chain of custody", "https://csrc.nist.gov/glossary/term/chain_of_custody"]]
  });
})();
