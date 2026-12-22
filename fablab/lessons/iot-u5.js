/* IoT · Unit 5 — Raspberry Pi & embedded Linux. Debounce-logic example in 5.2 run and output copied. Pi hardware code shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 5.1 Set up Raspberry Pi OS
  LK.add("iot", 4, 0, {
    hero: { icon: "🍓", color: C.r, line: "A whole Linux computer the size of a card. Flash an SD card, boot it headless, and connect over SSH.",
      learn: ["What a Raspberry Pi is", "Pi vs microcontroller", "Raspberry Pi Imager", "Headless setup (Wi-Fi + SSH)", "First boot & update", "Finding the Pi on the network"] },
    tools: ["Raspberry Pi OS + Imager"],
    explain: [
      "A <b>Raspberry Pi</b> is a small but complete <b>Linux computer</b> — HDMI, USB, Wi-Fi, Ethernet and a row of GPIO pins. Unlike an Arduino/ESP32 (a microcontroller that runs one program), the Pi runs a full operating system and can do many things at once: databases, dashboards, a web server, Python.",
      "That makes the Pi the natural <b>hub/gateway</b> of an IoT system: the ESP32 sensors send data to the Pi, which stores it and shows dashboards.",
      "You install the OS with <b>Raspberry Pi Imager</b>: choose the Pi model, choose 'Raspberry Pi OS', pick your SD card, and — importantly — open the <b>settings (⚙️)</b> to set the hostname, enable <b>SSH</b>, and enter your <b>Wi-Fi</b> name and password before writing. That's a <b>headless</b> setup (no monitor needed).",
      "After writing, put the SD card in the Pi and power it. It joins your Wi-Fi automatically. From your PC, connect with <code>ssh pi@&lt;hostname&gt;.local</code> (or the Pi's IP).",
      "First thing on any new Pi: <code>sudo apt update && sudo apt full-upgrade</code> to get the latest security fixes."
    ],
    concepts: cards([
      ["🍓", "Raspberry Pi", "A small Linux computer.", "r"],
      ["🐧", "Linux OS", "Runs many programs at once.", "o"],
      ["💾", "Imager", "Writes the OS to an SD card.", "b"],
      ["🖥️", "Headless", "No monitor — set up via SSH.", "p"],
      ["🔑", "SSH", "Remote terminal over the network.", "t"],
      ["📶", "Wi-Fi preset", "Set in Imager before writing.", "y"],
      ["🏷️", "hostname.local", "Find the Pi by name (mDNS).", "g"],
      ["🔄", "apt update", "Update packages first.", "k"]
    ]),
    visuals: [
      { title: "⚖️ Raspberry Pi vs microcontroller", html: vs(
        { title: "Raspberry Pi", icon: "🍓", color: C.r, points: ["Full Linux OS", "Many tasks at once", "Great as the hub/gateway", "Uses more power"] },
        { title: "Arduino / ESP32", icon: "🔌", color: C.b, points: ["One program (firmware)", "Real-time, low power", "Great at the sensors/edge", "No OS"] }) },
      { title: "🛣️ Headless setup with Imager", html: flow([["💾", "Choose model + OS + SD", "b"], ["⚙️", "Set hostname, SSH, Wi-Fi", "o"], ["✍️", "Write the card", "p"], ["🔌", "Boot the Pi", "y"], ["🔑", "ssh pi@name.local", "g"]]) },
      { title: "🔑 First-boot checklist", html: cheat([["Set a strong password in Imager", "never leave the default", "r"], ["Enable SSH in Imager settings", "for headless access", "t"], ["Enter Wi-Fi SSID + password", "so it joins on boot", "b"], ["sudo apt update && full-upgrade", "security fixes first", "g"], ["Change hostname", "e.g. fablab-pi", "o"]]) },
      { after: "steps", title: "🎮 Pi or microcontroller job?", html: game("classify", { title: "Which device fits?", options: ["Raspberry Pi", "ESP32/Arduino"],
        items: [["Run a database + dashboard for the lab", "Raspberry Pi"], ["Read a sensor and sleep on a battery", "ESP32/Arduino"], ["Host the MQTT broker", "Raspberry Pi"], ["A tiny Wi-Fi temperature node", "ESP32/Arduino"], ["Serve a Node-RED dashboard", "Raspberry Pi"]] }) }
    ],
    facts: ["The Raspberry Pi launched in 2012 to teach computing in schools; tens of millions have since been sold worldwide.",
      "'.local' addresses work thanks to mDNS/Bonjour, so you can reach <hostname>.local without knowing the IP.",
      "Running a Pi 'headless' (no screen/keyboard) over SSH is how most IoT and server Pis are actually used."],
    terms: [["Raspberry Pi", "SBC — single-board computer", "🍓"], ["SBC", "single-board computer", "🧩"], ["Imager", "SD-writing tool", "💾"], ["Headless", "no monitor/keyboard", "🖥️"],
      ["SSH", "secure remote shell", "🔑"], ["mDNS", "name.local discovery", "🏷️"], ["apt", "Debian package manager", "📦"], ["GPIO", "general-purpose pins", "📍"], ["sudo", "run as administrator", "🛡️"]],
    steps: [
      { do: "Install <b>Raspberry Pi Imager</b> on your PC and insert an SD card (8 GB+).", see: "Imager opens; the SD card is listed." },
      { do: "Choose the Pi device, 'Raspberry Pi OS', and the SD card. Click <b>⚙️ / Edit Settings</b>.", see: "The OS customisation dialog." },
      { do: "Set a <b>hostname</b> (e.g. fablab-pi), a <b>username + strong password</b>, enable <b>SSH</b>, and enter your <b>2.4/5 GHz Wi-Fi</b>.", see: "All settings filled in." },
      { do: "Write the card. Put it in the Pi and power on (wait ~1 minute).", see: "The Pi boots and joins your Wi-Fi." },
      { do: "From your PC, SSH in.", cmd: "ssh fablab@fablab-pi.local", see: "A Linux prompt: fablab@fablab-pi:~ $" },
      { do: "Update the system.", cmd: "sudo apt update && sudo apt full-upgrade -y", see: "Packages updated; reboot if asked." }
    ],
    example: { run: false, outputLabel: "Terminal after SSH", title: "Confirming your Pi is ready", code: "ssh fablab@fablab-pi.local\n# then on the Pi:\nhostname -I          # the Pi's IP address\nuname -a             # kernel / OS info\nvcgencmd measure_temp  # CPU temperature (Pi-specific)",
      output: "fablab@fablab-pi:~ $ hostname -I\n192.168.1.42\nfablab@fablab-pi:~ $ uname -a\nLinux fablab-pi 6.x ... aarch64 GNU/Linux\nfablab@fablab-pi:~ $ vcgencmd measure_temp\ntemp=42.8'C",
      note: "You're now in a real Linux computer over the network — no monitor or keyboard attached. Everything from here is Linux admin (Cloud lab, Unit 1) plus GPIO." },
    mistakes: [["Can't SSH / name.local not found", "mDNS may be blocked — use the IP from your router instead, and check SSH was enabled in Imager."],
      ["Pi doesn't join Wi-Fi", "ESP-style 2.4 GHz vs 5 GHz, or a typo in the Wi-Fi password — re-flash with Imager settings."],
      ["Left the default password", "Always set a strong password in Imager — Pis get attacked if exposed."],
      ["SD card too small/slow", "Use a good 8 GB+ card; cheap cards corrupt easily."]],
    practice: "Set up a Pi headless and SSH in. Change the hostname to something of your own, update the system, and create a file <code>~/hello.txt</code> with your name and the date (<code>echo</code> + <code>date</code>). Note the Pi's IP and CPU temperature.",
    quiz: [
      { q: "A Raspberry Pi is…", o: ["A microcontroller like Arduino", "A full Linux computer", "A sensor", "A display"], a: 1, why: "Runs an OS." },
      { q: "'Headless' setup means…", o: ["No OS", "No monitor/keyboard — use SSH", "No power", "No Wi-Fi"], a: 1, why: "Remote access." },
      { q: "You write the OS to the SD card with…", o: ["Arduino IDE", "Raspberry Pi Imager", "Wireshark", "Nmap"], a: 1, why: "Imager." },
      { q: "First command on a new Pi?", o: ["rm -rf /", "sudo apt update && full-upgrade", "format C:", "shutdown"], a: 1, why: "Get security updates." },
      { q: "The Pi is best used in IoT as the…", o: ["Battery sensor", "Hub/gateway", "Resistor", "LED"], a: 1, why: "Runs broker, DB, dashboards." }
    ],
    links: [["Raspberry Pi — Getting started", "https://www.raspberrypi.com/documentation/computers/getting-started.html"], ["Raspberry Pi Imager", "https://www.raspberrypi.com/software/"], ["Raspberry Pi — Remote access (SSH)", "https://www.raspberrypi.com/documentation/computers/remote-access.html"]]
  });

  // 5.2 GPIO with Python
  LK.add("iot", 4, 1, {
    hero: { icon: "🐍", color: C.g, line: "Blink an LED and read a button from Python on the Pi with gpiozero — plus the debounce trick every button needs.",
      learn: ["Pi GPIO pins (BCM numbers)", "gpiozero LED & Button", "Event callbacks", "Why buttons 'bounce'", "Debouncing", "3.3 V logic — mind the limits"] },
    tools: ["Raspberry Pi OS + Imager"],
    explain: [
      "The Pi's <b>GPIO</b> header has pins you control from code. In Python, <b>gpiozero</b> makes this easy: <code>LED(17)</code>, <code>Button(2)</code> — using <b>BCM</b> pin numbers (the GPIO number, not the physical position).",
      "An LED is one line: <code>led = LED(17); led.on()</code> / <code>led.blink()</code>. A button is <code>btn = Button(2)</code>, and you can run a function when it's pressed: <code>btn.when_pressed = my_function</code>.",
      "Pi GPIO is <b>3.3 V</b> — never put 5 V into a pin, and keep current small (use a resistor with LEDs, a driver for motors).",
      "Real buttons <b>bounce</b>: one physical press makes the electrical signal flicker on/off for a few milliseconds, which can register as several presses. <b>Debouncing</b> ignores changes that don't 'hold' — gpiozero has a <code>bounce_time</code> option, and the idea is simple enough to code yourself.",
      "The runnable example below shows the debounce logic on a bouncy signal — three real presses recovered from a noisy sequence."
    ],
    concepts: cards([
      ["📍", "GPIO", "General-purpose pins.", "b"],
      ["🔢", "BCM numbers", "The GPIO number (not pin position).", "o"],
      ["🐍", "gpiozero", "Easy Python for Pi pins.", "g"],
      ["💡", "LED()", "Control an output.", "y"],
      ["🔘", "Button()", "Read an input + callbacks.", "t"],
      ["📳", "Bounce", "One press flickers on/off.", "r"],
      ["🧹", "Debounce", "Ignore flickers (bounce_time).", "p"],
      ["⚡", "3.3 V", "Pi logic level — don't exceed.", "k"]
    ]),
    visuals: [
      { title: "📳 Why a button needs debouncing", html: `<div class="lk-bounce"><div><b>Raw signal (one press)</b><code>__▁▔▁▔▔▔▁____  (flickers)</code></div><div style="--nc:${C.g}"><b>After debounce</b><code>______▔▔▔▔____  (one clean press)</code></div></div>`, caption: "Debounce ignores changes that don't hold for a few milliseconds." },
      { title: "🛣️ gpiozero button → LED", html: flow([["🔘", "Button(2)", "t"], ["🧹", "bounce_time=0.05", "p"], ["⚡", "when_pressed", "o"], ["💡", "led.toggle()", "g"]]) },
      { title: "⚡ GPIO safety", html: cheat([["3.3 V only", "5 V can destroy a pin", "r"], ["Resistor with every LED", "limit current (220–330 Ω)", "o"], ["Driver/transistor for motors", "pins can't supply much current", "y"], ["Use BCM numbers", "LED(17) = GPIO17, not pin 17", "b"], ["Common ground", "Pi and parts share GND", "g"]]) },
      { after: "steps", title: "🎮 gpiozero piece", html: game("classify", { title: "Output or input?", options: ["Output (LED)", "Input (Button)"],
        items: [["LED(17).blink()", "Output (LED)"], ["Button(2).when_pressed", "Input (Button)"], ["led.toggle()", "Output (LED)"], ["btn.is_pressed", "Input (Button)"]] }) }
    ],
    facts: ["gpiozero was created to make the Pi's GPIO friendly for beginners — a blinking LED is genuinely one or two lines.",
      "BCM numbering (GPIO17, GPIO2…) is different from the physical pin position; always check a pinout diagram (pinout.xyz).",
      "Switch bounce is real physics — the metal contacts literally bounce apart for a few milliseconds when they touch."],
    terms: [["GPIO", "general-purpose I/O", "📍"], ["BCM", "Broadcom GPIO numbering", "🔢"], ["gpiozero", "Python GPIO library", "🐍"], ["callback", "function run on an event", "📞"],
      ["when_pressed", "button event", "👇"], ["bounce", "contact flicker", "📳"], ["debounce", "filter the flicker", "🧹"], ["bounce_time", "gpiozero debounce setting", "⏱️"], ["pull-up/down", "default pin state", "🔼"]],
    steps: [
      { do: "On the Pi (gpiozero is pre-installed on Raspberry Pi OS), wire an LED (+220 Ω) to GPIO17 and a button from GPIO2 to GND.", see: "Parts wired to the header." },
      { do: "Blink the LED from Python.", cmd: "python3 -c \"from gpiozero import LED; from time import sleep; led=LED(17); led.blink(); sleep(5)\"", see: "The LED blinks for 5 seconds." },
      { do: "Write a script where the button toggles the LED, with debounce.", cmd: "# see the gpiozero code in the example", see: "Each clean press flips the LED; flickers are ignored." },
      { do: "Run the Python <b>debounce-logic</b> example below (works on any PC) to understand what bounce_time does.", see: "3 clean presses recovered from a bouncy sequence." },
      { do: "Add a second LED and make the button cycle through off → red → green.", see: "A simple state machine on real pins." },
      { do: "Check your pins on pinout.xyz to confirm BCM vs physical numbers.", see: "Correct pin mapping." }
    ],
    example: { outputLabel: "Output (verified) — the debounce idea", title: "Counting clean presses from a bouncy signal", code: "# What gpiozero's bounce_time does, shown as plain logic.\n# 1 = pressed. The real signal 'bounces' (flickers) around each press.\nraw = [0,0,1,1,0,1,1,1,1,0,0,0,1,0,1,1,1,0,0]\n\npresses = 0\nstable = 0\nlast_change = -999\nfor t, cur in enumerate(raw):\n    if cur != stable and t - last_change >= 2:   # must hold >= 2 samples\n        stable = cur\n        last_change = t\n        if stable == 1:\n            presses += 1\nprint('raw samples  :', raw)\nprint('clean presses:', presses)\n\n# On the Pi this is handled for you:\n#   from gpiozero import LED, Button\n#   led = LED(17)\n#   btn = Button(2, bounce_time=0.05)   # 50 ms debounce\n#   btn.when_pressed = led.toggle\n#   from signal import pause; pause()",
      output: "raw samples  : [0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0]\nclean presses: 3",
      note: "The bouncy signal has many 0→1 flickers, but only 3 are real presses. gpiozero's bounce_time=0.05 does exactly this filtering for you." },
    mistakes: [["One press counts as several", "Bounce — add bounce_time (gpiozero) or the hold check shown above."],
      ["LED(17) controls the wrong pin", "17 is BCM GPIO17, not physical pin 17 — check pinout.xyz."],
      ["Fed 5 V into a GPIO", "Pi pins are 3.3 V — 5 V can permanently damage them."],
      ["Script exits immediately", "Use signal.pause() (or a loop) so callbacks keep running."]],
    practice: "Wire two buttons and two LEDs. Make one button turn an LED on and the other turn it off, both debounced. Then write a press-counter that prints the total each time — and test it by pressing fast to confirm debounce works.",
    quiz: [
      { q: "gpiozero's LED(17) refers to…", o: ["Physical pin 17", "BCM GPIO17", "17 volts", "17 LEDs"], a: 1, why: "BCM numbering." },
      { q: "Button bounce causes…", o: ["Nothing", "One press to register as several", "The Pi to overheat", "Wi-Fi loss"], a: 1, why: "Contact flicker." },
      { q: "gpiozero debounces with…", o: ["bounce_time", "blink()", "sleep()", "apt"], a: 0, why: "e.g. bounce_time=0.05." },
      { q: "Pi GPIO logic voltage is…", o: ["5 V", "3.3 V", "12 V", "1.5 V"], a: 1, why: "Don't exceed it." },
      { q: "btn.when_pressed = led.toggle does…", o: ["Nothing", "Runs led.toggle each press", "Deletes the LED", "Reboots"], a: 1, why: "Event callback." }
    ],
    links: [["gpiozero — Documentation", "https://gpiozero.readthedocs.io/"], ["gpiozero — Recipes (LED, Button)", "https://gpiozero.readthedocs.io/en/stable/recipes.html"], ["pinout.xyz — Pi GPIO pinout", "https://pinout.xyz/"]]
  });

  // 5.3 Pi as an IoT gateway
  LK.add("iot", 4, 2, {
    hero: { icon: "🛕", color: C.p, line: "Make the Pi the brain of your system: it runs the MQTT broker, stores data, and shows dashboards for all your sensors.",
      learn: ["What a gateway does", "The hub-and-spoke pattern", "Broker + database + dashboard on one Pi", "Running services with systemd/Docker", "Keeping it on 24×7", "Backups"] },
    tools: ["Raspberry Pi OS + Imager", "Mosquitto", "Node-RED"],
    explain: [
      "A <b>gateway</b> sits between your little sensor nodes and the wider world. The ESP32s are cheap 'spokes' that just read sensors and publish; the Pi is the 'hub' that collects everything, stores it, and presents it.",
      "This <b>hub-and-spoke</b> pattern is how most home and small-industry IoT is built. A single Pi can comfortably run the <b>MQTT broker</b> (Mosquitto, Unit 6), a <b>database</b> (InfluxDB), a <b>dashboard</b> (Node-RED or Grafana, Unit 7), and automations (Home Assistant, Unit 8).",
      "You keep these programs running as <b>services</b> so they start on boot and restart if they crash — using <b>systemd</b> (<code>systemctl enable --now mosquitto</code>) or <b>Docker</b> containers (clean and tidy; see the Cloud lab).",
      "Because the Pi runs 24×7, give it a good power supply and a quality SD card (or boot from SSD), and take regular <b>backups</b> — an SD card can fail.",
      "This lesson ties the whole lab together: the sensor units feed the Pi gateway, and the dashboard units read from it."
    ],
    concepts: cards([
      ["🛕", "Gateway/hub", "Collects and presents everything.", "p"],
      ["🕸️", "Hub-and-spoke", "Many nodes → one hub.", "b"],
      ["📨", "Broker", "Mosquitto routes MQTT messages.", "o"],
      ["🗃️", "Database", "InfluxDB stores readings.", "t"],
      ["📊", "Dashboard", "Node-RED / Grafana show data.", "g"],
      ["🔧", "Service", "Runs on boot (systemd/Docker).", "y"],
      ["🕛", "24×7", "Always-on reliability.", "r"],
      ["💾", "Backup", "SD cards can fail.", "k"]
    ]),
    visuals: [
      { title: "🕸️ Hub-and-spoke IoT", html: `
        <svg class="lk-hub" viewBox="0 0 320 180" role="img" aria-label="Three ESP32 sensor nodes sending data to one Raspberry Pi hub">
          <circle cx="160" cy="90" r="34" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.5"/><text x="160" y="88" text-anchor="middle" font-size="12" font-weight="700">Pi</text><text x="160" y="102" text-anchor="middle" font-size="9">hub</text>
          ${[[40,30,"ESP32 #1"],[40,150,"ESP32 #2"],[290,90,"ESP32 #3"]].map(([x,y,l])=>`<line x1="${x}" y1="${y}" x2="160" y2="90" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="${x}" y="${y+3}" text-anchor="middle" font-size="7.5">${l}</text>`).join("")}
          <text x="160" y="170" text-anchor="middle" font-size="9" fill="#64748b">sensors publish → Pi stores &amp; shows</text>
        </svg>`, caption: "Cheap sensor nodes on the edges, one capable hub in the middle." },
      { title: "🧱 What runs on the gateway Pi", html: layers([["MQTT broker (Mosquitto)", "receives all sensor messages", "o"], ["Database (InfluxDB)", "stores readings over time", "t"], ["Dashboard (Node-RED / Grafana)", "charts, gauges, controls", "g"], ["Automations (Home Assistant)", "if-this-then-that rules", "p"]]) },
      { title: "🔧 Keep services alive", html: cheat([["systemctl enable --now mosquitto", "start now + on every boot", "g"], ["systemctl status mosquitto", "check it's running", "b"], ["Docker + restart: unless-stopped", "tidy, auto-restart containers", "o"], ["Good 5V/3A supply", "under-power causes crashes", "r"], ["Back up the SD card", "cards fail — keep a copy", "y"]]) },
      { after: "steps", title: "🎮 Hub or spoke?", html: game("classify", { title: "Where does it run?", options: ["Pi (hub)", "ESP32 (spoke)"],
        items: [["The MQTT broker", "Pi (hub)"], ["A battery temperature sensor", "ESP32 (spoke)"], ["The time-series database", "Pi (hub)"], ["Publishing a reading every 10 s", "ESP32 (spoke)"], ["The Grafana dashboard", "Pi (hub)"]] }) }
    ],
    facts: ["Running broker + database + dashboard on one Pi is a complete, real IoT stack used by hobbyists and small businesses alike.",
      "Booting a Pi from an SSD instead of an SD card is far more reliable for always-on gateways.",
      "Edge gateways also let a system keep working during internet outages — local devices still talk to the local hub."],
    terms: [["Gateway", "bridge between nodes and world", "🛕"], ["Hub-and-spoke", "central hub topology", "🕸️"], ["Broker", "MQTT message router", "📨"], ["Time-series DB", "stores readings by time", "🗃️"],
      ["systemd", "Linux service manager", "🔧"], ["Docker", "containers for services", "🐳"], ["Uptime", "how long it stays running", "🕛"], ["Backup/image", "copy of the SD card", "💾"], ["Edge", "processing near the sensors", "📍"]],
    steps: [
      { do: "On the Pi, install the MQTT broker and enable it as a service.", cmd: "sudo apt install -y mosquitto mosquitto-clients\nsudo systemctl enable --now mosquitto", see: "Broker running (you'll secure it in Unit 6)." },
      { do: "Confirm the service is active.", cmd: "systemctl status mosquitto", see: "'active (running)'." },
      { do: "Install Node-RED (its official script) for dashboards.", cmd: "bash <(curl -sL https://raw.githubusercontent.com/node-red/linux-installers/master/deb/update-nodejs-and-nodered)\nsudo systemctl enable --now nodered", see: "Node-RED on http://<pi>:1880 (Unit 7)." },
      { do: "Sketch your system on paper: which ESP32 nodes publish what, to which MQTT topics, into which dashboard.", see: "A hub-and-spoke diagram for your project." },
      { do: "Decide what runs as systemd vs Docker, and plan a weekly SD-card backup.", see: "A short 'operations' note." },
      { do: "Test: publish a message from your PC and subscribe on the Pi (full MQTT in Unit 6).", see: "The message arrives — the hub works." }
    ],
    example: { run: false, outputLabel: "Services running on the gateway Pi", title: "Checking the gateway's services", code: "systemctl is-active mosquitto nodered\ndf -h /            # SD card space\nvcgencmd measure_temp",
      output: "active\nactive\nFilesystem      Size  Used Avail Use% Mounted on\n/dev/mmcblk0p2   29G  4.2G   24G  16% /\ntemp=46.1'C",
      note: "Both services 'active', plenty of disk, sensible temperature — a healthy gateway. These three checks are a good daily habit." },
    mistakes: [["Services don't start after reboot", "Use systemctl enable (not just start) so they auto-start."],
      ["Pi randomly crashes", "Under-powered — use a proper 5 V/3 A supply, not a phone charger."],
      ["Lost everything when the SD died", "Back up regularly; consider SSD boot for 24×7 use."],
      ["Broker open to everyone", "Secure Mosquitto (Unit 6) before trusting it."]],
    practice: "Draw your lab's full IoT architecture: ESP32 sensor nodes (what each measures), the Pi gateway (broker + DB + dashboard), and the data flow with MQTT topic names. List which services run on the Pi and your backup plan.",
    quiz: [
      { q: "In hub-and-spoke IoT, the Pi is the…", o: ["Spoke", "Hub", "Sensor", "Resistor"], a: 1, why: "Central collector." },
      { q: "Why run programs as services (systemd/Docker)?", o: ["They look nicer", "They start on boot and restart if they crash", "To use more power", "For colour"], a: 1, why: "Reliability." },
      { q: "A typical gateway Pi runs…", o: ["Only one LED", "Broker + database + dashboard", "Nothing", "Windows"], a: 1, why: "The IoT stack." },
      { q: "Best power for an always-on Pi?", o: ["A phone charger", "A proper 5 V/3 A supply", "A battery only", "USB from a laptop"], a: 1, why: "Avoids brownouts." },
      { q: "Biggest reliability risk on a Pi gateway?", o: ["Too much RAM", "SD card failure", "Too many LEDs", "The hostname"], a: 1, why: "Back up / use SSD." }
    ],
    links: [["Mosquitto — Documentation", "https://mosquitto.org/documentation/"], ["Node-RED — Running on Raspberry Pi", "https://nodered.org/docs/getting-started/raspberrypi"], ["Raspberry Pi — Configuration (systemd services)", "https://www.raspberrypi.com/documentation/computers/using_linux.html"]]
  });
})();
