/* IoT · Unit 9 — PCB design & product. BOM-cost example in 9.3 run and output copied. KiCad is a GUI; examples run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 9.1 Schematic in KiCad
  LK.add("iot", 8, 0, {
    hero: { icon: "📐", color: C.b, line: "Move from a breadboard to a real board. A schematic is the plan; KiCad is the free tool the professionals use.",
      learn: ["Breadboard → PCB journey", "What a schematic is", "Symbols & footprints", "Nets and labels", "ERC (checking the schematic)", "KiCad basics"] },
    tools: ["KiCad", "EasyEDA"],
    explain: [
      "A breadboard is great for prototyping, but a <b>PCB</b> (printed circuit board) is how you make a project permanent, reliable and reproducible. The first step to a PCB is a <b>schematic</b>.",
      "A <b>schematic</b> is a clean diagram of how parts connect — not where they physically sit. Each part is a <b>symbol</b> (the ESP32, a resistor, the DHT22), and every symbol is linked to a <b>footprint</b> (its real-world pads and size) for the layout step.",
      "Connections are <b>nets</b>. You can draw wires, or use <b>labels</b> — two pins with the same net label (e.g. <code>3V3</code>) are connected without a drawn wire, which keeps big schematics tidy.",
      "Before moving on, run the <b>ERC</b> (Electrical Rules Check). It catches mistakes like an unconnected pin or two outputs shorted together — much cheaper to fix now than after the board is made.",
      "<b>KiCad</b> is a free, open-source, professional EDA suite (schematic + PCB + 3D view). <b>EasyEDA</b> is a browser-based alternative that's friendly for beginners and links to a parts catalogue."
    ],
    concepts: cards([
      ["🔌", "PCB", "A permanent printed circuit board.", "b"],
      ["📐", "Schematic", "Diagram of connections.", "o"],
      ["🔣", "Symbol", "A part in the schematic.", "p"],
      ["👣", "Footprint", "The part's real pads/size.", "t"],
      ["🕸️", "Net", "A connection between pins.", "g"],
      ["🏷️", "Net label", "Same name = connected.", "y"],
      ["✅", "ERC", "Electrical Rules Check.", "r"],
      ["🛠️", "KiCad", "Free EDA tool.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Breadboard to product", html: flow([["🪜", "Breadboard prototype", "n"], ["📐", "Schematic (KiCad)", "o"], ["🧩", "PCB layout", "p"], ["🏭", "Gerbers → fab", "b"], ["📦", "Assembled board", "g"]]) },
      { title: "🔣 Symbol vs 👣 footprint", html: vs(
        { title: "Symbol", icon: "🔣", color: C.o, points: ["How it appears in the schematic", "Shows pins and their names", "About connections", "e.g. a resistor zig-zag"] },
        { title: "Footprint", icon: "👣", color: C.t, points: ["The real copper pads", "Correct size & spacing", "About the physical board", "e.g. 0805 or through-hole"] }) },
      { title: "✅ What ERC catches", html: cheat([["Unconnected pin", "a pin you forgot to wire", "r"], ["Two outputs shorted", "drivers fighting each other", "o"], ["Power pin not driven", "no supply reaching a chip", "y"], ["Duplicate references", "two parts both called R1", "p"], ["Net with one pin", "a label that connects to nothing", "b"]]) },
      { after: "steps", title: "🎮 Symbol or footprint?", html: game("classify", { title: "Which is it about?", options: ["Symbol", "Footprint"],
        items: [["The zig-zag that means 'resistor'", "Symbol"], ["Two 0.8 mm pads 2 mm apart", "Footprint"], ["Pin names on the ESP32 in the diagram", "Symbol"], ["The physical size of the OLED connector", "Footprint"]] }) }
    ],
    facts: ["KiCad is used by hobbyists, universities and companies — even CERN has contributed to its development.",
      "A net label is just a name: every pin tagged 'GND' is on the same ground net, no wires drawn.",
      "Fixing a mistake in the schematic costs nothing; fixing it after you've ordered 10 boards costs money and weeks."],
    terms: [["PCB", "printed circuit board", "🔌"], ["Schematic", "connection diagram", "📐"], ["Symbol", "part in schematic", "🔣"], ["Footprint", "physical pads", "👣"],
      ["Net", "an electrical connection", "🕸️"], ["Net label", "named connection", "🏷️"], ["ERC", "electrical rules check", "✅"], ["Reference", "part ID (R1, U1)", "🔖"], ["EDA", "electronic design automation", "🛠️"]],
    steps: [
      { do: "Install <b>KiCad</b> (or open <b>EasyEDA</b> in the browser). Create a new project.", see: "The schematic editor opens." },
      { do: "Place symbols for your project: ESP32 module, DHT22, OLED, resistors, connectors.", see: "Symbols on the sheet." },
      { do: "Wire them up, or use <b>net labels</b> (3V3, GND, SDA, SCL) to connect by name.", see: "A clean schematic with nets." },
      { do: "Assign a <b>footprint</b> to every symbol (through-hole is easiest to hand-solder).", see: "Each part linked to a real footprint." },
      { do: "Run <b>ERC</b> and fix every error/warning.", see: "'No errors' — the schematic is sound." },
      { do: "Save and move to the PCB layout step (Lesson 9.2).", see: "Ready for layout." }
    ],
    example: { run: false, outputLabel: "KiCad ERC report", title: "Checking the schematic with ERC", code: "KiCad: Inspect -> Electrical Rules Checker -> Run",
      output: "Before fixes:\n  [Error]  Pin U1-EN not driven (no connection)\n  [Warning] Net 'SDA' has only one pin\n\nAfter fixes:\n  ERC: 0 errors, 0 warnings",
      note: "ERC is like a spell-checker for circuits. Clear every error here before spending time (and money) on the physical layout." },
    mistakes: [["Skipping ERC", "Always run it — it catches wiring mistakes before they become expensive."],
      ["Symbol but no footprint", "Every symbol needs a footprint before layout; assign them all."],
      ["Mismatched net labels", "'Gnd' and 'GND' are different nets — be consistent."],
      ["Wrong footprint size", "Check the datasheet's package; a wrong footprint won't fit the part."]],
    practice: "Draw a KiCad (or EasyEDA) schematic for your sensor node: ESP32 + DHT22 + an LED with resistor + a 2-pin power connector. Use net labels for 3V3 and GND. Assign through-hole footprints and get a clean ERC (0 errors).",
    quiz: [
      { q: "A schematic shows…", o: ["Where parts physically sit", "How parts connect", "The battery life", "The code"], a: 1, why: "Connections, not layout." },
      { q: "A symbol is linked to a ___ for the physical board.", o: ["net", "footprint", "label", "resistor"], a: 1, why: "Footprint = real pads." },
      { q: "Two pins with the same net label are…", o: ["Unrelated", "Connected", "Shorted dangerously", "Ignored"], a: 1, why: "Same name = same net." },
      { q: "ERC checks…", o: ["Code bugs", "Electrical mistakes in the schematic", "Battery life", "Wi-Fi"], a: 1, why: "Electrical Rules Check." },
      { q: "KiCad is…", o: ["A paid-only tool", "A free, open-source EDA suite", "A simulator only", "A browser"], a: 1, why: "Free and professional." }
    ],
    links: [["KiCad — Getting started", "https://docs.kicad.org/#_getting_started"], ["KiCad — Schematic editor", "https://docs.kicad.org/9.0/en/eeschema/eeschema.html"], ["EasyEDA — Tutorial", "https://docs.easyeda.com/en/Introduction/Introduction-to-EasyEDA/"]]
  });

  // 9.2 PCB layout and Gerbers
  LK.add("iot", 8, 1, {
    hero: { icon: "🧩", color: C.p, line: "Place the parts, route the copper, pour a ground plane, check the rules — then export the files a factory needs.",
      learn: ["Schematic → PCB", "Placing & routing", "Tracks, vias, layers", "Ground plane", "DRC (design rules check)", "Gerber & drill files"] },
    tools: ["KiCad", "EasyEDA"],
    explain: [
      "With the schematic done, you switch to the <b>PCB editor</b>. KiCad imports your parts (as footprints) with thin 'ratsnest' lines showing what must connect.",
      "First <b>place</b> the parts sensibly (related parts together, connectors at the edge), then <b>route</b>: draw copper <b>tracks</b> to replace the ratsnest. A <b>via</b> is a hole that moves a track between the top and bottom copper <b>layers</b>.",
      "Add a <b>ground plane</b> (a 'copper pour' on a layer tied to GND). It gives a solid, low-noise ground and makes routing easier — standard practice on almost every board.",
      "Run the <b>DRC</b> (Design Rules Check): it flags tracks too close together, unrouted connections, or clearances your factory can't make. Fix everything.",
      "Finally, <b>export</b> the manufacturing files: <b>Gerbers</b> (one per layer — copper, solder mask, silkscreen) and the <b>drill</b> file. These are what you upload to a PCB factory (many are inexpensive, and some are in India)."
    ],
    concepts: cards([
      ["🧩", "PCB editor", "Where you lay out the board.", "p"],
      ["🐀", "Ratsnest", "Thin lines = still to connect.", "n"],
      ["📍", "Placement", "Where parts physically go.", "o"],
      ["➰", "Track", "A copper wire on the board.", "b"],
      ["🕳️", "Via", "Hole linking two layers.", "t"],
      ["🟩", "Ground plane", "Copper pour tied to GND.", "g"],
      ["✅", "DRC", "Design Rules Check.", "r"],
      ["🏭", "Gerbers", "Files the factory needs.", "y"]
    ]),
    visuals: [
      { title: "🛣️ Layout workflow", html: flow([["📥", "Import from schematic", "o"], ["📍", "Place parts", "b"], ["➰", "Route tracks", "p"], ["🟩", "Pour ground plane", "g"], ["✅", "DRC", "r"], ["🏭", "Export Gerbers", "y"]]) },
      { title: "🧱 A 2-layer board", html: layers([["Silkscreen (top)", "printed labels: R1, U1, logo", "n"], ["Top copper", "tracks + pads", "r"], ["Board (FR4)", "the insulating substrate", "o"], ["Bottom copper", "more tracks + ground plane", "b"], ["Solder mask", "the green coating with openings for pads", "g"]]) },
      { title: "✅ What DRC catches", html: cheat([["Clearance too small", "tracks/pads too close for the fab", "r"], ["Unrouted net", "a connection still a ratsnest line", "o"], ["Track width below minimum", "thinner than the fab allows", "y"], ["Hole too small", "drill below the minimum", "p"], ["Courtyard overlap", "parts physically colliding", "b"]]) },
      { after: "steps", title: "🎮 Which output file?", html: game("classify", { title: "What is it?", options: ["Gerber", "Drill file", "Not a fab file"],
        items: [["Top copper layer pattern", "Gerber"], ["Where to drill the holes", "Drill file"], ["Silkscreen layer", "Gerber"], ["Your Arduino sketch", "Not a fab file"], ["Solder mask layer", "Gerber"]] }) }
    ],
    facts: ["'Gerber' is named after the Gerber Scientific company; the format is the worldwide standard for PCB manufacturing.",
      "FR4 — the usual green board material — is a glass-reinforced epoxy; the green is the solder mask, not the board itself.",
      "A ground plane doesn't just help routing — it reduces electrical noise, which matters for sensors and radios."],
    terms: [["PCB layout", "physical board design", "🧩"], ["Ratsnest", "yet-to-route lines", "🐀"], ["Track/trace", "copper wire", "➰"], ["Via", "layer-to-layer hole", "🕳️"],
      ["Layer", "top/bottom copper etc.", "🥞"], ["Copper pour", "filled copper area", "🟩"], ["DRC", "design rules check", "✅"], ["Gerber", "layer image file", "🏭"], ["Drill file", "hole positions/sizes", "🪛"]],
    steps: [
      { do: "From the schematic, open the PCB editor and <b>import</b> the netlist/parts.", see: "Footprints with ratsnest lines." },
      { do: "Set the <b>board outline</b> (Edge.Cuts) to your size, then <b>place</b> parts (connectors at edges, related parts together).", see: "A sensible arrangement." },
      { do: "<b>Route</b> the tracks (start with power — make them a bit wider). Use vias to change layers if needed.", see: "Ratsnest lines become copper tracks." },
      { do: "Add a <b>ground plane</b>: draw a filled zone on the bottom layer, net GND, and refill.", see: "Copper fills around the tracks, tied to GND." },
      { do: "Run <b>DRC</b> and fix every error.", see: "'0 errors' and no unrouted nets." },
      { do: "Export <b>Gerbers + drill files</b> (Plot), zip them, and (optionally) order from a fab.", see: "A zip ready to upload to a PCB factory." }
    ],
    example: { run: false, outputLabel: "KiCad DRC + plot", title: "From layout to manufacturing files", code: "KiCad PCB: Inspect -> Design Rules Checker -> Run\nthen: File -> Plot (Gerbers) + Generate Drill Files",
      output: "DRC: 0 errors, 0 unconnected items\nPlotted: F.Cu.gbr  B.Cu.gbr  F.Mask.gbr  B.Mask.gbr\n         F.Silkscreen.gbr  Edge.Cuts.gbr\nDrill:   project.drl\n-> zip these and upload to the PCB factory",
      note: "Those Gerber + drill files fully describe your board. A clean DRC before export is essential — the factory builds exactly what you send." },
    mistakes: [["Unrouted nets remain", "Ratsnest lines still show — route them all before DRC passes."],
      ["DRC clearance errors", "Match your fab's minimum track/space (often 0.15 mm); widen or move tracks."],
      ["No board outline", "Draw the Edge.Cuts outline, or the fab won't know the shape."],
      ["Forgot the drill file", "Gerbers alone aren't enough — always include the drill (.drl) file."]],
    practice: "Lay out the board for your 9.1 schematic: place the parts, route all tracks, add a GND ground plane, pass DRC with 0 errors, and export a Gerber + drill zip. Open the Gerbers in an online Gerber viewer to check them before 'ordering'.",
    quiz: [
      { q: "Ratsnest lines show…", o: ["Finished tracks", "Connections still to route", "Errors only", "The ground plane"], a: 1, why: "Yet-to-route nets." },
      { q: "A via is…", o: ["A resistor", "A hole linking two copper layers", "A label", "A battery"], a: 1, why: "Layer-to-layer connection." },
      { q: "A ground plane is…", o: ["A type of resistor", "A copper pour tied to GND", "A drill file", "A symbol"], a: 1, why: "Solid, low-noise ground." },
      { q: "DRC checks…", o: ["Code", "Physical design rules (clearances etc.)", "Battery life", "Wi-Fi"], a: 1, why: "Design Rules Check." },
      { q: "To manufacture a board you send…", o: ["The .ino file", "Gerber + drill files", "A screenshot", "The schematic PDF only"], a: 1, why: "Standard fab files." }
    ],
    links: [["KiCad — PCB editor", "https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html"], ["KiCad — Plotting Gerbers", "https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html#plotting"], ["SparkFun — Making PCBs", "https://learn.sparkfun.com/tutorials/using-eagle-board-layout"]]
  });

  // 9.3 Documenting a prototype
  LK.add("iot", 8, 2, {
    hero: { icon: "📦", color: C.g, line: "A project nobody can rebuild is half finished. Package yours: block diagram, circuit, code, BOM and a short demo.",
      learn: ["Why documentation matters", "The block diagram", "Bill of materials (BOM)", "Costing a unit", "A clear repo & README", "Demo and future work"] },
    tools: ["KiCad", "Git"],
    explain: [
      "The last 10% — <b>documentation</b> — is what turns a working breadboard into something others can understand, rebuild, judge and improve. It's also what examiners and employers look at.",
      "Start with a <b>block diagram</b>: boxes for the parts (sensor → ESP32 → Wi-Fi → broker → dashboard) and arrows for the data. It explains the whole system in one picture, before any detail.",
      "List every part in a <b>Bill of Materials (BOM)</b>: name, quantity and unit cost. Sum it to get the <b>cost per unit</b> — essential if the project might become a product. The example below totals a node at about ₹753.",
      "Put it all in a tidy <b>Git repo</b> with a clear <b>README</b>: what it does, the block diagram, how to wire it (circuit/Gerbers), how to build the code, the BOM, and how to run it. Good names and a licence help.",
      "Finish with a short <b>demo</b> (even a 60-second video) and a <b>future work</b> section — what you'd improve next. That shows engineering maturity."
    ],
    concepts: cards([
      ["📦", "Documentation", "So others can rebuild & judge it.", "g"],
      ["🟦", "Block diagram", "System in one picture.", "b"],
      ["🧾", "BOM", "Every part, qty, cost.", "o"],
      ["💰", "Unit cost", "Total of the BOM.", "y"],
      ["📄", "README", "The project's front door.", "t"],
      ["🗂️", "Repo structure", "Tidy folders & names.", "p"],
      ["🎬", "Demo", "Short video / live show.", "r"],
      ["🚀", "Future work", "What you'd improve.", "k"]
    ]),
    visuals: [
      { title: "🟦 A system block diagram", html: flow([["🌡️", "Sensor", "o"], ["🧠", "ESP32", "b"], ["📶", "Wi-Fi/MQTT", "t"], ["🏤", "Broker (Pi)", "p"], ["📊", "Dashboard", "g"]]) },
      { title: "🗂️ A tidy project repo", html: layers([["README.md", "what, why, how — with the block diagram", "t"], ["/firmware", "ESP32 code (or ESPHome YAML)", "b"], ["/hardware", "schematic, PCB, Gerbers", "p"], ["/docs", "photos, demo video link, BOM", "o"], ["LICENSE", "how others may use it", "g"]]) },
      { title: "🧾 Bill of materials (example)", html: `<div class="table-scroll"><table class="act-table"><thead><tr><th>Part</th><th>Qty</th><th>Unit (₹)</th><th>Line (₹)</th></tr></thead><tbody>
        <tr><td>ESP32 DevKit</td><td>1</td><td>350</td><td>350</td></tr>
        <tr><td>DHT22 sensor</td><td>1</td><td>120</td><td>120</td></tr>
        <tr><td>SSD1306 OLED</td><td>1</td><td>180</td><td>180</td></tr>
        <tr><td>Resistor 220Ω</td><td>3</td><td>1</td><td>3</td></tr>
        <tr><td>PCB (qty 10)</td><td>1</td><td>60</td><td>60</td></tr>
        <tr><td>Misc (headers, wire)</td><td>1</td><td>40</td><td>40</td></tr>
        <tr><td><b>Total / unit</b></td><td></td><td></td><td><b>753</b></td></tr></tbody></table></div>` },
      { after: "steps", title: "🎮 Which document answers this?", html: game("classify", { title: "Where does it belong?", options: ["Block diagram", "BOM", "README"],
        items: [["How much does one unit cost?", "BOM"], ["How does data flow through the system?", "Block diagram"], ["How do I build and run it?", "README"], ["Which parts do I need to buy?", "BOM"], ["What does this project do?", "README"]] }) }
    ],
    facts: ["Open-hardware projects with great documentation get copied, improved and credited worldwide — documentation multiplies impact.",
      "A clear README is often the difference between a project that gets used and one that's forgotten.",
      "Knowing your unit cost early tells you whether an idea could ever be an affordable product."],
    terms: [["Documentation", "the written record", "📦"], ["Block diagram", "high-level system view", "🟦"], ["BOM", "bill of materials", "🧾"], ["Unit cost", "total parts cost", "💰"],
      ["README", "project front page", "📄"], ["Repo", "version-controlled folder", "🗂️"], ["License", "usage terms", "⚖️"], ["Demo", "showing it working", "🎬"], ["Future work", "next improvements", "🚀"]],
    steps: [
      { do: "Draw a <b>block diagram</b> of your project (sensor → ESP32 → MQTT → Pi → dashboard).", see: "One picture of the whole system." },
      { do: "Make a <b>BOM</b> table: every part, quantity and unit price. Total it.", see: "A cost-per-unit figure." },
      { do: "Run the Python example to total a BOM automatically.", see: "A printed BOM with the total." },
      { do: "Create a Git repo with /firmware, /hardware, /docs and a <b>README</b> (use the Cloud lab's Git skills).", see: "A tidy, versioned project." },
      { do: "Write the README: what it does, block diagram, wiring, build/run steps, BOM, demo link.", see: "Someone else could rebuild it." },
      { do: "Record a 60-second <b>demo</b> and add a <b>future work</b> list.", see: "A complete, presentable project." }
    ],
    example: { outputLabel: "Output (verified)", title: "Totalling a bill of materials", code: "bom = [\n    (\"ESP32 DevKit\", 1, 350),\n    (\"DHT22 sensor\", 1, 120),\n    (\"SSD1306 OLED\", 1, 180),\n    (\"Resistor 220R\", 3, 1),\n    (\"PCB (per board, qty 10)\", 1, 60),\n    (\"Misc (headers, wire)\", 1, 40),\n]\ntotal = 0\nfor name, qty, unit in bom:\n    line = qty * unit\n    total += line\n    print(f'{name:28} {qty:2} x {unit:4} = {line:5}')\nprint(f'{\"TOTAL per unit (INR)\":28} {\"\":2}   {\"\":4}   {total:5}')",
      output: "ESP32 DevKit                  1 x  350 =   350\nDHT22 sensor                  1 x  120 =   120\nSSD1306 OLED                  1 x  180 =   180\nResistor 220R                 3 x    1 =     3\nPCB (per board, qty 10)       1 x   60 =    60\nMisc (headers, wire)          1 x   40 =    40\nTOTAL per unit (INR)                       753",
      note: "A tiny script turns a parts list into a costed BOM. Prices here are illustrative — use current local prices for your own report." },
    mistakes: [["No block diagram", "Readers can't grasp the system — always start with one picture."],
      ["BOM without quantities/costs", "Include qty and unit price so the total is meaningful."],
      ["Messy repo, no README", "A great project with no README looks unfinished — write it."],
      ["No demo", "A short video proves it works and makes the project memorable."]],
    practice: "Fully document your best Fab Lab project: a block diagram, a costed BOM (use the script), a clean Git repo with a README (what/why/how/BOM/demo), and a 60-second demo video. End with three 'future work' ideas.",
    quiz: [
      { q: "A block diagram shows…", o: ["Every resistor value", "The system's parts and data flow", "The source code", "The price"], a: 1, why: "High-level overview." },
      { q: "A BOM lists…", o: ["Only the code", "Every part with quantity and cost", "Wi-Fi passwords", "Nothing"], a: 1, why: "Bill of materials." },
      { q: "The project's 'front door' is the…", o: ["LICENSE", "README", "Gerber", "schematic"], a: 1, why: "First thing people read." },
      { q: "Totalling the example BOM gives about…", o: ["₹120", "₹350", "₹753", "₹40"], a: 2, why: "Sum of the lines." },
      { q: "A good project also includes a…", o: ["Secret password", "Short demo and future-work list", "Broken link", "Blank page"], a: 1, why: "Shows it works + maturity." }
    ],
    links: [["GitHub — About READMEs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"], ["Open Source Hardware Association — docs", "https://www.oshwa.org/sharing-best-practices/"], ["Make a README", "https://www.makeareadme.com/"]]
  });
})();
