/* Cyber · Unit 9 — Forensics & incident response. Python example in 9.1 run and output copied (hash hex is deterministic). CERT-In 6-hour rule: directions of 28 Apr 2022, effective 27 Jun 2022. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 9.1 Digital forensics with Autopsy
  LK.add("cyber", 8, 0, {
    hero: { icon: "🔬", color: C.b, line: "Be a digital detective: recover deleted files and build a timeline — without ever changing the evidence.",
      learn: ["What digital forensics is", "Why we work on a copy", "Hashing to prove integrity", "File carving (recovering deleted data)", "Autopsy basics", "Chain of custody"] },
    tools: ["Autopsy", "Kali Linux"],
    explain: [
      "<b>Digital forensics</b> is recovering and examining evidence from computers and phones in a way that a court would accept. The golden rule: <b>never change the original</b>. You make an exact copy and work only on that.",
      "To prove the copy is identical and unchanged, you take a <b>hash</b> (SHA-256) of the original and of the copy — if the hashes match, the copy is bit-for-bit the same. You hash again after examining to prove you changed nothing.",
      "When a file is 'deleted', usually only its <b>directory entry</b> is removed; the data stays on disk until something overwrites it. <b>File carving</b> finds that leftover data by its content — exactly how deleted photos and documents are recovered.",
      "<b>Autopsy</b> is a free forensic tool (a graphical front-end to The Sleuth Kit). You add a disk image as a <b>data source</b>, and it shows files, deleted items, a timeline, browser history, pictures and more.",
      "Everything is documented in a <b>chain of custody</b>: who collected the evidence, when, and everyone who handled it. Break the chain and the evidence may be thrown out."
    ],
    concepts: cards([
      ["🔬", "Digital forensics", "Court-acceptable evidence from devices.", "b"],
      ["📀", "Disk image", "Exact copy of a drive.", "o"],
      ["🧊", "Write blocker", "Lets you read a drive but not change it.", "t"],
      ["#️⃣", "Hash (SHA-256)", "Proves the copy is identical.", "p"],
      ["🪚", "File carving", "Recover data by its content.", "g"],
      ["🕰️", "Timeline", "Order of events from file times.", "y"],
      ["🧭", "Autopsy", "Free forensic examination tool.", "r"],
      ["📝", "Chain of custody", "Who handled the evidence, when.", "k"]
    ]),
    visuals: [
      { title: "🛣️ The forensic process", html: flow([["📦", "Seize &amp; document", "n"], ["🧊", "Copy via write blocker", "o"], ["#️⃣", "Hash: original = copy", "p"], ["🔎", "Examine the COPY", "b"], ["📝", "Report &amp; chain of custody", "g"]]), caption: "You never examine the original — only a verified copy." },
      { title: "#️⃣ Why hashing proves integrity", html: layers([["Hash original", "d023bde5… (before anything)", "b"], ["Make a copy", "bit-for-bit (dd / write blocker)", "o"], ["Hash copy", "d023bde5… — matches → identical ✅", "g"], ["Hash after exam", "d023bde5… — matches → nothing changed ✅", "t"]]) },
      { title: "🪚 'Deleted' doesn't mean gone", html: vs(
        { title: "What you see", icon: "🗑️", color: C.n, points: ["File vanished from the folder", "Space marked 'free'", "Looks gone"] },
        { title: "What's on disk", icon: "🔍", color: C.g, points: ["The bytes are still there", "Until overwritten by new data", "Carving recovers them"] }) },
      { after: "steps", title: "🎮 Good forensic practice?", html: game("classify", { title: "Allowed in a real investigation?", options: ["Correct", "Mistake"],
        items: [["Hash the evidence before and after", "Correct"], ["Open and edit files on the original drive", "Mistake"], ["Work on a verified copy", "Correct"], ["Plug the suspect drive in normally and browse it", "Mistake", "That changes timestamps — always use a write blocker."], ["Write down everyone who handled the evidence", "Correct"]] }) }
    ],
    facts: ["If two different files ever produced the same SHA-256 hash it would be headline news — it has never happened, which is why hashes are trusted to prove integrity.",
      "Autopsy and The Sleuth Kit were created by Brian Carrier and are used by police and companies worldwide.",
      "In India, Section 65B of the Indian Evidence Act sets out how electronic records must be certified to be admissible in court."],
    terms: [["Forensics", "evidence recovery & analysis", "🔬"], ["Image", "exact copy of storage", "📀"], ["Write blocker", "read-only access", "🧊"], ["Hash", "integrity fingerprint", "#️⃣"],
      ["Carving", "recover by content, not name", "🪚"], ["Slack space", "unused end of a block", "📦"], ["Timeline", "events ordered by time", "🕰️"], ["Artifact", "a trace of activity", "🧩"], ["Chain of custody", "handling record", "📝"]],
    steps: [
      { do: "Run the Python example below to see the two core ideas — hashing and carving — in 20 lines.", see: "Original and copy hashes match; the 'deleted' text is recovered." },
      { do: "Install Autopsy (on Kali it's available) and start it.", cmd: "sudo apt install -y autopsy sleuthkit\nautopsy &   # or use the Autopsy GUI", see: "Autopsy opens in a browser or window; create a new case." },
      { do: "Create a <b>case</b> (name, examiner) and add a <b>data source</b> — a sample disk image provided by staff (e.g. a .dd or .E01 file).", see: "Autopsy ingests the image; progress bar for the ingest modules." },
      { do: "Explore the tree: <b>Deleted Files</b>, <b>Views → File Types → Images</b>, and <b>Web History</b>.", see: "Lists of files, including recoverable deleted ones." },
      { do: "Recover one deleted file: right-click → <b>Extract File</b>.", see: "The file is saved out of the image — recovered." },
      { do: "Open <b>Timeline</b> (top toolbar) to see activity over time.", see: "A chart of events (files created/accessed) you can zoom into." }
    ],
    example: { outputLabel: "Output (verified; hashes are deterministic)", title: "Integrity by hashing, and recovering deleted text", code: "import hashlib, re\n\n# A tiny \"disk image\": raw bytes with a file that was 'deleted'\n# (directory entry gone, but the data is still on disk until overwritten).\ndisk = bytearray(b\"\\x00\" * 64)\ndisk[16:16+22] = b\"TOPSECRET exam key=72B\"   # 'deleted' content still present\ndisk += b\"\\x00\" * 10\n\n# 1) Evidence integrity: forensics works on a COPY and proves it is identical.\noriginal = bytes(disk)\nh_before = hashlib.sha256(original).hexdigest()\ncopy = bytes(original)                      # bit-for-bit copy (like dd / a write blocker)\nh_after  = hashlib.sha256(copy).hexdigest()\nprint(\"SHA-256 (original):\", h_before[:32], \"...\")\nprint(\"SHA-256 (copy)    :\", h_after[:32], \"...\")\nprint(\"Copy is identical :\", h_before == h_after)\n\n# 2) Reading the copy must NOT change it\n_ = copy.find(b\"exam\")\nprint(\"Unchanged by read :\", hashlib.sha256(copy).hexdigest() == h_before)\n\n# 3) Simple 'carving': recover readable text from the raw bytes\nfound = re.findall(rb\"[ -~]{6,}\", copy)     # runs of printable ASCII, len >= 6\nprint(\"Recovered strings :\", [s.decode() for s in found])",
      output: 'SHA-256 (original): d023bde5a042e4d42dfc2bce63446c08 ...\nSHA-256 (copy)    : d023bde5a042e4d42dfc2bce63446c08 ...\nCopy is identical : True\nUnchanged by read : True\nRecovered strings : [\'TOPSECRET exam key=72B\']',
      note: "The matching hashes prove the copy is the evidence, untouched. The regex is a baby version of what carving tools (and the Linux 'strings' command) do on a real disk image." },
    mistakes: [["Browsing the suspect's drive 'just to look'", "That changes access times and can destroy evidence. Always image first, with a write blocker."],
      ["No hash recorded", "Without a before/after hash you can't prove you changed nothing."],
      ["Autopsy ingest is slow", "Normal for big images — let ingest modules finish; start with a small sample image."],
      ["Forgetting the chain of custody", "Document who touched the evidence and when, every time."]],
    practice: "On a sample image from staff: create a case, recover <b>two</b> deleted files, note their SHA-256 hashes, and build a short timeline of user activity. Write a one-page evidence note with the case name, your name, the hashes, and what you found.",
    quiz: [
      { q: "The golden rule of forensics is…", o: ["Work fast", "Never change the original evidence", "Delete logs", "Use Windows only"], a: 1, why: "Preserve the original." },
      { q: "Why hash the evidence?", o: ["To encrypt it", "To prove the copy is identical and unchanged", "To compress it", "To hide it"], a: 1, why: "Integrity proof." },
      { q: "A 'deleted' file can often be recovered because…", o: ["It moves to the cloud", "Only the directory entry is removed; data remains until overwritten", "It is emailed", "Files are never deleted"], a: 1, why: "Carving finds leftover data." },
      { q: "Autopsy is a front-end to…", o: ["Nmap", "The Sleuth Kit", "Metasploit", "Wireshark"], a: 1, why: "TSK by Brian Carrier." },
      { q: "A write blocker lets you…", o: ["Write but not read", "Read but not change the drive", "Delete safely", "Encrypt a drive"], a: 1, why: "Read-only access." }
    ],
    links: [["Autopsy — Official site", "https://www.autopsy.com/"], ["The Sleuth Kit", "https://www.sleuthkit.org/"], ["NIST — Guide to Integrating Forensic Techniques (SP 800-86)", "https://csrc.nist.gov/pubs/sp/800/86/final"]]
  });

  // 9.2 Mobile app analysis
  LK.add("cyber", 8, 1, {
    hero: { icon: "📱", color: C.o, line: "Fake loan and fake bill apps steal SMS and contacts. Learn to look inside an APK and spot the warning signs — safely.",
      learn: ["Why malicious apps are a big problem in India", "What an APK contains", "Permissions & why they matter", "Static analysis with MobSF", "Trackers & hard-coded secrets", "Staying safe on mobile"] },
    tools: ["MobSF", "Docker Engine"],
    explain: [
      "Android apps come as <b>APK</b> files. Fake loan apps, fake electricity-bill apps and fake KYC apps are a huge problem in India — they ask for <b>SMS, contacts and storage</b> permissions, then steal messages (including OTPs) and harass people from their contact list.",
      "An APK is really a zip file containing the code (<code>classes.dex</code>), the <b>AndroidManifest.xml</b> (which lists permissions and components), resources, and a signature. Reading these <b>without running the app</b> is called <b>static analysis</b>.",
      "<b>Permissions</b> are the first clue. A torch app asking for READ_SMS and READ_CONTACTS makes no sense — that mismatch is a red flag. Look at what the app <i>does</i> versus what it <i>asks for</i>.",
      "<b>MobSF</b> (Mobile Security Framework) is a free tool that analyses an APK and produces a report: permissions, <b>trackers</b> (ad/analytics libraries), hard-coded keys, insecure network settings, and a risk score. We run it in Docker and only analyse sample APKs given by staff, in the isolated lab.",
      "Never install APKs from links in SMS, WhatsApp or random websites. Use the Play Store, check the developer and the permissions, and be very suspicious of any 'loan' or 'reward' app."
    ],
    concepts: cards([
      ["📦", "APK", "Android app package (a zip).", "o"],
      ["📜", "Manifest", "Lists permissions & components.", "b"],
      ["🔐", "Permission", "What the app may access.", "r", "READ_SMS"],
      ["🔍", "Static analysis", "Inspect without running.", "t"],
      ["🏃", "Dynamic analysis", "Watch it run in a sandbox.", "y"],
      ["📡", "Tracker", "Ad/analytics library inside the app.", "p"],
      ["🗝️", "Hard-coded secret", "API key left in the code.", "k"],
      ["🧮", "Risk score", "MobSF's overall rating.", "g"]
    ]),
    visuals: [
      { title: "📦 What's inside an APK", html: layers([["AndroidManifest.xml", "permissions + components", "b"], ["classes.dex", "the compiled code", "o"], ["res/ & assets/", "images, layouts, data", "t"], ["lib/", "native libraries (.so)", "p"], ["META-INF/", "the app's signature", "n"]]) },
      { title: "🚩 Permission red flags", html: cheat([["Torch app wants READ_SMS", "No reason — steals OTPs", "r"], ["'Loan' app wants READ_CONTACTS", "Harasses your contacts", "r"], ["Game wants RECORD_AUDIO + CAMERA always", "Spying risk", "o"], ["Wallpaper app wants ACCESSIBILITY", "Can control the phone", "r"], ["Calculator wants INSTALL_PACKAGES", "Can add more malware", "o"]]) },
      { title: "🛣️ Static analysis with MobSF", html: flow([["🐳", "Run MobSF in Docker", "b"], ["⬆️", "Upload sample APK", "o"], ["📜", "Read permissions", "p"], ["📡", "Check trackers &amp; secrets", "y"], ["🧮", "Risk score &amp; report", "g"]]) },
      { after: "steps", title: "🎮 Dangerous permission for this app?", html: game("classify", { title: "Does the permission fit the app?", options: ["Makes sense", "Red flag"],
        items: [["Camera app → CAMERA", "Makes sense"], ["Flashlight app → READ_SMS", "Red flag"], ["Maps app → LOCATION", "Makes sense"], ["Loan app → READ_CONTACTS + SEND_SMS", "Red flag"], ["Music player → RECORD_AUDIO always on", "Red flag"], ["Chat app → CONTACTS (to find friends)", "Makes sense"]] }) }
    ],
    facts: ["The Government of India and RBI repeatedly warn about illegal 'instant loan' apps; many are not registered with the RBI and use stolen contacts for blackmail.",
      "The CERT-In and police cyber cells advise: download apps only from official stores, and check the permissions before installing.",
      "MobSF also does basic dynamic analysis (running the app in an emulator), but static analysis alone already reveals most red flags."],
    terms: [["APK", "Android package", "📦"], ["Manifest", "app's declaration file", "📜"], ["dex", "compiled Android code", "🧬"], ["permission", "access the app requests", "🔐"],
      ["decompile", "turn code back to readable form", "🔁"], ["tracker", "embedded ad/analytics SDK", "📡"], ["obfuscation", "hiding code to avoid analysis", "🌫️"], ["sideloading", "installing outside the store", "📥"], ["MobSF", "mobile analysis tool", "🧰"]],
    steps: [
      { do: "On a lab PC with Docker (and internet for the first pull), run MobSF.", cmd: "docker run -d --name mobsf -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest", see: "A container ID; wait ~30 s for it to start." },
      { do: "Open <b>http://localhost:8000</b>.", see: "The MobSF upload page." },
      { do: "Upload a <b>sample APK provided by staff</b> (never a real app from an SMS link). Wait for the scan.", see: "A full report: Security Score, permissions, trackers, certificate, etc." },
      { do: "Open the <b>Permissions</b> section. List the 'dangerous' ones and judge whether they fit the app's purpose.", see: "Permissions tagged dangerous/normal with descriptions." },
      { do: "Check <b>Trackers</b> and <b>Hardcoded secrets</b> / <b>Code analysis</b>.", see: "Any ad/analytics trackers and any keys accidentally left in the code." },
      { do: "Write a short verdict: is this app's behaviour consistent with what it claims? Why / why not?", see: "A one-paragraph risk assessment with evidence from the report." }
    ],
    example: { run: false, outputLabel: "Example: manifest permissions of a fake 'torch' app", title: "Permissions that don't match the app", code: "AndroidManifest.xml (excerpt)",
      output: "<uses-permission android:name=\"android.permission.READ_SMS\"/>\n<uses-permission android:name=\"android.permission.RECEIVE_SMS\"/>\n<uses-permission android:name=\"android.permission.READ_CONTACTS\"/>\n<uses-permission android:name=\"android.permission.READ_PHONE_STATE\"/>\n<uses-permission android:name=\"android.permission.INTERNET\"/>\n<!-- …for an app that only turns on the torch -->",
      note: "A torch needs no SMS or contacts. This mismatch — plus INTERNET to send the stolen data out — is the classic signature of a data-stealing app." },
    mistakes: [["Analysing a real suspicious APK on your own phone", "Never install it. Analyse only sample APKs in MobSF, in the lab."],
      ["MobSF container won't start", "Give Docker enough memory; check the logs with docker logs mobsf."],
      ["Judging by icon/name", "Looks mean nothing — read the permissions and code."],
      ["Ignoring trackers", "Even 'normal' apps can leak data through many trackers."]],
    practice: "Analyse two sample APKs from staff (one benign, one suspicious). Make a comparison table: permissions, trackers, hard-coded secrets, risk score. Then write a <b>WhatsApp-style safety message</b> (Tamil or English) warning family about fake loan/KYC apps.",
    quiz: [
      { q: "An APK file is basically…", o: ["An image", "A zip of code, manifest and resources", "A website", "A database"], a: 1, why: "Unzip to inspect." },
      { q: "Which permission is a red flag for a torch app?", o: ["FLASHLIGHT", "READ_SMS", "VIBRATE", "SET_WALLPAPER"], a: 1, why: "No reason to read SMS." },
      { q: "Static analysis means…", o: ["Running the app", "Inspecting it without running", "Deleting it", "Encrypting it"], a: 1, why: "Read code/manifest." },
      { q: "MobSF reports all of these EXCEPT…", o: ["Permissions", "Trackers", "Your bank balance", "Hard-coded secrets"], a: 2, why: "It analyses the app, not your accounts." },
      { q: "Safest way to install apps?", o: ["Links in SMS", "Official app store, after checking permissions", "Any website", "WhatsApp forwards"], a: 1, why: "Avoid sideloading unknown APKs." }
    ],
    links: [["MobSF documentation", "https://mobsf.github.io/docs/"], ["OWASP Mobile Application Security (MAS)", "https://mas.owasp.org/"], ["RBI — Be aware of unauthorised digital lending apps", "https://www.rbi.org.in/"]]
  });

  // 9.3 Incident response & CERT-In report
  LK.add("cyber", 8, 2, {
    hero: { icon: "🚒", color: C.r, line: "When an attack happens, panic makes it worse. Follow a playbook — and know India's 6-hour reporting rule.",
      learn: ["The 6 IR phases", "A ransomware/phishing playbook", "Containment first", "Evidence without tipping off", "CERT-In 6-hour reporting", "A tabletop exercise" ] },
    tools: ["India cyber resources", "Wazuh"],
    explain: [
      "<b>Incident response (IR)</b> is the plan you follow when something bad happens — ransomware, a phishing compromise, a defaced website. A calm, written <b>playbook</b> beats panic every time.",
      "The classic phases are: <b>Preparation → Identification → Containment → Eradication → Recovery → Lessons learned</b> (the SANS PICERL model). Preparation happens before anything goes wrong; Lessons learned makes you stronger for next time.",
      "<b>Containment comes before cleaning up.</b> Isolate the affected machine (pull the network cable / disable Wi-Fi) so the problem can't spread — but think first about preserving evidence (memory, logs) before powering off.",
      "In India, <b>CERT-In</b>'s April 2022 directions require organisations to report specified cyber incidents <b>within 6 hours</b> of noticing them. Ransomware, data breaches and attacks on critical systems are on that list. Know who in your organisation reports, and keep logs (the directions also require keeping logs).",
      "You practise all this with a <b>tabletop exercise</b>: no real systems, just the team talking through 'a staff member clicked a phishing link — what do we do, step by step?' It's the cheapest, safest way to get good at IR."
    ],
    concepts: cards([
      ["🧰", "Preparation", "Plans, backups, contacts ready.", "b"],
      ["🔍", "Identification", "Confirm it's a real incident.", "o"],
      ["🧱", "Containment", "Stop it spreading.", "r"],
      ["🧹", "Eradication", "Remove the cause.", "y"],
      ["♻️", "Recovery", "Restore safely, watch closely.", "g"],
      ["📚", "Lessons learned", "Fix what let it happen.", "p"],
      ["⏱️", "6-hour rule", "CERT-In reporting deadline.", "k"],
      ["🎲", "Tabletop", "Practice talk-through, no real systems.", "t"]
    ]),
    visuals: [
      { title: "🔄 The 6 phases (PICERL)", html: cycle([["🧰", "Prepare", "b"], ["🔍", "Identify", "o"], ["🧱", "Contain", "r"], ["🧹", "Eradicate", "y"], ["♻️", "Recover", "g"], ["📚", "Learn", "p"]]) },
      { title: "📖 Phishing playbook (example)", html: timeline([["0 min", "User reports a suspicious link they clicked", "o"], ["5 min", "Disconnect that PC from the network (contain)", "r"], ["15 min", "Reset the user's passwords, check mailbox rules", "y"], ["30 min", "Preserve logs/memory; scan with the SOC (Wazuh)", "b"], ["< 6 h", "If it qualifies, report to CERT-In", "k"], ["Next day", "Lessons learned: phishing training, MFA", "g"]]) },
      { title: "⏱️ The CERT-In 6-hour rule", html: stats([["6 h", "to report specified incidents", "r"], ["2022", "directions issued (28 Apr)", "o"], ["27 Jun 2022", "came into effect", "b"], ["Logs", "must be kept (180 days, in India)", "g"]]) },
      { after: "steps", title: "🔢 Order the response", html: game("order", { title: "Ransomware just hit a lab PC", steps: ["Confirm it's really ransomware (identify)", "Isolate the PC from the network (contain)", "Preserve evidence: logs and memory", "Report to CERT-In if it qualifies", "Wipe and restore from clean backups (eradicate + recover)", "Hold a lessons-learned meeting"] }) }
    ],
    facts: ["The word used in real SOCs is 'contain, don't chase' — stopping the spread matters more than immediately catching the attacker.",
      "Good, tested <b>backups</b> are the single best defence against ransomware — you can restore instead of paying.",
      "CERT-In runs India's national incident response and also issues advisories; serious incidents involving critical infrastructure may also involve NCIIPC."],
    terms: [["Incident", "a confirmed security event", "🚨"], ["Playbook", "step-by-step response plan", "📖"], ["PICERL", "Prepare-Identify-Contain-Eradicate-Recover-Learn", "🔄"], ["Containment", "stop the spread", "🧱"],
      ["Eradication", "remove the cause", "🧹"], ["Recovery", "restore and monitor", "♻️"], ["Tabletop", "discussion-based drill", "🎲"], ["CERT-In", "India's national CERT", "🇮🇳"], ["RTO/RPO", "recovery time/point objectives", "⏱️"]],
    steps: [
      { do: "As a team, write your college's <b>contact list</b>: who declares an incident, who reports to CERT-In, who talks to management. (Preparation)", see: "A one-page 'who does what' sheet." },
      { do: "Pick a scenario: 'A staff member clicked a phishing link and entered the college email password.' Walk through <b>Identification</b>: what signs confirm it?", see: "Signs listed: unexpected logins (check Wazuh), mailbox rules, alerts." },
      { do: "<b>Containment</b>: list the immediate actions. (Disconnect, reset password, revoke sessions.)", see: "An ordered action list — spread stopped." },
      { do: "<b>Eradication &amp; Recovery</b>: remove any malware, restore from backup, force MFA, then monitor.", see: "Steps written, including 'watch the SOC for 48 h'." },
      { do: "<b>Reporting</b>: decide if it meets CERT-In's criteria and draft the report fields (what, when, systems, impact) within the 6-hour mindset.", see: "A short draft report with the key facts." },
      { do: "<b>Lessons learned</b>: what would have prevented it? (MFA, phishing training, better filtering.)", see: "Three concrete improvements for next time." }
    ],
    example: { run: false, outputLabel: "Example incident log (first entries)", title: "A calm, time-stamped incident log", code: "INCIDENT LOG — suspected phishing compromise",
      output: "10:02  User R. reports clicking a link in a 'salary revision' email and entering password.\n10:05  CONTAIN: disconnected the PC; disabled the account; revoked active sessions.\n10:12  IDENTIFY: Wazuh shows a login from a new IP at 09:58 — confirmed compromise.\n10:20  Reset password; removed a suspicious mailbox forwarding rule.\n10:35  Preserved logs and a memory capture for evidence.\n11:10  Reported to CERT-In (data of staff potentially exposed) — within 6 hours.\n14:00  Recovery: MFA enforced; monitoring continues. Lessons-learned meeting booked.",
      note: "Every action has a time. This log is your evidence, your CERT-In source, and your lessons-learned input — all at once." },
    mistakes: [["Powering off immediately", "You may lose memory evidence — contain by isolating the network first, then decide."],
      ["Cleaning before containing", "The infection keeps spreading. Contain first."],
      ["Not reporting to meet the 6-hour rule", "For qualifying incidents this is a legal requirement — know your process in advance."],
      ["Skipping lessons learned", "The same attack will simply happen again."]],
    practice: "Run a 20-minute <b>tabletop exercise</b> with your team for a ransomware scenario. Produce: the contact list, the step-by-step playbook, a sample time-stamped incident log, and a draft CERT-In report. Present your containment decision and justify the order of your actions.",
    quiz: [
      { q: "What comes first when an incident is confirmed?", o: ["Clean the system", "Contain (stop the spread)", "Write a blog post", "Reinstall Windows"], a: 1, why: "Containment limits damage." },
      { q: "The 6 IR phases are…", o: ["Scan, exploit, report, repeat, rest, relax", "Prepare, Identify, Contain, Eradicate, Recover, Learn", "Plan, buy, install, forget", "Ping, trace, route, map, log, end"], a: 1, why: "PICERL." },
      { q: "India's CERT-In reporting deadline for specified incidents is…", o: ["6 hours", "6 days", "6 weeks", "No deadline"], a: 0, why: "Since the 2022 directions." },
      { q: "Best defence against ransomware?", o: ["Paying quickly", "Tested backups", "Hiding the PC", "Turning off logs"], a: 1, why: "Restore instead of pay." },
      { q: "A tabletop exercise is…", o: ["A real attack", "A talk-through drill with no real systems", "A type of firewall", "A forensic tool"], a: 1, why: "Safe practice." }
    ],
    links: [["CERT-In — Home (reporting & advisories)", "https://www.cert-in.org.in"], ["SANS — Incident Handler's Handbook (PICERL)", "https://www.sans.org/white-papers/33901/"], ["NIST — Computer Security Incident Handling Guide (SP 800-61)", "https://csrc.nist.gov/pubs/sp/800/61/r2/final"]]
  });
})();
