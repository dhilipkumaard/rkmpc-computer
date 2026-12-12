/*
 * "Cyber fact of the hour" — a pop-up that shows a different attack / scam / fact every hour.
 * It opens automatically once per hour, and anytime from the floating button.
 * type: Attack | Scam | Fact | Tip | India | Tool | Career
 */
window.FACTS = [
  { type: "Attack", icon: "🎣", title: "Phishing", text: "A fake email, SMS or website that looks real and tricks you into giving your password, OTP or bank details. It is the most common way attacks begin.", tip: "Check the sender address and hover over links before clicking. When in doubt, open the official app or website yourself." },
  { type: "India", icon: "📞", title: "Dial 1930 for cyber fraud", text: "India's national cyber-crime helpline is 1930. You can also report at cybercrime.gov.in. Reporting quickly can help freeze the money before it is moved.", tip: "Save 1930 in your parents' phones today." },
  { type: "Scam", icon: "👮", title: "“Digital arrest” scam", text: "Fraudsters video-call pretending to be police, CBI or customs, say you are under “digital arrest”, and demand money. In Mann Ki Baat (October 2024) the Prime Minister warned: there is no such thing as digital arrest in law.", tip: "No government agency investigates you on a video call. Cut the call and dial 1930." },
  { type: "Tool", icon: "🦉", title: "Wazuh is free", text: "Wazuh is a free, open-source SIEM and XDR. Its parts: agent, manager, indexer and dashboard. Many managed SOCs use it.", tip: "Install it in VirtualBox this week and mention it in your interview." },
  { type: "Fact", icon: "🔢", title: "Weak passwords never die", text: "Every year, studies of leaked passwords find simple ones like “123456” and “password” near the top of the list.", tip: "Use a long passphrase like “Chennai-Rain-Bus-2026!” plus MFA." },
  { type: "Attack", icon: "🔒", title: "Ransomware", text: "Malware that locks (encrypts) your files and asks for money. Modern gangs also steal data and threaten to publish it — “double extortion”.", tip: "Offline backups + quick isolation of infected PCs are the best defence." },
  { type: "Tip", icon: "🔑", title: "Turn on MFA", text: "Multi-Factor Authentication asks for a second proof (OTP, app, fingerprint). Even if your password leaks, the attacker usually cannot log in.", tip: "Enable 2-step verification on Gmail, Instagram and WhatsApp today." },
  { type: "Career", icon: "🪜", title: "SOC career ladder", text: "Most people start as L1 SOC Analyst → L2 Incident Responder → L3 / Threat Hunter / Detection Engineer → SOC Lead or Manager. Some move to pen testing or cloud security.", tip: "Learn one new tool every month and write about it on LinkedIn." },
  { type: "Attack", icon: "🌊", title: "DDoS", text: "Distributed Denial of Service: thousands of machines flood a website so real users cannot use it. In 2018 GitHub was hit with about 1.35 Tbps of traffic.", tip: "DDoS protection services and rate limiting absorb or block the flood." },
  { type: "India", icon: "⏱️", title: "CERT-In 6-hour rule", text: "Since 2022, organisations in India must report specified cyber incidents to CERT-In within 6 hours of noticing them, and keep logs for 180 days.", tip: "A SOC's fast detection directly helps the company follow the law." },
  { type: "Scam", icon: "📱", title: "“Your KYC is expired” SMS", text: "A message says your bank or SIM KYC is expiring and gives a link or number. The link steals your login; the “agent” asks for OTP or makes you install a screen-sharing app.", tip: "Banks never ask for OTP or PIN. Update KYC only at the branch or official app." },
  { type: "Fact", icon: "🚪", title: "Port 443", text: "HTTPS (secure websites) uses TCP port 443. Port 80 is plain HTTP. The padlock means the connection is encrypted — not that the site is honest.", tip: "Phishing sites also have padlocks. Always check the domain name." },
  { type: "Attack", icon: "💉", title: "SQL Injection", text: "An attacker types database commands into a website form, like ' OR 1=1--, and the website runs them. It can leak a whole database.", tip: "Developers prevent it with parameterised queries. SOC spots it in WAF and web logs." },
  { type: "Tool", icon: "🗺️", title: "Nmap is from 1997", text: "Nmap (Network Mapper) was first released in 1997 by Gordon “Fyodor” Lyon. It is still the most famous port scanner.", tip: "Practise: nmap -sV on your own lab VM — never on networks you don't own." },
  { type: "Attack", icon: "🔨", title: "Brute force", text: "Trying many passwords one after another until one works. In Windows logs you see many Event ID 4625 (failed logon).", tip: "Always check: did a 4624 (success) come after the failures?" },
  { type: "India", icon: "⚖️", title: "DPDP penalty up to ₹250 crore", text: "Under India's DPDP Act 2023 and the DPDP Rules notified in November 2025, failing to keep reasonable security safeguards for personal data can attract a penalty of up to ₹250 crore.", tip: "This is why companies invest in SOC, DLP and logging." },
  { type: "Fact", icon: "🐛", title: "The first famous worm", text: "The Morris Worm of November 1988 spread across the early internet and slowed thousands of computers. It led to the creation of the first CERT team.", tip: "A worm spreads by itself; a virus needs a user to run a file." },
  { type: "Scam", icon: "📦", title: "Fake APK files", text: "WhatsApp messages with files like “PM-Kisan.apk” or “Electricity-bill.apk”. Installing them gives criminals access to your SMS and OTPs.", tip: "Install apps only from the Play Store. Never install an APK from a chat." },
  { type: "Attack", icon: "🕴️", title: "Man-in-the-Middle", text: "The attacker secretly sits between you and the website — often using a fake free Wi-Fi hotspot — and reads or changes the data.", tip: "Avoid banking on public Wi-Fi; use mobile data or a trusted VPN." },
  { type: "Tip", icon: "💾", title: "3-2-1 backup rule", text: "Keep 3 copies of important data, on 2 different types of storage, with 1 copy offline or off-site.", tip: "Ransomware cannot encrypt a backup that is not connected." },
  { type: "Fact", icon: "🗺️", title: "MITRE ATT&CK now has 15 tactics", text: "In ATT&CK v19 (April 2026), “Defense Evasion” was split into Stealth (hiding) and Defense Impairment (switching off security). Enterprise now has 15 tactics, not 14.", tip: "Mention this in the interview — it shows you are up to date." },
  { type: "Attack", icon: "🚶", title: "Tailgating", text: "Someone without an ID card follows an employee through a secure door. It is physical social engineering.", tip: "Never hold a secure door open for strangers — politely ask for their ID." },
  { type: "Tool", icon: "🦈", title: "Wireshark's old name", text: "Wireshark was originally called “Ethereal” and was renamed in 2006. It lets you see every packet on the network.", tip: "Filter to remember: ip.addr == 192.168.1.10" },
  { type: "India", icon: "🏥", title: "AIIMS Delhi cyber attack", text: "On 23 November 2022, a ransomware attack shut down AIIMS Delhi's e-hospital servers. Registration, billing and labs ran manually for about two weeks.", tip: "Hospitals need backups, monitoring and incident response plans too." },
  { type: "Attack", icon: "0️⃣", title: "Zero-day", text: "A vulnerability attackers use before the vendor has a patch. Defenders had “zero days” to prepare.", tip: "Behaviour-based tools (EDR) help catch zero-day attacks." },
  { type: "Scam", icon: "🔳", title: "QR code “receive money” trick", text: "A buyer on OLX says “scan this QR to receive payment”. Scanning and entering your UPI PIN actually SENDS money.", tip: "You never need to scan a QR or enter your PIN to RECEIVE money." },
  { type: "Fact", icon: "🏷️", title: "Log4Shell scored 10.0", text: "CVE-2021-44228 (Log4Shell) got the maximum CVSS score of 10.0. A tiny Java logging library was inside thousands of products.", tip: "Know your software inventory — you can't patch what you don't know you have." },
  { type: "Tip", icon: "🖥️", title: "Win + L", text: "Press Windows + L to lock your computer whenever you leave your desk — even for one minute.", tip: "In SOC jobs, an unlocked screen is a security violation." },
  { type: "Attack", icon: "⌨️", title: "Keylogger", text: "Malware (or a small USB device) that records every key you type — including passwords.", tip: "Avoid typing passwords on cyber-café or shared computers." },
  { type: "Career", icon: "🎓", title: "Beginner certifications", text: "Good first certificates: ISC2 Certified in Cybersecurity (CC), CompTIA Security+, Cisco's free “Introduction to Cybersecurity”, and Fortinet's free training. CEH is popular in India.", tip: "Check isc2.org for its free CC training offer." },
  { type: "Fact", icon: "🛑", title: "WannaCry's kill switch", text: "In May 2017 a researcher registered a strange domain name found inside WannaCry. This accidentally stopped the worm from spreading further.", tip: "Malware analysis can find surprising weaknesses in attacks." },
  { type: "Attack", icon: "📶", title: "SIM swap", text: "A criminal convinces the mobile operator to issue a new SIM with your number. Your OTPs now go to the criminal.", tip: "If your phone suddenly shows “No network” for long, contact your operator and bank at once." },
  { type: "Tool", icon: "🧪", title: "VirusTotal", text: "A free site that checks files, hashes, URLs and IPs with many antivirus engines. Google acquired it in 2012.", tip: "Never upload company files — search the file's hash instead." },
  { type: "Fact", icon: "🕸️", title: "OWASP Top 10:2025", text: "The latest OWASP Top 10 web risks list (2025) keeps Broken Access Control at #1, followed by Security Misconfiguration and Software Supply Chain Failures.", tip: "Example of broken access control: changing ?roll=101 to ?roll=102 shows another student's result." },
  { type: "Attack", icon: "☎️", title: "Vishing", text: "Voice phishing — a phone call from a “bank officer”, “courier company” or “electricity board” asking for OTP, card details or a remote-access app install.", tip: "Hang up and call the official number printed on your card or bill." },
  { type: "India", icon: "📕", title: "IT Act sections to know", text: "IT Act, 2000: Sec 43 (damage to computer), Sec 66 (hacking), Sec 66C (identity theft — misusing passwords/OTP), Sec 66D (cheating by impersonation online).", tip: "Ethical hacking without written permission is still illegal." },
  { type: "Tip", icon: "🔍", title: "The padlock is not enough", text: "Most phishing websites today also use HTTPS and show a padlock. The padlock only means the connection is encrypted.", tip: "Read the full domain carefully: sbi.co.in is not sbi-kyc-update.in." },
  { type: "Attack", icon: "🧑‍💼", title: "Insider threat", text: "A risk from people inside — an angry employee stealing data, or a careless one sending files to the wrong person.", tip: "DLP and access reviews reduce insider risk." },
  { type: "Fact", icon: "☢️", title: "Stuxnet", text: "Discovered in 2010, Stuxnet damaged centrifuges in Iran's nuclear programme. It is famous as one of the first cyber weapons to cause physical damage.", tip: "Factories and power plants (OT/ICS) also need cybersecurity." },
  { type: "Scam", icon: "💼", title: "Task / part-time job scam", text: "“Earn ₹5,000 daily by liking YouTube videos!” — first they pay small amounts, then ask you to “invest” to unlock bigger tasks. The money disappears.", tip: "A real job never asks you to pay money first." },
  { type: "Attack", icon: "👻", title: "Fileless malware", text: "Malware that runs only in memory using built-in tools like PowerShell, leaving no file on disk for antivirus to scan.", tip: "PowerShell logging (Event 4104) and EDR help catch it." },
  { type: "Tool", icon: "🐉", title: "Kali Linux", text: "A free Linux operating system made for security testing, with hundreds of tools like Nmap, Wireshark, Burp Suite and Metasploit already installed.", tip: "Use it only in your own lab or with written permission." },
  { type: "Fact", icon: "🏓", title: "Ping has no port", text: "Ping uses ICMP — a Network-layer protocol. It does not use TCP or UDP, so it has no port number.", tip: "Interview trick question: “Which port does ping use?” Answer: none — it's ICMP." },
  { type: "Attack", icon: "⛏️", title: "Cryptojacking", text: "Attackers secretly use your computer or cloud server to mine cryptocurrency. The sign is very high CPU and slow systems.", tip: "Leaked cloud keys on GitHub are a common cause." },
  { type: "Career", icon: "🌙", title: "24×7 shifts", text: "SOC and NOC teams work in rotational shifts — morning, evening and night — because attacks and outages don't keep office hours.", tip: "Be honest in the HR round about whether night shifts are fine for you." },
  { type: "Attack", icon: "🔗", title: "Supply-chain attack", text: "Attackers hack a trusted software vendor and hide malware in its update. In the 2020 SolarWinds attack, a poisoned Orion update reached thousands of customers.", tip: "Even “trusted” software needs monitoring by EDR." },
  { type: "Fact", icon: "⏳", title: "99.9% uptime", text: "99.9% availability still allows about 8.76 hours of downtime per year. 99.99% allows only about 52 minutes.", tip: "NOC teams track uptime against the SLA promised to clients." },
  { type: "Attack", icon: "🔤", title: "Typosquatting", text: "Registering look-alike domains such as gooogle.com or rnicrosoft.com (r + n looks like m) to catch people who mistype or misread.", tip: "Zoom in and read domain names letter by letter." },
  { type: "Scam", icon: "💡", title: "Electricity disconnection SMS", text: "“Your power will be cut tonight at 9:30 PM. Call this officer immediately.” The “officer” then asks you to install a remote-access app and pay.", tip: "Check your bill only on your electricity board’s official website or app." },
  { type: "Attack", icon: "🕳️", title: "Rootkit", text: "Malware that hides very deep in the operating system so normal tools cannot see it.", tip: "Often the only safe fix is to wipe and reinstall the system." },
  { type: "India", icon: "🧹", title: "Cyber Swachhta Kendra", text: "CERT-In's Cyber Swachhta Kendra (Botnet Cleaning and Malware Analysis Centre) offers free tools and advice to clean infected devices.", tip: "Visit csk.gov.in for free security tools." },
  { type: "Fact", icon: "⛽", title: "One password, one pipeline", text: "The 2021 Colonial Pipeline ransomware attack in the USA started with a single leaked VPN password that had no MFA.", tip: "MFA on VPN and email is the cheapest big win in security." },
  { type: "Attack", icon: "🗣️", title: "AI voice-clone scam", text: "Criminals copy a relative's voice using AI from short video clips and call asking for urgent money.", tip: "Agree on a family “code word”, and call back on the known number before paying." },
  { type: "Tool", icon: "🛰️", title: "Shodan", text: "A search engine for internet-connected devices — cameras, routers, servers. Attackers and defenders both use it to find exposed systems.", tip: "Companies check Shodan to see what of theirs is visible on the internet." },
  { type: "Fact", icon: "📲", title: "MFA fatigue", text: "In the 2022 Uber breach, the attacker sent many MFA push requests and then messaged the victim pretending to be IT support until one was approved.", tip: "Never approve an MFA request you did not start." },
  { type: "Attack", icon: "🖱️", title: "Clickjacking", text: "A hidden button is placed over a normal-looking page, so your click does something else — like “Allow” or “Buy”.", tip: "Websites block this with security headers (X-Frame-Options / CSP)." },
  { type: "Tip", icon: "🔄", title: "Update everything", text: "Many big attacks used holes that already had patches available. Updates fix known vulnerabilities.", tip: "Turn on auto-update for your phone, browser and OS." },
  { type: "Fact", icon: "📝", title: "Event ID 1102", text: "Windows Event ID 1102 means the security audit log was cleared. Attackers do this to hide their tracks.", tip: "Always treat 1102 as suspicious unless it was a planned activity." },
  { type: "Attack", icon: "📧", title: "Business Email Compromise", text: "A fake or hacked email from a “supplier” or “boss” asks the accounts team to pay to a new bank account.", tip: "Confirm any bank-change request by phone on a known number." },
  { type: "Career", icon: "🧪", title: "Practice for free", text: "TryHackMe (SOC Level 1 path), LetsDefend (simulated SOC alerts), Blue Team Labs Online and CyberDefenders let you practise real SOC work.", tip: "Put completed rooms or badges on your resume." }
];

