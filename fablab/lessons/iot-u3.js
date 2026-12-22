/* IoT · Unit 3 — ESP32 & wireless. ESP32/Arduino sketches shown with run:false (hardware). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 3.1 ESP32 setup in Arduino IDE and PlatformIO
  LK.add("iot", 2, 0, {
    hero: { icon: "📶", color: C.b, line: "Meet the ESP32: a tiny, cheap chip with Wi-Fi and Bluetooth built in — the heart of most real IoT projects.",
      learn: ["Why ESP32 for IoT", "ESP32 vs Arduino Uno", "Adding the board in Arduino IDE", "Selecting board & port", "PlatformIO in VS Code", "3.3 V — not 5 V!"] },
    tools: ["ESP-IDF", "Arduino IDE 2", "PlatformIO"],
    explain: [
      "The <b>ESP32</b> (by Espressif) is a microcontroller with <b>Wi-Fi and Bluetooth</b> built in, a dual-core processor and lots of pins — and it costs very little. That combination is why it powers so many IoT devices.",
      "Compared with the Arduino Uno: the ESP32 is much faster, has Wi-Fi/BT, more memory, 12-bit ADC — but it runs at <b>3.3 V</b> (the Uno is 5 V). Never feed 5 V into an ESP32 pin.",
      "To program it with the familiar Arduino language, add the <b>ESP32 board package</b> in the Arduino IDE: paste Espressif's board-manager URL in Preferences, then install 'esp32' in the Boards Manager.",
      "Then pick your exact board (e.g. 'ESP32 Dev Module') and the right <b>COM/serial port</b>, and upload as usual. You may need to hold the BOOT button on some boards while uploading.",
      "For bigger projects, <b>PlatformIO</b> (a VS Code extension) manages libraries and build settings in a <code>platformio.ini</code> file — more powerful than the IDE once you grow. <b>ESP-IDF</b> is Espressif's advanced native framework for later."
    ],
    concepts: cards([
      ["📶", "ESP32", "MCU with Wi-Fi + Bluetooth.", "b"],
      ["⚡", "3.3 V", "Logic voltage — not 5 V tolerant.", "r"],
      ["🧩", "Board package", "Adds ESP32 to the Arduino IDE.", "o"],
      ["🔌", "Port", "The COM/serial port to upload on.", "t"],
      ["🏗️", "PlatformIO", "Pro build system in VS Code.", "p"],
      ["⚙️", "ESP-IDF", "Espressif's native framework.", "y"],
      ["🔘", "BOOT button", "Hold to enter upload mode (some boards).", "g"],
      ["🧮", "Dual-core", "Two CPU cores for more work.", "k"]
    ]),
    visuals: [
      { title: "⚖️ ESP32 vs Arduino Uno", html: vs(
        { title: "Arduino Uno", icon: "🔵", color: C.b, points: ["8-bit, 16 MHz", "No Wi-Fi/BT", "5 V logic", "10-bit ADC", "Great for first steps"] },
        { title: "ESP32", icon: "🟢", color: C.g, points: ["32-bit dual-core, 240 MHz", "Wi-Fi + Bluetooth", "3.3 V logic", "12-bit ADC", "The IoT workhorse"] }) },
      { title: "🛣️ Add ESP32 to the Arduino IDE", html: flow([["⚙️", "Preferences → add board URL", "o"], ["📥", "Boards Manager → install esp32", "b"], ["🔧", "Select 'ESP32 Dev Module'", "p"], ["🔌", "Select the COM port", "t"], ["⬆️", "Upload (hold BOOT if needed)", "g"]]) },
      { title: "🏗️ A platformio.ini for ESP32", html: out("platformio.ini", "[env:esp32dev]\nplatform = espressif32\nboard = esp32dev\nframework = arduino\nmonitor_speed = 115200\nlib_deps =\n    knolleary/PubSubClient     ; MQTT (used in Unit 6)") },
      { after: "steps", title: "🎮 ESP32 or Uno feature?", html: game("classify", { title: "Which board?", options: ["ESP32", "Arduino Uno", "Both"],
        items: [["Built-in Wi-Fi", "ESP32"], ["5 V logic pins", "Arduino Uno"], ["Runs Arduino setup()/loop()", "Both"], ["12-bit ADC (0–4095)", "ESP32"], ["Bluetooth", "ESP32"], ["Good first board to learn", "Arduino Uno"]] }) }
    ],
    facts: ["The ESP32's predecessor, the ESP8266, surprised the world in 2014 as a Wi-Fi chip costing about the price of a cup of tea.",
      "An ESP32 can act as a Wi-Fi client, a Wi-Fi access point, or both at once — handy for setup screens.",
      "You can simulate an ESP32 (including Wi-Fi) in Wokwi, so you can learn this unit even without the hardware."],
    terms: [["ESP32", "Wi-Fi/BT microcontroller", "📶"], ["Espressif", "the company that makes it", "🏢"], ["Board package", "toolchain for the IDE", "🧩"], ["Boards Manager", "where you install it", "📥"],
      ["COM/serial port", "upload connection", "🔌"], ["BOOT/EN", "boot & reset buttons", "🔘"], ["PlatformIO", "VS Code build system", "🏗️"], ["ESP-IDF", "native framework", "⚙️"], ["GPIO", "general-purpose pin", "📍"]],
    steps: [
      { do: "In Arduino IDE 2, open <b>File → Preferences</b> and add Espressif's ESP32 board-manager URL (from the official docs).", see: "The URL saved in 'Additional boards manager URLs'." },
      { do: "Open <b>Boards Manager</b>, search 'esp32', install the Espressif package.", see: "'esp32 by Espressif Systems' installed." },
      { do: "Connect the ESP32 by USB. Select <b>Tools → Board → ESP32 Dev Module</b> and the right <b>Port</b>.", see: "Board and port chosen." },
      { do: "Open the Blink example, set LED to 2 (the on-board LED on many ESP32 boards), and upload (hold BOOT if it won't start).", see: "The on-board LED blinks." },
      { do: "Set the Serial Monitor to <b>115200</b> baud and press the EN/reset button.", see: "Boot messages appear." },
      { do: "(Optional) Install PlatformIO in VS Code and build the same blink with the platformio.ini shown above.", see: "A successful build in PlatformIO." }
    ],
    example: { run: false, outputLabel: "Serial Monitor at 115200 baud", title: "First ESP32 sketch", code: "void setup() {\n  Serial.begin(115200);\n  pinMode(2, OUTPUT);        // on-board LED on many ESP32 boards\n  Serial.println(\"ESP32 ready\");\n}\n\nvoid loop() {\n  digitalWrite(2, HIGH); delay(300);\n  digitalWrite(2, LOW);  delay(300);\n  Serial.println(\"blink\");\n}",
      output: "ESP32 ready\nblink\nblink\nblink\n...",
      note: "Same setup()/loop() as the Uno — the ESP32 just adds Wi-Fi, more speed and 3.3 V logic. Note the faster 115200 baud." },
    mistakes: [["Upload fails / 'Connecting…....'", "Hold the BOOT button during upload on boards without auto-reset."],
      ["Wrong port or no port", "Install the USB driver (CP2102 or CH340) and pick the right COM port."],
      ["Fed 5 V into a pin", "ESP32 is 3.3 V — 5 V can damage it. Use a level shifter for 5 V sensors."],
      ["Garbled Serial", "ESP32 often uses 115200 baud — set the Monitor to match."]],
    practice: "Get Blink running on an ESP32 (real or in Wokwi). Then print the chip info with <code>ESP.getChipModel()</code> and the free heap with <code>ESP.getFreeHeap()</code> to the Serial Monitor, and note the values.",
    quiz: [
      { q: "The ESP32's big advantage over the Uno is…", o: ["It's bigger", "Built-in Wi-Fi and Bluetooth", "It uses 5 V", "It has no CPU"], a: 1, why: "Wireless for IoT." },
      { q: "ESP32 logic runs at…", o: ["12 V", "5 V", "3.3 V", "1.5 V"], a: 2, why: "Not 5 V tolerant." },
      { q: "To program an ESP32 in the Arduino IDE you first…", o: ["Buy a licence", "Add the ESP32 board package", "Remove the Uno", "Nothing"], a: 1, why: "Install via Boards Manager." },
      { q: "If upload keeps 'Connecting…', try…", o: ["A bigger resistor", "Holding the BOOT button", "A new LED", "Deleting setup()"], a: 1, why: "Enter download mode." },
      { q: "PlatformIO settings live in…", o: ["sketch.ino", "platformio.ini", "index.html", "rockyou.txt"], a: 1, why: "Project config file." }
    ],
    links: [["Espressif — Arduino-ESP32 installation", "https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html"], ["PlatformIO — ESP32 docs", "https://docs.platformio.org/en/latest/platforms/espressif32.html"], ["Random Nerd Tutorials — ESP32 getting started", "https://randomnerdtutorials.com/getting-started-with-esp32/"]]
  });

  // 3.2 Connect to Wi-Fi
  LK.add("iot", 2, 1, {
    hero: { icon: "🌐", color: C.t, line: "Put your ESP32 on the network: connect to Wi-Fi, get an IP address, and you're ready to talk to the internet.",
      learn: ["Station vs Access Point mode", "WiFi.begin()", "Waiting for a connection", "Reading the IP address", "Signal strength (RSSI)", "Keeping credentials out of code"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "The ESP32 joins Wi-Fi in <b>Station (STA)</b> mode — like your phone joining a router. (It can also be an <b>Access Point</b> that others join, useful for first-time setup.)",
      "Connecting is three lines: <code>WiFi.begin(ssid, password)</code>, then a loop that waits <code>while (WiFi.status() != WL_CONNECTED)</code>, then print <code>WiFi.localIP()</code> — the address other devices use to reach the board.",
      "<b>RSSI</b> (<code>WiFi.RSSI()</code>) is the signal strength in dBm — closer to 0 is stronger (e.g. −45 is great, −80 is weak).",
      "Don't hard-code your real Wi-Fi password in code you share. Keep it in a separate <code>secrets.h</code> file (and don't commit it), or use the ESP32's WiFiManager library to enter it from a phone.",
      "In <b>Wokwi</b>, use the virtual network name <code>Wokwi-GUEST</code> (no password) to simulate a Wi-Fi connection without any real router."
    ],
    concepts: cards([
      ["📡", "Station mode", "ESP32 joins a router (like a phone).", "t"],
      ["🏠", "Access Point", "ESP32 makes its own network.", "o"],
      ["🔑", "SSID / password", "Network name and key.", "b"],
      ["⏳", "WL_CONNECTED", "Status when joined.", "y"],
      ["🏷️", "IP address", "The board's address on the LAN.", "g"],
      ["📶", "RSSI", "Signal strength in dBm.", "p"],
      ["🙈", "secrets.h", "Keep passwords out of shared code.", "r"],
      ["🧪", "Wokwi-GUEST", "Simulated Wi-Fi in Wokwi.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Joining Wi-Fi", html: flow([["📡", "WiFi.begin(ssid, pass)", "o"], ["⏳", "wait for WL_CONNECTED", "y"], ["🏷️", "WiFi.localIP()", "g"], ["🌐", "ready to talk online", "b"]]) },
      { title: "📶 Reading RSSI", html: stats([["−45 dBm", "excellent", "g"], ["−60 dBm", "good", "t"], ["−70 dBm", "okay", "o"], ["−80 dBm", "weak", "r"]]) },
      { title: "📡 Station vs Access Point", html: vs(
        { title: "Station (STA)", icon: "📱", color: C.t, points: ["Joins your router", "Gets an IP from the router", "Normal operation", "Needs the Wi-Fi password"] },
        { title: "Access Point (AP)", icon: "🏠", color: C.o, points: ["Makes its own Wi-Fi", "You connect your phone to it", "Great for first-time setup", "e.g. 'ESP32-Setup'"] }) },
      { after: "steps", title: "🎮 Good Wi-Fi practice?", html: game("classify", { title: "Secure habit or risky?", options: ["Good", "Risky"],
        items: [["Keep the password in secrets.h, not shared", "Good"], ["Paste your home password into code you post online", "Risky"], ["Use Wokwi-GUEST in simulation", "Good"], ["Hard-code the password and push to public GitHub", "Risky"], ["Use WiFiManager to enter the password on a phone", "Good"]] }) }
    ],
    facts: ["RSSI is negative: −30 dBm is very strong, −90 dBm is almost nothing. The number is how many dB below 1 milliwatt the signal is.",
      "The ESP32 can remember the last network and reconnect automatically after a power cut.",
      "Pushing Wi-Fi passwords to public GitHub is a real and common mistake — bots scan for them within minutes."],
    terms: [["Station mode", "client of a router", "📡"], ["AP mode", "own network", "🏠"], ["SSID", "network name", "🏷️"], ["WL_CONNECTED", "joined status", "✅"],
      ["localIP", "board's IP address", "🔢"], ["RSSI", "signal strength (dBm)", "📶"], ["DHCP", "router hands out IPs", "📬"], ["secrets.h", "private credentials file", "🙈"], ["WiFiManager", "enter Wi-Fi from a phone", "📲"]],
    steps: [
      { do: "In Wokwi, start an ESP32 project. In code, set ssid = \"Wokwi-GUEST\" and an empty password.", see: "Credentials ready for the simulator." },
      { do: "Write the connect code (see example) and run it.", see: "'Connecting...' then 'Connected! IP: 10.x.x.x'." },
      { do: "Print the RSSI with <code>WiFi.RSSI()</code>.", see: "A value like −40 dBm in the sim." },
      { do: "(Real board) Make a <code>secrets.h</code> with your home SSID and password; <code>#include</code> it. Add secrets.h to .gitignore.", see: "Password kept out of the main sketch." },
      { do: "Upload to the ESP32 and open Serial Monitor at 115200.", see: "Your real IP address on your home network." },
      { do: "Ping that IP from your PC (same network) to confirm it's reachable.", see: "Replies from the ESP32's IP." }
    ],
    example: { run: false, outputLabel: "Serial Monitor", title: "Connect the ESP32 to Wi-Fi", code: "#include <WiFi.h>\n// #include \"secrets.h\"   // on a real board, keep these private\nconst char* ssid = \"Wokwi-GUEST\";\nconst char* password = \"\";\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(ssid, password);\n  Serial.print(\"Connecting\");\n  while (WiFi.status() != WL_CONNECTED) {\n    delay(300);\n    Serial.print(\".\");\n  }\n  Serial.println();\n  Serial.print(\"Connected! IP: \");\n  Serial.println(WiFi.localIP());\n  Serial.print(\"Signal (RSSI): \");\n  Serial.print(WiFi.RSSI());\n  Serial.println(\" dBm\");\n}\n\nvoid loop() {}",
      output: "Connecting....\nConnected! IP: 10.13.37.2\nSignal (RSSI): -40 dBm",
      note: "The IP is how your dashboard, phone or MQTT broker will reach the board. In Wokwi the IP is on a virtual network; on a real board it's from your router." },
    mistakes: [["Stuck on 'Connecting....'", "Wrong SSID/password, or 5 GHz network — the ESP32 uses 2.4 GHz Wi-Fi only."],
      ["Works in sim, not on hardware", "Check you used real credentials (not Wokwi-GUEST) and a 2.4 GHz network."],
      ["IP is 0.0.0.0", "Not actually connected yet — wait for WL_CONNECTED before reading the IP."],
      ["Password leaked on GitHub", "Use secrets.h and .gitignore; never commit real credentials."]],
    practice: "Connect your ESP32 and print its IP and RSSI every 5 seconds. Walk it to different parts of the room (or lab) and record how RSSI changes with distance and walls. Make a small table of location vs dBm.",
    quiz: [
      { q: "To join your home router, the ESP32 uses…", o: ["Access Point mode", "Station mode", "Bluetooth only", "USB"], a: 1, why: "STA = client." },
      { q: "WiFi.localIP() gives…", o: ["The password", "The board's IP address", "The signal strength", "The SSID"], a: 1, why: "Its address on the LAN." },
      { q: "An RSSI of −45 dBm is…", o: ["Weak", "Excellent", "No signal", "An error"], a: 1, why: "Closer to 0 = stronger." },
      { q: "The ESP32 connects to Wi-Fi on which band?", o: ["2.4 GHz", "5 GHz", "Both", "Neither"], a: 0, why: "2.4 GHz only." },
      { q: "Where should your real Wi-Fi password go?", o: ["In the main sketch, shared", "In secrets.h, not committed", "On GitHub", "In the LED"], a: 1, why: "Keep credentials private." }
    ],
    links: [["Arduino-ESP32 — WiFi library", "https://docs.espressif.com/projects/arduino-esp32/en/latest/api/wifi.html"], ["Random Nerd Tutorials — ESP32 Wi-Fi", "https://randomnerdtutorials.com/esp32-useful-wi-fi-functions-arduino/"], ["Wokwi — ESP32 Wi-Fi", "https://docs.wokwi.com/guides/esp32-wifi"]]
  });

  // 3.3 ESP32 web server
  LK.add("iot", 2, 2, {
    hero: { icon: "🕸️", color: C.g, line: "Turn your ESP32 into a mini web server: open its IP in a browser and switch an LED from your phone.",
      learn: ["What a web server does", "Routes (handlers)", "Serving an HTML page", "Controlling a pin from the page", "Same-Wi-Fi access", "Why this is real IoT"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "A <b>web server</b> waits for requests and sends back pages. The ESP32 is powerful enough to run a tiny one — so any phone or PC on the same Wi-Fi can open its IP address and see a page it serves.",
      "Each URL path is a <b>route</b> handled by a function. <code>/</code> sends the main page; <code>/on</code> and <code>/off</code> switch the LED and then show the page again.",
      "The page is just HTML you build as a string and send with <code>server.send(200, \"text/html\", html)</code>. Buttons are links to <code>/on</code> and <code>/off</code>.",
      "Open <code>http://&lt;esp32-ip&gt;/</code> on your phone (same Wi-Fi) and tap the buttons — the LED responds instantly. That's a real IoT device: a physical thing controlled over the network.",
      "This is the foundation for dashboards and home automation. Later units send the data to MQTT and proper dashboards instead of a hand-made page."
    ],
    concepts: cards([
      ["🕸️", "Web server", "Serves pages on request.", "g"],
      ["🛣️", "Route", "A URL path + its handler.", "b", "/on"],
      ["📄", "HTML string", "The page you build and send.", "o"],
      ["🔘", "Handler", "Function that runs for a route.", "p"],
      ["📲", "Same Wi-Fi", "Phone and ESP32 on one network.", "t"],
      ["🔁", "handleClient()", "Call it in loop() to serve.", "y"],
      ["🏷️", "ESP32 IP", "The address you open.", "k"],
      ["🌐", "HTTP 200", "'OK' response code.", "r"]
    ]),
    visuals: [
      { title: "🛣️ Phone → ESP32 → LED", html: flow([["📱", "Phone taps /on", "b"], ["🕸️", "ESP32 handler runs", "g"], ["💡", "digitalWrite(LED, HIGH)", "y"], ["📄", "Sends page back", "o"]]) },
      { title: "🗺️ The routes", html: layers([["GET /", "shows the control page", "b"], ["GET /on", "LED on, then shows the page", "g"], ["GET /off", "LED off, then shows the page", "r"], ["(anything else)", "404 not found", "n"]]) },
      { title: "📄 The page the ESP32 sends", html: out("HTML served to the browser", "<!DOCTYPE html><html><head><meta name=viewport\n  content='width=device-width,initial-scale=1'>\n  <title>ESP32 LED</title></head>\n<body style='font-family:sans-serif;text-align:center'>\n  <h2>ESP32 LED control</h2>\n  <a href='/on'><button>ON</button></a>\n  <a href='/off'><button>OFF</button></a>\n</body></html>") },
      { after: "steps", title: "🎮 Which route handles it?", html: game("classify", { title: "A tap/visit goes to…", options: ["/", "/on", "/off"],
        items: [["Opening the device's main page", "/"], ["Tapping the ON button", "/on"], ["Tapping the OFF button", "/off"], ["First visit to http://<ip>/", "/"]] }) }
    ],
    facts: ["The ESP32 can serve pages to several phones at once on the same Wi-Fi — enough for a classroom demo.",
      "Because it's a real HTTP server, you can also call its /on and /off URLs from other programs and automations.",
      "For access from outside your home network you'd use MQTT or a cloud service (Units 6–7) — never expose the ESP32 directly to the internet."],
    terms: [["Web server", "serves pages", "🕸️"], ["HTTP", "the web's protocol", "🌐"], ["Route/endpoint", "URL path", "🛣️"], ["Handler", "function for a route", "🔘"],
      ["GET", "request to fetch a page", "📥"], ["Status 200", "OK", "✅"], ["Status 404", "not found", "🚫"], ["handleClient()", "process requests", "🔁"], ["Viewport meta", "makes the page mobile-friendly", "📱"]],
    steps: [
      { do: "Start from your working Wi-Fi sketch (Lesson 3.2). Add <code>#include &lt;WebServer.h&gt;</code> and create <code>WebServer server(80);</code>.", see: "Web server object created." },
      { do: "Write a function that builds the HTML page and define handlers for /, /on, /off (see example).", see: "Three handlers + a page builder." },
      { do: "In setup(), after Wi-Fi connects, register routes with <code>server.on(...)</code> and call <code>server.begin()</code>.", see: "'HTTP server started' and the IP printed." },
      { do: "In loop(), call <code>server.handleClient();</code>.", see: "The server now responds to requests." },
      { do: "Open <code>http://&lt;esp32-ip&gt;/</code> on a phone on the same Wi-Fi. Tap ON/OFF.", see: "The LED switches as you tap." },
      { do: "In Wokwi, click the virtual ESP32's network link to open the served page.", see: "The same page and buttons in the simulator." }
    ],
    example: { run: false, outputLabel: "What happens", title: "A one-page ESP32 LED web server", code: "#include <WiFi.h>\n#include <WebServer.h>\nconst char* ssid = \"Wokwi-GUEST\";  const char* password = \"\";\nconst int LED = 2;\nWebServer server(80);\n\nString page() {\n  String on = digitalRead(LED) ? \"ON\" : \"OFF\";\n  return \"<!DOCTYPE html><html><head><meta name=viewport \"\n    \"content='width=device-width,initial-scale=1'><title>ESP32 LED</title></head>\"\n    \"<body style='font-family:sans-serif;text-align:center'>\"\n    \"<h2>ESP32 LED is \" + on + \"</h2>\"\n    \"<a href='/on'><button>ON</button></a> \"\n    \"<a href='/off'><button>OFF</button></a></body></html>\";\n}\nvoid handleRoot(){ server.send(200, \"text/html\", page()); }\nvoid handleOn(){ digitalWrite(LED, HIGH); server.send(200, \"text/html\", page()); }\nvoid handleOff(){ digitalWrite(LED, LOW); server.send(200, \"text/html\", page()); }\n\nvoid setup() {\n  Serial.begin(115200); pinMode(LED, OUTPUT);\n  WiFi.begin(ssid, password);\n  while (WiFi.status() != WL_CONNECTED) { delay(300); Serial.print('.'); }\n  Serial.println(); Serial.print(\"Open http://\"); Serial.println(WiFi.localIP());\n  server.on(\"/\", handleRoot);\n  server.on(\"/on\", handleOn);\n  server.on(\"/off\", handleOff);\n  server.begin();\n}\nvoid loop(){ server.handleClient(); }",
      output: "Serial: Open http://10.13.37.2\nPhone browser shows: 'ESP32 LED is OFF' with ON / OFF buttons.\nTap ON  -> page reloads 'ESP32 LED is ON', the LED lights.\nTap OFF -> LED goes off.",
      note: "The page even shows the current state because page() reads the pin each time. This is a complete, real IoT device in ~30 lines." },
    mistakes: [["Page won't load", "Phone and ESP32 must be on the SAME Wi-Fi; use the exact IP from Serial."],
      ["Buttons do nothing", "Did you call server.handleClient() in loop() and register the routes?"],
      ["LED state wrong on the page", "Read the pin inside page() so it reflects the real state."],
      ["Trying to reach it from mobile data", "It's on your LAN only — use MQTT/cloud for remote access (later units)."]],
    practice: "Extend the server: add a <code>/status</code> route that returns the LED state as plain text (for other programs to read), and add a second LED with its own buttons. Bonus: show the ESP32's RSSI on the page.",
    quiz: [
      { q: "A web server…", o: ["Blocks Wi-Fi", "Waits for requests and sends back pages", "Is a resistor", "Needs 5 V"], a: 1, why: "Serves HTTP responses." },
      { q: "server.on(\"/on\", handleOn) does what?", o: ["Turns on Wi-Fi", "Runs handleOn when /on is visited", "Deletes the LED", "Starts Serial"], a: 1, why: "Registers a route." },
      { q: "You must call ___ in loop() to serve requests.", o: ["delay()", "server.handleClient()", "WiFi.begin()", "pinMode()"], a: 1, why: "Processes incoming clients." },
      { q: "To open the page you use…", o: ["The MAC address", "http://<esp32-ip>/ on the same Wi-Fi", "Bluetooth", "The COM port"], a: 1, why: "Its LAN IP." },
      { q: "Status code 200 means…", o: ["Error", "Not found", "OK", "Redirect"], a: 2, why: "Success." }
    ],
    links: [["Arduino-ESP32 — WebServer", "https://docs.espressif.com/projects/arduino-esp32/en/latest/api/webserver.html"], ["Random Nerd Tutorials — ESP32 web server", "https://randomnerdtutorials.com/esp32-web-server-arduino-ide/"], ["MDN — HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status"]]
  });
})();
