/*
 * Preparation content for the SOC & NOC Analyst drive.
 * Each topic: id, title, group ("core" = from the pre-placement talk, "extra" = additional),
 * summary, body (HTML), qa (likely interview questions with model answers).
 */
window.PREP = [
/* ───────────────────────── CORE TOPICS (from pre-placement talk) ───────────────────────── */
{
  id: "cwe-cve", group: "core", title: "CWE & CVE",
  summary: "Two public catalogues every analyst uses: CWE names the <em>type</em> of weakness, CVE names one <em>specific</em> vulnerability in one product.",
  body: `
  <h4>Key points</h4>
  <ul>
    <li><b>CVE – Common Vulnerabilities and Exposures.</b> A unique ID for one publicly disclosed vulnerability in a specific product/version. Format: <code>CVE-YEAR-NUMBER</code>, e.g. <code>CVE-2021-44228</code> (Log4Shell, Apache Log4j) or <code>CVE-2017-0144</code> (EternalBlue, Windows SMBv1 — used by WannaCry ransomware).</li>
    <li>The CVE Program is run by MITRE and funded by CISA (USA). IDs are assigned by <b>CNAs</b> (CVE Numbering Authorities) such as Microsoft, Google, Red Hat. Look-up: <code>cve.org</code>. The <b>NVD</b> (<code>nvd.nist.gov</code>) adds CVSS scores, CWE mapping and affected versions.</li>
    <li><b>CWE – Common Weakness Enumeration.</b> A list of software/hardware weakness <em>categories</em> (root causes). Examples: <code>CWE-79</code> Cross-site Scripting, <code>CWE-89</code> SQL Injection, <code>CWE-787</code> Out-of-bounds Write, <code>CWE-22</code> Path Traversal, <code>CWE-798</code> Hard-coded Credentials. MITRE publishes the yearly <b>CWE Top 25</b>.</li>
    <li>Relationship: many CVEs map to one CWE. <i>Analogy: CWE is the disease type; CVE is one specific patient's case.</i></li>
    <li><b>Zero-day:</b> a vulnerability exploited before the vendor has a fix (often before it even has a CVE).</li>
  </ul>
  <div class="callout tip">In an interview, give one real example of each — it shows you've actually looked them up.</div>`,
  qa: [
    { q: "What is the difference between CVE and CWE?", a: "CWE describes a class of weakness (the root cause, e.g. CWE-89 SQL injection). CVE identifies one specific vulnerability in one product (e.g. CVE-2021-44228 in Apache Log4j). A CVE is usually mapped to one or more CWEs." },
    { q: "Where would you check details of a CVE?", a: "cve.org for the official record, and NVD (nvd.nist.gov) for the CVSS score, affected versions and references. I would also check the vendor advisory for the patch, and CISA's Known Exploited Vulnerabilities (KEV) list to see if it is being actively exploited." },
    { q: "What is a zero-day vulnerability?", a: "A flaw that attackers know about and exploit before the vendor has released a patch — defenders have had 'zero days' to fix it." }
  ]
},
{
  id: "nmap-ports", group: "core", title: "Nmap & Network Ports",
  summary: "Nmap discovers hosts, open ports, services and OS on a network. You must know the common port numbers by heart.",
  body: `
  <h4>Nmap essentials</h4>
  <pre><code>nmap -sn 192.168.1.0/24        # host discovery (ping sweep), no port scan
nmap 192.168.1.10              # top 1000 TCP ports
nmap -sS 192.168.1.10          # SYN "half-open" scan (needs root/admin)
nmap -sT 192.168.1.10          # full TCP connect scan
nmap -sU -p 53,161 192.168.1.10 # UDP scan
nmap -sV 192.168.1.10          # service / version detection
nmap -O 192.168.1.10           # OS detection
nmap -A 192.168.1.10           # aggressive: -O -sV scripts traceroute
nmap -p- 192.168.1.10          # all 65535 ports
nmap -Pn 192.168.1.10          # skip ping, treat host as up
nmap --script vuln 192.168.1.10 # NSE vulnerability scripts
nmap -T4 -oN result.txt ...    # faster timing, save output</code></pre>
  <ul>
    <li><b>Port states:</b> open, closed, filtered (firewall dropping), unfiltered, open|filtered, closed|filtered.</li>
    <li><b>SYN scan</b> sends SYN → gets SYN/ACK (open) or RST (closed) → sends RST, never completing the handshake.</li>
    <li>Port ranges: 0–65535. <b>Well-known</b> 0–1023, <b>registered</b> 1024–49151, <b>dynamic/ephemeral</b> 49152–65535.</li>
    <li>SOC view: a single IP touching many ports in a short time in firewall logs = <b>port scan</b> (MITRE T1046 Network Service Discovery).</li>
  </ul>
  <h4>Ports to memorise</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>Port</th><th>Protocol</th><th>Service</th></tr></thead>
    <tbody>
      <tr><td>20, 21</td><td>TCP</td><td>FTP (data, control)</td></tr>
      <tr><td>22</td><td>TCP</td><td>SSH / SFTP</td></tr>
      <tr><td>23</td><td>TCP</td><td>Telnet (insecure, plain text)</td></tr>
      <tr><td>25 / 587 / 465</td><td>TCP</td><td>SMTP / submission / SMTPS</td></tr>
      <tr><td>53</td><td>UDP &amp; TCP</td><td>DNS (TCP for zone transfers and large replies)</td></tr>
      <tr><td>67, 68</td><td>UDP</td><td>DHCP server, client</td></tr>
      <tr><td>69</td><td>UDP</td><td>TFTP</td></tr>
      <tr><td>80 / 443</td><td>TCP</td><td>HTTP / HTTPS</td></tr>
      <tr><td>110 / 995</td><td>TCP</td><td>POP3 / POP3S</td></tr>
      <tr><td>123</td><td>UDP</td><td>NTP (time sync — vital for log timestamps)</td></tr>
      <tr><td>135, 137–139</td><td>TCP/UDP</td><td>MS RPC, NetBIOS</td></tr>
      <tr><td>143 / 993</td><td>TCP</td><td>IMAP / IMAPS</td></tr>
      <tr><td>161, 162</td><td>UDP</td><td>SNMP, SNMP traps (NOC monitoring)</td></tr>
      <tr><td>389 / 636</td><td>TCP</td><td>LDAP / LDAPS (Active Directory)</td></tr>
      <tr><td>445</td><td>TCP</td><td>SMB (file sharing; EternalBlue/WannaCry)</td></tr>
      <tr><td>514</td><td>UDP</td><td>Syslog</td></tr>
      <tr><td>1433 / 3306 / 5432</td><td>TCP</td><td>MS SQL / MySQL / PostgreSQL</td></tr>
      <tr><td>3389</td><td>TCP</td><td>RDP (Remote Desktop) — frequently brute-forced</td></tr>
      <tr><td>5985 / 5986</td><td>TCP</td><td>WinRM HTTP / HTTPS</td></tr>
      <tr><td>8080</td><td>TCP</td><td>HTTP alternate / proxies</td></tr>
      <tr><td>1514 / 1515 / 55000</td><td>TCP</td><td>Wazuh agent traffic / agent enrollment / Wazuh API</td></tr>
    </tbody>
  </table></div>`,
  qa: [
    { q: "What is the difference between -sS and -sT scans?", a: "-sS (SYN scan) sends a SYN and resets after the SYN/ACK, so the TCP handshake is never completed — it's faster and stealthier, but needs root privileges. -sT completes the full three-way handshake using the OS connect() call, so it works without root but is more likely to be logged." },
    { q: "What does 'filtered' mean in Nmap output?", a: "Nmap couldn't tell whether the port is open, because something (usually a firewall) dropped the probe without any reply." },
    { q: "Which port does RDP use, and why is it a concern?", a: "TCP 3389. When exposed to the internet it is a common target for brute-force and credential-stuffing attacks and has been used as an entry point for ransomware. It should sit behind a VPN with MFA." },
    { q: "How would you detect a port scan in a SIEM?", a: "Look for one source IP connecting to many different destination ports (or many hosts) in a short window — e.g. firewall deny logs from one IP to more than 50 ports in one minute — and raise a correlation alert." }
  ]
},
{
  id: "tcp-udp", group: "core", title: "TCP & UDP",
  summary: "The two Transport-layer (Layer 4) protocols. TCP is reliable and connection-oriented; UDP is fast and connectionless.",
  body: `
  <div class="table-wrap"><table>
    <thead><tr><th></th><th>TCP</th><th>UDP</th></tr></thead>
    <tbody>
      <tr><td>Connection</td><td>Connection-oriented (handshake)</td><td>Connectionless</td></tr>
      <tr><td>Reliability</td><td>Acknowledgements, retransmission, ordered delivery</td><td>No guarantee of delivery or order</td></tr>
      <tr><td>Header</td><td>20–60 bytes</td><td>8 bytes</td></tr>
      <tr><td>Speed</td><td>Slower, more overhead</td><td>Faster, low overhead</td></tr>
      <tr><td>Flow / congestion control</td><td>Yes</td><td>No</td></tr>
      <tr><td>Used by</td><td>HTTP/S, SSH, FTP, SMTP, RDP, SMB</td><td>DNS queries, DHCP, SNMP, Syslog, NTP, VoIP, video streaming, TFTP</td></tr>
    </tbody>
  </table></div>
  <h4>Three-way handshake</h4>
  <pre><code>Client  ── SYN ──────────▶  Server
Client  ◀── SYN-ACK ──────  Server
Client  ── ACK ──────────▶  Server   (connection established)

Termination: FIN → ACK → FIN → ACK   (four-way)   |  RST = abrupt reset</code></pre>
  <ul>
    <li><b>TCP flags:</b> SYN, ACK, FIN, RST, PSH, URG.</li>
    <li><b>Security relevance:</b> <i>SYN flood</i> (many SYNs, never ACK — exhausts the server's connection table); <i>UDP amplification DDoS</i> using DNS/NTP/memcached reflectors; <i>SYN scan</i> uses half-open connections.</li>
  </ul>`,
  qa: [
    { q: "Explain the TCP three-way handshake.", a: "The client sends SYN with an initial sequence number; the server replies SYN-ACK, acknowledging it and sending its own sequence number; the client replies ACK. The connection is then established." },
    { q: "Why does DNS use UDP?", a: "Queries and replies are small and need to be fast; the overhead of a TCP handshake isn't worth it. DNS falls back to TCP for zone transfers and responses that are too large for UDP." },
    { q: "What is a SYN flood attack?", a: "A DoS attack where the attacker sends many SYN packets (often with spoofed source IPs) and never completes the handshake, filling the server's half-open connection queue so real users can't connect. Mitigations include SYN cookies, rate limiting and DDoS protection." }
  ]
},
{
  id: "siem-soc", group: "core", title: "SIEM, SOC & Managed SOC",
  summary: "A SIEM collects and correlates logs; the SOC is the team that watches it 24×7; a managed SOC is a SOC delivered as a service to client companies.",
  body: `
  <h4>SIEM – Security Information and Event Management</h4>
  <ul>
    <li>Collects logs from firewalls, servers, endpoints, AD, cloud, etc. → <b>parses/normalises</b> them → <b>enriches</b> (geo-IP, threat intel) → <b>correlates</b> with rules → raises <b>alerts</b> → dashboards, search, reports, long-term retention for compliance.</li>
    <li>Collection methods: agents, Syslog, Windows Event Forwarding, APIs.</li>
    <li>Common SIEMs: <b>Splunk</b>, <b>Microsoft Sentinel</b>, <b>IBM QRadar</b>, <b>Elastic Security</b>, <b>Wazuh</b> (open source), LogRhythm, ArcSight.</li>
    <li>Correlation example: <i>10 failed logins followed by 1 successful login from the same IP within 5 minutes → "Possible brute-force success".</i></li>
  </ul>
  <h4>SOC – Security Operations Centre</h4>
  <ul>
    <li>People + process + technology to <b>monitor, detect, analyse, respond to</b> and report on security incidents, usually 24×7 in shifts.</li>
    <li>Functions: alert monitoring &amp; triage, incident response, threat hunting, vulnerability management, threat intelligence, reporting.</li>
  </ul>
  <h4>Managed SOC / SOC-as-a-Service / MSSP / MDR</h4>
  <ul>
    <li>An external provider runs the SOC for many client organisations. Analysts monitor several clients' environments, follow each client's SLA and escalation matrix, and send reports.</li>
    <li><b>MSSP</b> = Managed Security Service Provider. <b>MDR</b> = Managed Detection &amp; Response (adds active response).</li>
  </ul>
  <h4>SOC vs NOC (your role covers both)</h4>
  <div class="table-wrap"><table>
    <thead><tr><th></th><th>SOC</th><th>NOC</th></tr></thead>
    <tbody>
      <tr><td>Goal</td><td>Security — confidentiality, integrity</td><td>Availability &amp; performance of network/servers</td></tr>
      <tr><td>Watches for</td><td>Attacks, malware, policy violations</td><td>Outages, high CPU/bandwidth, link down, latency</td></tr>
      <tr><td>Tools</td><td>SIEM, EDR, IDS/IPS, SOAR</td><td>Zabbix, Nagios, PRTG, SolarWinds, Grafana</td></tr>
    </tbody>
  </table></div>`,
  qa: [
    { q: "What is a SIEM and why does an organisation need one?", a: "A SIEM centralises logs from all systems, normalises them and applies correlation rules to detect suspicious activity in real time. Without it, analysts would have to check each device separately and wouldn't see attacks that span several systems. It also stores logs for investigations and compliance." },
    { q: "Name some SIEM tools.", a: "Splunk, Microsoft Sentinel, IBM QRadar, Elastic Security, and Wazuh, which is open source." },
    { q: "What is a managed SOC?", a: "A SOC run by a service provider for multiple client organisations. The provider supplies the analysts, tools and 24×7 monitoring, and works to agreed SLAs for response and reporting." },
    { q: "What is the difference between a SOC and a NOC?", a: "A NOC keeps networks and services up and performing well; a SOC protects them from security threats. A NOC alert is 'link down' or 'CPU 95%'; a SOC alert is 'brute-force attempt' or 'malware detected'." }
  ]
},
{
  id: "analyst-levels", group: "core", title: "L1 / L2 / L3 Analyst",
  summary: "SOC teams are tiered. As a fresher you'll join as an L1 analyst — know exactly what L1 does and when to escalate.",
  body: `
  <div class="table-wrap"><table>
    <thead><tr><th>Level</th><th>Responsibilities</th></tr></thead>
    <tbody>
      <tr><td><b>L1 – Triage / Monitoring</b></td><td>Watch the SIEM queue, do first analysis of each alert, decide true vs false positive, enrich (IP reputation, user, asset), follow the playbook, raise a ticket, escalate to L2 with clear notes, shift handover.</td></tr>
      <tr><td><b>L2 – Incident Responder</b></td><td>Deeper investigation, correlate across sources, determine scope and impact, containment (isolate host, block IP, disable account), recommend remediation, tune rules.</td></tr>
      <tr><td><b>L3 – Threat Hunter / Expert</b></td><td>Proactive threat hunting, malware analysis, forensics, detection engineering (writing new rules), leading major incidents.</td></tr>
      <tr><td><b>SOC Manager</b></td><td>People, shifts, SLAs, metrics, client reporting.</td></tr>
    </tbody>
  </table></div>
  <h4>Terms an L1 must know</h4>
  <ul>
    <li><b>True positive</b> – alert fired, and it really is malicious. <b>False positive</b> – alert fired, but the activity is benign. <b>False negative</b> – an attack happened, but no alert (the most dangerous). <b>True negative</b> – no alert, nothing bad.</li>
    <li><b>MTTD / MTTR</b> – Mean Time To Detect / Respond. <b>SLA</b> – agreed response time per severity (e.g. Critical within 15 minutes).</li>
    <li><b>Escalation matrix</b> – who to call for what severity. <b>Ticketing</b> – ServiceNow, Jira, TheHive.</li>
    <li>Good ticket notes: what fired, when, source/destination, user, host, what you checked, your verdict and why.</li>
  </ul>`,
  qa: [
    { q: "What does an L1 SOC analyst do?", a: "Monitors alerts in the SIEM, does the first triage of each one — gathering context like IP reputation, user and host details — decides whether it is a true or false positive, documents it in a ticket, and escalates genuine incidents to L2 according to the playbook and SLA." },
    { q: "What is a false positive? How do you handle many of them?", a: "An alert raised on legitimate activity. I would document why it's benign, close it, and if the same pattern keeps recurring, suggest tuning the rule (e.g. whitelisting a known scanner or backup server) to the L2/engineering team — without disabling detection entirely." },
    { q: "Which is worse — a false positive or a false negative?", a: "A false negative, because a real attack goes unnoticed. False positives waste time and cause alert fatigue, but they're visible." },
    { q: "When would you escalate an alert to L2?", a: "When it's confirmed or likely malicious, beyond my playbook's scope, affects a critical asset or privileged account, shows signs of spread, or the SLA requires it. I escalate with all evidence collected so far." }
  ]
},
{
  id: "soar", group: "core", title: "SOAR",
  summary: "Security Orchestration, Automation and Response — tools that connect security products and run playbooks automatically, so analysts aren't doing repetitive steps by hand.",
  body: `
  <ul>
    <li><b>Orchestration</b> – connecting tools via APIs (SIEM, EDR, firewall, email, threat intel, ticketing).</li>
    <li><b>Automation</b> – running steps without human effort (enrich IPs, check hashes, block a sender).</li>
    <li><b>Response</b> – case management and coordinated actions, with human approval where needed.</li>
    <li>Tools: <b>Splunk SOAR</b> (formerly Phantom), <b>Palo Alto Cortex XSOAR</b>, <b>IBM QRadar SOAR</b>, <b>Microsoft Sentinel playbooks</b> (Logic Apps), open-source <b>Shuffle</b>, <b>TheHive + Cortex</b>.</li>
  </ul>
  <h4>Example automated phishing playbook</h4>
  <pre><code>User reports email ─▶ SOAR extracts sender, URLs, attachments
   ─▶ checks URLs/hashes on VirusTotal & threat-intel feeds
   ─▶ if malicious: block sender domain, delete email from all mailboxes,
                    block URL on proxy, open ticket, notify user
   ─▶ if clean: close with note, reply to user</code></pre>
  <div class="callout"><b>SIEM vs SOAR:</b> the SIEM <i>detects</i> and raises the alert; SOAR <i>acts</i> on it.</div>`,
  qa: [
    { q: "What is SOAR, and how is it different from SIEM?", a: "SOAR automates and orchestrates the response to alerts using playbooks that call other tools' APIs. A SIEM collects logs and detects threats; SOAR takes the SIEM's alerts and performs enrichment and response actions automatically, reducing response time and analyst workload." },
    { q: "Give an example of a task you would automate.", a: "Enrichment of every alert: looking up the source IP on AbuseIPDB, the file hash on VirusTotal, and adding the user's department and the host's owner to the ticket — that's repetitive and identical every time." }
  ]
},
{
  id: "edr-xdr", group: "core", title: "EDR & XDR",
  summary: "EDR watches and responds on endpoints (laptops, servers). XDR extends that visibility across endpoints, network, email, cloud and identity.",
  body: `
  <h4>EDR – Endpoint Detection and Response</h4>
  <ul>
    <li>An agent on each endpoint continuously records process launches, file changes, registry changes, network connections, logins.</li>
    <li>Detects by <b>behaviour</b> (e.g. Word spawning PowerShell, mass file encryption), not only signatures.</li>
    <li>Response actions: <b>isolate host</b> from the network, kill process, quarantine file, collect forensic data, remote shell.</li>
    <li>Products: <b>CrowdStrike Falcon</b>, <b>Microsoft Defender for Endpoint</b>, <b>SentinelOne</b>, Sophos Intercept X, Trend Micro, Wazuh (open-source agent with XDR features).</li>
  </ul>
  <h4>Antivirus vs EDR</h4>
  <p>Traditional AV is mainly <b>signature-based prevention</b> of known malware. EDR adds <b>behavioural detection, full visibility (telemetry), investigation and response</b>, which catches fileless attacks and unknown malware.</p>
  <h4>XDR – Extended Detection and Response</h4>
  <ul>
    <li>Correlates data from endpoints <b>+</b> network <b>+</b> email <b>+</b> cloud <b>+</b> identity in one platform, so one incident appears as one story.</li>
    <li>Products: <b>Palo Alto Cortex XDR</b>, <b>Microsoft Defender XDR</b>, <b>Trend Vision One</b>, CrowdStrike Falcon Insight XDR.</li>
  </ul>`,
  qa: [
    { q: "What is the difference between antivirus and EDR?", a: "Antivirus mainly blocks known malware by signature. EDR continuously records endpoint activity, detects suspicious behaviour even with no known signature, and lets analysts investigate and respond — for example isolating a host or killing a process remotely." },
    { q: "An EDR alert says a host is running ransomware. What do you do first?", a: "Isolate the host from the network through the EDR immediately to stop spread, then escalate per the ransomware playbook — capture the alert details, process tree, file hash and user, and check whether other hosts show the same indicators." },
    { q: "What is XDR?", a: "Extended Detection and Response — it combines telemetry from endpoints, network, email, cloud and identity, and correlates them so the analyst sees the whole attack chain in one place." }
  ]
},
{
  id: "ids-ips", group: "core", title: "IDS & IPS",
  summary: "IDS detects and alerts; IPS sits inline and blocks. Both inspect traffic against signatures or anomalies.",
  body: `
  <div class="table-wrap"><table>
    <thead><tr><th></th><th>IDS (Intrusion Detection System)</th><th>IPS (Intrusion Prevention System)</th></tr></thead>
    <tbody>
      <tr><td>Placement</td><td>Out-of-band — copy of traffic (SPAN port / TAP)</td><td>Inline — traffic passes through it</td></tr>
      <tr><td>Action</td><td>Alerts only (passive)</td><td>Alerts <b>and</b> blocks/drops (active)</td></tr>
      <tr><td>Risk</td><td>Attack may succeed before someone acts</td><td>A false positive can block legitimate traffic</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><b>Detection methods:</b> signature-based (known patterns — fast, misses new attacks), anomaly-based (deviation from a baseline — catches new attacks, more false positives), stateful protocol analysis.</li>
    <li><b>NIDS</b> (network) vs <b>HIDS</b> (host-based, e.g. Wazuh/OSSEC on a server).</li>
    <li>Tools: <b>Snort</b>, <b>Suricata</b>, <b>Zeek</b> (network monitoring), and IPS modules built into next-generation firewalls (Palo Alto, Fortinet FortiGate, Check Point).</li>
    <li><b>Firewall vs IPS:</b> a firewall allows/denies by IP, port and protocol (and apps in NGFWs); an IPS inspects packet <i>content</i> for attack patterns.</li>
  </ul>
  <h4>Sample Snort/Suricata rule</h4>
  <pre><code>alert tcp any any -> $HOME_NET 22 (msg:"Inbound SSH connection attempt";
  flags:S; sid:1000001; rev:1;)</code></pre>`,
  qa: [
    { q: "What's the difference between IDS and IPS?", a: "An IDS monitors a copy of the traffic and raises alerts; an IPS sits inline and can drop malicious packets in real time. IDS is passive, IPS is active." },
    { q: "Signature-based vs anomaly-based detection?", a: "Signature-based matches known attack patterns — accurate for known threats but blind to new ones. Anomaly-based learns normal behaviour and flags deviations — it can catch zero-days but produces more false positives." },
    { q: "Name an open-source IDS.", a: "Snort and Suricata are open-source network IDS/IPS engines; Zeek is a network security monitor; Wazuh/OSSEC is a host-based IDS." }
  ]
},
{
  id: "mitre", group: "core", title: "MITRE ATT&CK",
  summary: "A free, global knowledge base of real attacker behaviour, organised as Tactics (the goal) → Techniques (how) → Procedures (exact implementation).",
  body: `
  <ul>
    <li>Maintained by MITRE at <code>attack.mitre.org</code>. Matrices: <b>Enterprise</b> (Windows, Linux, macOS, cloud, network), <b>Mobile</b>, <b>ICS</b>.</li>
    <li><b>Tactic</b> = <i>why</i> — the attacker's goal at that stage. <b>Technique</b> = <i>how</i> — ID like <code>T1566</code> Phishing. <b>Sub-technique</b> — <code>T1566.001</code> Spearphishing Attachment. <b>Procedure</b> = how a specific group or malware did it.</li>
  </ul>
  <h4>The 14 Enterprise tactics (in order)</h4>
  <ol>
    <li>Reconnaissance</li><li>Resource Development</li><li>Initial Access</li><li>Execution</li><li>Persistence</li>
    <li>Privilege Escalation</li><li>Defense Evasion</li><li>Credential Access</li><li>Discovery</li><li>Lateral Movement</li>
    <li>Collection</li><li>Command and Control</li><li>Exfiltration</li><li>Impact</li>
  </ol>
  <h4>Techniques worth knowing</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>ID</th><th>Technique</th><th>Tactic</th></tr></thead>
    <tbody>
      <tr><td>T1566</td><td>Phishing</td><td>Initial Access</td></tr>
      <tr><td>T1078</td><td>Valid Accounts</td><td>Initial Access / Persistence</td></tr>
      <tr><td>T1059.001</td><td>PowerShell</td><td>Execution</td></tr>
      <tr><td>T1053</td><td>Scheduled Task/Job</td><td>Persistence / Execution</td></tr>
      <tr><td>T1110</td><td>Brute Force</td><td>Credential Access</td></tr>
      <tr><td>T1003</td><td>OS Credential Dumping (e.g. Mimikatz)</td><td>Credential Access</td></tr>
      <tr><td>T1046</td><td>Network Service Discovery (port scan)</td><td>Discovery</td></tr>
      <tr><td>T1021</td><td>Remote Services (RDP, SMB, SSH)</td><td>Lateral Movement</td></tr>
      <tr><td>T1486</td><td>Data Encrypted for Impact (ransomware)</td><td>Impact</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><b>Uses in a SOC:</b> tag alerts with technique IDs (Wazuh and most SIEMs do this), find detection gaps, describe incidents in a common language, plan threat hunts.</li>
    <li>Related model: <b>Lockheed Martin Cyber Kill Chain</b> — Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command &amp; Control, Actions on Objectives.</li>
  </ul>`,
  qa: [
    { q: "What is MITRE ATT&CK?", a: "A publicly available knowledge base of adversary tactics and techniques based on real-world observations. SOCs use it to classify alerts, map detection coverage and communicate about attacks in a standard way." },
    { q: "Difference between a tactic and a technique?", a: "A tactic is the attacker's objective (e.g. Credential Access); a technique is the method used to achieve it (e.g. T1110 Brute Force)." },
    { q: "Map this to ATT&CK: many failed RDP logins followed by a success.", a: "T1110 Brute Force under Credential Access, then T1078 Valid Accounts once they log in, and T1021.001 Remote Desktop Protocol if they use it to move to other machines (Lateral Movement)." }
  ]
},
{
  id: "custom-rules", group: "core", title: "Custom Detection Rules",
  summary: "Writing your own rules to detect threats specific to your environment and to tune out noise. Expect a question on Wazuh rules and maybe Sigma/YARA.",
  body: `
  <h4>Wazuh custom rule</h4>
  <p>Custom rules go in <code>/var/ossec/etc/rules/local_rules.xml</code> on the Wazuh manager, using IDs <b>100000–120000</b>. Rule levels range 0–15 (higher = more severe).</p>
  <pre><code>&lt;group name="local,sshd,authentication_failures,"&gt;
  &lt;rule id="100100" level="10" frequency="5" timeframe="60"&gt;
    &lt;if_matched_sid&gt;5716&lt;/if_matched_sid&gt;   &lt;!-- sshd authentication failed --&gt;
    &lt;same_srcip /&gt;
    &lt;description&gt;SSH brute force: 5 failed logins from same IP in 60s&lt;/description&gt;
    &lt;mitre&gt;&lt;id&gt;T1110&lt;/id&gt;&lt;/mitre&gt;
  &lt;/rule&gt;
&lt;/group&gt;</code></pre>
  <pre><code># test the rule against a sample log line
/var/ossec/bin/wazuh-logtest
# apply
systemctl restart wazuh-manager</code></pre>
  <h4>Other rule formats</h4>
  <ul>
    <li><b>Sigma</b> – vendor-neutral YAML detection rules, converted into Splunk, Sentinel, Elastic queries.</li>
    <li><b>YARA</b> – pattern rules to identify malware files by strings/bytes.</li>
    <li><b>Snort/Suricata</b> – network traffic rules (see IDS/IPS).</li>
    <li><b>Splunk SPL</b> example: <code>index=wineventlog EventCode=4625 | stats count by src_ip | where count &gt; 10</code></li>
  </ul>
  <h4>Good rule-writing practice</h4>
  <ul>
    <li>Start from a use case ("detect new admin account created outside office hours").</li>
    <li>Test with real and simulated logs; measure false positives before enabling.</li>
    <li>Add context — MITRE ID, severity, clear description, link to playbook.</li>
    <li>Tune with exceptions (known service accounts, scanners) rather than disabling the rule.</li>
  </ul>`,
  qa: [
    { q: "Why write custom rules when the SIEM has default ones?", a: "Default rules are generic. Every environment has its own critical assets, applications and normal behaviour, so custom rules catch threats specific to it and tune out noise from known benign activity." },
    { q: "Where are custom rules stored in Wazuh, and what ID range is used?", a: "In /var/ossec/etc/rules/local_rules.xml (or another file in that folder) on the manager, with rule IDs from 100000 to 120000. You test them with wazuh-logtest and restart the manager to apply them." },
    { q: "Write the logic for a rule detecting a brute-force attack.", a: "Trigger when the same source IP produces N or more failed authentication events (e.g. Windows 4625 or sshd failures) within T seconds — for example 5 in 60 seconds — at high severity, tagged MITRE T1110. A second, higher-severity rule fires if a successful login from that IP follows." }
  ]
},
{
  id: "wazuh", group: "core", title: "Wazuh — Agent, Manager, Indexer, Dashboard",
  summary: "Free, open-source security platform providing SIEM and XDR features. Very likely to be used in hands-on questions — install it in a lab if you can.",
  body: `
  <h4>Architecture</h4>
  <pre><code>[Endpoints: Wazuh agents] ──1514/TCP──▶ [Wazuh server / manager] ──▶ [Wazuh indexer] ◀── [Wazuh dashboard (web UI)]
   (enroll on 1515/TCP)                 decoders → rules → alerts          stores & searches     visualise, manage
                                         API on 55000/TCP</code></pre>
  <ul>
    <li><b>Wazuh agent</b> – lightweight, installed on Windows, Linux, macOS, etc. Collects logs, file-integrity data, inventory, config checks; runs active-response commands.</li>
    <li><b>Wazuh server (manager)</b> – receives agent data, <b>decodes</b> it, applies <b>rules</b>, generates alerts, manages agents, exposes the REST API.</li>
    <li><b>Wazuh indexer</b> – stores and indexes alerts and events for search (based on OpenSearch).</li>
    <li><b>Wazuh dashboard</b> – web interface for alerts, agents, compliance and configuration.</li>
  </ul>
  <h4>Key capabilities</h4>
  <ul>
    <li>Log data analysis · <b>File Integrity Monitoring (FIM / syscheck)</b> · <b>Vulnerability detection</b> · <b>Security Configuration Assessment (SCA)</b> against CIS benchmarks · Malware/rootkit detection · <b>Active response</b> (e.g. block an IP after brute force) · Regulatory compliance dashboards (PCI DSS, HIPAA, GDPR, NIST 800-53) · MITRE ATT&amp;CK mapping · Cloud and container monitoring.</li>
  </ul>
  <h4>Agent management</h4>
  <ul>
    <li>Main config: <code>/var/ossec/etc/ossec.conf</code> (Linux). On Windows: <code>C:\\Program Files (x86)\\ossec-agent\\ossec.conf</code>.</li>
    <li>Agents can be grouped; group config is pushed centrally via <code>agent.conf</code>.</li>
    <li>List agents: <code>/var/ossec/bin/agent_control -l</code> · Manage keys: <code>/var/ossec/bin/manage_agents</code> · Or via the dashboard / API.</li>
    <li>Agent statuses: Active, Disconnected, Pending, Never connected. A disconnected agent is itself worth investigating.</li>
    <li>Alerts are written to <code>/var/ossec/logs/alerts/alerts.json</code> on the manager.</li>
  </ul>
  <div class="callout tip"><b>Lab idea (one evening):</b> run the Wazuh OVA or the all-in-one install on a VM, add a Windows VM as an agent, then trigger failed logins, create a user, and modify a monitored file — and watch the alerts.</div>`,
  qa: [
    { q: "What are the main components of Wazuh?", a: "The Wazuh agent on endpoints, the Wazuh server (manager) that analyses data with decoders and rules, the Wazuh indexer that stores alerts, and the Wazuh dashboard web UI." },
    { q: "What is File Integrity Monitoring?", a: "Watching important files and directories for changes — creation, modification, deletion, permission changes — and alerting on them. In Wazuh it's the syscheck module, configured in ossec.conf. It helps detect tampering, such as changes to /etc/passwd or web-server files." },
    { q: "What is active response in Wazuh?", a: "Automatic actions run on the agent when a rule fires — for example running firewall-drop to block an attacker's IP for 10 minutes after an SSH brute-force alert." },
    { q: "An agent shows 'Disconnected'. What do you check?", a: "Whether the host is powered on and reachable, whether the agent service is running, network/firewall access to the manager on port 1514, and the agent's ossec.log for errors. I would also consider whether someone deliberately stopped it — that can be an attacker covering tracks." }
  ]
},
{
  id: "cvss", group: "core", title: "CVSS Score & Vector",
  summary: "The Common Vulnerability Scoring System gives a 0–10 severity score; the vector string shows exactly how that score was calculated.",
  body: `
  <ul>
    <li>Maintained by <b>FIRST</b>. Version <b>3.1</b> is still the most widely used; <b>CVSS 4.0</b> was released in November 2023 and is being adopted.</li>
    <li>Metric groups: <b>Base</b> (the vulnerability itself), <b>Temporal</b> (v3.1; called <b>Threat</b> in v4.0 — exploit maturity), <b>Environmental</b> (your organisation's context).</li>
  </ul>
  <h4>Severity ratings</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>Score</th><th>Severity</th></tr></thead>
    <tbody><tr><td>0.0</td><td>None</td></tr><tr><td>0.1 – 3.9</td><td>Low</td></tr><tr><td>4.0 – 6.9</td><td>Medium</td></tr><tr><td>7.0 – 8.9</td><td>High</td></tr><tr><td>9.0 – 10.0</td><td>Critical</td></tr></tbody>
  </table></div>
  <h4>Reading a v3.1 vector</h4>
  <pre><code>CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H   →  9.8 Critical</code></pre>
  <div class="table-wrap"><table>
    <thead><tr><th>Metric</th><th>Meaning</th><th>Values</th></tr></thead>
    <tbody>
      <tr><td>AV</td><td>Attack Vector</td><td>N Network · A Adjacent · L Local · P Physical</td></tr>
      <tr><td>AC</td><td>Attack Complexity</td><td>L Low · H High</td></tr>
      <tr><td>PR</td><td>Privileges Required</td><td>N None · L Low · H High</td></tr>
      <tr><td>UI</td><td>User Interaction</td><td>N None · R Required</td></tr>
      <tr><td>S</td><td>Scope</td><td>U Unchanged · C Changed (impact goes beyond the vulnerable component)</td></tr>
      <tr><td>C / I / A</td><td>Confidentiality / Integrity / Availability impact</td><td>H High · L Low · N None</td></tr>
    </tbody>
  </table></div>
  <p>So the example reads: <i>exploitable over the network, easy, no login needed, no user action, full loss of confidentiality, integrity and availability.</i> Log4Shell (CVE-2021-44228) scored <b>10.0</b> because its scope is Changed (S:C).</p>
  <div class="callout warn">CVSS measures <b>severity, not risk</b>. For prioritising patches, also consider whether it's actively exploited (CISA KEV list, EPSS probability) and how critical/exposed the affected asset is.</div>`,
  qa: [
    { q: "What is CVSS?", a: "The Common Vulnerability Scoring System, maintained by FIRST, which rates vulnerability severity from 0 to 10 using standard metrics, so organisations can compare and prioritise vulnerabilities." },
    { q: "Decode AV:N/AC:L/PR:N/UI:N.", a: "Attack Vector Network — exploitable remotely; Attack Complexity Low — no special conditions; Privileges Required None — no login needed; User Interaction None — no victim action needed. That combination is the most dangerous: remotely exploitable by anyone." },
    { q: "What score range is 'High'?", a: "7.0 to 8.9. 9.0–10.0 is Critical, 4.0–6.9 Medium, 0.1–3.9 Low." },
    { q: "Should you always patch the highest CVSS first?", a: "Not blindly. A 7.5 on an internet-facing server that's being actively exploited (on the CISA KEV list) may be more urgent than a 9.8 on an isolated lab machine. Combine CVSS with exploitability and asset criticality." }
  ]
},
{
  id: "dlp", group: "core", title: "DLP – Data Loss Prevention",
  summary: "Tools and policies that stop sensitive data leaving the organisation — whether by accident or on purpose.",
  body: `
  <ul>
    <li><b>Data states:</b> at rest (stored), in motion (on the network / email), in use (open on an endpoint).</li>
    <li><b>Types:</b> Endpoint DLP (USB, print, copy-paste, uploads), Network DLP (email, web traffic), Cloud DLP (SharePoint, OneDrive, Google Drive, SaaS).</li>
    <li><b>How it detects:</b> keywords, regular expressions (credit-card, Aadhaar, PAN patterns), document fingerprinting, exact data match, sensitivity labels/classification.</li>
    <li><b>Actions:</b> audit/monitor, warn user, block, encrypt, quarantine, notify the manager.</li>
    <li>Products: <b>Microsoft Purview DLP</b>, Symantec (Broadcom) DLP, Forcepoint DLP, Trellix DLP, Netskope.</li>
    <li>Why it matters in India: the <b>Digital Personal Data Protection (DPDP) Act, 2023</b> places obligations on organisations to protect personal data.</li>
  </ul>
  <h4>Typical DLP alert an L1 handles</h4>
  <p><i>"User X attempted to upload 'Customer_List.xlsx' containing 2,400 PAN numbers to a personal Google Drive — blocked."</i> → verify the user and file, check whether it's a business need or a policy violation, check for other attempts, escalate to the data owner / HR as per policy.</p>`,
  qa: [
    { q: "What is DLP?", a: "Data Loss Prevention — a set of tools and policies that identify sensitive data and monitor or block it from leaving the organisation through email, web uploads, USB drives, cloud storage or printing." },
    { q: "How does DLP identify sensitive data?", a: "Using patterns like regular expressions for card or ID numbers, keywords, fingerprints of specific documents, and classification labels that users or tools attach to files." },
    { q: "Insider threat vs accidental leak — how would DLP help with each?", a: "For accidental leaks it can warn or block the user in the moment (e.g. sending a file to the wrong external address). For insiders it logs and blocks repeated attempts to exfiltrate data, giving the SOC evidence to investigate." }
  ]
},
{
  id: "nessus", group: "core", title: "Nessus – Vulnerability Scanning",
  summary: "Tenable's vulnerability scanner. It finds missing patches, misconfigurations and weak settings and ranks them by severity.",
  body: `
  <ul>
    <li>Editions: <b>Nessus Essentials</b> (free, up to 16 IPs — great for practice), Nessus Professional, and Tenable Vulnerability Management (cloud) for enterprises.</li>
    <li>Uses <b>plugins</b> (checks written in NASL), updated continuously.</li>
    <li>Web UI on <code>https://localhost:8834</code>.</li>
    <li><b>Credentialed scan</b> (logs in with SSH/Windows credentials → sees installed patches, very accurate) vs <b>non-credentialed</b> (outside view only, like an attacker).</li>
    <li>Scan templates: Basic Network Scan, Advanced Scan, Web Application Tests, Malware Scan, compliance audits (CIS).</li>
    <li>Results ranked Critical / High / Medium / Low / Info (from CVSS, plus Tenable's VPR score), with CVE IDs and solutions.</li>
    <li>Alternatives: <b>OpenVAS / Greenbone</b> (open source), Qualys, Rapid7 InsightVM.</li>
  </ul>
  <h4>Vulnerability management cycle</h4>
  <pre><code>Asset discovery → Scan → Analyse & prioritise → Remediate (patch/config) → Rescan to verify → Report</code></pre>
  <div class="table-wrap"><table>
    <thead><tr><th>Nmap</th><th>Nessus</th><th>Penetration test</th></tr></thead>
    <tbody><tr><td>Finds hosts, open ports, services</td><td>Finds known vulnerabilities on those services</td><td>A human actually exploits weaknesses to prove impact</td></tr></tbody>
  </table></div>`,
  qa: [
    { q: "What is Nessus used for?", a: "Automated vulnerability scanning — it checks hosts for known vulnerabilities, missing patches and misconfigurations and produces a prioritised report with CVE references and remediation advice." },
    { q: "Credentialed vs non-credentialed scan?", a: "A credentialed scan logs in to the target and can read installed software and patch levels, so it's far more accurate with fewer false positives. A non-credentialed scan sees only what's exposed over the network." },
    { q: "Difference between a vulnerability scan and a penetration test?", a: "A scan is automated and lists potential vulnerabilities. A pen test is a manual, authorised attack simulation that tries to exploit them to show real impact." }
  ]
},
{
  id: "threat-intel", group: "core", title: "Threat Intelligence",
  summary: "Evidence-based information about attackers and their indicators, used to detect, prioritise and respond faster.",
  body: `
  <ul>
    <li><b>Types:</b> <i>Strategic</i> (for management — trends, risks), <i>Tactical</i> (attacker TTPs), <i>Operational</i> (specific campaigns), <i>Technical</i> (IOCs).</li>
    <li><b>IOC – Indicator of Compromise:</b> evidence of an attack that already happened — malicious IPs, domains, URLs, file hashes (MD5/SHA-1/SHA-256), email senders, registry keys.</li>
    <li><b>IOA – Indicator of Attack:</b> behaviour showing an attack in progress (e.g. Office spawning PowerShell that downloads a file).</li>
    <li><b>Pyramid of Pain</b> (bottom → top, easiest → hardest for the attacker to change): Hash values → IP addresses → Domain names → Network/host artifacts → Tools → <b>TTPs</b>.</li>
    <li><b>Lifecycle:</b> Direction/Planning → Collection → Processing → Analysis → Dissemination → Feedback.</li>
    <li><b>Sharing standards:</b> STIX (format) and TAXII (transport). <b>TLP</b> (Traffic Light Protocol) labels sharing limits: TLP:RED, TLP:AMBER, TLP:GREEN, TLP:CLEAR.</li>
  </ul>
  <h4>Free tools an L1 uses daily</h4>
  <p><b>VirusTotal</b> (files, hashes, URLs, IPs), <b>AbuseIPDB</b> (IP reputation), <b>AlienVault OTX</b>, <b>URLscan.io</b>, <b>abuse.ch</b> (URLhaus, MalwareBazaar, ThreatFox), <b>Cisco Talos</b>, <b>Shodan</b> (internet-exposed devices), <b>MISP</b> (threat-sharing platform), <b>CERT-In</b> advisories (India).</p>
  <div class="callout warn">Never upload a company's confidential file to VirusTotal — search by its <b>hash</b> instead. Uploaded files become visible to other researchers.</div>`,
  qa: [
    { q: "What is threat intelligence?", a: "Information about threats and threat actors — their indicators, tools and techniques — that's been collected and analysed so a security team can make better detection and response decisions." },
    { q: "IOC vs IOA?", a: "An IOC is evidence that a compromise has occurred — a known-bad hash, IP or domain. An IOA is behaviour showing an attack in progress, regardless of the specific tool. IOAs help catch new attacks whose IOCs aren't yet known." },
    { q: "You see an unknown IP in an alert. How do you check it?", a: "Look it up on AbuseIPDB, VirusTotal and OTX for reputation and reports, check its geo-location and ASN/owner, check whether it's in our internal threat-intel feeds, and search the SIEM for any other activity from that IP." },
    { q: "Explain the Pyramid of Pain.", a: "It ranks indicators by how painful it is for an attacker when defenders block them. Hashes and IPs are trivial for attackers to change; blocking their tools and TTPs forces them to change how they operate — much more costly." }
  ]
},
{
  id: "alerts-logs", group: "core", title: "Alerts & Logs",
  summary: "Logs are the raw evidence; alerts are what rules raise when logs look suspicious. Know your log sources and the key Windows Event IDs.",
  body: `
  <ul>
    <li><b>Log</b> – a record of something that happened. <b>Event</b> – any observable occurrence. <b>Alert</b> – notification raised when a rule matches. <b>Incident</b> – a confirmed event that harms or threatens confidentiality, integrity or availability.</li>
    <li><b>Log sources:</b> firewall, IDS/IPS, EDR/antivirus, Windows Event Logs, Linux syslog, Active Directory, web servers, proxy, DNS, VPN, email gateway, cloud (Azure, AWS CloudTrail, Microsoft 365).</li>
  </ul>
  <h4>Windows Security Event IDs (must know)</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>ID</th><th>Meaning</th></tr></thead>
    <tbody>
      <tr><td>4624</td><td>Successful logon</td></tr>
      <tr><td>4625</td><td>Failed logon</td></tr>
      <tr><td>4634 / 4647</td><td>Logoff / user-initiated logoff</td></tr>
      <tr><td>4648</td><td>Logon using explicit credentials (e.g. RunAs)</td></tr>
      <tr><td>4672</td><td>Special (admin) privileges assigned to new logon</td></tr>
      <tr><td>4688</td><td>New process created</td></tr>
      <tr><td>4720</td><td>User account created</td></tr>
      <tr><td>4724</td><td>Attempt to reset an account's password</td></tr>
      <tr><td>4728 / 4732 / 4756</td><td>Member added to a security group (global / local / universal)</td></tr>
      <tr><td>4740</td><td>Account locked out</td></tr>
      <tr><td>1102</td><td>Security audit log cleared (very suspicious)</td></tr>
      <tr><td>7045</td><td>New service installed (System log)</td></tr>
      <tr><td>4104</td><td>PowerShell script block logging</td></tr>
    </tbody>
  </table></div>
  <p><b>Logon types</b> (inside 4624/4625): 2 = interactive (keyboard), 3 = network (e.g. SMB share), 10 = RemoteInteractive (RDP).</p>
  <h4>Linux logs</h4>
  <p><code>/var/log/auth.log</code> (Ubuntu/Debian) or <code>/var/log/secure</code> (RHEL/CentOS) for logins and sudo · <code>/var/log/syslog</code> or <code>/var/log/messages</code> · <code>journalctl</code> · web: <code>/var/log/apache2/access.log</code>, <code>/var/log/nginx/access.log</code>.</p>
  <h4>How to triage an alert (L1 method)</h4>
  <ol>
    <li>Read the alert: rule name, severity, time, source, destination, user, host.</li>
    <li>Pull related logs ±15–30 minutes around the event.</li>
    <li>Enrich: IP/domain/hash reputation, asset owner, is the user privileged?</li>
    <li>Ask: is this normal for this user/host? Any follow-on activity?</li>
    <li>Verdict: true positive / false positive / needs more info.</li>
    <li>Document in the ticket and escalate or close per the playbook.</li>
  </ol>`,
  qa: [
    { q: "What is the difference between an event, an alert and an incident?", a: "An event is anything logged. An alert is raised when an event or pattern matches a detection rule. An incident is an alert (or set of them) confirmed to be a real threat to the organisation's security." },
    { q: "What do Event IDs 4624, 4625 and 4720 indicate?", a: "4624 is a successful logon, 4625 a failed logon, and 4720 a new user account being created." },
    { q: "Why is Event ID 1102 important?", a: "It means the Security log was cleared — attackers often do this to cover their tracks. It should almost always be investigated." },
    { q: "Why is time synchronisation (NTP) important for a SOC?", a: "Correlation depends on accurate timestamps across all devices. If clocks differ, events from the firewall, server and endpoint won't line up and the attack timeline will be wrong." }
  ]
},
{
  id: "incident-response", group: "core", title: "Incident Response & Playbooks",
  summary: "A structured process for handling security incidents, and the written playbooks that tell analysts exactly what to do for each type.",
  body: `
  <h4>NIST SP 800-61 incident response lifecycle</h4>
  <pre><code>1. Preparation
2. Detection & Analysis
3. Containment, Eradication & Recovery
4. Post-Incident Activity (lessons learned)</code></pre>
  <p class="small muted">This four-phase model (Rev. 2) is what interviewers usually expect. NIST's 2025 revision (Rev. 3) re-aligns incident response with the NIST Cybersecurity Framework 2.0 functions.</p>
  <p><b>SANS model (PICERL):</b> Preparation, Identification, Containment, Eradication, Recovery, Lessons learned.</p>
  <ul>
    <li><b>Containment</b> – stop the spread: isolate host, block IP/domain, disable account. <b>Eradication</b> – remove the cause: delete malware, close the vulnerability, reset credentials. <b>Recovery</b> – restore from clean backups, monitor closely.</li>
    <li><b>Evidence handling:</b> preserve logs and images; maintain <b>chain of custody</b>; don't power off a machine before memory is captured if forensics is needed.</li>
    <li><b>India:</b> CERT-In's directions of April 2022 require organisations to report specified cyber incidents to CERT-In within <b>6 hours</b> of noticing them.</li>
  </ul>
  <h4>Playbook vs runbook</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>Playbook</th><th>Runbook</th></tr></thead>
    <tbody><tr><td>The overall plan for a type of incident — phases, decision points, roles, escalation, communication.</td><td>Detailed, step-by-step technical instructions for one task (e.g. "how to isolate a host in Defender").</td></tr></tbody>
  </table></div>
  <p>Common playbooks: phishing, malware/ransomware, brute force / account compromise, DDoS, data exfiltration, insider threat, web application attack.</p>`,
  qa: [
    { q: "What are the phases of incident response?", a: "Per NIST: Preparation; Detection and Analysis; Containment, Eradication and Recovery; and Post-Incident Activity. SANS breaks the same thing into six: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned." },
    { q: "What is a playbook?", a: "A documented, repeatable procedure for handling a specific type of incident — what to check, decision points, who to notify, and what containment steps to take — so every analyst responds consistently." },
    { q: "Why is the lessons-learned phase important?", a: "It finds out why the incident happened and how the response went, then improves controls, detection rules and the playbooks themselves so it doesn't happen again." }
  ]
},
{
  id: "playbooks-detection", group: "core", title: "Playbooks for Incident Detection (worked examples)",
  summary: "Be ready to walk an interviewer through these three step by step — it's the most common scenario question for L1 roles.",
  body: `
  <h4>1 · Phishing email</h4>
  <ol>
    <li>Receive the alert / user report. Get the original email (as .eml/.msg), not a forward.</li>
    <li>Analyse <b>headers</b>: From vs Reply-To vs Return-Path, <code>Received</code> hops, <b>SPF, DKIM, DMARC</b> results.</li>
    <li>Check URLs (URLscan, VirusTotal) and attachment hashes — open attachments only in a sandbox (e.g. ANY.RUN).</li>
    <li>Scope: who else received it? Did anyone click or enter credentials (proxy logs, sign-in logs)?</li>
    <li>Contain: block sender/domain and URL, purge the email from all mailboxes; if credentials were entered → reset password, revoke sessions, check MFA; if attachment ran → isolate host.</li>
    <li>Document, escalate, notify users.</li>
  </ol>
  <h4>2 · Brute-force / multiple failed logins</h4>
  <ol>
    <li>Alert: many 4625 / SSH failures. Note source IP, target account(s), logon type.</li>
    <li>Internal or external IP? Check reputation and geo-location.</li>
    <li><b>Most important:</b> was there a <b>4624 success</b> from that IP after the failures? If yes → likely compromise → escalate immediately.</li>
    <li>One account, many passwords = brute force; many accounts, one password = <b>password spraying</b>; leaked username:password pairs = <b>credential stuffing</b>.</li>
    <li>Contain: block IP at firewall, lock/reset affected accounts, enforce MFA, check for lateral movement.</li>
  </ol>
  <h4>3 · Malware detected on endpoint</h4>
  <ol>
    <li>Alert from EDR/AV: note host, user, file path, hash, detection name, action taken (blocked/quarantined?).</li>
    <li>If not blocked, or behaviour suggests ransomware → <b>isolate the host</b> straight away.</li>
    <li>Check the hash on VirusTotal; review the <b>process tree</b> (what launched it — e.g. Outlook → Word → PowerShell).</li>
    <li>Look for persistence (scheduled tasks, services, Run keys), network connections to C2, and the same hash on other hosts.</li>
    <li>Escalate to L2 for eradication and reimaging; record IOCs and add blocks.</li>
  </ol>
  <div class="callout tip">Structure every scenario answer as: <b>Identify → Analyse → Contain → Escalate/Document</b>. Interviewers mostly assess whether your thinking is structured and whether you know when to escalate.</div>`,
  qa: [
    { q: "A user reports a suspicious email. Walk me through what you do.", a: "Collect the original email; check the headers (sender, return-path, SPF/DKIM/DMARC); analyse the URLs and attachment hashes with threat-intel tools or a sandbox; check who else received it and whether anyone clicked; if it's malicious, block the sender and URLs and purge it from mailboxes; reset credentials if anyone entered them; then document and escalate per the phishing playbook." },
    { q: "You see 200 failed logins on an admin account in 5 minutes. What next?", a: "Identify the source IP and whether it's internal or external, check its reputation, and most importantly check for a successful login after the failures. Block the IP, make sure the account is locked or its password reset, and escalate to L2 as a high-priority incident because it's a privileged account." },
    { q: "What's the difference between brute force and password spraying?", a: "Brute force tries many passwords against one account; password spraying tries one or a few common passwords across many accounts, to stay under lockout thresholds." },
    { q: "What are SPF, DKIM and DMARC?", a: "SPF lists which servers may send mail for a domain; DKIM adds a cryptographic signature proving the message wasn't altered and came from the domain; DMARC tells receivers what to do (none/quarantine/reject) when SPF/DKIM checks fail, and sends reports." }
  ]
},

/* ───────────────────────── ADDITIONAL TOPICS ───────────────────────── */
{
  id: "networking", group: "extra", title: "Networking Fundamentals",
  summary: "Asked in almost every SOC/NOC interview — and essential for the NOC half of this role.",
  body: `
  <h4>OSI vs TCP/IP model</h4>
  <div class="table-wrap"><table>
    <thead><tr><th>#</th><th>OSI layer</th><th>Examples</th><th>Device</th></tr></thead>
    <tbody>
      <tr><td>7</td><td>Application</td><td>HTTP, DNS, SMTP, FTP</td><td rowspan="3">Proxy, WAF, NGFW</td></tr>
      <tr><td>6</td><td>Presentation</td><td>TLS/SSL, encoding, compression</td></tr>
      <tr><td>5</td><td>Session</td><td>Session setup, NetBIOS</td></tr>
      <tr><td>4</td><td>Transport</td><td>TCP, UDP (ports)</td><td>Firewall</td></tr>
      <tr><td>3</td><td>Network</td><td>IP, ICMP, routing</td><td>Router, L3 switch</td></tr>
      <tr><td>2</td><td>Data Link</td><td>Ethernet, MAC, ARP, VLAN</td><td>Switch</td></tr>
      <tr><td>1</td><td>Physical</td><td>Cables, signals, Wi-Fi radio</td><td>Hub, repeater</td></tr>
    </tbody>
  </table></div>
  <p>TCP/IP model: Application (5–7) · Transport (4) · Internet (3) · Network Access (1–2). Mnemonic for OSI 1→7: <i>Please Do Not Throw Sausage Pizza Away</i>.</p>
  <h4>Must-know concepts</h4>
  <ul>
    <li><b>IPv4</b> 32-bit, <b>IPv6</b> 128-bit. <b>Private ranges:</b> 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Loopback 127.0.0.1. APIPA 169.254.x.x (DHCP failed).</li>
    <li><b>Subnetting:</b> /24 = 255.255.255.0 = 256 addresses, 254 usable hosts; /25 = 126 hosts; /26 = 62; /27 = 30; /30 = 2.</li>
    <li><b>DNS</b> resolves names to IPs; record types A, AAAA, CNAME, MX, TXT, NS, PTR. <b>DHCP</b> assigns IPs — DORA: Discover, Offer, Request, Acknowledge. <b>ARP</b> maps IP → MAC. <b>NAT</b> translates private ↔ public IPs.</li>
    <li><b>Switch vs router:</b> switch forwards by MAC within a LAN; router forwards by IP between networks. <b>VLAN</b> logically separates a switch into networks.</li>
    <li><b>HTTP status codes:</b> 200 OK, 301/302 redirect, 400 bad request, 401 unauthorized, 403 forbidden, 404 not found, 500 server error, 503 service unavailable.</li>
    <li><b>HTTPS</b> = HTTP over TLS: certificate verification + key exchange → encrypted session.</li>
  </ul>
  <h4>Commands</h4>
  <pre><code>ping 8.8.8.8            tracert google.com (Win)  / traceroute (Linux)
ipconfig /all (Win)      ip a  /  ifconfig (Linux)
nslookup example.com     dig example.com
netstat -ano (Win)       ss -tulpn (Linux)      arp -a
ipconfig /flushdns       pathping 8.8.8.8 (Win)</code></pre>`,
  qa: [
    { q: "Explain the OSI model.", a: "A 7-layer reference model for network communication: Physical, Data Link, Network, Transport, Session, Presentation, Application. Each layer serves the one above it — e.g. IP routing works at Layer 3, TCP/UDP ports at Layer 4, HTTP at Layer 7." },
    { q: "What happens when you type a URL into a browser?", a: "The browser checks its cache, then asks DNS to resolve the name to an IP; it opens a TCP connection (three-way handshake) to port 443, performs a TLS handshake, sends an HTTP GET request, receives the response, and renders the page." },
    { q: "How many usable hosts are in a /26 network?", a: "62 — 64 addresses minus the network and broadcast addresses." },
    { q: "A user can reach 8.8.8.8 but not google.com. What's wrong?", a: "Connectivity is fine, so it's almost certainly DNS — check the configured DNS server with ipconfig /all, test with nslookup, and try flushing the DNS cache." }
  ]
},
{
  id: "noc", group: "extra", title: "NOC Operations & Monitoring",
  summary: "The role is SOC <b>and</b> NOC — expect questions on uptime monitoring, troubleshooting and ITIL ticketing, not just security.",
  body: `
  <ul>
    <li><b>What a NOC watches:</b> device up/down, link status, bandwidth utilisation, latency, jitter, packet loss, CPU/memory/disk, service availability, backup jobs, certificate expiry.</li>
    <li><b>Tools:</b> Zabbix, Nagios, PRTG, SolarWinds, ManageEngine OpManager, Grafana + Prometheus, Datadog.</li>
    <li><b>How monitoring works:</b> ICMP ping checks, <b>SNMP</b> polling (UDP 161) and traps (UDP 162), agents, Syslog, NetFlow for traffic analysis.</li>
    <li><b>Uptime math:</b> 99.9% ≈ 8.76 hours downtime/year; 99.99% ≈ 52.6 minutes/year.</li>
    <li><b>ITIL basics:</b> <i>Incident</i> (restore service fast) vs <i>Problem</i> (find root cause of recurring incidents) vs <i>Change</i> (planned modification, approved by CAB). <b>Priority = Impact × Urgency.</b> Tickets in ServiceNow / Jira / ManageEngine.</li>
    <li><b>Escalation & SLA:</b> know response vs resolution time; escalate to vendor/ISP with ticket number and evidence.</li>
  </ul>
  <h4>"Internet is down" troubleshooting (bottom-up)</h4>
  <ol>
    <li>Physical: cable/link lights, interface status.</li>
    <li>IP: <code>ipconfig</code> — valid IP? (169.254 = DHCP problem). Ping the gateway.</li>
    <li>Ping a public IP (8.8.8.8) → routing/ISP OK?</li>
    <li>Ping a name → DNS OK? <code>nslookup</code>.</li>
    <li><code>tracert</code> to see where packets stop. Check firewall / proxy.</li>
    <li>Raise a ticket with the ISP if their link is down; keep users updated.</li>
  </ol>`,
  qa: [
    { q: "What is SNMP?", a: "Simple Network Management Protocol — used by monitoring tools to poll devices for status and statistics (UDP 161) and to receive traps/alerts from devices (UDP 162). SNMPv3 adds authentication and encryption, so it should be preferred over v1/v2c." },
    { q: "A monitoring tool shows a router down. How do you proceed?", a: "Confirm by pinging it from another point, check whether other devices behind it are also unreachable (scope), check recent changes and power/ISP status, try console or out-of-band access, open an incident ticket with the right priority, inform stakeholders, and escalate to the network team or ISP as per the SLA." },
    { q: "Incident vs problem in ITIL?", a: "An incident is an unplanned interruption — the goal is to restore service quickly. A problem is the underlying cause of one or more incidents — the goal is to find and fix the root cause so it doesn't recur." }
  ]
},
{
  id: "security-basics", group: "extra", title: "Security Fundamentals",
  summary: "Foundation questions that open most technical interviews.",
  body: `
  <ul>
    <li><b>CIA triad:</b> Confidentiality (only authorised people see data — encryption, access control), Integrity (data isn't altered — hashing, signatures), Availability (systems are up when needed — redundancy, backups, DDoS protection).</li>
    <li><b>AAA:</b> Authentication (who are you), Authorization (what are you allowed to do), Accounting (what did you do — logs).</li>
    <li><b>MFA:</b> two or more of something you know / have / are.</li>
    <li><b>Least privilege</b>, <b>defence in depth</b> (layers), <b>Zero Trust</b> ("never trust, always verify").</li>
    <li><b>Vulnerability</b> (weakness) · <b>Threat</b> (something that could exploit it) · <b>Exploit</b> (the method) · <b>Risk</b> = likelihood × impact.</li>
    <li><b>Hashing vs encryption vs encoding:</b> hashing is one-way (SHA-256, integrity/passwords); encryption is two-way with a key (AES, RSA, confidentiality); encoding is just a format change with no key (Base64 — <i>not</i> security).</li>
    <li><b>Symmetric</b> (one shared key — AES, fast) vs <b>asymmetric</b> (public/private key pair — RSA, ECC; used for key exchange and digital signatures). <b>Salting</b> adds random data before hashing passwords to defeat rainbow tables.</li>
    <li><b>Firewall · NGFW · WAF · Proxy · VPN · DMZ · Sandbox · Honeypot</b> — be able to define each in one line.</li>
  </ul>`,
  qa: [
    { q: "What is the CIA triad?", a: "Confidentiality, Integrity and Availability — the three core goals of information security. Every control protects at least one of them." },
    { q: "Difference between hashing and encryption?", a: "Hashing is one-way: you can't get the original back, and it's used to verify integrity or store passwords. Encryption is reversible with the right key, and is used to keep data confidential." },
    { q: "What is a WAF?", a: "A Web Application Firewall inspects HTTP/HTTPS traffic to a web application and blocks attacks like SQL injection and XSS — Layer 7 protection that a normal firewall doesn't provide." }
  ]
},
{
  id: "attacks", group: "extra", title: "Common Attacks & Malware",
  summary: "Be able to define each attack in one or two lines and say how you would detect it.",
  body: `
  <div class="table-wrap"><table>
    <thead><tr><th>Attack</th><th>What it is</th><th>How a SOC spots it</th></tr></thead>
    <tbody>
      <tr><td>Phishing / spear-phishing / whaling</td><td>Fake emails to steal credentials or deliver malware; targeted / aimed at executives. Smishing = SMS, vishing = voice.</td><td>Email gateway alerts, user reports, clicks in proxy logs</td></tr>
      <tr><td>Ransomware</td><td>Encrypts files and demands payment; often also steals data first (double extortion)</td><td>EDR behaviour alerts, mass file renames, shadow-copy deletion (vssadmin)</td></tr>
      <tr><td>Brute force / password spraying / credential stuffing</td><td>Guessing passwords at scale; reusing leaked credentials</td><td>Spikes in failed logins (4625), lockouts (4740)</td></tr>
      <tr><td>DoS / DDoS</td><td>Overwhelming a service with traffic</td><td>Traffic spikes, NOC latency alerts, firewall logs</td></tr>
      <tr><td>Man-in-the-Middle</td><td>Intercepting traffic (ARP spoofing, rogue Wi-Fi)</td><td>Duplicate MAC/ARP alerts, certificate warnings</td></tr>
      <tr><td>SQL Injection</td><td>Injecting SQL into input fields to read/modify the database</td><td>WAF alerts; <code>' OR 1=1--</code>, <code>UNION SELECT</code> in web logs</td></tr>
      <tr><td>Cross-site Scripting (XSS)</td><td>Injecting script into pages viewed by other users</td><td><code>&lt;script&gt;</code> or encoded payloads in URLs/logs</td></tr>
      <tr><td>Privilege escalation</td><td>Gaining higher rights (user → admin)</td><td>4672, users added to admin groups (4732)</td></tr>
      <tr><td>Lateral movement</td><td>Moving from one compromised host to others</td><td>Logon type 3/10 between workstations, PsExec, new services (7045)</td></tr>
      <tr><td>Insider threat</td><td>Misuse by an employee or contractor</td><td>DLP alerts, unusual access times / data volumes</td></tr>
    </tbody>
  </table></div>
  <p><b>Malware types:</b> virus (attaches to files, needs user action) · worm (self-spreads over the network) · trojan (disguised as legitimate software) · ransomware · spyware/keylogger · rootkit (hides deep in the OS) · botnet (infected machines controlled remotely) · fileless malware (runs in memory via PowerShell/WMI).</p>
  <p>Also read the <b>OWASP Top 10</b> web risks list (current edition) — at least the names.</p>`,
  qa: [
    { q: "What's the difference between a virus and a worm?", a: "A virus attaches itself to a file or program and needs a user to run it in order to spread. A worm spreads by itself across networks by exploiting vulnerabilities, with no user action needed." },
    { q: "What is ransomware and how would you detect it early?", a: "Malware that encrypts data and demands payment. Early signs include deletion of shadow copies, mass file modifications or renames with new extensions, unusual SMB activity and EDR behavioural alerts — the infected host should be isolated immediately." },
    { q: "What is SQL injection?", a: "An attack where malicious SQL is inserted into an application's input so the database runs it — letting the attacker read, change or delete data. Prevented with parameterised queries and input validation; detected by WAF and web-server logs." }
  ]
},
{
  id: "os-tools", group: "extra", title: "Linux, Windows & Hands-on Tools",
  summary: "Interviewers often ask you to read a log line or name a command. A few hours of hands-on practice makes a big difference.",
  body: `
  <h4>Linux commands for analysts</h4>
  <pre><code>tail -f /var/log/auth.log            # watch logins live
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr
                                      # count failed SSH logins per source IP
last  /  lastb  /  who  /  w          # login history / failed / current users
ps aux  /  top  /  ss -tulpn          # processes / resources / listening ports
find / -mtime -1 -type f 2>/dev/null  # files modified in last 24h
sha256sum suspicious.bin              # file hash for VirusTotal lookup
chmod / chown / sudo / systemctl status &lt;service&gt; / journalctl -u &lt;service&gt;</code></pre>
  <h4>Windows</h4>
  <pre><code>eventvwr.msc     services.msc     taskmgr     whoami /all
netstat -ano     tasklist /v      ipconfig /all
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
Get-FileHash .\\file.exe -Algorithm SHA256</code></pre>
  <p>Sysinternals: <b>Process Explorer</b>, <b>Autoruns</b> (persistence), <b>TCPView</b>, <b>Sysmon</b> (detailed logging). Know basic <b>Active Directory</b> terms: domain, domain controller, OU, Group Policy, Kerberos.</p>
  <h4>Wireshark filters</h4>
  <pre><code>ip.addr == 192.168.1.10     tcp.port == 443     dns     http.request
tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0          # SYN packets (scan/flood)</code></pre>
  <h4>Free practice platforms</h4>
  <p><b>TryHackMe</b> (SOC Level 1 path, free rooms on Wireshark, Splunk, Wazuh, MITRE), <b>LetsDefend</b> (simulated SOC alert queue), <b>Blue Team Labs Online</b>, <b>CyberDefenders</b>, <b>CyberChef</b> (decode/encode). <b>Splunk</b> free training courses. Cisco Networking Academy's free "Introduction to Cybersecurity".</p>`,
  qa: [
    { q: "How would you find which IPs are brute-forcing SSH on a Linux server?", a: "grep 'Failed password' in /var/log/auth.log (or /var/log/secure), extract the source IP field, then sort | uniq -c | sort -nr to count attempts per IP." },
    { q: "How do you check which ports a Windows machine is listening on?", a: "netstat -ano lists connections and listening ports with process IDs; I'd then match each PID to its process with tasklist or Task Manager." },
    { q: "Have you used any SOC tools hands-on?", a: "Answer honestly with what you've actually done — e.g. 'I set up Wazuh in a VM with a Windows agent, generated failed logins and watched the alerts', or completed TryHackMe/LetsDefend rooms. Specific, honest hands-on examples carry a lot of weight for freshers." }
  ]
},
{
  id: "frameworks", group: "extra", title: "Frameworks, Compliance & Indian Context",
  summary: "Name-level awareness is enough for a fresher, but it shows maturity.",
  body: `
  <ul>
    <li><b>ISO/IEC 27001</b> – international standard for an Information Security Management System (ISMS).</li>
    <li><b>NIST Cybersecurity Framework 2.0</b> – six functions: <b>Govern, Identify, Protect, Detect, Respond, Recover</b>.</li>
    <li><b>PCI DSS</b> – card payment data security. <b>HIPAA</b> – US health data. <b>GDPR</b> – EU personal data. <b>SOC 2</b> – service-organisation audit report.</li>
    <li><b>CIS Controls / CIS Benchmarks</b> – prioritised security best practices and hardening guides (Wazuh SCA checks against these).</li>
    <li><b>India:</b> <b>CERT-In</b> (national incident response agency; 6-hour incident reporting directive, 2022), <b>IT Act, 2000</b>, <b>DPDP Act, 2023</b> (personal data protection), RBI cybersecurity guidelines for banks/fintech.</li>
  </ul>`,
  qa: [
    { q: "What is ISO 27001?", a: "An international standard that defines how to establish, run and continually improve an Information Security Management System — policies, risk assessment and controls. Organisations can be certified against it." },
    { q: "What is CERT-In?", a: "The Indian Computer Emergency Response Team, the national agency for cyber incident response. Its 2022 directions require organisations to report specified cyber incidents within 6 hours of noticing them." }
  ]
},
{
  id: "hr-aptitude", group: "extra", title: "HR Round, Aptitude & Communication",
  summary: "Many freshers clear the technical round and lose out here. Prepare these just as seriously.",
  body: `
  <h4>Questions to prepare (write your answers down, then say them aloud)</h4>
  <ul>
    <li>Tell me about yourself (60–90 seconds: education → interest in cybersecurity → what you've done to learn → why this role).</li>
    <li>Why cybersecurity? Why a SOC role? Why our company?</li>
    <li>Are you comfortable with <b>24×7 rotational shifts, including night shifts</b>? (SOC/NOC roles run round the clock — think about this honestly before the interview.)</li>
    <li>Are you willing to relocate? Are you planning higher studies?</li>
    <li>Strengths and weaknesses; a time you solved a problem; a time you worked in a team.</li>
    <li>Where do you see yourself in 3–5 years? (e.g. L2 analyst / incident responder, with certifications.)</li>
    <li>How do you keep up with security news? — CERT-In advisories, The Hacker News, BleepingComputer, Krebs on Security.</li>
    <li>Do you have any questions for us? — ask about training, shift pattern, tools used, career path L1 → L2.</li>
  </ul>
  <h4>Possible aptitude / written round</h4>
  <p>Fresher drives often include a short online test: quantitative (percentages, ratios, time &amp; work, speed), logical reasoning (series, coding-decoding, blood relations), verbal (grammar, comprehension) and basic networking/security MCQs. Practise 30 minutes a day.</p>
  <h4>Communication</h4>
  <p>SOC analysts write tickets and incident notes all day. Practise writing a clear 4–5 line incident summary: <i>what happened, when, which asset/user, what you checked, verdict, action/escalation.</i></p>
  <h4>Resume tips</h4>
  <ul>
    <li>One page. Objective line targeted at "SOC/NOC Analyst".</li>
    <li>Skills section: networking, Linux/Windows, Wazuh/SIEM basics, Nmap, Wireshark, Nessus — only what you've actually tried.</li>
    <li>Add your projects, lab work and TryHackMe/LetsDefend progress or certificates (e.g. Cisco Introduction to Cybersecurity, Fortinet NSE 1–2, ISC2 Certified in Cybersecurity).</li>
  </ul>`,
  qa: [
    { q: "Tell me about yourself.", a: "Template: 'I'm [name], a 2026 Diploma in Computer Engineering graduate from Ramakrishna Mission Polytechnic College, Chennai. During my course I became interested in networking and security, and I've practised with [Wazuh / Nmap / Wireshark / TryHackMe — whatever you've done]. I'm looking to start my career as a SOC analyst, where I can learn incident detection and response and grow into an L2 role.' Keep it under 90 seconds." },
    { q: "Are you okay with night shifts?", a: "Answer honestly. SOC/NOC monitoring runs 24×7, so rotational shifts are normal. If you're comfortable, say so and mention you understand why it's needed." }
  ]
}
];

