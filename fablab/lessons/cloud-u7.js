/* Cloud · Unit 7 — Infrastructure as Code & automation. Idempotency demo in 7.1 run and output copied. Ansible/OpenTofu/restic shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 7.1 Ansible
  LK.add("cloud", 6, 0, {
    hero: { icon: "📋", color: C.r, line: "Set up 1 server or 100 the same way, from one file. Ansible runs your playbook over SSH — no agent to install.",
      learn: ["Configuration management", "Inventory & playbooks", "Tasks & modules", "Idempotency (the key idea)", "Agentless over SSH", "changed vs ok"] },
    tools: ["Ansible", "Ubuntu Server"],
    explain: [
      "Setting up servers by hand doesn't scale and drifts out of sync. <b>Ansible</b> is <b>configuration management</b>: you describe the desired setup once, and it applies it to many servers, identically.",
      "You list the machines in an <b>inventory</b>, and write a <b>playbook</b> (YAML) of <b>tasks</b>. Each task uses a <b>module</b> (apt, copy, service, user…) to reach a desired state.",
      "The key idea is <b>idempotency</b>: running the playbook again changes <b>nothing</b> if the system is already correct. A task reports <b>changed</b> only when it actually changed something, otherwise <b>ok</b>. So it's safe to re-run any time.",
      "Ansible is <b>agentless</b>: it connects over plain <b>SSH</b> (which you secured in Unit 1) and needs only Python on the target — nothing to install on every server.",
      "Result: one command configures a whole fleet the same way, and you can keep the playbook in Git (infrastructure as code). The example below shows the idempotency logic — changed on the first run, ok on the second."
    ],
    concepts: cards([
      ["📋", "Ansible", "Configure many servers from one file.", "r"],
      ["🗒️", "Inventory", "The list of target machines.", "b"],
      ["📖", "Playbook", "YAML of tasks to apply.", "o"],
      ["🧩", "Module", "apt, copy, service, user…", "p"],
      ["🔁", "Idempotent", "Re-running changes nothing.", "g"],
      ["📡", "Agentless", "Works over SSH, no agent.", "t"],
      ["🟡", "changed", "A task actually changed something.", "y"],
      ["🟢", "ok", "Already in the desired state.", "k"]
    ]),
    visuals: [
      { title: "🛣️ One playbook → many servers", html: flow([["📖", "playbook.yml", "o"], ["🗒️", "inventory (hosts)", "b"], ["📡", "SSH to each", "t"], ["🧩", "apply tasks", "p"], ["🟢", "all in desired state", "g"]]) },
      { title: "📖 A small playbook", html: out("site.yml", "- hosts: webservers\n  become: true\n  tasks:\n    - name: Install nginx\n      apt: { name: nginx, state: present, update_cache: true }\n    - name: Deploy config\n      copy: { src: nginx.conf, dest: /etc/nginx/nginx.conf }\n    - name: Ensure nginx is running\n      service: { name: nginx, state: started, enabled: true }") },
      { title: "🔁 Idempotency: run it twice", html: vs(
        { title: "First run", icon: "🟡", color: C.y, points: ["Install nginx -> changed", "Deploy config -> changed", "Start service -> changed", "It did the work"] },
        { title: "Second run", icon: "🟢", color: C.g, points: ["Install nginx -> ok", "Deploy config -> ok", "Start service -> ok", "Nothing to do — safe"] }) },
      { after: "steps", title: "🎮 changed or ok?", html: game("classify", { title: "What will the task report?", options: ["changed", "ok"],
        items: [["Install nginx when it's missing", "changed"], ["Install nginx when it's already installed", "ok"], ["Start a service that's already running", "ok"], ["Copy a config that differs from the target", "changed"], ["Copy a config identical to the target", "ok"]] }) }
    ],
    facts: ["Ansible was created in 2012 and is popular partly because it's agentless — if you can SSH in, you can manage it.",
      "Idempotency is why you can run a playbook on a schedule to keep servers from drifting out of their intended state.",
      "Ansible 'roles' let you package and share reusable setups (e.g. a 'web server' role)."],
    terms: [["Ansible", "config management tool", "📋"], ["inventory", "list of hosts", "🗒️"], ["playbook", "YAML of tasks", "📖"], ["task", "one step", "✔️"],
      ["module", "apt/copy/service/user", "🧩"], ["idempotent", "safe to re-run", "🔁"], ["agentless", "no agent needed", "📡"], ["become", "run with sudo", "🛡️"], ["role", "reusable bundle", "📦"]],
    steps: [
      { do: "Install Ansible on your control machine (your PC or a server).", cmd: "sudo apt install -y ansible", see: "ansible --version works." },
      { do: "Create an <b>inventory</b> listing a target server you can SSH to.", cmd: "echo -e '[webservers]\\n192.168.56.30' > inventory.ini", see: "A hosts file." },
      { do: "Test connectivity with the ping module.", cmd: "ansible -i inventory.ini webservers -m ping", see: "'pong' from the server." },
      { do: "Write the <b>playbook</b> (see example) to install and run nginx.", see: "A site.yml of tasks." },
      { do: "Run it.", cmd: "ansible-playbook -i inventory.ini site.yml", see: "Tasks report <b>changed</b> (first time)." },
      { do: "Run it <b>again</b> and watch idempotency.", cmd: "ansible-playbook -i inventory.ini site.yml", see: "All tasks report <b>ok</b> — nothing changed." }
    ],
    example: { outputLabel: "Output (verified) — the idempotency idea", title: "changed on the first run, ok on the second", code: "state = {'nginx_installed': False, 'config': '', 'service': 'stopped'}\n\ndef ensure(key, desired):\n    if state[key] == desired:\n        return 'ok'              # already correct -> no change\n    state[key] = desired\n    return 'changed'             # had to change it\n\ntasks = [('nginx_installed', True), ('config', 'server{...}'), ('service', 'running')]\nprint('First run:')\nfor key, want in tasks:\n    print(f'  {key:16} -> {ensure(key, want)}')\nprint('Second run (nothing to do):')\nfor key, want in tasks:\n    print(f'  {key:16} -> {ensure(key, want)}')",
      output: "First run:\n  nginx_installed  -> changed\n  config           -> changed\n  service          -> changed\nSecond run (nothing to do):\n  nginx_installed  -> ok\n  config           -> ok\n  service          -> ok",
      note: "Each task checks first and only acts if needed. That's idempotency — exactly how Ansible decides 'changed' vs 'ok', making playbooks safe to run again and again." },
    mistakes: [["'unreachable' hosts", "Ansible needs SSH access (keys from Unit 1) and Python on the target."],
      ["Needs sudo", "Add become: true for tasks that require admin rights."],
      ["Task always reports changed", "Use the right module (e.g. apt with state: present), not raw shell commands that can't tell."],
      ["Hard-coded secrets in the playbook", "Use Ansible Vault for sensitive values."]],
    practice: "Write a playbook that, on a target server, creates a user, installs two packages, and ensures a service is running. Run it twice and show the second run is all <b>ok</b>. Add a second host to the inventory and apply to both at once.",
    quiz: [
      { q: "Ansible is used for…", o: ["Writing web pages", "Configuring servers from one description", "Scanning ports", "Drawing diagrams"], a: 1, why: "Configuration management." },
      { q: "Idempotent means…", o: ["Runs only once", "Re-running changes nothing if already correct", "Always changes everything", "Needs an agent"], a: 1, why: "Safe to re-run." },
      { q: "Ansible connects using…", o: ["A special agent", "Plain SSH (agentless)", "HTTP only", "USB"], a: 1, why: "If you can SSH, you can manage it." },
      { q: "A playbook is written in…", o: ["Python", "YAML", "HTML", "C++"], a: 1, why: "YAML tasks." },
      { q: "A task reports 'ok' when…", o: ["It failed", "The system was already in the desired state", "It changed something", "It was skipped"], a: 1, why: "No change needed." }
    ],
    links: [["Ansible — Getting started", "https://docs.ansible.com/ansible/latest/getting_started/index.html"], ["Ansible — Playbooks intro", "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html"], ["Ansible — Module index", "https://docs.ansible.com/ansible/latest/collections/index_module.html"]]
  });

  // 7.2 OpenTofu
  LK.add("cloud", 6, 1, {
    hero: { icon: "🏗️", color: C.b, line: "Describe your whole infrastructure in code: servers, networks, databases. 'plan' previews changes before 'apply' makes them.",
      learn: ["Infrastructure as Code (IaC)", "Declarative vs imperative", "OpenTofu (open Terraform)", "Providers & resources", "plan → apply", "State files"] },
    tools: ["OpenTofu"],
    explain: [
      "<b>Infrastructure as Code (IaC)</b> means defining servers, networks and services in <b>text files</b> you keep in Git — not clicking around a web console. Reproducible, reviewable, versioned.",
      "Ansible (7.1) mostly <b>configures existing</b> machines; <b>OpenTofu</b> (a free, open-source fork of Terraform) <b>provisions</b> the infrastructure itself — it creates the servers, databases and networks.",
      "It's <b>declarative</b>: you describe the <b>end state</b> you want (e.g. 'two servers and a database'), and OpenTofu works out the steps to get there. A <b>provider</b> plugin talks to a platform (a cloud, or local tools); <b>resources</b> are the things you declare.",
      "The safe workflow is <b>plan then apply</b>: <code>tofu plan</code> shows exactly what will be <b>created, changed or destroyed</b> before you commit; <code>tofu apply</code> makes it real. This preview prevents nasty surprises.",
      "OpenTofu records what it created in a <b>state file</b> so it knows what exists and can update or tear it down later (<code>tofu destroy</code>). Keep that state safe — it can contain sensitive info."
    ],
    concepts: cards([
      ["🏗️", "IaC", "Infrastructure defined in code.", "b"],
      ["📜", "Declarative", "Describe the end state.", "o"],
      ["🌍", "OpenTofu", "Open-source Terraform.", "g"],
      ["🔌", "Provider", "Plugin for a platform.", "t"],
      ["🧱", "Resource", "A thing you declare.", "p"],
      ["👁️", "plan", "Preview the changes.", "y"],
      ["✅", "apply", "Make it real.", "r"],
      ["🗂️", "State file", "Record of what exists.", "k"]
    ]),
    visuals: [
      { title: "🛣️ plan → apply", html: flow([["✍️", "write .tf files", "o"], ["👁️", "tofu plan (preview)", "y"], ["✅", "tofu apply", "r"], ["🗂️", "state updated", "g"], ["🧹", "tofu destroy (later)", "n"]]) },
      { title: "📜 A resource in OpenTofu", html: out("main.tf", "terraform {\n  required_providers {\n    docker = { source = \"kreuzwerker/docker\" }\n  }\n}\nprovider \"docker\" {}\n\nresource \"docker_image\" \"nginx\" {\n  name = \"nginx:latest\"\n}\nresource \"docker_container\" \"web\" {\n  name  = \"web\"\n  image = docker_image.nginx.image_id\n  ports { internal = 80  external = 8080 }\n}") },
      { title: "⚖️ Ansible vs OpenTofu", html: vs(
        { title: "Ansible", icon: "📋", color: C.r, points: ["Configures existing servers", "Installs & sets things up", "Procedural tasks", "Agentless over SSH"] },
        { title: "OpenTofu", icon: "🏗️", color: C.b, points: ["Provisions the infrastructure", "Creates servers/networks/DBs", "Declarative end state", "plan before apply"] }) },
      { after: "steps", title: "🎮 Provision or configure?", html: game("classify", { title: "Which tool's job?", options: ["OpenTofu (provision)", "Ansible (configure)"],
        items: [["Create 3 cloud servers and a network", "OpenTofu (provision)"], ["Install nginx on existing servers", "Ansible (configure)"], ["Spin up a managed database", "OpenTofu (provision)"], ["Add users and deploy configs", "Ansible (configure)"]] }) }
    ],
    facts: ["OpenTofu was created in 2023 as an open-source fork of Terraform after Terraform's licence changed; it's run by the Linux Foundation.",
      "The 'plan' step is loved because it shows a clear diff — '+ create, ~ change, - destroy' — before anything happens.",
      "Keeping infrastructure in code means a reviewer can approve a change the same way they review application code."],
    terms: [["IaC", "infrastructure as code", "🏗️"], ["declarative", "describe the goal", "📜"], ["OpenTofu", "open Terraform", "🌍"], ["provider", "platform plugin", "🔌"],
      ["resource", "a declared object", "🧱"], ["plan", "preview changes", "👁️"], ["apply", "make changes", "✅"], ["state", "record of reality", "🗂️"], ["destroy", "tear it down", "🧹"]],
    steps: [
      { do: "Install OpenTofu, then create a <b>main.tf</b> (use the Docker provider so you can try it locally — see example).", see: "A .tf file describing an nginx container." },
      { do: "Initialise (downloads the provider).", cmd: "tofu init", see: "'OpenTofu has been successfully initialized!'" },
      { do: "<b>Preview</b> what will happen.", cmd: "tofu plan", see: "'Plan: 2 to add, 0 to change, 0 to destroy' with a + diff." },
      { do: "<b>Apply</b> it.", cmd: "tofu apply", see: "It creates the image + container; nginx runs on localhost:8080." },
      { do: "Change the external port in the .tf, plan again.", see: "The plan shows '~ change' — the exact difference." },
      { do: "Tear it all down.", cmd: "tofu destroy", see: "'Destroy complete!' — the container is removed." }
    ],
    example: { run: false, outputLabel: "tofu plan", title: "Previewing changes before applying", code: "tofu init\ntofu plan",
      output: "OpenTofu will perform the following actions:\n  # docker_image.nginx will be created\n  + resource \"docker_image\" \"nginx\" { name = \"nginx:latest\" ... }\n  # docker_container.web will be created\n  + resource \"docker_container\" \"web\" { ports { external = 8080 ... } }\n\nPlan: 2 to add, 0 to change, 0 to destroy.",
      note: "'plan' shows exactly what apply would do — here, add two resources. Review the + / ~ / - diff every time before you apply, especially in production." },
    mistakes: [["apply without plan in production", "Always plan first and read the diff — '- destroy' lines are a warning."],
      ["Lost or shared state file", "Keep terraform.tfstate safe (it can hold secrets); for teams use remote state."],
      ["Editing infrastructure by hand too", "Mixing manual changes with IaC causes drift — manage it all in code."],
      ["provider not initialised", "Run tofu init after adding/changing providers."]],
    practice: "Use OpenTofu with the Docker provider to declare an nginx container on port 8080. Run init → plan → apply, visit it, then change the port and re-plan to see the diff. Finish with destroy. Write 2 lines on how OpenTofu differs from Ansible.",
    quiz: [
      { q: "Infrastructure as Code means…", o: ["Clicking in a web console", "Defining infrastructure in version-controlled files", "Writing apps", "Scanning ports"], a: 1, why: "Reproducible & reviewable." },
      { q: "OpenTofu is…", o: ["A container", "An open-source Terraform fork", "A database", "A firewall"], a: 1, why: "IaC provisioning tool." },
      { q: "'tofu plan' does what?", o: ["Applies changes", "Previews what will change", "Deletes everything", "Nothing"], a: 1, why: "Safe preview." },
      { q: "OpenTofu vs Ansible:", o: ["Same tool", "OpenTofu provisions infra; Ansible configures servers", "Both only scan", "Neither uses files"], a: 1, why: "Provision vs configure." },
      { q: "The state file records…", o: ["Your password", "What infrastructure exists", "The weather", "Git history"], a: 1, why: "Keep it safe." }
    ],
    links: [["OpenTofu — Documentation", "https://opentofu.org/docs/"], ["OpenTofu — Install", "https://opentofu.org/docs/intro/install/"], ["OpenTofu — Docker provider tutorial", "https://opentofu.org/docs/intro/"]]
  });

  // 7.3 Backups
  LK.add("cloud", 6, 2, {
    hero: { icon: "💾", color: C.g, line: "A backup you never tested isn't a backup. Automatic, encrypted, off-site — and restored on a schedule to prove it works.",
      learn: ["Why backups fail when needed", "The 3-2-1 rule", "Automatic & scheduled", "Encrypted & off-site", "restic basics", "Test restores (RPO/RTO)"] },
    tools: ["restic (backups)"],
    explain: [
      "Disks die, ransomware strikes, people fumble a <code>DROP TABLE</code>. The question is not <i>if</i> but <i>when</i> — and the worst time to discover a broken backup is during a real disaster.",
      "The classic guideline is <b>3-2-1</b>: keep <b>3</b> copies of your data, on <b>2</b> different kinds of media, with <b>1</b> copy <b>off-site</b> (so a fire or theft doesn't take everything).",
      "Good backups are <b>automatic</b> (a schedule, not a person remembering), <b>encrypted</b> (so a stolen backup is useless), and <b>off-site</b> (another building or the cloud).",
      "<b>restic</b> is a popular free backup tool: encrypted, deduplicated, and can send to local disks, SFTP or cloud storage. You init a repo, <code>restic backup</code> on a schedule, and keep only what you need with a retention policy.",
      "The crucial habit: <b>test restores</b>. Regularly restore a backup to prove it works and to know your <b>RPO</b> (how much data you could lose) and <b>RTO</b> (how long to get back). An untested backup is only a hope."
    ],
    concepts: cards([
      ["💥", "Data loss", "Disks, ransomware, mistakes.", "r"],
      ["3️⃣", "3-2-1 rule", "3 copies, 2 media, 1 off-site.", "b"],
      ["⏰", "Automatic", "Scheduled, not manual.", "o"],
      ["🔐", "Encrypted", "Stolen backup = useless.", "t"],
      ["🌍", "Off-site", "Survives fire/theft.", "p"],
      ["🗄️", "restic", "Encrypted, deduped backups.", "g"],
      ["🔁", "Test restore", "Prove it actually works.", "y"],
      ["⏱️", "RPO / RTO", "Data lost / time to recover.", "k"]
    ]),
    visuals: [
      { title: "3️⃣ The 3-2-1 rule", html: stats([["3", "copies of the data", "b"], ["2", "different media types", "o"], ["1", "copy off-site", "g"], ["+1", "always: test restores", "y"]]) },
      { title: "✅ What makes a real backup", html: cheat([["Automatic (scheduled)", "no human to forget", "o"], ["Encrypted", "safe if stolen", "t"], ["Off-site", "survives local disaster", "p"], ["Versioned", "recover from before the mistake", "b"], ["Tested restores", "proven to work", "g"], ["Retention policy", "keep enough, not forever", "y"]]) },
      { title: "🛣️ restic workflow", html: flow([["📦", "restic init (repo)", "b"], ["⏰", "restic backup (cron)", "o"], ["🧹", "forget --prune (retention)", "y"], ["🔁", "restic restore (test)", "g"]]) },
      { after: "steps", title: "🎮 Good backup practice?", html: game("classify", { title: "Does this make backups trustworthy?", options: ["Good", "Not enough"],
        items: [["Automatic daily + off-site copy", "Good"], ["One copy on the same server", "Not enough"], ["Encrypted backups", "Good"], ["Never testing a restore", "Not enough"], ["3-2-1 with monthly test restores", "Good"], ["Manual backup 'when I remember'", "Not enough"]] }) }
    ],
    facts: ["Many organisations only discover their backups were broken when they try to restore after an attack — testing is everything.",
      "Deduplication (as in restic) means repeated data is stored once, so daily backups stay small.",
      "RPO and RTO are business decisions: how much data can you afford to lose, and how fast must you be back?"],
    terms: [["backup", "a recoverable copy", "💾"], ["3-2-1", "copies/media/off-site rule", "3️⃣"], ["off-site", "stored elsewhere", "🌍"], ["encryption", "unreadable if stolen", "🔐"],
      ["deduplication", "store repeats once", "♻️"], ["retention", "how long to keep", "📅"], ["restore", "bring data back", "🔁"], ["RPO", "max data loss window", "⏱️"], ["RTO", "time to recover", "🕒"]],
    steps: [
      { do: "Install restic and initialise a repository (local disk to start, SFTP/cloud for off-site).", cmd: "sudo apt install -y restic\nrestic init --repo /backups/restic", see: "It asks for a password (this encrypts the repo) and creates it." },
      { do: "Back up an important folder.", cmd: "restic -r /backups/restic backup /var/www", see: "Files processed; a snapshot ID is printed." },
      { do: "List snapshots.", cmd: "restic -r /backups/restic snapshots", see: "Your snapshot(s) with time and host." },
      { do: "Schedule it (cron/systemd timer) so it's <b>automatic</b>, and add a retention policy.", cmd: "restic -r /backups/restic forget --keep-daily 7 --keep-weekly 4 --prune", see: "Old snapshots trimmed to the policy." },
      { do: "Point a copy <b>off-site</b> (SFTP to another building, or cloud storage).", see: "A second location holds the backup." },
      { do: "<b>Test a restore</b> to a scratch folder and check the files.", cmd: "restic -r /backups/restic restore latest --target /tmp/restore-test", see: "Files restored; verify they open correctly." }
    ],
    example: { run: false, outputLabel: "restic backup + restore", title: "Backing up and proving a restore", code: "restic -r /backups/restic backup /var/www\nrestic -r /backups/restic snapshots\nrestic -r /backups/restic restore latest --target /tmp/restore-test",
      output: "repository opened (encrypted)\nFiles:        128 new, ...\nsnapshot a1b2c3d4 saved\n\nID        Time                 Host     Paths\na1b2c3d4  2026-12-22 02:00:01  server   /var/www\n\nrestoring <snapshot a1b2c3d4> to /tmp/restore-test\n(verify the files open correctly)",
      note: "Encrypted, deduplicated, scheduled — and crucially the restore is tested. A backup you've never restored is just a hope." },
    mistakes: [["Only one copy, on the same machine", "A disk failure loses data and backup together — follow 3-2-1."],
      ["Never testing restores", "Test regularly — many 'backups' turn out to be unrestorable."],
      ["Unencrypted off-site backups", "A stolen drive/cloud bucket leaks everything — encrypt."],
      ["Manual backups", "People forget; automate with a schedule."]],
    practice: "Set up restic to back up a folder to a local repo and an <b>off-site</b> location, on a daily <b>schedule</b>, with a 7-daily/4-weekly retention. Perform a <b>test restore</b> and confirm the files. Write down your 3-2-1 plan and your target RPO/RTO for the department's data.",
    quiz: [
      { q: "The 3-2-1 rule is…", o: ["3 passwords, 2 users, 1 admin", "3 copies, 2 media, 1 off-site", "3 servers only", "A firewall rule"], a: 1, why: "Resilient backups." },
      { q: "A backup you never restored is…", o: ["Perfect", "Only a hope — test it", "Encrypted", "Off-site"], a: 1, why: "Testing proves it." },
      { q: "Off-site copies protect against…", o: ["Slow internet", "Fire/theft taking everything", "Weak passwords", "Bugs"], a: 1, why: "Local disaster." },
      { q: "restic backups are…", o: ["Plain text", "Encrypted and deduplicated", "Manual only", "Unversioned"], a: 1, why: "Safe and efficient." },
      { q: "RPO means…", o: ["Recovery time", "How much data you could lose", "A port number", "A protocol"], a: 1, why: "Data-loss window (RTO = recovery time)." }
    ],
    links: [["restic — Documentation", "https://restic.readthedocs.io/"], ["restic — Preparing a repository", "https://restic.readthedocs.io/en/stable/030_preparing_a_new_repo.html"], ["Backblaze — The 3-2-1 backup rule", "https://www.backblaze.com/blog/the-3-2-1-backup-strategy/"]]
  });
})();
