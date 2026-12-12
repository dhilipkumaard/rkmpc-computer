/* Simple hand-made SVG diagrams. Use: DIAGRAMS.render("handshake") */
(function () {
  const C = { navy: "#1f2d4d", saff: "#c8581a", green: "#2f7a4d", grey: "#6b7280", line: "#4a4d57",
    soft: "#f6f3ee", navySoft: "#e9edf5", saffSoft: "#fbeee5", greenSoft: "#e6f2ea", red: "#b42318", redSoft: "#fdecea", amber: "#b7791f", amberSoft: "#fbf2dc" };

  const svg = (w, h, body, label) =>
    `<figure class="diagram-wrap"><svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.line}"/></marker></defs>
      ${body}</svg><figcaption>${label}</figcaption></figure>`;

  const box = (x, y, w, h, t, s, fill = C.navySoft, stroke = C.navy, tc = C.navy) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
    <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14" font-weight="700" fill="${tc}">${t}</text>
    ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 15}" text-anchor="middle" font-size="11.5" fill="${C.grey}">${s}</text>` : ""}`;

  const arrow = (x1, y1, x2, y2, label, dash, lx, ly) => `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.line}" stroke-width="1.6" marker-end="url(#ah)" ${dash ? 'stroke-dasharray="5 4"' : ""}/>
    ${label ? `<text x="${lx ?? (x1 + x2) / 2}" y="${ly ?? (y1 + y2) / 2 - 7}" text-anchor="middle" font-size="12" fill="${C.line}">${label}</text>` : ""}`;

  const txt = (x, y, t, size = 12, fill = C.grey, anchor = "middle", weight = 400) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;

  // Generic left-to-right chain of steps (wraps after `perRow`)
  const chain = (steps, label, perRow = 4, color = "navy") => {
    const W = 720, gap = 26, bw = (W - 20 - gap * (perRow - 1)) / perRow, bh = 74, rows = Math.ceil(steps.length / perRow);
    const fill = color === "saff" ? C.saffSoft : color === "green" ? C.greenSoft : C.navySoft;
    const stroke = color === "saff" ? C.saff : color === "green" ? C.green : C.navy;
    let body = "";
    steps.forEach((s, i) => {
      const r = Math.floor(i / perRow), c = i % perRow;
      const x = 10 + c * (bw + gap), y = 14 + r * (bh + 34);
      body += box(x, y, bw, bh, s[0], s[1], fill, stroke, C.navy);
      body += txt(x + 14, y + 18, String(i + 1), 11, stroke, "start", 700);
      if (i < steps.length - 1) {
        if (c < perRow - 1) body += arrow(x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2);
        else body += arrow(x + bw / 2, y + bh + 2, 10 + bw / 2, y + bh + 32, "", true);
      }
    });
    return svg(W, 14 + rows * (bh + 34), body, label);
  };

  const D = {
    handshake: () => svg(720, 250, `
      ${box(20, 20, 150, 210, "Client", "your laptop", C.navySoft)}
      ${box(550, 20, 150, 210, "Server", "website / app", C.saffSoft, C.saff, C.saff)}
      ${arrow(175, 75, 545, 75, "1. SYN — “Hello, can we talk?”")}
      ${arrow(545, 130, 175, 130, "2. SYN-ACK — “Yes, I can hear you. Can you hear me?”")}
      ${arrow(175, 185, 545, 185, "3. ACK — “Yes! Let us start.”")}
      ${txt(360, 225, "Connection ready → now data (web page, file) can flow safely", 12, C.green, "middle", 700)}`,
      "TCP three-way handshake — like starting a phone call"),

    ports: () => {
      const doors = [["22", "SSH", 1], ["80", "HTTP", 1], ["443", "HTTPS", 1], ["3389", "RDP", 0], ["445", "SMB", 0], ["3306", "MySQL", 0]];
      let b = `<rect x="200" y="30" width="500" height="200" rx="12" fill="${C.soft}" stroke="${C.navy}" stroke-width="1.5"/>
        ${txt(450, 55, "Server — IP address 192.168.1.10 (the building address)", 13, C.navy, "middle", 700)}`;
      doors.forEach((d, i) => {
        const x = 220 + i * 80, open = d[2];
        b += `<rect x="${x}" y="80" width="62" height="110" rx="6" fill="${open ? C.greenSoft : "#eceae6"}" stroke="${open ? C.green : C.grey}" stroke-width="1.5"/>
          ${txt(x + 31, 112, d[0], 15, open ? C.green : C.grey, "middle", 700)}
          ${txt(x + 31, 132, d[1], 11.5, C.line)}
          ${txt(x + 31, 172, open ? "OPEN" : "closed", 11, open ? C.green : C.grey, "middle", 700)}`;
      });
      b += box(15, 95, 140, 80, "Nmap", "checks every door", C.saffSoft, C.saff, C.saff);
      b += arrow(158, 135, 215, 135);
      b += txt(450, 222, "Port = door number on the building. Only open doors can be entered.", 12, C.line);
      return svg(720, 245, b, "IP address is the building, ports are its doors");
    },

    soc: () => svg(720, 240, `
      ${box(10, 20, 150, 70, "Devices", "PCs, servers, firewall")}
      ${arrow(162, 55, 208, 55, "logs")}
      ${box(210, 20, 150, 70, "SIEM", "collects + checks rules", C.saffSoft, C.saff, C.saff)}
      ${arrow(362, 55, 408, 55, "match!")}
      ${box(410, 20, 140, 70, "Alert", "“5 failed logins”", C.redSoft, C.red, C.red)}
      ${arrow(552, 55, 598, 55)}
      ${box(600, 20, 110, 70, "L1 Analyst", "check & decide")}
      ${arrow(655, 92, 655, 138, "", true)}
      ${box(520, 140, 190, 70, "Real attack?", "Yes → escalate to L2", C.greenSoft, C.green, C.green)}
      ${arrow(518, 175, 372, 175)}
      ${box(130, 140, 240, 70, "L2 / Response", "block IP, isolate PC, reset password")}
      ${txt(60, 175, "False alarm?", 12, C.grey)}${txt(60, 192, "close with note", 12, C.grey)}`,
      "How a SOC works — from log to action"),

    tiers: () => svg(720, 250, `
      <polygon points="360,15 450,85 270,85" fill="${C.saffSoft}" stroke="${C.saff}" stroke-width="1.5"/>
      ${txt(360, 70, "L3", 15, C.saff, "middle", 700)}
      <polygon points="270,92 450,92 530,160 190,160" fill="${C.navySoft}" stroke="${C.navy}" stroke-width="1.5"/>
      ${txt(360, 133, "L2", 15, C.navy, "middle", 700)}
      <polygon points="190,167 530,167 610,235 110,235" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.5"/>
      ${txt(360, 208, "L1  ← you start here", 15, C.green, "middle", 700)}
      ${txt(470, 55, "Expert: threat hunting, malware analysis", 12, C.line, "start")}
      ${txt(545, 128, "Investigator: deep analysis,", 12, C.line, "start")}${txt(545, 144, "containment", 12, C.line, "start")}
      ${txt(620, 200, "Triage: watch alerts,", 12, C.line, "start")}${txt(620, 216, "decide, escalate", 12, C.line, "start")}
      ${txt(20, 60, "Fewer people,", 12, C.grey, "start")}${txt(20, 76, "harder cases", 12, C.grey, "start")}
      ${txt(20, 205, "More people,", 12, C.grey, "start")}${txt(20, 221, "more alerts", 12, C.grey, "start")}`,
      "SOC analyst levels — like casualty nurse, duty doctor and specialist"),

    edr: () => svg(720, 230, `
      ${box(20, 20, 150, 56, "Laptop 1", "EDR agent")}${box(20, 87, 150, 56, "Laptop 2", "EDR agent")}${box(20, 154, 150, 56, "Server", "EDR agent")}
      ${arrow(172, 48, 300, 105)}${arrow(172, 115, 300, 115, "activity data")}${arrow(172, 182, 300, 125)}
      ${box(302, 70, 170, 90, "EDR Console", "watches behaviour", C.saffSoft, C.saff, C.saff)}
      ${arrow(474, 115, 538, 115, "analyst acts")}
      ${box(540, 20, 170, 50, "Isolate host", "", C.redSoft, C.red, C.red)}
      ${box(540, 90, 170, 50, "Kill process", "", C.redSoft, C.red, C.red)}
      ${box(540, 160, 170, 50, "Quarantine file", "", C.redSoft, C.red, C.red)}`,
      "EDR — a guard inside every computer, controlled from one console"),

    idsips: () => svg(720, 250, `
      ${box(10, 40, 120, 64, "Internet", "attacker + users", C.soft, C.grey, C.line)}
      ${arrow(132, 72, 178, 72)}
      ${box(180, 40, 120, 64, "IPS", "inline — can BLOCK", C.redSoft, C.red, C.red)}
      ${arrow(302, 72, 348, 72)}
      ${box(350, 40, 120, 64, "Firewall", "allow / deny ports")}
      ${arrow(472, 72, 518, 72)}
      ${box(520, 40, 90, 64, "Switch", "")}
      ${arrow(612, 72, 650, 72)}
      ${box(652, 40, 60, 64, "PCs", "")}
      ${arrow(565, 106, 565, 158, "copy of traffic", true, 625, 136)}
      ${box(490, 160, 150, 64, "IDS", "on the side — only ALERTS", C.amberSoft, C.amber, C.amber)}
      ${txt(240, 160, "IPS = security guard at the gate (stops)", 12.5, C.red, "middle", 700)}
      ${txt(240, 185, "IDS = CCTV camera (records + alerts)", 12.5, C.amber, "middle", 700)}`,
      "Where IDS and IPS sit in a network"),

    mitre: () => chain([
      ["Initial Access", "fake email (phishing)"], ["Execution", "macro runs PowerShell"], ["Persistence", "scheduled task"],
      ["Credential Access", "steals passwords"], ["Lateral Movement", "RDP to file server"], ["Defense Impairment", "clears logs, stops antivirus"],
      ["Exfiltration", "copies data out"], ["Impact", "ransomware encrypts"]
    ], "A real attack story mapped to MITRE ATT&CK tactics", 4, "saff"),

    wazuh: () => svg(720, 260, `
      ${box(10, 20, 140, 54, "Windows PC", "Wazuh agent")}${box(10, 100, 140, 54, "Linux server", "Wazuh agent")}${box(10, 180, 140, 54, "Firewall", "syslog (no agent)", C.soft, C.grey, C.line)}
      ${arrow(152, 47, 250, 110)}${arrow(152, 127, 250, 127, "1514")}${arrow(152, 207, 250, 145, "", true)}
      ${box(252, 85, 140, 84, "Wazuh Manager", "decoders + rules", C.saffSoft, C.saff, C.saff)}
      ${txt(322, 190, "agent enrolment: 1515", 11.5, C.grey)}${txt(322, 206, "API: 55000", 11.5, C.grey)}
      ${arrow(394, 127, 450, 127, "alerts")}
      ${box(452, 85, 120, 84, "Indexer", "stores & searches")}
      ${arrow(574, 127, 600, 127)}
      ${box(602, 85, 108, 84, "Dashboard", "web screen", C.greenSoft, C.green, C.green)}
      ${txt(560, 230, "Indexer listens on 9200 · Dashboard on 443 (HTTPS)", 11.5, C.grey)}`,
      "Wazuh architecture — agents, manager, indexer, dashboard"),

    cvss: () => {
      const seg = [["None", 0, 0.1, "#d1d5db"], ["Low", 0.1, 4, "#86c59b"], ["Medium", 4, 7, "#f2c14e"], ["High", 7, 9, "#f08c3a"], ["Critical", 9, 10, "#c0392b"]];
      const X = (v) => 30 + v * 66;
      let b = "";
      seg.forEach(s => { b += `<rect x="${X(s[1])}" y="60" width="${X(s[2]) - X(s[1])}" height="40" fill="${s[3]}"/>` + txt((X(s[1]) + X(s[2])) / 2, 125, s[0], 12.5, C.line, "middle", 700); });
      for (let v = 0; v <= 10; v++) b += txt(X(v), 52, String(v), 11, C.grey);
      b += `<polygon points="${X(9.8)},105 ${X(9.8) - 8},120 ${X(9.8) + 8},120" fill="${C.navy}" transform="translate(0,-60) rotate(180 ${X(9.8)} 112)"/>`;
      b += txt(X(9.8) - 10, 30, "9.8 = Log4j-type danger", 12, C.navy, "end", 700);
      b += txt(360, 160, "Like IMD weather alerts: green → yellow → orange → red. Higher = fix faster.", 12.5, C.line);
      return svg(720, 180, b, "CVSS severity scale 0 to 10");
    },

    ir: () => svg(720, 280, `
      ${box(250, 10, 220, 64, "1. Preparation", "plans, tools, backups, training")}
      ${box(500, 108, 210, 64, "2. Detection & Analysis", "is it real? how big?", C.saffSoft, C.saff, C.saff)}
      ${box(250, 206, 220, 64, "3. Contain · Eradicate · Recover", "stop it, remove it, restore", C.redSoft, C.red, C.red)}
      ${box(10, 108, 210, 64, "4. Lessons Learned", "what to improve?", C.greenSoft, C.green, C.green)}
      ${arrow(472, 42, 600, 104)}${arrow(600, 175, 472, 236)}${arrow(248, 236, 115, 175)}${arrow(115, 104, 248, 42)}
      ${txt(360, 140, "Like a fire in a building:", 12.5, C.navy, "middle", 700)}
      ${txt(360, 158, "fire drill → alarm → close doors & put out →", 12, C.line)}
      ${txt(360, 174, "repair → review what went wrong", 12, C.line)}`,
      "Incident response life cycle (NIST)"),

    osi: () => {
      const L = [["7", "Application", "HTTP, DNS, SMTP, FTP", "what the user uses"], ["6", "Presentation", "SSL/TLS, JPEG, ASCII", "format & encrypt"], ["5", "Session", "login session, NetBIOS", "start / keep / end talk"],
        ["4", "Transport", "TCP, UDP — ports", "which app, reliable?"], ["3", "Network", "IP, ICMP, router", "which computer (address)"], ["2", "Data Link", "MAC, switch, ARP", "next device on LAN"], ["1", "Physical", "cable, Wi-Fi, hub", "bits as signals"]];
      let b = "";
      L.forEach((l, i) => {
        const y = 10 + i * 40, hi = l[0] === "4" || l[0] === "3";
        b += `<rect x="10" y="${y}" width="700" height="34" rx="6" fill="${hi ? C.saffSoft : i % 2 ? C.soft : C.navySoft}" stroke="${hi ? C.saff : "#d8d2c6"}"/>`;
        b += txt(34, y + 22, l[0], 14, hi ? C.saff : C.navy, "middle", 700) + txt(60, y + 22, l[1], 14, C.navy, "start", 700) + txt(220, y + 22, l[2], 12.5, C.line, "start") + txt(470, y + 22, l[3], 12.5, C.grey, "start");
      });
      b += txt(360, 305, "Remember 1 → 7: “Please Do Not Throw Sausage Pizza Away”", 12.5, C.navy, "middle", 700);
      return svg(720, 318, b, "OSI model — 7 layers (layers 3 and 4 are asked the most)");
    },

    firewall: () => svg(720, 240, `
      ${box(10, 85, 130, 64, "Internet", "everyone", C.soft, C.grey, C.line)}
      ${arrow(142, 117, 238, 117)}
      ${box(240, 70, 140, 94, "Firewall", "checks every packet against rules", C.redSoft, C.red, C.red)}
      ${arrow(382, 100, 478, 52, "port 443 allowed")}
      ${box(480, 15, 230, 64, "DMZ", "public web server, mail server", C.amberSoft, C.amber, C.amber)}
      ${arrow(382, 135, 478, 185, "replies only")}
      ${box(480, 155, 230, 64, "Internal LAN", "staff PCs, database", C.greenSoft, C.green, C.green)}
      ${txt(190, 210, "Like a college gate: guard checks ID,", 12, C.line)}${txt(190, 226, "visitors go only to the office (DMZ)", 12, C.line)}`,
      "Firewall with a DMZ"),

    crypto: () => svg(720, 230, `
      ${box(10, 20, 120, 56, "“Hello”", "plain text", C.soft, C.grey, C.line)}
      ${arrow(132, 48, 198, 48, "🔑 key")}
      ${box(200, 20, 140, 56, "Encrypt", "AES / RSA", C.navySoft)}
      ${arrow(342, 48, 398, 48)}
      ${box(400, 20, 120, 56, "“Xg7#q9”", "cipher text", C.redSoft, C.red, C.red)}
      ${arrow(522, 48, 588, 48, "🔑 key")}
      ${box(590, 20, 120, 56, "“Hello”", "decrypted", C.greenSoft, C.green, C.green)}
      ${txt(360, 105, "Encryption = two-way (lock and unlock with a key)", 12.5, C.navy, "middle", 700)}
      ${box(10, 130, 160, 56, "“password123”", "input", C.soft, C.grey, C.line)}
      ${arrow(172, 158, 258, 158)}
      ${box(260, 130, 140, 56, "Hash", "SHA-256", C.saffSoft, C.saff, C.saff)}
      ${arrow(402, 158, 488, 158)}
      ${box(490, 130, 220, 56, "ef92b778bafe…", "fixed-length fingerprint", C.amberSoft, C.amber, C.amber)}
      ${txt(360, 215, "Hashing = one-way (you cannot get the password back) — like a fingerprint", 12.5, C.saff, "middle", 700)}`,
      "Encryption vs hashing"),

    dns: () => svg(720, 250, `
      ${box(10, 90, 120, 64, "Your PC", "google.com?")}
      ${arrow(132, 112, 228, 112, "1")}${arrow(228, 135, 132, 135, "8. IP = 142.250.x.x", false, 180, 155)}
      ${box(230, 85, 150, 74, "DNS Resolver", "ISP / 8.8.8.8", C.saffSoft, C.saff, C.saff)}
      ${box(500, 10, 210, 52, "Root server (.)", "“ask .com”", C.soft, C.grey, C.line)}
      ${box(500, 96, 210, 52, ".com server (TLD)", "“ask Google's server”", C.soft, C.grey, C.line)}
      ${box(500, 182, 210, 52, "google.com server", "“here is the IP”", C.greenSoft, C.green, C.green)}
      ${arrow(382, 98, 498, 40, "2 · 3", false, 430, 60)}${arrow(382, 122, 498, 122, "4 · 5")}${arrow(382, 146, 498, 205, "6 · 7", false, 430, 190)}
      ${txt(120, 220, "Like asking for a phone number:", 12, C.navy, "middle", 700)}${txt(120, 237, "directory → area → person", 12, C.line)}`,
      "How DNS finds the IP address of a website"),

    dhcp: () => svg(720, 230, `
      ${box(20, 20, 150, 190, "New laptop", "needs an IP")}
      ${box(550, 20, 150, 190, "DHCP server", "router / server", C.saffSoft, C.saff, C.saff)}
      ${arrow(175, 55, 545, 55, "D — Discover: “Anyone can give me an IP?” (broadcast)")}
      ${arrow(545, 100, 175, 100, "O — Offer: “Take 192.168.1.25”")}
      ${arrow(175, 145, 545, 145, "R — Request: “Yes, I want 192.168.1.25”")}
      ${arrow(545, 190, 175, 190, "A — Acknowledge: “OK, it's yours for 24 hours”")}`,
      "DHCP — DORA process"),

    pyramid: () => {
      const L = [["TTPs", "very hard to change", C.red], ["Tools", "hard", "#d9622b"], ["Network / host artifacts", "annoying", C.amber], ["Domain names", "simple", "#c9a227"], ["IP addresses", "easy", "#6aa57a"], ["Hash values", "trivial", C.green]];
      let b = "";
      L.forEach((l, i) => {
        const y = 10 + i * 36, half = 40 + i * 48;
        b += `<polygon points="${300 - half + 24},${y} ${300 + half - 24},${y} ${300 + half + 24},${y + 32} ${300 - half - 24},${y + 32}" fill="${l[2]}" opacity="0.85"/>`;
        b += txt(300, y + 21, l[0], 13, "#fff", "middle", 700) + txt(590, y + 21, "pain for attacker: " + l[1], 12, C.line, "start");
      });
      return svg(720, 230, b, "Pyramid of Pain — blocking higher levels hurts attackers more");
    },

    cia: () => svg(720, 260, `
      <polygon points="360,20 600,230 120,230" fill="${C.navySoft}" stroke="${C.navy}" stroke-width="2"/>
      ${txt(360, 130, "Information", 15, C.navy, "middle", 700)}${txt(360, 150, "Security", 15, C.navy, "middle", 700)}
      ${box(250, 5, 220, 44, "Confidentiality", "", C.saffSoft, C.saff, C.saff)}
      ${box(10, 205, 200, 44, "Integrity", "", C.greenSoft, C.green, C.green)}
      ${box(510, 205, 200, 44, "Availability", "", C.amberSoft, C.amber, C.amber)}
      ${txt(480, 32, "Only you know your ATM PIN", 12, C.line, "start")}
      ${txt(20, 175, "Your bank balance is correct —", 12, C.line, "start")}
      ${txt(20, 191, "nobody changed it", 12, C.line, "start")}
      ${txt(700, 175, "The ATM works when", 12, C.line, "end")}
      ${txt(700, 191, "you need cash", 12, C.line, "end")}`,
      "CIA triad — explained with an ATM"),

    soar: () => chain([["Alert arrives", "phishing reported"], ["Auto-enrich", "check URL on VirusTotal"], ["Decide", "malicious?"], ["Auto-act", "block sender, delete mails, ticket"]],
      "SOAR playbook — steps done automatically in seconds", 4, "green"),

    hacking: () => chain([["Reconnaissance", "collect public info"], ["Scanning", "Nmap, Nessus"], ["Gaining access", "exploit a weakness"], ["Maintaining access", "check how deep"], ["Clearing tracks", "how attackers hide"], ["Report", "findings + fixes"]],
      "Ethical hacking phases (always with written permission)", 3, "saff"),

    vulnmgmt: () => chain([["Find assets", "what do we have?"], ["Scan", "Nessus / OpenVAS"], ["Prioritise", "CVSS + exposure"], ["Fix", "patch / config"], ["Rescan", "verify the fix"], ["Report", "to management"]],
      "Vulnerability management cycle", 3, "navy"),

    phishing: () => chain([["Get the email", "original .eml"], ["Check headers", "SPF, DKIM, DMARC"], ["Check links & files", "VirusTotal, sandbox"], ["Who clicked?", "proxy / DNS logs"], ["Contain", "block, delete, reset password"], ["Report", "ticket + escalate"]],
      "Phishing playbook — step by step", 3, "saff"),

    cloud: () => {
      const rows = [["Data & users", 1, 1, 1], ["Application", 1, 1, 0], ["Operating system", 1, 0, 0], ["Servers, network, building", 0, 0, 0]];
      let b = txt(250, 24, "IaaS", 13, C.navy, "middle", 700) + txt(420, 24, "PaaS", 13, C.navy, "middle", 700) + txt(590, 24, "SaaS", 13, C.navy, "middle", 700);
      b += txt(250, 40, "e.g. AWS EC2", 11, C.grey) + txt(420, 40, "e.g. Google App Engine", 11, C.grey) + txt(590, 40, "e.g. Gmail, Microsoft 365", 11, C.grey);
      rows.forEach((r, i) => {
        const y = 52 + i * 42;
        b += txt(10, y + 25, r[0], 12.5, C.line, "start", 700);
        [1, 2, 3].forEach((c, j) => {
          const you = r[c]; const x = 170 + j * 170;
          b += `<rect x="${x}" y="${y}" width="160" height="34" rx="6" fill="${you ? C.saffSoft : C.navySoft}" stroke="${you ? C.saff : C.navy}"/>` + txt(x + 80, y + 22, you ? "YOU" : "Cloud provider", 12, you ? C.saff : C.navy, "middle", 700);
        });
      });
      b += txt(360, 235, "Like renting: owner fixes the building, you still lock your own door.", 12.5, C.line);
      return svg(720, 248, b, "Cloud shared responsibility model");
    }
  };

  window.DIAGRAMS = { render: (k) => (D[k] ? D[k]() : "") };
})();
