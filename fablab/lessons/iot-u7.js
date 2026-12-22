/* IoT · Unit 7 — Dashboards. Node-RED / ThingsBoard are GUI tools; examples shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 7.1 Node-RED flows
  LK.add("iot", 6, 0, {
    hero: { icon: "🔴", color: C.r, line: "Wire up logic without heavy coding: drag nodes, join them with wires, and turn MQTT messages into actions.",
      learn: ["What Node-RED is", "Nodes, wires and flows", "The msg.payload object", "MQTT in → debug", "A function node", "Deploying a flow"] },
    tools: ["Node-RED", "Mosquitto"],
    explain: [
      "<b>Node-RED</b> is a visual, flow-based tool. You drag <b>nodes</b> onto a canvas and join them with <b>wires</b>; a connected chain is a <b>flow</b>. It runs on the Pi (Unit 5.3) and opens in a browser at port <b>1880</b>.",
      "Messages travel along the wires as a JavaScript object called <b>msg</b>. The important part is usually <code>msg.payload</code> — the value. An MQTT-in node, for example, puts the message's value into msg.payload.",
      "The simplest useful flow: <b>mqtt in</b> (subscribe to <code>lab/room1/temp</code>) → <b>debug</b> (show the value in the sidebar). Deploy it and your ESP32's readings appear instantly.",
      "A <b>function</b> node lets you add a little JavaScript: e.g. turn a number into a message, or decide something. <code>msg.payload = msg.payload > 35 ? \"HOT\" : \"ok\"; return msg;</code>.",
      "Nothing runs until you press <b>Deploy</b>. Flows are saved on the Pi, so they keep running after you close the browser — and after a reboot if Node-RED is a service."
    ],
    concepts: cards([
      ["🔴", "Node-RED", "Visual flow programming.", "r"],
      ["🧩", "Node", "A block that does one thing.", "b"],
      ["➰", "Wire", "Connects node outputs to inputs.", "o"],
      ["🌊", "Flow", "A connected chain of nodes.", "p"],
      ["📦", "msg.payload", "The value passed along.", "g"],
      ["📥", "mqtt in", "Subscribes to a topic.", "t"],
      ["🐞", "debug node", "Shows values in the sidebar.", "y"],
      ["🚀", "Deploy", "Makes the flow live.", "k"]
    ]),
    visuals: [
      { title: "🌊 A first flow", html: flow([["📥", "mqtt in<br>lab/room1/temp", "t"], ["🔧", "function<br>(optional)", "o"], ["🐞", "debug<br>(sidebar)", "y"]]) },
      { title: "📦 What's inside msg", html: layers([["msg.payload", "the value — e.g. 30.5 or {temp:30.5}", "g"], ["msg.topic", "the MQTT topic it came from", "b"], ["msg.qos / retain", "MQTT delivery info", "o"], ["(you can add more)", "msg.whatever = ...", "n"]]) },
      { title: "🧩 Handy node types", html: cheat([["inject", "start a flow / send a test value", "b"], ["mqtt in / out", "subscribe / publish", "t"], ["function", "a few lines of JavaScript", "o"], ["switch", "route by a condition", "p"], ["change", "set/modify msg fields", "y"], ["debug", "see values in the sidebar", "g"]]) },
      { after: "steps", title: "🎮 Which node?", html: game("classify", { title: "Pick the node for the job", options: ["mqtt in", "function", "debug", "mqtt out"],
        items: [["Receive sensor readings", "mqtt in"], ["Show a value while testing", "debug"], ["Decide HOT vs ok with JavaScript", "function"], ["Publish a command to a device", "mqtt out"]] }) }
    ],
    facts: ["Node-RED was created at IBM in 2013 and is now an OpenJS Foundation project used widely in IoT and automation.",
      "Thousands of extra nodes exist in the 'flows' library — for databases, Telegram, email, dashboards and more.",
      "Because flows are just JSON, you can export and share them as text — handy for backups and teaching."],
    terms: [["Node-RED", "flow-based editor", "🔴"], ["Node", "a function block", "🧩"], ["Wire", "connection", "➰"], ["Flow", "a chain of nodes", "🌊"],
      ["msg", "the message object", "✉️"], ["payload", "the main value", "📦"], ["inject", "manual trigger node", "👉"], ["Deploy", "activate changes", "🚀"], ["palette", "the node library", "🎨"]],
    steps: [
      { do: "Open Node-RED on the Pi at <b>http://&lt;pi&gt;:1880</b>.", see: "The flow editor with a node palette on the left." },
      { do: "Drag an <b>mqtt in</b> node. Set the broker (localhost:1883, with login from Unit 6.3) and topic <code>lab/room1/temp</code>.", see: "The node shows 'connected'." },
      { do: "Drag a <b>debug</b> node and wire mqtt in → debug. Press <b>Deploy</b>.", see: "Readings appear in the debug sidebar as the ESP32 publishes." },
      { do: "Add a <b>function</b> node between them with the HOT/ok code and deploy.", see: "The sidebar shows 'HOT' or 'ok' instead of the number." },
      { do: "Add an <b>inject</b> node to send a test value without the ESP32.", see: "Pressing inject pushes a value through the flow." },
      { do: "Export your flow (menu → Export) and save the JSON in your log book.", see: "A text copy of your flow." }
    ],
    example: { run: false, outputLabel: "Node-RED debug sidebar", title: "A function node that labels the reading", code: "// function node: input msg.payload is the temperature (a string)\nvar t = parseFloat(msg.payload);\nmsg.payload = (t > 35) ? \"HOT (\" + t + \")\" : \"ok (\" + t + \")\";\nreturn msg;",
      output: "lab/room1/temp : \"ok (30.5)\"\nlab/room1/temp : \"ok (31.0)\"\nlab/room1/temp : \"HOT (36.2)\"",
      note: "msg.payload comes in, you change it, and return msg so it flows on. This is the heart of Node-RED: small transforms wired together." },
    mistakes: [["mqtt node says 'disconnected'", "Check broker host/port and the username/password (Unit 6.3)."],
      ["Nothing in debug", "Did you Deploy? Is the topic exactly right? Is the ESP32 publishing?"],
      ["function node errors", "payload is often a string — parseFloat it before maths; always return msg."],
      ["Flow vanished after reboot", "Make Node-RED a service (systemctl enable nodered)."]],
    practice: "Build a flow: mqtt in (your temp topic) → function (label HOT/ok) → debug. Add a second branch with a <b>switch</b> node that routes temps over 35 to an mqtt out node publishing <code>lab/room1/alarm</code> = 'on'. Test with an inject node.",
    quiz: [
      { q: "Node-RED programs are made of…", o: ["Only text files", "Nodes wired into flows", "Spreadsheets", "Resistors"], a: 1, why: "Visual flows." },
      { q: "The value passed between nodes is usually in…", o: ["msg.topic", "msg.payload", "msg.qos", "msg.id"], a: 1, why: "The payload." },
      { q: "Node-RED's editor opens on port…", o: ["80", "1880", "1883", "3000"], a: 1, why: "http://<pi>:1880." },
      { q: "Changes go live when you press…", o: ["Save", "Deploy", "Run", "Compile"], a: 1, why: "Deploy." },
      { q: "A function node must end with…", o: ["print(msg)", "return msg;", "exit", "nothing"], a: 1, why: "Return the message to pass it on." }
    ],
    links: [["Node-RED — Documentation", "https://nodered.org/docs/"], ["Node-RED — First flow tutorial", "https://nodered.org/docs/tutorials/first-flow"], ["Node-RED — Working with messages", "https://nodered.org/docs/user-guide/messages"]]
  });

  // 7.2 Dashboard 2.0 gauges and charts
  LK.add("iot", 6, 1, {
    hero: { icon: "📊", color: C.g, line: "Turn numbers into a screen anyone can read: gauges, charts and buttons that update live in the browser.",
      learn: ["Installing Dashboard 2.0", "ui-gauge, ui-chart, ui-button", "Groups & pages (layout)", "Live updates from MQTT", "Sending commands back", "Viewing on a phone"] },
    tools: ["Node-RED", "Mosquitto"],
    explain: [
      "A dashboard turns your flow's data into a web page of <b>gauges, charts and controls</b>. In Node-RED you add it with the <b>@flowfuse/node-red-dashboard</b> (Dashboard 2.0) package from the palette manager.",
      "Drop a <b>ui-gauge</b> after your sensor to show the latest value on a dial, and a <b>ui-chart</b> to plot it over time. msg.payload (a number) feeds them directly.",
      "You organise widgets into <b>groups</b> on <b>pages</b> — that's the layout. Give groups sensible names ('Room 1', 'Controls') so the dashboard is tidy.",
      "It's two-way: a <b>ui-button</b> or <b>ui-switch</b> can send a message into a flow, which publishes an MQTT command back to the ESP32 — so you can switch the LED/relay from the dashboard.",
      "Open the dashboard at <b>http://&lt;pi&gt;:1880/dashboard</b> on any device on the same network, including your phone — a real control panel for your project."
    ],
    concepts: cards([
      ["📊", "Dashboard 2.0", "Node-RED's web UI package.", "g"],
      ["🎯", "ui-gauge", "Dial for the latest value.", "o"],
      ["📈", "ui-chart", "Value over time.", "b"],
      ["🔘", "ui-button", "Sends a command.", "p"],
      ["🎚️", "ui-switch", "On/off control.", "t"],
      ["🗂️", "Group / page", "Layout containers.", "y"],
      ["🔄", "Live update", "Refreshes as data arrives.", "r"],
      ["📱", "Phone view", "Responsive on mobile.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Sensor → dashboard → device", html: flow([["📥", "mqtt in (temp)", "t"], ["🎯", "ui-gauge + 📈 ui-chart", "g"], ["🔘", "ui-button", "o"], ["📤", "mqtt out (command)", "p"]]) },
      { title: "🧩 Dashboard widgets", html: cheat([["ui-gauge", "latest value on a dial", "o"], ["ui-chart", "line chart over time", "b"], ["ui-text", "a label or status", "t"], ["ui-button", "one-shot command", "p"], ["ui-switch", "on/off toggle", "g"], ["ui-slider", "set a number (e.g. threshold)", "y"]]) },
      { title: "🗂️ Layout: pages → groups → widgets", html: layers([["Page: 'Lab'", "the whole screen", "b"], ["Group: 'Room 1'", "gauge + chart together", "o"], ["Group: 'Controls'", "buttons + switches", "p"], ["Widgets", "the gauges, charts, buttons", "g"]]) },
      { after: "steps", title: "🎮 Which widget?", html: game("classify", { title: "Best widget for…", options: ["ui-gauge", "ui-chart", "ui-switch"],
        items: [["The current temperature right now", "ui-gauge"], ["How temperature changed this hour", "ui-chart"], ["Turn a fan on/off", "ui-switch"], ["Live humidity dial", "ui-gauge"], ["Trend of distance readings", "ui-chart"]] }) }
    ],
    facts: ["Dashboard 2.0 replaced the older Dashboard 1.0; it's actively developed by FlowFuse and the Node-RED community.",
      "Because the dashboard is just a web page, several people can watch it at once on their own phones.",
      "A slider on the dashboard can set a threshold that the flow then uses — no re-coding the device needed."],
    terms: [["Dashboard 2.0", "the UI package", "📊"], ["Widget", "a UI element", "🧩"], ["Gauge", "dial display", "🎯"], ["Chart", "time plot", "📈"],
      ["Group", "cluster of widgets", "🗂️"], ["Page", "a screen of groups", "📄"], ["Theme", "colours/appearance", "🎨"], ["Responsive", "fits phone & desktop", "📱"], ["Two-way", "shows data and sends commands", "🔁"]],
    steps: [
      { do: "In Node-RED: menu → <b>Manage palette</b> → Install → <b>@flowfuse/node-red-dashboard</b>.", see: "New ui-* nodes in the palette." },
      { do: "Wire your <b>mqtt in</b> (temp) to a <b>ui-gauge</b>. Create a page 'Lab' and a group 'Room 1'. Deploy.", see: "A dial at http://<pi>:1880/dashboard." },
      { do: "Add a <b>ui-chart</b> to the same group and wire it from the same mqtt in.", see: "A live line chart of temperature." },
      { do: "Add a <b>ui-switch</b> in a 'Controls' group → wire to an <b>mqtt out</b> publishing <code>lab/room1/led</code>.", see: "Flipping the switch publishes on/off." },
      { do: "Make the ESP32 subscribe to <code>lab/room1/led</code> and set its LED (use the subscribe callback).", see: "The dashboard switch controls the real LED." },
      { do: "Open the dashboard on your <b>phone</b> (same Wi-Fi).", see: "Gauges, chart and switch, all live, on mobile." }
    ],
    example: { run: false, outputLabel: "What you see at /dashboard", title: "A room panel", code: "Flow:\n  [mqtt in lab/room1/temp] --> [ui-gauge 'Temperature']\n                           --> [ui-chart 'Temp trend']\n  [ui-switch 'Room 1 LED']  --> [mqtt out lab/room1/led]",
      output: "Dashboard (http://<pi>:1880/dashboard):\n  Room 1\n    [  31.0 C  ] gauge      [ /\\/\\_ line chart ]\n  Controls\n    Room 1 LED  [ ON |  ]  -> publishes lab/room1/led = on",
      note: "No HTML/CSS needed — you compose the UI from widgets. The same page works on a laptop or a phone." },
    mistakes: [["ui-* nodes missing", "Install @flowfuse/node-red-dashboard from the palette manager (not the old node-red-dashboard)."],
      ["Dashboard page is blank", "Add at least one widget to a group on a page, then Deploy; open /dashboard."],
      ["Gauge shows nothing", "payload must be a number — parseFloat in a function node if it's a string."],
      ["Switch doesn't control the device", "The ESP32 must subscribe to the command topic and act on it."]],
    practice: "Build a one-page panel for two rooms: two gauges, one combined chart, and a switch per room controlling an LED. Add a <b>ui-slider</b> that sets an alarm threshold, and a ui-text that shows 'ALARM' when a reading exceeds it.",
    quiz: [
      { q: "Which package adds the dashboard?", o: ["PubSubClient", "@flowfuse/node-red-dashboard", "gpiozero", "Mosquitto"], a: 1, why: "Dashboard 2.0." },
      { q: "A dial for the latest value is a…", o: ["ui-chart", "ui-gauge", "ui-button", "ui-text"], a: 1, why: "Gauge." },
      { q: "To control a device from the screen, use a switch/button wired to…", o: ["ui-chart", "mqtt out", "debug", "inject"], a: 1, why: "Publishes a command." },
      { q: "Widgets are organised into…", o: ["Files", "Groups on pages", "Resistors", "Tables"], a: 1, why: "Layout containers." },
      { q: "You view the dashboard at…", o: ["/editor", ":1880/dashboard", ":3000", ":8883"], a: 1, why: "The dashboard URL." }
    ],
    links: [["FlowFuse — Dashboard 2.0 docs", "https://dashboard.flowfuse.com/"], ["Node-RED — Adding dashboard nodes", "https://flows.nodered.org/node/@flowfuse/node-red-dashboard"], ["Node-RED — Manage palette", "https://nodered.org/docs/user-guide/editor/palette/manager"]]
  });

  // 7.3 ThingsBoard and history
  LK.add("iot", 6, 2, {
    hero: { icon: "🗄️", color: C.b, line: "When you have many devices, you need a platform: ThingsBoard manages devices, stores history and raises alarms.",
      learn: ["When a dashboard isn't enough", "Devices & access tokens", "Telemetry vs attributes", "Storing history", "Dashboards & widgets", "Alarms & rule chains"] },
    tools: ["ThingsBoard Community Edition", "InfluxDB + Grafana"],
    explain: [
      "Node-RED dashboards are great for a few devices. When you have <b>many</b> devices and need stored <b>history</b>, per-device security and <b>alarms</b>, you move to an IoT <b>platform</b> like <b>ThingsBoard Community Edition</b> (free, open source).",
      "Each device is registered and gets an <b>access token</b>. The device sends data using that token, so the platform knows who sent what and can keep devices separate and secure.",
      "Data comes in two kinds: <b>telemetry</b> (time-stamped readings like temperature, stored as history) and <b>attributes</b> (settings/metadata like firmware version). ThingsBoard stores telemetry so you can see trends over days and weeks.",
      "You build <b>dashboards</b> from a big widget library (charts, maps, gauges, tables) and share them. <b>Rule chains</b> process incoming data and can raise <b>alarms</b> (e.g. temperature > 40 for 5 minutes) and send notifications.",
      "An alternative stack is <b>InfluxDB</b> (a time-series database) + <b>Grafana</b> (dashboards) — very popular for storing and graphing sensor history. Choose ThingsBoard for device management, Influx+Grafana for pure data/graphs."
    ],
    concepts: cards([
      ["🗄️", "IoT platform", "Manages many devices + history.", "b"],
      ["🔑", "Access token", "Per-device credential.", "o"],
      ["📈", "Telemetry", "Time-stamped readings (history).", "g"],
      ["🏷️", "Attributes", "Settings/metadata.", "t"],
      ["📊", "Dashboard", "Widgets over stored data.", "p"],
      ["⚙️", "Rule chain", "Processes incoming data.", "y"],
      ["🚨", "Alarm", "Raised on a condition.", "r"],
      ["🗃️", "InfluxDB+Grafana", "Alternative data+graph stack.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Device → platform → people", html: flow([["📡", "device + token", "o"], ["📈", "telemetry stored", "g"], ["⚙️", "rule chain", "y"], ["🚨", "alarm / dashboard", "r"]]) },
      { title: "📈 Telemetry vs 🏷️ attributes", html: vs(
        { title: "Telemetry", icon: "📈", color: C.g, points: ["Readings over time", "temp, humidity, distance", "Stored as history", "Plotted on charts"] },
        { title: "Attributes", icon: "🏷️", color: C.t, points: ["Settings / metadata", "firmware, location, interval", "Current value (not history)", "Config, not measurements"] }) },
      { title: "🧭 Which tool when?", html: tree("What do you need?", [["A few devices, quick panel", "Node-RED Dashboard", "r"], ["Many devices, tokens, alarms", "ThingsBoard", "b"], ["Store & graph lots of history", "InfluxDB + Grafana", "g"]]) },
      { after: "steps", title: "🎮 Telemetry or attribute?", html: game("classify", { title: "How should this be stored?", options: ["Telemetry", "Attribute"],
        items: [["Temperature every 10 s", "Telemetry"], ["Firmware version", "Attribute"], ["Humidity readings", "Telemetry"], ["Device location (room name)", "Attribute"], ["Distance measurements over time", "Telemetry"]] }) }
    ],
    facts: ["ThingsBoard can ingest data over MQTT, HTTP or CoAP — so your existing MQTT sensors fit right in.",
      "A rule chain is a visual flow (a bit like Node-RED) that decides what to do with each incoming message.",
      "Grafana is also widely used beyond IoT — for server and application monitoring — so the skill transfers to DevOps (Cloud lab)."],
    terms: [["Platform", "device + data management", "🗄️"], ["Access token", "device credential", "🔑"], ["Telemetry", "time-series readings", "📈"], ["Attribute", "metadata/setting", "🏷️"],
      ["Rule chain", "data processing flow", "⚙️"], ["Alarm", "condition-based alert", "🚨"], ["Widget", "dashboard element", "🧩"], ["Time-series DB", "stores by timestamp", "🗃️"], ["Retention", "how long history is kept", "📅"]],
    steps: [
      { do: "Run ThingsBoard CE (Docker is easiest; see the Cloud lab) and open its web UI; log in.", see: "The ThingsBoard dashboard." },
      { do: "Create a <b>Device</b> (e.g. 'esp32-room1') and copy its <b>access token</b>.", see: "A device entry + a token string." },
      { do: "Point your ESP32/MQTT at ThingsBoard's MQTT endpoint, using the token as the username, publishing telemetry JSON to <code>v1/devices/me/telemetry</code>.", see: "Readings arrive under the device's 'Latest telemetry'." },
      { do: "Open the device → <b>Telemetry</b> tab to see stored history.", see: "A table of time-stamped values." },
      { do: "Create a <b>Dashboard</b>, add a chart widget bound to the device's temperature.", see: "A chart of your sensor's history." },
      { do: "Add an <b>alarm rule</b>: temperature > 40 raises a Critical alarm.", see: "An alarm appears when the threshold is crossed." }
    ],
    example: { run: false, outputLabel: "Telemetry the device sends", title: "Sending telemetry to ThingsBoard", code: "// ESP32 (PubSubClient) — token is the MQTT username\nclient.setServer(\"<thingsboard-host>\", 1883);\nclient.connect(\"esp32-room1\", \"<ACCESS_TOKEN>\", \"\");  // token as username\n// publish JSON telemetry to the ThingsBoard topic:\nclient.publish(\"v1/devices/me/telemetry\", \"{\\\"temp\\\":30.5,\\\"hum\\\":65}\");",
      output: "ThingsBoard -> device 'esp32-room1' -> Latest telemetry:\n  temp = 30.5   (just now)\n  hum  = 65     (just now)\nTelemetry tab shows the full history, charts plot it, alarms watch it.",
      note: "Same ESP32 + MQTT skills from Unit 6 — only the topic (v1/devices/me/telemetry) and the token-as-username change. The platform does storage, dashboards and alarms for you." },
    mistakes: [["Device shows no data", "Use the access token as the MQTT username and the exact telemetry topic."],
      ["Values not stored as history", "Send them as telemetry (not attributes)."],
      ["Platform feels heavy for 2 devices", "For a tiny setup, Node-RED Dashboard is simpler — match the tool to the scale."],
      ["Mixing up telemetry and attributes", "Readings over time = telemetry; settings = attributes."]],
    practice: "Register two devices in ThingsBoard, send temperature telemetry from both (real or simulated), build a dashboard with a chart per device and a combined table, and add an alarm for temp > 40. Compare the effort with your Node-RED dashboard and note when each is the better choice.",
    quiz: [
      { q: "You move from a simple dashboard to a platform when you need…", o: ["Fewer devices", "Many devices, history, tokens and alarms", "No data", "Only one LED"], a: 1, why: "Scale + management." },
      { q: "Each ThingsBoard device is identified by its…", o: ["Colour", "Access token", "Resistor", "IP only"], a: 1, why: "Token = credential." },
      { q: "Time-stamped readings stored as history are…", o: ["Attributes", "Telemetry", "Tokens", "Alarms"], a: 1, why: "Telemetry." },
      { q: "A popular data+graph alternative stack is…", o: ["Nmap + John", "InfluxDB + Grafana", "DVWA + ZAP", "Word + Excel"], a: 1, why: "Time-series DB + dashboards." },
      { q: "An alarm is raised by a…", o: ["Gauge", "Rule chain condition", "Resistor", "Wire"], a: 1, why: "e.g. temp > 40." }
    ],
    links: [["ThingsBoard — Getting started", "https://thingsboard.io/docs/getting-started-guides/helloworld/"], ["ThingsBoard — MQTT device API", "https://thingsboard.io/docs/reference/mqtt-api/"], ["Grafana — Getting started", "https://grafana.com/docs/grafana/latest/getting-started/"]]
  });
})();
