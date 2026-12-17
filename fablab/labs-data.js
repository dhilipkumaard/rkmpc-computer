/*
 * Fab Lab (CDIET) — materials for the four divisions.
 * Based on the CDIET Fab Lab Framework PDF, with extra tools and step-by-step usage.
 * Each tool: name, use, lic (licence / cost), extra (true = added beyond the PDF), steps[], cmd (optional code)
 */
window.LABS = {

ai: {
  icon: "🤖", title: "AI & Generative AI", short: "AI",
  intro: "Learn how machines learn from data, how large language models work, and how to build useful AI tools that run on our own lab computers.",
  outcomes: ["Write Python programs that load, clean and plot data", "Train and test a simple machine-learning model", "Run an open language model locally and write good prompts", "Build a chatbot and a RAG (ask-your-documents) app", "Use computer vision to detect objects in images"],
  modules: [
    ["Python for AI", "Variables, lists, functions, NumPy, pandas, Matplotlib", "Clean a CSV of marks and draw a bar chart"],
    ["Machine Learning basics", "Train/test split, classification, regression, accuracy", "Predict pass/fail from attendance and internal marks"],
    ["Deep Learning basics", "Neurons, layers, training loop, TensorFlow / PyTorch", "Recognise handwritten digits (MNIST)"],
    ["Generative AI & LLMs", "Tokens, context window, local vs cloud models, limits and bias", "Run llama3.2 with Ollama and compare answers"],
    ["Prompt Engineering", "Role, task, context, format; zero-shot vs few-shot; checking answers", "Prompt pack: 10 prompts for lab report writing"],
    ["Chatbots & AI APIs", "Chat history, system prompt, calling a model from code", "Gradio chatbot connected to Ollama"],
    ["RAG", "Embeddings, vector database, retrieve-then-answer", "Ask questions about the college prospectus PDF"],
    ["AI Agents & Automation", "Tools, workflows, human approval", "Flowise or n8n flow that summarises a document"],
    ["Computer Vision", "Images as arrays, OpenCV, pre-trained detectors", "Detect faces / objects in a photo (with consent)"]
  ],
  tools: [
    { name: "Python 3 + virtual environment", use: "AI programming", lic: "Open source", steps: ["Install Python and venv.", "Create one environment per project so packages don't clash.", "Activate it every time you start work."], cmd: "sudo apt install python3 python3-venv python3-pip\npython3 -m venv ~/ai-env\nsource ~/ai-env/bin/activate\npip install numpy pandas matplotlib" },
    { name: "JupyterLab / Notebook", use: "Interactive coding and experiments", lic: "Open source", steps: ["Install inside your venv.", "Start it — it opens in the browser at localhost:8888.", "Create a notebook; run cells with Shift + Enter."], cmd: "pip install jupyterlab\njupyter lab" },
    { name: "Google Colab", use: "Cloud notebooks with free GPU time", lic: "Free tier", steps: ["Open colab.research.google.com and sign in with a Google account.", "File → New notebook.", "Runtime → Change runtime type → choose a GPU when you need it (free time is limited).", "Save to Drive or File → Save a copy in GitHub."] },
    { name: "Scikit-learn", use: "Classic machine learning", lic: "Open source", steps: ["Install it.", "Load a dataset, split it, train, then measure accuracy."], cmd: "pip install scikit-learn\npython - <<'EOF'\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_iris(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=1)\nm = DecisionTreeClassifier().fit(Xtr, ytr)\nprint('Accuracy:', m.score(Xte, yte))\nEOF" },
    { name: "TensorFlow / Keras", use: "Deep learning", lic: "Open source", steps: ["Install (CPU version is fine for the lab).", "Check the version, then follow the Keras MNIST beginner tutorial on tensorflow.org."], cmd: "pip install tensorflow\npython -c \"import tensorflow as tf; print(tf.__version__)\"" },
    { name: "PyTorch", use: "AI model development", lic: "Open source", steps: ["Open pytorch.org → Get Started and pick your OS, pip and CPU (or CUDA if the PC has an NVIDIA GPU).", "Copy the command it shows and run it inside your venv.", "Check with torch.__version__."] },
    { name: "Hugging Face", use: "Open models, datasets and model tools", lic: "Free / open models", steps: ["Create a free account at huggingface.co.", "Install transformers (needs PyTorch).", "Use a pipeline — the model downloads automatically the first time."], cmd: "pip install transformers\npython -c \"from transformers import pipeline; print(pipeline('sentiment-analysis')('The lab session was excellent!'))\"" },
    { name: "Ollama", use: "Run language models locally", lic: "Open source", steps: ["Install (Linux command below; Windows/macOS installers on ollama.com).", "Download a small model that fits lab PCs (1B–3B parameters).", "Chat in the terminal, or call its local API on port 11434."], cmd: "curl -fsSL https://ollama.com/install.sh | sh\nollama pull llama3.2\nollama run llama3.2" },
    { name: "LangChain", use: "LLM application development", lic: "Open source", steps: ["Install LangChain with the Ollama connector.", "Create a chat model object and invoke it.", "Then add prompts templates, memory and retrieval (RAG)."], cmd: "pip install langchain langchain-ollama\npython - <<'EOF'\nfrom langchain_ollama import ChatOllama\nllm = ChatOllama(model='llama3.2')\nprint(llm.invoke('Explain DNS in two lines for a diploma student.').content)\nEOF" },
    { name: "Flowise", use: "Visual AI workflow development", lic: "Open source", steps: ["Needs Node.js (LTS).", "Start Flowise and open localhost:3000.", "Drag a Chat Model (Ollama) + Conversation Chain onto the canvas and connect them."], cmd: "npx flowise start" },
    { name: "Open WebUI", use: "ChatGPT-like screen for local models", lic: "Open source", steps: ["Needs Docker and Ollama running.", "Start the container, open localhost:3000, create the first (admin) account.", "Pick an Ollama model and chat; teachers can create accounts for students."], cmd: "docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main" },
    { name: "Gradio", use: "Quick web UI for any AI model", lic: "Open source", extra: true, steps: ["Install.", "Wrap a Python function in gr.Interface or gr.ChatInterface.", "Run — it serves a page on localhost:7860."], cmd: "pip install gradio" },
    { name: "ChromaDB", use: "Vector database for RAG", lic: "Open source", extra: true, steps: ["Install.", "Add text chunks to a collection; it stores embeddings.", "Query with a question to get the most relevant chunks."], cmd: "pip install chromadb" },
    { name: "OpenCV", use: "Computer vision", lic: "Open source", extra: true, steps: ["Install.", "Read an image, convert to grayscale, run a detector (e.g. Haar cascade or YOLO)."], cmd: "pip install opencv-python" },
    { name: "Label Studio", use: "Label images/text to make training data", lic: "Open source", extra: true, steps: ["Install and start it; open localhost:8080.", "Create a project, import images, draw boxes, export labels."], cmd: "pip install label-studio\nlabel-studio start" },
    { name: "n8n", use: "AI agents & automation workflows", lic: "Free self-hosted (fair-code licence)", extra: true, steps: ["Start with Docker and open localhost:5678.", "Build a workflow: trigger → AI step → output.", "Keep a human approval step before anything is sent."], cmd: "docker run -it --rm -p 5678:5678 docker.n8n.io/n8nio/n8n" },
    { name: "Kaggle", use: "Datasets, free notebooks, competitions", lic: "Free", extra: true, steps: ["Create an account at kaggle.com.", "Search Datasets; open one in a Notebook.", "Do the free Kaggle Learn micro-courses (Python, Pandas, Intro to ML)."] }
  ],
  exercises: [
    "Clean a student-marks CSV with pandas; report average, top 5 and a chart.",
    "Train a Decision Tree on the Iris dataset; report accuracy and a confusion matrix.",
    "Use a Hugging Face pipeline for sentiment analysis on 20 feedback comments.",
    "Prompt lab: ask the same question zero-shot, few-shot and with a role; compare answers in a table.",
    "Build a Gradio chatbot that talks to a local Ollama model.",
    "RAG: load the college prospectus PDF, store chunks in ChromaDB, answer 10 questions with sources.",
    "OpenCV: detect faces in a group photo (use only photos with everyone's consent).",
    "Make a Flowise / n8n workflow that summarises a long notice into 5 bullet points."
  ],
  projects: ["Department FAQ chatbot using RAG on our own documents", "Lab report helper that checks format and spelling (student still writes the content)", "Waste-sorting camera: classify plastic / paper / metal", "English ↔ Tamil glossary assistant for technical terms"],
  rules: ["Never paste personal data (marks, phone numbers, Aadhaar) into online AI tools.", "AI answers can be wrong — always check facts and cite sources.", "Use photos of people only with their consent.", "Mention in your report where AI helped you."]
},

cyber: {
  icon: "🛡️", title: "Cybersecurity & Network Operations", short: "Cyber",
  intro: "Learn to defend networks the way a SOC analyst does — scanning, monitoring, detecting and responding — inside an isolated lab network.",
  outcomes: ["Build a safe, isolated practice network with virtual machines", "Discover hosts and services and read the results", "Capture and analyse packets", "Run a vulnerability scan and prioritise findings with CVSS", "Set up Wazuh, collect logs and write a detection rule", "Follow an incident-response playbook"],
  modules: [
    ["Lab setup & ethics", "VirtualBox host-only networks, snapshots, IT Act, written permission", "Kali + Metasploitable + Ubuntu on an isolated network"],
    ["Network security basics", "Ports, protocols, firewalls, segmentation", "Map the lab network and draw a diagram"],
    ["Scanning & enumeration", "Nmap host discovery, service/version scans", "Scan Metasploitable and list open services"],
    ["Packet analysis", "Wireshark filters, following streams, clear-text protocols", "Capture an FTP login and show why it is unsafe"],
    ["Vulnerability assessment", "Greenbone/OpenVAS, CVE, CVSS, prioritising", "Scan, then fix two findings"],
    ["Web application security", "OWASP Top 10, ZAP, Burp Community", "Find 3 challenges in OWASP Juice Shop"],
    ["Penetration testing (controlled)", "Metasploit basics only against lab VMs", "Exploit one Metasploitable service, then explain the fix"],
    ["SOC & SIEM", "Wazuh agents, rules, alerts, FIM; Suricata IDS", "Detect brute force and a port scan"],
    ["Digital forensics & IR", "Autopsy, timelines, evidence handling, playbooks", "Investigate a sample disk image"]
  ],
  tools: [
    { name: "Kali Linux", use: "Security testing environment", lic: "Open source", steps: ["Download the pre-built VirtualBox image from kali.org/get-kali.", "Import it in VirtualBox (File → Import Appliance). Default login of the pre-built VM is kali / kali — change it.", "Set the network adapter to Host-only so it can't reach the college network.", "Take a snapshot before every exercise."] },
    { name: "Wireshark", use: "Network packet analysis", lic: "Open source", steps: ["Install (pre-installed on Kali).", "Pick the network interface and start capture.", "Use display filters, then Follow → TCP Stream to read a conversation."], cmd: "sudo apt install wireshark\n# useful filters\nip.addr == 192.168.56.101\nftp || telnet\ntcp.flags.syn == 1 && tcp.flags.ack == 0" },
    { name: "Nmap", use: "Network discovery and scanning", lic: "Open source", steps: ["Find live hosts on the lab subnet.", "Scan one host for services and versions.", "Save results and explain each open port."], cmd: "nmap -sn 192.168.56.0/24\nnmap -sV -O 192.168.56.101 -oN scan.txt" },
    { name: "Metasploit Framework", use: "Controlled security testing", lic: "Open source", steps: ["Start msfconsole (pre-installed on Kali).", "search for a module, use it, set RHOSTS to the lab target only, run.", "Write how the vulnerable service should be fixed."], cmd: "msfconsole\nsearch vsftpd\nuse exploit/unix/ftp/vsftpd_234_backdoor\nset RHOSTS 192.168.56.101\nrun" },
    { name: "ZAP (formerly OWASP ZAP)", use: "Web application security testing", lic: "Open source", steps: ["Download from zaproxy.org.", "Automated Scan → enter the lab web app URL (e.g. Juice Shop).", "Review Alerts by risk; export an HTML report."] },
    { name: "Greenbone Community Edition (OpenVAS)", use: "Vulnerability assessment", lic: "Open source", steps: ["Install with the Greenbone Community Containers guide (Docker) — it needs a few GB of RAM and time to download feeds.", "Open the web UI, create a Target and a Task, start the scan.", "Sort results by severity (CVSS) and pick what to fix first."] },
    { name: "Wazuh", use: "Security monitoring and SIEM", lic: "Open source", steps: ["On an Ubuntu VM (4 GB+ RAM), follow the Wazuh Quickstart: download wazuh-install.sh and run it with -a (all-in-one).", "Log in to the dashboard with the admin password the installer prints.", "Deploy an agent on a Windows or Linux VM (Agents → Deploy new agent).", "Trigger events: wrong passwords, a new user, change a monitored file — watch alerts."] },
    { name: "Suricata", use: "Network threat detection (IDS/IPS)", lic: "Open source", steps: ["Install and set the interface in /etc/suricata/suricata.yaml.", "Download the free rule set with suricata-update.", "Run an Nmap scan and read the alerts."], cmd: "sudo apt install suricata\nsudo suricata-update\nsudo systemctl restart suricata\ntail -f /var/log/suricata/fast.log" },
    { name: "Autopsy", use: "Digital forensics", lic: "Open source", steps: ["Install from autopsy.com (Windows installer is easiest).", "New Case → Add Data Source → choose a disk image.", "Look at Deleted Files, Web History, Timeline; tag evidence and make a report."] },
    { name: "Security Onion", use: "SOC monitoring and investigation", lic: "Open source", steps: ["Install from its ISO on a VM with plenty of RAM (check current requirements in its docs — it is heavy).", "Choose an evaluation/standalone install for the lab.", "Investigate alerts and network data in its web console."] },
    { name: "OWASP Juice Shop", use: "Safe vulnerable web app to practise on", lic: "Open source", extra: true, steps: ["Run with Docker on the lab VM.", "Open localhost:3000 and find the hidden Score Board.", "Solve 1-star challenges first."], cmd: "docker run -d -p 3000:3000 bkimminich/juice-shop" },
    { name: "Metasploitable 2", use: "Deliberately vulnerable target VM", lic: "Free (lab use only)", extra: true, steps: ["Download from Rapid7 / SourceForge and open in VirtualBox.", "Host-only network ONLY — never connect it to the college network or internet.", "Login msfadmin / msfadmin."] },
    { name: "DVWA", use: "Practise SQLi, XSS, command injection", lic: "Open source", extra: true, steps: ["Run in Docker on the lab VM.", "Login admin / password, click Create / Reset Database.", "Start at security level Low, then try Medium."], cmd: "docker run --rm -it -p 8080:80 vulnerables/web-dvwa" },
    { name: "Burp Suite Community", use: "Intercept and study web requests", lic: "Free edition", extra: true, steps: ["Download Community Edition from portswigger.net.", "Use the built-in browser; turn Intercept on.", "Do the free PortSwigger Web Security Academy labs."] },
    { name: "CyberChef", use: "Decode / encode / analyse data", lic: "Open source", extra: true, steps: ["Open gchq.github.io/CyberChef in the browser.", "Drag 'From Base64' into the recipe, paste the encoded text.", "Chain operations (e.g. From Base64 → Decode text UTF-16LE for PowerShell -enc)."] },
    { name: "Sysmon", use: "Detailed Windows logging for SOC labs", lic: "Free (Microsoft Sysinternals)", extra: true, steps: ["Download from Microsoft Sysinternals.", "Install with a community config file.", "Forward its events to Wazuh and watch process-creation logs."] },
    { name: "TryHackMe / LetsDefend", use: "Guided online labs and SOC alert practice", lic: "Free tiers", extra: true, steps: ["Create free accounts.", "TryHackMe: start Pre-Security / SOC Level 1 free rooms.", "LetsDefend: practise triaging simulated SOC alerts."] }
  ],
  exercises: [
    "Build the isolated lab: Kali + Metasploitable + Ubuntu on a host-only network; take snapshots.",
    "Nmap: discover hosts, scan Metasploitable, explain every open port in a table.",
    "Wireshark: capture an FTP and a Telnet login, show the clear-text password, then repeat with SSH.",
    "ZAP + Juice Shop: run a scan, solve three 1-star challenges, write the fix for each.",
    "Greenbone (or Nessus Essentials): scan a VM, rank the top 5 findings by CVSS and exposure.",
    "Wazuh: install, add an agent, trigger brute-force and FIM alerts, write one custom rule.",
    "Suricata: detect your own Nmap scan; read fast.log / eve.json.",
    "Autopsy: recover a deleted file from a sample disk image and build a timeline.",
    "Tabletop: run the phishing playbook as a team and write the incident report."
  ],
  projects: ["Mini SOC: Wazuh + Suricata watching the lab VMs, with a daily alert report", "Department CTF on CTFd for junior students", "Cyber-awareness posters and a 10-question quiz on common Indian scams", "Hardening checklist for lab PCs using Wazuh SCA (CIS benchmark)"],
  rules: ["Test ONLY lab machines you own, on the isolated host-only network.", "Never scan or attack the college network, Wi-Fi, websites or anyone else — it is an offence under the IT Act, 2000.", "Never run vulnerable VMs (Metasploitable, DVWA) on a bridged/public network.", "Report anything you find on real systems to the staff in-charge — do not test it further."]
},

iot: {
  icon: "📡", title: "IoT & Smart Systems", short: "IoT",
  intro: "Connect sensors and devices to the internet — read data, send it over MQTT, show it on dashboards and automate actions.",
  outcomes: ["Program Arduino and ESP32 boards", "Read sensors and control outputs", "Use Raspberry Pi with Linux and Python", "Send and receive data with MQTT", "Build IoT dashboards and automations", "Design a simple PCB"],
  modules: [
    ["Electronics & simulation", "Voltage, current, resistors, breadboard, Wokwi / Tinkercad", "Simulate Blink and a traffic light"],
    ["Arduino programming", "setup/loop, digital & analog I/O, Serial Monitor", "LED + button + buzzer"],
    ["ESP32 & wireless", "Wi-Fi, Bluetooth, deep sleep, PlatformIO", "ESP32 web server that switches an LED"],
    ["Sensors & embedded systems", "DHT22, LDR, ultrasonic, PIR, I2C display", "Room monitor showing temperature on OLED"],
    ["Raspberry Pi & embedded Linux", "Raspberry Pi OS, SSH, GPIO with Python", "Button-controlled LED with gpiozero"],
    ["MQTT communication", "Broker, topics, publish/subscribe, QoS", "ESP32 publishes temperature to Mosquitto"],
    ["IoT dashboards", "Node-RED flows, Dashboard 2.0, ThingsBoard", "Live gauge and chart of sensor data"],
    ["Edge computing & automation", "Processing on the device, Home Assistant automations", "Motion → light on, with a timer"],
    ["PCB design", "Schematic, footprints, layout, Gerber files in KiCad", "Sensor breakout board"]
  ],
  tools: [
    { name: "Arduino IDE 2", use: "Microcontroller programming", lic: "Open source", steps: ["Download from arduino.cc/en/software.", "Tools → Board → select your board (for ESP32: add the Espressif board package via Boards Manager).", "File → Examples → 01.Basics → Blink → Upload.", "Open Serial Monitor to see Serial.print output."] },
    { name: "PlatformIO", use: "Embedded development in VS Code", lic: "Open source", steps: ["In VS Code, install the PlatformIO IDE extension.", "PIO Home → New Project → Board: Espressif ESP32 Dev Module, Framework: Arduino.", "Write code in src/main.cpp; use the ✓ (build) and → (upload) buttons."] },
    { name: "ESP-IDF", use: "Official ESP32 development framework", lic: "Open source", steps: ["Install the ESP-IDF extension in VS Code and run its setup wizard.", "Create a project from the hello_world example.", "Build, flash and monitor."], cmd: "idf.py build\nidf.py -p /dev/ttyUSB0 flash monitor" },
    { name: "Raspberry Pi OS", use: "Embedded Linux operating system", lic: "Free", steps: ["Install Raspberry Pi Imager on a PC.", "Choose device → Raspberry Pi OS → microSD card.", "In OS customisation, set username, password, Wi-Fi and enable SSH.", "Boot the Pi and connect with ssh user@<pi-ip>."] },
    { name: "Node-RED", use: "Visual IoT programming and workflows", lic: "Open source", steps: ["On Raspberry Pi / Debian use the official install script (below), or npm on any PC.", "Open http://<ip>:1880.", "Drag mqtt in → function → debug nodes; Deploy.", "For dashboards install @flowfuse/node-red-dashboard (Dashboard 2.0) from Manage palette."], cmd: "bash <(curl -sL https://github.com/node-red/linux-installers/releases/latest/download/update-nodejs-and-nodered-deb)\n# or on any PC with Node.js:\nsudo npm install -g --unsafe-perm node-red && node-red" },
    { name: "Mosquitto", use: "MQTT messaging broker", lic: "Open source", steps: ["Install broker and command-line clients.", "Open two terminals: subscribe in one, publish in the other.", "Mosquitto 2.x accepts only local connections by default — add a listener 1883 and authentication in its config before using it from ESP32 boards."], cmd: "sudo apt install mosquitto mosquitto-clients\nmosquitto_sub -h localhost -t lab/room1/temp\nmosquitto_pub -h localhost -t lab/room1/temp -m 28.5" },
    { name: "ThingsBoard Community Edition", use: "IoT device management and dashboards", lic: "Open source", steps: ["Install with Docker following thingsboard.io docs (or try the public demo server).", "Log in as tenant, add a Device, copy its access token.", "Send telemetry over MQTT/HTTP; build a dashboard with widgets."] },
    { name: "Home Assistant", use: "Smart device automation", lic: "Open source", steps: ["Flash Home Assistant OS to a Raspberry Pi using Raspberry Pi Imager.", "Open http://homeassistant.local:8123 and finish onboarding.", "Add devices (MQTT, ESPHome), then Settings → Automations → Create."] },
    { name: "Wokwi", use: "Online electronics simulation", lic: "Free tier", steps: ["Open wokwi.com in the browser.", "Start an Arduino Uno or ESP32 project.", "Add parts (LED, DHT22, OLED), wire them, write code, press ▶."] },
    { name: "KiCad", use: "PCB design", lic: "Open source", steps: ["Install from kicad.org.", "Draw the schematic, assign footprints.", "Lay out the PCB, run DRC, export Gerber files for manufacturing."] },
    { name: "Thonny + MicroPython", use: "Program ESP32 / Pico in Python", lic: "Open source", extra: true, steps: ["Install Thonny from thonny.org.", "Tools → Options → Interpreter → MicroPython (ESP32) → Install or update MicroPython.", "Write main.py and run it on the board."] },
    { name: "MQTT Explorer", use: "See all MQTT topics and messages", lic: "Open source", extra: true, steps: ["Install from mqtt-explorer.com.", "Connect to your broker's IP and port 1883.", "Browse topics and publish test messages."] },
    { name: "InfluxDB + Grafana", use: "Store sensor history and draw charts", lic: "Open source", extra: true, steps: ["Run both with Docker.", "Send sensor data to InfluxDB (Node-RED has an InfluxDB node).", "In Grafana add InfluxDB as data source and build a time-series panel."] },
    { name: "ESPHome", use: "Make ESP32 devices with YAML (no coding)", lic: "Open source", extra: true, steps: ["Install as a Home Assistant add-on or with pip.", "Describe sensors in YAML, compile and flash.", "Devices appear automatically in Home Assistant."] },
    { name: "Tinkercad Circuits", use: "Beginner circuit simulation", lic: "Free", extra: true, steps: ["Sign in at tinkercad.com.", "Create → Circuit; drag an Arduino and components.", "Use code blocks or text code and Start Simulation."] }
  ],
  exercises: [
    "Simulate Blink and a traffic light in Wokwi, then build it on real hardware.",
    "Read a DHT22 sensor and show temperature/humidity on Serial Monitor and an OLED.",
    "ESP32 web server: switch an LED from a phone browser on the same Wi-Fi.",
    "Raspberry Pi: control an LED with a push-button using Python gpiozero.",
    "MQTT: ESP32 publishes temperature every 10 s; laptop subscribes with mosquitto_sub.",
    "Node-RED: subscribe to MQTT and show a gauge + line chart on Dashboard 2.0.",
    "ThingsBoard: create a device and dashboard; add an alarm when temperature > 35 °C.",
    "Home Assistant: motion sensor turns a light on for 2 minutes.",
    "KiCad: design a small PCB for the DHT22 + OLED module and export Gerbers."
  ],
  projects: ["Smart classroom energy monitor (current sensor + dashboard)", "Plant watering system with soil-moisture sensor", "Lab air-quality monitor with alerts", "RFID-based lab equipment issue register"],
  rules: ["Never connect mains (230 V AC) circuits — use only 5 V / 3.3 V low-voltage modules in the lab.", "Disconnect power before changing wiring.", "Change default passwords on Pi, routers and dashboards; never expose an MQTT broker to the internet without authentication.", "Return components to the right box and log what you used."]
},

cloud: {
  icon: "☁️", title: "Cloud, DevOps & Software Engineering", short: "Cloud",
  intro: "Learn how real software is built, shipped and run — Linux servers, Git, containers, CI/CD pipelines, Kubernetes and the cloud.",
  outcomes: ["Administer a Linux server over SSH", "Use Git and GitHub like a team", "Containerise an app with Docker and Docker Compose", "Build a CI/CD pipeline that tests and builds on every push", "Deploy and scale an app on Kubernetes", "Build and deploy a full-stack web app with a REST API"],
  modules: [
    ["Linux server administration", "Ubuntu Server, SSH keys, users, permissions, systemd, logs", "Set up a server VM and host a web page with Nginx"],
    ["Git & GitHub", "commit, branch, merge, pull request, .gitignore, README", "Team repo with branches and reviewed pull requests"],
    ["Virtualisation", "VirtualBox, Proxmox VE, snapshots, templates", "Create a VM template and clone it"],
    ["Docker & containers", "Images, containers, Dockerfile, volumes, ports", "Containerise a Node.js app (demo session)"],
    ["Docker Compose & Nginx", "Multi-container apps, reverse proxy, environment variables", "App + Nginx + database with one command"],
    ["CI/CD automation", "GitHub Actions, Jenkins pipelines, tests, build artefacts", "Pipeline: test → build image on every push"],
    ["Kubernetes fundamentals", "Pods, Deployments, Services, scaling, k3s / minikube", "Deploy the app with 3 replicas"],
    ["Cloud fundamentals", "AWS / Azure / Google Cloud: compute, storage, IAM, regions, billing safety", "Launch a VM in a student account and host the app"],
    ["Full-stack & REST APIs", "React (Vite), Node.js/Express, REST, JSON, Postman", "Notice board app with a REST API"]
  ],
  tools: [
    { name: "Ubuntu Server", use: "Linux server administration", lic: "Open source", steps: ["Download the LTS ISO from ubuntu.com/download/server.", "Install in VirtualBox (2 CPU, 2–4 GB RAM, 20 GB disk); tick 'Install OpenSSH server'.", "Find the IP with ip a and connect from your PC with ssh."], cmd: "ip a\nssh student@192.168.56.10\nsudo apt update && sudo apt upgrade -y" },
    { name: "VirtualBox", use: "Desktop virtualisation", lic: "Open source (base package)", steps: ["Install from virtualbox.org.", "New → name, ISO, RAM, disk.", "Use NAT for internet, Host-only for lab-only networks; take snapshots before big changes."] },
    { name: "Proxmox VE", use: "Open-source virtualisation server for the whole lab", lic: "Open source", steps: ["Install the ISO on a dedicated lab server.", "Open https://<server-ip>:8006.", "Create one VM, convert it to a Template, then give each team a Linked Clone."] },
    { name: "Docker", use: "Containerisation", lic: "Open source (Docker Engine)", steps: ["Install Docker Engine with the official script.", "Add yourself to the docker group, then log out and in.", "Test with hello-world."], cmd: "curl -fsSL https://get.docker.com | sh\nsudo usermod -aG docker $USER\n# log out and back in, then:\ndocker run hello-world" },
    { name: "Kubernetes (k3s)", use: "Container orchestration", lic: "Open source", steps: ["k3s is a lightweight Kubernetes — ideal for lab VMs.", "Install, then check the node is Ready.", "Deploy an app and scale it."], cmd: "curl -sfL https://get.k3s.io | sh -\nsudo k3s kubectl get nodes\nsudo k3s kubectl create deployment web --image=nginx --replicas=3\nsudo k3s kubectl expose deployment web --port=80 --type=NodePort\nsudo k3s kubectl get pods,svc" },
    { name: "Jenkins", use: "CI/CD automation", lic: "Open source", steps: ["Run Jenkins LTS in Docker and open localhost:8080.", "Unlock with the initial admin password (command below).", "Install suggested plugins → New Item → Pipeline → point it at a Jenkinsfile in your repo."], cmd: "docker run -d -p 8080:8080 -p 50000:50000 -v jenkins_home:/var/jenkins_home \\\n  --name jenkins jenkins/jenkins:lts\ndocker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword" },
    { name: "Git", use: "Version control", lic: "Open source", steps: ["Install and set your name/email once.", "init → add → commit; branch for every feature.", "Push to GitHub/GitLab and open a pull request."], cmd: "sudo apt install git\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\"\ngit init && git add . && git commit -m \"First commit\"" },
    { name: "GitLab Community Edition", use: "Self-hosted Git + CI/CD for the lab", lic: "Open source", steps: ["Install on a server with plenty of RAM (plan for 8 GB) using the Omnibus package from about.gitlab.com/install.", "Create a group per batch and a project per team.", "Use .gitlab-ci.yml with a GitLab Runner for pipelines."] },
    { name: "Visual Studio Code", use: "Code editing and development", lic: "Free (open-source core)", steps: ["Install from code.visualstudio.com.", "Add extensions: Docker, Remote – SSH, GitLens, ESLint.", "Use Remote – SSH to edit files directly on the lab server."] },
    { name: "Node.js", use: "Backend development runtime", lic: "Open source", steps: ["Install the LTS version from nodejs.org (or with nvm).", "Check versions.", "Create a project with npm init and add packages."], cmd: "node -v && npm -v\nmkdir api && cd api && npm init -y && npm install express" },
    { name: "React (with Vite)", use: "Frontend user-interface development", lic: "Open source", steps: ["Create a new app with Vite.", "Run the dev server on localhost:5173.", "Build for production with npm run build."], cmd: "npm create vite@latest notice-board -- --template react\ncd notice-board && npm install && npm run dev" },
    { name: "Nginx", use: "Web server and reverse proxy", lic: "Open source", steps: ["Install and open http://<server-ip>.", "Put static sites in /var/www/; add a site in /etc/nginx/sites-available/.", "Use proxy_pass to send /api to a Node.js app; test config before reload."], cmd: "sudo apt install nginx\nsudo nginx -t && sudo systemctl reload nginx\n# inside a server { } block:\nlocation /api/ { proxy_pass http://127.0.0.1:3000/; }" },
    { name: "Postman", use: "API testing", lic: "Free tier (not fully open source)", steps: ["Install the app from postman.com.", "Create a Collection; add GET/POST requests to your API.", "Add tests (status code 200) and run the collection."] },
    { name: "GitHub Actions", use: "CI/CD built into GitHub", lic: "Free for public repos", extra: true, steps: ["Create .github/workflows/ci.yml in the repo.", "Define on: push and the job steps (checkout, setup-node, test, build).", "Watch runs in the repo's Actions tab."] },
    { name: "Docker Compose", use: "Run multi-container apps", lic: "Open source", extra: true, steps: ["Comes with Docker Engine (docker compose).", "Describe services in compose.yaml.", "Start everything with one command."], cmd: "docker compose up -d\ndocker compose ps\ndocker compose logs -f\ndocker compose down" },
    { name: "Ansible", use: "Configure many servers automatically", lic: "Open source", extra: true, steps: ["Install on your control PC.", "List servers in an inventory file.", "Run a ping, then a playbook that installs Nginx on all lab VMs."], cmd: "sudo apt install ansible\nansible all -i inventory.ini -m ping" },
    { name: "OpenTofu", use: "Infrastructure as Code (open-source Terraform fork)", lic: "Open source", extra: true, steps: ["Install from opentofu.org.", "Describe cloud resources in .tf files.", "tofu init → tofu plan → tofu apply; always tofu destroy after the lab to avoid bills."] },
    { name: "Prometheus + Grafana", use: "Monitoring and dashboards", lic: "Open source", extra: true, steps: ["Run both in Docker Compose with node_exporter.", "Prometheus scrapes metrics; Grafana shows CPU, RAM, disk panels.", "Add an alert for high CPU."] },
    { name: "Portainer CE", use: "Web UI to manage Docker", lic: "Open source", extra: true, steps: ["Run Portainer CE as a container (see docs.portainer.io).", "Open its web UI and connect the local Docker environment.", "See containers, logs and stacks visually."] },
    { name: "Student cloud credits", use: "Real cloud practice without a credit card", lic: "Free programmes", extra: true, steps: ["Azure for Students: free credit for verified students.", "AWS Educate / AWS Academy (the college can join as an institution).", "Google Cloud Skills Boost labs.", "Always set a budget alert and delete resources after class."] }
  ],
  exercises: [
    "Ubuntu Server VM: create users, set SSH-key login, host a page with Nginx.",
    "Git team workflow: each member adds a feature on a branch and merges via pull request.",
    "DEMO SESSION: containerise a Node.js app and add a CI pipeline (see the full demo).",
    "Docker Compose: Node.js API + Nginx reverse proxy + PostgreSQL.",
    "Jenkins pipeline: checkout → npm test → docker build, from a Jenkinsfile.",
    "Kubernetes (k3s): deploy your image with 3 replicas, scale to 5, roll out a new version.",
    "React + Express: a notice-board app with GET/POST REST APIs tested in Postman.",
    "Monitoring: Prometheus + Grafana dashboard for the lab server.",
    "Cloud: launch a small VM with student credits, deploy the app, then delete everything."
  ],
  projects: ["Department notice-board web app with CI/CD", "Lab equipment booking system (React + Node + database)", "Auto-deploy the department website from GitHub (like this site on Vercel)", "Self-hosted Git + CI for juniors using GitLab CE or Gitea"],
  rules: ["Never commit passwords, API keys or .env files to Git.", "Set a budget alert on every cloud account and delete resources after the lab.", "Use your own VM/namespace — don't change other teams' servers.", "Every task must have a README explaining how to run it."]
}
};
