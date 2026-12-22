/* Cyber · Unit 5 — Vulnerability assessment. The CVSS v3.1 calculator follows the FIRST specification (tested against published scores). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 5.1 CVE, CVSS and priorities
  LK.add("cyber", 4, 0, {
    hero: { icon: "🆔", color: C.r, line: "Every known weakness has an ID and a score. Learn to read them — and to decide what to fix first like a real security team.",
      learn: ["CVE IDs", "CWE (weakness types)", "CVSS base score & vector", "Severity bands", "Prioritising: exposure & active exploitation", "Reading an NVD page"] },
    tools: ["Greenbone Community Edition", "Nmap", "India cyber resources"],
    explain: [
      "When someone discovers a security flaw in a specific product version, it gets a <b>CVE</b> number — Common Vulnerabilities and Exposures — like <code>CVE-2011-2523</code> (the vsftpd 2.3.4 backdoor). A CVE is <b>one</b> specific, public vulnerability.",
      "A <b>CWE</b> (Common Weakness Enumeration) is the <i>type</i> of mistake behind it — e.g. CWE-89 SQL injection, CWE-79 cross-site scripting. Many CVEs share the same CWE.",
      "<b>CVSS</b> (Common Vulnerability Scoring System) gives a score from 0 to 10 using a <b>vector</b> of 8 base metrics: how it is reached (network or local), how hard it is, whether login is needed, whether a user must click, and how badly it hurts Confidentiality, Integrity and Availability. Try the calculator below.",
      "Scores fall into bands: <b>Low</b> 0.1–3.9, <b>Medium</b> 4.0–6.9, <b>High</b> 7.0–8.9, <b>Critical</b> 9.0–10.0.",
      "But the highest score is not always fixed first. Ask: is the system <b>exposed to the internet</b>? Is the vulnerability <b>actively exploited</b> by criminals right now (lists like CISA's Known Exploited Vulnerabilities)? Is it on an important system? A 7.5 on the public website may matter more than a 9.8 on an isolated test PC."
    ],
    concepts: cards([
      ["🆔", "CVE", "ID of one public vulnerability.", "r", "CVE-2011-2523"],
      ["🧬", "CWE", "The type of weakness.", "p", "CWE-89 SQL injection"],
      ["📊", "CVSS", "Severity score 0–10.", "o"],
      ["🧭", "Vector", "The metric choices behind the score.", "b", "AV:N/AC:L/PR:N/…"],
      ["🌐", "Exposure", "Can attackers reach it (internet-facing)?", "t"],
      ["🔥", "Actively exploited", "Criminals are using it right now.", "k"],
      ["🩹", "Patch", "Vendor fix for a vulnerability.", "g"],
      ["📚", "NVD", "Database with CVE details and scores.", "n"]
    ]),
    visuals: [
      { title: "🧮 Try it: CVSS v3.1 calculator", html: `<div class="wdg" data-widget="cvss"></div>`, caption: "Start: the vsftpd backdoor (CVE-2011-2523) is AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H = 9.8 Critical. Change the choices and watch the score." },
      { title: "🌡️ Severity bands", html: `<div class="lk-sev">${[["None", "0.0", "#94a3b8"], ["Low", "0.1–3.9", "#16a34a"], ["Medium", "4.0–6.9", "#ca8a04"], ["High", "7.0–8.9", "#ea580c"], ["Critical", "9.0–10.0", "#dc2626"]].map(([n, r, c]) => `<div style="--nc:${c}"><b>${n}</b><span>${r}</span></div>`).join("")}</div>` },
      { title: "🧭 What should we fix first?", html: tree("Two findings. Which first?", [["CVSS 9.8, test VM on isolated lab network, not exploited in the wild", "Plan it — but second", "y"], ["CVSS 7.5, college website on the internet, actively exploited", "🔥 Fix FIRST", "r"], ["CVSS 5.3, internal only, workaround exists", "Schedule normally", "g"]]) },
      { after: "steps", title: "🎮 CVE, CWE or CVSS?", html: game("classify", { title: "What is this?", options: ["CVE", "CWE", "CVSS"],
        items: [["CVE-2014-0160 (Heartbleed)", "CVE"], ["Improper Neutralization of SQL commands — SQL injection (CWE-89)", "CWE"], ["7.5 High — AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N", "CVSS"], ["Cross-site scripting as a type of mistake", "CWE"], ["The ID of the vsftpd 2.3.4 backdoor", "CVE"]] }) }
    ],
    facts: ["The CVE programme started in 1999 and is run by MITRE with US government funding. Tens of thousands of new CVEs are published every year.",
      "CVSS version 4.0 was released by FIRST in November 2023; many databases still show v3.1 scores, so you will meet both.",
      "Heartbleed (CVE-2014-0160) in OpenSSL had a CVSS v3 score of 7.5, yet it was one of the most urgent fixes in internet history — because millions of servers were exposed."],
    terms: [["Vulnerability", "a weakness that can be exploited", "🕳️"], ["Exploit", "code/method that uses a vulnerability", "🧨"], ["CVE", "public vulnerability ID", "🆔"], ["CWE", "weakness category", "🧬"],
      ["CVSS", "severity score", "📊"], ["Base metrics", "AV, AC, PR, UI, S, C, I, A", "🧭"], ["CIA triad", "Confidentiality, Integrity, Availability", "🔺"], ["Zero-day", "a flaw with no patch yet", "0️⃣"], ["Patch", "fix from the vendor", "🩹"], ["KEV", "list of known-exploited vulnerabilities", "🔥"]],
    steps: [
      { do: "Open your Unit 3 scan (unit3-sv.txt). Pick 3 services with old versions (e.g. vsftpd 2.3.4, Samba, UnrealIRCd).", see: "Three candidates in your log book." },
      { do: "Search each on <b>nvd.nist.gov/vuln/search</b>. Note the CVE ID, CVSS score, severity and vector.", see: "For vsftpd 2.3.4: CVE-2011-2523, 9.8 CRITICAL, AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H." },
      { do: "Enter each vector in the calculator above and check you get the same score.", see: "Your calculator score matches NVD." },
      { do: "For each, answer: exposed to the internet? actively exploited? important system?", see: "Three yes/no columns." },
      { do: "Rank the three and write one sentence explaining your order.", see: "A priority list — not just sorted by score." }
    ],
    example: { run: false, outputLabel: "Example priority table", title: "From scores to priorities", code: "Finding                          CVSS   Exposed?  Exploited?  Priority",
      output: "vsftpd 2.3.4 backdoor            9.8    lab only  yes (2011)   1 — remove/replace\nTelnet service enabled           –      lab only  –            2 — disable, use SSH\nOld Apache 2.2.8 info leaks       5.3    lab only  –            3 — upgrade\n\nIf this were the college web server on the internet, any 'exploited = yes'\nfinding would jump to the top immediately.",
      note: "Telnet has no CVE score of its own — it's a dangerous configuration rather than a software bug. Real reports include both kinds of findings." },
    mistakes: [["Sorting only by CVSS", "Also weigh exposure, active exploitation and business importance."],
      ["Mixing up CVE and CWE", "CVE = one specific bug in one product; CWE = the kind of mistake."],
      ["Copying a score without the vector", "Always record the vector — it explains WHY the score is high."],
      ["Using v2 and v3 scores interchangeably", "Note the CVSS version; the scales differ."]],
    practice: "For Metasploitable, find <b>5 CVEs</b> (one each for FTP, Samba, distcc or IRC, PHP, and MySQL/PostgreSQL). Build a table with CVE, CWE, CVSS v3 score, vector, and your priority. Recalculate two of them with the calculator and explain each metric choice in one line.",
    quiz: [
      { q: "Is the highest CVSS always fixed first?", o: ["Yes, always", "Not always — exposure and active exploitation also matter", "Only on Mondays", "Never"], a: 1, why: "Context decides priority." },
      { q: "CVSS 7.2 falls in which band?", o: ["Low", "Medium", "High", "Critical"], a: 2, why: "7.0–8.9 = High." },
      { q: "AV:N in a vector means…", o: ["No access", "Reachable over the network", "Needs physical access", "Not vulnerable"], a: 1, why: "Attack Vector: Network." },
      { q: "CWE-89 is…", o: ["One specific bug", "The SQL injection weakness type", "A CVSS score", "A firewall rule"], a: 1, why: "CWE = type of mistake." },
      { q: "Where do you look up a CVE's score and vector?", o: ["nvd.nist.gov", "YouTube", "The router", "Nmap only"], a: 0, why: "National Vulnerability Database." }
    ],
    links: [["FIRST — CVSS v3.1 specification", "https://www.first.org/cvss/v3.1/specification-document"], ["NVD — CVSS v3 calculator", "https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator"], ["CISA — Known Exploited Vulnerabilities catalog", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"]]
  });

  // 5.2 Scanning with Greenbone (OpenVAS)
  LK.add("cyber", 4, 1, {
    hero: { icon: "🦖", color: C.g, line: "Let a vulnerability scanner check thousands of known weaknesses for you — and turn its report into an action list.",
      learn: ["What a vulnerability scanner does", "Greenbone / OpenVAS parts", "Feeds (NVTs)", "Targets, tasks, scan configs", "Credentialed vs non-credentialed", "Reading results & false positives"] },
    tools: ["Greenbone Community Edition", "Kali Linux", "Metasploitable 2"],
    explain: [
      "Nmap tells you which doors are open. A <b>vulnerability scanner</b> goes further: for each service it runs thousands of tests for <b>known</b> vulnerabilities and gives a report with severity and a solution for each finding.",
      "<b>Greenbone Community Edition</b> (formerly called OpenVAS) is the best-known free scanner. It has a scanner engine, a manager, a database and a web interface (GSA). Its tests — called <b>NVTs</b> (Network Vulnerability Tests) — come from a <b>feed</b> that is updated regularly.",
      "You create a <b>Target</b> (which IP), choose a <b>scan configuration</b> (e.g. 'Full and fast') and start a <b>Task</b>. On Metasploitable a full scan takes 20–60 minutes and finds dozens of issues.",
      "A <b>non-credentialed</b> scan tests from outside, like an attacker. A <b>credentialed</b> scan also logs in (SSH or Windows account) and reads installed package versions — far more accurate, fewer false positives.",
      "Scanners make mistakes: a <b>false positive</b> is reported but not real; a <b>false negative</b> is real but missed. Always verify important findings before raising alarms."
    ],
    concepts: cards([
      ["🦖", "Greenbone / OpenVAS", "Free vulnerability scanner.", "g"],
      ["🧪", "NVT", "One vulnerability test.", "b"],
      ["📡", "Feed", "The regularly updated set of NVTs.", "t"],
      ["🎯", "Target", "The host(s) to scan.", "o"],
      ["▶️", "Task", "One scan job: target + config.", "p"],
      ["🔑", "Credentialed scan", "Logs in to check installed versions.", "y"],
      ["❌", "False positive", "Reported, but not really vulnerable.", "r"],
      ["🙈", "False negative", "Vulnerable, but missed.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Greenbone workflow", html: flow([["⚙️", "Install & sync feed<br><code>gvm-setup</code>", "n"], ["🎯", "Create Target<br>192.168.56.101", "o"], ["▶️", "Create Task<br>Full and fast", "p"], ["⏳", "Scan 20–60 min", "y"], ["📄", "Report: severity + solution", "g"]]) },
      { title: "🔑 Non-credentialed vs credentialed", html: vs(
        { title: "Non-credentialed", icon: "🚪", color: C.o, points: ["Tests from outside, like an attacker", "Sees only exposed services", "More guesses → more false positives", "Quick first view"] },
        { title: "Credentialed", icon: "🔑", color: C.g, points: ["Logs in with a (lab) account", "Reads exact installed package versions", "More accurate, finds local issues", "Standard in professional audits"] }) },
      { title: "📄 A finding has five parts", html: layers([["Name", "vsftpd Compromised Source Packages Backdoor Vulnerability", "n"], ["Severity", "e.g. 10.0 (High) — Greenbone's own scale", "r"], ["Host / port", "192.168.56.101 · 21/tcp", "b"], ["Detection", "how the scanner decided — the evidence", "o"], ["Solution", "what to do: update, remove, reconfigure", "g"]]) },
      { after: "steps", title: "🎮 False positive or real?", html: game("classify", { title: "How should you treat this finding?", options: ["Verify first", "Act now"],
        items: [["'Possible old OpenSSH' based only on a banner, and the admin says it is patched", "Verify first", "Banners can lie; distributions back-port fixes."], ["Confirmed backdoor: the scanner opened a shell on the test port", "Act now", "Direct evidence."],
          ["Default credentials accepted on the database (tested)", "Act now", "Confirmed and serious."], ["Generic 'web server may be vulnerable' with no proof", "Verify first"]] }) }
    ],
    facts: ["Greenbone's community feed contains well over 100,000 vulnerability tests and is updated daily.",
      "Professional penetration tests always combine automated scanners with manual checking — scanners find the obvious, humans find the clever.",
      "Running a full vulnerability scan against systems you don't own can crash services — another reason why scope and permission matter."],
    terms: [["Vulnerability scanner", "automated weakness checker", "🦖"], ["OpenVAS", "Greenbone's scanner engine", "⚙️"], ["GSA", "Greenbone web interface", "🌐"], ["NVT", "network vulnerability test", "🧪"],
      ["Feed sync", "downloading the latest tests", "📡"], ["Scan config", "which tests to run", "🗂️"], ["QoD", "Quality of Detection — how sure the scanner is", "🎯"], ["False positive / negative", "wrong alarm / missed issue", "❌"], ["Remediation", "the fix", "🩹"]],
    steps: [
      { do: "On Kali (with NAT for the feed download), install and set up Greenbone. This takes a long time (feed sync) — start it before the session or let it run.", cmd: "sudo apt update && sudo apt install -y gvm\nsudo gvm-setup", see: "Lots of output; at the end: 'User created with password …' — copy that admin password!" },
      { do: "Check and start the services, then switch Kali back to host-only.", cmd: "sudo gvm-check-setup\nsudo gvm-start", see: "'It seems like your GVM-… installation is OK' and the web UI at https://127.0.0.1:9392." },
      { do: "Log in (admin + the password). Configuration → <b>Targets</b> → New: name 'Metasploitable', hosts 192.168.56.101, port list 'All IANA assigned TCP'.", see: "Target saved." },
      { do: "Scans → <b>Tasks</b> → New: target Metasploitable, scan config <b>Full and fast</b>. Save and press ▶.", see: "Status Requested → Running with a % bar." },
      { do: "When Done, open the report → Results tab, sorted by severity.", see: "Dozens of results; the top ones High (red) with names like 'vsftpd … Backdoor', 'Java RMI …', 'distcc …'." },
      { do: "List the top 5 findings with host, port, severity and the Solution text. Download the report as PDF or CSV.", see: "Your top-5 table and the exported report." }
    ],
    example: { run: false, outputLabel: "Example top findings (wording and scores vary by feed version)", title: "Top results for Metasploitable 2", code: "Scans → Reports → (your report) → Results, sorted by Severity",
      output: "Severity  Name                                                    Location\n10.0 High  vsftpd Compromised Source Packages Backdoor Vulnerability  21/tcp\n10.0 High  Possible Backdoor: Ingreslock                            1524/tcp\n 9.8 High  DistCC RCE Vulnerability (CVE-2004-2687)                 3632/tcp\n 9.8 High  rlogin Passwordless Login                                513/tcp\n 7.5 High  The rexec service is running                             512/tcp\n…",
      note: "Each result has a Solution field — copy it into your action list. Your exact list depends on the feed date and scan config." },
    mistakes: [["gvm-setup takes hours or fails", "The feed is large; ensure internet (NAT) and enough disk (20+ GB). Re-run sudo gvm-feed-update if needed."],
      ["Web UI not reachable", "Run sudo gvm-start and use https:// (not http) on port 9392; accept the self-signed certificate."],
      ["Scan finishes in seconds with no results", "Kali can't reach the target — check host-only network and the Target's IP."],
      ["Scanning anything outside the lab", "Never. Vulnerability scans can crash services and are illegal without permission."]],
    practice: "Run a second task against your <b>Ubuntu lab VM</b>, once non-credentialed and once credentialed (Configuration → Credentials → SSH username/password of a lab user). Compare the number of results and write 3 lines on why they differ.",
    quiz: [
      { q: "Credentialed vs non-credentialed scan?", o: ["Same thing", "Credentialed logs in and sees installed patches — more accurate", "Non-credentialed is always better", "Credentialed needs internet"], a: 1, why: "It reads real package versions." },
      { q: "What is an NVT?", o: ["A network cable", "One vulnerability test in Greenbone", "A CVSS band", "A VM"], a: 1, why: "Network Vulnerability Test." },
      { q: "The Greenbone web interface runs at…", o: ["http://localhost:80", "https://127.0.0.1:9392", "localhost:11434", "localhost:3001"], a: 1, why: "GSA on 9392." },
      { q: "A false positive is…", o: ["A real issue that was missed", "Reported as vulnerable but not really", "A perfect scan", "A firewall"], a: 1, why: "Always verify." },
      { q: "Which part of a finding tells you how to fix it?", o: ["Severity", "Solution", "Port", "QoD"], a: 1, why: "Copy it into your action list." }
    ],
    links: [["Greenbone Community docs", "https://greenbone.github.io/docs/latest/"], ["Kali — OpenVAS / GVM tool page", "https://www.kali.org/tools/gvm/"], ["Greenbone — Community Edition", "https://www.greenbone.net/en/community-edition/"]]
  });

  // 5.3 Fix and re-scan
  LK.add("cyber", 4, 2, {
    hero: { icon: "🔁", color: C.b, line: "Finding problems is half the job. Fix them, prove the fix worked, and show a before/after that anyone can understand.",
      learn: ["The vulnerability-management cycle", "Patching with apt", "Removing risky services", "Hardening configuration (banners)", "Re-scanning to verify", "Before/after reporting"] },
    tools: ["Ubuntu Server", "Nmap", "Greenbone Community Edition"],
    explain: [
      "Security teams follow a <b>cycle</b>: discover → assess → fix → <b>verify</b> → repeat. A fix that isn't verified is just a hope. That's why we always <b>re-scan</b> after changing something.",
      "Most fixes are one of three kinds: <b>patch</b> (update the software — <code>apt upgrade</code>), <b>remove/disable</b> (stop a service nobody needs — Telnet, FTP), or <b>reconfigure</b> (change settings — hide version banners, turn off directory listing, require strong passwords).",
      "In this lesson you'll make your Ubuntu lab VM weaker on purpose (install a Telnet server, show full Apache version banners), scan it, fix the problems, and scan again. You'll see the findings disappear.",
      "Hiding version numbers (<code>ServerTokens Prod</code>) doesn't fix a vulnerable version, but it gives attackers less information — <b>defence in depth</b>. The real fix is always to update.",
      "Finish with a <b>before/after table</b>: finding · fix applied · re-scan result. Managers love this — it shows risk going down."
    ],
    concepts: cards([
      ["🔁", "Vulnerability management", "Continuous cycle of find → fix → verify.", "b"],
      ["🩹", "Patch", "Install the vendor's update.", "g", "sudo apt upgrade"],
      ["🛑", "Disable / remove", "Turn off what isn't needed.", "r"],
      ["⚙️", "Reconfigure / harden", "Change settings to be safer.", "o"],
      ["🏷️", "Banner", "Version info a service reveals.", "p", "Apache/2.4.58 (Ubuntu)"],
      ["✅", "Verification", "Re-scan to prove the fix worked.", "t"],
      ["📉", "Residual risk", "Risk left after fixing.", "y"],
      ["📋", "Change log", "Record of what was changed and when.", "n"]
    ]),
    visuals: [
      { title: "🔁 The vulnerability-management cycle", html: cycle([["🔍", "Discover<br>(scan)", "b"], ["📊", "Assess<br>(CVSS + context)", "o"], ["🩹", "Fix<br>(patch/disable/harden)", "g"], ["✅", "Verify<br>(re-scan)", "t"], ["📋", "Report", "p"]]) },
      { title: "🧰 Three ways to fix", html: `<div class="lk-3s">${[["🩹", "Patch", "sudo apt update && sudo apt upgrade — removes known bugs", C.g], ["🛑", "Remove / disable", "sudo apt purge inetutils-telnetd — no service, no risk", C.r], ["⚙️", "Harden config", "ServerTokens Prod · ServerSignature Off · no directory listing", C.o]].map(([i, t, d, c], k) => `<div style="--nc:${c}; --i:${k}"><span>${i}</span><b>${t}</b><p>${d}</p></div>`).join("")}</div>` },
      { title: "📋 Before → after", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th>Finding (before)</th><th>Fix</th><th>Re-scan (after)</th></tr></thead><tbody>
        <tr><td>23/tcp telnet open</td><td>sudo apt purge inetutils-telnetd</td><td style="background:#dcfce7">23/tcp closed ✅</td></tr>
        <tr><td>80/tcp Apache httpd 2.4.x (Ubuntu) — full version shown</td><td>ServerTokens Prod + ServerSignature Off</td><td style="background:#dcfce7">Server: Apache ✅</td></tr>
        <tr><td>Packages not updated for months</td><td>sudo apt update && sudo apt upgrade</td><td style="background:#dcfce7">0 upgradable packages ✅</td></tr></tbody></table></div>` },
      { after: "steps", title: "🔢 Fix it the professional way", html: game("order", { title: "Order the remediation steps", steps: ["Take a snapshot of the VM", "Scan and record the 'before' results", "Apply one fix", "Restart the affected service", "Re-scan the same way", "Record before/after in the change log"] }) }
    ],
    facts: ["Many large breaches happened through vulnerabilities that had a patch available for months — patching quickly is one of the most effective security habits.",
      "Ubuntu's 'unattended-upgrades' package can install security updates automatically every day.",
      "In India, CERT-In regularly publishes advisories telling organisations which urgent patches to apply."],
    terms: [["Remediation", "fixing a vulnerability", "🩹"], ["Mitigation", "reducing risk when you can't fully fix yet", "🧯"], ["Patch management", "keeping software updated", "🔄"], ["Hardening", "making configuration safer", "⚙️"],
      ["ServerTokens", "Apache setting for the Server header", "🏷️"], ["purge", "remove a package and its config", "🗑️"], ["Re-scan", "scan again to verify", "🔁"], ["Change log", "record of changes", "📋"], ["Residual risk", "risk that remains", "📉"]],
    steps: [
      { do: "Snapshot the Ubuntu lab VM ('before-5.3'). Make it weaker on purpose: install a Telnet server and make sure Apache runs.", cmd: "sudo apt install -y inetutils-telnetd apache2\nsudo systemctl enable --now apache2", see: "Both installed." },
      { do: "From Kali, record the BEFORE state.", cmd: "nmap -sV -p 22,23,80 192.168.56.20 -oN before.txt\ncurl -sI http://192.168.56.20 | grep -i server", see: "23/tcp open telnet and 'Server: Apache/2.4.58 (Ubuntu)' (version may differ)." },
      { do: "Fix 1 — remove Telnet.", cmd: "sudo apt purge -y inetutils-telnetd", see: "Package removed." },
      { do: "Fix 2 — hide Apache version details.", cmd: "echo -e 'ServerTokens Prod\\nServerSignature Off' | sudo tee /etc/apache2/conf-available/hide-version.conf\nsudo a2enconf hide-version\nsudo systemctl reload apache2", see: "Enabling conf hide-version … reload OK." },
      { do: "Fix 3 — apply updates.", cmd: "sudo apt update && sudo apt upgrade -y", see: "Packages upgraded (or 0 upgraded if already current)." },
      { do: "From Kali, record the AFTER state and compare.", cmd: "nmap -sV -p 22,23,80 192.168.56.20 -oN after.txt\ncurl -sI http://192.168.56.20 | grep -i server\ndiff before.txt after.txt", see: "23/tcp closed; Server: Apache (no version). Fill the before/after table." }
    ],
    example: { run: false, outputLabel: "Example comparison", title: "Server header before and after hardening", code: "curl -sI http://192.168.56.20 | grep -i server",
      output: "BEFORE:  Server: Apache/2.4.58 (Ubuntu)\nAFTER:   Server: Apache",
      note: "The attacker no longer learns the exact version and OS. Combine this with updates — hiding a banner on old software is not a fix by itself." },
    mistakes: [["Apache fails to reload", "Check the config syntax: sudo apache2ctl configtest — fix typos in hide-version.conf."],
      ["Re-scan still shows the old result", "You scanned too soon or cached output — re-run Nmap, and for Greenbone start a new task run."],
      ["Fixing many things at once without notes", "Change one thing, verify, log it — otherwise you can't explain what helped."],
      ["Purging a package the server needs", "Check what depends on it first (apt rdepends) and take a snapshot."]],
    practice: "Produce a <b>remediation report</b> for your Ubuntu VM: the three findings, fixes with exact commands, before/after Nmap output, and one remaining (residual) risk with your recommendation. Then enable automatic security updates with <code>sudo apt install unattended-upgrades</code> and explain what it does.",
    quiz: [
      { q: "Why re-scan after fixing?", o: ["To waste time", "To prove the fix worked", "Because Nmap requires it", "To change the IP"], a: 1, why: "Verification closes the loop." },
      { q: "Which command removes the Telnet server and its config?", o: ["sudo apt purge inetutils-telnetd", "sudo telnet off", "sudo ufw telnet", "rm -rf /"], a: 0, why: "purge removes package + config." },
      { q: "ServerTokens Prod changes the Server header to…", o: ["Nothing at all", "Apache (no version)", "Apache/2.4.58 (Ubuntu) PHP", "Nginx"], a: 1, why: "Less information for attackers." },
      { q: "Hiding the version number…", o: ["Fixes the vulnerability", "Reduces information but is not a real fix", "Breaks the website", "Is illegal"], a: 1, why: "Defence in depth — still update." },
      { q: "The three main kinds of fixes are…", o: ["Scan, ping, trace", "Patch, remove/disable, reconfigure", "Buy, sell, wait", "Reboot only"], a: 1, why: "Most remediation fits these." }
    ],
    links: [["Ubuntu — Automatic updates (unattended-upgrades)", "https://documentation.ubuntu.com/server/how-to/software/automatic-updates/"], ["Apache — ServerTokens directive", "https://httpd.apache.org/docs/2.4/mod/core.html#servertokens"], ["CERT-In — Advisories", "https://www.cert-in.org.in"]]
  });

  // ── Widget: CVSS v3.1 calculator ──
  const cvss31 = (v) => {
    const W = { AV: { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }, AC: { L: 0.77, H: 0.44 }, UI: { N: 0.85, R: 0.62 }, CIA: { H: 0.56, L: 0.22, N: 0 } };
    const changed = v.S === "C";
    const PR = { N: 0.85, L: changed ? 0.68 : 0.62, H: changed ? 0.5 : 0.27 }[v.PR];
    const iss = 1 - (1 - W.CIA[v.C]) * (1 - W.CIA[v.I]) * (1 - W.CIA[v.A]);
    const impact = changed ? 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15) : 6.42 * iss;
    const expl = 8.22 * W.AV[v.AV] * W.AC[v.AC] * PR * W.UI[v.UI];
    const roundup = (x) => { const i = Math.round(x * 100000); return i % 10000 === 0 ? i / 100000 : (Math.floor(i / 10000) + 1) / 10; };
    if (impact <= 0) return 0;
    return changed ? roundup(Math.min(1.08 * (impact + expl), 10)) : roundup(Math.min(impact + expl, 10));
  };
  window.FL_WIDGETS.cvss = (el) => {
    const M = [["AV", "Attack Vector", [["N", "Network"], ["A", "Adjacent"], ["L", "Local"], ["P", "Physical"]]], ["AC", "Attack Complexity", [["L", "Low"], ["H", "High"]]], ["PR", "Privileges Required", [["N", "None"], ["L", "Low"], ["H", "High"]]],
      ["UI", "User Interaction", [["N", "None"], ["R", "Required"]]], ["S", "Scope", [["U", "Unchanged"], ["C", "Changed"]]], ["C", "Confidentiality", [["H", "High"], ["L", "Low"], ["N", "None"]]], ["I", "Integrity", [["H", "High"], ["L", "Low"], ["N", "None"]]], ["A", "Availability", [["H", "High"], ["L", "Low"], ["N", "None"]]]];
    const v = { AV: "N", AC: "L", PR: "N", UI: "N", S: "U", C: "H", I: "H", A: "H" };
    el.innerHTML = `<h5>🧮 CVSS v3.1 base score</h5><div class="lk-cvss">${M.map(([k, n, opts]) => `<div><b>${n}</b><div class="ops" data-k="${k}">${opts.map(([c, l]) => `<button type="button" data-c="${c}" aria-pressed="${v[k] === c}">${l}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="lk-cvss-out"><span data-s></span><code data-v></code></div>`;
    const band = (s) => s === 0 ? ["None", "#94a3b8"] : s < 4 ? ["Low", "#16a34a"] : s < 7 ? ["Medium", "#ca8a04"] : s < 9 ? ["High", "#ea580c"] : ["Critical", "#dc2626"];
    const draw = () => {
      const s = cvss31(v), [b, c] = band(s);
      const box = el.querySelector("[data-s]"); box.textContent = `${s.toFixed(1)} ${b}`; box.style.background = c;
      el.querySelector("[data-v]").textContent = "CVSS:3.1/" + M.map(([k]) => `${k}:${v[k]}`).join("/");
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-c]"); if (!b) return;
      const k = b.closest("[data-k]").dataset.k; v[k] = b.dataset.c;
      b.closest("[data-k]").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw();
    });
    draw();
  };
})();
