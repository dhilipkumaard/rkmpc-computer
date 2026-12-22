/* IoT · Unit 8 — Automation & edge. Battery-life example in 8.3 run and output copied. HA/ESPHome YAML shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 8.1 Home Assistant automations
  LK.add("iot", 7, 0, {
    hero: { icon: "🏠", color: C.t, line: "Make the house think: 'when motion is detected after sunset, turn on the light'. Home Assistant links devices and runs rules.",
      learn: ["What Home Assistant is", "Entities & devices", "The automation: trigger → condition → action", "MQTT devices in HA", "A real example", "The dashboard (Lovelace)"] },
    tools: ["Home Assistant", "Mosquitto"],
    explain: [
      "<b>Home Assistant (HA)</b> is free, open-source home-automation software that runs on a Pi or a PC. It connects thousands of device types and lets you write <b>automations</b> — rules that make things happen by themselves.",
      "Everything in HA is an <b>entity</b> (a single thing with a state): <code>sensor.room1_temperature</code>, <code>binary_sensor.motion</code>, <code>light.room1</code>. A <b>device</b> may provide several entities.",
      "An automation has three parts: <b>Trigger</b> (what starts it — motion detected), <b>Condition</b> (an optional check — only after sunset), <b>Action</b> (what to do — turn on the light). Think: <i>when… if… then…</i>.",
      "Your MQTT sensors (Unit 6) appear in HA via the <b>MQTT integration</b> — HA subscribes to your topics and shows them as entities you can use in automations and dashboards.",
      "The HA dashboard is called <b>Lovelace</b>: cards for each room and control. You can build automations with the visual editor or in YAML."
    ],
    concepts: cards([
      ["🏠", "Home Assistant", "Open-source home automation.", "t"],
      ["🔵", "Entity", "One thing with a state.", "b", "light.room1"],
      ["📦", "Device", "Provides one or more entities.", "o"],
      ["⚡", "Trigger", "What starts the automation.", "r"],
      ["✅", "Condition", "An optional check.", "y"],
      ["🎬", "Action", "What it does.", "g"],
      ["📨", "MQTT integration", "Brings your topics in.", "p"],
      ["🖥️", "Lovelace", "The HA dashboard.", "k"]
    ]),
    visuals: [
      { title: "⚡ Trigger → ✅ Condition → 🎬 Action", html: flow([["🚶", "Trigger: motion", "r"], ["🌙", "Condition: after sunset", "y"], ["💡", "Action: light on", "g"], ["⏱️", "(off after 2 min)", "b"]]) },
      { title: "🔵 Entities in a room", html: layers([["sensor.room1_temperature", "a number (°C)", "o"], ["binary_sensor.room1_motion", "on / off (PIR)", "r"], ["light.room1", "controllable light", "g"], ["switch.room1_fan", "controllable fan", "t"]]) },
      { title: "📜 The automation in YAML", html: out("automation", "alias: Light on motion after dark\ntrigger:\n  - platform: state\n    entity_id: binary_sensor.room1_motion\n    to: \"on\"\ncondition:\n  - condition: sun\n    after: sunset\naction:\n  - service: light.turn_on\n    target: { entity_id: light.room1 }") },
      { after: "steps", title: "🎮 Trigger, condition or action?", html: game("classify", { title: "Which part of the automation?", options: ["Trigger", "Condition", "Action"],
        items: [["Motion sensor turns on", "Trigger"], ["Only if it's after sunset", "Condition"], ["Turn the light on", "Action"], ["Temperature rises above 35", "Trigger"], ["Only if nobody is home", "Condition"], ["Send a phone notification", "Action"]] }) }
    ],
    facts: ["Home Assistant has a huge community and over a thousand integrations — from cheap sensors to big brands.",
      "You can run HA entirely locally, so your automations keep working even if the internet is down — good for privacy and reliability.",
      "The 'sun' condition uses your location to know sunrise/sunset times automatically."],
    terms: [["Home Assistant", "automation hub", "🏠"], ["Entity", "a stateful thing", "🔵"], ["Device", "hardware with entities", "📦"], ["Integration", "connects a device type", "🔌"],
      ["Automation", "when/if/then rule", "⚙️"], ["Trigger", "starts it", "⚡"], ["Condition", "optional check", "✅"], ["Action", "what it does", "🎬"], ["Lovelace", "the dashboard", "🖥️"]],
    steps: [
      { do: "Install Home Assistant (Pi image or Docker). Open it and create your account; set your location.", see: "The HA onboarding and overview." },
      { do: "Add the <b>MQTT integration</b> and point it at your broker (Unit 6.3 credentials).", see: "HA connected to the broker." },
      { do: "Expose a sensor and a motion topic as MQTT entities (via config or MQTT discovery).", see: "sensor.* and binary_sensor.* entities appear." },
      { do: "Create an automation: trigger on motion → condition 'after sunset' → action turn on a light.", see: "The automation saved (visual editor or YAML)." },
      { do: "Add an auto-off: a second automation turning the light off 2 minutes after motion stops.", see: "Light turns off by itself." },
      { do: "Build a <b>Lovelace</b> dashboard card for the room (temp, motion, light).", see: "A tidy room panel." }
    ],
    example: { run: false, outputLabel: "What happens in the evening", title: "Light-on-motion automation", code: "trigger:  binary_sensor.room1_motion -> 'on'\ncondition: sun is after sunset\naction:   light.turn_on room1\n\n# second automation\ntrigger:  binary_sensor.room1_motion -> 'off' for 2 minutes\naction:   light.turn_off room1",
      output: "2:00 pm  motion -> (condition fails: daytime) -> nothing\n7:30 pm  motion -> (after sunset) -> light ON\n7:33 pm  no motion for 2 min -> light OFF",
      note: "The same when/if/then pattern covers almost any home rule: fans on when hot, alerts when a door opens, lights off when everyone leaves." },
    mistakes: [["Automation never fires", "Check the trigger entity_id exactly, and that the entity actually changes state."],
      ["Fires in daytime too", "Add the 'after sunset' sun condition (and set your location)."],
      ["MQTT entities missing", "Check the MQTT integration config / discovery and the broker login."],
      ["Light flickers on/off", "Add a 'for: 2 minutes' delay on the off trigger to avoid rapid toggling."]],
    practice: "Create two automations for your lab: (1) turn on a fan (switch) when <code>sensor.room_temperature</code> goes above 32 °C and off below 30 °C, and (2) send a notification when motion is detected while 'away' mode is on. Build a Lovelace card showing all the room's entities.",
    quiz: [
      { q: "An HA automation's three parts are…", o: ["Red, green, blue", "Trigger, condition, action", "Start, stop, pause", "In, out, loop"], a: 1, why: "When / if / then." },
      { q: "A single thing with a state is an…", o: ["Integration", "Entity", "Automation", "Broker"], a: 1, why: "e.g. light.room1." },
      { q: "Your MQTT sensors appear in HA via the…", o: ["ESP integration", "MQTT integration", "Wi-Fi integration", "USB"], a: 1, why: "HA subscribes to topics." },
      { q: "'Only after sunset' is a…", o: ["Trigger", "Condition", "Action", "Device"], a: 1, why: "An optional check." },
      { q: "The HA dashboard is called…", o: ["Grafana", "Lovelace", "Node-RED", "Kibana"], a: 1, why: "Lovelace UI." }
    ],
    links: [["Home Assistant — Getting started", "https://www.home-assistant.io/getting-started/"], ["Home Assistant — Automations", "https://www.home-assistant.io/docs/automation/"], ["Home Assistant — MQTT integration", "https://www.home-assistant.io/integrations/mqtt/"]]
  });

  // 8.2 No-code devices with ESPHome
  LK.add("iot", 7, 1, {
    hero: { icon: "📝", color: C.g, line: "Build ESP32 firmware from a short YAML file — no C++ needed — and have it appear in Home Assistant automatically.",
      learn: ["What ESPHome is", "YAML instead of C++", "Sensors & outputs as config", "Flashing over Wi-Fi (OTA)", "Auto-discovery in HA", "When to use it vs code"] },
    tools: ["ESPHome", "Home Assistant"],
    explain: [
      "<b>ESPHome</b> lets you describe an ESP32/ESP8266 device in a short <b>YAML</b> file instead of writing C++. It then generates, compiles and uploads the firmware for you.",
      "You list the board, Wi-Fi, and the <b>components</b> you want: a DHT22 sensor, a GPIO switch, an output. ESPHome turns that into a working device — far less code to get wrong.",
      "After the first USB flash, you can update <b>over the air (OTA)</b> — just save the YAML and ESPHome reflashes over Wi-Fi. No cable needed again.",
      "Best of all, ESPHome devices <b>auto-discover</b> in Home Assistant: the sensor and switch appear as entities with no extra config, ready for automations and dashboards.",
      "Use ESPHome when you want reliable, standard devices fast (most sensor/switch nodes). Use hand-written code (Units 2–6) when you need custom logic ESPHome doesn't cover — both are valuable skills."
    ],
    concepts: cards([
      ["📝", "ESPHome", "Firmware from YAML config.", "g"],
      ["🧾", "YAML", "Readable config, not C++.", "b"],
      ["🧩", "Component", "A sensor/output you declare.", "o"],
      ["📡", "OTA", "Update over Wi-Fi.", "t"],
      ["🔎", "Auto-discovery", "Appears in HA by itself.", "p"],
      ["🌡️", "sensor:", "Declares a reading source.", "y"],
      ["💡", "switch:", "Declares a controllable output.", "r"],
      ["⚖️", "YAML vs code", "Pick the right approach.", "k"]
    ]),
    visuals: [
      { title: "🛣️ ESPHome workflow", html: flow([["📝", "write YAML", "b"], ["🛠️", "ESPHome compiles", "o"], ["🔌", "flash (USB first)", "y"], ["📡", "later: OTA over Wi-Fi", "t"], ["🏠", "auto-appears in HA", "g"]]) },
      { title: "🧾 A whole device in YAML", html: out("room1.yaml", "esphome:\n  name: room1\nesp32:\n  board: esp32dev\nwifi:\n  ssid: !secret wifi_ssid\n  password: !secret wifi_password\napi:                # connects to Home Assistant\nota:\n\nsensor:\n  - platform: dht\n    pin: GPIO15\n    model: DHT22\n    temperature:\n      name: \"Room1 Temperature\"\n    humidity:\n      name: \"Room1 Humidity\"\n    update_interval: 10s\n\nswitch:\n  - platform: gpio\n    pin: GPIO2\n    name: \"Room1 LED\"") },
      { title: "⚖️ ESPHome vs hand-written code", html: vs(
        { title: "ESPHome (YAML)", icon: "📝", color: C.g, points: ["Fast, few mistakes", "OTA updates built in", "Auto-discovery in HA", "Great for standard nodes"] },
        { title: "Hand-written (C++)", icon: "⌨️", color: C.b, points: ["Full control", "Any custom logic", "What Units 2–6 teach", "More to maintain"] }) },
      { after: "steps", title: "🎮 ESPHome or custom code?", html: game("classify", { title: "Which approach fits?", options: ["ESPHome", "Custom code"],
        items: [["A standard DHT22 + relay node for HA", "ESPHome"], ["A weird custom protocol to a legacy machine", "Custom code"], ["Many identical sensor nodes, updated OTA", "ESPHome"], ["Fine-grained real-time motor control", "Custom code"]] }) }
    ],
    facts: ["ESPHome is now part of the Home Assistant project (both are from the Open Home Foundation / Nabu Casa).",
      "A typical sensor node is ~20 lines of YAML in ESPHome versus 100+ lines of C++ by hand.",
      "OTA updates mean you can improve a device sealed inside a wall without ever touching it again."],
    terms: [["ESPHome", "YAML→firmware tool", "📝"], ["YAML", "indentation-based config", "🧾"], ["Component/platform", "a feature block", "🧩"], ["!secret", "reference to a secrets file", "🙈"],
      ["api:", "link to Home Assistant", "🔗"], ["ota:", "over-the-air updates", "📡"], ["update_interval", "how often to read", "⏱️"], ["dashboard", "ESPHome's web UI", "🖥️"], ["add-on", "HA-installed ESPHome", "➕"]],
    steps: [
      { do: "Install ESPHome (as a Home Assistant add-on, or <code>pip install esphome</code>). Open its dashboard.", see: "The ESPHome device list." },
      { do: "Create a new device; it generates a starter YAML with Wi-Fi and board.", see: "A room1.yaml you can edit." },
      { do: "Add a <b>dht</b> sensor (GPIO15, DHT22) and a <b>gpio switch</b> (GPIO2), as in the example.", see: "The config describes your hardware." },
      { do: "Flash once over USB.", see: "'INFO Successfully uploaded' and the device comes online." },
      { do: "Change the update_interval and reflash <b>over the air</b> (no cable).", see: "OTA upload succeeds over Wi-Fi." },
      { do: "Open Home Assistant: the temperature, humidity and LED appear as entities automatically.", see: "New entities ready for automations/dashboards." }
    ],
    example: { run: false, outputLabel: "ESPHome compile/flash log (trimmed)", title: "Flashing an ESPHome device", code: "# from the ESPHome dashboard or CLI:\nesphome run room1.yaml",
      output: "INFO Compiling app...\nINFO Successfully compiled program.\nINFO Uploading... (OTA over Wi-Fi)\nINFO Successfully uploaded program.\nINFO Starting log output from room1.local\n[sensor] 'Room1 Temperature': 30.4 C\n[sensor] 'Room1 Humidity': 64.8 %",
      note: "The YAML became real firmware, flashed over Wi-Fi, now reporting live — and already visible in Home Assistant. No C++ written." },
    mistakes: [["YAML errors on compile", "Indentation matters in YAML — use spaces, keep it consistent."],
      ["OTA fails", "The device must be on Wi-Fi and reachable; first flash is always over USB."],
      ["Wi-Fi password in the YAML", "Use !secret and a secrets.yaml (keep it private)."],
      ["Entities not in HA", "Add the api: block and the ESPHome integration in HA."]],
    practice: "Recreate your Unit 4 DHT22 + LED node entirely in <b>ESPHome</b> YAML. Flash it (USB then OTA), confirm the entities appear in Home Assistant, and write a short comparison: ESPHome vs the hand-written sketch — which you'd choose for 10 identical nodes and why.",
    quiz: [
      { q: "ESPHome lets you build firmware from…", o: ["C++ only", "A YAML config", "A spreadsheet", "Assembly"], a: 1, why: "Describe, don't code." },
      { q: "OTA means you can update the device…", o: ["Only by USB", "Over Wi-Fi, no cable", "Never", "By email"], a: 1, why: "Over-the-air." },
      { q: "ESPHome devices appear in Home Assistant…", o: ["After lots of config", "Automatically (auto-discovery)", "Never", "Only on a Pi"], a: 1, why: "With the api: block." },
      { q: "Where should the Wi-Fi password go?", o: ["In the YAML directly", "In a secrets file via !secret", "On GitHub", "In the LED"], a: 1, why: "Keep it private." },
      { q: "When would you hand-write code instead?", o: ["Always", "For custom logic ESPHome doesn't cover", "Never", "Only for LEDs"], a: 1, why: "Full control when needed." }
    ],
    links: [["ESPHome — Getting started", "https://esphome.io/guides/getting_started_hassio.html"], ["ESPHome — Components (DHT, GPIO)", "https://esphome.io/index.html#devices"], ["ESPHome — OTA updates", "https://esphome.io/components/ota/"]]
  });

  // 8.3 Edge computing and power
  LK.add("iot", 7, 2, {
    hero: { icon: "🔋", color: C.o, line: "Do more on the device, send less, and sleep between readings — the difference between a 1-day and a 5-month battery.",
      learn: ["What 'edge' computing means", "Why process on the device", "Deep sleep", "Duty cycle & average current", "Estimating battery life", "Edge vs cloud trade-offs"] },
    tools: ["Arduino IDE 2"],
    explain: [
      "<b>Edge computing</b> means doing work <b>on or near the device</b> instead of sending everything to the cloud. The 'edge' is where the sensors are. Processing locally saves bandwidth, works offline, and responds faster.",
      "Example: instead of streaming raw vibration data all day, the device computes 'is the machine OK?' and sends only an alert when it isn't. Less data, less power, faster reaction.",
      "The biggest power saver for battery devices is <b>deep sleep</b>: the ESP32 does its job in a couple of seconds, then sleeps at a few <b>microamps</b> until the next reading. <code>esp_deep_sleep(seconds)</code>.",
      "Battery life depends on the <b>duty cycle</b> — the fraction of time spent awake. <b>Average current = (active mA × active time + sleep mA × sleep time) ÷ period.</b> Then <b>battery life = battery mAh ÷ average mA</b>.",
      "The example below shows the dramatic result: always-on ≈ 1 day, but waking once every 5 minutes ≈ 150 days from the same battery. Edge + sleep is how real sensors last months."
    ],
    concepts: cards([
      ["📍", "Edge", "Processing near the sensors.", "b"],
      ["☁️", "Cloud", "Processing on remote servers.", "t"],
      ["😴", "Deep sleep", "Ultra-low power between reads.", "p"],
      ["🔆", "Active current", "Draw while awake (~80 mA).", "r"],
      ["🌙", "Sleep current", "Draw asleep (~10 µA).", "g"],
      ["📊", "Duty cycle", "Fraction of time awake.", "o"],
      ["🔋", "Battery life", "mAh ÷ average mA.", "y"],
      ["⚖️", "Edge vs cloud", "Trade-offs.", "k"]
    ]),
    visuals: [
      { title: "📍 Edge vs ☁️ cloud", html: vs(
        { title: "Edge (on device)", icon: "📍", color: C.b, points: ["Decide locally, send only results", "Works offline, low latency", "Saves bandwidth & power", "Less raw data stored"] },
        { title: "Cloud", icon: "☁️", color: C.t, points: ["Send everything to servers", "Heavy analysis, big storage", "Needs connectivity", "More data cost & power"] }) },
      { title: "😴 Deep sleep saves the battery", html: stats([["~1 day", "always on (80 mA)", "r"], ["~5 days", "wake every 10 s", "o"], ["~150 days", "wake every 5 min", "g"], ["~4 years", "wake every hour", "b"]]) },
      { title: "🔋 The battery-life formula", html: out("formula", "average_mA = (I_active * t_active + I_sleep * t_sleep) / period\nbattery_life = battery_mAh / average_mA\n\nExample: 2000 mAh battery, 80 mA active for 2 s,\n0.01 mA asleep, waking every 300 s\n-> average 0.543 mA -> about 153 days") },
      { after: "steps", title: "🎮 Edge or cloud?", html: game("classify", { title: "Where should this run?", options: ["Edge", "Cloud"],
        items: [["Beep instantly when a gas leak is sensed", "Edge"], ["Train a big ML model on a year of data", "Cloud"], ["Decide 'door open?' on the device", "Edge"], ["Combine data from 10,000 devices", "Cloud"], ["Keep working when the internet is down", "Edge"]] }) }
    ],
    facts: ["A coin cell or small Li-ion can run a well-designed sleeping sensor for months or years — the secret is almost always being asleep.",
      "Wi-Fi is power-hungry; some battery devices use low-power radios (LoRa, Zigbee, BLE) instead of Wi-Fi to last even longer.",
      "'TinyML' runs small machine-learning models right on the microcontroller — edge intelligence with no cloud at all."],
    terms: [["Edge computing", "process near the data", "📍"], ["Latency", "delay before a response", "⏱️"], ["Deep sleep", "lowest-power mode", "😴"], ["Duty cycle", "% time awake", "📊"],
      ["Average current", "the real battery drain", "🔋"], ["mAh", "battery capacity", "🔋"], ["Wake source", "timer/pin that wakes it", "⏰"], ["LoRa/BLE", "low-power radios", "📻"], ["TinyML", "ML on microcontrollers", "🧠"]],
    steps: [
      { do: "Measure or estimate your device's <b>active</b> current (~80 mA for ESP32 Wi-Fi) and <b>sleep</b> current (~10 µA in deep sleep).", see: "Two numbers for the formula." },
      { do: "Decide how often you really need a reading (every 10 s? 5 min? 1 hour?).", see: "Your wake period." },
      { do: "Run the Python example to estimate battery life for each period.", see: "Days of life per period." },
      { do: "In Arduino, add deep sleep so the ESP32 reads, publishes, then sleeps.", cmd: "esp_sleep_enable_timer_wakeup(300ULL * 1000000); // 300 s\nesp_deep_sleep_start();", see: "The ESP32 wakes, works, sleeps, repeats." },
      { do: "Move one decision to the <b>edge</b>: only publish when the value changes by more than a threshold (don't send every reading).", see: "Far fewer messages sent." },
      { do: "Compare messages/day and estimated battery life before and after.", see: "A clear power and bandwidth saving." }
    ],
    example: { outputLabel: "Output (verified)", title: "How deep sleep changes battery life", code: "battery_mAh = 2000\nI_active_mA, t_active_s = 80.0, 2.0     # ESP32 awake with Wi-Fi\nI_sleep_mA = 0.010                       # 10 uA in deep sleep\n\nfor period_s in (10, 300, 3600):\n    t_sleep = period_s - t_active_s\n    avg_mA = (I_active_mA * t_active_s + I_sleep_mA * t_sleep) / period_s\n    days = battery_mAh / avg_mA / 24\n    print(f'wake every {period_s:4}s: avg {avg_mA:7.3f} mA -> {days:7.1f} days')\n\nprint(f'always on (80 mA): {battery_mAh/80/24:.2f} days')",
      output: "wake every   10s: avg  16.008 mA ->     5.2 days\nwake every  300s: avg   0.543 mA ->   153.4 days\nwake every 3600s: avg   0.054 mA ->  1530.8 days\nalways on (80 mA): 1.04 days",
      note: "Same battery, same sensor: always-on lasts ~1 day; sleeping between 5-minute readings lasts ~5 months. Sleep is the single biggest power win." },
    mistakes: [["Battery dies in a day", "The device never sleeps — add deep sleep between readings."],
      ["Deep sleep but still thirsty", "Wi-Fi reconnect each wake costs energy; keep awake time short, or use a lighter radio."],
      ["Sending every raw reading", "Do edge filtering — send only changes or summaries."],
      ["Forgetting the wake source", "Set a timer (or pin) wake before deep sleep, or it won't wake up."]],
    practice: "For your sensor node, pick a battery (mAh) and realistic currents, and compute battery life for three wake periods with the Python example. Then redesign the node to (a) deep-sleep and (b) only publish on significant change, and estimate the new battery life and messages/day.",
    quiz: [
      { q: "'Edge' computing means processing…", o: ["In the cloud", "On or near the device", "On paper", "Nowhere"], a: 1, why: "At the data source." },
      { q: "The biggest battery saver for a sensor node is…", o: ["A bigger LED", "Deep sleep between readings", "A faster CPU", "More Wi-Fi"], a: 1, why: "Be asleep most of the time." },
      { q: "Average current depends on the…", o: ["LED colour", "Duty cycle (awake vs asleep)", "Wi-Fi name", "Resistor"], a: 1, why: "Weighted by time." },
      { q: "Battery life ≈", o: ["mAh × mA", "mAh ÷ average mA", "mA ÷ mAh", "mAh + mA"], a: 1, why: "Capacity ÷ drain." },
      { q: "An advantage of edge processing is…", o: ["Needs more internet", "Works offline and responds faster", "Uses more power always", "Stores all raw data"], a: 1, why: "Local decisions." }
    ],
    links: [["Espressif — ESP32 deep sleep", "https://docs.espressif.com/projects/arduino-esp32/en/latest/api/deepsleep.html"], ["Random Nerd Tutorials — ESP32 deep sleep", "https://randomnerdtutorials.com/esp32-deep-sleep-arduino-ide-wake-up-sources/"], ["Cloudflare — What is edge computing?", "https://www.cloudflare.com/learning/serverless/glossary/what-is-edge-computing/"]]
  });
})();
