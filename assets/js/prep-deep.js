/*
 * Deeper learning layer for every topic, keyed by topic id.
 *   what / why / where / how  – the four questions to understand any concept
 *   cases  – real-world incidents and applications (title, story, lesson)
 *   think  – "think like an analyst" scenarios with reasoning
 */
window.PREP_DEEP = {

"cwe-cve": {
  what: "CVE = a public ID for one specific flaw in one product. CWE = the category of mistake that caused it.",
  why: "Thousands of vulnerabilities are published every year. A shared ID lets vendors, scanners, SIEMs and analysts all talk about the exact same flaw without confusion.",
  where: "Vulnerability scanner reports (Nessus, Qualys), vendor patch notes (Microsoft Patch Tuesday), CERT-In advisories, threat-intel feeds, IDS signatures, and SOC tickets.",
  how: "A researcher reports a flaw → a CNA assigns a CVE ID → NVD adds CVSS score and CWE mapping → scanners add a check for it → you see it in your scan report and patch it.",
  cases: [
    { title: "Equifax breach, 2017", text: "Attackers exploited CVE-2017-5638 in Apache Struts on a public web portal. A patch had been available for about two months before the breach. Personal data of roughly 147 million people was exposed.", lesson: "Knowing a CVE exists isn't enough — you must know where the vulnerable software runs and patch it in time." },
    { title: "MOVEit Transfer, 2023", text: "A SQL-injection flaw (CWE-89) in the MOVEit file-transfer product, CVE-2023-34362, was mass-exploited by the Cl0p ransomware group to steal data from hundreds of organisations worldwide.", lesson: "An old, well-known weakness class (SQL injection) still causes some of the biggest breaches." },
    { title: "Log4Shell, Dec 2021", text: "CVE-2021-44228 in the Log4j Java logging library let attackers run code by sending a crafted string such as ${jndi:ldap://...} that got logged. Log4j was buried inside thousands of products.", lesson: "SOC teams had to answer 'where do we use Log4j?' — asset and software inventory is part of security." }
  ],
  think: [
    { q: "Your manager asks: 'Are we affected by CVE-2021-44228?' How do you answer?", a: "Find out which product/version it affects (NVD). Check the asset/software inventory and vulnerability-scan results for that component. Search SIEM/web logs for exploit strings like '${jndi:' to see if anyone tried. Report: affected assets, exploitation attempts seen, patch/mitigation status." },
    { q: "Two scan findings: CWE-79 on an internal wiki, CWE-89 on the public payment page. Which first and why?", a: "The CWE-89 SQL injection on the internet-facing payment page: it's exposed to everyone, the data (payments/customers) is sensitive, and SQL injection can lead to full database theft." }
  ]
},

"nmap-ports": {
  what: "Nmap is a network scanner; ports are numbered 'doors' on a host where services listen.",
  why: "You can't protect what you don't know exists. Every open port is a possible entry point — defenders scan to find them before attackers do.",
  where: "Network audits, asset discovery, firewall-rule verification, pen tests — and in your SIEM as attacker behaviour (scans in firewall logs).",
  how: "Nmap sends crafted packets (SYN, UDP, ICMP) and reads the replies: SYN/ACK = open, RST = closed, no reply = filtered. Version detection sends service-specific probes and matches the banner.",
  cases: [
    { title: "Mirai botnet, 2016", text: "Mirai malware continuously scanned the internet for IoT devices with Telnet (ports 23/2323) open and logged in with default passwords. The infected cameras and routers launched a massive DDoS that disrupted the Dyn DNS provider and many popular websites.", lesson: "An unnecessary open port plus default credentials = easy compromise at internet scale." },
    { title: "Exposed RDP and ransomware", text: "Ransomware groups routinely scan for TCP 3389 (RDP) open to the internet and brute-force or reuse stolen passwords to get in.", lesson: "Regularly scan your own public IP range; nothing like RDP or SMB should be directly exposed." },
    { title: "College lab application", text: "Running 'nmap -sn' on the lab subnet shows every live device — you may find an unknown Wi-Fi router or an old printer with Telnet open that nobody remembered.", lesson: "Discovery scans find shadow IT and forgotten devices." }
  ],
  think: [
    { q: "Firewall logs show 203.0.113.50 hitting ports 21, 22, 23, 80, 443, 445, 3389 on your server within 10 seconds. What's happening and what do you do?", a: "It's a port scan (reconnaissance, MITRE T1046). Check the IP's reputation, check if any connection was allowed/successful, look for follow-up activity (login attempts, exploits). Block the IP if policy allows, and confirm only intended ports are exposed. Usually low severity alone — high if followed by exploitation." },
    { q: "Nmap shows port 445 open on a web server facing the internet. Why is that worrying?", a: "SMB shouldn't be internet-facing — it has a history of critical wormable flaws (EternalBlue/WannaCry). Ask why it's open, close it at the firewall, and check logs for access attempts." }
  ]
},

"tcp-udp": {
  what: "The two main Layer-4 protocols: TCP guarantees delivery with a handshake; UDP just sends.",
  why: "Every log line has a protocol and port. Understanding how TCP/UDP behave lets you tell normal traffic from scans, floods and tunnels.",
  where: "Firewall logs, packet captures (Wireshark), IDS alerts, NetFlow data, NOC bandwidth graphs.",
  how: "TCP: SYN → SYN-ACK → ACK, then numbered segments with acknowledgements. UDP: a single datagram with source/destination port — no setup, no acknowledgement, easy to spoof.",
  cases: [
    { title: "GitHub DDoS, 2018", text: "GitHub was hit by about 1.35 Tbps of traffic using memcached servers (UDP port 11211) as amplifiers: small spoofed UDP requests produced huge responses aimed at GitHub.", lesson: "UDP's lack of a handshake allows source spoofing, which makes amplification attacks possible." },
    { title: "SYN floods against websites", text: "Attackers send millions of SYNs without completing the handshake to exhaust a server's connection table; SYN cookies and DDoS-protection services defend against it.", lesson: "Many SYNs with few completed connections in NetFlow = possible SYN flood." },
    { title: "DNS tunnelling", text: "Malware sometimes hides data inside DNS queries (UDP 53) to bypass firewalls, because DNS is almost always allowed out.", lesson: "Unusually long or very frequent DNS queries to one domain deserve a look." }
  ],
  think: [
    { q: "NOC sees a sudden spike of inbound UDP traffic from thousands of IPs, all with source port 123. What is it?", a: "Port 123 is NTP. Thousands of sources replying from port 123 suggests an NTP amplification DDoS reflected off public NTP servers. Inform the SOC, engage the ISP/DDoS provider for upstream filtering, and confirm which service is targeted." },
    { q: "Why might an attacker prefer TCP for stealing files but UDP for a DDoS?", a: "Exfiltration needs reliable, complete delivery — TCP. A DDoS only needs volume and benefits from spoofed sources and amplification — UDP." }
  ]
},

"siem-soc": {
  what: "SIEM = the central log brain. SOC = the people and processes using it 24×7. Managed SOC = the same, delivered as a service.",
  why: "A mid-size company produces millions of log events a day. No human can read them all; the SIEM correlates them into a few hundred alerts that analysts can actually handle.",
  where: "Banks, hospitals, IT companies, government — and especially MSSPs, where one SOC monitors many client companies.",
  how: "Agents/syslog send logs → SIEM parses fields (time, user, IP, action) → rules correlate events (e.g. failures then success) → alert with severity → analyst triages → ticket → response.",
  cases: [
    { title: "Target breach, 2013", text: "Attackers entered Target's network using credentials stolen from an HVAC (air-conditioning) vendor and installed card-stealing malware on point-of-sale systems. Security tools did raise alerts, but they weren't acted upon in time; around 40 million payment cards were affected.", lesson: "Tools are not enough — alerts must be triaged and escalated properly. This is exactly the L1 analyst's job." },
    { title: "Managed SOC for a small business", text: "A 200-employee firm can't hire 10 analysts for 24×7 shifts. It pays an MSSP, whose shared SOC monitors its firewall, Microsoft 365 and endpoints and calls them only when something is real.", lesson: "This is why managed-SOC companies hire many freshers — they serve many clients." },
    { title: "Indian banking", text: "Regulators expect banks to run security operations with continuous monitoring, so large Indian banks operate their own SOCs or outsource them.", lesson: "Compliance requirements are a major driver of SOC jobs." }
  ],
  think: [
    { q: "Your SIEM suddenly shows zero logs from the main firewall for the past 2 hours. Is that a SOC issue or a NOC issue?", a: "Both. It might be a log-forwarding/network fault (NOC), but losing visibility is a security risk, and an attacker could have disabled logging (SOC). Raise it immediately, check the firewall's health and syslog configuration, and note the blind window in the shift report." },
    { q: "You have 300 alerts in your queue at shift start. How do you prioritise?", a: "By severity and asset criticality first (critical alerts, privileged accounts, servers holding sensitive data), then by SLA time remaining. Group duplicate alerts from the same source. Don't just work oldest-first." }
  ]
},

"analyst-levels": {
  what: "A tiered SOC structure: L1 triages, L2 investigates and responds, L3 hunts and engineers detections.",
  why: "Tiering lets many alerts be handled quickly by L1 while experts focus on serious incidents. It also gives freshers a clear career path.",
  where: "Every in-house and managed SOC. Job titles vary: 'SOC Analyst L1', 'Security Monitoring Analyst', 'Tier 1 Analyst'.",
  how: "Alert → L1 triage (enrich, verdict, document) → if real, escalate to L2 with evidence → L2 contains and investigates → L3 is called for complex cases, malware analysis, or new detections.",
  cases: [
    { title: "A day in an L1's shift", text: "Shift handover → check the alert queue and SLA timers → triage ~30–60 alerts (mostly false positives such as an admin running scripts, or a user mistyping a password) → escalate 1–2 real ones → write the handover notes.", lesson: "Speed, consistency and clear notes matter more than knowing every advanced tool." },
    { title: "Good vs bad escalation note", text: "Bad: 'Suspicious login, please check.' Good: '10:42 IST — 37 failed logins (4625, type 10/RDP) on SRV-FIN-01 for user 'administrator' from 45.x.x.x (AbuseIPDB 100% malicious, Russia). 1 success (4624) at 10:47. IP blocked at firewall 10:55. Escalating as Critical — possible compromise.'", lesson: "Good notes save L2 minutes — minutes matter during an attack." }
  ],
  think: [
    { q: "An alert says 'User logged in from Chennai at 09:00 and from Germany at 09:20'. True or false positive?", a: "This is 'impossible travel'. Check whether the user uses a VPN or cloud proxy (a common false positive), whether the device is known, and whether MFA succeeded. If there's no VPN and the device is unknown, treat it as a likely account compromise → escalate, and suggest revoking sessions and resetting the password." },
    { q: "The same false-positive alert fires 50 times a day from the backup server. What do you do?", a: "Document the evidence that it's benign (backup schedule, service account), and raise a tuning request with L2/engineering to add a narrow exception (that host + that account + that action) — not to disable the rule." }
  ]
},

"soar": {
  what: "A platform that connects security tools and runs automated playbooks.",
  why: "Analysts repeat the same lookups hundreds of times a day. Automating them cuts response time from minutes to seconds and reduces fatigue and mistakes.",
  where: "Mature SOCs and MSSPs with high alert volume — phishing handling, IP enrichment, user disabling, ticket creation.",
  how: "Trigger (SIEM alert/email) → playbook steps call APIs (VirusTotal, firewall, EDR, Active Directory, ServiceNow) → decision branches → automatic action or a 'human approval' step.",
  cases: [
    { title: "Phishing mailbox automation", text: "Large organisations receive hundreds of user-reported phishing emails a week. A SOAR playbook parses each one, checks links and attachments, auto-closes the clean ones and auto-purges confirmed malicious emails from all inboxes.", lesson: "Analysts only review the uncertain cases." },
    { title: "Automatic containment", text: "When EDR flags ransomware behaviour with high confidence, a playbook can isolate the host and disable the user's account within seconds — before a human even opens the alert.", lesson: "For fast-moving threats, automation stops the spread." }
  ],
  think: [
    { q: "Should SOAR automatically block every IP that triggers an alert?", a: "No. Auto-blocking can cause outages if it hits a partner's IP, a cloud service or a false positive. Automate low-risk, high-confidence actions (enrichment, blocking known-malicious IPs from threat-intel) and keep a human approval step for disruptive ones (disabling the CEO's account, blocking a whole subnet)." },
    { q: "Which L1 task would you automate first?", a: "Alert enrichment — IP/hash/domain reputation, asset owner, user details. It happens on every alert, it's identical each time, and it carries zero risk." }
  ]
},

"edr-xdr": {
  what: "EDR = deep visibility and response on each endpoint. XDR = correlation across endpoint, network, email, cloud and identity.",
  why: "Modern attacks use legitimate tools (PowerShell, RDP) and fileless techniques that signature antivirus misses. EDR records behaviour so it can be detected and investigated.",
  where: "Every laptop and server in corporate environments; the EDR console is one of the L1's main screens.",
  how: "Agent hooks into the OS → streams telemetry (processes, command lines, network, files) → cloud analytics and rules flag suspicious chains → analyst sees the process tree and clicks 'isolate', 'kill' or 'quarantine'.",
  cases: [
    { title: "WannaCry, 2017", text: "The ransomware worm spread through SMBv1 (EternalBlue) and hit organisations worldwide, including hospitals in the UK's NHS. Unpatched machines and network-wide SMB access allowed rapid spread.", lesson: "Fast host isolation plus patching stops worm-style spread; EDR gives you the isolate button." },
    { title: "3CX supply-chain attack, 2023", text: "A trojanised version of the legitimate, signed 3CX desktop phone app was distributed to customers. Several EDR products flagged its unusual behaviour even though the software was 'trusted'.", lesson: "Behaviour-based detection catches what a signed, trusted file would hide from signature AV." },
    { title: "CrowdStrike outage, July 2024", text: "A faulty content update to CrowdStrike's Falcon sensor crashed about 8.5 million Windows machines, disrupting airlines, banks and hospitals worldwide.", lesson: "Security agents run with deep OS privileges — their updates need staged rollout. Also a great SOC + NOC overlap example." }
  ],
  think: [
    { q: "EDR shows: outlook.exe → winword.exe → powershell.exe -enc <long base64> → connects to an unknown IP. Explain.", a: "A user likely opened a malicious Word attachment from email, and its macro launched encoded PowerShell (T1059.001) to download a payload or reach a C2 server. Isolate the host, decode the base64 (CyberChef), check the IP's reputation, find other recipients of the email, and escalate." },
    { q: "Antivirus says 'clean' but EDR raises an alert. Who do you trust?", a: "Investigate the EDR alert. A 'clean' AV verdict only means no known signature matched; EDR is reporting suspicious behaviour, which matters more for new or fileless threats." }
  ]
},

"ids-ips": {
  what: "Systems that inspect network (or host) activity for attack patterns — IDS alerts, IPS blocks.",
  why: "Firewalls allow traffic on approved ports, but attacks travel inside allowed traffic (e.g. an exploit inside HTTPS on 443). IDS/IPS looks at the content.",
  where: "At the network perimeter, between network zones, in front of data centres, built into next-generation firewalls, and on hosts (HIDS).",
  how: "Traffic is reassembled and compared against signatures (byte patterns, protocol anomalies) and baselines. A match produces an alert with the signature ID, source/destination and a packet sample; an IPS also drops the packet.",
  cases: [
    { title: "Log4Shell signatures", text: "Within hours of Log4Shell becoming public, IDS/IPS vendors and the Snort/Suricata communities released signatures matching '${jndi:' strings in HTTP traffic, letting organisations block exploitation while they patched.", lesson: "IPS gives 'virtual patching' — a time-buying measure, not a replacement for patching." },
    { title: "IPS false positive outage", text: "A common real-world problem: a new IPS signature in block mode matches legitimate application traffic, and a business app stops working until the NOC/SOC finds and tunes it.", lesson: "New rules usually start in alert-only mode before being switched to block." }
  ],
  think: [
    { q: "The IDS alerts on an SQL-injection attempt against your web server. The server returned HTTP 404. Should you panic?", a: "Not necessarily — the 404 suggests the page didn't exist, so the attempt probably failed. Check other requests from the same IP: did any return 200 with a large response? Review web and database logs. It's likely automated scanning — block the source and close as an attempted (not successful) attack." },
    { q: "Why can't an IDS see attacks inside HTTPS traffic?", a: "The payload is encrypted. You need TLS inspection on a proxy/NGFW, IDS on the decrypted segment, or host-based detection on the server where traffic is already decrypted." }
  ]
},

"mitre": {
  what: "A shared dictionary of how real attackers operate, step by step.",
  why: "It turns vague alerts into a story ('Initial Access via phishing → Execution via PowerShell → Credential Access') and shows which steps your SOC can or cannot detect.",
  where: "SIEM alert tags (Wazuh shows MITRE IDs on alerts), threat-intel reports, red-team/blue-team exercises, detection-coverage dashboards, incident reports.",
  how: "Take each alert or observed action → find the matching technique ID → place it under its tactic → read the ATT&CK page for detection ideas and related techniques to hunt for next.",
  cases: [
    { title: "Colonial Pipeline, 2021", text: "The DarkSide ransomware group got in using a compromised password for a VPN account that didn't use MFA (T1078 Valid Accounts). The company shut down a major US fuel pipeline for several days as a precaution.", lesson: "One weak identity control at Initial Access led to a huge Impact (T1486). MFA breaks the chain early." },
    { title: "Detection-gap analysis", text: "A SOC maps all its SIEM rules onto the ATT&CK matrix and finds it has many rules for Initial Access but almost none for Lateral Movement — so it prioritises writing detections for RDP/SMB movement between workstations.", lesson: "ATT&CK is a planning tool, not just theory." }
  ],
  think: [
    { q: "Map this incident to tactics: phishing email → macro runs PowerShell → creates a scheduled task → dumps passwords with Mimikatz → RDPs to file server → encrypts files.", a: "Initial Access (T1566 Phishing) → Execution (T1059.001 PowerShell) → Persistence (T1053 Scheduled Task) → Credential Access (T1003 Credential Dumping) → Lateral Movement (T1021.001 RDP) → Impact (T1486 Data Encrypted)." },
    { q: "Where in that chain is the best place to stop the attacker, and why?", a: "As early as possible — email filtering and user awareness at Initial Access, or blocking Office macros and alerting on Office spawning PowerShell at Execution. The later you catch it, the more damage has been done." }
  ]
},

"custom-rules": {
  what: "Detection logic you write yourself for your environment's specific risks.",
  why: "Default rules don't know your business — your crown-jewel servers, your normal working hours, your service accounts. Custom rules close those gaps and cut noise.",
  where: "SIEM correlation rules (Wazuh, Splunk, Sentinel), EDR custom IOCs, IDS signatures, YARA rules for malware hunting, Sigma rules shared by the community.",
  how: "Define a use case → find which log shows it and its exact fields → write the condition (match + threshold + time window) → test on sample logs → deploy in alert-only mode → tune → document with a MITRE ID and a playbook link.",
  cases: [
    { title: "Ransomware early warning", text: "Many ransomware strains run 'vssadmin delete shadows /all /quiet' to delete Windows backups before encrypting. A custom rule on process-creation logs (4688/Sysmon 1) for this command line gives a high-fidelity early alert.", lesson: "Detect the attacker's preparation step, not just the final damage." },
    { title: "Business-hours rule", text: "A college or company creates a rule: 'admin login to the exam-results or finance server between 10 PM and 6 AM' → high alert.", lesson: "Context only your organisation knows makes the best rules." },
    { title: "Tuning example", text: "A vulnerability scanner triggers 'port scan detected' every Sunday. Instead of disabling the rule, add an exception for the scanner's IP during its scheduled window.", lesson: "Narrow exceptions keep detection intact." }
  ],
  think: [
    { q: "Write the logic (in plain English) for: 'detect a new user added to Domain Admins'.", a: "Source: Windows Security logs from domain controllers. Condition: Event ID 4728 (or 4732/4756) where the group name = 'Domain Admins'. Severity: high. Add context: who made the change, from which host, and whether a change ticket exists. MITRE: T1098 Account Manipulation." },
    { q: "Your new rule fired 2,000 times on day one. What went wrong and what next?", a: "The condition is too broad or the threshold too low. Review a sample of hits, identify the benign patterns, tighten the condition or add exceptions, and re-test in alert-only mode before trusting it." }
  ]
},

"wazuh": {
  what: "An open-source platform that gives you SIEM, HIDS, FIM, vulnerability detection and compliance in one stack.",
  why: "It's free, widely used by MSSPs and small and mid-sized organisations, and teaches the same concepts as commercial SIEMs — a perfect first hands-on tool.",
  where: "Managed SOCs serving SMB clients, colleges, startups, labs, and organisations that need PCI DSS/compliance monitoring on a budget.",
  how: "Install agents on endpoints → they collect logs and run checks → send to the manager on 1514 → decoders extract fields, rules assign levels → alerts are stored in the indexer → you search and visualise them on the dashboard; active response can act automatically.",
  cases: [
    { title: "Web defacement detection", text: "FIM on /var/www/html alerts the moment index.html changes outside a deployment window — catching a defacement or web shell upload within minutes.", lesson: "FIM on high-value folders is cheap and effective." },
    { title: "SSH brute force auto-block", text: "A server exposed to the internet gets thousands of SSH attempts per day. Wazuh rule + active response 'firewall-drop' blocks each attacking IP for a set time automatically.", lesson: "Automated response reduces noise and risk." },
    { title: "Compliance reporting", text: "An MSSP uses Wazuh SCA results to show a client which servers fail CIS benchmark checks (e.g. password policy, SSH root login allowed).", lesson: "Security tools also produce evidence for auditors." }
  ],
  think: [
    { q: "Wazuh shows a level-12 alert: 'File added to the system' in C:\\Windows\\System32 on a finance PC at 2 AM. What do you check?", a: "File name, hash and who/which process created it; check the hash on VirusTotal; see whether a Windows update or software install ran at that time; check other alerts on that host around 2 AM (logins, new services). If unexplained → isolate and escalate." },
    { q: "Half of your Wazuh agents went 'Disconnected' at the same moment. SOC or NOC problem?", a: "Likely NOC first: a network change, firewall rule or manager outage affecting port 1514 — check the manager's health and the network path. But confirm it isn't a deliberate mass agent stop, which would be a serious security incident." }
  ]
},

"cvss": {
  what: "A standard 0–10 score plus a vector string describing how bad a vulnerability is.",
  why: "Teams can't patch everything at once. CVSS gives a common, explainable starting point for prioritisation and patch SLAs (e.g. Critical in 7 days, High in 30).",
  where: "NVD entries, Nessus/Qualys reports, vendor advisories, vulnerability-management dashboards, patch policies.",
  how: "Analysts set each base metric (AV, AC, PR, UI, S, C, I, A); a FIRST formula turns them into a score. The environmental group lets an organisation adjust for its own context.",
  cases: [
    { title: "Heartbleed, 2014", text: "CVE-2014-0160 in OpenSSL leaked server memory (including private keys and passwords). Under the older CVSS v2 it scored only 5.0 (Medium), yet it affected a huge share of HTTPS servers and caused a global patching effort.", lesson: "The score is not the whole story — exposure and real-world exploitation matter." },
    { title: "Patch SLA in practice", text: "Many organisations set policies like: Critical (9.0+) patched in 7–15 days, High in 30 days, Medium in 90 days — with faster timelines if the CVE is on CISA's Known Exploited list.", lesson: "CVSS feeds directly into business processes." }
  ],
  think: [
    { q: "Decode CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H and explain the risk.", a: "Local access needed, low complexity, low privileges needed, no user interaction, full CIA impact — a local privilege-escalation bug (scores about 7.8 High). Not exploitable remotely on its own, but very useful to an attacker who has already got a foothold." },
    { q: "Vulnerability A: 9.8 on an isolated test VM. Vulnerability B: 7.5 on the internet-facing student portal, actively exploited. Which first?", a: "B. It's exposed, actively exploited and protects real student data. A should still be fixed, but its isolation lowers the real risk." }
  ]
},

"dlp": {
  what: "Controls that find sensitive data and stop it leaving through unauthorised channels.",
  why: "Data breaches cost money, reputation and legal penalties (India's DPDP Act). Many leaks are accidental — a wrong email recipient, an upload to a personal drive.",
  where: "Email gateways, endpoints (USB, print, clipboard), web proxies, Microsoft 365/Google Workspace, cloud storage and SaaS apps — increasingly generative-AI websites too.",
  how: "Classify data (labels, patterns, fingerprints) → define policies (e.g. 'Aadhaar numbers can't go to external email') → monitor channels → match → warn/block/encrypt → log an alert for the SOC.",
  cases: [
    { title: "Source code pasted into ChatGPT, 2023", text: "Samsung engineers reportedly pasted confidential source code and meeting notes into ChatGPT. The company then restricted employee use of generative-AI tools.", lesson: "New channels like AI chatbots need DLP policies too." },
    { title: "Wrong-recipient email", text: "An HR employee types the wrong name in autocomplete and almost sends an entire salary spreadsheet to an external address; email DLP detects the PAN/bank-account patterns and asks for confirmation.", lesson: "Most DLP wins prevent honest mistakes." }
  ],
  think: [
    { q: "DLP alert: an employee who resigned last week copied 4 GB to a USB drive yesterday. What do you do?", a: "High priority — a classic insider-risk pattern. Check which files (customer data? source code?), whether USB use is allowed for their role, and any other exfiltration attempts (personal email, cloud uploads). Escalate per policy to L2/HR/the data owner, preserve evidence, and don't confront the user yourself." },
    { q: "Why is DLP hard with encrypted (HTTPS) traffic?", a: "Network DLP can't read encrypted content unless TLS is inspected at a proxy. That's why endpoint DLP (inspecting on the device) and cloud/API-based DLP are used alongside it." }
  ]
},

"nessus": {
  what: "An automated vulnerability scanner that checks systems against tens of thousands of known issues.",
  why: "Attackers scan for unpatched systems constantly; scanning your own network first lets you fix weaknesses before they're exploited, and proves compliance.",
  where: "Monthly/weekly scans of servers and workstations, pre-deployment checks, PCI DSS quarterly scans, after major vulnerabilities are announced.",
  how: "Discover live hosts → detect open ports and services → run matching plugins (version checks, config checks, safe exploit checks) → produce findings with CVE, CVSS, evidence and a fix.",
  cases: [
    { title: "Equifax lesson, 2017", text: "Investigations reported that Equifax's internal vulnerability scan did not identify the vulnerable Apache Struts component that attackers exploited.", lesson: "Scans only find what they can see — incomplete asset lists and non-credentialed scans leave blind spots. Always verify coverage." },
    { title: "Emergency scan after a big CVE", text: "When a critical CVE is published, teams run a targeted scan with the new plugin across all assets to get the affected-host list within hours.", lesson: "A scanner answers 'where are we exposed?' fast." }
  ],
  think: [
    { q: "Nessus reports 1,200 findings. How do you make this useful for the IT team?", a: "Filter out informational items; group by vulnerability (one patch can fix 300 findings); prioritise Critical/High on internet-facing and critical servers and anything actively exploited; assign owners and deadlines; rescan to verify." },
    { q: "A finding says 'OpenSSH version vulnerable' but the admin says it's patched. Who's right?", a: "Possibly both. Some Linux distributions backport security fixes without changing the version number, so version-based checks can produce false positives. A credentialed scan or checking the package's changelog resolves it." }
  ]
},

"threat-intel": {
  what: "Analysed information about threats — who, how, and with what indicators.",
  why: "It adds context: an IP in your logs is just a number until threat intel says 'known ransomware C2 server'. It helps prioritise, detect and block faster.",
  where: "SIEM enrichment, firewall/proxy blocklists, EDR IOC lists, daily advisories to management, threat-hunting campaigns.",
  how: "Collect feeds (commercial, open source, CERT-In, industry ISACs) → remove duplicates and validate → match against your logs → act (block, hunt, alert) → share what you learn (STIX/TAXII, MISP).",
  cases: [
    { title: "CERT-In advisories", text: "CERT-In regularly publishes vulnerability notes and advisories on active campaigns targeting Indian organisations; SOCs use them to update detections and patch priorities.", lesson: "National CERTs are an important, free intel source." },
    { title: "IOC sweep", text: "A threat report lists 15 malicious domains and 4 file hashes used in a phishing campaign against banks. The SOC searches 30 days of DNS/proxy and EDR logs for them — and finds one past visit, which starts an investigation.", lesson: "Intel is useful only when it's checked against your own data." }
  ],
  think: [
    { q: "An IP in an alert has 0 reports on AbuseIPDB and is clean on VirusTotal. Is it safe?", a: "Not necessarily. 'No reports' just means no one has reported it. Attackers use fresh infrastructure. Judge the behaviour too — what was it doing, at what time, to which systems." },
    { q: "Blocking a hash vs blocking a behaviour — which lasts longer?", a: "Blocking a behaviour (TTP). Changing one byte of a file gives a new hash, but changing how the attack works is costly for the attacker — the Pyramid of Pain in practice." }
  ]
},

"alerts-logs": {
  what: "Logs are the evidence trail; alerts are rule-based signals that something in them looks wrong.",
  why: "Investigations, legal cases, compliance audits and root-cause analysis all depend on complete, accurate and well-kept logs. No logs = no visibility.",
  where: "Every system: firewalls, servers, Active Directory, applications, cloud consoles, email, VPN, EDR.",
  how: "Systems write events → forwarded centrally (agent/syslog) → stored with timestamps → parsed into fields → searched and correlated → retained for a set period (often 180 days to a year or more depending on policy and regulation).",
  cases: [
    { title: "AIIMS Delhi ransomware, 2022", text: "A ransomware attack in November 2022 disrupted AIIMS New Delhi's servers for about two weeks, forcing hospital services to fall back to manual processes.", lesson: "Logs and monitoring are critical even in non-IT sectors; recovery planning matters as much as detection." },
    { title: "Cleared logs as evidence", text: "Attackers often clear Windows logs (Event 1102) after compromise. Because the logs were already forwarded to the SIEM, investigators still had the full timeline.", lesson: "This is why logs are forwarded off the host in real time." }
  ],
  think: [
    { q: "You see 4625 × 20 for 'rahul' from one workstation, then 4740 (lockout). No 4624. What's the likely story?", a: "Could be the user forgetting a changed password, or a stale saved password in a mapped drive/app retrying automatically — very common. Check whether the source is Rahul's own PC and the timing. If the source is unusual or many accounts are affected, consider brute force or spraying." },
    { q: "A 4624 logon type 10 to a domain controller from a normal user's workstation at 1 AM. Why is that interesting?", a: "Type 10 = RDP. Normal users shouldn't RDP to domain controllers, especially at 1 AM. It could mean stolen admin credentials being used for lateral movement — high priority." }
  ]
},

"incident-response": {
  what: "The organised process from 'something's wrong' to 'fixed and lessons learned'.",
  why: "Panic causes mistakes — like wiping evidence or restoring infected backups. A practised process limits damage, downtime and legal exposure.",
  where: "Every security incident, from a single phished account to company-wide ransomware; also required by regulations (CERT-In reporting).",
  how: "Prepare (plans, contacts, tools, backups) → Detect & analyse (confirm, scope, severity) → Contain (short-term isolation) → Eradicate (remove the cause) → Recover (restore, monitor) → Lessons learned (report, improve).",
  cases: [
    { title: "Maersk and NotPetya, 2017", text: "NotPetya wiped thousands of Maersk's computers worldwide. The company rebuilt its Active Directory from a single domain controller in Ghana that happened to be offline because of a power cut.", lesson: "Offline, tested backups decide whether recovery takes days or months." },
    { title: "Containment before eradication", text: "In ransomware response, teams first isolate affected segments and disable compromised accounts, and only then clean systems — otherwise the attacker re-infects cleaned machines through the accounts they still control.", lesson: "Order of steps matters." }
  ],
  think: [
    { q: "A server is confirmed compromised. The admin wants to reboot and reinstall immediately. What's the concern?", a: "Rebooting destroys volatile evidence (memory, running processes, network connections), and reinstalling without knowing how the attacker got in means they can come straight back. Contain first (isolate), collect evidence, find the root cause, then rebuild and fix the entry point." },
    { q: "Who needs to be informed during a major incident besides the SOC?", a: "Per the IR plan: IT/NOC, management, legal/compliance (CERT-In 6-hour reporting in India), the data owners, communications/PR if public, and clients if their data is affected (especially in a managed SOC)." }
  ]
},

"playbooks-detection": {
  what: "Step-by-step guides that turn common alert types into consistent, repeatable investigations.",
  why: "They let a new L1 analyst handle a phishing or brute-force case correctly at 3 AM without guessing, and make every shift respond the same way.",
  where: "SOC wikis, SOAR platforms, ticketing templates, MSSP client run-sheets.",
  how: "Trigger → information to gather → checks with decision points (if X then Y) → containment actions allowed at L1 → escalation criteria → documentation and closure.",
  cases: [
    { title: "Twitter hack, July 2020", text: "Attackers phoned Twitter employees pretending to be IT support (vishing), obtained credentials to internal tools, and took over high-profile accounts to run a cryptocurrency scam.", lesson: "Phishing playbooks must cover phone and messaging, not just email." },
    { title: "Uber breach, 2022 — MFA fatigue", text: "An attacker with a contractor's stolen password spammed MFA push requests and then contacted the contractor on WhatsApp pretending to be Uber IT, until the contractor approved one.", lesson: "Add 'many MFA push denials, then one approval' to your account-compromise playbook." }
  ],
  think: [
    { q: "The phishing playbook says 'check if anyone clicked'. Where exactly do you look?", a: "Proxy/web-gateway logs for the URL or domain, DNS logs for lookups of the domain, email-security click-tracking reports (e.g. safe-links logs), and EDR network events on recipients' machines." },
    { q: "You confirm the user entered their password on a phishing page 2 hours ago. What actions now?", a: "Reset the password, revoke active sessions/tokens, check sign-in logs for logins from new IPs/locations since then, check mailbox rules (attackers often add forwarding rules), verify MFA settings weren't changed, and escalate as a likely account compromise." }
  ]
},

"networking": {
  what: "How data moves between devices — addressing, routing, naming and the layered models.",
  why: "Every SOC alert and every NOC ticket involves IPs, ports, DNS or routing. You can't judge whether traffic is suspicious if you don't know what normal looks like.",
  where: "Everywhere — firewall rules, SIEM fields, packet captures, troubleshooting outages, cloud network design.",
  how: "Applications hand data to TCP/UDP (ports) → IP adds source/destination addresses and routers forward it → Ethernet/Wi-Fi delivers frames using MAC addresses → the reverse happens at the receiver.",
  cases: [
    { title: "Facebook outage, October 2021", text: "A configuration change during maintenance withdrew Facebook's BGP routes, which made its DNS servers unreachable. Facebook, Instagram and WhatsApp were down for about six hours — and staff reportedly had trouble even getting into buildings because internal systems were also affected.", lesson: "Routing and DNS are single points of failure — a classic NOC-scale incident." },
    { title: "ARP spoofing in a LAN", text: "On a shared network, an attacker sends fake ARP replies claiming to be the gateway, so victims' traffic flows through the attacker (man-in-the-middle).", lesson: "Layer 2 attacks exist — switches with Dynamic ARP Inspection mitigate them." }
  ],
  think: [
    { q: "A host with IP 169.254.10.5 is raising 'cannot reach server' tickets. What's wrong?", a: "169.254.x.x is APIPA — the host failed to get an address from DHCP. Check the DHCP server, the scope (maybe it's out of addresses), the switch port/VLAN and the cable." },
    { q: "In firewall logs, an internal PC 192.168.1.25 is sending traffic to 10.0.0.0/8 hosts on port 445 every second. Concern?", a: "An ordinary workstation shouldn't be talking SMB to many internal hosts continuously — it could be worm-like spread or ransomware scanning for shares. Investigate the host with EDR and consider isolating it." }
  ]
},

"noc": {
  what: "Network Operations — keeping networks, servers and services available and performing.",
  why: "Downtime costs money and trust; for hospitals, banks and payment systems it can be critical. Security also depends on availability (A in CIA).",
  where: "ISPs, data centres, cloud providers, banks, managed-service providers — often sitting right next to the SOC, as in this role.",
  how: "Monitoring tools poll devices (ICMP/SNMP/agents) → thresholds trigger alerts (link down, CPU > 90%) → NOC engineer triages → ticket → fix or escalate to network team/vendor/ISP → update status and close.",
  cases: [
    { title: "CrowdStrike update, July 2024", text: "Millions of Windows machines crashed with blue screens after a faulty security-agent update. NOC teams worldwide had to coordinate manual recovery of servers and endpoints.", lesson: "A 'security' event can be a massive availability event — SOC and NOC must work together." },
    { title: "Bandwidth spike investigation", text: "A NOC sees the office internet link at 100% at night. Investigation finds one server uploading large amounts of data to an unknown cloud IP — it turns out to be data exfiltration, and is handed to the SOC.", lesson: "NOC anomalies can be the first sign of a security incident." }
  ],
  think: [
    { q: "Users say 'the ERP is slow'. Ping to the ERP server is fine. What else do you check?", a: "Server CPU/memory/disk usage, database performance, application service status, link utilisation and packet loss on the path, recent changes, and whether it's all users or one site. 'Ping OK' only proves basic reachability." },
    { q: "How do you prioritise: (a) one user's printer offline, (b) the main internet link down for one branch, (c) disk at 85% on a backup server?", a: "(b) first — many users affected (high impact and urgency). Then (c) — it isn't down yet, but will become an outage if ignored. Then (a) — low impact, single user." }
  ]
},

"security-basics": {
  what: "The core principles behind every security control.",
  why: "Interviewers use these to check whether you understand why controls exist, not just their names. They also help you reason about unfamiliar situations.",
  where: "Policy design, architecture reviews, explaining risk to management, and every incident report (which part of CIA was affected?).",
  how: "For any system, ask: who should access it (confidentiality), how do we know it hasn't changed (integrity), how do we keep it running (availability) — then apply controls in layers.",
  cases: [
    { title: "LinkedIn password leak, 2012", text: "Millions of LinkedIn password hashes leaked; they were unsalted SHA-1, so attackers cracked a large share of them quickly.", lesson: "Hashing alone isn't enough — use salted, slow algorithms (bcrypt, scrypt, Argon2) for passwords." },
    { title: "MFA stopping account takeover", text: "Microsoft has stated that MFA blocks the vast majority of automated account-compromise attacks.", lesson: "One simple control removes a huge class of risk." }
  ],
  think: [
    { q: "Ransomware encrypts a hospital's records and also leaks them online. Which parts of CIA are affected?", a: "Availability (records can't be used), Confidentiality (data leaked), and potentially Integrity (can restored data be trusted?). Double-extortion ransomware hits all three." },
    { q: "A developer says 'the passwords are safe, they're Base64-encoded'. Respond.", a: "Base64 is encoding, not encryption — anyone can decode it instantly. Passwords should be hashed with a salted, slow algorithm such as bcrypt or Argon2." }
  ]
},

"attacks": {
  what: "The common methods attackers use to get in, spread and cause damage.",
  why: "You can only recognise an attack in logs if you know what it looks like. Most real incidents are well-known attack types, not exotic hacks.",
  where: "Email (phishing), web applications (SQLi/XSS), remote access (brute force on RDP/VPN), internal networks (lateral movement), and people (social engineering).",
  how: "Typical chain: reconnaissance → initial access (phishing/exposed service) → execution → privilege escalation → lateral movement → objective (data theft, encryption, fraud).",
  cases: [
    { title: "Business Email Compromise (BEC)", text: "Attackers compromise or spoof a supplier's email and send a 'changed bank account' notice; the finance team pays a real invoice into the attacker's account. It's one of the costliest forms of cybercrime worldwide.", lesson: "Not all attacks use malware — verify payment changes by phone." },
    { title: "Credential stuffing", text: "Leaked username/password lists from one site are tried automatically on banking, shopping and email sites, because people reuse passwords.", lesson: "Many failed logins across many accounts from rotating IPs is the signature; MFA and breached-password checks are the defence." }
  ],
  think: [
    { q: "Web logs show: GET /login.php?user=admin'-- &pass=x  → 200 OK, response size 15 KB (normal failed logins are 2 KB). Analyse.", a: "A SQL-injection attempt (the ' and -- comment out the password check). A 200 response with a much larger size suggests it may have succeeded — the attacker might have logged in as admin. Escalate as high priority, check the session activity that followed, and get the application fixed (parameterised queries)." },
    { q: "Why do attackers use PowerShell instead of their own malware files?", a: "PowerShell is built into Windows and trusted, so it bypasses file-based antivirus and blends in with admin activity ('living off the land'). That's why PowerShell logging (Event 4104) and EDR behaviour rules are important." }
  ]
},

"os-tools": {
  what: "The operating-system commands and free tools analysts use to investigate.",
  why: "Even with a SIEM, analysts often need to verify things directly on a host or a packet capture. Hands-on skill is the clearest differentiator for freshers.",
  where: "Investigating endpoints and servers, reading raw logs, analysing PCAPs, decoding payloads, practising on TryHackMe/LetsDefend.",
  how: "Use built-in commands for quick checks (processes, connections, logins), Sysinternals/Wireshark for depth, CyberChef for decoding, and VirusTotal for reputation — always documenting what you ran and found.",
  cases: [
    { title: "Finding persistence with Autoruns", text: "On a suspicious PC, Sysinternals Autoruns shows an unsigned program set to start from a user's AppData folder through a Run registry key — a common malware persistence location.", lesson: "Know where malware hides to survive a reboot." },
    { title: "Decoding an attack command", text: "An alert contains 'powershell -enc SQBFAFgA...'. Pasting the base64 into CyberChef (From Base64, then decode UTF-16LE) reveals a download-and-execute command with the attacker's URL.", lesson: "Decoding turns an unreadable alert into clear IOCs." }
  ],
  think: [
    { q: "On a Linux server, 'ss -tulpn' shows a process named 'kworker' listening on port 4444. Suspicious?", a: "Yes. Real kworker threads are kernel workers and don't listen on network ports, and 4444 is Metasploit's default port. Likely malware disguised with a legitimate name — check the binary path (/proc/<pid>/exe), its hash, and escalate." },
    { q: "In Wireshark you see many packets with only the SYN flag from one IP to many ports. What is it?", a: "A SYN scan — the attacker isn't completing handshakes, just checking which ports respond with SYN/ACK." }
  ]
},

"frameworks": {
  what: "Standards and laws that define what 'good security' means and what organisations must do.",
  why: "Clients and regulators require them. SOC work produces the evidence (logs, incident reports, monitoring) that proves compliance.",
  where: "ISO 27001 audits, PCI DSS assessments for payments, CERT-In reporting, DPDP Act obligations, client contracts with MSSPs.",
  how: "The organisation picks a framework → maps controls to it → implements and monitors them → collects evidence → gets audited → improves.",
  cases: [
    { title: "CERT-In 6-hour rule", text: "Since 2022, organisations in India must report specified cyber incidents (such as data breaches, ransomware and compromise of critical systems) to CERT-In within 6 hours of noticing them, and keep logs for 180 days.", lesson: "The SOC's detection time directly affects legal compliance." },
    { title: "PCI DSS log reviews", text: "Payment-card environments must log and review security events regularly; many MSSPs provide exactly this monitoring as a service.", lesson: "Compliance is a big reason managed SOCs exist." }
  ],
  think: [
    { q: "A client asks: 'Why do we need to keep firewall logs for 180 days if nothing happened?'", a: "Attacks are often discovered weeks or months later; without old logs you can't reconstruct what happened. In India, CERT-In's directions also require log retention for 180 days." },
    { q: "Map this to NIST CSF 2.0 functions: installing EDR, monitoring alerts, restoring from backup.", a: "Installing EDR = Protect (with some Detect). Monitoring alerts = Detect. Restoring from backup = Recover." }
  ]
},

"hr-aptitude": {
  what: "The non-technical rounds that test attitude, communication and reasoning.",
  why: "SOC/NOC work is shift-based, team-based and documentation-heavy. Companies want someone reliable who communicates clearly and keeps learning.",
  where: "HR interview, managerial round, group discussion, written aptitude test.",
  how: "Use the STAR method for experience questions — Situation, Task, Action, Result — and keep answers short, honest and specific.",
  cases: [
    { title: "STAR answer example", text: "Situation: our lab's network stopped working before a practical exam. Task: I was asked to help the lab assistant. Action: I checked the cables and ipconfig, found PCs had 169.254 addresses, and we found the DHCP router had restarted with wrong settings. Result: we fixed it in 15 minutes and the exam started on time.", lesson: "A small real story beats a big generic claim — and this one shows troubleshooting skill." }
  ],
  think: [
    { q: "Interviewer: 'You don't know the answer to a technical question.' What do you do?", a: "Say honestly that you don't know, explain how you'd find out (vendor docs, a lab, asking a senior), and if possible reason from what you do know. Bluffing is easily spotted and hurts more than 'I don't know'." },
    { q: "Why might a company value a fresher who has set up Wazuh at home over one with high marks only?", a: "It shows initiative, hands-on ability and genuine interest — all predictors of how fast someone becomes productive on an L1 shift." }
  ]
}
};
