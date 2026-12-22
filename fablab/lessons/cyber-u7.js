/* Cyber · Unit 7 — Controlled penetration testing (lab VMs only). Python example in 7.2 run and output copied (PBKDF2 lines are random by design). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 7.1 Metasploit basics
  LK.add("cyber", 6, 0, {
    hero: { icon: "🎯", color: C.r, line: "See exactly why an unpatched service is dangerous: one module, one command, full control — on our lab target only.",
      learn: ["Rules of engagement", "Exploit vs payload", "msfconsole workflow", "The vsftpd 2.3.4 backdoor", "Sessions & proof", "Why patching beats everything"] },
    tools: ["Metasploit Framework", "Metasploitable 2", "Kali Linux"],
    explain: [
      "<b>Penetration testing</b> means attacking a system <b>with written permission</b> to find weaknesses before criminals do. Before any test, the owner signs the <b>rules of engagement</b>: what's in scope, when, which techniques, and who to call if something breaks. In our lab, the only target is Metasploitable on the host-only network.",
      "<b>Metasploit Framework</b> is a collection of thousands of ready-made modules. An <b>exploit</b> uses a specific vulnerability to get in; a <b>payload</b> is what runs after you're in (e.g. a command shell). <b>Auxiliary</b> modules scan or test without exploiting.",
      "The workflow is always the same: <code>search</code> → <code>use</code> → <code>show options</code> → <code>set RHOSTS</code> → <code>run</code>. You then get a <b>session</b>.",
      "Our example: in 2011 someone secretly modified the download of <b>vsftpd 2.3.4</b> so that a username ending in <code>:)</code> opened a root shell on port 6200 (CVE-2011-2523, CVSS 9.8). Metasploitable still runs that version, so the exploit gives <b>root</b> in seconds.",
      "The lesson isn't 'how to hack' — it's that an <b>old, unpatched service</b> on a network can give an attacker everything. Patch, remove unused services, and monitor (Units 5 and 8)."
    ],
    concepts: cards([
      ["📜", "Rules of engagement", "Written permission and scope.", "b"],
      ["🧨", "Exploit", "Code that abuses a vulnerability.", "r"],
      ["📦", "Payload", "What runs after the exploit.", "o", "cmd/unix/interact"],
      ["🔧", "Auxiliary", "Scanner/test modules, no exploit.", "t"],
      ["🎯", "RHOSTS", "The target address option.", "p", "192.168.56.101"],
      ["🖥️", "Session", "Your connection to the exploited host.", "g"],
      ["👑", "Root", "Full administrator on Linux.", "k"],
      ["🩹", "Mitigation", "Patch / remove / monitor.", "y"]
    ]),
    visuals: [
      { title: "🛣️ The msfconsole workflow", html: flow([["🔍", "<code>search vsftpd</code>", "b"], ["📥", "<code>use 0</code>", "o"], ["📋", "<code>show options</code>", "t"], ["🎯", "<code>set RHOSTS …</code>", "p"], ["▶️", "<code>run</code>", "r"], ["🖥️", "Session → <code>id</code>", "g"]]) },
      { title: "🔄 The penetration-testing phases", html: cycle([["📜", "Plan &amp; scope", "b"], ["🔍", "Recon &amp; scan", "o"], ["🧨", "Exploit (lab)", "r"], ["📸", "Evidence", "p"], ["📝", "Report &amp; fix", "g"]]) },
      { title: "⚖️ Attacker vs ethical tester", html: vs(
        { title: "Criminal", icon: "🦹", color: C.r, points: ["No permission", "Hides, steals, damages", "Prison under IT Act s.66"] },
        { title: "Ethical tester", icon: "🧑‍💻", color: C.g, points: ["Written permission & scope", "Collects proof, harms nothing", "Writes a report so it gets fixed"] }) },
      { after: "steps", title: "🎮 Exploit, payload or auxiliary?", html: game("classify", { title: "What kind of module?", options: ["Exploit", "Payload", "Auxiliary"],
        items: [["exploit/unix/ftp/vsftpd_234_backdoor", "Exploit"], ["cmd/unix/interact — gives you a shell", "Payload"], ["auxiliary/scanner/portscan/tcp", "Auxiliary"], ["auxiliary/scanner/ssh/ssh_version", "Auxiliary"], ["exploit/multi/samba/usermap_script", "Exploit"]] }) }
    ],
    facts: ["Metasploit was created by H. D. Moore in 2003 and is now maintained by Rapid7 together with the open-source community.",
      "The vsftpd 2.3.4 backdoor was in the official download for only a few days in 2011 before it was found — it's a famous early example of a supply-chain attack (OWASP A03 today).",
      "Professional testers in India often hold certifications like CEH, OSCP or CERT-In empanelled auditor roles — but all start with exactly these basics."],
    terms: [["Pentest", "authorised simulated attack", "🎯"], ["Scope", "what may be tested", "📜"], ["Exploit", "abuses a vulnerability", "🧨"], ["Payload", "code run after exploit", "📦"],
      ["Module", "one Metasploit tool", "🧩"], ["RHOSTS / RPORT", "target address / port", "🎯"], ["Session", "active connection to target", "🖥️"], ["Backdoor", "hidden way in", "🚪"], ["Privilege", "level of access (user/root)", "👑"]],
    steps: [
      { do: "Confirm the scope: Kali 192.168.56.10 → Metasploitable 192.168.56.101, host-only only. Snapshot Metasploitable.", see: "Snapshot 'before-7.1' and your scope written in the log book." },
      { do: "Start Metasploit.", cmd: "msfconsole -q", see: "The prompt msf6 > (number may be msf6/msf7 depending on version)." },
      { do: "Find and select the module.", cmd: "search vsftpd\nuse exploit/unix/ftp/vsftpd_234_backdoor", see: "Module list, then the prompt changes to exploit(unix/ftp/vsftpd_234_backdoor)." },
      { do: "Check and set the options.", cmd: "show options\nset RHOSTS 192.168.56.101", see: "RHOSTS => 192.168.56.101; RPORT is already 21." },
      { do: "Run it.", cmd: "run", see: "'Backdoor service has been spawned', 'UID: uid=0(root)', 'Command shell session 1 opened'." },
      { do: "Collect proof (don't change anything), then exit and restore the snapshot.", cmd: "id\nhostname\nexit", see: "uid=0(root) gid=0(root) and metasploitable — take a screenshot as evidence." }
    ],
    example: { run: false, outputLabel: "Typical output in our lab", title: "The run that proves the risk", code: "msf6 exploit(unix/ftp/vsftpd_234_backdoor) > run",
      output: "[*] 192.168.56.101:21 - Banner: 220 (vsFTPd 2.3.4)\n[*] 192.168.56.101:21 - USER: 331 Please specify the password.\n[+] 192.168.56.101:21 - Backdoor service has been spawned, handling...\n[+] 192.168.56.101:21 - UID: uid=0(root) gid=0(root)\n[*] Found shell.\n[*] Command shell session 1 opened (192.168.56.10:… -> 192.168.56.101:6200)\n\nid\nuid=0(root) gid=0(root)",
      note: "From 'old FTP version' (Unit 3 scan) to full root control in about 5 seconds. The fix: replace vsftpd 2.3.4 with a current version, or remove FTP entirely." },
    mistakes: [["Exploit completed, but no session was created", "Restart Metasploitable (the backdoor port 6200 may be stuck) and run again."],
      ["RHOSTS set to the wrong IP", "Check with nmap -sn 192.168.56.0/24 — never point modules outside the lab."],
      ["Changing or deleting files on the target", "A tester only collects proof. Restore the snapshot afterwards anyway."],
      ["Thinking Metasploit = hacking", "It's a testing tool. Without permission, using it is a crime."]],
    practice: "Using Metasploit's <b>auxiliary</b> scanners only, gather the FTP, SSH and SMB versions of Metasploitable (<code>search type:auxiliary scanner ftp</code> etc.). Then write a 'finding card' for the vsftpd backdoor: CVE, CVSS, evidence screenshot, impact, fix.",
    quiz: [
      { q: "What makes a penetration test legal?", o: ["Using Kali", "Written permission and agreed scope", "Doing it at night", "Using a VPN"], a: 1, why: "Permission is everything." },
      { q: "Exploit vs payload:", o: ["Same thing", "Exploit gets in; payload is what runs after", "Payload gets in; exploit runs after", "Both are scanners"], a: 1, why: "Two separate parts." },
      { q: "Which option holds the target address?", o: ["LHOST", "RHOSTS", "PAYLOAD", "VERBOSE"], a: 1, why: "R = remote." },
      { q: "The vsftpd 2.3.4 problem was…", o: ["A weak password", "A backdoor added to the official download", "A firewall bug", "A DNS error"], a: 1, why: "CVE-2011-2523." },
      { q: "Best fix for this finding?", o: ["Change the FTP banner", "Update/remove vsftpd 2.3.4", "Restart the server daily", "Use a longer password"], a: 1, why: "Remove the vulnerable software." }
    ],
    links: [["Metasploit documentation", "https://docs.metasploit.com/"], ["Metasploit Unleashed (free course by OffSec)", "https://www.offsec.com/metasploit-unleashed/"], ["NVD — CVE-2011-2523", "https://nvd.nist.gov/vuln/detail/CVE-2011-2523"]]
  });

  // 7.2 Password security
  LK.add("cyber", 6, 1, {
    hero: { icon: "🔑", color: C.o, line: "Find out why '123456' falls in a blink and a long passphrase survives for centuries — and how good websites store passwords.",
      learn: ["Hashing vs encryption", "Why MD5 is unsafe for passwords", "Dictionary & brute-force attacks", "Salt + slow hashing (PBKDF2, bcrypt, Argon2)", "John the Ripper in the lab", "Passphrases, managers & MFA"] },
    tools: ["John the Ripper", "Kali Linux", "Python 3 + venv"],
    explain: [
      "Good websites never store your password. They store a <b>hash</b> — a one-way fingerprint. At login they hash what you typed and compare. A hash cannot be 'decrypted'; attackers can only <b>guess</b> passwords and compare hashes.",
      "<b>Dictionary attack:</b> try millions of common passwords (leaked lists like rockyou.txt). <b>Brute force:</b> try every combination. Fast hashes like <b>MD5</b> let a GPU try billions per second, so short or common passwords fall instantly.",
      "<b>Length wins.</b> 6 digits = 1 million options. 12 characters from all 94 keyboard symbols ≈ 4.76 × 10²³. A passphrase like <code>Chennai#Rain42!</code> or four random words is long <i>and</i> easy to remember.",
      "Correct storage adds a random <b>salt</b> (so the same password gives different hashes, and pre-computed tables fail) and a <b>slow</b> algorithm: bcrypt, Argon2 or PBKDF2 (OWASP suggests 600,000 iterations for PBKDF2-HMAC-SHA256).",
      "For people: use a <b>password manager</b>, a different password for every site, and <b>MFA</b> (OTP/app) on email, banking and UPI. Never share OTPs — no bank or college staff will ever ask."
    ],
    concepts: cards([
      ["#️⃣", "Hash", "One-way fingerprint of data.", "b"],
      ["🔐", "Encryption", "Two-way: can be decrypted with a key.", "t"],
      ["📖", "Dictionary attack", "Try common/leaked passwords.", "o"],
      ["💪", "Brute force", "Try every combination.", "r"],
      ["🧂", "Salt", "Random value added before hashing.", "y"],
      ["🐢", "Slow hash", "bcrypt / Argon2 / PBKDF2.", "g"],
      ["📏", "Length", "Each extra character multiplies guesses.", "p"],
      ["📱", "MFA", "Second factor beyond the password.", "k"]
    ]),
    visuals: [
      { title: "📏 How many guesses?", html: `<div class="lk-pwbars">${[["123456 (6 digits)", "10⁶", 6, C.r, "instant"], ["8 lowercase letters", "2 × 10¹¹", 11.3, C.o, "minutes on a GPU (fast hash)"], ["12 mixed + symbols", "4.8 × 10²³", 23.7, C.g, "far beyond any attacker"]].map(([n, v, e, c, t], i) => `<div style="--w:${(e / 24 * 100).toFixed(0)}%; --nc:${c}; --i:${i}"><b>${n}</b><span class="bar"></span><em>${v} — ${t}</em></div>`).join("")}</div>`, caption: "Bar length = number of digits in the count (log scale). Numbers from the Python example below." },
      { title: "🧂 Why salt?", html: vs(
        { title: "No salt (MD5)", icon: "😱", color: C.r, points: ["123456 → e10adc39… for EVERY user", "One lookup cracks all of them", "Billions of guesses per second"] },
        { title: "Salt + PBKDF2", icon: "🛡️", color: C.g, points: ["123456 → different hash each time", "Must attack each user separately", "600,000 rounds = very slow guesses"] }) },
      { title: "✅ Strong password habits", html: cheat([["Chennai#Rain42!", "Long passphrase you can remember", "g"], ["horse-mango-tractor-blue", "4 random words — also strong", "t"], ["Different for every site", "One leak can't open everything", "b"], ["Password manager", "Bitwarden, KeePassXC…", "p"], ["MFA on email/bank/UPI", "Stops most account takeovers", "o"], ["Never share OTP", "No real bank asks for it", "r"]]) },
      { after: "steps", title: "🎮 Weak or strong?", html: game("classify", { title: "Would this survive a dictionary + brute-force attack?", options: ["Weak", "Strong"],
        items: [["password@123", "Weak"], ["divya2007", "Weak", "Name + year is in every wordlist."], ["Marina-kite-sambar-42", "Strong"], ["qwerty", "Weak"], ["Rk!m9#vT2p$Lq7", "Strong", "Strong but hard to remember — use a manager."], ["India@2026", "Weak"]] }) }
    ],
    facts: ["'123456' has topped lists of the most common leaked passwords for years — in India and worldwide.",
      "The rockyou.txt wordlist (about 14 million passwords) came from a 2009 breach where passwords were stored in plain text.",
      "Under India's DPDP Act, 2023, organisations must protect personal data with reasonable security safeguards — storing passwords in plain text would clearly fail that."],
    terms: [["Hash", "one-way fingerprint", "#️⃣"], ["MD5 / SHA-1", "fast, old — not for passwords", "⚠️"], ["bcrypt / Argon2", "slow password hashes", "🐢"], ["PBKDF2", "repeat-hashing standard", "🔁"],
      ["Salt", "random per-user value", "🧂"], ["Wordlist", "list of guesses", "📖"], ["Credential stuffing", "reusing leaked passwords on other sites", "🔄"], ["MFA / 2FA", "extra login factor", "📱"], ["Passphrase", "long password of several words", "📝"]],
    steps: [
      { do: "On Kali, make a hash file of 5 <b>sample</b> passwords (never real ones).", cmd: "for p in 123456 password divya2007 qwerty 'Marina-kite-sambar-42'; do\n  echo -n \"$p\" | md5sum | cut -d' ' -f1\ndone > hashes.txt\ncat hashes.txt", see: "Five 32-character hex hashes." },
      { do: "Unzip the rockyou wordlist (first time only).", cmd: "sudo gunzip /usr/share/wordlists/rockyou.txt.gz", see: "/usr/share/wordlists/rockyou.txt exists." },
      { do: "Run John the Ripper with the wordlist.", cmd: "john --format=raw-md5 --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt", see: "Several passwords cracked within seconds." },
      { do: "Show the results.", cmd: "john --show --format=raw-md5 hashes.txt", see: "e.g. '4 password hashes cracked, 1 left' — the passphrase survives." },
      { do: "Run the Python example to see salted PBKDF2 and the search-space numbers.", see: "Same password, different hash each run." },
      { do: "Write a one-page <b>strong-password guide for parents</b> in Tamil or English (passphrase, manager, MFA, never share OTP).", see: "A guide you can share at home." }
    ],
    example: { outputLabel: "Output (the last two lines change every run — that's the random salt)", title: "Cracking weak hashes, and storing passwords properly", code: "import hashlib, os\n\n# 1) Weak storage: plain MD5, no salt\nusers = {\"arun\": \"123456\", \"divya\": \"divya@2007\", \"karthik\": \"Chennai#Rain42!\"}\nstored = {u: hashlib.md5(p.encode()).hexdigest() for u, p in users.items()}\n\n# 2) Attacker tries a small wordlist of common passwords\nwordlist = [\"password\", \"123456\", \"qwerty\", \"india123\", \"divya@2007\", \"admin\"]\nlookup = {hashlib.md5(w.encode()).hexdigest(): w for w in wordlist}\nfor u, h in stored.items():\n    print(f\"{u:8} {h}  ->\", lookup.get(h, \"not cracked\"))\n\n# 3) Search space: why length beats tricks\nfor name, chars, n in [(\"6 digits\", 10, 6), (\"8 lowercase\", 26, 8), (\"12 mixed+symbols\", 94, 12)]:\n    print(f\"{name:17} {chars**n:.2e} guesses\")\n\n# 4) Good storage: random salt + slow PBKDF2\nfor _ in range(2):\n    salt = os.urandom(16)\n    h = hashlib.pbkdf2_hmac(\"sha256\", b\"123456\", salt, 600_000)\n    print(\"PBKDF2 same password, new salt:\", h.hex()[:24], \"...\")",
      output: "arun     e10adc3949ba59abbe56e057f20f883e  -> 123456\ndivya    5e6822d4f5f23882afbd718a4c60a354  -> divya@2007\nkarthik  69aa3d397d84e3ef183ff1f589f7e907  -> not cracked\n6 digits          1.00e+06 guesses\n8 lowercase       2.09e+11 guesses\n12 mixed+symbols  4.76e+23 guesses\nPBKDF2 same password, new salt: fc59299908d8b94562c45664 ...\nPBKDF2 same password, new salt: fbb1c8f07779c11adf7e3cd7 ...",
      note: "Divya's password had a symbol and a number — but name + year is the first thing attackers try. Karthik's long passphrase wasn't in the list. Notice PBKDF2 takes a moment to run: that slowness is the protection." },
    mistakes: [["john: No password hashes loaded", "Wrong format — use --format=raw-md5 and make sure each line is just the hash (no spaces, no filename)."],
      ["echo adds a newline and the hash changes", "Use echo -n."],
      ["rockyou.txt not found", "It's gzipped on Kali — run the gunzip step first."],
      ["Using real passwords of classmates", "Never. Only sample passwords you made up."]],
    practice: "Extend the Python example: add a 'login check' function that takes username + password, recomputes PBKDF2 with the <b>stored salt</b> and compares. Store salt and hash together (e.g. as hex). Test a correct and a wrong password.",
    quiz: [
      { q: "Why are short passwords cracked quickly?", o: ["They are encrypted", "Few combinations, and they appear in wordlists", "They use symbols", "Websites share them"], a: 1, why: "Small search space." },
      { q: "What does a salt do?", o: ["Makes the hash shorter", "Makes the same password hash differently for each user", "Encrypts the database", "Speeds up login"], a: 1, why: "Defeats lookup tables." },
      { q: "Which is NOT good for storing passwords?", o: ["bcrypt", "Argon2", "Plain MD5", "PBKDF2 with salt"], a: 2, why: "Too fast, no salt." },
      { q: "Best everyday protection for your email?", o: ["Same strong password everywhere", "Unique passphrase + MFA", "Writing it on the monitor", "Sharing OTP with a friend"], a: 1, why: "Unique + second factor." },
      { q: "A hash can be…", o: ["Decrypted with a key", "Only guessed by trying inputs", "Read directly", "Converted back with base64"], a: 1, why: "One-way function." }
    ],
    links: [["OWASP — Password Storage Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"], ["John the Ripper", "https://www.openwall.com/john/"], ["Stay Safe Online (MeitY / ISEA)", "https://www.staysafeonline.in/"]]
  });

  // 7.3 Pentest report
  LK.add("cyber", 6, 2, {
    hero: { icon: "📝", color: C.p, line: "A test nobody understands fixes nothing. Turn your findings into a report that a principal can read in one minute and an admin can act on.",
      learn: ["Two audiences: managers & technical staff", "Report structure", "Writing a finding", "Evidence & screenshots", "Risk ratings & recommendations", "Executive summary in plain words"] },
    tools: ["Greenbone Community Edition", "Nmap", "Metasploit Framework"],
    explain: [
      "A penetration test ends with a <b>report</b> — it is the real product. It has two audiences: <b>management</b> (principal, owner) who need risk and decisions in plain words, and <b>technical staff</b> (system admin, developers) who need exact steps to reproduce and fix.",
      "Standard structure: cover &amp; confidentiality note → <b>executive summary</b> → scope &amp; method → <b>findings</b> (most severe first) → recommendations &amp; roadmap → appendix (tool output).",
      "Each <b>finding</b> has: title, severity (CVSS + context), affected host/port, description, <b>evidence</b> (screenshot or output), impact (what an attacker could do), and <b>recommendation</b> (exact fix).",
      "The <b>executive summary</b> is 5–8 lines with no jargon: what we tested, the overall risk, the top 3 problems in everyday words, and what to do first. Write it last.",
      "Reports contain sensitive information. Mark them confidential, share only with the client, and never post screenshots publicly."
    ],
    concepts: cards([
      ["👔", "Executive summary", "Plain-English overview for managers.", "p"],
      ["🎯", "Scope", "Exactly what was tested and when.", "b"],
      ["🔍", "Finding", "One problem with evidence and fix.", "r"],
      ["📸", "Evidence", "Screenshot/output that proves it.", "o"],
      ["⚠️", "Impact", "What an attacker could do.", "k"],
      ["🩹", "Recommendation", "Specific, actionable fix.", "g"],
      ["🗺️", "Roadmap", "Fix order: now / 30 days / 90 days.", "t"],
      ["🔒", "Confidential", "Share only with the client.", "n"]
    ]),
    visuals: [
      { title: "📚 Report structure", html: layers([["1. Cover & confidentiality", "client, dates, version, 'CONFIDENTIAL'", "n"], ["2. Executive summary", "5–8 lines, no jargon — for the principal", "p"], ["3. Scope & method", "hosts, dates, tools, rules of engagement", "b"], ["4. Findings", "Critical → Low, each with evidence and fix", "r"], ["5. Recommendations & roadmap", "now · 30 days · 90 days", "g"], ["6. Appendix", "raw Nmap / Greenbone output", "o"]]) },
      { title: "🔍 Anatomy of one finding", html: `<div class="lk-finding"><div class="hd"><b>F-01 · vsftpd 2.3.4 backdoor gives root access</b><span>Critical · 9.8</span></div>
        <dl><dt>Host</dt><dd>192.168.56.101 · 21/tcp (FTP)</dd><dt>Description</dt><dd>The FTP server runs vsftpd 2.3.4, a version with a known backdoor (CVE-2011-2523).</dd>
        <dt>Evidence</dt><dd><code>[+] UID: uid=0(root) gid=0(root)</code> — screenshot fig. 3</dd><dt>Impact</dt><dd>Anyone on the network can take full control of the server, read or delete all data.</dd>
        <dt>Recommendation</dt><dd>Remove vsftpd 2.3.4 immediately; if FTP is needed, install a current version or use SFTP. Re-scan to confirm.</dd></dl></div>` },
      { title: "🗺️ Remediation roadmap", html: timeline([["Now (24 h)", "Critical: remove vsftpd backdoor, disable rlogin/rexec/rsh (512–514)", "r"], ["30 days", "High: update Samba, PHP, disable Telnet & plain FTP", "o"], ["90 days", "Medium/Low: hide banners, logging & alerts (Wazuh), staff training", "g"]]) },
      { after: "steps", title: "🎮 Manager or technician?", html: game("classify", { title: "Which section is this sentence written for?", options: ["Executive summary", "Technical finding"],
        items: [["Our main server can be fully taken over by anyone on the network; fix within 24 hours.", "Executive summary"], ["Run: sudo apt purge vsftpd and install vsftpd 3.0.5 from the repository.", "Technical finding"], ["Overall risk is HIGH, mainly due to outdated software.", "Executive summary"], ["Port 513/tcp rlogin accepts connections without a password from 192.168.56.0/24.", "Technical finding"]] }) }
    ],
    facts: ["Many professional testers say they spend almost as much time writing reports as testing.",
      "CERT-In empanels security auditing organisations in India; government departments must use empanelled auditors for security audits.",
      "A good recommendation is SMART: specific, measurable, achievable, relevant, time-bound — 'update to version X within 7 days', not 'improve security'."],
    terms: [["Executive summary", "short non-technical overview", "👔"], ["Finding", "one documented issue", "🔍"], ["Evidence", "proof of the issue", "📸"], ["Impact", "consequence if exploited", "⚠️"],
      ["Likelihood", "how probable an attack is", "🎲"], ["Risk", "impact × likelihood", "⚖️"], ["Remediation", "the fix", "🩹"], ["Retest", "checking fixes later", "🔁"], ["NDA", "non-disclosure agreement", "🤐"]],
    steps: [
      { do: "Collect your evidence from Units 3–7: Nmap -sV output, Greenbone report, Metasploit proof screenshot, cracked-hash result.", see: "One folder with all files named by date." },
      { do: "Write the <b>scope &amp; method</b> section: hosts, dates, tools, and the lab rules you followed.", see: "Half a page." },
      { do: "Write <b>5 findings</b> using the finding layout above (most severe first). Add CVSS from your Unit 5 work.", see: "Five finding cards, each with a screenshot." },
      { do: "Build the <b>roadmap</b>: what to fix now, in 30 days, in 90 days.", see: "A three-row table or timeline." },
      { do: "Last: write the 5–8 line <b>executive summary for the principal</b> — no port numbers, no CVE IDs.", see: "Something your principal could read in one minute." },
      { do: "Swap reports with another team and review: could a non-technical person understand the summary? Could an admin fix each finding?", see: "Peer feedback written on the report." }
    ],
    example: { run: false, outputLabel: "Example executive summary", title: "One minute for the principal", code: "EXECUTIVE SUMMARY — Lab server security test, Dec 2026",
      output: "We tested one lab server (with permission) on 15–17 Dec 2026.\nOverall risk: HIGH.\n\nTop problems:\n1. Very old file-sharing software lets anyone on the network take full control. (Critical)\n2. Old remote-login services accept users without proper passwords. (Critical)\n3. Several passwords could be guessed in seconds. (High)\n\nWhat to do: remove the old software and services within 24 hours, update the\nrest within 30 days, and turn on monitoring. A re-test is recommended after fixes.",
      note: "No jargon, a clear risk level, three problems in everyday words, and a deadline. Technical detail lives in the findings section." },
    mistakes: [["Pasting raw tool output as 'findings'", "Explain each issue in words; put raw output in the appendix."],
      ["Vague recommendations ('improve security')", "Be exact: what, where, by when."],
      ["Jargon in the executive summary", "No CVEs, ports or tool names there — test it on a non-technical friend."],
      ["Sharing the report on WhatsApp groups", "It's confidential — it's a map for attackers."]],
    practice: "Produce your team's complete <b>lab pentest report</b> (PDF, 6–10 pages) following the structure above. Include at least 5 findings with CVSS, evidence and fixes, a roadmap, and the executive summary. Present the summary to the class in 2 minutes.",
    quiz: [
      { q: "Who reads the executive summary?", o: ["Only hackers", "Managers/principal — non-technical decision makers", "Nmap", "Nobody"], a: 1, why: "Plain words, decisions." },
      { q: "Which part proves a finding is real?", o: ["Impact", "Evidence", "Cover page", "Roadmap"], a: 1, why: "Screenshot / output." },
      { q: "Findings should be ordered…", o: ["Alphabetically", "Most severe first", "By IP address", "Randomly"], a: 1, why: "Readers see the worst first." },
      { q: "A good recommendation is…", o: ["'Be more careful'", "'Update Samba to the current version within 30 days and re-scan'", "'Buy antivirus'", "'Call IT'"], a: 1, why: "Specific and time-bound." },
      { q: "Why write the executive summary last?", o: ["It's least important", "You need all findings first to summarise them", "Tradition", "To save paper"], a: 1, why: "It summarises everything." }
    ],
    links: [["SANS — Writing a penetration testing report (PDF)", "https://www.sans.org/white-papers/33343/"], ["PTES — Reporting", "http://www.pentest-standard.org/index.php/Reporting"], ["CERT-In — Empanelled auditors", "https://www.cert-in.org.in"]]
  });
})();
