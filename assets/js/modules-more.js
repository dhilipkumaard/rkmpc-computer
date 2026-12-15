/* MODULES — Part 2: additional modules every SOC / NOC fresher should know. */
window.MODULES = window.MODULES || [];
window.MODULES.push(

{
  id: "networking", icon: "🌐", group: "more", title: "Networking Fundamentals",
  simple: "How computers find each other and send data. This is the base of both SOC and NOC jobs.",
  story: "The <b>Indian Post</b> delivers letters using a <b>PIN code + door number + name</b>. Networks work the same way: <b>IP address</b> (which building), <b>port</b> (which door), <b>MAC address</b> (the exact person's ID card).",
  what: "The rules (protocols) and devices that move data between computers — IP, TCP/UDP, DNS, DHCP, routers, switches.",
  why: "Every SOC alert and NOC ticket has IPs, ports and protocols. You cannot judge “strange” traffic without knowing “normal”.",
  where: "Everywhere — office LAN, Wi-Fi, internet, cloud, firewall rules, SIEM logs.",
  how: "App gives data to TCP/UDP (adds port) → IP adds source and destination address → switch delivers inside LAN using MAC → router sends to other networks.",
  diagram: "osi",
  points: [
    "<b>IPv4</b> = 32 bits (e.g. 192.168.1.10). <b>IPv6</b> = 128 bits (e.g. 2001:db8::1).",
    "<b>Private IP ranges</b>: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Not used on the internet directly.",
    "<b>169.254.x.x</b> = computer could not get IP from DHCP (APIPA).",
    "<b>Switch</b> connects devices in one LAN (uses MAC). <b>Router</b> connects different networks (uses IP).",
    "<b>DNS</b> = name → IP. <b>DHCP</b> = gives IP automatically. <b>ARP</b> = IP → MAC. <b>NAT</b> = private IP ↔ public IP."
  ],
  extra: `<div class="callout"><b>📗 Full networking interview Q&amp;A:</b> see the separate <a href="networking.html">Networking Q&amp;A page</a> — 70+ questions with simple answers, diagrams, subnetting table and commands.</div>`,
  cases: [
    { t: "Facebook outage (October 2021)", x: "A wrong network configuration removed Facebook's routes (BGP) from the internet. Its DNS servers became unreachable, and Facebook, Instagram and WhatsApp were down for about 6 hours.", l: "Routing and DNS are critical. One mistake can stop everything." }
  ],
  think: [
    { q: "A user can ping 8.8.8.8 but cannot open google.com. What's wrong?", a: "Internet connection works (ping by IP works), so DNS is the problem. Check DNS server settings with ipconfig /all and test with nslookup." }
  ],
  qa: [
    { q: "What is an IP address?", a: "A unique logical address given to a device on a network, used to send data to it. Example: 192.168.1.10." },
    { q: "Difference between switch and router?", a: "A switch connects devices inside the same network using MAC addresses. A router connects different networks using IP addresses." },
    { q: "What is DNS?", a: "Domain Name System — it converts names like google.com into IP addresses, like a phone directory." }
  ]
},

{
  id: "noc", icon: "📡", group: "more", title: "NOC Operations & Monitoring",
  simple: "NOC keeps the network and servers running smoothly 24×7. Your role is SOC + NOC, so expect NOC questions too.",
  story: "The <b>Indian Railways control room</b> watches every train on a big screen. If a train is late or a signal fails, they act immediately. A <b>NOC</b> does this for links, servers and applications.",
  what: "NOC = Network Operations Centre. It monitors availability (is it up?) and performance (is it fast?).",
  why: "Downtime means loss — for banks, hospitals and online shops even minutes matter. Availability is the “A” in the CIA triad.",
  where: "ISPs, data centres, banks, cloud companies, managed service companies.",
  how: "Monitoring tools check devices using ping, SNMP and agents → if a limit is crossed (CPU above 90%, link down) → alert → ticket → fix or escalate → update users.",
  points: [
    "What NOC watches: device up/down, link status, bandwidth, <b>latency</b> (delay), <b>jitter</b> (delay changes), <b>packet loss</b>, CPU, memory, disk, backups, SSL certificate expiry.",
    "Tools: <b>Zabbix</b>, <b>Nagios</b>, <b>PRTG</b>, <b>SolarWinds</b>, <b>ManageEngine OpManager</b>, <b>Grafana</b>.",
    "<b>SNMP</b>: polling on UDP <b>161</b>, traps (device sends alert) on UDP <b>162</b>. Use SNMPv3 (secure).",
    "Uptime: <b>99.9%</b> ≈ 8.76 hours down per year. <b>99.99%</b> ≈ 52.6 minutes per year.",
    "<b>ITIL</b>: <b>Incident</b> = restore service fast. <b>Problem</b> = find root cause of repeated incidents. <b>Change</b> = planned update with approval.",
    "<b>Priority = Impact × Urgency</b>."
  ],
  extra: `<h4>“Internet is not working” — check from bottom to top</h4>
<ol><li>Cable / Wi-Fi connected? Link light on?</li><li><code>ipconfig</code> — got a valid IP? (169.254.x.x = DHCP problem)</li><li><code>ping</code> the gateway (router).</li><li><code>ping 8.8.8.8</code> — internet reachable?</li><li><code>ping google.com</code> / <code>nslookup google.com</code> — DNS working?</li><li><code>tracert google.com</code> — where does it stop?</li><li>Raise ticket with ISP if their link is down. Keep users updated.</li></ol>`,
  cases: [
    { t: "Night bandwidth spike", x: "NOC saw the office internet at 100% at 2 AM. One server was uploading big data to an unknown cloud IP. It was data theft, and the case was handed to the SOC.", l: "A NOC alert can be the first sign of a security attack." }
  ],
  think: [
    { q: "Prioritise: (a) one user's printer offline, (b) a branch internet link down, (c) backup server disk at 85%.", a: "(b) first — many users affected. Then (c) — not down yet but will become a problem. Then (a) — only one user." }
  ],
  qa: [
    { q: "What is a NOC?", a: "A Network Operations Centre that monitors networks, servers and services 24×7 to keep them available and performing well." },
    { q: "What is SNMP?", a: "Simple Network Management Protocol. Monitoring tools use it to read device status on UDP 161, and devices send traps on UDP 162." },
    { q: "Latency, jitter, packet loss?", a: "Latency is delay. Jitter is variation in delay. Packet loss is data that never arrives. All three make calls and apps slow." },
    { q: "Incident vs problem in ITIL?", a: "Incident: something broke — fix it quickly. Problem: the root cause behind repeated incidents — fix it permanently." }
  ]
},

{
  id: "security-basics", icon: "🔺", group: "more", title: "Security Fundamentals (CIA, AAA, MFA)",
  simple: "The basic ideas behind every security control. Interviews usually start here.",
  story: "Your <b>ATM card</b> teaches the whole subject: only you know the PIN (<b>Confidentiality</b>), your balance is correct (<b>Integrity</b>), and the ATM works when you need cash (<b>Availability</b>).",
  what: "Core principles: CIA triad, AAA, MFA, least privilege, defence in depth, Zero Trust, risk.",
  why: "They help you explain WHY a control exists and think clearly in new situations.",
  where: "Policies, design reviews, incident reports (“which part of CIA was affected?”).",
  how: "For any system ask: who can see it? can anyone change it? will it be available? Then add controls in layers.",
  diagram: "cia",
  points: [
    "<b>AAA</b>: Authentication (who are you?), Authorization (what can you do?), Accounting (what did you do? — logs).",
    "<b>MFA</b>: two or more of — something you <b>know</b> (password), <b>have</b> (phone OTP), <b>are</b> (fingerprint).",
    "<b>Least privilege</b>: give only the access needed for the job.",
    "<b>Defence in depth</b>: many layers — firewall + antivirus + MFA + backup. Like a house with gate, door lock and locker.",
    "<b>Zero Trust</b>: never trust, always verify — even inside the office network.",
    "<b>Vulnerability</b> (weakness) + <b>Threat</b> (someone who can use it) = <b>Risk</b>. Risk = likelihood × impact.",
    "<b>Non-repudiation</b>: the sender cannot deny sending (digital signature)."
  ],
  cases: [
    { t: "OTP sharing frauds", x: "Fraudsters call pretending to be bank staff and ask for the OTP. The OTP is the second factor — once shared, MFA is useless.", l: "Never share OTP. Banks never ask for it." }
  ],
  think: [
    { q: "Ransomware locks hospital files and also leaks them online. Which part of CIA is hit?", a: "Availability (files locked), Confidentiality (data leaked), and possibly Integrity (can we trust restored data?). All three." }
  ],
  qa: [
    { q: "What is the CIA triad?", a: "Confidentiality, Integrity and Availability — the three main goals of security. Example: ATM PIN secret, balance correct, ATM working." },
    { q: "Authentication vs authorization?", a: "Authentication checks who you are (login). Authorization decides what you are allowed to do after login." },
    { q: "What is MFA?", a: "Multi-Factor Authentication — using two or more proofs, like password plus OTP, so a stolen password alone is not enough." },
    { q: "What is least privilege?", a: "Giving users only the minimum access they need for their work." }
  ]
},

{
  id: "attacks", icon: "🦠", group: "more", title: "Common Attacks & Malware",
  simple: "Know each attack in two lines, and how a SOC would notice it.",
  story: "The SMS “<b>Your KYC is expired, click here</b>” or “<b>You won KBC lottery ₹25 lakh</b>” — that is phishing. The caller “<b>from your bank</b>” asking for OTP — that is vishing. Most real attacks are these simple tricks.",
  what: "The common methods attackers use to get in, spread and cause damage.",
  why: "You can only spot an attack in logs if you know what it looks like.",
  where: "Email, SMS, phone calls, websites, remote login, USB drives, internal network.",
  how: "Usually: find target → get in (phishing / weak password) → run code → become admin → spread → steal or lock data.",
  extra: `<div class="table-wrap"><table><thead><tr><th>Attack</th><th>Simple meaning</th><th>How SOC notices</th></tr></thead><tbody>
<tr><td>Phishing</td><td>Fake email/website to steal password. <b>Smishing</b> = SMS, <b>Vishing</b> = voice call, <b>Spear phishing</b> = targeted, <b>Whaling</b> = targets bosses.</td><td>User report, email alerts, clicks in proxy logs</td></tr>
<tr><td>Ransomware</td><td>Locks files and asks money. Often steals data too (double extortion).</td><td>Mass file changes, backup deletion, EDR alert</td></tr>
<tr><td>Brute force</td><td>Guessing passwords again and again</td><td>Many 4625 events, account lockouts</td></tr>
<tr><td>Password spraying</td><td>One common password on many accounts</td><td>Failures across many users from one IP</td></tr>
<tr><td>Credential stuffing</td><td>Using leaked passwords from other sites</td><td>Many logins from rotating IPs</td></tr>
<tr><td>DoS / DDoS</td><td>Flooding a service so it stops working</td><td>Traffic spike, NOC latency alerts</td></tr>
<tr><td>Man-in-the-Middle</td><td>Secretly sitting between two people (fake Wi-Fi)</td><td>Certificate warnings, ARP alerts</td></tr>
<tr><td>SQL Injection</td><td>Typing database commands into a website form</td><td>WAF alerts, <code>' OR 1=1--</code> in web logs</td></tr>
<tr><td>XSS</td><td>Putting script into a web page that others open</td><td><code>&lt;script&gt;</code> in URLs/logs</td></tr>
<tr><td>Privilege escalation</td><td>Normal user becomes admin</td><td>4672, added to admin group (4732)</td></tr>
<tr><td>Lateral movement</td><td>Moving from one hacked PC to others</td><td>RDP/SMB between staff PCs, new services</td></tr>
<tr><td>Insider threat</td><td>An employee misusing access</td><td>DLP alerts, odd hours, big downloads</td></tr>
<tr><td>Social engineering</td><td>Tricking people, not computers</td><td>User reports, unusual requests</td></tr>
</tbody></table></div>
<h4>Malware types</h4>
<div class="table-wrap"><table><tbody>
<tr><td><b>Virus</b></td><td>attaches to a file, spreads when the file is run</td></tr>
<tr><td><b>Worm</b></td><td>spreads by itself over the network (WannaCry)</td></tr>
<tr><td><b>Trojan</b></td><td>looks like a useful app but is harmful (fake “APK” files)</td></tr>
<tr><td><b>Ransomware</b></td><td>locks files for money</td></tr>
<tr><td><b>Spyware / Keylogger</b></td><td>secretly watches / records keys typed</td></tr>
<tr><td><b>Rootkit</b></td><td>hides deep inside the OS</td></tr>
<tr><td><b>Botnet</b></td><td>army of infected devices controlled remotely</td></tr>
<tr><td><b>Fileless</b></td><td>runs in memory using PowerShell — no file on disk</td></tr>
<tr><td><b>RAT</b></td><td>Remote Access Trojan — full remote control</td></tr>
</tbody></table></div>`,
  points: [],
  cases: [
    { t: "Fake APK on WhatsApp", x: "A common Indian scam: a message with “PM Kisan.apk” or “electricity bill.apk”. Installing it gives the attacker SMS and OTP access, and bank money is stolen.", l: "Install apps only from the Play Store. An APK file in a chat is a red flag." }
  ],
  think: [
    { q: "Web log: /login.php?user=admin'-- → 200 OK, response 15 KB (normal failures are 2 KB). Analyse.", a: "SQL injection attempt. The bigger 200 response suggests it may have WORKED — attacker logged in as admin. High priority: check that session's activity and ask developers to fix the code." }
  ],
  qa: [
    { q: "Virus vs worm?", a: "A virus needs a user to run an infected file. A worm spreads by itself across the network without any user action." },
    { q: "What is ransomware?", a: "Malware that locks or encrypts files and demands money. Modern gangs also steal data and threaten to leak it." },
    { q: "What is phishing?", a: "Tricking people with fake emails, SMS, calls or websites to steal passwords, OTPs or money, or to install malware." },
    { q: "What is SQL injection?", a: "An attack where database commands are entered into a website input box so the database runs them. Prevented with parameterised queries." },
    { q: "What is a DDoS attack?", a: "Distributed Denial of Service — many computers flood a website or server with traffic so real users cannot use it." }
  ]
},

{
  id: "firewall-vpn", icon: "🧱", group: "more", title: "Firewall, VPN, Proxy & WAF",
  simple: "Firewall decides who can come in. VPN makes a private tunnel. Proxy goes to the internet for you. WAF protects websites.",
  story: "<b>Firewall</b> = college gate guard with a list of who may enter. <b>VPN</b> = a sealed courier bag — nobody on the way can read it. <b>Proxy</b> = your friend who goes to the shop for you — the shop sees your friend, not you. <b>WAF</b> = a guard only for the website counter.",
  what: "Network security devices that control and protect traffic.",
  why: "They are the first line of defence, and their logs are among the most common logs in a SIEM.",
  where: "Company gateway, data centre, cloud, home routers, laptops (Windows Firewall).",
  how: "A firewall checks each packet: source IP, destination IP, port, protocol → matches rules from top to bottom → allow or deny. The last rule is usually “deny all”.",
  diagram: "firewall",
  points: [
    "<b>Packet-filter</b> firewall: checks IP and port only. <b>Stateful</b> firewall: remembers connections. <b>NGFW</b> (Next-Gen): also knows applications, users and has IPS built in.",
    "Firewall brands: <b>Fortinet FortiGate</b>, <b>Palo Alto</b>, <b>Cisco</b>, <b>Check Point</b>, <b>Sophos</b>, open-source <b>pfSense</b>.",
    "<b>DMZ</b> = a separate zone for public servers (website, mail), so the internal LAN stays protected.",
    "<b>VPN</b> types: <b>Site-to-site</b> (branch ↔ head office), <b>Remote access</b> (employee from home). Protocols: IPsec, SSL VPN, WireGuard.",
    "<b>Forward proxy</b> protects users going out. <b>Reverse proxy</b> sits in front of servers.",
    "<b>WAF</b> (Web Application Firewall) blocks website attacks like SQL injection and XSS — Layer 7.",
    "Rule order matters: the first matching rule wins."
  ],
  cases: [
    { t: "VPN without MFA", x: "Many ransomware attacks (like Colonial Pipeline) started with a stolen VPN password where MFA was not enabled.", l: "A VPN is a door into the company — protect it with MFA." }
  ],
  think: [
    { q: "Firewall log: many “deny” entries from one outside IP to many ports. Is the firewall failing?", a: "No — it is working. This is a port scan being blocked. Note the IP, check reputation, and watch for any “allow” entries from it." }
  ],
  qa: [
    { q: "What is a firewall?", a: "A security device or software that allows or blocks network traffic based on rules like IP, port and protocol." },
    { q: "Stateful vs stateless firewall?", a: "Stateless checks each packet alone. Stateful remembers active connections, so it automatically allows replies to traffic that started inside." },
    { q: "What is a VPN?", a: "Virtual Private Network — an encrypted tunnel over the internet so data travels privately, e.g. employees connecting to office from home." },
    { q: "What is a DMZ?", a: "A separate network zone for public-facing servers, so if they are hacked the internal network is still protected." },
    { q: "Firewall vs WAF?", a: "A firewall controls traffic by IP and port. A WAF looks inside web requests and blocks web attacks like SQL injection." }
  ]
},

{
  id: "crypto", icon: "🔐", group: "more", title: "Cryptography Basics",
  simple: "Encryption hides data with a key. Hashing makes a fingerprint that cannot be reversed. Encoding is only a format change.",
  story: "<b>Symmetric</b> encryption is like your <b>house key</b> — the same key locks and unlocks. <b>Asymmetric</b> is like a <b>post box</b> — anyone can drop a letter (public key), but only the postman with the key can open it (private key). A <b>hash</b> is like a <b>fingerprint</b> — it identifies you, but nobody can build you from it.",
  what: "Methods to protect confidentiality (encryption), integrity (hashing) and identity (digital signatures, certificates).",
  why: "Passwords, HTTPS, UPI, WhatsApp, VPN — all depend on cryptography. Interviewers love “hashing vs encryption”.",
  where: "HTTPS (TLS), VPN, stored passwords, digital signatures, file integrity checks, Wi-Fi (WPA2/WPA3).",
  how: "Plain text + key → algorithm → cipher text. For HTTPS: asymmetric crypto safely shares a key, then fast symmetric crypto protects the data.",
  diagram: "crypto",
  points: [
    "<b>Symmetric</b>: one shared key. Fast. Example: <b>AES</b>.",
    "<b>Asymmetric</b>: public key + private key. Example: <b>RSA</b>, <b>ECC</b>. Used for key exchange and digital signatures.",
    "<b>Hashing</b>: one-way, fixed length. <b>SHA-256</b> is common. <b>MD5</b> and <b>SHA-1</b> are old and weak.",
    "<b>Salt</b>: random text added before hashing a password, so the same password gives different hashes.",
    "<b>Encoding</b> (Base64) is NOT security — anyone can decode it.",
    "<b>Digital certificate</b>: proves a website's identity; issued by a <b>CA</b> (Certificate Authority). The padlock in the browser.",
    "<b>Digital signature</b>: sign with private key, anyone verifies with public key — gives integrity and non-repudiation."
  ],
  cases: [
    { t: "LinkedIn password leak (2012)", x: "Millions of password hashes leaked. They were SHA-1 without salt, so attackers cracked many quickly.", l: "Store passwords with salted, slow hashing (bcrypt, Argon2)." }
  ],
  think: [
    { q: "A developer says passwords are safe because they are Base64-encoded. Reply?", a: "Base64 is encoding, not encryption. Anyone can decode it in one second. Passwords must be hashed with salt (bcrypt/Argon2)." }
  ],
  qa: [
    { q: "Hashing vs encryption?", a: "Encryption is two-way — data can be decrypted with a key. Hashing is one-way — you cannot get the original back; it is used to check integrity and store passwords." },
    { q: "Symmetric vs asymmetric encryption?", a: "Symmetric uses one key for both lock and unlock (AES) and is fast. Asymmetric uses a public and private key pair (RSA) and is used for key exchange and signatures." },
    { q: "What is a salt?", a: "Random data added to a password before hashing so that identical passwords give different hashes and pre-made tables cannot crack them." },
    { q: "How does HTTPS protect data?", a: "The server shows a certificate to prove its identity, asymmetric crypto is used to agree on a secret key, and then symmetric encryption protects the data." }
  ]
},

{
  id: "email-security", icon: "📧", group: "more", title: "Email Security & Phishing Analysis",
  simple: "Most attacks start with an email. Learn to read email headers and check SPF, DKIM and DMARC.",
  story: "<b>SPF</b> = the list of <b>authorised couriers</b> who can deliver for a company. <b>DKIM</b> = the company's <b>seal</b> on the envelope. <b>DMARC</b> = the company's instruction: “If the courier or seal is fake, <b>reject</b> the parcel.”",
  what: "Controls and checks that prove an email is genuine and safe.",
  why: "Phishing is the number one way attackers get in. L1 analysts check reported emails every day.",
  where: "Email gateways (Microsoft Defender for Office 365, Proofpoint, Mimecast), user-reported phishing mailbox.",
  how: "Open the full headers → check sender details and the Received path → check SPF/DKIM/DMARC results → check links and attachments safely → decide.",
  points: [
    "<b>From</b> (what you see) vs <b>Return-Path</b> (where bounces go) vs <b>Reply-To</b> — mismatch is a red flag.",
    "<b>Received</b> lines show the servers the email passed through — read from bottom to top.",
    "<b>SPF</b> — a DNS TXT record listing allowed sending servers.",
    "<b>DKIM</b> — a digital signature in the header, checked with a public key in DNS.",
    "<b>DMARC</b> — policy: <code>p=none</code> (only report), <code>p=quarantine</code> (spam folder), <code>p=reject</code> (block).",
    "Red flags: urgency (“within 2 hours”), lookalike domain (rnicrosoft.com), mismatched link text, unexpected attachment (.zip, .html, .iso), request for OTP/password/payment.",
    "Safe tools: <b>URLscan.io</b>, <b>VirusTotal</b>, <b>ANY.RUN</b> sandbox, MXToolbox header analyser."
  ],
  cases: [
    { t: "Business Email Compromise (BEC)", x: "Attackers send a fake email from a “supplier” saying “our bank account has changed”. The finance team pays the next invoice to the attacker.", l: "Always confirm bank changes by phone with a known number." }
  ],
  think: [
    { q: "Email from 'HDFC Bank' — SPF fail, DKIM none, link goes to hdfc-kyc-update.xyz. Verdict?", a: "Phishing. Real bank domain checks would pass and the link would be the bank's real domain. Block the domain, delete from all inboxes, check who clicked." }
  ],
  qa: [
    { q: "What are SPF, DKIM and DMARC?", a: "SPF lists which servers can send email for a domain. DKIM is a digital signature proving the email is genuine and unchanged. DMARC tells receivers what to do if checks fail and sends reports." },
    { q: "How do you analyse a phishing email?", a: "Check headers and sender, SPF/DKIM/DMARC, the real link destination, attachment hash in a sandbox, find who received and clicked, then block and report." },
    { q: "What is spear phishing?", a: "A targeted phishing email made for one person or team using their real name, role or work details." }
  ]
},

{
  id: "web-security", icon: "🕸️", group: "more", title: "Web Application Security (OWASP)",
  simple: "Websites can be attacked through their forms and links. OWASP lists the most common web risks.",
  story: "A bank clerk fills forms exactly as written. If you secretly write “and also transfer ₹1 lakh to me” inside the name box and the clerk obeys — that is <b>injection</b>. Good websites never “obey” what users type.",
  what: "Security of websites and web apps. <b>OWASP</b> (Open Worldwide Application Security Project) publishes the <b>OWASP Top 10</b> web risks.",
  why: "Student portals, banking, shopping — everything is a web app. SOC analysts see web attacks in WAF and web-server logs every day.",
  where: "Web server logs (Apache, Nginx, IIS), WAF alerts, bug bounty, developer reviews.",
  how: "Attackers put special text into inputs/URLs → if the app trusts it, the database or browser runs it → data theft or account takeover.",
  extra: `<div class="table-wrap"><table><thead><tr><th>Attack</th><th>Simple meaning</th><th>Sign in logs</th><th>Fix</th></tr></thead><tbody>
<tr><td>SQL Injection</td><td>Database commands inside input</td><td><code>' OR 1=1--</code>, <code>UNION SELECT</code></td><td>Parameterised queries</td></tr>
<tr><td>XSS</td><td>Script inside a page that runs in others' browsers</td><td><code>&lt;script&gt;</code>, <code>onerror=</code></td><td>Output encoding, CSP</td></tr>
<tr><td>CSRF</td><td>Tricking a logged-in user's browser to do an action</td><td>Requests without proper token</td><td>Anti-CSRF tokens</td></tr>
<tr><td>Broken Access Control</td><td>Changing ?id=101 to ?id=102 shows another student's marks</td><td>Many IDs tried in sequence</td><td>Check permission on server</td></tr>
<tr><td>Path Traversal</td><td>Reading server files</td><td><code>../../etc/passwd</code></td><td>Validate file paths</td></tr>
<tr><td>Command Injection</td><td>OS commands inside input</td><td><code>; whoami</code>, <code>| cat</code></td><td>Never pass input to shell</td></tr>
</tbody></table></div>
<h4>HTTP status codes in logs</h4>
<p><b>200</b> OK · <b>301/302</b> redirect · <b>400</b> bad request · <b>401</b> login needed · <b>403</b> forbidden · <b>404</b> not found · <b>500</b> server error · <b>503</b> service unavailable.</p>`,
  points: [
    "<b>OWASP Top 10:2025</b> (latest edition): A01 Broken Access Control · A02 Security Misconfiguration · A03 Software Supply Chain Failures · A04 Cryptographic Failures · A05 Injection · A06 Insecure Design · A07 Authentication Failures · A08 Software or Data Integrity Failures · A09 Security Logging and Alerting Failures · A10 Mishandling of Exceptional Conditions.",
    "Broken Access Control is #1 again (it was also #1 in 2021). SSRF is now part of it.",
    "A09 (Logging and Alerting Failures) is directly about SOC work — no logs or no alerts means attacks go unseen.",
    "Tools ethical hackers use for web testing: <b>Burp Suite</b>, <b>OWASP ZAP</b>."
  ],
  cases: [
    { t: "MOVEit (2023)", x: "A SQL injection hole in the MOVEit file-transfer product was used by a ransomware group to steal data from hundreds of organisations.", l: "An old, simple attack type still causes huge breaches." }
  ],
  think: [
    { q: "Web log shows 300 requests in 1 minute: /result?roll=1001, 1002, 1003 ... from one IP. What is it?", a: "Someone is scraping or testing access control on the results page — possibly downloading every student's result. Check if responses were 200 with data; if yes, it's a data leak — block the IP and inform the developer." }
  ],
  qa: [
    { q: "What is OWASP Top 10?", a: "A list of the ten most critical web application security risks, published by OWASP. The latest edition is 2025, and Broken Access Control is number one." },
    { q: "What is XSS?", a: "Cross-Site Scripting — an attacker injects a script into a web page so it runs in other users' browsers and can steal cookies or sessions." },
    { q: "How do you prevent SQL injection?", a: "Use parameterised queries / prepared statements, validate input, use least-privilege database accounts and a WAF." }
  ]
},

{
  id: "linux", icon: "🐧", group: "more", title: "Linux for SOC Analysts",
  simple: "Most servers run Linux. Know basic commands to read logs and check what is running.",
  story: "Linux commands are like <b>asking the computer short questions</b>: “Who is logged in?” (<code>who</code>), “What is running?” (<code>ps</code>), “Show me the last lines of this register” (<code>tail</code>).",
  what: "The basic Linux commands, files and permissions an analyst needs.",
  why: "Wazuh, web servers, firewalls and cloud servers mostly run Linux. Interviewers often ask “how will you find failed SSH logins?”.",
  where: "Servers, SIEM servers, cloud machines, Kali Linux for practice.",
  how: "Open a terminal → use commands to read logs, search text, check processes and network connections.",
  extra: `<pre><code>pwd  ls -la  cd /var/log           # where am I, list files, move
cat file  less file  tail -f file  # read file, scroll, watch live
grep "Failed password" /var/log/auth.log     # search text
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr
                                   # count failed SSH logins per IP
who  w  last  lastb                # who is logged in, login history, failed logins
ps aux  top                        # running processes, live usage
ss -tulpn                          # which ports are listening
ip a                               # IP address
sudo  su                           # run as admin
chmod 644 file  chown user file    # permissions, owner
find / -mtime -1 -type f 2>/dev/null   # files changed in last 24 hours
sha256sum file                     # file hash
systemctl status wazuh-agent       # service status
journalctl -u ssh                  # service logs
crontab -l                         # scheduled jobs (attackers hide here too)</code></pre>
<h4>Permissions in one line</h4>
<p><code>-rwxr-xr--</code> = owner can read/write/execute, group can read/execute, others can only read. Numbers: r=4, w=2, x=1 → <code>754</code>.</p>
<h4>Important files</h4>
<p><code>/etc/passwd</code> (users) · <code>/etc/shadow</code> (password hashes) · <code>/var/log/auth.log</code> or <code>/var/log/secure</code> (logins) · <code>/etc/crontab</code> (scheduled jobs) · <code>~/.bash_history</code> (commands typed).</p>`,
  points: [],
  cases: [
    { t: "Cryptominer on a server", x: "A cloud server became very slow. <code>top</code> showed a process named “kdevtmpfsi” using 100% CPU — a known cryptocurrency-mining malware.", l: "High CPU with an unknown process name = investigate." }
  ],
  think: [
    { q: "ss -tulpn shows a process named 'kworker' listening on port 4444. Suspicious?", a: "Yes. Real kworker is a kernel thread and never listens on a network port. 4444 is a common hacker tool port. Check the file path and hash, and escalate." }
  ],
  qa: [
    { q: "How do you find failed SSH logins?", a: "Search 'Failed password' in /var/log/auth.log (Ubuntu) or /var/log/secure (RHEL) using grep, then count by IP with sort and uniq -c." },
    { q: "How do you see listening ports in Linux?", a: "ss -tulpn (or netstat -tulpn) shows listening ports with the program name." },
    { q: "What is in /etc/shadow?", a: "Hashed passwords of users. Only root can read it." },
    { q: "What does chmod 755 mean?", a: "Owner can read, write, execute; group and others can read and execute." }
  ]
},

{
  id: "windows-ad", icon: "🪟", group: "more", title: "Windows & Active Directory for SOC",
  simple: "Most office computers run Windows, managed by Active Directory. Know Event Viewer, key commands and AD basics.",
  story: "<b>Active Directory</b> is like the <b>college office master register</b> — every student and staff member, their ID card, department, and which labs they may enter. The <b>Domain Controller</b> is the office that checks the ID card each time.",
  what: "Windows tools for investigation and the basics of Active Directory (AD), the system that manages users and computers in a company.",
  why: "Most attacks target Windows and AD — stealing admin passwords is the attacker's main goal.",
  where: "Company laptops, file servers, domain controllers, Windows event logs in SIEM.",
  how: "Users log in → the Domain Controller checks the password (Kerberos) → gives access based on groups and Group Policy.",
  extra: `<h4>Windows commands</h4>
<pre><code>whoami /all          # who am I, my groups
ipconfig /all        # IP, DNS, MAC
netstat -ano         # connections + process ID
tasklist /v          # running programs
net user             # local users
net localgroup administrators   # who is admin
systeminfo           # OS and patch info
eventvwr.msc         # Event Viewer
services.msc         # services
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
Get-FileHash .\\file.exe -Algorithm SHA256</code></pre>
<h4>Free Sysinternals tools</h4>
<p><b>Process Explorer</b> (detailed Task Manager) · <b>Autoruns</b> (what starts automatically — malware hides here) · <b>TCPView</b> (live connections) · <b>Sysmon</b> (extra detailed logging, loved by SOC teams).</p>
<h4>Active Directory words</h4>
<div class="table-wrap"><table><tbody>
<tr><td><b>Domain</b></td><td>group of computers and users managed together (e.g. rkmshome.local)</td></tr>
<tr><td><b>Domain Controller (DC)</b></td><td>server that checks logins and stores AD</td></tr>
<tr><td><b>OU</b></td><td>Organizational Unit — folder for users/computers (e.g. “Computer Dept”)</td></tr>
<tr><td><b>Group Policy (GPO)</b></td><td>settings pushed to many PCs (password length, USB block)</td></tr>
<tr><td><b>Kerberos</b></td><td>login system of AD using tickets</td></tr>
<tr><td><b>Domain Admins</b></td><td>most powerful group — attackers want to join it</td></tr>
</tbody></table></div>`,
  points: [],
  cases: [
    { t: "Persistence through Run key", x: "Autoruns showed an unsigned program starting from a user's AppData folder through a Run registry key. It was malware that restarted every time the PC booted.", l: "Know where malware hides to survive a restart." }
  ],
  think: [
    { q: "A new account 'support1' was created at 11 PM and added to Domain Admins by an IT user who is on leave. What do you do?", a: "Very suspicious — possible stolen admin account. Escalate as critical, disable the new account (as per playbook), check where the IT user's login came from." }
  ],
  qa: [
    { q: "What is Active Directory?", a: "Microsoft's directory service that stores and manages users, computers, groups and policies in a Windows network." },
    { q: "What is a Domain Controller?", a: "A server running Active Directory that authenticates users and applies policies." },
    { q: "How do you see network connections on Windows?", a: "netstat -ano shows connections with process IDs; match them with tasklist or Task Manager." },
    { q: "What is Group Policy?", a: "A way to push the same security settings to many computers and users from one place." }
  ]
},

{
  id: "wireshark", icon: "🦈", group: "more", title: "Wireshark & Packet Analysis",
  simple: "Wireshark captures and shows every packet on the network — like CCTV for network traffic.",
  story: "At a <b>post office sorting centre</b>, every envelope can be checked: from where, to where, what type. Wireshark lets you open and read every “envelope” (packet).",
  what: "A free packet analyser. A saved capture file is called a <b>PCAP</b>.",
  why: "To see exactly what happened on the network — useful for NOC troubleshooting and SOC investigations.",
  where: "Troubleshooting slow networks, checking suspicious traffic, practice labs (TryHackMe, CyberDefenders).",
  how: "Select network card → start capture → apply a display filter → click a packet → read each layer (Ethernet, IP, TCP, HTTP).",
  extra: `<h4>Filters to remember</h4>
<pre><code>ip.addr == 192.168.1.10        # traffic to/from one IP
ip.src == 10.0.0.5             # only from this source
tcp.port == 443                # one port
dns                            # only DNS
http.request                   # only web requests
tcp.flags.syn == 1 && tcp.flags.ack == 0   # SYN packets (scan / flood)
icmp                           # ping traffic
frame contains "password"      # packets with this text</code></pre>
<p><b>Useful menus:</b> Statistics → Conversations (who talked most), Follow → TCP Stream (read a full conversation), File → Export Objects → HTTP (files downloaded).</p>
<p><b>Command line version:</b> <code>tcpdump -i eth0 port 80</code>.</p>`,
  points: [],
  cases: [
    { t: "Password seen in clear text", x: "A lab capture of FTP or Telnet login shows the username and password in plain text in Wireshark.", l: "This is why we use SFTP/SSH instead of FTP/Telnet." }
  ],
  think: [
    { q: "Many packets with only SYN flag from one IP to many ports. What is it?", a: "A SYN scan — the attacker is checking which ports respond, without completing the handshake." }
  ],
  qa: [
    { q: "What is Wireshark?", a: "A free network protocol analyser that captures packets and shows their details layer by layer." },
    { q: "What is a PCAP?", a: "A packet capture file — saved network traffic that can be opened later in Wireshark." },
    { q: "Filter to show only DNS traffic?", a: "Type dns in the display filter. For a port: tcp.port == 53 or udp.port == 53." }
  ]
},

{
  id: "cloud", icon: "☁️", group: "more", title: "Cloud Security Basics",
  simple: "Cloud means using someone else's computers over the internet. Security is shared between the provider and you.",
  story: "<b>Renting a flat</b>: the owner looks after the building, lift and water tank. You still must <b>lock your own door</b>. In cloud, AWS/Azure/Google protect the data centre; you protect your accounts, settings and data.",
  what: "Protecting data, apps and accounts in cloud platforms like AWS, Microsoft Azure and Google Cloud.",
  why: "Most companies — including your future clients — use cloud. Many breaches happen because of wrong settings, not hacking skill.",
  where: "AWS, Azure, Google Cloud, Microsoft 365, Google Workspace.",
  how: "Use strong identity (MFA, least privilege), correct settings (no public storage), logging (CloudTrail / Azure Activity Log), and monitoring in SIEM.",
  diagram: "cloud",
  points: [
    "<b>IaaS</b> (you get virtual machines, e.g. AWS EC2), <b>PaaS</b> (you get a platform to run code), <b>SaaS</b> (you just use the software, e.g. Gmail).",
    "<b>Shared responsibility</b>: provider secures the cloud; you secure what you put in the cloud.",
    "Common mistakes: <b>public S3 bucket</b> / storage, no MFA on admin account, open ports (22/3389) to 0.0.0.0/0, access keys pushed to GitHub.",
    "<b>IAM</b> = Identity and Access Management — who can do what.",
    "Cloud logs: <b>AWS CloudTrail</b>, <b>Azure Activity Log / Entra ID sign-in logs</b>, <b>Google Cloud Audit Logs</b>.",
    "Cloud security tools: Microsoft Defender for Cloud, AWS GuardDuty, CSPM tools (check misconfigurations)."
  ],
  cases: [
    { t: "Leaked keys on GitHub", x: "A developer uploads code to a public GitHub repo with AWS access keys inside. Bots find the keys within minutes and start costly crypto-mining servers.", l: "Never store passwords or keys in code. Use a secrets manager." }
  ],
  think: [
    { q: "CloudTrail shows a login to the AWS root account from a new country at 3 AM, then 20 new servers created. What is it?", a: "Likely stolen credentials used for crypto-mining. Escalate as critical: disable keys, reset root password, enable MFA, stop unknown servers, review all actions." }
  ],
  qa: [
    { q: "What is the shared responsibility model?", a: "The cloud provider secures the physical data centre and infrastructure; the customer secures their accounts, configuration, applications and data." },
    { q: "IaaS, PaaS, SaaS?", a: "IaaS gives virtual machines (AWS EC2). PaaS gives a platform to run apps (Google App Engine). SaaS gives ready software (Gmail, Microsoft 365)." },
    { q: "Most common cloud security mistake?", a: "Misconfiguration — like public storage buckets, admin accounts without MFA, or ports open to the whole internet." }
  ]
},

{
  id: "ethical-hacking", icon: "🎩", group: "more", title: "Ethical Hacking Basics",
  simple: "Ethical hackers attack systems with written permission to find weaknesses before criminals do.",
  story: "A bank hires a security expert to <b>test its locks and alarms</b>, with a signed letter. If he breaks in, he writes a report: “Your back door lock is weak — fix it.” Without the letter, the same act is a crime.",
  what: "Authorised testing of systems (penetration testing) to find and report vulnerabilities.",
  why: "Defenders who understand attacks detect them better. Many SOC analysts later move into pen testing or red teaming.",
  where: "Penetration tests, bug bounty programs, red team exercises, CTF competitions, practice labs.",
  how: "Get written permission and scope → follow phases → report every finding with risk and fix.",
  diagram: "hacking",
  points: [
    "<b>White hat</b> = ethical, with permission. <b>Black hat</b> = criminal. <b>Grey hat</b> = without permission but not to harm (still illegal).",
    "<b>Red team</b> = attackers (simulation). <b>Blue team</b> = defenders (SOC). <b>Purple team</b> = both working together.",
    "Test types: <b>Black box</b> (no information given), <b>White box</b> (full information), <b>Grey box</b> (some information).",
    "Common tools: <b>Kali Linux</b>, <b>Nmap</b>, <b>Burp Suite</b>, <b>Metasploit</b>, <b>Wireshark</b>, <b>John the Ripper / Hashcat</b> (password testing), <b>Nessus</b>.",
    "<b>OSINT</b> = Open Source Intelligence — information from public sources (LinkedIn, websites, Google).",
    "<b>CTF</b> = Capture The Flag — legal hacking competitions to practise.",
    "⚖️ In India, unauthorised access is an offence under the <b>IT Act, 2000</b> (Sections 43 and 66). Always get written permission.",
    "Certifications to know: <b>CEH</b> (EC-Council), <b>CompTIA Security+</b>, <b>OSCP</b> (advanced), <b>ISC2 CC</b> (free entry-level)."
  ],
  cases: [
    { t: "Bug bounty", x: "Companies like Google, Microsoft and many Indian start-ups pay researchers who report security bugs responsibly through bug bounty programs.", l: "Legal hacking can be a career and an income." }
  ],
  think: [
    { q: "A friend asks you to “test” the college Wi-Fi password using a tool. Should you?", a: "No — not without written permission from the college. Unauthorised access is illegal under the IT Act even if no harm is meant." }
  ],
  qa: [
    { q: "What is ethical hacking?", a: "Legally testing a system, with the owner's written permission, to find vulnerabilities and report them so they can be fixed." },
    { q: "Phases of ethical hacking?", a: "Reconnaissance, Scanning, Gaining access, Maintaining access, Covering tracks (studied, not done to harm), and Reporting." },
    { q: "Red team vs blue team?", a: "Red team plays the attacker to test defences. Blue team defends and detects — the SOC is a blue team." },
    { q: "Vulnerability assessment vs penetration testing?", a: "VA finds and lists weaknesses, often with tools. PT goes further and tries to exploit them to show real impact." }
  ]
},

{
  id: "frameworks", icon: "📜", group: "more", title: "Frameworks, Compliance & Indian Cyber Laws",
  simple: "Rules and standards companies must follow. Knowing their names shows maturity.",
  story: "Colleges follow <b>AICTE norms</b> and get <b>NBA accreditation</b>. Companies follow security standards like <b>ISO 27001</b> and laws like the <b>DPDP Act</b>.",
  what: "Standards (ISO 27001, NIST CSF), industry rules (PCI DSS) and Indian laws (IT Act, DPDP Act, CERT-In directions).",
  why: "Clients and regulators demand them. SOC logs and reports are the proof that a company follows them.",
  where: "Audits, client contracts, bank and payment companies, government projects.",
  how: "Choose a framework → apply controls → monitor → collect evidence → audit → improve.",
  points: [
    "<b>ISO/IEC 27001</b> — international standard for an Information Security Management System (ISMS).",
    "<b>NIST CSF 2.0</b> — 6 functions: <b>Govern, Identify, Protect, Detect, Respond, Recover</b>.",
    "<b>PCI DSS</b> — for card payment data. <b>GDPR</b> — EU privacy law. <b>HIPAA</b> — US health data. <b>SOC 2</b> — audit report for service companies.",
    "<b>CIS Controls / Benchmarks</b> — practical hardening checklists (Wazuh SCA uses them).",
    "<b>IT Act, 2000</b> — India's main cyber law (Sec 43 damage to computer, Sec 66 hacking, Sec 66C identity theft, Sec 66D cheating by impersonation).",
    "<b>CERT-In directions (April 2022)</b> — report specified incidents within <b>6 hours</b>; keep logs for <b>180 days</b> in India.",
    "<b>DPDP Act, 2023</b> + <b>DPDP Rules, 2025</b> (notified November 2025) — protect personal data; penalty up to <b>₹250 crore</b> for failing to keep reasonable security safeguards.",
    "Report cyber fraud in India: call <b>1930</b> or visit <b>cybercrime.gov.in</b>."
  ],
  cases: [
    { t: "Why logs are kept 180 days", x: "Many attacks are found weeks or months later. CERT-In requires 180 days of logs so investigators can rebuild what happened.", l: "Log retention is a legal duty, not just a good habit." }
  ],
  think: [
    { q: "Map to NIST CSF 2.0: installing EDR, watching alerts, restoring from backup.", a: "Installing EDR = Protect. Watching alerts = Detect. Restoring from backup = Recover." }
  ],
  qa: [
    { q: "What is ISO 27001?", a: "An international standard for setting up and improving an Information Security Management System. Companies can get certified." },
    { q: "What is CERT-In?", a: "The Indian Computer Emergency Response Team — the national agency for cyber incidents. It requires certain incidents to be reported within 6 hours." },
    { q: "What is the DPDP Act?", a: "India's Digital Personal Data Protection Act, 2023. With the DPDP Rules 2025, it requires organisations to protect personal data, with penalties up to ₹250 crore." },
    { q: "What are the NIST CSF 2.0 functions?", a: "Govern, Identify, Protect, Detect, Respond, Recover." }
  ]
},

{
  id: "hr-aptitude", icon: "🤝", group: "more", title: "HR Round, Aptitude & Communication",
  simple: "Many students clear the technical round but lose marks here. Prepare these answers just as seriously.",
  story: "Use the <b>STAR</b> method for any “tell me about a time” question: <b>S</b>ituation, <b>T</b>ask, <b>A</b>ction, <b>R</b>esult. Example: “Our lab internet stopped before the practical exam (S). I was asked to help (T). I checked ipconfig, saw 169.254 addresses, and we restarted the DHCP router (A). The exam started on time (R).”",
  what: "The non-technical rounds: HR interview, aptitude test, communication check.",
  why: "SOC/NOC work is shift-based, team-based and needs clear writing. Companies want reliable, honest learners.",
  where: "HR round, manager round, written/online aptitude test.",
  how: "Prepare answers, practise aloud with a friend, keep them short (60–90 seconds), honest and specific.",
  extra: `<h4>Questions to prepare</h4>
<ul>
<li><b>Tell me about yourself</b> — name, diploma, interest in cybersecurity, what you practised (Wazuh lab, TryHackMe), why this role. Under 90 seconds.</li>
<li><b>Why cybersecurity? Why SOC?</b></li>
<li><b>Are you okay with 24×7 rotational shifts, including night shifts?</b> — SOC/NOC runs round the clock. Think honestly before the interview.</li>
<li><b>Are you willing to relocate?</b> <b>Higher studies plans?</b></li>
<li><b>Strengths and weaknesses</b> — give a real weakness and how you are improving it.</li>
<li><b>Where do you see yourself in 3–5 years?</b> — e.g. L2 analyst / incident responder with certifications.</li>
<li><b>How do you stay updated?</b> — CERT-In advisories, The Hacker News, BleepingComputer, TryHackMe.</li>
<li><b>Any questions for us?</b> — ask about training, tools, shift pattern, growth from L1 to L2.</li></ul>
<h4>Aptitude (possible online test)</h4>
<p>Percentages, ratio, time &amp; work, speed &amp; distance, profit &amp; loss, number series, coding-decoding, blood relations, directions, simple grammar. Practise 30 minutes daily on free apps or IndiaBix.</p>
<h4>Write a 4-line incident note (practise this)</h4>
<pre><code>What happened: 25 failed logins on user 'accounts1' from 103.x.x.x
When: 11 Dec 2026, 14:05–14:09 IST
What I checked: IP reported as malicious; no successful login
Action: IP blocked; user informed; ticket #4521 closed as attempted attack</code></pre>
<h4>Resume tips</h4>
<ul><li>One page. Objective: “Seeking SOC/NOC Analyst role…”</li><li>Skills: networking, Linux, Windows, Wazuh basics, Nmap, Wireshark — only what you have really tried.</li><li>Projects, lab work, certificates (Cisco Introduction to Cybersecurity, Fortinet free courses, ISC2 CC).</li></ul>`,
  points: [],
  cases: [],
  think: [
    { q: "You don't know the answer to a technical question. What do you say?", a: "Say honestly: “I am not sure, sir/madam, but I would find it in the documentation or ask my senior.” Then share whatever related point you do know. Never bluff." }
  ],
  qa: [
    { q: "Tell me about yourself.", a: "“I am ___, a final-year Diploma in Computer Engineering student (2027 batch) at Ramakrishna Mission Polytechnic College, Chennai. I became interested in networking and security during my course. I practised with Wazuh, Nmap and Wireshark, and completed some TryHackMe rooms. I want to start my career as a SOC analyst and grow into incident response.”" },
    { q: "Why should we hire you?", a: "“I have strong networking basics, I have practised SOC tools hands-on, I am ready for shift work, and I learn quickly. I will be a reliable L1 analyst from day one and keep improving.”" },
    { q: "Are you okay with night shifts?", a: "Answer honestly. If yes: “Yes, I understand security monitoring must run 24×7 and I am comfortable with rotational shifts.”" }
  ]
}
);