/* Suggested day-wise plan (from pre-placement talk to drive day) */
window.PREP_PLAN = [
  ["Day 1", "Networking fundamentals, OSI/TCP-IP, TCP vs UDP, ports list, Nmap commands."],
  ["Day 2", "Security fundamentals (CIA, hashing vs encryption), common attacks and malware types."],
  ["Day 3", "SOC, SIEM, managed SOC, L1/L2/L3 roles, alerts vs logs, Windows Event IDs."],
  ["Day 4", "Wazuh — architecture, agent management, FIM, active response. Install it in a VM if possible; write one custom rule."],
  ["Day 5", "EDR/XDR, IDS/IPS, SOAR, DLP."],
  ["Day 6", "CVE, CWE, CVSS vectors (decode 5 real ones from NVD), Nessus and vulnerability management."],
  ["Day 7", "MITRE ATT&CK tactics and key techniques, threat intelligence, IOC vs IOA, Pyramid of Pain."],
  ["Day 8", "Incident response lifecycle, playbooks — practise explaining phishing, brute-force and malware scenarios aloud."],
  ["Day 9", "NOC topics (SNMP, monitoring, troubleshooting, ITIL), Linux/Windows commands. Mock interview in pairs."],
  ["Day 10", "Revision with the practice quiz, HR answers, resume printouts, documents ready. Sleep well."]
];
