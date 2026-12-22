/* IoT · Unit 4 — Sensors & displays. HC-SR04 distance formula in 4.2 computed and verified. Arduino/ESP32 sketches run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 4.1 Temperature and humidity (DHT22)
  LK.add("iot", 3, 0, {
    hero: { icon: "🌡️", color: C.r, line: "Read the real world: measure temperature and humidity with a DHT22 — the classic first IoT sensor.",
      learn: ["What the DHT22 measures", "Wiring with a pull-up", "Using a library", "Reading every 2 seconds", "Checking for NaN", "Heat index"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "The <b>DHT22</b> (also called AM2302) measures <b>temperature</b> (−40 to +80 °C) and <b>relative humidity</b> (0–100 %). It's cheap, digital and perfect for weather, greenhouse and comfort projects.",
      "Wiring: VCC to 3.3 V or 5 V, GND to GND, and the DATA pin to a GPIO — with a <b>10 kΩ pull-up resistor</b> from DATA to VCC (some breakout modules include it). Always check the datasheet, as in Lesson 1.3.",
      "You read it with a <b>library</b> (e.g. Adafruit's DHT library): <code>dht.readTemperature()</code> and <code>dht.readHumidity()</code>. Install it from the Library Manager.",
      "Two rules: read <b>no faster than once every 2 seconds</b> (the sensor is slow), and <b>check for NaN</b> (not-a-number) in case a read fails — don't trust a bad value.",
      "From temperature and humidity you can compute the <b>heat index</b> ('feels like' temperature) with <code>dht.computeHeatIndex()</code> — useful in a hot, humid place."
    ],
    concepts: cards([
      ["🌡️", "Temperature", "In °C (or °F).", "r"],
      ["💧", "Humidity", "Relative humidity, 0–100 %.", "b"],
      ["🔌", "Pull-up", "10 kΩ on the DATA line.", "o"],
      ["📚", "Library", "DHT library does the hard part.", "p"],
      ["⏱️", "2-second rule", "Don't read too often.", "y"],
      ["❓", "NaN check", "Reject failed reads.", "t"],
      ["🥵", "Heat index", "'Feels like' temperature.", "k"],
      ["📈", "Logging", "Save readings over time.", "g"]
    ]),
    visuals: [
      { title: "🗺️ DHT22 wiring", html: layers([["Pin 1 — VCC", "3.3 V or 5 V", "r"], ["Pin 2 — DATA", "to a GPIO + 10 kΩ pull-up to VCC", "b"], ["Pin 3 — NC", "not connected", "n"], ["Pin 4 — GND", "ground", "o"]]) },
      { title: "🛣️ Reading loop", html: flow([["📚", "dht.begin()", "p"], ["⏱️", "wait ≥ 2 s", "y"], ["📥", "read T &amp; H", "b"], ["❓", "isnan()? retry", "r"], ["🖨️", "print / send", "g"]]) },
      { title: "🌡️ DHT22 at a glance", html: stats([["−40…80 °C", "temperature range", "r"], ["0–100 %", "humidity range", "b"], ["±0.5 °C", "typical accuracy", "g"], ["≥ 2 s", "between reads", "y"]]) },
      { after: "steps", title: "🎮 Good DHT22 habit?", html: game("classify", { title: "Correct practice?", options: ["Correct", "Mistake"],
        items: [["Reading once every 2 seconds", "Correct"], ["Reading 100 times a second", "Mistake"], ["Checking isnan() before using a value", "Correct"], ["Ignoring a NaN and printing it anyway", "Mistake"], ["Adding a 10 kΩ pull-up on DATA", "Correct"]] }) }
    ],
    facts: ["The cheaper DHT11 is less accurate and has a smaller range than the DHT22 — for most projects the DHT22 is worth it.",
      "Relative humidity depends on temperature: the same air feels more humid when it cools.",
      "In Chennai's climate, the heat index ('feels like') is often several degrees above the air temperature because of high humidity."],
    terms: [["DHT22/AM2302", "temp + humidity sensor", "🌡️"], ["Relative humidity", "% of max moisture", "💧"], ["Pull-up resistor", "keeps a line HIGH", "🔼"], ["Library", "ready-made code", "📚"],
      ["readTemperature", "get °C", "🌡️"], ["readHumidity", "get %", "💧"], ["NaN", "failed reading", "❓"], ["Heat index", "'feels like' temp", "🥵"], ["Sampling rate", "how often you read", "⏱️"]],
    steps: [
      { do: "In Wokwi add a <b>DHT22</b>; wire VCC, GND and DATA (Wokwi adds the pull-up). Install the <b>DHT sensor library</b>.", see: "Sensor wired; library available." },
      { do: "Write the sketch (see example): begin the sensor, read every 2 s, check isnan.", see: "Temperature and humidity in the Serial Monitor." },
      { do: "In Wokwi, click the DHT22 and drag its temperature/humidity sliders.", see: "The printed values change to match." },
      { do: "Add the heat index line and print it too.", see: "A 'feels like' value, higher when humidity is high." },
      { do: "Show the readings on the Serial Plotter.", see: "Two lines: temperature and humidity over time." },
      { do: "(Real board) Build it and compare with a room thermometer.", see: "Readings close to the real room values." }
    ],
    example: { run: false, outputLabel: "Serial Monitor", title: "Reading the DHT22", code: "#include \"DHT.h\"\n#define DHTPIN 15\n#define DHTTYPE DHT22\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\n\nvoid loop() {\n  delay(2000);                     // DHT22: at most once per 2 s\n  float h = dht.readHumidity();\n  float t = dht.readTemperature(); // Celsius\n  if (isnan(h) || isnan(t)) {      // failed read -> skip\n    Serial.println(\"Sensor read failed, retrying...\");\n    return;\n  }\n  float hi = dht.computeHeatIndex(t, h, false);\n  Serial.print(\"Temp: \");  Serial.print(t);  Serial.print(\" C  \");\n  Serial.print(\"Humidity: \"); Serial.print(h); Serial.print(\" %  \");\n  Serial.print(\"Feels like: \"); Serial.print(hi); Serial.println(\" C\");\n}",
      output: "Temp: 30.20 C  Humidity: 65.00 %  Feels like: 34.10 C\nTemp: 30.30 C  Humidity: 64.80 %  Feels like: 34.20 C\nSensor read failed, retrying...\nTemp: 30.30 C  Humidity: 64.90 %  Feels like: 34.20 C",
      note: "Notice 'feels like' is higher than the air temperature when humidity is high — exactly what you feel on a muggy day." },
    mistakes: [["All readings are NaN", "Check wiring and the 10 kΩ pull-up; make sure DHTTYPE is DHT22, not DHT11."],
      ["Reading too fast gives errors", "Keep at least 2 seconds between reads."],
      ["Wrong pin", "DHTPIN must match the GPIO you wired DATA to."],
      ["Library not found", "Install the DHT sensor library (and its Adafruit Unified Sensor dependency)."]],
    practice: "Build a <b>room comfort meter</b>: read the DHT22 every 2 s and print 'Comfortable', 'Too humid' or 'Too hot' based on your own thresholds. Log 20 readings and note the highest 'feels like' value you saw.",
    quiz: [
      { q: "The DHT22 measures…", o: ["Distance and motion", "Temperature and humidity", "Light and sound", "Voltage"], a: 1, why: "Temp + RH." },
      { q: "How often can you read it?", o: ["1000×/sec", "Once every 2 seconds at most", "Once a day", "Never"], a: 1, why: "It's a slow sensor." },
      { q: "Why check isnan()?", o: ["For speed", "To reject failed reads", "To save power", "For colour"], a: 1, why: "Don't trust bad values." },
      { q: "The DATA line needs…", o: ["A motor", "A 10 kΩ pull-up resistor", "5 LEDs", "Nothing ever"], a: 1, why: "From the datasheet." },
      { q: "'Heat index' is…", o: ["The CPU temperature", "The 'feels like' temperature", "Humidity only", "A Wi-Fi setting"], a: 1, why: "Combines temp + humidity." }
    ],
    links: [["Adafruit — DHT sensor guide", "https://learn.adafruit.com/dht"], ["Arduino — Library Manager", "https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-installing-a-library/"], ["Wokwi — DHT22", "https://docs.wokwi.com/parts/wokwi-dht22"]]
  });

  // 4.2 Distance, motion and light
  LK.add("iot", 3, 1, {
    hero: { icon: "📡", color: C.b, line: "Three everyday sensors: measure distance with sound, detect movement, and sense light — the building blocks of smart devices.",
      learn: ["Ultrasonic distance (HC-SR04)", "The echo-timing formula", "PIR motion sensors", "LDR light sensing", "Choosing the right sensor", "A simple alarm idea"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "The <b>HC-SR04</b> measures distance with sound. You send a 10 µs pulse on TRIG; it emits an ultrasonic chirp and makes ECHO high for as long as the sound takes to go out and come back. Distance works out as <b>distance (cm) = echo time (µs) ÷ 58</b> (because sound travels ~0.0343 cm/µs, and the trip is there-and-back).",
      "So a 580 µs echo ≈ 10 cm, and 2900 µs ≈ 50 cm. In code, <code>pulseIn(ECHO, HIGH)</code> gives the time in microseconds.",
      "A <b>PIR</b> sensor detects <b>motion</b> by sensing changes in infrared (body heat). Its output pin simply goes HIGH when it sees movement — great for alarms and automatic lights.",
      "An <b>LDR</b> (light-dependent resistor) changes resistance with light. In a voltage divider, <code>analogRead</code> gives a value that rises or falls with brightness — the night-light from Unit 2.",
      "Pick the sensor for the job: distance → ultrasonic; presence/movement → PIR; brightness → LDR. Combine them for smart behaviour (e.g. light comes on when it's dark AND someone moves)."
    ],
    concepts: cards([
      ["📡", "HC-SR04", "Ultrasonic distance sensor.", "b"],
      ["⏱️", "pulseIn", "Measures the echo time.", "o"],
      ["➗", "÷ 58", "µs echo → cm distance.", "g"],
      ["🚶", "PIR", "Detects motion (body heat).", "p"],
      ["🔆", "LDR", "Resistance changes with light.", "y"],
      ["🔀", "Voltage divider", "Turns resistance into a voltage.", "t"],
      ["🎯", "Right sensor", "Match sensor to the job.", "r"],
      ["🚨", "Combine", "Dark AND motion → light on.", "k"]
    ]),
    visuals: [
      { title: "📏 HC-SR04: echo time → distance", html: stats([["116 µs", "≈ 2 cm", "b"], ["580 µs", "≈ 10 cm", "t"], ["1160 µs", "≈ 20 cm", "o"], ["2900 µs", "≈ 50 cm", "g"]]) },
      { title: "🎯 Which sensor for the job?", html: tree("What do you need to sense?", [["How far away is an object?", "Ultrasonic HC-SR04", "b"], ["Did someone just move?", "PIR motion sensor", "p"], ["How bright is the room?", "LDR light sensor", "y"]]) },
      { title: "🚨 A smarter rule by combining sensors", html: flow([["🌙", "LDR says dark", "y"], ["🚶", "PIR says motion", "p"], ["✅", "both true", "g"], ["💡", "turn light ON for 30 s", "o"]]) },
      { after: "steps", title: "🎮 Pick the sensor", html: game("classify", { title: "Best sensor for…", options: ["Ultrasonic", "PIR", "LDR"],
        items: [["Parking distance warning", "Ultrasonic"], ["Burglar alarm trigger", "PIR"], ["Automatic street light at dusk", "LDR"], ["Measuring tank water level (from top)", "Ultrasonic"], ["Turn on a light when someone enters", "PIR"]] }) }
    ],
    facts: ["The HC-SR04 uses sound above human hearing (ultrasonic, ~40 kHz) — the same idea bats and submarines use.",
      "PIR sensors have a warm-up time (a minute or so) when first powered, and usually two knobs to set sensitivity and how long the output stays HIGH.",
      "An LDR is also called a photoresistor; in bright light its resistance can drop from ~1 MΩ (dark) to a few hundred ohms."],
    terms: [["Ultrasonic", "sound above hearing", "📡"], ["TRIG/ECHO", "trigger / echo pins", "📍"], ["pulseIn", "times a pulse", "⏱️"], ["PIR", "passive infrared motion", "🚶"],
      ["LDR/photoresistor", "light sensor", "🔆"], ["Voltage divider", "two resistors share voltage", "🔀"], ["Threshold", "the trigger level", "📏"], ["Debounce", "ignore rapid false triggers", "🧹"], ["Range/FOV", "how far / wide it senses", "📐"]],
    steps: [
      { do: "In Wokwi wire an <b>HC-SR04</b>: VCC, GND, TRIG to a pin, ECHO to a pin.", see: "Sensor connected." },
      { do: "Write code: pulse TRIG, read ECHO with pulseIn, compute cm = µs/58 (see example).", see: "Distance printed; drag the Wokwi object to change it." },
      { do: "Add an <b>LED</b> that lights when distance &lt; 10 cm (a parking warning).", see: "LED on when something is close." },
      { do: "Swap in a <b>PIR</b> sensor; print HIGH/LOW and light the LED on motion.", see: "LED follows movement." },
      { do: "Add an <b>LDR</b> divider on an analog pin; print the light level.", see: "Value changes with brightness." },
      { do: "Run the Python example to check the distance formula.", see: "Matching cm values." }
    ],
    example: { outputLabel: "Output (verified)", title: "HC-SR04 echo time → distance", code: "# distance_cm = echo_time_us / 58\n# (sound ~0.0343 cm/us; divide by 2 for the round trip -> /58)\nfor echo_us in (116, 580, 1160, 2900):\n    cm = echo_us / 58\n    print(f'echo {echo_us:5} us  ->  {cm:4.1f} cm')",
      output: "echo   116 us  ->   2.0 cm\necho   580 us  ->  10.0 cm\necho  1160 us  ->  20.0 cm\necho  2900 us  ->  50.0 cm",
      note: "In Arduino: long us = pulseIn(ECHO, HIGH); float cm = us / 58.0; — the exact same maths the sensor needs." },
    mistakes: [["Distance is always 0 or huge", "TRIG/ECHO pins swapped, or nothing in front — aim at a flat surface."],
      ["Jumpy distance readings", "Average a few readings; keep the sensor steady and perpendicular to the target."],
      ["PIR always HIGH at first", "It needs a warm-up minute; also adjust its sensitivity/time knobs."],
      ["ECHO is 5 V on an ESP32", "HC-SR04 ECHO outputs 5 V — use a divider/level shifter before an ESP32 pin."]],
    practice: "Build a <b>reverse-parking sensor</b>: beep faster (or blink faster) as the distance gets smaller, using the HC-SR04. Then combine LDR + PIR so an LED only lights when it's dark and there's motion (print why it did or didn't light).",
    quiz: [
      { q: "HC-SR04 distance formula (cm) is…", o: ["µs × 58", "µs ÷ 58", "µs + 58", "µs ÷ 2 only"], a: 1, why: "Echo time / 58." },
      { q: "A PIR sensor detects…", o: ["Distance", "Motion (body heat)", "Light", "Humidity"], a: 1, why: "Passive infrared movement." },
      { q: "An LDR changes its ___ with light.", o: ["Voltage source", "Resistance", "Temperature", "Colour"], a: 1, why: "Photoresistor." },
      { q: "pulseIn(ECHO, HIGH) returns…", o: ["Distance in cm", "Echo time in microseconds", "Humidity", "A boolean"], a: 1, why: "You convert µs → cm." },
      { q: "For a street light that comes on at dusk, use…", o: ["Ultrasonic", "PIR only", "LDR", "DHT22"], a: 2, why: "Light sensing." }
    ],
    links: [["Wokwi — HC-SR04 ultrasonic", "https://docs.wokwi.com/parts/wokwi-hc-sr04"], ["Arduino — Ping/ultrasonic example", "https://docs.arduino.cc/built-in-examples/sensors/Ping/"], ["Adafruit — PIR motion sensor", "https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor"]]
  });

  // 4.3 OLED display over I2C
  LK.add("iot", 3, 2, {
    hero: { icon: "🖥️", color: C.p, line: "Give your project a face: show live sensor values on a tiny OLED screen over just two wires (I2C).",
      learn: ["What I2C is (SDA, SCL)", "Device addresses", "The SSD1306 OLED", "Using the library", "Drawing text & numbers", "Finding the address with a scanner"] },
    tools: ["Arduino IDE 2", "Wokwi"],
    explain: [
      "<b>I2C</b> is a bus that connects many devices using just <b>two wires</b>: <b>SDA</b> (data) and <b>SCL</b> (clock), plus power and ground. Each device has a unique <b>address</b> so the board knows who it's talking to.",
      "The common little screen is a <b>0.96\" SSD1306 OLED</b> (128×64 pixels). Its I2C address is usually <b>0x3C</b> (sometimes 0x3D). OLED means each pixel makes its own light — crisp and readable.",
      "You draw with a library (Adafruit SSD1306 + GFX, or U8g2). Typical flow: <code>display.clearDisplay()</code> → set text size and cursor → <code>display.print(value)</code> → <code>display.display()</code> to push it to the screen.",
      "If the screen stays blank, run an <b>I2C scanner</b> sketch — it prints the address of every device it finds, so you can confirm 0x3C vs 0x3D.",
      "Now you can show temperature, distance or Wi-Fi status right on the device — no computer needed. This is how real gadgets display information."
    ],
    concepts: cards([
      ["🔗", "I2C", "Two-wire bus: SDA + SCL.", "b"],
      ["📨", "SDA", "Data line.", "o"],
      ["⏰", "SCL", "Clock line.", "t"],
      ["🏷️", "Address", "Unique per device (0x3C).", "p"],
      ["🖥️", "SSD1306", "128×64 OLED screen.", "g"],
      ["📚", "GFX library", "Draws text & shapes.", "y"],
      ["🖨️", "display()", "Pushes the buffer to screen.", "r"],
      ["🔎", "I2C scanner", "Finds device addresses.", "k"]
    ]),
    visuals: [
      { title: "🔗 I2C: many devices, two wires", html: flow([["🧠", "ESP32/Arduino", "b"], ["📨", "SDA ↔ all devices", "o"], ["⏰", "SCL ↔ all devices", "t"], ["🏷️", "each has an address", "p"]]) },
      { title: "🖥️ Drawing on the OLED", html: flow([["🧹", "clearDisplay()", "n"], ["🔤", "setTextSize / setCursor", "b"], ["✍️", "print(value)", "o"], ["🖨️", "display()", "g"]]) },
      { title: "🏷️ Common I2C addresses", html: cheat([["0x3C", "SSD1306 OLED (most common)", "g"], ["0x3D", "SSD1306 OLED (alternate)", "t"], ["0x27 / 0x3F", "16×2 LCD backpack", "b"], ["0x68", "DS3231 / MPU6050", "o"], ["Run a scanner", "when unsure of the address", "p"]]) },
      { after: "steps", title: "🎮 I2C pin or step?", html: game("classify", { title: "What is it?", options: ["SDA", "SCL", "Drawing step"],
        items: [["The data line", "SDA"], ["The clock line", "SCL"], ["display.clearDisplay()", "Drawing step"], ["display.display()", "Drawing step"], ["Carries the 0x3C address bits as data", "SDA"]] }) }
    ],
    facts: ["I2C was invented by Philips in 1982; it's everywhere — sensors, screens, real-time clocks — because it needs so few wires.",
      "On the Uno, I2C is fixed to A4 (SDA) and A5 (SCL); on the ESP32 the default is GPIO 21 (SDA) and 22 (SCL).",
      "OLEDs have no backlight — black pixels are truly off — so they look sharp and use less power showing mostly-dark screens."],
    terms: [["I2C", "two-wire bus", "🔗"], ["SDA/SCL", "data / clock", "📨"], ["Address", "device ID on the bus", "🏷️"], ["Bus", "shared wires for many devices", "🚌"],
      ["SSD1306", "OLED controller", "🖥️"], ["Framebuffer", "the image in memory", "🧮"], ["GFX", "graphics library", "🎨"], ["Pull-ups", "I2C needs them on SDA/SCL", "🔼"], ["Scanner", "lists addresses found", "🔎"]],
    steps: [
      { do: "In Wokwi add an <b>SSD1306 OLED</b>. Wire VCC, GND, SDA, SCL (Uno: A4/A5; ESP32: 21/22). Install <b>Adafruit SSD1306</b> + <b>Adafruit GFX</b>.", see: "Screen wired; libraries installed." },
      { do: "Run an <b>I2C scanner</b> sketch first to confirm the address.", see: "'I2C device found at 0x3C'." },
      { do: "Write the display sketch (see example): begin at 0x3C, print 'Hello Fab Lab'.", see: "Text on the OLED." },
      { do: "Combine with the DHT22 (Lesson 4.1): show temperature and humidity on the screen, updating every 2 s.", see: "Live values on the OLED." },
      { do: "Use setTextSize(2) for a big number and a small label.", see: "A clear, readable layout." },
      { do: "(Real board) Build it; adjust contrast/position so it reads well.", see: "A self-contained gadget with a display." }
    ],
    example: { run: false, outputLabel: "What shows on the 128×64 OLED", title: "Hello + a live value on the OLED", code: "#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\nAdafruit_SSD1306 display(128, 64, &Wire, -1);\n\nvoid setup() {\n  Wire.begin();                         // Uno: A4/A5 ; ESP32: 21/22\n  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);\n  display.clearDisplay();\n  display.setTextColor(SSD1306_WHITE);\n  display.setTextSize(1); display.setCursor(0, 0);\n  display.println(\"Hello Fab Lab\");\n  display.display();\n}\n\nvoid loop() {\n  static int n = 0;\n  display.fillRect(0, 20, 128, 24, SSD1306_BLACK);  // clear number area\n  display.setTextSize(2); display.setCursor(0, 24);\n  display.print(\"Count: \"); display.print(n++);\n  display.display();\n  delay(1000);\n}",
      output: "Top line (small):   Hello Fab Lab\nBelow (big):        Count: 0, 1, 2, 3 ...  (updates each second)",
      note: "clearDisplay/print/display is the whole pattern. Replace 'Count' with your DHT22 temperature to make a real display gadget." },
    mistakes: [["Screen stays blank", "Wrong address — run the I2C scanner; try 0x3D. Check SDA/SCL aren't swapped."],
      ["Nothing until you call display()", "Drawing only updates the buffer; display() pushes it to the screen."],
      ["Garbled or half screen", "Wrong width/height in the constructor (use 128, 64)."],
      ["ESP32 wrong pins", "Use Wire.begin(21, 22) or the defaults; Uno uses A4/A5."]],
    practice: "Make a <b>weather display</b>: show temperature (big) and humidity (small) from the DHT22 on the OLED, refreshing every 2 s, with a title line. Bonus: show a 😀/😓 face depending on the heat index.",
    quiz: [
      { q: "I2C uses which two signal wires?", o: ["TX and RX", "SDA and SCL", "+ and −", "A and B"], a: 1, why: "Data and clock." },
      { q: "A common SSD1306 OLED address is…", o: ["0x3C", "255", "0x00", "9600"], a: 0, why: "Sometimes 0x3D." },
      { q: "What actually updates the screen?", o: ["clearDisplay()", "setCursor()", "display.display()", "delay()"], a: 2, why: "Pushes the buffer." },
      { q: "If the screen is blank, run…", o: ["A virus scan", "An I2C scanner to find the address", "Nmap", "John"], a: 1, why: "Confirm 0x3C vs 0x3D." },
      { q: "On the ESP32, default I2C pins are…", o: ["A4/A5", "21/22", "0/1", "13/12"], a: 1, why: "GPIO 21 SDA, 22 SCL." }
    ],
    links: [["Adafruit — SSD1306 OLED guide", "https://learn.adafruit.com/monochrome-oled-breakouts"], ["Arduino — Wire (I2C) reference", "https://docs.arduino.cc/language-reference/en/functions/communication/wire/"], ["Wokwi — SSD1306", "https://docs.wokwi.com/parts/board-ssd1306"]]
  });
})();
