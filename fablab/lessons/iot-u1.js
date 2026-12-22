/* IoT · Unit 1 — Electronics & simulation. Ohm's-law example in 1.1 run and output copied. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 1.1 Volts, amps and the breadboard
  LK.add("iot", 0, 0, {
    hero: { icon: "⚡", color: C.y, line: "Electricity needs a complete loop. Learn volts, amps and resistance — and why an LED always needs a resistor.",
      learn: ["Voltage, current, resistance", "Ohm's law V = I × R", "A closed circuit", "Why LEDs need a resistor", "Reading a breadboard", "Staying safe with low voltage"] },
    tools: ["Wokwi", "Tinkercad Circuits"],
    explain: [
      "Three words run all of electronics. <b>Voltage (V, volts)</b> is the push. <b>Current (I, amps)</b> is how much charge flows. <b>Resistance (R, ohms Ω)</b> is how much the path fights the flow. They are tied together by <b>Ohm's law: V = I × R</b>.",
      "Current only flows in a <b>closed loop</b> — out of the + side of the supply, through the components, back to the − side. Break the loop anywhere and everything stops. A switch is just a controlled break.",
      "An <b>LED</b> (light-emitting diode) drops a fixed voltage (about 2 V for red) and will burn out if too much current flows. So we add a <b>series resistor</b> to limit the current. Rearranging Ohm's law: R = (supply − LED) ÷ current. For 5 V, a 2 V LED and 20 mA: R = 3 ÷ 0.02 = 150 Ω. A 220 Ω resistor (13.6 mA) is a common safe choice.",
      "A <b>breadboard</b> lets you build without soldering. The outer <b>rails</b> run the full length (red = +, blue = −). The inner rows are connected in groups of five across the centre gap — you place components across that gap.",
      "Everything in this course uses <b>3.3 V or 5 V</b> — safe to touch. Never connect project parts to mains electricity."
    ],
    concepts: cards([
      ["🔋", "Voltage (V)", "The electrical 'push', in volts.", "r", "5 V"],
      ["🌊", "Current (I)", "Flow of charge, in amps/mA.", "b", "20 mA"],
      ["🧱", "Resistance (R)", "Opposition to flow, in ohms.", "o", "220 Ω"],
      ["🔗", "Closed loop", "Current flows only in a full circle.", "g"],
      ["💡", "LED", "Lights up; needs a resistor.", "y"],
      ["🪜", "Breadboard", "Solderless building board.", "p"],
      ["➕", "Polarity", "+ and − matter for many parts.", "t"],
      ["🛡️", "Low voltage", "3.3–5 V is safe to handle.", "k"]
    ]),
    visuals: [
      { title: "🔗 The simplest circuit", html: `
        <svg class="lk-circuit" viewBox="0 0 320 150" role="img" aria-label="A 5V supply, a 220 ohm resistor and an LED in a loop">
          <rect x="10" y="40" width="40" height="70" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2"/><text x="30" y="80" text-anchor="middle" font-size="11" font-weight="700">5V</text>
          <line x1="50" y1="50" x2="140" y2="50" stroke="#334155" stroke-width="3"/>
          <rect x="140" y="40" width="60" height="20" rx="3" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/><text x="170" y="34" text-anchor="middle" font-size="10">220 Ω</text>
          <line x1="200" y1="50" x2="270" y2="50" stroke="#334155" stroke-width="3"/>
          <circle cx="285" cy="75" r="16" fill="#86efac" stroke="#15803d" stroke-width="2"/><text x="285" y="79" text-anchor="middle" font-size="11">LED</text>
          <line x1="285" y1="59" x2="285" y2="50" stroke="#334155" stroke-width="3"/><line x1="270" y1="50" x2="285" y2="50" stroke="#334155" stroke-width="3"/>
          <line x1="285" y1="91" x2="285" y2="120" stroke="#334155" stroke-width="3"/><line x1="285" y1="120" x2="30" y2="120" stroke="#334155" stroke-width="3"/><line x1="30" y1="120" x2="30" y2="110" stroke="#334155" stroke-width="3"/>
          <text x="160" y="140" text-anchor="middle" font-size="10" fill="#64748b">Current flows + → resistor → LED → −, one loop</text>
        </svg>`, caption: "Break the loop anywhere and the LED goes dark." },
      { title: "🧮 Ohm's law triangle", html: `<div class="lk-ohm"><div class="tri">V<hr><span>I</span><b>×</b><span>R</span></div><ul><li><b>V = I × R</b> — find voltage</li><li><b>I = V ÷ R</b> — find current</li><li><b>R = V ÷ I</b> — find the resistor</li></ul></div>`, caption: "Cover the one you want; the triangle shows the formula." },
      { title: "📏 Pick the LED resistor", html: stats([["150 Ω", "20.0 mA (brightest safe)", "o"], ["220 Ω", "13.6 mA (common choice)", "g"], ["330 Ω", "9.1 mA (dimmer, very safe)", "b"]]) },
      { after: "steps", title: "🎮 Which Ohm's-law formula?", html: game("classify", { title: "What are you solving for?", options: ["V = I × R", "I = V ÷ R", "R = V ÷ I"],
        items: [["Known current and resistor, find the voltage", "V = I × R"], ["Known 5 V and 220 Ω, find the current", "I = V ÷ R"], ["Known 3 V across the resistor and want 20 mA", "R = V ÷ I"], ["Battery voltage from current × resistance", "V = I × R"]] }) }
    ],
    facts: ["Ohm's law is named after Georg Ohm, who published it in 1827. The unit of resistance, the ohm (Ω), is named after him.",
      "Resistor colour bands encode the value: e.g. red-red-brown = 220 Ω. There are free apps and the simulators do the maths for you.",
      "An LED connected the wrong way round simply won't light — the long leg is + (anode)."],
    terms: [["Voltage", "electrical push (volts)", "🔋"], ["Current", "charge flow (amps)", "🌊"], ["Resistance", "opposition (ohms)", "🧱"], ["Ohm's law", "V = I × R", "🔺"],
      ["LED", "light-emitting diode", "💡"], ["Anode/Cathode", "+ leg / − leg", "➕"], ["Series", "parts one after another", "➿"], ["Breadboard", "solderless board", "🪜"], ["Short circuit", "a loop with almost no resistance", "⚠️"]],
    steps: [
      { do: "Open a simulator (Wokwi or Tinkercad Circuits) — no hardware needed yet.", see: "A blank workspace with a parts list." },
      { do: "Add a 5 V supply (or Arduino 5V pin), a 220 Ω resistor and an LED. Wire them in one loop.", see: "The three parts connected + → resistor → LED → −." },
      { do: "Run the simulation.", see: "The LED lights up." },
      { do: "Change the resistor to 1 kΩ, then to 100 Ω. Watch the brightness.", see: "1 kΩ = dim; 100 Ω = bright (and a warning if current is too high)." },
      { do: "Reverse the LED. Run again.", see: "The LED stays off — polarity matters." },
      { do: "Run the Python example below to calculate the current for a few resistors.", see: "The same numbers as the simulator." }
    ],
    example: { outputLabel: "Output (verified)", title: "Choosing an LED resistor with Ohm's law", code: "Vs, Vled, I = 5.0, 2.0, 0.020   # supply, red LED drop, target 20 mA\nprint('Ideal R for 20 mA:', (Vs - Vled) / I, 'ohm')\n\nfor R in (150, 220, 330):\n    I_mA = (Vs - Vled) / R * 1000\n    P_mW = (Vs - Vled) ** 2 / R * 1000\n    print(f'R={R:4} ohm -> I = {I_mA:4.1f} mA, resistor power = {P_mW:3.0f} mW')",
      output: "Ideal R for 20 mA: 150.0 ohm\nR= 150 ohm -> I = 20.0 mA, resistor power =  60 mW\nR= 220 ohm -> I = 13.6 mA, resistor power =  41 mW\nR= 330 ohm -> I =  9.1 mA, resistor power =  27 mW",
      note: "A standard 1/4 W (250 mW) resistor easily handles these. 220 Ω is the usual classroom choice — safe and bright." },
    mistakes: [["LED burns out or is super bright", "Resistor too small or missing — never connect an LED straight across the supply."],
      ["LED won't light", "Check polarity (long leg to +), and that the loop is complete."],
      ["Breadboard rows confusion", "Inner rows connect in fives across the gap; the long rails are for power."],
      ["Mixing up mA and A", "20 mA = 0.020 A — keep units consistent in Ohm's law."]],
    practice: "In the simulator, build a circuit with <b>two</b> LEDs, each with its own 220 Ω resistor, both lit from 5 V. Then calculate (by hand and check in Python) the resistor needed for a <b>blue</b> LED (drop ≈ 3.2 V) at 15 mA from 5 V.",
    quiz: [
      { q: "Ohm's law is…", o: ["V = I + R", "V = I × R", "V = I ÷ R", "V = R ÷ I"], a: 1, why: "Voltage = current × resistance." },
      { q: "Why does an LED need a series resistor?", o: ["To make it dimmer only", "To limit the current so it doesn't burn out", "For colour", "For polarity"], a: 1, why: "Current limiting." },
      { q: "Current flows only when…", o: ["The loop is broken", "The loop is complete (closed)", "Voltage is zero", "The LED is reversed"], a: 1, why: "A closed circuit." },
      { q: "On a breadboard, the long side rails are for…", o: ["Signals", "Power (+ and −)", "Nothing", "The CPU"], a: 1, why: "Red + / blue −." },
      { q: "R for 5 V supply, 2 V LED, 20 mA?", o: ["50 Ω", "100 Ω", "150 Ω", "500 Ω"], a: 2, why: "(5−2)/0.02 = 150 Ω." }
    ],
    links: [["Wokwi — online simulator", "https://wokwi.com/"], ["Tinkercad Circuits", "https://www.tinkercad.com/circuits"], ["SparkFun — What is a circuit?", "https://learn.sparkfun.com/tutorials/what-is-a-circuit"]]
  });

  // 1.2 Simulate before you build
  LK.add("iot", 0, 1, {
    hero: { icon: "🧪", color: C.b, line: "Build and test circuits in the browser first — no parts to burn out, no wires to get wrong.",
      learn: ["Why simulate first", "Wokwi vs Tinkercad", "Placing parts & wiring", "Running Arduino code in sim", "Reading the virtual Serial Monitor", "Limits of simulation"] },
    tools: ["Wokwi", "Tinkercad Circuits"],
    explain: [
      "A <b>simulator</b> is a virtual electronics lab. You drag in an Arduino or ESP32, add components, wire them, write code and press play — all in a web browser. Mistakes cost nothing, so you can experiment freely before touching real parts.",
      "<b>Wokwi</b> is excellent for Arduino, ESP32 and Raspberry Pi Pico. It's fast, supports many sensors, Wi-Fi simulation and even lets you share a link. <b>Tinkercad Circuits</b> (by Autodesk) is friendlier for absolute beginners and great for basic Arduino and analog circuits.",
      "The workflow is the same as real hardware: place parts → wire them → write code → upload (simulated) → watch it run and read the <b>Serial Monitor</b>.",
      "Simulators are perfect for learning logic, pin wiring and code. But they can't show every real-world issue: loose wires, electrical noise, exact timing, or a sensor that behaves slightly differently. So we simulate first, then build for real.",
      "For this course: prototype each lesson in Wokwi, then (if you have the kit) build it on a breadboard."
    ],
    concepts: cards([
      ["🧪", "Simulator", "Virtual electronics in the browser.", "b"],
      ["🟢", "Wokwi", "Great for Arduino/ESP32/Pico.", "g"],
      ["🔵", "Tinkercad", "Friendly for beginners.", "t"],
      ["🧩", "Component", "A part you drag in.", "o"],
      ["🔌", "Wiring", "Connecting pins correctly.", "p"],
      ["▶️", "Run", "Simulate the code live.", "y"],
      ["🖥️", "Serial Monitor", "See printed values.", "k"],
      ["⚠️", "Sim limits", "Can't show every real issue.", "r"]
    ]),
    visuals: [
      { title: "🛣️ Simulate-first workflow", html: flow([["🧩", "Place parts", "o"], ["🔌", "Wire pins", "p"], ["⌨️", "Write code", "b"], ["▶️", "Run in sim", "g"], ["🔨", "Build for real", "y"]]) },
      { title: "⚖️ Wokwi vs Tinkercad", html: vs(
        { title: "Wokwi", icon: "🟢", color: C.g, points: ["Arduino, ESP32, Pico", "Wi-Fi & many sensors", "Fast; shareable links", "Closer to real projects"] },
        { title: "Tinkercad", icon: "🔵", color: C.t, points: ["Very beginner-friendly", "Good for analog + Arduino", "Block or text code", "Great first steps"] }) },
      { title: "✅ What simulation does and doesn't show", html: `<div class="lk-2col"><div style="--nc:${C.g}"><b>✓ Shows</b><ul><li>Pin wiring & logic</li><li>Code behaviour</li><li>Serial output</li><li>LED/sensor response</li></ul></div><div style="--nc:${C.r}"><b>✗ Misses</b><ul><li>Loose wires</li><li>Electrical noise</li><li>Exact timing</li><li>Power supply quirks</li></ul></div></div>` },
      { after: "steps", title: "🎮 Simulator or real bench?", html: game("classify", { title: "Where would you do this?", options: ["Simulator first", "Must be real"],
        items: [["Trying a new wiring idea quickly", "Simulator first"], ["Checking if your blink code works", "Simulator first"], ["Feeling how hot a motor gets", "Must be real"], ["Measuring real sensor noise", "Must be real"], ["Learning pin connections safely", "Simulator first"]] }) }
    ],
    facts: ["Wokwi can simulate an ESP32 connecting to Wi-Fi and even talking to a real MQTT broker on the internet — great for IoT practice without hardware.",
      "Tinkercad Circuits started as '123D Circuits' and is used in schools worldwide to teach basic electronics.",
      "Professional engineers also simulate (with tools like SPICE) before building expensive boards."],
    terms: [["Simulator", "virtual lab", "🧪"], ["Component library", "parts you can add", "📚"], ["Netlist", "list of connections", "🔗"], ["Upload (sim)", "load code into the virtual board", "⬆️"],
      ["Serial Monitor", "text output window", "🖥️"], ["diagram.json", "Wokwi's wiring file", "📄"], ["Share link", "send your sim to others", "🔗"], ["Breakpoint", "pause to inspect", "⏸️"], ["Prototype", "first working version", "🔨"]],
    steps: [
      { do: "Go to wokwi.com and start a new <b>Arduino Uno</b> project.", see: "An Uno board and a code editor with an empty sketch." },
      { do: "Click + and add an <b>LED</b> and a <b>resistor</b>. Wire: pin 13 → resistor → LED + ; LED − → GND.", see: "The parts wired to the board." },
      { do: "Paste the blink code (from Lesson 2.1) and press ▶.", see: "The LED blinks once per second." },
      { do: "Open the <b>Serial Monitor</b> (if your code prints) at 9600 baud.", see: "Any Serial.print output appears." },
      { do: "Try the same in Tinkercad Circuits for comparison.", see: "The same circuit, a slightly different interface." },
      { do: "Save/share your Wokwi project link in your log book.", see: "A link you (and staff) can reopen." }
    ],
    example: { run: false, outputLabel: "Wokwi diagram.json (wiring, excerpt)", title: "How a simulator stores your wiring", code: "// Wokwi describes the circuit as JSON\n{\n  \"parts\": [\n    { \"type\": \"wokwi-arduino-uno\", \"id\": \"uno\" },\n    { \"type\": \"wokwi-led\", \"id\": \"led1\", \"attrs\": { \"color\": \"red\" } },\n    { \"type\": \"wokwi-resistor\", \"id\": \"r1\", \"attrs\": { \"value\": \"220\" } }\n  ],\n  \"connections\": [\n    [ \"uno:13\", \"r1:1\", \"green\" ],\n    [ \"r1:2\", \"led1:A\", \"green\" ],\n    [ \"led1:C\", \"uno:GND.1\", \"black\" ]\n  ]\n}",
      output: "Pin 13 → 220 Ω resistor → LED anode (A)\nLED cathode (C) → GND\n= the blink circuit, described in text",
      note: "You don't write this by hand — the simulator makes it as you drag wires. Seeing it helps you understand that a circuit is just a list of connections." },
    mistakes: [["LED in the sim doesn't light", "Check the wire goes to the right pin and the LED polarity (A = +, C = −)."],
      ["Code won't compile", "Read the error line; a missing semicolon is the usual cause."],
      ["Expecting the sim to match reality exactly", "Use it to get logic and wiring right, then test on hardware."],
      ["Not saving your work", "Save/share the link — browser sessions can be lost."]],
    practice: "Recreate the Unit 1.1 LED circuit in <b>both</b> Wokwi and Tinkercad. Add a push button so the LED only lights when pressed. Share both links and note one difference you found between the two simulators.",
    quiz: [
      { q: "Why simulate before building?", o: ["It's slower", "Mistakes cost nothing and you learn safely", "It needs more parts", "It's required by law"], a: 1, why: "Free experimentation." },
      { q: "Which simulator is best for ESP32 + Wi-Fi?", o: ["Tinkercad", "Wokwi", "Neither", "Excel"], a: 1, why: "Wokwi simulates ESP32 Wi-Fi." },
      { q: "A simulator cannot fully show…", o: ["Pin wiring", "Code logic", "Loose wires and real noise", "Serial output"], a: 2, why: "Real-world physical issues." },
      { q: "The Serial Monitor shows…", o: ["The circuit diagram", "Text your code prints", "The Wi-Fi password", "The resistor value"], a: 1, why: "Serial.print output." },
      { q: "Best overall approach in this course?", o: ["Only simulate", "Only build real", "Simulate first, then build", "Neither"], a: 2, why: "Best of both." }
    ],
    links: [["Wokwi — Docs", "https://docs.wokwi.com/"], ["Tinkercad Circuits — Learn", "https://www.tinkercad.com/learn/circuits"], ["Wokwi — ESP32 Wi-Fi guide", "https://docs.wokwi.com/guides/esp32-wifi"]]
  });

  // 1.3 Reading datasheets
  LK.add("iot", 0, 2, {
    hero: { icon: "📄", color: C.p, line: "The datasheet is a part's instruction manual. Learn to find voltage, pins and limits before you wire anything.",
      learn: ["What a datasheet is", "Operating voltage", "Pinout diagrams", "Absolute maximum ratings", "Typical application circuit", "Finding the right section fast"] },
    tools: ["Wokwi"],
    explain: [
      "Every component has a <b>datasheet</b> — a PDF from the manufacturer that tells you exactly how to use it. Reading the key parts prevents burnt parts and hours of confusion.",
      "First check the <b>operating voltage</b>. Many modern sensors run at <b>3.3 V</b>, and connecting them to 5 V can destroy them. The ESP32 is a 3.3 V board; the Arduino Uno is 5 V. Mixing them needs care (a level shifter).",
      "The <b>pinout</b> diagram shows every pin and its job (VCC, GND, data, etc.). Wire by the pinout, not by guessing from the pin position.",
      "<b>Absolute maximum ratings</b> are the 'never exceed' limits — maximum voltage, maximum current per pin. For example, an Arduino pin can safely supply about 20 mA; an ESP32 GPIO about 12 mA. Go over and you damage the chip.",
      "Most datasheets also include a <b>typical application circuit</b> — a ready-made wiring example you can copy. Start there, then adapt."
    ],
    concepts: cards([
      ["📄", "Datasheet", "The part's official manual.", "p"],
      ["🔋", "Operating voltage", "3.3 V or 5 V — check first!", "r", "3.3 V"],
      ["🗺️", "Pinout", "What each pin does.", "b"],
      ["🚫", "Abs. max ratings", "Never-exceed limits.", "o"],
      ["⚡", "Max pin current", "~20 mA Uno, ~12 mA ESP32.", "y"],
      ["🧩", "Application circuit", "Ready-made wiring example.", "g"],
      ["🔁", "Level shifter", "Safely joins 3.3 V and 5 V.", "t"],
      ["🔎", "Search the PDF", "Ctrl+F to jump to a section.", "k"]
    ]),
    visuals: [
      { title: "🗺️ A typical sensor pinout", html: layers([["VCC", "power in — check 3.3 V or 5 V!", "r"], ["GND", "ground (0 V), common with the board", "n"], ["DATA / SDA / SCL", "the signal pin(s)", "b"], ["NC", "not connected — leave it", "o"]]) },
      { title: "🚫 Know the limits before wiring", html: cheat([["Operating voltage", "3.3 V vs 5 V — wrong one can kill the part", "r"], ["Max current per pin", "~20 mA (Uno), ~12 mA (ESP32)", "o"], ["Logic level", "what counts as HIGH/LOW", "b"], ["Temperature range", "where it works correctly", "t"], ["Typical circuit", "copy this wiring to start", "g"]]) },
      { title: "🛣️ How to read a datasheet fast", html: flow([["1️⃣", "Operating voltage", "r"], ["2️⃣", "Pinout", "b"], ["3️⃣", "Abs. max ratings", "o"], ["4️⃣", "Application circuit", "g"], ["5️⃣", "Wire it", "y"]]) },
      { after: "steps", title: "🎮 3.3 V or 5 V part?", html: game("classify", { title: "What voltage does it want?", options: ["3.3 V", "5 V", "Check the datasheet"],
        items: [["ESP32 board", "3.3 V"], ["Arduino Uno logic", "5 V"], ["A brand-new sensor you've never used", "Check the datasheet"], ["DHT22 (works 3.3–6 V)", "Check the datasheet"]] }) }
    ],
    facts: ["Many beginners destroy a 3.3 V sensor by connecting it to the Arduino 5V pin — the datasheet's first page would have warned them.",
      "The ESP32's GPIO pins are not 5 V tolerant: feeding 5 V into an input can damage the pin.",
      "Datasheets often list a part number suffix for the package (e.g. -DIP, -SMD). Make sure it matches what you have."],
    terms: [["Datasheet", "manufacturer's manual", "📄"], ["VCC/VDD", "positive power pin", "🔋"], ["GND/VSS", "ground pin", "⬇️"], ["Pinout", "pin map", "🗺️"],
      ["Abs. max", "never-exceed limits", "🚫"], ["Logic level", "voltage for HIGH/LOW", "📶"], ["Sink/Source", "current into/out of a pin", "🔀"], ["Level shifter", "bridges 3.3 V/5 V", "🔁"], ["Package", "physical shape (DIP/SMD)", "📦"]],
    steps: [
      { do: "Pick a part you'll use (e.g. the <b>DHT22</b> or <b>SSD1306 OLED</b>). Find its official datasheet (manufacturer site).", see: "A PDF — often several pages." },
      { do: "Find the <b>operating voltage</b>. Note whether it's 3.3 V, 5 V, or a range.", see: "e.g. DHT22: 3.3–6 V; SSD1306: typically 3.3 V." },
      { do: "Find the <b>pinout</b>. Write down each pin and its purpose.", see: "VCC, GND, DATA (or SDA/SCL)." },
      { do: "Find the <b>absolute maximum ratings</b>. Note the max voltage and any max current.", see: "Numbers you must stay under." },
      { do: "Find the <b>typical application circuit</b> and sketch it.", see: "A wiring example (e.g. DHT22 needs a 10 kΩ pull-up on DATA)." },
      { do: "In Wokwi, wire the part by the pinout and confirm it reads correctly.", see: "Sensible values — your wiring matches the datasheet." }
    ],
    example: { run: false, outputLabel: "Key facts pulled from a DHT22 datasheet", title: "What to extract before wiring a DHT22", code: "DHT22 / AM2302 — temperature & humidity sensor",
      output: "Operating voltage : 3.3 - 6 V       (works on 3.3 V ESP32 and 5 V Uno)\nPins              : 1=VCC  2=DATA  3=NC  4=GND\nData line         : needs a 10 kohm pull-up resistor to VCC\nRead interval     : no faster than once every 2 seconds\nRange             : -40 to +80 C, 0-100 % RH\nAbs. max voltage  : 6 V  (never exceed)",
      note: "Six lines from the datasheet tell you how to wire and code the sensor correctly. The '2 seconds' and '10 kΩ pull-up' details save hours of debugging." },
    mistakes: [["Guessing the voltage", "Always check — 5 V on a 3.3 V part can destroy it instantly."],
      ["Wiring by pin position, not pinout", "Pin order differs between parts; follow the labelled pinout."],
      ["Ignoring max current", "Driving a motor straight from a pin exceeds the limit — use a transistor/driver."],
      ["Skipping the application circuit", "Missing pull-up/decoupling parts cause flaky behaviour."]],
    practice: "Make a one-page <b>'cheat card'</b> for three parts you'll use (e.g. DHT22, HC-SR04, SSD1306): operating voltage, pinout, max ratings, and any special part (pull-up resistor, etc.). Keep it in your kit box.",
    quiz: [
      { q: "What should you check FIRST in a datasheet?", o: ["The price", "The operating voltage", "The colour", "The weight"], a: 1, why: "Wrong voltage can destroy the part." },
      { q: "An Arduino Uno pin can safely supply about…", o: ["2 A", "20 mA", "5 V only", "0 mA"], a: 1, why: "~20 mA per pin." },
      { q: "The ESP32 runs its logic at…", o: ["12 V", "5 V", "3.3 V", "230 V"], a: 2, why: "3.3 V board; not 5 V tolerant." },
      { q: "'Absolute maximum ratings' are…", o: ["Recommended settings", "Never-exceed limits", "Typical values", "Optional"], a: 1, why: "Exceed them and you damage the part." },
      { q: "A DHT22 data line needs…", o: ["Nothing", "A 10 kΩ pull-up resistor", "5 resistors", "A motor"], a: 1, why: "From the datasheet's application circuit." }
    ],
    links: [["Adafruit — DHT22 datasheet & guide", "https://learn.adafruit.com/dht"], ["SparkFun — How to read a datasheet", "https://www.sparkfun.com/news/2305"], ["ESP32 datasheet (Espressif)", "https://www.espressif.com/en/support/documents/technical-documents"]]
  });
})();
