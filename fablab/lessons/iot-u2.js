/* IoT · Unit 2 — Arduino programming. ADC/PWM/map numbers in 2.2 computed and verified. Arduino sketches shown with run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 2.1 setup(), loop() and digital I/O
  LK.add("iot", 1, 0, {
    hero: { icon: "🔁", color: C.g, line: "Two functions run every Arduino program. Learn setup() and loop(), then make an LED blink and a button do something.",
      learn: ["The Arduino sketch structure", "setup() vs loop()", "pinMode, digitalWrite, digitalRead", "Blink without delay later", "Reading a button (with pull-up)", "HIGH and LOW"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "An Arduino program (a <b>sketch</b>) always has two functions. <b>setup()</b> runs <b>once</b> when the board powers on — you set up pins here. <b>loop()</b> runs <b>over and over, forever</b> — your main behaviour goes here.",
      "A digital pin is either <b>OUTPUT</b> (the board drives it) or <b>INPUT</b> (the board reads it). You choose with <code>pinMode(pin, OUTPUT)</code>. Digital values are just two states: <b>HIGH</b> (on, ~5 V or 3.3 V) and <b>LOW</b> (off, 0 V).",
      "To control an LED: <code>digitalWrite(pin, HIGH)</code> turns it on, <code>digitalWrite(pin, LOW)</code> turns it off. <code>delay(1000)</code> waits 1000 ms (1 second). Blink = on, wait, off, wait, repeat.",
      "To read a button: <code>digitalRead(pin)</code> returns HIGH or LOW. Use <b>INPUT_PULLUP</b> so the pin reads HIGH when the button is not pressed and LOW when pressed — no extra resistor needed.",
      "The built-in LED is on pin <b>13</b> (and <code>LED_BUILTIN</code>), so 'Blink' works on a bare board with nothing attached."
    ],
    concepts: cards([
      ["🏁", "setup()", "Runs once at start.", "g"],
      ["🔁", "loop()", "Runs forever, repeatedly.", "b"],
      ["🎛️", "pinMode", "Set a pin as INPUT or OUTPUT.", "o"],
      ["💡", "digitalWrite", "Turn an output pin on/off.", "y"],
      ["👂", "digitalRead", "Read an input pin.", "t"],
      ["🔼", "HIGH / LOW", "On (~5 V) / Off (0 V).", "p"],
      ["🔘", "INPUT_PULLUP", "Button reads HIGH until pressed.", "k"],
      ["⏲️", "delay(ms)", "Pause in milliseconds.", "r"]
    ]),
    visuals: [
      { title: "🔁 How a sketch runs", html: flow([["⚡", "Power on", "n"], ["🏁", "setup()<br>runs ONCE", "g"], ["🔁", "loop()<br>runs again…", "b"], ["🔁", "…and again, forever", "o"]]) },
      { title: "💡 The Blink logic", html: cycle([["🔆", "LED ON", "y"], ["⏲️", "wait 1 s", "n"], ["⚫", "LED OFF", "o"], ["⏲️", "wait 1 s", "n"]]) },
      { title: "🔘 Button with INPUT_PULLUP", html: vs(
        { title: "Not pressed", icon: "⚪", color: C.b, points: ["Pin pulled up internally", "digitalRead = HIGH", "LED stays off (in our code)"] },
        { title: "Pressed", icon: "🔵", color: C.g, points: ["Pin connected to GND", "digitalRead = LOW", "LED turns on"] }) },
      { after: "steps", title: "🎮 setup() or loop()?", html: game("classify", { title: "Where does this line go?", options: ["setup()", "loop()"],
        items: [["pinMode(13, OUTPUT);", "setup()"], ["digitalWrite(13, HIGH);", "loop()"], ["Serial.begin(9600);", "setup()"], ["if (digitalRead(2) == LOW) { ... }", "loop()"], ["pinMode(2, INPUT_PULLUP);", "setup()"]] }) }
    ],
    facts: ["Arduino was created in Italy in 2005 to help design students use electronics easily. The name comes from a bar in the town of Ivrea.",
      "Arduino code is C++ underneath, but the setup()/loop() structure hides the complexity for beginners.",
      "delay() is simple but 'freezes' the board; later you'll use millis() so the board can do several things at once."],
    terms: [["Sketch", "an Arduino program", "📝"], ["setup()", "runs once", "🏁"], ["loop()", "runs forever", "🔁"], ["pinMode", "set pin direction", "🎛️"],
      ["digitalWrite", "set output HIGH/LOW", "💡"], ["digitalRead", "read input", "👂"], ["HIGH/LOW", "on/off states", "🔼"], ["INPUT_PULLUP", "built-in pull-up resistor", "🔘"], ["delay()", "pause in ms", "⏲️"]],
    steps: [
      { do: "In Wokwi (or Arduino IDE with a real Uno), start a new sketch. Type the Blink code from the example below.", see: "The two functions setup() and loop()." },
      { do: "Run it with just the board.", see: "The built-in LED (pin 13) blinks once per second." },
      { do: "Add an external LED + 220 Ω on pin 8. Change the code to use pin 8.", see: "Your external LED blinks." },
      { do: "Add a push button from pin 2 to GND. Set <code>pinMode(2, INPUT_PULLUP)</code>.", see: "Button wired; no extra resistor needed." },
      { do: "Change loop() so the LED is on only while the button is pressed (digitalRead(2) == LOW).", see: "LED follows the button." },
      { do: "Open Serial Monitor and print the button state to watch HIGH/LOW.", see: "A stream of 1s and 0s as you press." }
    ],
    example: { run: false, outputLabel: "Behaviour on the board", title: "Blink, then button-controlled LED", code: "const int LED = 8;      // external LED pin\nconst int BTN = 2;      // push button pin\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BTN, INPUT_PULLUP);   // HIGH when open, LOW when pressed\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  // Button pressed (LOW) -> LED on; else blink\n  if (digitalRead(BTN) == LOW) {\n    digitalWrite(LED, HIGH);\n    Serial.println(\"pressed\");\n  } else {\n    digitalWrite(LED, HIGH); delay(500);\n    digitalWrite(LED, LOW);  delay(500);\n  }\n}",
      output: "LED blinks on/off every 0.5 s.\nHold the button: LED stays ON and Serial Monitor prints \"pressed\".\nRelease: it goes back to blinking.",
      note: "INPUT_PULLUP makes LOW = pressed (the button connects the pin to GND). This is the standard, resistor-free way to read a button." },
    mistakes: [["LED always on or always off", "Check pinMode is OUTPUT and you used the pin number your LED is on."],
      ["Button reads randomly", "Floating input — use INPUT_PULLUP (or an external resistor)."],
      ["Nothing happens", "Did you upload/run? In Wokwi press ▶; on hardware select the right board and port."],
      ["Board 'freezes' during delay", "delay() blocks everything — fine for now, use millis() for multitasking later."]],
    practice: "Make a <b>traffic light</b>: red, yellow and green LEDs on three pins, cycling red → green → yellow → red with sensible delays. Then add a button that, when pressed, jumps straight to red (a pedestrian crossing).",
    quiz: [
      { q: "How often does setup() run?", o: ["Forever", "Once at start", "Every second", "Never"], a: 1, why: "Once on power-up." },
      { q: "Which turns an output pin on?", o: ["digitalRead(pin)", "digitalWrite(pin, HIGH)", "pinMode(pin, INPUT)", "delay(pin)"], a: 1, why: "HIGH = on." },
      { q: "INPUT_PULLUP makes an unpressed button read…", o: ["LOW", "HIGH", "Nothing", "5"], a: 1, why: "Pressed = LOW." },
      { q: "delay(1000) waits…", o: ["1000 seconds", "1 second", "1 minute", "1 ms"], a: 1, why: "1000 ms = 1 s." },
      { q: "The built-in LED is on pin…", o: ["0", "13", "A0", "99"], a: 1, why: "LED_BUILTIN = 13 on the Uno." }
    ],
    links: [["Arduino — Built-in examples (Blink, Button)", "https://docs.arduino.cc/built-in-examples/"], ["Arduino — Language reference", "https://docs.arduino.cc/language-reference/"], ["Arduino — digitalRead / INPUT_PULLUP", "https://docs.arduino.cc/learn/microcontrollers/digital-pins/"]]
  });

  // 2.2 Analog input and PWM
  LK.add("iot", 1, 1, {
    hero: { icon: "🎚️", color: C.o, line: "Not everything is on/off. Read a changing sensor value, and dim an LED smoothly with PWM.",
      learn: ["Analog vs digital", "analogRead (0–1023)", "Converting to volts", "map() to rescale", "PWM & analogWrite (0–255)", "ESP32 differences (12-bit)"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "<b>Digital</b> is two states (on/off). <b>Analog</b> is a smooth range — like a dimmer or a temperature. An <b>ADC</b> (analog-to-digital converter) turns a voltage into a number.",
      "On the Arduino Uno, <code>analogRead(A0)</code> gives <b>0–1023</b> (10-bit) for 0–5 V. So the voltage ≈ reading ÷ 1023 × 5. A reading of 512 ≈ 2.50 V. The <b>ESP32</b> is 12-bit (0–<b>4095</b>) for 0–3.3 V.",
      "<b>map()</b> rescales a number from one range to another: <code>map(value, 0, 1023, 0, 255)</code> turns a sensor reading into a brightness. map(700, 0,1023, 0,255) = 174.",
      "Arduino pins are digital, so they fake analog output using <b>PWM</b> (Pulse-Width Modulation): switching on and off very fast, with a varying <b>duty cycle</b>. <code>analogWrite(pin, 128)</code> ≈ 50% power — an LED at half brightness. 0 = off, 255 = full.",
      "PWM only works on certain pins (marked ~ on the Uno). It's how you dim LEDs, control motor speed and make tones."
    ],
    concepts: cards([
      ["〰️", "Analog", "A smooth range of values.", "o"],
      ["🔢", "ADC", "Turns voltage into a number.", "b"],
      ["📥", "analogRead", "0–1023 (Uno) / 0–4095 (ESP32).", "t"],
      ["🔀", "map()", "Rescale one range to another.", "p"],
      ["📊", "PWM", "Fast on/off to fake analog out.", "y"],
      ["🎚️", "Duty cycle", "% of time the pin is on.", "g"],
      ["📤", "analogWrite", "PWM output 0–255.", "r"],
      ["〜", "PWM pins", "Marked ~ on the Uno.", "k"]
    ]),
    visuals: [
      { title: "📥 analogRead → volts (Uno, 10-bit)", html: stats([["0", "= 0.00 V", "n"], ["512", "≈ 2.50 V", "b"], ["700", "≈ 3.42 V", "o"], ["1023", "= 5.00 V", "g"]]) },
      { title: "📊 PWM duty cycle = brightness/power", html: `<div class="lk-duty">${[["analogWrite(0)", "0%", 0], ["(64)", "25%", 25], ["(128)", "50%", 50], ["(191)", "75%", 75], ["(255)", "100%", 100]].map(([a, p, w], i) => `<div style="--i:${i}"><code>${a}</code><span class="pb"><em style="width:${w}%"></em></span><b>${p}</b></div>`).join("")}</div>`, caption: "A higher duty cycle = on for more of the time = brighter LED / faster motor." },
      { title: "⚖️ Uno vs ESP32 ADC", html: vs(
        { title: "Arduino Uno", icon: "🔵", color: C.b, points: ["10-bit: 0–1023", "Reference 5 V", "analogWrite PWM 0–255"] },
        { title: "ESP32", icon: "🟢", color: C.g, points: ["12-bit: 0–4095", "Reference ~3.3 V", "More ADC pins; LEDC for PWM"] }) },
      { after: "steps", title: "🎮 Analog or digital?", html: game("classify", { title: "Which kind of signal?", options: ["Analog", "Digital"],
        items: [["A potentiometer (dimmer) knob", "Analog"], ["A push button", "Digital"], ["An LDR light sensor", "Analog"], ["A reed switch (open/closed)", "Digital"], ["A temperature sensor's voltage", "Analog"]] }) }
    ],
    facts: ["PWM switches so fast (hundreds of times a second) that your eye sees a steady, dimmed light instead of flashing.",
      "The Uno's analogRead takes about 100 microseconds — fast enough to read sensors many times per second.",
      "The same map() trick is used everywhere: turning a sensor range into a servo angle, a volume level, or a screen position."],
    terms: [["Analog", "continuous value", "〰️"], ["Digital", "two states", "🔲"], ["ADC", "analog→digital", "🔢"], ["Resolution", "bits (10-bit, 12-bit)", "📏"],
      ["map()", "rescale ranges", "🔀"], ["PWM", "pulse-width modulation", "📊"], ["Duty cycle", "% on-time", "🎚️"], ["analogWrite", "PWM output", "📤"], ["constrain()", "clamp to a range", "🗜️"]],
    steps: [
      { do: "In Wokwi add a <b>potentiometer</b> to A0 and an <b>LED</b> (with 220 Ω) to a PWM pin (~9).", see: "Pot and LED wired." },
      { do: "Write code: read A0, print the raw value and the voltage.", cmd: "int v = analogRead(A0);\nSerial.println(v);", see: "Values 0–1023 change as you turn the pot." },
      { do: "Use map() to turn the reading into 0–255 and analogWrite it to the LED.", cmd: "int b = map(v, 0, 1023, 0, 255);\nanalogWrite(9, b);", see: "The LED brightness follows the pot." },
      { do: "Open Serial Plotter to see the value as a graph.", see: "A line that rises and falls with the pot." },
      { do: "Run the Python example below to check the conversions.", see: "Matching numbers for volts and PWM." },
      { do: "(ESP32) Note that analogRead would give 0–4095 — change the map range to match.", see: "Understanding of the difference." }
    ],
    example: { outputLabel: "Output (verified)", title: "ADC readings → volts and PWM", code: "def mapf(x, a, b, c, d):          # Arduino's map(), integer version\n    return (x - a) * (d - c) // (b - a) + c\n\nfor raw in (0, 512, 700, 1023):\n    volts = raw / 1023 * 5\n    pwm = mapf(raw, 0, 1023, 0, 255)\n    print(f'analogRead={raw:4}  ->  {volts:.2f} V   map->PWM {pwm:3}')\n\nfor duty in (0, 64, 128, 191, 255):\n    print(f'analogWrite({duty:3}) = {duty / 255 * 100:.0f}% duty')",
      output: "analogRead=   0  ->  0.00 V   map->PWM   0\nanalogRead= 512  ->  2.50 V   map->PWM 127\nanalogRead= 700  ->  3.42 V   map->PWM 174\nanalogRead=1023  ->  5.00 V   map->PWM 255\nanalogWrite(  0) = 0% duty\nanalogWrite( 64) = 25% duty\nanalogWrite(128) = 50% duty\nanalogWrite(191) = 75% duty\nanalogWrite(255) = 100% duty",
      note: "Integer map() truncates: 512 maps to 127, not 128. That tiny rounding is normal and harmless for brightness." },
    mistakes: [["analogWrite on a non-PWM pin does nothing smooth", "Use a pin marked ~ (3, 5, 6, 9, 10, 11 on the Uno)."],
      ["Reading jumps around", "A floating analog pin — connect it to a real sensor or the pot."],
      ["ESP32 values look wrong", "ESP32 ADC is 0–4095, not 0–1023 — adjust your map()."],
      ["Confusing analogRead and analogWrite", "Read = input (sensor); Write = PWM output."]],
    practice: "Build a <b>night light</b>: read an LDR on A0 and make an LED get brighter as the room gets darker (hint: invert with map(v, 0,1023, 255,0)). Print the light level to the Serial Plotter and note the value where your LED turns fully on.",
    quiz: [
      { q: "analogRead on an Uno returns…", o: ["0 or 1", "0–255", "0–1023", "0–4095"], a: 2, why: "10-bit." },
      { q: "PWM fakes analog output by…", o: ["Changing voltage directly", "Switching on/off fast with a varying duty cycle", "Using more pins", "Adding resistors"], a: 1, why: "Duty cycle = power." },
      { q: "map(700, 0,1023, 0,255) ≈", o: ["70", "174", "255", "512"], a: 1, why: "Rescaled value." },
      { q: "analogWrite(128) is about…", o: ["0%", "25%", "50%", "100%"], a: 2, why: "128/255 ≈ 50%." },
      { q: "The ESP32 ADC resolution is…", o: ["8-bit", "10-bit", "12-bit", "16-bit"], a: 2, why: "0–4095." }
    ],
    links: [["Arduino — analogRead", "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/"], ["Arduino — analogWrite (PWM)", "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/"], ["Arduino — PWM explained", "https://docs.arduino.cc/learn/microcontrollers/analog-output/"]]
  });

  // 2.3 Serial Monitor and debugging
  LK.add("iot", 1, 2, {
    hero: { icon: "🪟", color: C.t, line: "Serial.print is your window into the board. When something won't work, print your way to the bug.",
      learn: ["Serial.begin & baud rate", "print vs println", "Watching values live", "The Serial Plotter", "A debugging method", "Common beginner bugs"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "The board can't easily tell you what it's thinking — unless you print. <b>Serial</b> sends text from the board to your computer over USB. Start it in setup with <code>Serial.begin(9600)</code> and set the Serial Monitor to the same <b>baud rate</b> (9600).",
      "<code>Serial.print(x)</code> prints without a new line; <code>Serial.println(x)</code> adds a new line. Print labels with values so you know what you're looking at: <code>Serial.print(\"temp=\"); Serial.println(t);</code>.",
      "The <b>Serial Monitor</b> shows the text; the <b>Serial Plotter</b> draws numbers as a live graph — perfect for watching a sensor change.",
      "Debugging is a method, not luck: (1) say what you expected, (2) print the real values at each step, (3) find the first place they differ, (4) fix that, (5) test again. Most bugs hide at one specific line.",
      "Classic beginner bugs: wrong baud rate (garbled text), reading a floating pin, forgetting pinMode, using = instead of ==, and blocking everything with long delay()."
    ],
    concepts: cards([
      ["🪟", "Serial", "Text link board ↔ computer.", "t"],
      ["⏩", "Baud rate", "Speed — must match (9600).", "o"],
      ["📝", "print / println", "Without / with a new line.", "b"],
      ["🏷️", "Labelled output", "Print name = value.", "g"],
      ["📈", "Serial Plotter", "Live graph of numbers.", "p"],
      ["🔎", "Debugging", "Find where reality ≠ expectation.", "y"],
      ["🪲", "Bug", "The one line that's wrong.", "r"],
      ["🧪", "Isolate", "Test one part at a time.", "k"]
    ]),
    visuals: [
      { title: "🔎 The debugging loop", html: cycle([["🤔", "Expect", "b"], ["🖨️", "Print real values", "o"], ["🧭", "Find first mismatch", "y"], ["🛠️", "Fix", "g"], ["✅", "Test", "t"]]) },
      { title: "🏷️ Print values you can read", html: out("Serial Monitor (9600 baud)", "light=812  temp=28.4  button=HIGH\nlight=790  temp=28.5  button=HIGH\nlight=120  temp=28.5  button=LOW   <- button pressed\nlight=118  temp=28.6  button=LOW") },
      { title: "🪲 Common bugs & quick fixes", html: cheat([["Garbled text in Monitor", "Baud rate mismatch — set both to 9600", "r"], ["Value never changes", "Floating pin / wrong pin number", "o"], ["LED/sensor does nothing", "Missing pinMode in setup()", "y"], ["if always true", "Used = instead of ==", "p"], ["Board ignores the button during blink", "Long delay() blocks everything", "b"]]) },
      { after: "steps", title: "🎮 Spot the bug type", html: game("classify", { title: "What's the likely cause?", options: ["Baud mismatch", "Missing pinMode", "= vs ==", "Blocking delay"],
        items: [["Serial shows '⸮⸮⸮⸮' nonsense", "Baud mismatch"], ["digitalWrite has no effect", "Missing pinMode"], ["if (x = 5) always runs", "= vs =="], ["Button feels unresponsive while LED blinks", "Blocking delay"]] }) }
    ],
    facts: ["9600 baud means about 960 characters per second — plenty for debugging text. Faster rates (115200) are common on ESP32.",
      "The Serial Plotter can graph several values at once if you separate them with spaces or commas and print a newline.",
      "Adding Serial.print lines is the oldest debugging trick in programming — and still one of the best."],
    terms: [["Serial", "serial communication over USB", "🪟"], ["Baud", "symbols per second", "⏩"], ["println", "print + newline", "↵"], ["Serial Monitor", "text view", "🖥️"],
      ["Serial Plotter", "graph view", "📈"], ["Debugging", "finding and fixing bugs", "🔎"], ["Reproduce", "make the bug happen again", "🔁"], ["Isolate", "test one part", "🧪"], ["Edge case", "unusual input", "🧱"]],
    steps: [
      { do: "Add <code>Serial.begin(9600);</code> to setup(). Set the Serial Monitor to 9600 baud.", see: "No more garbled text." },
      { do: "In loop(), print a sensor value with a label every 500 ms.", cmd: "Serial.print(\"light=\"); Serial.println(analogRead(A0));", see: "A readable stream of labelled values." },
      { do: "Open <b>Serial Plotter</b> and watch the value as a graph while you change the sensor.", see: "A live line graph." },
      { do: "Introduce a bug on purpose (e.g. comment out a pinMode) and use printing to find it.", see: "Printed values reveal where behaviour differs from what you expected." },
      { do: "Print several values on one line (space-separated) and plot them together.", cmd: "Serial.print(light); Serial.print(' '); Serial.println(temp);", see: "Two lines on the plotter." },
      { do: "Write your 5-step debugging note for one real bug you hit this unit.", see: "Expected → printed → mismatch → fix → tested." }
    ],
    example: { run: false, outputLabel: "Serial Monitor at 9600 baud", title: "Printing to find a bug", code: "void setup() {\n  Serial.begin(9600);\n  pinMode(A0, INPUT);\n  pinMode(2, INPUT_PULLUP);\n}\n\nvoid loop() {\n  int light = analogRead(A0);\n  int btn = digitalRead(2);\n  Serial.print(\"light=\"); Serial.print(light);\n  Serial.print(\"  button=\"); Serial.println(btn == LOW ? \"PRESSED\" : \"up\");\n  delay(500);\n}",
      output: "light=812  button=up\nlight=790  button=up\nlight=120  button=PRESSED\nlight=118  button=PRESSED",
      note: "Labelled output makes the data readable at a glance. When 'light' stops changing, you know to check the sensor wiring — not the code." },
    mistakes: [["Garbled characters", "Serial Monitor baud ≠ Serial.begin baud — make both 9600."],
      ["Forgot Serial.begin", "No output at all — add it to setup()."],
      ["Flooding the monitor", "Printing every loop with no delay is too fast to read — add a small delay or print on change."],
      ["Leaving debug prints in final code", "They slow things down; remove or comment them when done."]],
    practice: "Take your night-light from Lesson 2.2 and add labelled Serial output for the LDR value and the chosen brightness. Use the <b>Serial Plotter</b> to graph both. Then deliberately break one wire in the sim and write how your prints helped you find it.",
    quiz: [
      { q: "Serial.begin(9600) must match…", o: ["The LED colour", "The Serial Monitor's baud rate", "The resistor value", "Nothing"], a: 1, why: "Both ends at 9600." },
      { q: "println differs from print by…", o: ["Colour", "Adding a new line", "Speed", "Nothing"], a: 1, why: "Newline at the end." },
      { q: "The Serial Plotter is best for…", o: ["Reading long text", "Graphing numbers live", "Compiling code", "Wiring"], a: 1, why: "Visualises changing values." },
      { q: "if (x = 5) is a bug because…", o: ["5 is too big", "= assigns instead of comparing (==)", "x must be global", "Serial is off"], a: 1, why: "Use == to compare." },
      { q: "First step of good debugging?", o: ["Change random things", "State what you expected", "Reinstall the IDE", "Buy a new board"], a: 1, why: "Compare expected vs real." }
    ],
    links: [["Arduino — Serial reference", "https://docs.arduino.cc/language-reference/en/functions/communication/serial/"], ["Arduino — Serial Monitor & Plotter", "https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-monitor/"], ["Arduino — Debugging tips", "https://docs.arduino.cc/learn/"]]
  });
})();
