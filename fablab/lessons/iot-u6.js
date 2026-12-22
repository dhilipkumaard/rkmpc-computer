/* IoT · Unit 6 — MQTT communication. Topic-filter matcher in 6.1 run and output copied. Broker/ESP32 commands shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 6.1 Publish / subscribe
  LK.add("iot", 5, 0, {
    hero: { icon: "📬", color: C.o, line: "The messaging system that runs IoT: tiny devices publish to topics, and anyone interested subscribes. Learn pub/sub and topic wildcards.",
      learn: ["Why MQTT for IoT", "Broker, publisher, subscriber", "Topics (lab/room1/temp)", "Wildcards + and #", "QoS & retained messages", "Trying it with mosquitto"] },
    tools: ["Mosquitto", "MQTT Explorer"],
    explain: [
      "<b>MQTT</b> is a lightweight messaging protocol made for devices with little power and flaky networks — perfect for IoT. Instead of devices calling each other directly, they all talk through a <b>broker</b>.",
      "It's <b>publish/subscribe</b>: a sensor <b>publishes</b> a message to a <b>topic</b> (like <code>lab/room1/temp</code>); anything that <b>subscribes</b> to that topic gets the message. The publisher and subscriber never need to know about each other — only the broker.",
      "<b>Topics</b> are paths separated by <code>/</code>. Subscribers can use <b>wildcards</b>: <code>+</code> matches exactly one level (<code>lab/+/temp</code> = temp in any room), and <code>#</code> matches the rest (<code>lab/#</code> = everything under lab).",
      "Two useful options: <b>QoS</b> (quality of service 0/1/2 — how hard the broker tries to deliver) and <b>retained</b> messages (the broker keeps the last value so a new subscriber gets it immediately).",
      "You'll test it with <b>Mosquitto</b>'s command-line tools: <code>mosquitto_sub</code> to listen and <code>mosquitto_pub</code> to send. <b>MQTT Explorer</b> is a friendly GUI to watch all topics."
    ],
    concepts: cards([
      ["📬", "MQTT", "Light pub/sub messaging.", "o"],
      ["🏤", "Broker", "Routes all messages (Mosquitto).", "b"],
      ["📤", "Publish", "Send to a topic.", "g"],
      ["📥", "Subscribe", "Receive from a topic.", "t"],
      ["🏷️", "Topic", "Path like lab/room1/temp.", "p"],
      ["➕", "+ wildcard", "Any one level.", "y"],
      ["🔣", "# wildcard", "The rest of the tree.", "r"],
      ["📌", "Retained", "Broker keeps the last value.", "k"]
    ]),
    visuals: [
      { title: "📬 Publish / subscribe through a broker", html: `
        <svg class="lk-hub" viewBox="0 0 320 170" role="img" aria-label="Sensors publish to a broker; dashboard and phone subscribe">
          <rect x="120" y="65" width="80" height="40" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/><text x="160" y="90" text-anchor="middle" font-size="11" font-weight="700">Broker</text>
          <circle cx="40" cy="40" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="40" y="43" text-anchor="middle" font-size="8">sensor</text>
          <circle cx="40" cy="130" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="40" y="133" text-anchor="middle" font-size="8">sensor</text>
          <line x1="60" y1="45" x2="120" y2="78" stroke="#16a34a" stroke-width="2"/><line x1="60" y1="125" x2="120" y2="92" stroke="#16a34a" stroke-width="2"/>
          <text x="86" y="52" font-size="7" fill="#16a34a">publish</text>
          <circle cx="285" cy="40" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="285" y="43" text-anchor="middle" font-size="8">dash</text>
          <circle cx="285" cy="130" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="285" y="133" text-anchor="middle" font-size="8">phone</text>
          <line x1="200" y1="78" x2="265" y2="45" stroke="#2563eb" stroke-width="2"/><line x1="200" y1="92" x2="265" y2="125" stroke="#2563eb" stroke-width="2"/>
          <text x="232" y="52" font-size="7" fill="#2563eb">subscribe</text>
        </svg>`, caption: "Publishers and subscribers only ever talk to the broker — never directly to each other." },
      { title: "🏷️ Topic wildcards", html: cheat([["lab/room1/temp", "one exact topic", "b"], ["lab/+/temp", "temp in ANY room (one level)", "y"], ["lab/#", "everything under lab", "r"], ["lab/+", "only lab/room1, not lab/room1/temp", "o"], ["# alone", "every topic (careful!)", "p"]]) },
      { title: "🎚️ QoS levels", html: stats([["QoS 0", "at most once (fire & forget)", "g"], ["QoS 1", "at least once (may repeat)", "o"], ["QoS 2", "exactly once (most careful)", "r"]]) },
      { after: "steps", title: "🎮 Does the filter match the topic?", html: game("classify", { title: "Subscriber filter vs published topic", options: ["Matches", "No match"],
        items: [["lab/+/temp  ⟵  lab/room1/temp", "Matches"], ["lab/+/temp  ⟵  lab/room1/humidity", "No match"], ["lab/#  ⟵  lab/room1/temp", "Matches"], ["lab/+  ⟵  lab/room1/temp", "No match"], ["lab/#  ⟵  lab", "Matches"]] }) }
    ],
    facts: ["MQTT was created in 1999 by IBM's Andy Stanford-Clark and Arlen Nipper to monitor oil pipelines over satellite — low bandwidth was the whole point.",
      "A tiny MQTT message can be just a few bytes, which is why battery sensors love it.",
      "Facebook Messenger used MQTT for its mobile chat to save battery and data — the same qualities that suit IoT."],
    terms: [["MQTT", "pub/sub messaging protocol", "📬"], ["Broker", "central message router", "🏤"], ["Publish", "send a message", "📤"], ["Subscribe", "ask for messages", "📥"],
      ["Topic", "named channel (a/b/c)", "🏷️"], ["Wildcard", "+ (one) / # (rest)", "🃏"], ["QoS", "delivery guarantee 0/1/2", "🎚️"], ["Retained", "last value kept", "📌"], ["Payload", "the message content", "📦"]],
    steps: [
      { do: "On the Pi (or any Linux PC) install Mosquitto and its clients (broker set up in Unit 5.3).", cmd: "sudo apt install -y mosquitto mosquitto-clients", see: "Broker + mosquitto_pub/sub available." },
      { do: "In one terminal, subscribe to everything under lab.", cmd: "mosquitto_sub -h localhost -t 'lab/#' -v", see: "It waits, printing nothing yet." },
      { do: "In a second terminal, publish a temperature.", cmd: "mosquitto_pub -h localhost -t 'lab/room1/temp' -m '30.5'", see: "The first terminal prints: lab/room1/temp 30.5" },
      { do: "Try a wildcard: subscribe to <code>lab/+/temp</code> and publish temp in two rooms.", see: "Only the temp topics arrive, from any room." },
      { do: "Publish a <b>retained</b> message, then start a new subscriber.", cmd: "mosquitto_pub -h localhost -t 'lab/room1/temp' -m '31' -r", see: "The new subscriber immediately gets 31 (the retained value)." },
      { do: "Run the Python example below to understand exactly how wildcard matching works.", see: "Each filter/topic pair marked matching or not." }
    ],
    example: { outputLabel: "Output (verified)", title: "How MQTT topic-filter matching works", code: "def matches(filt, topic):\n    f = filt.split('/'); t = topic.split('/')\n    i = 0\n    while i < len(f):\n        if f[i] == '#':\n            return True                 # '#' matches the rest (zero or more levels)\n        if i >= len(t):\n            return False\n        if f[i] != '+' and f[i] != t[i]: # '+' matches exactly one level\n            return False\n        i += 1\n    return i == len(t)\n\nfor filt, topic in [('lab/+/temp','lab/room1/temp'), ('lab/+/temp','lab/room1/humidity'),\n                    ('lab/#','lab/room1/temp'), ('lab/#','lab'),\n                    ('lab/+','lab/room1/temp'), ('lab/room1/temp','lab/room1/temp')]:\n    print(f'{filt:16} <- {topic:18} : {matches(filt, topic)}')",
      output: "lab/+/temp       <- lab/room1/temp     : True\nlab/+/temp       <- lab/room1/humidity : False\nlab/#            <- lab/room1/temp     : True\nlab/#            <- lab                : True\nlab/+            <- lab/room1/temp     : False\nlab/room1/temp   <- lab/room1/temp     : True\n",
      note: "This is the exact logic the broker uses to decide who gets each message. '+' = one level, '#' = everything below (and must be last)." },
    mistakes: [["Subscriber gets nothing", "Check the broker host, that the topic matches, and that the broker is running."],
      ["# in the middle of a filter", "'#' must be the last level: lab/#, not lab/#/temp."],
      ["Expecting old values on connect", "Only retained (-r) messages are kept for new subscribers."],
      ["Spaces or inconsistent topic names", "Agree a clear scheme, e.g. site/room/measurement, and stick to it."]],
    practice: "Design a topic scheme for your college: e.g. <code>rkmpc/&lt;block&gt;/&lt;room&gt;/&lt;sensor&gt;</code>. Using mosquitto_pub/sub, publish three readings and write subscriber filters that (a) get only temperatures anywhere, and (b) get everything in one room. Verify each with the matcher logic.",
    quiz: [
      { q: "In MQTT, devices talk through a…", o: ["Router only", "Broker", "Database", "Firewall"], a: 1, why: "Central broker." },
      { q: "'+' in a topic filter matches…", o: ["The rest of the tree", "Exactly one level", "Nothing", "Numbers only"], a: 1, why: "Single level." },
      { q: "'#' must be…", o: ["First", "In the middle", "The last level", "Anywhere"], a: 2, why: "Multi-level, at the end." },
      { q: "A retained message means…", o: ["It's encrypted", "The broker keeps the last value for new subscribers", "It repeats forever", "It's deleted"], a: 1, why: "Last-known value." },
      { q: "Does lab/+ match lab/room1/temp?", o: ["Yes", "No — that's two levels below lab", "Only with QoS 2", "Only if retained"], a: 1, why: "+ is one level only." }
    ],
    links: [["MQTT.org — Getting started", "https://mqtt.org/getting-started/"], ["Mosquitto — mosquitto_pub / _sub", "https://mosquitto.org/man/mosquitto_pub-1.html"], ["HiveMQ — MQTT Essentials (topics & wildcards)", "https://www.hivemq.com/mqtt-essentials/"]]
  });

  // 6.2 ESP32 publishes sensor data
  LK.add("iot", 5, 1, {
    hero: { icon: "📤", color: C.g, line: "Join it all up: the ESP32 reads a sensor and publishes it over Wi-Fi to the broker, every few seconds.",
      learn: ["PubSubClient library", "Connecting to the broker", "Publishing readings", "Reconnect logic", "JSON payloads", "Watching it in MQTT Explorer"] },
    tools: ["Arduino IDE 2", "Mosquitto", "MQTT Explorer"],
    explain: [
      "Now the ESP32 (Wi-Fi from Unit 3) and MQTT (Unit 6.1) come together. The ESP32 reads a sensor and <b>publishes</b> the value to the broker, so your dashboard and phone can see it.",
      "The common library is <b>PubSubClient</b>. You give it the Wi-Fi client and the broker's IP, then <code>client.connect(\"esp32-1\")</code>, and <code>client.publish(\"lab/room1/temp\", \"30.5\")</code>.",
      "Networks drop, so always include <b>reconnect logic</b>: if <code>!client.connected()</code>, try to reconnect before publishing. And call <code>client.loop()</code> regularly to keep the connection alive.",
      "For more than one value, publish <b>JSON</b>: <code>{\"temp\":30.5,\"hum\":65}</code>. Dashboards and databases parse JSON easily.",
      "Watch it live in <b>MQTT Explorer</b> on your PC: connect to the broker and you'll see the ESP32's topics update in a tree as the readings arrive."
    ],
    concepts: cards([
      ["📚", "PubSubClient", "ESP32/Arduino MQTT library.", "b"],
      ["🔌", "Broker IP", "Where to connect.", "o"],
      ["🆔", "Client ID", "Unique name per device.", "p"],
      ["📤", "publish()", "Send a reading to a topic.", "g"],
      ["🔁", "reconnect", "Handle dropped connections.", "r"],
      ["♻️", "client.loop()", "Keep the link alive.", "t"],
      ["🧾", "JSON payload", "Several values in one message.", "y"],
      ["🌳", "MQTT Explorer", "See topics update live.", "k"]
    ]),
    visuals: [
      { title: "🛣️ ESP32 publish loop", html: flow([["📶", "Wi-Fi connected", "b"], ["🔌", "connect to broker", "o"], ["🌡️", "read sensor", "y"], ["📤", "publish reading", "g"], ["⏱️", "wait, loop()", "t"]]) },
      { title: "🧾 Payload: plain vs JSON", html: vs(
        { title: "Plain value", icon: "🔢", color: C.b, points: ["Topic: lab/room1/temp", "Payload: 30.5", "Simple; one value per topic"] },
        { title: "JSON", icon: "🧾", color: C.g, points: ["Topic: lab/room1", "Payload: {\"temp\":30.5,\"hum\":65}", "Many values in one message"] }) },
      { title: "🔁 Why reconnect logic matters", html: layers([["Wi-Fi drops / broker restarts", "connection lost", "r"], ["!client.connected()", "detect it", "o"], ["client.connect(id)", "try again (with a short wait)", "y"], ["publish resumes", "no data lost going forward", "g"]]) },
      { after: "steps", title: "🎮 Order the publish code", html: game("order", { title: "ESP32 MQTT publish", steps: ["Connect to Wi-Fi", "Set broker IP and port 1883", "If not connected, reconnect to broker", "Read the sensor", "publish() to the topic", "client.loop() and wait a few seconds"] }) }
    ],
    facts: ["Port 1883 is plain MQTT; 8883 is MQTT over TLS (encrypted) — you'll secure it in Lesson 6.3.",
      "Giving each device a unique client ID matters: two devices with the same ID keep kicking each other off the broker.",
      "Publishing JSON is the bridge to dashboards — Node-RED and ThingsBoard both read JSON directly."],
    terms: [["PubSubClient", "MQTT library for ESP32", "📚"], ["Client ID", "unique device name", "🆔"], ["Broker IP:port", "e.g. 192.168.1.42:1883", "🔌"], ["publish()", "send message", "📤"],
      ["subscribe()", "receive messages", "📥"], ["callback", "runs on a received message", "📞"], ["keepalive", "pings to stay connected", "💓"], ["JSON", "structured payload", "🧾"], ["reconnect", "re-establish link", "🔁"]],
    steps: [
      { do: "Install the <b>PubSubClient</b> library in the Arduino IDE. Start from your Wi-Fi sketch (Unit 3.2).", see: "Library installed." },
      { do: "Set the broker: <code>client.setServer(\"192.168.1.42\", 1883);</code> (your Pi's IP).", see: "Broker target set." },
      { do: "Add a reconnect() function and call it when not connected (see example).", see: "Robust connection handling." },
      { do: "In loop(): read the DHT22, build a payload, publish to <code>lab/room1/temp</code> every 5 s, call client.loop().", see: "Values published regularly." },
      { do: "On the Pi, subscribe to check.", cmd: "mosquitto_sub -h localhost -t 'lab/#' -v", see: "lab/room1/temp 30.5 arriving every 5 s." },
      { do: "Open <b>MQTT Explorer</b> on your PC and connect to the broker.", see: "The topic tree updates live as the ESP32 publishes." }
    ],
    example: { run: false, outputLabel: "mosquitto_sub on the Pi", title: "ESP32 publishing a reading over MQTT", code: "#include <WiFi.h>\n#include <PubSubClient.h>\nWiFiClient espClient;\nPubSubClient client(espClient);\nconst char* broker = \"192.168.1.42\";   // your Pi's IP\n\nvoid reconnect() {\n  while (!client.connected()) {\n    if (client.connect(\"esp32-room1\")) break;   // unique client ID\n    delay(2000);\n  }\n}\n\nvoid setup() {\n  Serial.begin(115200);\n  // ... WiFi.begin + wait for WL_CONNECTED (Unit 3.2) ...\n  client.setServer(broker, 1883);\n}\n\nvoid loop() {\n  if (!client.connected()) reconnect();\n  client.loop();\n\n  float temp = 30.5;                 // replace with dht.readTemperature()\n  char msg[16];\n  dtostrf(temp, 0, 1, msg);          // float -> text, 1 decimal\n  client.publish(\"lab/room1/temp\", msg);\n  Serial.print(\"published \"); Serial.println(msg);\n  delay(5000);\n}",
      output: "lab/room1/temp 30.5\nlab/room1/temp 30.6\nlab/room1/temp 30.5\n(one line every 5 seconds)",
      note: "reconnect() + client.loop() keep it reliable even if Wi-Fi or the broker blips. Swap the fixed 30.5 for your DHT22 reading and it's a live sensor node." },
    mistakes: [["ESP32 never connects to the broker", "Wrong broker IP, broker not running, or a firewall — check with mosquitto_sub on the Pi."],
      ["Device keeps disconnecting", "Two devices sharing a client ID — make each unique."],
      ["Published nothing / garbage", "Convert floats to text (dtostrf) before publish; payloads are bytes."],
      ["Works then stops after a while", "Missing client.loop() or reconnect logic — add both."]],
    practice: "Make two ESP32 nodes (or two Wokwi tabs) publish temperature to <code>lab/room1/temp</code> and <code>lab/room2/temp</code>. On the Pi, subscribe to <code>lab/+/temp</code> and confirm you see both. Then switch one to publish JSON with temp + humidity.",
    quiz: [
      { q: "Which library publishes MQTT from an ESP32?", o: ["WiFi.h only", "PubSubClient", "DHT.h", "Wire.h"], a: 1, why: "Common MQTT client." },
      { q: "Plain MQTT uses port…", o: ["80", "1883", "443", "22"], a: 1, why: "8883 is TLS." },
      { q: "Two devices with the same client ID will…", o: ["Work fine", "Keep disconnecting each other", "Merge", "Speed up"], a: 1, why: "IDs must be unique." },
      { q: "To send temp AND humidity in one message, use…", o: ["Two brokers", "A JSON payload", "A longer topic", "QoS 2"], a: 1, why: "{\"temp\":..,\"hum\":..}." },
      { q: "You must call ___ regularly to keep MQTT alive.", o: ["delay()", "client.loop()", "Serial.print()", "pinMode()"], a: 1, why: "Processes keepalive/messages." }
    ],
    links: [["PubSubClient — API docs", "https://pubsubclient.knolleary.net/api"], ["Random Nerd Tutorials — ESP32 MQTT publish", "https://randomnerdtutorials.com/esp32-mqtt-publish-subscribe-arduino-ide/"], ["MQTT Explorer", "https://mqtt-explorer.com/"]]
  });

  // 6.3 Securing MQTT
  LK.add("iot", 5, 2, {
    hero: { icon: "🔒", color: C.r, line: "An open broker is an open door. Turn off anonymous access, add passwords, and encrypt with TLS.",
      learn: ["Why an open broker is dangerous", "Mosquitto 2.x defaults", "Username/password auth", "A listener config", "TLS (port 8883)", "Access control basics"] },
    tools: ["Mosquitto"],
    explain: [
      "By default a test broker may accept <b>anyone</b> — fine on an isolated lab network, dangerous anywhere else. An open broker lets strangers read your sensor data or send fake commands.",
      "Good news: <b>Mosquitto 2.x</b> is secure-by-default — it only allows anonymous connections from localhost unless you configure a listener. To accept other devices you must deliberately add a <b>listener</b> and decide on authentication.",
      "The first step is <b>username/password</b>: create a password file with <code>mosquitto_passwd</code>, then in the config set <code>allow_anonymous false</code> and <code>password_file …</code>. Now every client must log in.",
      "For privacy on the wire, add <b>TLS</b>: generate/obtain certificates and add a listener on <b>8883</b>. Then data between device and broker is encrypted (like HTTPS). Clients connect with the CA certificate.",
      "For bigger setups, <b>access control lists (ACLs)</b> limit which users can use which topics — e.g. a sensor may only publish to its own room's topic. Start simple: no anonymous, strong passwords, TLS."
    ],
    concepts: cards([
      ["🚪", "Open broker", "Anyone can read/write — risky.", "r"],
      ["🔐", "allow_anonymous false", "Require a login.", "g"],
      ["👤", "mosquitto_passwd", "Make the password file.", "b"],
      ["🎧", "Listener", "A port + its settings.", "o"],
      ["🔑", "TLS (8883)", "Encrypt the connection.", "t"],
      ["📜", "Certificate", "Proves the broker's identity.", "p"],
      ["🧾", "ACL", "Who may use which topics.", "y"],
      ["🛡️", "Defence in depth", "Auth + TLS + ACL.", "k"]
    ]),
    visuals: [
      { title: "🚪 Open vs secured broker", html: vs(
        { title: "Open (bad)", icon: "😱", color: C.r, points: ["allow_anonymous true", "Anyone reads your data", "Anyone sends fake commands", "Only OK on an isolated lab net"] },
        { title: "Secured (good)", icon: "🔒", color: C.g, points: ["allow_anonymous false", "Username + password", "TLS on 8883 (encrypted)", "ACLs limit topics"] }) },
      { title: "🛣️ Securing steps", html: flow([["👤", "mosquitto_passwd -c pwfile user", "b"], ["⚙️", "allow_anonymous false", "o"], ["🎧", "add a listener", "p"], ["🔑", "add TLS on 8883", "t"], ["🔁", "restart mosquitto", "g"]]) },
      { title: "⚙️ A secured mosquitto.conf", html: out("/etc/mosquitto/conf.d/secure.conf", "listener 1883 0.0.0.0\nallow_anonymous false\npassword_file /etc/mosquitto/passwd\n\n# TLS listener (encrypted)\nlistener 8883\ncafile   /etc/mosquitto/certs/ca.crt\ncertfile /etc/mosquitto/certs/server.crt\nkeyfile  /etc/mosquitto/certs/server.key") },
      { after: "steps", title: "🎮 Secure or insecure?", html: game("classify", { title: "Is this broker setting safe to expose?", options: ["Secure", "Insecure"],
        items: [["allow_anonymous true on the internet", "Insecure"], ["allow_anonymous false + password file", "Secure"], ["TLS listener on 8883 with certs", "Secure"], ["Plain 1883 open to the whole internet", "Insecure"], ["ACL limiting each sensor to its own topic", "Secure"]] }) }
    ],
    facts: ["Open MQTT brokers on the internet are regularly found by scanners (like Shodan) leaking real sensor and even home data — secure yours before exposing it.",
      "Mosquitto 2.0 changed the default to NOT allow remote anonymous access — a deliberate security improvement.",
      "MQTT over TLS (8883) is the same kind of encryption as HTTPS — it protects data in transit, not the passwords you choose."],
    terms: [["Anonymous", "no login required", "🚪"], ["allow_anonymous", "the key setting", "🔑"], ["password_file", "where logins are stored", "📄"], ["mosquitto_passwd", "tool to manage users", "👤"],
      ["Listener", "port + options", "🎧"], ["TLS", "encryption (port 8883)", "🔒"], ["CA certificate", "trust anchor", "📜"], ["ACL", "topic permissions", "🧾"], ["least privilege", "only the access needed", "🔐"]],
    steps: [
      { do: "Create a user and password file.", cmd: "sudo mosquitto_passwd -c /etc/mosquitto/passwd fablab", see: "It prompts for a password and writes the file." },
      { do: "Add a secured config (no anonymous + the password file).", cmd: "# /etc/mosquitto/conf.d/secure.conf\nlistener 1883 0.0.0.0\nallow_anonymous false\npassword_file /etc/mosquitto/passwd", see: "Config saved." },
      { do: "Restart and test that anonymous is now refused.", cmd: "sudo systemctl restart mosquitto\nmosquitto_sub -h localhost -t 'lab/#' -v", see: "Connection refused (not authorised) — good!" },
      { do: "Now connect WITH the username and password.", cmd: "mosquitto_sub -h localhost -t 'lab/#' -v -u fablab -P yourpass", see: "It connects and receives messages." },
      { do: "Update the ESP32 to log in: <code>client.connect(\"esp32-1\", \"fablab\", \"yourpass\")</code>.", see: "The device publishes again, now authenticated." },
      { do: "(Stretch) Add a TLS listener on 8883 with certificates and connect using the CA cert.", see: "Encrypted MQTT on 8883." }
    ],
    example: { run: false, outputLabel: "Before and after securing", title: "Anonymous refused, login accepted", code: "# After setting allow_anonymous false and restarting:\nmosquitto_sub -h localhost -t 'lab/#' -v\nmosquitto_sub -h localhost -t 'lab/#' -v -u fablab -P yourpass",
      output: "# anonymous:\nConnection error: Connection Refused: not authorised.\n\n# with username/password:\nlab/room1/temp 30.5",
      note: "The same broker now rejects anonymous clients and only serves authenticated ones. Add TLS (8883) and ACLs for a production-grade setup." },
    mistakes: [["Everything stops after securing", "Every client (including the ESP32) now needs the username/password — update them all."],
      ["Still allows anonymous", "Check allow_anonymous false is in a loaded conf.d file and you restarted mosquitto."],
      ["TLS fails to connect", "Client must trust the CA cert; the broker's cert hostname/IP must match."],
      ["Reusing one account everywhere", "Use per-device users + ACLs so a leaked password is limited."]],
    practice: "Secure your lab broker: create a user, set <code>allow_anonymous false</code>, and prove anonymous is refused while your login works. Update one ESP32 to authenticate. Write a short note on what you'd add before exposing it beyond the lab (TLS + ACLs).",
    quiz: [
      { q: "An open broker on the internet is…", o: ["Fine", "Dangerous — anyone can read/write", "Faster", "Encrypted"], a: 1, why: "Secure it first." },
      { q: "Which setting requires a login?", o: ["allow_anonymous true", "allow_anonymous false", "listener 1883", "retain true"], a: 1, why: "Plus a password_file." },
      { q: "You create MQTT users with…", o: ["mosquitto_passwd", "useradd", "nmap", "apt"], a: 0, why: "Writes the password file." },
      { q: "Encrypted MQTT uses port…", o: ["1883", "8883", "80", "22"], a: 1, why: "TLS on 8883." },
      { q: "ACLs are used to…", o: ["Speed up messages", "Limit which users use which topics", "Encrypt payloads", "Store data"], a: 1, why: "Topic-level permissions." }
    ],
    links: [["Mosquitto — Authentication (man page)", "https://mosquitto.org/man/mosquitto-conf-5.html"], ["Mosquitto — mosquitto_passwd", "https://mosquitto.org/man/mosquitto_passwd-1.html"], ["Mosquitto 2.0 — security changes", "https://mosquitto.org/blog/2020/12/version-2-0-0-released/"]]
  });
})();
