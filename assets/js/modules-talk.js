/*
 * MODULES — Part 1: the 18 topics from the pre-placement talk.
 * Written in simple English for diploma students.
 * Fields: id, icon, group, title, simple, story, what, why, where, how, diagram, points[], extra (html), cases[], think[], qa[]
 */
window.MODULES = window.MODULES || [];
window.MODULES.push(

{
  id: "cwe-cve", icon: "🏷️", group: "talk", title: "CWE & CVE",
  simple: "CVE is the ID number of one specific security hole. CWE is the type of mistake that caused the hole.",
  story: "Think of vehicles. <b>“Two-wheeler”</b> is a type — that is like a <b>CWE</b>. <b>TN-01-AB-1234</b> is one exact vehicle — that is like a <b>CVE</b>. Many vehicles can be two-wheelers. In the same way, many CVEs can come from one CWE.",
  what: "CVE = Common Vulnerabilities and Exposures. A public ID for one known security hole in one product. CWE = Common Weakness Enumeration. A list of types of coding or design mistakes.",
  why: "Every year thousands of security holes are found. A fixed ID means everyone — the company, the scanner tool, the SOC team — talks about the same problem without confusion.",
  where: "In scan reports (Nessus), Microsoft patch notes, CERT-In advisories, news, and SOC tickets.",
  how: "A researcher finds a hole → it gets a CVE ID → the NVD website adds a danger score (CVSS) and the CWE type → tools start checking for it → companies patch it.",
  points: [
    "CVE format: <code>CVE-YEAR-NUMBER</code>. Example: <code>CVE-2021-44228</code> (Log4Shell in Apache Log4j).",
    "CWE examples: <code>CWE-79</code> Cross-site Scripting, <code>CWE-89</code> SQL Injection, <code>CWE-798</code> Hard-coded password.",
    "Where to search: <b>cve.org</b> (official ID) and <b>nvd.nist.gov</b> (score + details).",
    "<b>Zero-day</b> = a hole that attackers use before the company has a fix. Defenders had “zero days” to prepare.",
    "Every year MITRE publishes the <b>CWE Top 25</b> — the most dangerous mistake types."
  ],
  cases: [
    { t: "Equifax, USA (2017)", x: "Attackers used a known CVE in Apache Struts on a public website. A fix was available about two months earlier, but it was not applied. Data of about 147 million people was stolen.", l: "Knowing about a CVE is not enough. You must find where it is and patch it quickly." },
    { t: "Log4Shell (Dec 2021)", x: "A small logging library called Log4j was inside thousands of apps. One special text like ${jndi:...} could let an attacker run commands. The whole world rushed to find and fix it.", l: "Companies must know what software they have — this is called asset inventory." }
  ],
  think: [
    { q: "Your manager asks: “Are we affected by CVE-2021-44228?” What will you do?", a: "1) Read what product and version it affects (NVD). 2) Check our asset list and scan reports for that product. 3) Search logs for attack text like ${jndi:. 4) Tell the manager: which systems are affected, any attack attempts seen, and patch status." }
  ],
  qa: [
    { q: "What is the difference between CVE and CWE?", a: "CWE is the type of weakness, like SQL Injection. CVE is one exact vulnerability in one product, like CVE-2021-44228 in Log4j. One CWE can have many CVEs." },
    { q: "What is a zero-day?", a: "A vulnerability that attackers are using before the vendor has released a patch." },
    { q: "Where will you check details of a CVE?", a: "On cve.org and nvd.nist.gov for the score and affected versions, and on the vendor's website for the patch." }
  ]
},

{
  id: "nmap-ports", icon: "🚪", group: "talk", title: "Nmap & Network Ports",
  simple: "A port is a door number on a computer. Nmap is a tool that checks which doors are open.",
  story: "Think of <b>Chennai Central railway station</b>. The station is the <b>IP address</b>. The <b>platform numbers</b> are the <b>ports</b>. Trains for different places use different platforms. In the same way, web traffic uses port 443, remote login uses port 22, and so on.",
  what: "A port is a number (0 to 65535) that tells which service on a computer should receive the data. Nmap (Network Mapper) is a free tool that finds live computers, open ports and running services.",
  why: "Every open port is a possible entry for an attacker. Defenders scan their own network first to close unwanted doors.",
  where: "Network audits, finding unknown devices, checking firewall rules, ethical hacking — and in SOC logs, where attackers' scans show up.",
  how: "Nmap sends small test packets to each port and reads the reply: reply “yes” = open, reply “no” = closed, no reply = filtered (blocked by a firewall).",
  diagram: "ports",
  points: [
    "Port ranges: <b>0–1023</b> well-known, <b>1024–49151</b> registered, <b>49152–65535</b> temporary (dynamic).",
    "Port states in Nmap: <b>open</b>, <b>closed</b>, <b>filtered</b> (a firewall is blocking, no reply).",
    "In SOC: one IP touching many ports in a few seconds = <b>port scan</b> (attacker is looking for doors)."
  ],
  extra: `<h4>Nmap commands to remember</h4>
<pre><code>nmap 192.168.1.10              # scan top 1000 ports
nmap -sn 192.168.1.0/24        # which computers are alive? (no port scan)
nmap -sS 192.168.1.10          # SYN scan (fast, needs admin)
nmap -sT 192.168.1.10          # full TCP connect scan
nmap -sU 192.168.1.10          # UDP ports
nmap -sV 192.168.1.10          # find service versions
nmap -O 192.168.1.10           # guess operating system
nmap -p 22,80,443 192.168.1.10 # only these ports
nmap -p- 192.168.1.10          # all 65535 ports
nmap -A 192.168.1.10           # all-in-one: OS + versions + scripts</code></pre>
<h4>Ports you must know by heart</h4>
<div class="table-wrap"><table><thead><tr><th>Port</th><th>Service</th><th>Easy meaning</th></tr></thead><tbody>
<tr><td>20, 21</td><td>FTP</td><td>file transfer (not encrypted)</td></tr>
<tr><td>22</td><td>SSH</td><td>secure remote login (Linux)</td></tr>
<tr><td>23</td><td>Telnet</td><td>old remote login — not safe, plain text</td></tr>
<tr><td>25</td><td>SMTP</td><td>sending email</td></tr>
<tr><td>53</td><td>DNS</td><td>name → IP lookup (UDP, sometimes TCP)</td></tr>
<tr><td>67, 68</td><td>DHCP</td><td>gives IP address automatically (UDP)</td></tr>
<tr><td>80 / 443</td><td>HTTP / HTTPS</td><td>websites / secure websites</td></tr>
<tr><td>110 / 143</td><td>POP3 / IMAP</td><td>receiving email</td></tr>
<tr><td>123</td><td>NTP</td><td>time sync (UDP)</td></tr>
<tr><td>161, 162</td><td>SNMP</td><td>network monitoring (UDP)</td></tr>
<tr><td>389 / 636</td><td>LDAP / LDAPS</td><td>Active Directory lookups</td></tr>
<tr><td>445</td><td>SMB</td><td>Windows file sharing (WannaCry used this)</td></tr>
<tr><td>514</td><td>Syslog</td><td>sending logs (UDP)</td></tr>
<tr><td>3306 / 1433</td><td>MySQL / MS SQL</td><td>databases</td></tr>
<tr><td>3389</td><td>RDP</td><td>Windows Remote Desktop — often attacked</td></tr>
<tr><td>1514 / 1515 / 55000</td><td>Wazuh</td><td>agent data / agent enrolment / API</td></tr>
</tbody></table></div>`,
  cases: [
    { t: "Mirai botnet (2016)", x: "Mirai scanned the internet for CCTV cameras and routers with Telnet (port 23) open and default passwords like admin/admin. It took control of lakhs of devices and used them to attack big websites.", l: "Unneeded open ports + default passwords = easy hacking." },
    { t: "Ransomware through RDP", x: "Ransomware gangs search for computers with port 3389 (RDP) open to the internet and try many passwords.", l: "Never keep RDP open to the internet. Use VPN + MFA." }
  ],
  think: [
    { q: "Firewall logs show one IP touched ports 21, 22, 23, 80, 443, 445 and 3389 on your server in 10 seconds. What is it?", a: "A port scan — the attacker is checking which doors are open. Check the IP reputation, check if any connection succeeded, look for login attempts after it, and block the IP if the policy allows." },
    { q: "Nmap shows port 445 open on a public web server. Why is this bad?", a: "Port 445 (SMB) should never face the internet. It has had very dangerous holes like EternalBlue. Close it on the firewall and check logs for access attempts." }
  ],
  qa: [
    { q: "What is a port?", a: "A number that identifies a service on a computer. The IP address finds the computer; the port finds the application. Example: HTTPS uses 443." },
    { q: "What is Nmap used for?", a: "To find live hosts, open ports, running services and versions on a network. Defenders use it to check their own systems." },
    { q: "Difference between -sS and -sT?", a: "-sS is a SYN (half-open) scan — it does not complete the handshake, so it is faster and quieter but needs admin rights. -sT completes the full TCP handshake." },
    { q: "What does 'filtered' mean?", a: "Nmap got no reply, usually because a firewall dropped the packet. So it cannot say if the port is open or closed." },
    { q: "Which port does RDP use? SSH? DNS?", a: "RDP 3389 TCP, SSH 22 TCP, DNS 53 (mostly UDP, TCP for big replies)." }
  ]
},

{
  id: "tcp-udp", icon: "📦", group: "talk", title: "TCP & UDP",
  simple: "TCP is careful and confirms every delivery. UDP is fast and does not check.",
  story: "<b>TCP</b> is like <b>Speed Post with acknowledgement</b> — you get proof that the letter reached. <b>UDP</b> is like an <b>announcement at a railway station</b> — it is spoken once; if you missed it, it is not repeated. Live cricket streaming uses UDP because speed matters more than a few lost frames.",
  what: "Both are Layer 4 (Transport layer) protocols. TCP = Transmission Control Protocol. UDP = User Datagram Protocol.",
  why: "Every log line has a protocol and a port. If you know how TCP and UDP behave, you can spot scans, floods and strange traffic.",
  where: "Firewall logs, Wireshark captures, IDS alerts, network monitoring graphs.",
  how: "TCP first does a 3-step “handshake”, then numbers every packet and waits for acknowledgement. UDP just sends packets without any handshake.",
  diagram: "handshake",
  extra: `<div class="table-wrap"><table><thead><tr><th></th><th>TCP</th><th>UDP</th></tr></thead><tbody>
<tr><td>Connection</td><td>Yes — handshake first</td><td>No handshake</td></tr>
<tr><td>Delivery check</td><td>Yes — resends lost data</td><td>No</td></tr>
<tr><td>Order</td><td>Arrives in correct order</td><td>May arrive mixed</td></tr>
<tr><td>Speed</td><td>Slower</td><td>Faster</td></tr>
<tr><td>Header size</td><td>20 bytes (min)</td><td>8 bytes</td></tr>
<tr><td>Used for</td><td>Web (HTTP/S), email, SSH, file transfer, RDP</td><td>DNS, DHCP, video calls, live streaming, online games, SNMP, Syslog</td></tr>
</tbody></table></div>`,
  points: [
    "TCP flags: <b>SYN</b> (start), <b>ACK</b> (received), <b>FIN</b> (finish politely), <b>RST</b> (stop suddenly), <b>PSH</b>, <b>URG</b>.",
    "Closing a TCP connection uses 4 steps: FIN → ACK → FIN → ACK.",
    "<b>SYN flood</b> attack: attacker sends lakhs of SYN and never replies — the server waits and gets stuck.",
    "<b>UDP amplification</b>: attacker sends a small fake request; a big reply goes to the victim. Possible because UDP has no handshake."
  ],
  cases: [
    { t: "GitHub DDoS (2018)", x: "Attackers used memcached servers over UDP to send about 1.35 Tbps of traffic at GitHub — one of the biggest attacks at that time.", l: "UDP is easy to fake, so it is used for amplification attacks." }
  ],
  think: [
    { q: "Network graph shows lakhs of SYN packets but very few completed connections. What is happening?", a: "Probably a SYN flood (DoS attack). Inform the network team, enable SYN protection or DDoS protection, and find the source." }
  ],
  qa: [
    { q: "Explain the TCP three-way handshake.", a: "Client sends SYN. Server replies SYN-ACK. Client replies ACK. Now the connection is ready. It is like: “Hello?” — “Hello, I can hear you” — “OK, let's talk.”" },
    { q: "Difference between TCP and UDP?", a: "TCP is connection-oriented and reliable — it checks delivery and order. UDP is connectionless and fast but does not guarantee delivery." },
    { q: "Why does DNS use UDP?", a: "DNS questions and answers are small and need to be fast. A handshake would waste time. DNS uses TCP only for large answers or zone transfers." },
    { q: "Give two examples each for TCP and UDP.", a: "TCP: HTTPS (443), SSH (22). UDP: DNS (53), DHCP (67/68)." }
  ]
},

{
  id: "siem-soc", icon: "🖥️", group: "talk", title: "SIEM, SOC & Managed SOC",
  simple: "SIEM is the software that collects all logs and raises alerts. SOC is the team that watches it 24×7.",
  story: "Imagine a big <b>shopping mall CCTV control room</b>. Cameras everywhere send video to one room (that is the <b>SIEM</b>). Security staff sit there day and night watching screens (that is the <b>SOC</b>). A small apartment cannot afford its own control room, so it hires a <b>security agency</b> — that is a <b>Managed SOC</b>.",
  what: "SIEM = Security Information and Event Management. SOC = Security Operations Centre. Managed SOC (also MSSP / MDR) = a company that runs a SOC for many client companies.",
  why: "A company creates lakhs of log lines every day. No human can read all of them. The SIEM reads everything and shows only suspicious things as alerts.",
  where: "Banks, IT companies, hospitals, government — and service companies that monitor many clients at once.",
  how: "Logs come from devices → SIEM cleans and organises them → rules check for patterns → an alert is raised → an analyst checks it → action is taken.",
  diagram: "soc",
  points: [
    "Popular SIEM tools: <b>Splunk</b>, <b>Microsoft Sentinel</b>, <b>IBM QRadar</b>, <b>Elastic Security</b>, <b>Wazuh</b> (free, open source).",
    "<b>Correlation</b> = joining many small events into one story. Example: 10 failed logins + 1 successful login from the same IP in 5 minutes = “possible password guessing success”.",
    "SOC work never stops — usually <b>3 shifts</b> (morning, evening, night).",
    "<b>SOC vs NOC</b>: SOC protects from attacks. NOC keeps the network running (internet up, server not slow). Your job role covers <b>both</b>."
  ],
  cases: [
    { t: "Target, USA (2013)", x: "Hackers entered using a password stolen from an air-conditioning vendor. Security tools did raise alerts, but they were not acted on in time. About 40 million card details were stolen.", l: "Tools alone cannot save you. Someone must read alerts and escalate. That is exactly the L1 analyst's job." }
  ],
  think: [
    { q: "The SIEM suddenly shows no logs from the main firewall for 2 hours. Is it a SOC issue or a NOC issue?", a: "Both. It may be a network or configuration problem (NOC), but losing visibility is also a security risk — an attacker may have switched off logging (SOC). Report it immediately." },
    { q: "You start your shift with 300 alerts. Which do you take first?", a: "Highest severity first, then important servers and admin accounts, then those closest to their SLA time. Group duplicates. Do not simply go oldest-first." }
  ],
  qa: [
    { q: "What is a SIEM?", a: "A tool that collects logs from all devices in one place, checks them with rules, and raises alerts when something looks suspicious. Examples: Splunk, Sentinel, QRadar, Wazuh." },
    { q: "What is a SOC?", a: "A team of security analysts who monitor, investigate and respond to security alerts 24×7 using tools like SIEM and EDR." },
    { q: "What is a Managed SOC?", a: "A company that provides SOC service to other companies. One SOC team watches many clients' systems and follows each client's rules and response time." },
    { q: "Difference between SOC and NOC?", a: "NOC keeps systems available and fast — like checking if a link is down. SOC keeps systems safe — like checking a hacking attempt." }
  ]
},

{
  id: "analyst-levels", icon: "🪜", group: "talk", title: "L1 / L2 / L3 Analyst",
  simple: "SOC analysts work in levels. L1 checks alerts first, L2 investigates deeper, L3 handles expert work.",
  story: "In a <b>hospital casualty</b>, the <b>nurse</b> checks every patient first (L1). Serious cases go to the <b>duty doctor</b> (L2). Very complex cases go to the <b>specialist surgeon</b> (L3). A SOC works the same way.",
  what: "Tiers in a SOC team. As a fresher you will join as an <b>L1 analyst</b>.",
  why: "So that hundreds of alerts are handled quickly by L1, while experts focus only on real, serious attacks.",
  where: "Every SOC — job titles like “SOC Analyst L1”, “Security Monitoring Analyst”, “Tier 1 Analyst”.",
  how: "Alert → L1 checks and decides → if real, L1 escalates to L2 with notes → L2 investigates and contains → L3 joins for difficult cases.",
  diagram: "tiers",
  points: [
    "<b>True Positive</b> = alert is real. <b>False Positive</b> = alert but harmless. <b>False Negative</b> = attack happened but no alert (most dangerous). <b>True Negative</b> = no alert, nothing bad.",
    "<b>SLA</b> = time limit to respond. Example: Critical alert within 15 minutes.",
    "<b>Escalation</b> = passing the case to the next level with all details.",
    "<b>Shift handover</b> = writing what happened in your shift for the next team.",
    "Ticket tools: ServiceNow, Jira, TheHive."
  ],
  extra: `<h4>Example of a good L1 escalation note</h4>
<pre><code>Time: 10:42 IST   Severity: Critical
Host: SRV-FIN-01 (Finance server)   User: administrator
What: 37 failed RDP logins (Event 4625) from 45.x.x.x, then 1 SUCCESS (4624) at 10:47
Checked: IP is reported malicious on AbuseIPDB (100%), location outside India
Action taken: IP blocked on firewall at 10:55
Request: L2 please check what the attacker did after login</code></pre>`,
  cases: [
    { t: "A normal L1 shift", x: "Read handover → check the alert queue → handle 30–60 alerts (most are false alarms, like a user typing a wrong password) → escalate 1 or 2 real cases → write handover notes.", l: "Speed, honesty and clear notes matter more than knowing every advanced tool." }
  ],
  think: [
    { q: "Alert: a user logged in from Chennai at 9:00 AM and from Germany at 9:20 AM. Real or false?", a: "This is called “impossible travel”. First check whether the user uses a VPN (common false alarm). If no VPN and the device is new, it is likely a stolen password — escalate, and suggest a password reset." },
    { q: "The same harmless alert from the backup server fires 50 times a day. What do you do?", a: "Write down why it is harmless and ask the L2 team to tune the rule with a small exception for that server and account. Do not switch the rule off." }
  ],
  qa: [
    { q: "What does an L1 SOC analyst do?", a: "Watches alerts, does first-level checks, decides true or false positive, writes a ticket, and escalates real incidents to L2 within the SLA." },
    { q: "What is a false positive?", a: "An alert that turned out to be harmless. Example: an admin running a backup script that looks like an attack." },
    { q: "Which is worse — false positive or false negative?", a: "False negative, because a real attack is missed and nobody knows." },
    { q: "When will you escalate to L2?", a: "When the alert looks real, affects an important server or admin account, is spreading, or is outside my playbook." }
  ]
},

{
  id: "soar", icon: "🤖", group: "talk", title: "SOAR",
  simple: "SOAR is automation for the SOC. It does repeated steps by itself in seconds.",
  story: "At a toll plaza, the <b>FASTag lane</b> reads your tag and opens the gate automatically. The <b>cash lane</b> needs a person each time. SOAR is the FASTag lane for security alerts.",
  what: "SOAR = Security Orchestration, Automation and Response. It connects different security tools and runs “playbooks” automatically.",
  why: "Analysts repeat the same checks hundreds of times a day. Automation saves time, reduces mistakes and stops attacks faster.",
  where: "Big SOCs and managed SOCs with many alerts — especially phishing emails, IP checks and blocking.",
  how: "Alert comes in → SOAR checks the IP/URL/file on threat sites → decides → blocks or creates a ticket → a human approves risky steps.",
  diagram: "soar",
  points: [
    "<b>Orchestration</b> = connecting tools (SIEM, firewall, email, EDR, ticketing).",
    "<b>Automation</b> = doing steps without a human.",
    "<b>Response</b> = taking action and managing the case.",
    "Tools: <b>Splunk SOAR</b>, <b>Palo Alto Cortex XSOAR</b>, <b>IBM QRadar SOAR</b>, <b>Microsoft Sentinel playbooks</b>, free <b>Shuffle</b>, <b>TheHive + Cortex</b>.",
    "<b>SIEM finds</b> the problem. <b>SOAR acts</b> on it."
  ],
  cases: [
    { t: "Phishing mailbox", x: "Employees report hundreds of suspicious emails a week. SOAR checks each link and attachment automatically, closes the clean ones, and deletes the bad email from every inbox.", l: "Analysts only look at the unclear cases." }
  ],
  think: [
    { q: "Should SOAR block every IP that creates an alert?", a: "No. Auto-blocking a partner's or Google's IP by mistake can stop business. Automate safe steps (checking reputation). Keep a human approval for big actions." }
  ],
  qa: [
    { q: "What is SOAR?", a: "A platform that automates and connects security tasks using playbooks, so alerts are handled faster with less manual work." },
    { q: "Difference between SIEM and SOAR?", a: "SIEM collects logs and raises alerts. SOAR takes those alerts and automatically does the response steps." },
    { q: "Which task will you automate first?", a: "Checking IPs, URLs and file hashes on threat-intelligence sites for every alert — it is repeated every time and has no risk." }
  ]
},

{
  id: "edr-xdr", icon: "🛡️", group: "talk", title: "EDR & XDR",
  simple: "EDR is a smart security guard inside every computer. XDR joins information from computers, email, network and cloud.",
  story: "<b>Antivirus</b> is like a watchman with a list of <b>known thieves' photos</b> — he stops only those faces. <b>EDR</b> is like a <b>CCTV + guard in every room</b> who notices <i>strange behaviour</i>, even from a new face. <b>XDR</b> is one control room that sees the gate, lift, parking and visitor book together.",
  what: "EDR = Endpoint Detection and Response. XDR = Extended Detection and Response. Endpoint = laptop, desktop or server.",
  why: "Modern attackers use normal Windows tools like PowerShell. Old antivirus misses these. EDR watches behaviour and lets the analyst respond from one screen.",
  where: "On all company laptops and servers. The EDR console is one of the main screens for an L1 analyst.",
  how: "A small agent records what happens on the computer (programs started, files changed, network connections) → sends to console → rules flag strange patterns → analyst clicks “isolate” or “kill”.",
  diagram: "edr",
  points: [
    "EDR actions: <b>Isolate host</b> (cut from network), <b>kill process</b>, <b>quarantine file</b>, collect evidence.",
    "EDR tools: <b>CrowdStrike Falcon</b>, <b>Microsoft Defender for Endpoint</b>, <b>SentinelOne</b>, Sophos, Trend Micro.",
    "XDR tools: <b>Palo Alto Cortex XDR</b>, <b>Microsoft Defender XDR</b>, <b>Trend Vision One</b>.",
    "<b>Process tree</b> = which program started which. Example: Outlook → Word → PowerShell = very suspicious."
  ],
  cases: [
    { t: "WannaCry ransomware (2017)", x: "It spread by itself through Windows file sharing (SMB) and locked computers in many countries, including hospitals in the UK.", l: "Isolating infected computers quickly stops the spread." },
    { t: "CrowdStrike outage (July 2024)", x: "A faulty update to a security agent crashed about 8.5 million Windows computers worldwide — airlines and banks were affected.", l: "Security tools run with high power, so their updates must be tested. This was also a big NOC problem." }
  ],
  think: [
    { q: "EDR shows: outlook.exe → winword.exe → powershell.exe -enc (long text) → connects to unknown IP. Explain.", a: "A user probably opened a bad Word attachment. Its macro ran hidden PowerShell to download malware. Isolate the PC, decode the text, check the IP, find who else got the same email, and escalate." }
  ],
  qa: [
    { q: "Difference between antivirus and EDR?", a: "Antivirus blocks known malware using signatures. EDR watches behaviour, records everything, finds unknown attacks, and lets you respond — like isolating the computer." },
    { q: "What is XDR?", a: "XDR combines data from endpoints, network, email, cloud and identity, so one attack is seen as one full story." },
    { q: "EDR says a laptop has ransomware. First step?", a: "Isolate the laptop from the network immediately to stop spreading, then escalate with details." }
  ]
},

{
  id: "ids-ips", icon: "🚨", group: "talk", title: "IDS & IPS",
  simple: "IDS only raises an alarm. IPS stops the attack.",
  story: "An <b>IDS</b> is like a <b>CCTV camera</b> — it records and alerts, but cannot stop the thief. An <b>IPS</b> is like the <b>security guard at the gate</b> — he can stop the thief from entering.",
  what: "IDS = Intrusion Detection System. IPS = Intrusion Prevention System. They look inside network traffic for attack patterns.",
  why: "A firewall allows traffic on open ports (like 443). But an attack can hide inside allowed traffic. IDS/IPS checks the content.",
  where: "At the network entry, between network zones, inside next-generation firewalls, and on servers (host-based).",
  how: "Traffic is compared with signatures (known attack patterns) or with normal behaviour. If it matches, IDS alerts; IPS alerts and drops it.",
  diagram: "idsips",
  points: [
    "<b>Signature-based</b>: matches known attacks — fast, but misses new attacks.",
    "<b>Anomaly-based</b>: learns “normal” and flags anything unusual — catches new attacks, but more false alarms.",
    "<b>NIDS</b> = network IDS. <b>HIDS</b> = host IDS on a server (Wazuh works as HIDS).",
    "Tools: <b>Snort</b>, <b>Suricata</b>, <b>Zeek</b>; IPS inside Fortinet, Palo Alto, Check Point firewalls.",
    "Firewall checks <b>who and which port</b>. IPS checks <b>what is inside</b>."
  ],
  extra: `<h4>A simple Snort rule (read it like English)</h4>
<pre><code>alert tcp any any -> $HOME_NET 22 (msg:"SSH connection attempt"; sid:1000001;)
# alert = raise alert | tcp = protocol | any any = from any IP, any port
# -> $HOME_NET 22 = going to our network on port 22 | msg = message shown</code></pre>`,
  cases: [
    { t: "Log4Shell virtual patching", x: "Within hours of Log4Shell, IDS/IPS rules were released to block the attack text in web traffic. Companies were protected while they patched.", l: "IPS buys time, but patching is still needed." }
  ],
  think: [
    { q: "IDS alerts an SQL injection attempt, but the server replied 404 (page not found). Panic?", a: "No. 404 means the page did not exist, so the attack likely failed. Check other requests from the same IP, especially any with 200 OK and big responses. Block the IP and close as an attempt." }
  ],
  qa: [
    { q: "Difference between IDS and IPS?", a: "IDS monitors a copy of traffic and only alerts. IPS sits in the traffic path and can block attacks in real time." },
    { q: "Signature vs anomaly detection?", a: "Signature matches known attack patterns. Anomaly finds anything different from normal behaviour. Signature has fewer false alarms; anomaly can catch new attacks." },
    { q: "Name open-source IDS tools.", a: "Snort, Suricata and Zeek for networks; Wazuh / OSSEC for hosts." }
  ]
},

{
  id: "mitre", icon: "🗺️", group: "talk", title: "MITRE ATT&CK",
  simple: "MITRE ATT&CK is a big free book of how real hackers work, step by step.",
  story: "Indian police keep a record of a criminal's <b>modus operandi (MO)</b> — how he studies the house, how he enters, where he hides, how he escapes. MITRE ATT&CK is the same thing for cyber attackers.",
  what: "A free knowledge base (attack.mitre.org) of attacker <b>Tactics</b> (their goal — WHY), <b>Techniques</b> (the method — HOW) and <b>Procedures</b> (exact way a group did it).",
  why: "It gives everyone a common language. An alert can be tagged “T1110 Brute Force” and every analyst in the world understands it.",
  where: "SIEM alerts (Wazuh shows MITRE IDs), threat reports, attack simulations, finding gaps in detection.",
  how: "Take each attacker action → find its technique ID → place it under its tactic → read the ATT&CK page for how to detect it.",
  diagram: "mitre",
  points: [
    "Technique ID example: <code>T1566</code> Phishing → sub-technique <code>T1566.001</code> Spearphishing Attachment.",
    "<b>Big update:</b> In <b>ATT&CK v19 (April 2026)</b>, “Defense Evasion” was split into <b>Stealth</b> (TA0005 — hiding and blending in) and <b>Defense Impairment</b> (TA0112 — disabling security tools, clearing logs). So Enterprise now has <b>15 tactics</b>. Older books say 14.",
    "Related model: <b>Cyber Kill Chain</b> (7 steps by Lockheed Martin): Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command & Control, Actions on Objectives."
  ],
  extra: `<h4>The 15 Enterprise tactics (current)</h4>
<ol class="cols2">
<li><b>Reconnaissance</b> — studying the target</li><li><b>Resource Development</b> — preparing tools, domains</li>
<li><b>Initial Access</b> — getting in</li><li><b>Execution</b> — running code</li>
<li><b>Persistence</b> — staying after restart</li><li><b>Privilege Escalation</b> — becoming admin</li>
<li><b>Stealth</b> — hiding, blending in</li><li><b>Defense Impairment</b> — switching off security</li>
<li><b>Credential Access</b> — stealing passwords</li><li><b>Discovery</b> — exploring inside</li>
<li><b>Lateral Movement</b> — moving to other computers</li><li><b>Collection</b> — gathering data</li>
<li><b>Command and Control</b> — remote control</li><li><b>Exfiltration</b> — taking data out</li>
<li><b>Impact</b> — damage, e.g. ransomware</li></ol>
<h4>Techniques worth remembering</h4>
<div class="table-wrap"><table><thead><tr><th>ID</th><th>Technique</th><th>Simple meaning</th></tr></thead><tbody>
<tr><td>T1566</td><td>Phishing</td><td>fake email</td></tr>
<tr><td>T1078</td><td>Valid Accounts</td><td>using a real stolen username/password</td></tr>
<tr><td>T1059.001</td><td>PowerShell</td><td>running commands through PowerShell</td></tr>
<tr><td>T1110</td><td>Brute Force</td><td>guessing passwords</td></tr>
<tr><td>T1003</td><td>Credential Dumping</td><td>stealing passwords from memory (Mimikatz)</td></tr>
<tr><td>T1046</td><td>Network Service Discovery</td><td>port scanning</td></tr>
<tr><td>T1021</td><td>Remote Services</td><td>RDP / SSH / SMB to other PCs</td></tr>
<tr><td>T1486</td><td>Data Encrypted for Impact</td><td>ransomware</td></tr>
</tbody></table></div>`,
  cases: [
    { t: "Colonial Pipeline, USA (2021)", x: "Attackers logged in with one stolen VPN password that had no MFA (T1078 Valid Accounts). The ransomware attack made the company stop a major fuel pipeline for days.", l: "One weak login at the start caused huge impact at the end. MFA would have broken the chain early." }
  ],
  think: [
    { q: "Map this: fake email → macro runs PowerShell → scheduled task → Mimikatz steals passwords → RDP to file server → files encrypted.", a: "Initial Access (Phishing) → Execution (PowerShell) → Persistence (Scheduled Task) → Credential Access (Credential Dumping) → Lateral Movement (RDP) → Impact (Data Encrypted)." },
    { q: "Interviewer says “There are 14 tactics.” How do you reply politely?", a: "“Yes sir, earlier it was 14. From ATT&CK version 19 in April 2026, Defense Evasion was split into Stealth and Defense Impairment, so now Enterprise has 15.” This shows you are up to date." }
  ],
  qa: [
    { q: "What is MITRE ATT&CK?", a: "A free, public knowledge base of real attacker tactics and techniques. SOC teams use it to label alerts and find detection gaps." },
    { q: "Tactic vs technique?", a: "Tactic is the goal — like Credential Access. Technique is the method — like T1110 Brute Force." },
    { q: "How many tactics are in Enterprise ATT&CK?", a: "15 now. In April 2026 (v19), Defense Evasion was split into Stealth and Defense Impairment. Earlier it was 14." },
    { q: "Name any 5 tactics.", a: "Initial Access, Execution, Persistence, Privilege Escalation, Credential Access, Lateral Movement, Exfiltration, Impact (any five)." }
  ]
},

{
  id: "custom-rules", icon: "📏", group: "talk", title: "Custom Detection Rules",
  simple: "Rules you write yourself to catch attacks that matter to your company.",
  story: "Every college has common rules. But your <b>hostel</b> may have its own rule: “No student leaves after 9 PM without an out-pass.” That is a <b>custom rule</b> — made for your place.",
  what: "Detection logic written by the SOC team in the SIEM, EDR or IDS, in addition to the default rules.",
  why: "Default rules do not know your important servers, working hours or service accounts. Custom rules catch what matters and reduce false alarms.",
  where: "Wazuh, Splunk, Microsoft Sentinel, IDS (Snort/Suricata), malware hunting (YARA), shared community rules (Sigma).",
  how: "Decide what to catch → find which log shows it → write condition + count + time → test → switch on in “alert only” mode → tune → document.",
  points: [
    "Wazuh custom rules go in <code>/var/ossec/etc/rules/local_rules.xml</code> with IDs <b>100000–120000</b>.",
    "Wazuh rule levels: <b>0 to 15</b>. Higher = more serious.",
    "Test with <code>/var/ossec/bin/wazuh-logtest</code>, then <code>systemctl restart wazuh-manager</code>.",
    "<b>Sigma</b> = common rule format that converts to any SIEM. <b>YARA</b> = rules to identify malware files.",
    "<b>Tuning</b> = add a small exception for a known harmless thing. Never just switch the rule off."
  ],
  extra: `<h4>Wazuh rule — read it slowly</h4>
<pre><code>&lt;group name="local,sshd,"&gt;
  &lt;rule id="100100" level="10" frequency="5" timeframe="60"&gt;
    &lt;if_matched_sid&gt;5716&lt;/if_matched_sid&gt;      &lt;!-- 5716 = SSH login failed --&gt;
    &lt;same_srcip /&gt;                             &lt;!-- from the same IP --&gt;
    &lt;description&gt;SSH brute force: 5 failures in 60 seconds&lt;/description&gt;
    &lt;mitre&gt;&lt;id&gt;T1110&lt;/id&gt;&lt;/mitre&gt;
  &lt;/rule&gt;
&lt;/group&gt;</code></pre>
<p><b>In plain English:</b> “If SSH login fails 5 times in 60 seconds from the same IP, raise a level-10 alert and tag it as Brute Force.”</p>
<h4>Same idea in Splunk</h4>
<pre><code>index=wineventlog EventCode=4625 | stats count by src_ip | where count &gt; 10</code></pre>`,
  cases: [
    { t: "Catching ransomware early", x: "Many ransomware programs run “vssadmin delete shadows” to delete Windows backups before locking files. A custom rule on this command gives an early warning.", l: "Catch the attacker's preparation step, not only the final damage." }
  ],
  think: [
    { q: "Write in plain English: detect someone added to Domain Admins.", a: "Watch Windows logs from domain controllers. If Event ID 4728/4732/4756 shows the group “Domain Admins”, raise a high alert with who did it and from which computer." },
    { q: "Your new rule fired 2,000 times on day one. Why?", a: "The condition is too wide. Look at samples, find the harmless pattern, add a narrow exception, test again." }
  ],
  qa: [
    { q: "Why do we need custom rules?", a: "Default rules are general. Custom rules match our own servers, users and working hours, so they catch real threats and reduce false alarms." },
    { q: "Where are Wazuh custom rules stored?", a: "In /var/ossec/etc/rules/local_rules.xml on the manager, using rule IDs 100000 to 120000." },
    { q: "Explain the logic of a brute-force rule.", a: "If the same source IP fails login N times in T seconds — for example 5 in 60 — raise a high alert. Raise an even higher alert if a successful login follows." }
  ]
},

{
  id: "wazuh", icon: "🦉", group: "talk", title: "Wazuh — Agent, Manager, Indexer, Dashboard",
  simple: "Wazuh is a free security tool that works as a SIEM and XDR. Learn it hands-on — it is very likely to be asked.",
  story: "Think of a big apartment complex. Each block has a <b>guard</b> (agent). All guards report to the <b>head office</b> (manager). Head office keeps a <b>record room</b> (indexer). The secretary sees everything on a <b>TV screen</b> (dashboard).",
  what: "Wazuh is a free, open-source security platform: log analysis, file integrity monitoring, vulnerability detection, compliance checks and automatic response.",
  why: "It is free, used by many managed SOCs and small companies, and teaches the same ideas as paid SIEMs.",
  where: "Managed SOCs, small and medium companies, colleges, labs.",
  how: "Agents on computers collect data → send to the manager on port 1514 → manager decodes logs and checks rules → alerts stored in the indexer → you view them on the dashboard.",
  diagram: "wazuh",
  points: [
    "<b>Agent</b>: installed on Windows, Linux, macOS. Collects logs, file changes, software list, config checks.",
    "<b>Manager (server)</b>: reads data using <b>decoders</b>, applies <b>rules</b>, creates <b>alerts</b>, manages agents, gives the API.",
    "<b>Indexer</b>: stores and searches alerts. <b>Dashboard</b>: the web screen.",
    "Ports: <b>1514</b> agent data, <b>1515</b> agent enrolment, <b>55000</b> API, <b>9200</b> indexer, <b>443</b> dashboard.",
    "Main config file: <code>/var/ossec/etc/ossec.conf</code>. Alerts file: <code>/var/ossec/logs/alerts/alerts.json</code>.",
    "List agents: <code>/var/ossec/bin/agent_control -l</code>. Agent status: Active, Disconnected, Pending, Never connected.",
    "Features: <b>FIM</b> (File Integrity Monitoring — alerts when important files change), <b>Vulnerability detection</b>, <b>SCA</b> (checks settings against CIS benchmarks), <b>Active response</b> (auto-block an attacker IP), compliance (PCI DSS, GDPR, HIPAA), MITRE tags."
  ],
  extra: `<div class="callout tip"><b>Try at home in one evening:</b> install Wazuh all-in-one (or the ready-made OVA) in VirtualBox. Add a Windows VM as an agent. Then type a wrong password 5 times, create a new user, and edit a monitored file — watch the alerts appear. Mention this in your interview.</div>`,
  cases: [
    { t: "Website defacement caught", x: "FIM was watching the website folder. When index.html changed at 2 AM, an alert came within minutes and the team restored the page.", l: "Watching important folders is simple and powerful." },
    { t: "SSH attack auto-blocked", x: "A server on the internet got thousands of SSH login attempts daily. A Wazuh rule with active response blocked each attacking IP automatically.", l: "Automatic response reduces noise and risk." }
  ],
  think: [
    { q: "Half of all Wazuh agents became “Disconnected” at the same time. SOC or NOC?", a: "First NOC — maybe a network change or the manager is down (check port 1514). But also confirm it is not an attacker stopping agents on purpose." },
    { q: "Level-12 alert: new file in C:\\Windows\\System32 on a finance PC at 2 AM. What do you check?", a: "File name and hash (VirusTotal), which process created it, whether Windows Update ran, other alerts on that PC around 2 AM. If unexplained → isolate and escalate." }
  ],
  qa: [
    { q: "What are the components of Wazuh?", a: "Wazuh agent on endpoints, Wazuh server/manager that analyses with decoders and rules, Wazuh indexer that stores alerts, and Wazuh dashboard for viewing." },
    { q: "What is FIM?", a: "File Integrity Monitoring. It watches important files and folders and alerts if they are created, changed or deleted." },
    { q: "What is active response?", a: "An automatic action when a rule fires — for example, blocking the attacker's IP on the firewall for 10 minutes." },
    { q: "Agent shows Disconnected. What will you check?", a: "Is the computer on? Is the Wazuh agent service running? Can it reach the manager on port 1514? Check the agent's ossec.log. Also consider whether someone stopped it on purpose." }
  ]
},

{
  id: "cvss", icon: "🌡️", group: "talk", title: "CVSS Score & Vector",
  simple: "CVSS gives a danger score from 0 to 10 for a security hole. The vector string explains why it got that score.",
  story: "Like <b>IMD weather alerts</b> — green, yellow, orange, red. A red alert needs action now. CVSS also has levels: Low, Medium, High, Critical.",
  what: "CVSS = Common Vulnerability Scoring System, maintained by FIRST. Version 3.1 is still most used. Version 4.0 (released 2023) is now being adopted.",
  why: "Companies cannot fix everything on the same day. CVSS helps decide what to fix first.",
  where: "NVD pages, Nessus reports, vendor advisories, company patch policies.",
  how: "Analysts answer simple questions — Can it be attacked over the internet? Is it easy? Does the attacker need a login? — and a formula gives the score.",
  diagram: "cvss",
  extra: `<div class="table-wrap"><table><thead><tr><th>Score</th><th>Level</th></tr></thead><tbody>
<tr><td>0.0</td><td>None</td></tr><tr><td>0.1 – 3.9</td><td>Low</td></tr><tr><td>4.0 – 6.9</td><td>Medium</td></tr><tr><td>7.0 – 8.9</td><td>High</td></tr><tr><td>9.0 – 10.0</td><td>Critical</td></tr></tbody></table></div>
<h4>Read this vector like a sentence</h4>
<pre><code>CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H  =  9.8 Critical</code></pre>
<div class="table-wrap"><table><thead><tr><th>Part</th><th>Question</th><th>Answer here</th></tr></thead><tbody>
<tr><td>AV:N</td><td>Attack Vector — from where?</td><td>Network — from anywhere on the internet</td></tr>
<tr><td>AC:L</td><td>Attack Complexity — easy or hard?</td><td>Low — easy</td></tr>
<tr><td>PR:N</td><td>Privileges Required — login needed?</td><td>None — no login</td></tr>
<tr><td>UI:N</td><td>User Interaction — must a user click?</td><td>None — no click needed</td></tr>
<tr><td>S:U</td><td>Scope — affects other systems?</td><td>Unchanged</td></tr>
<tr><td>C:H / I:H / A:H</td><td>Damage to Confidentiality, Integrity, Availability</td><td>High, High, High</td></tr>
</tbody></table></div>
<p><b>Other values:</b> AV can be N (Network), A (Adjacent), L (Local), P (Physical). PR can be N, L, H. UI can be N or R (Required).</p>
<p><b>CVSS 4.0</b> has four groups: <b>Base</b>, <b>Threat</b> (replaces Temporal), <b>Environmental</b> and <b>Supplemental</b>, and adds a new base metric “Attack Requirements (AT)”.</p>`,
  points: [
    "CVSS shows <b>severity</b>, not full <b>risk</b>. Also check: is it being attacked now (CISA KEV list)? Is the system on the internet? How important is it?"
  ],
  cases: [
    { t: "Heartbleed (2014)", x: "A bug in OpenSSL leaked secret data from servers. In the old CVSS v2 it scored only 5.0 (Medium), but it affected a huge number of websites worldwide.", l: "The number alone is not the full story." }
  ],
  think: [
    { q: "Bug A: 9.8 on a test machine with no network. Bug B: 7.5 on the student portal, being attacked right now. Fix which first?", a: "Bug B. It is on the internet, actively attacked and holds real student data. Fix A next." }
  ],
  qa: [
    { q: "What is CVSS?", a: "Common Vulnerability Scoring System. It rates how dangerous a vulnerability is, from 0 to 10." },
    { q: "What is the range for High and Critical?", a: "High is 7.0 to 8.9. Critical is 9.0 to 10.0." },
    { q: "What does AV:N mean?", a: "Attack Vector: Network. It can be attacked remotely over the network — the most dangerous kind." },
    { q: "Should we always patch the highest score first?", a: "Not always. We also consider if it is actively exploited, if the system faces the internet, and how important the system is." }
  ]
},

{
  id: "dlp", icon: "🔒", group: "talk", title: "DLP — Data Loss Prevention",
  simple: "DLP stops important data from leaving the company by mistake or on purpose.",
  story: "In an <b>exam hall</b>, the invigilator makes sure no student takes the question paper out. DLP is the invigilator for company data — emails, USB drives, uploads.",
  what: "DLP is a set of tools and rules that find sensitive data (Aadhaar, PAN, card numbers, source code) and warn, block or log when someone tries to send it out.",
  why: "Data leaks cost money, reputation and legal penalties. India's DPDP Act allows penalties up to ₹250 crore for failing to protect personal data.",
  where: "Email, laptops (USB, print, copy-paste), web uploads, Microsoft 365 / Google Drive, and now AI chat websites.",
  how: "Label or detect sensitive data → set a policy (e.g. no Aadhaar numbers to outside email) → watch channels → warn / block / encrypt → send alert to SOC.",
  points: [
    "Three states of data: <b>at rest</b> (stored), <b>in motion</b> (being sent), <b>in use</b> (open on screen).",
    "Types: <b>Endpoint DLP</b> (USB, print), <b>Network DLP</b> (email, web), <b>Cloud DLP</b> (OneDrive, Google Drive).",
    "How it detects: keywords, patterns (regex) for card/Aadhaar/PAN, file fingerprints, labels like “Confidential”.",
    "Tools: <b>Microsoft Purview DLP</b>, Symantec DLP, Forcepoint, Trellix, Netskope."
  ],
  cases: [
    { t: "Source code pasted into ChatGPT (2023)", x: "Samsung engineers reportedly pasted secret code into ChatGPT. Samsung then restricted the use of AI chat tools at work.", l: "New tools like AI chatbots need DLP rules too." },
    { t: "Wrong email address", x: "An HR person almost sent a salary sheet to an outsider because of email auto-complete. DLP noticed bank account numbers and asked for confirmation.", l: "Most DLP saves are honest mistakes." }
  ],
  think: [
    { q: "An employee who resigned last week copied 4 GB to a USB drive yesterday. What do you do?", a: "High priority — possible data theft. Check what files were copied, whether USB is allowed for that user, and other uploads. Escalate to L2/HR per policy. Do not contact the employee yourself." }
  ],
  qa: [
    { q: "What is DLP?", a: "Data Loss Prevention — tools and policies that detect sensitive data and stop it from leaving the organisation through email, USB, cloud or web." },
    { q: "How does DLP know data is sensitive?", a: "By patterns like card or Aadhaar numbers, keywords, file fingerprints, and labels such as “Confidential”." },
    { q: "Give an example of a DLP alert.", a: "A user tried to email a file with 500 PAN numbers to a Gmail address — DLP blocked it and alerted the SOC." }
  ]
},

{
  id: "nessus", icon: "🩺", group: "talk", title: "Nessus — Vulnerability Scanning",
  simple: "Nessus is a health check-up tool for computers. It finds missing patches and weak settings.",
  story: "Like a <b>full body check-up</b> at a hospital. The report lists problems with severity: “Sugar — high”, “BP — medium”. Nessus gives a report like “Missing Windows patch — Critical”.",
  what: "Nessus (by Tenable) is a vulnerability scanner. It checks systems against tens of thousands of known problems and gives a report with CVE, CVSS and the fix.",
  why: "Attackers scan for weak systems all the time. If we scan first, we fix the holes before they are used.",
  where: "Monthly / weekly scans, before new servers go live, after big CVE news, PCI DSS compliance.",
  how: "Find live hosts → find open ports and services → run checks (plugins) → produce findings with severity and solution.",
  diagram: "vulnmgmt",
  points: [
    "<b>Nessus Essentials</b> is free for up to 16 IPs — good for practice. Web screen at <code>https://localhost:8834</code>.",
    "<b>Credentialed scan</b> = scanner logs in → sees real patch level → very accurate. <b>Non-credentialed</b> = outside view only.",
    "Checks are called <b>plugins</b>. Results: Critical / High / Medium / Low / Info.",
    "Free alternative: <b>OpenVAS (Greenbone)</b>. Paid: Qualys, Rapid7 InsightVM.",
    "<b>Nmap</b> finds open doors. <b>Nessus</b> finds weak locks on those doors. <b>Pen test</b> = a person actually tries to break in (with permission)."
  ],
  cases: [
    { t: "Equifax lesson", x: "Investigations reported that Equifax's own scan did not catch the vulnerable Apache Struts software that attackers used.", l: "A scan only finds what it can see. Keep a full asset list and use credentialed scans." }
  ],
  think: [
    { q: "Nessus report has 1,200 findings. How do you make it useful?", a: "Remove “Info” items. Group by issue (one patch may fix 300). Fix Critical/High on internet-facing servers first. Give each owner a deadline. Rescan to confirm." }
  ],
  qa: [
    { q: "What is Nessus?", a: "A vulnerability scanner by Tenable that finds missing patches, wrong settings and known vulnerabilities, and suggests fixes." },
    { q: "Credentialed vs non-credentialed scan?", a: "Credentialed logs into the system and checks installed software, so it is more accurate. Non-credentialed sees only what is visible from the network." },
    { q: "Vulnerability scan vs penetration test?", a: "A scan is automatic and lists possible weaknesses. A pen test is done by a person who tries to exploit them, with permission, to prove the real risk." }
  ]
},

{
  id: "threat-intel", icon: "🕵️", group: "talk", title: "Threat Intelligence",
  simple: "Threat intelligence is information about attackers — who they are, how they attack, and their fingerprints.",
  story: "<b>Truecaller</b> shows “Spam — reported by 5,000 users” when a fraud number calls you. Threat intelligence does the same for IP addresses, websites and files.",
  what: "Collected and analysed information about cyber threats. It includes <b>IOCs</b> — bad IPs, domains, URLs and file hashes.",
  why: "An IP in a log is just a number. Threat intel tells you “this IP belongs to a ransomware gang” — now you know how serious it is.",
  where: "SIEM enrichment, firewall block lists, EDR, daily advisory emails, threat hunting.",
  how: "Collect feeds → remove duplicates → match with our logs → block / hunt / alert → share findings.",
  diagram: "pyramid",
  points: [
    "<b>IOC</b> (Indicator of Compromise) = proof an attack happened: bad IP, domain, file hash (MD5/SHA-1/SHA-256).",
    "<b>IOA</b> (Indicator of Attack) = behaviour of an attack in progress, e.g. Word starting PowerShell.",
    "Types: <b>Strategic</b> (for management), <b>Tactical</b> (attacker methods), <b>Operational</b> (specific campaigns), <b>Technical</b> (IOCs).",
    "Free tools: <b>VirusTotal</b>, <b>AbuseIPDB</b>, <b>AlienVault OTX</b>, <b>URLscan.io</b>, <b>abuse.ch</b>, <b>Shodan</b>, <b>MISP</b>, <b>CERT-In advisories</b>.",
    "<b>TLP</b> (sharing labels): RED (only you), AMBER (your org), GREEN (community), CLEAR (anyone).",
    "⚠️ Never upload a company's private file to VirusTotal — search its <b>hash</b> instead."
  ],
  cases: [
    { t: "IOC sweep", x: "A report lists 15 bad domains used in a bank phishing campaign. The SOC searches 30 days of DNS logs and finds one PC visited one domain. Investigation starts.", l: "Intel is useful only when you check it against your own logs." }
  ],
  think: [
    { q: "An IP has zero reports on AbuseIPDB. Is it safe?", a: "Not necessarily. Attackers use fresh IPs. Look at what it actually did — time, target, behaviour." }
  ],
  qa: [
    { q: "What is threat intelligence?", a: "Analysed information about attackers, their methods and indicators, used to detect and respond faster." },
    { q: "IOC vs IOA?", a: "IOC is evidence after an attack — like a bad hash or IP. IOA is behaviour during an attack — like Office starting PowerShell." },
    { q: "How will you check a suspicious IP?", a: "Check AbuseIPDB, VirusTotal and OTX for reputation, check country and owner, and search our SIEM for other activity from that IP." },
    { q: "What is the Pyramid of Pain?", a: "A pyramid showing that blocking hashes and IPs is easy for attackers to get around, but blocking their tools and methods (TTPs) hurts them the most." }
  ]
},

{
  id: "alerts-logs", icon: "📒", group: "talk", title: "Alerts & Logs",
  simple: "A log is a record of what happened. An alert is a warning when a log looks suspicious.",
  story: "At the <b>college gate</b>, the watchman writes every visitor in a <b>register</b> — that is a <b>log</b>. If the same unknown person tries to enter 20 times in one hour, the watchman calls the principal — that is an <b>alert</b>.",
  what: "Log = a record of an event. Event = anything that happened. Alert = raised by a rule. Incident = a confirmed attack that harms the company.",
  why: "Without logs, nobody can say what happened. Investigations, audits and the law (CERT-In) all need logs.",
  where: "Firewalls, servers, Windows, Linux, Active Directory, web servers, VPN, email, cloud.",
  how: "Systems write logs → sent to SIEM → stored with time → rules check them → alerts appear → analyst investigates. In India, CERT-In requires keeping logs for <b>180 days</b>.",
  extra: `<h4>Windows Event IDs — learn these</h4>
<div class="table-wrap"><table><thead><tr><th>ID</th><th>Meaning</th></tr></thead><tbody>
<tr><td>4624</td><td>Login success</td></tr><tr><td>4625</td><td>Login failed</td></tr>
<tr><td>4634</td><td>Logoff</td></tr><tr><td>4648</td><td>Login with different credentials (RunAs)</td></tr>
<tr><td>4672</td><td>Admin rights given at login</td></tr><tr><td>4688</td><td>New program (process) started</td></tr>
<tr><td>4720</td><td>New user account created</td></tr><tr><td>4724</td><td>Password reset attempt</td></tr>
<tr><td>4728 / 4732 / 4756</td><td>User added to a security group</td></tr><tr><td>4740</td><td>Account locked out</td></tr>
<tr><td>1102</td><td>Security log cleared — very suspicious!</td></tr><tr><td>7045</td><td>New service installed</td></tr>
<tr><td>4104</td><td>PowerShell script logged</td></tr></tbody></table></div>
<p><b>Logon types</b> (inside 4624/4625): <b>2</b> = at the keyboard, <b>3</b> = over network (shared folder), <b>10</b> = Remote Desktop (RDP).</p>
<h4>Linux log files</h4>
<p><code>/var/log/auth.log</code> (Ubuntu) or <code>/var/log/secure</code> (RHEL/CentOS) — logins and sudo · <code>/var/log/syslog</code> · <code>/var/log/apache2/access.log</code> — website visits.</p>
<h4>6 steps to check any alert</h4>
<ol><li>Read: rule name, time, user, source, destination, severity.</li><li>Look at logs 15–30 minutes before and after.</li><li>Check IP / hash / domain reputation.</li><li>Ask: is this normal for this user and computer?</li><li>Decide: true positive / false positive / need more info.</li><li>Write the ticket. Escalate or close.</li></ol>`,
  cases: [
    { t: "AIIMS Delhi (November 2022)", x: "A ransomware attack on 23 November 2022 shut down AIIMS e-hospital servers. Registration, billing and lab reports ran manually for about two weeks.", l: "Even hospitals need strong monitoring, logs and backups." },
    { t: "Logs saved the investigation", x: "Attackers cleared the Windows log (Event 1102) to hide. But logs had already been forwarded to the SIEM, so investigators still saw everything.", l: "This is why logs are sent to a central place in real time." }
  ],
  think: [
    { q: "User 'rahul' has 20 failed logins (4625) from his own PC, then account locked (4740). No success. Attack?", a: "Probably not. Often a saved old password in an app or mapped drive keeps retrying after a password change. Confirm with the user. If many accounts show this, think of an attack." },
    { q: "Login type 10 to a domain controller at 1 AM from a normal staff PC. Why worry?", a: "Type 10 is RDP. Normal staff never RDP into a domain controller, especially at 1 AM. Possibly stolen admin password — high priority." }
  ],
  qa: [
    { q: "Event vs alert vs incident?", a: "An event is anything logged. An alert is raised when a rule matches. An incident is a confirmed attack that affects the company." },
    { q: "What do 4624, 4625 and 4720 mean?", a: "4624 login success, 4625 login failed, 4720 new user account created." },
    { q: "Why is Event 1102 important?", a: "It means the security log was cleared — attackers do this to hide their tracks." },
    { q: "Why is correct time (NTP) important in a SOC?", a: "To join events from different devices in the right order. Wrong clocks make the attack timeline wrong." }
  ]
},

{
  id: "incident-response", icon: "🚒", group: "talk", title: "Incident Response & Playbooks",
  simple: "Incident response is the planned way of handling an attack. A playbook is the written step-by-step guide for it.",
  story: "When there is a <b>fire</b> in a building: everyone already did a <b>fire drill</b> (preparation), the <b>alarm rings</b> (detection), doors are closed and fire is put out (containment), damage is repaired (recovery), and later everyone reviews what went wrong (lessons learned).",
  what: "A structured process to detect, control and recover from a security incident.",
  why: "In panic, people make mistakes — like deleting evidence or restoring an infected backup. A plan reduces damage and downtime.",
  where: "Every security incident — one hacked email account or a company-wide ransomware attack.",
  how: "NIST 4 phases: Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity (Lessons learned).",
  diagram: "ir",
  points: [
    "<b>SANS 6 steps (PICERL)</b>: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned.",
    "<b>Containment</b> = stop the spread (isolate PC, block IP, disable account). <b>Eradication</b> = remove the cause. <b>Recovery</b> = restore and watch.",
    "NIST updated its guide in <b>April 2025 (SP 800-61 Rev. 3)</b> to match the CSF 2.0 functions. Interviewers still usually ask the 4 phases.",
    "<b>India:</b> CERT-In requires reporting certain incidents within <b>6 hours</b> and keeping logs for <b>180 days</b>.",
    "<b>Chain of custody</b> = record of who handled the evidence and when.",
    "<b>Playbook</b> = overall plan for one type of incident. <b>Runbook</b> = exact technical steps for one task."
  ],
  cases: [
    { t: "Maersk and NotPetya (2017)", x: "NotPetya wiped thousands of Maersk computers. They rebuilt their Active Directory from one domain controller in Ghana that was offline because of a power cut.", l: "Offline, tested backups decide whether recovery takes days or months." }
  ],
  think: [
    { q: "A server is hacked. The admin wants to restart and reinstall immediately. Any problem?", a: "Yes. Restarting deletes memory evidence. Reinstalling without finding how they got in lets them come back. First isolate, collect evidence, find the cause, then rebuild." }
  ],
  qa: [
    { q: "What are the phases of incident response?", a: "NIST: Preparation; Detection and Analysis; Containment, Eradication and Recovery; Post-Incident Activity. SANS: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned." },
    { q: "What is a playbook?", a: "A written, step-by-step procedure for one type of incident, like phishing, so every analyst responds the same way." },
    { q: "What is CERT-In's reporting time?", a: "Six hours from noticing the incident, for the incidents listed in CERT-In's 2022 directions." }
  ]
},

{
  id: "playbooks-detection", icon: "📘", group: "talk", title: "Playbooks for Incident Detection",
  simple: "Three must-know playbooks: Phishing, Brute force and Malware. Practise saying them aloud.",
  story: "A hospital has a chart on the wall: “If heart attack → do these 6 steps.” A SOC playbook is that chart for each type of attack.",
  what: "Ready-made investigation steps for common alerts.",
  why: "A new L1 analyst at 3 AM can still handle the case correctly, and every shift works the same way.",
  where: "SOC wiki, SOAR tool, ticket templates.",
  how: "Trigger → collect info → checks with “if this, then that” → allowed actions → when to escalate → close with notes.",
  diagram: "phishing",
  extra: `<h4>1 · Phishing email</h4>
<ol><li>Get the original email (.eml), not a forward.</li><li>Check headers: From, Reply-To, Return-Path, and <b>SPF / DKIM / DMARC</b> result.</li><li>Check links and attachments (VirusTotal, URLscan, sandbox like ANY.RUN). Never open on your own PC.</li><li>Find who else got it and who clicked (proxy/DNS logs).</li><li>Contain: block sender and link, delete email from all inboxes. If a password was entered → reset password and log out all sessions.</li><li>Write ticket, escalate, warn users.</li></ol>
<h4>2 · Brute force (many failed logins)</h4>
<ol><li>Note source IP, target account, login type.</li><li>Inside or outside IP? Check reputation and country.</li><li><b>Most important:</b> Is there a <b>success (4624)</b> after the failures? If yes → escalate at once.</li><li>One account + many passwords = <b>brute force</b>. Many accounts + one password = <b>password spraying</b>. Leaked username:password list = <b>credential stuffing</b>.</li><li>Block IP, lock/reset account, enable MFA.</li></ol>
<h4>3 · Malware on a computer</h4>
<ol><li>Note PC name, user, file path, hash, what EDR did.</li><li>If not blocked or looks like ransomware → <b>isolate the PC now</b>.</li><li>Check hash on VirusTotal. See the process tree (who started it).</li><li>Look for persistence (scheduled tasks, services, startup) and the same hash on other PCs.</li><li>Escalate to L2 to clean / reinstall. Save IOCs and block them.</li></ol>
<div class="callout tip"><b>Answer every scenario in this order:</b> Identify → Analyse → Contain → Escalate & Document.</div>`,
  cases: [
    { t: "Uber (2022) — MFA fatigue", x: "An attacker had a contractor's password and sent many MFA push requests. Then he messaged on WhatsApp pretending to be Uber IT, until the person pressed “Approve”.", l: "Many MFA denials followed by one approval = account compromise alert." },
    { t: "Digital arrest scams in India", x: "Fraudsters call pretending to be police, CBI or customs, say you are under “digital arrest” and demand money. The Prime Minister warned about this in Mann Ki Baat (October 2024): no agency does inquiries by video call.", l: "Phishing is not only email — it comes by phone, WhatsApp and video calls too." }
  ],
  think: [
    { q: "A user entered his password on a fake page 2 hours ago. What now?", a: "Reset the password, log out all sessions, check login history for new IPs/countries, check email forwarding rules, confirm MFA settings, and escalate as account compromise." }
  ],
  qa: [
    { q: "A user reports a suspicious email. What will you do?", a: "Take the original email, check headers and SPF/DKIM/DMARC, check links and attachments safely, find who else got it and who clicked, block and delete it, reset passwords if needed, and document and escalate." },
    { q: "200 failed logins on an admin account in 5 minutes. Next step?", a: "Find the source IP, check its reputation, and most importantly check for a successful login after the failures. Block the IP, secure the account, and escalate as high priority." },
    { q: "What are SPF, DKIM and DMARC?", a: "SPF lists which servers can send email for a domain. DKIM adds a digital signature to prove the email is genuine. DMARC tells the receiver what to do if these checks fail — allow, quarantine or reject." },
    { q: "Brute force vs password spraying?", a: "Brute force tries many passwords on one account. Spraying tries one common password on many accounts to avoid lockout." }
  ]
}
);
