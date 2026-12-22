/* Cloud · Unit 3 — Virtualisation & containers. Docker commands shown run:false. 3.3 links the existing demo session page. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 3.1 VMs vs containers
  LK.add("cloud", 2, 0, {
    hero: { icon: "📦", color: C.b, line: "Why containers changed software: lightweight, fast, portable boxes that run the same everywhere. Learn how they differ from VMs.",
      learn: ["What virtualisation is", "Virtual machines (VMs)", "Containers", "Shared kernel vs full OS", "'Works on my machine' solved", "When to use which"] },
    tools: ["VirtualBox", "Docker Engine"],
    explain: [
      "<b>Virtualisation</b> lets one physical computer run many isolated environments. There are two main kinds: virtual machines and containers.",
      "A <b>virtual machine (VM)</b> emulates a whole computer, including its <b>own full operating system</b>. It's strongly isolated but <b>heavy</b> — gigabytes of disk, minutes to boot (this is what VirtualBox runs in the IoT/Cyber labs).",
      "A <b>container</b> packages just your app and its dependencies, and <b>shares the host's kernel</b>. It's <b>tiny and fast</b> — megabytes, starts in seconds. <b>Docker</b> is the most popular container tool.",
      "Containers solve <b>'but it works on my machine'</b>: the container carries the exact same libraries and settings everywhere, so it runs identically on your laptop, a teammate's PC, and the server.",
      "Rule of thumb: use <b>VMs</b> when you need a full, different OS or the strongest isolation; use <b>containers</b> for packaging and running apps — which is most of modern cloud and DevOps."
    ],
    concepts: cards([
      ["🖥️", "Virtualisation", "Many environments on one machine.", "b"],
      ["📀", "VM", "Emulates a whole computer + OS.", "o"],
      ["📦", "Container", "App + deps, shares the kernel.", "g"],
      ["⚙️", "Kernel", "Core of the OS, shared by containers.", "t"],
      ["🪶", "Lightweight", "MBs, seconds to start.", "y"],
      ["🏋️", "Heavy", "VMs: GBs, minutes.", "r"],
      ["🎯", "Portable", "Runs the same everywhere.", "p"],
      ["🐳", "Docker", "The popular container tool.", "k"]
    ]),
    visuals: [
      { title: "📀 VM vs 📦 container (the stack)", html: vs(
        { title: "Virtual machine", icon: "📀", color: C.o, points: ["App", "+ libraries", "+ a FULL guest OS", "on a hypervisor", "= heavy (GBs, slow boot)"] },
        { title: "Container", icon: "📦", color: C.g, points: ["App", "+ libraries", "shares the host kernel", "on the container engine", "= light (MBs, seconds)"] }) },
      { title: "📊 Rough comparison", html: stats([["GBs", "VM size", "r"], ["MBs", "container size", "g"], ["minutes", "VM boot", "o"], ["seconds", "container start", "t"]]) },
      { title: "🎯 'Works on my machine' — solved", html: flow([["💻", "same image", "b"], ["🧑‍💻", "your laptop", "g"], ["👥", "teammate's PC", "g"], ["🖥️", "the server", "g"]]), caption: "One image runs identically everywhere — no more environment surprises." },
      { after: "steps", title: "🎮 VM or container?", html: game("classify", { title: "Which fits best?", options: ["VM", "Container"],
        items: [["Package a Node.js API to run anywhere", "Container"], ["Run a full different OS (e.g. Windows on Linux)", "VM"], ["Start 20 copies of a web app in seconds", "Container"], ["Strongest isolation for untrusted code", "VM"], ["Ship the same app to laptop and server", "Container"]] }) }
    ],
    facts: ["Docker launched in 2013 and made containers mainstream; the idea (Linux cgroups/namespaces) existed before but was hard to use.",
      "Because containers share the host kernel, a Linux container needs a Linux kernel — on Windows/Mac, Docker runs a tiny Linux VM underneath.",
      "A container image is built in layers, so common parts are shared and downloads are small."],
    terms: [["Virtualisation", "isolated environments", "🖥️"], ["Hypervisor", "runs VMs", "🧰"], ["VM", "virtual machine", "📀"], ["Guest OS", "the VM's own OS", "💿"],
      ["Container", "lightweight app box", "📦"], ["Kernel", "OS core", "⚙️"], ["Image", "container template", "🧊"], ["Isolation", "keeping things separate", "🧱"], ["Portability", "runs anywhere", "🎯"]],
    steps: [
      { do: "Recall the VMs you've used (VirtualBox in the Cyber/IoT labs) — note how long they take to boot and their size.", see: "GB-sized disks, minute-long boots." },
      { do: "Install <b>Docker Engine</b> on your Linux (or Docker Desktop).", cmd: "curl -fsSL https://get.docker.com | sudo sh\nsudo usermod -aG docker $USER   # then log out/in", see: "docker --version works without sudo." },
      { do: "Run your first container and see how fast it is.", cmd: "docker run hello-world", see: "A welcome message in a second or two." },
      { do: "Run a tiny Linux container interactively.", cmd: "docker run -it --rm alpine sh", see: "A shell inside a ~5 MB Linux — starts instantly." },
      { do: "Inside it, note it shares your kernel.", cmd: "uname -r\nexit", see: "The kernel version matches your host." },
      { do: "List images and note their small sizes.", cmd: "docker images", see: "alpine ~5 MB, hello-world tiny — vs GBs for a VM." }
    ],
    example: { run: false, outputLabel: "How fast and small", title: "A container starts in seconds", code: "docker run -it --rm alpine sh\n# inside the container:\ncat /etc/os-release | head -1\nuname -r\nexit\ndocker images",
      output: "/ # cat /etc/os-release | head -1\nNAME=\"Alpine Linux\"\n/ # uname -r\n6.x-...        (same kernel as the host — shared!)\n/ # exit\nREPOSITORY   TAG      SIZE\nalpine       latest   ~5MB\nhello-world  latest   ~10kB",
      note: "A whole Linux userland in ~5 MB, starting instantly, sharing the host kernel. A VM doing the same would be gigabytes and boot for a minute." },
    mistakes: [["docker needs sudo every time", "Add your user to the docker group and log out/in."],
      ["Expecting a container to be a full VM", "It shares the kernel and has no init/desktop — it runs one main process."],
      ["Confusing image and container", "Image = template (on disk); container = a running instance of it."],
      ["Running untrusted code in a container for isolation", "Containers are lighter isolation than VMs — use a VM for strong isolation."]],
    practice: "Install Docker and run three containers (hello-world, alpine, and nginx). Compare their sizes with <code>docker images</code> and note how fast each starts versus booting a VirtualBox VM. Write 3 lines on when you'd pick a VM over a container.",
    quiz: [
      { q: "A container differs from a VM because it…", o: ["Has its own full OS", "Shares the host kernel (lightweight)", "Is always bigger", "Needs no app"], a: 1, why: "Shared kernel = light." },
      { q: "Containers solve…", o: ["Slow internet", "'Works on my machine' — same env everywhere", "Weak passwords", "Firewalls"], a: 1, why: "Portability." },
      { q: "An image is…", o: ["A running container", "The packaged template", "A VM", "A kernel"], a: 1, why: "Container = running image." },
      { q: "Which is heavier?", o: ["Container", "VM (GBs, minutes)", "They're equal", "Neither"], a: 1, why: "Full OS per VM." },
      { q: "The popular container tool is…", o: ["VirtualBox", "Docker", "Nmap", "Grafana"], a: 1, why: "Docker." }
    ],
    links: [["Docker — Get started", "https://docs.docker.com/get-started/"], ["Docker — Install Engine", "https://docs.docker.com/engine/install/"], ["Docker — What is a container?", "https://www.docker.com/resources/what-container/"]]
  });

  // 3.2 Docker essentials
  LK.add("cloud", 2, 1, {
    hero: { icon: "🐳", color: C.t, line: "Build, run and share apps in containers: images, the Dockerfile, ports, volumes and the commands you'll use daily.",
      learn: ["Images vs containers", "Pulling & running", "Ports (-p) and volumes (-v)", "Writing a Dockerfile", "Building an image", "Docker Hub"] },
    tools: ["Docker Engine"],
    explain: [
      "An <b>image</b> is a read-only template (e.g. <code>nginx</code>, <code>node</code>); a <b>container</b> is a running copy of an image. You <code>docker pull</code> images and <code>docker run</code> containers from them.",
      "To reach a container's service from your machine, <b>publish a port</b>: <code>docker run -p 8080:80 nginx</code> maps host 8080 → container 80. Then open http://localhost:8080.",
      "Containers are disposable, so to keep data use a <b>volume</b>: <code>-v mydata:/var/lib/... </code>. Without it, data is lost when the container is removed.",
      "You package your own app with a <b>Dockerfile</b> — a recipe: start FROM a base image, COPY your files, RUN install steps, set the CMD to start it. Then <code>docker build -t myapp .</code> creates your image.",
      "Share images via <b>Docker Hub</b> (or GitHub's registry): <code>docker push</code> uploads, <code>docker pull</code> downloads. That's how the same image reaches the server in your pipeline (Unit 5)."
    ],
    concepts: cards([
      ["🧊", "Image", "Read-only template.", "b"],
      ["📦", "Container", "A running image.", "g"],
      ["⬇️", "pull / run", "Get image / start container.", "o"],
      ["🔌", "-p port", "Publish a port to the host.", "t"],
      ["💾", "-v volume", "Persist data outside the container.", "p"],
      ["📜", "Dockerfile", "Recipe to build an image.", "y"],
      ["🔨", "build", "Create your own image.", "r"],
      ["☁️", "Docker Hub", "Share images.", "k"]
    ]),
    visuals: [
      { title: "🛣️ Build and run your app", html: flow([["📜", "write Dockerfile", "y"], ["🔨", "docker build -t myapp .", "r"], ["📦", "docker run -p 3000:3000 myapp", "g"], ["🌐", "open localhost:3000", "b"]]) },
      { title: "📜 A Node.js Dockerfile", html: out("Dockerfile", "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]") },
      { title: "🧰 Daily Docker commands", html: cheat([["docker ps", "running containers", "b"], ["docker images", "images on disk", "o"], ["docker run -p 8080:80 nginx", "run + publish a port", "g"], ["docker run -v data:/data ...", "keep data in a volume", "p"], ["docker build -t myapp .", "build your image", "r"], ["docker logs <id>", "see a container's output", "t"]]) },
      { after: "steps", title: "🎮 Dockerfile instruction?", html: game("classify", { title: "What does each line do?", options: ["Base image", "Copy files", "Run at build", "Start command"],
        items: [["FROM node:20-alpine", "Base image"], ["COPY . .", "Copy files"], ["RUN npm ci", "Run at build"], ["CMD [\"node\",\"server.js\"]", "Start command"]] }) }
    ],
    facts: ["Images are built in cached <b>layers</b> — if only your code changed, Docker reuses the earlier layers and rebuilds fast.",
      "Alpine-based images are tiny (a few MB), which makes them popular for small, fast containers.",
      "EXPOSE documents the port; you still need -p to actually publish it to your host."],
    terms: [["Image", "template", "🧊"], ["Container", "running image", "📦"], ["pull/push", "download/upload image", "🔄"], ["port mapping", "-p host:container", "🔌"],
      ["volume", "persistent storage", "💾"], ["Dockerfile", "build recipe", "📜"], ["layer", "a build step, cached", "🥞"], ["tag", "image name:version", "🏷️"], ["registry", "where images live (Hub)", "☁️"]],
    steps: [
      { do: "Run Nginx and publish a port.", cmd: "docker run -d -p 8080:80 --name web nginx", see: "http://localhost:8080 shows the Nginx welcome page." },
      { do: "See it running and read its logs.", cmd: "docker ps\ndocker logs web", see: "The container listed; access logs as you refresh the page." },
      { do: "Write a <b>Dockerfile</b> for a tiny Node app (see example) in a project folder.", see: "A Dockerfile next to server.js." },
      { do: "Build your image.", cmd: "docker build -t myapp .", see: "Steps run FROM → COPY → RUN → ... → 'naming to myapp'." },
      { do: "Run your image and test it.", cmd: "docker run -d -p 3000:3000 myapp", see: "Your app responds on localhost:3000." },
      { do: "(Optional) Log in to Docker Hub and push your image.", cmd: "docker tag myapp <user>/myapp\ndocker push <user>/myapp", see: "The image appears in your Docker Hub." }
    ],
    example: { run: false, outputLabel: "Build + run", title: "Building and running your own image", code: "docker build -t myapp .\ndocker run -d -p 3000:3000 --name myapp myapp\ndocker ps",
      output: "[+] Building 12.3s\n => => naming to docker.io/library/myapp\nCONTAINER ID   IMAGE   PORTS                    NAMES\na1b2c3d4e5f6   myapp   0.0.0.0:3000->3000/tcp   myapp",
      note: "FROM a base, COPY your code, CMD to start — build once, run anywhere. The PORTS column shows host 3000 mapped into the container." },
    mistakes: [["Can't reach the app in a browser", "You forgot -p host:container, or the app listens on the wrong port."],
      ["Data lost on restart", "Use a -v volume for anything you need to keep."],
      ["Huge, slow builds", "Order the Dockerfile so dependencies install before copying code (layer caching); use a small base like alpine."],
      ["COPY . . includes junk/secrets", "Add a .dockerignore (like .gitignore) to keep them out of the image."]],
    practice: "Containerise a small app of your own (Node or Python): write a Dockerfile, build it, run it with a published port, and confirm it works in the browser. Add a <code>.dockerignore</code>, and use a <b>volume</b> so some data survives removing the container.",
    quiz: [
      { q: "An image vs a container:", o: ["Same thing", "Image = template, container = running instance", "Container = template", "Both are VMs"], a: 1, why: "Run an image → container." },
      { q: "-p 8080:80 means…", o: ["80 on host → 8080 in container", "host 8080 → container 80", "Two containers", "Nothing"], a: 1, why: "host:container." },
      { q: "To keep data you use a…", o: ["Port", "Volume (-v)", "Tag", "Layer"], a: 1, why: "Volumes persist data." },
      { q: "A Dockerfile's CMD sets…", o: ["The base image", "The command run when the container starts", "The port only", "The volume"], a: 1, why: "Start command." },
      { q: "You share images via…", o: ["Email", "Docker Hub / a registry", "FTP", "A VM"], a: 1, why: "push/pull." }
    ],
    links: [["Docker — Build & run an image", "https://docs.docker.com/get-started/workshop/02_our_app/"], ["Docker — Dockerfile reference", "https://docs.docker.com/reference/dockerfile/"], ["Docker Hub", "https://hub.docker.com/"]]
  });

  // 3.3 Demo session: Code → Container → Pipeline
  LK.add("cloud", 2, 2, {
    hero: { icon: "🚀", color: C.p, line: "The full guided session: write a Node.js API with tests, containerise it with Docker, push to GitHub, and add a CI pipeline.",
      learn: ["The end-to-end flow", "Node API + tests", "Dockerising it", "Push to GitHub", "GitHub Actions pipeline", "How it all fits together"] },
    tools: ["Docker Engine", "Git", "GitHub Actions", "Node.js + Express"],
    explain: [
      "This lesson ties the lab together in one hands-on session. You build a small <b>Node.js + Express</b> API, write a <b>test</b>, package it as a <b>Docker image</b>, push the code to <b>GitHub</b>, and set up a <b>GitHub Actions</b> pipeline that tests and builds it on every push.",
      "This is the real <b>Code → Container → Pipeline</b> workflow used in industry: write code with tests → containerise so it runs anywhere → automate testing and building so quality is checked every time.",
      "The full step-by-step (Parts A–E) is on the dedicated <b>demo session page</b> — open it and follow along. It has all the code, commands and expected output.",
      "By the end you'll have a GitHub repo where every push automatically runs your tests and builds your Docker image — the foundation of CI/CD (Unit 5) and deployment (Unit 9).",
      "Keep this project — you'll extend it with Compose/Nginx (Unit 4), a pipeline (Unit 5), and finally ship it (Unit 9)."
    ],
    concepts: cards([
      ["🧑‍💻", "Node API", "A small Express web API.", "g"],
      ["🧪", "Tests", "Prove the code works.", "t"],
      ["📦", "Docker image", "Package it to run anywhere.", "b"],
      ["☁️", "GitHub", "Host the code + run CI.", "o"],
      ["⚙️", "GitHub Actions", "Automated test + build.", "p"],
      ["🔁", "Code→Container→Pipeline", "The whole flow.", "y"],
      ["🧩", "Builds on earlier units", "Git + Docker.", "k"],
      ["🚀", "Foundation to ship", "Leads to CI/CD + deploy.", "r"]
    ]),
    visuals: [
      { title: "🛣️ Code → Container → Pipeline", html: flow([["🧑‍💻", "A. Node API + tests", "g"], ["📦", "B. Dockerise", "b"], ["☁️", "C. Push to GitHub", "o"], ["⚙️", "D. GitHub Actions", "p"], ["✅", "E. Green build", "t"]]) },
      { title: "🧩 What each earlier unit contributed", html: layers([["Unit 2 — Git & GitHub", "version control + remote", "o"], ["Unit 3.1–3.2 — Docker", "images, Dockerfile, run", "b"], ["This session", "joins them into one workflow", "g"], ["Next: Units 4, 5, 9", "Compose, CI/CD, shipping", "p"]]) },
      { title: "⚙️ The pipeline, in words", html: cheat([["on: push", "run on every push", "o"], ["npm ci", "install dependencies", "b"], ["npm test", "run the tests (must pass)", "t"], ["docker build", "build the image", "g"], ["(later) push image", "ready to deploy", "p"]]) },
      { after: "steps", title: "🎮 Order the session", html: game("order", { title: "Code → Container → Pipeline", steps: ["Write the Node/Express API", "Add a test and make it pass", "Write a Dockerfile and build the image", "Push the repo to GitHub", "Add a GitHub Actions workflow", "See the pipeline go green on push"] }) }
    ],
    facts: ["This exact pattern — tested code, containerised, with an automated pipeline — is what most software teams use every day.",
      "Running tests automatically on every push catches bugs before they reach the server.",
      "Once the image builds in CI, deploying it (Unit 9) is a small final step."],
    terms: [["Express", "Node web framework", "🧑‍💻"], ["unit test", "checks one piece of code", "🧪"], ["Dockerfile", "image recipe", "📜"], ["CI", "continuous integration", "⚙️"],
      ["workflow", "the Actions YAML", "📄"], ["job/step", "parts of a workflow", "🧱"], ["artifact", "build output", "📦"], ["green build", "all checks passed", "✅"], ["pipeline", "automated stages", "🔁"]],
    steps: [
      { do: "Open the full demo session page (link below) and keep it beside you.", see: "Parts A–E with all code and commands." },
      { do: "<b>Part A:</b> create the Node/Express API and run it locally.", see: "An endpoint responding on localhost." },
      { do: "<b>Part B:</b> add a test and make it pass; then write the Dockerfile and build.", see: "Tests green; a built image." },
      { do: "<b>Part C:</b> push the repo to GitHub (branch + PR, from Unit 2).", see: "Your code on GitHub." },
      { do: "<b>Part D:</b> add the GitHub Actions workflow (.github/workflows/ci.yml).", see: "Actions runs on your push." },
      { do: "<b>Part E:</b> watch the pipeline run tests and build the image — aim for a green tick.", see: "A passing CI run on the repo." }
    ],
    example: { run: false, outputLabel: "GitHub Actions run", title: "The pipeline going green", code: "# .github/workflows/ci.yml (simplified)\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20 }\n      - run: npm ci\n      - run: npm test\n      - run: docker build -t myapp .",
      output: "✓ checkout\n✓ setup-node\n✓ npm ci        (installed dependencies)\n✓ npm test      (3 passing)\n✓ docker build  (image built)\nAll checks have passed",
      note: "Every push now runs your tests and builds your image automatically. This is the backbone of Unit 5 (CI/CD) and Unit 9 (shipping)." },
    mistakes: [["Pipeline fails at npm test", "Fix the failing test (or the code) — that's CI doing its job."],
      ["docker build fails in CI", "It must build the same way locally; check the Dockerfile and .dockerignore."],
      ["Secrets in the workflow", "Use GitHub Actions secrets, never hard-code them in the YAML."],
      ["Skipping the tests", "The whole point is automatic checks — keep at least one real test."]],
    practice: "Complete the full demo session (Parts A–E) so you have a GitHub repo whose Actions pipeline runs tests and builds a Docker image on every push. Then add one more test and watch the pipeline run again.",
    quiz: [
      { q: "The session's workflow is…", o: ["Design → print", "Code → Container → Pipeline", "Scan → exploit", "Read → write"], a: 1, why: "The DevOps flow." },
      { q: "The container image is built from a…", o: ["README", "Dockerfile", ".gitignore", "LICENSE"], a: 1, why: "The recipe." },
      { q: "GitHub Actions runs…", o: ["Only on Fridays", "On every push (as configured)", "Never", "Only locally"], a: 1, why: "on: push." },
      { q: "A 'green build' means…", o: ["It failed", "All checks passed", "It's deploying", "No tests"], a: 1, why: "Tests + build OK." },
      { q: "This session is the foundation for…", o: ["Nothing", "CI/CD and shipping (Units 5 & 9)", "The Cyber lab", "Photoshop"], a: 1, why: "Leads to deployment." }
    ],
    links: [["Open the full demo session (Parts A–E)", "../fablab/demo-cloud.html"], ["GitHub Actions — Quickstart", "https://docs.github.com/en/actions/quickstart"], ["Express — Getting started", "https://expressjs.com/en/starter/installing.html"]]
  });
})();