(function () {
  const F = window.FACTS;
  if (!F || !F.length) return;
  const HOUR = 3600000;
  const hourNow = () => Math.floor(Date.now() / HOUR);
  let idx = hourNow() % F.length;

  const bg = document.createElement("div");
  bg.className = "modal-bg";
  bg.setAttribute("role", "dialog");
  bg.setAttribute("aria-modal", "true");
  bg.setAttribute("aria-labelledby", "fact-title");
  document.body.appendChild(bg);

  const fab = document.createElement("button");
  fab.className = "fact-fab";
  fab.innerHTML = `<span class="pulse"></span>⚡ <span class="lbl">Cyber fact of the hour</span><span class="lbl-s">Fact</span>`;
  fab.addEventListener("click", () => open(hourNow() % F.length));
  document.body.appendChild(fab);

  const minsLeft = () => 60 - new Date().getMinutes();

  function render() {
    const f = F[idx];
    const isNow = idx === hourNow() % F.length;
    bg.innerHTML = `
      <div class="modal">
        <div class="modal-top t-${f.type}">
          <div class="big" aria-hidden="true">${f.icon}</div>
          <div><small>${isNow ? "Fact of the hour" : "Cyber fact"} · ${f.type === "Tip" ? "Stay safe" : f.type}</small><h3 id="fact-title">${esc(f.title)}</h3></div>
        </div>
        <div class="modal-body">
          <p>${esc(f.text)}</p>
          ${f.tip ? `<div class="tip">✅ ${esc(f.tip)}</div>` : ""}
        </div>
        <div class="modal-foot">
          <span class="muted">${idx + 1} / ${F.length} · new fact in ${minsLeft()} min</span>
          <span style="display:flex;gap:8px">
            <button class="btn btn-ghost" data-act="prev" aria-label="Previous fact">←</button>
            <button class="btn btn-ghost" data-act="next" aria-label="Next fact">→</button>
            <button class="btn btn-primary" data-act="close">Got it</button>
          </span>
        </div>
      </div>`;
  }
  function open(i) { idx = (i + F.length) % F.length; render(); bg.classList.add("open"); bg.querySelector("[data-act=close]").focus(); }
  function close() { bg.classList.remove("open"); fab.focus(); }

  bg.addEventListener("click", (e) => {
    if (e.target === bg) return close();
    const a = e.target.closest("[data-act]");
    if (!a) return;
    if (a.dataset.act === "close") close();
    if (a.dataset.act === "next") open(idx + 1);
    if (a.dataset.act === "prev") open(idx - 1);
  });
  document.addEventListener("keydown", (e) => {
    if (!bg.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") open(idx + 1);
    if (e.key === "ArrowLeft") open(idx - 1);
  });

  window.showFact = () => open(hourNow() % F.length);
  window.currentFact = () => F[hourNow() % F.length];

  // Auto-open once per hour (per browser)
  const KEY = "rkmpc-fact-hour";
  if (store.get(KEY, -1) !== hourNow()) {
    setTimeout(() => { open(hourNow() % F.length); store.set(KEY, hourNow()); }, 1800);
  }
})();
