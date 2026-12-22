/* Cloud · Unit 5 — CI/CD. Workflow/pipeline YAML shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 5.1 GitHub Actions
  LK.add("cloud", 4, 0, {
    hero: { icon: "⚙️", color: C.b, line: "Automate the boring, important parts: every push runs your tests and build. Red means stop, green means go.",
      learn: ["What CI is", "Workflows, jobs, steps", "Triggers (on: push)", "Using actions", "Secrets", "Reading a failed run"] },
    tools: ["GitHub Actions", "Git"],
    explain: [
      "<b>Continuous Integration (CI)</b> means every change is automatically built and tested, so problems are caught early — not days later. <b>GitHub Actions</b> does this right inside GitHub.",
      "You write a <b>workflow</b>: a YAML file in <code>.github/workflows/</code>. A workflow has <b>jobs</b>, and each job has <b>steps</b>. Steps either run commands or use a ready-made <b>action</b> (like <code>actions/checkout</code> to get your code).",
      "A <b>trigger</b> says when to run: <code>on: push</code> runs on every push; <code>on: pull_request</code> runs on PRs. Jobs run on a fresh virtual machine GitHub provides (e.g. ubuntu-latest).",
      "Never put passwords in the YAML — use <b>repository secrets</b> and reference them as <code>${{ secrets.NAME }}</code>.",
      "When a run goes <b>red</b>, open it and read the failing step's log — the error line tells you what broke (a failing test, a build error). Fix it, push again, aim for the <b>green tick</b>. This is the pipeline you started in Unit 3.3."
    ],
    concepts: cards([
      ["⚙️", "CI", "Auto build + test every change.", "b"],
      ["📄", "Workflow", "A YAML file in .github/workflows.", "o"],
      ["🧱", "Job", "A group of steps on a runner.", "g"],
      ["👣", "Step", "One command or action.", "t"],
      ["🎬", "Action", "A reusable step (checkout, setup).", "p"],
      ["⚡", "Trigger", "on: push / pull_request.", "y"],
      ["🔑", "Secrets", "${{ secrets.NAME }}.", "r"],
      ["🟢", "Green/red", "Passed / failed.", "k"]
    ]),
    visuals: [
      { title: "🛣️ What runs on every push", html: flow([["⬆️", "git push", "o"], ["📥", "checkout", "b"], ["📦", "install (npm ci)", "t"], ["🧪", "test", "g"], ["🔨", "build", "p"], ["🟢", "green ✓", "y"]]) },
      { title: "📄 A GitHub Actions workflow", html: out(".github/workflows/ci.yml", "name: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20 }\n      - run: npm ci\n      - run: npm test\n      - run: npm run build") },
      { title: "🧩 Workflow building blocks", html: layers([["Workflow", "the whole YAML file", "o"], ["Trigger (on:)", "when it runs", "y"], ["Job", "runs on a fresh runner (ubuntu-latest)", "g"], ["Step", "a command (run:) or an action (uses:)", "t"]]) },
      { after: "steps", title: "🎮 Workflow part?", html: game("classify", { title: "What is each piece?", options: ["Trigger", "Job", "Step (action)", "Step (command)"],
        items: [["on: push", "Trigger"], ["runs-on: ubuntu-latest", "Job"], ["uses: actions/checkout@v4", "Step (action)"], ["run: npm test", "Step (command)"]] }) }
    ],
    facts: ["GitHub Actions gives free runner minutes for public repositories — great for student projects.",
      "The marketplace has thousands of ready-made actions, so you rarely write automation from scratch.",
      "Running tests on every PR (before merge) stops broken code from ever reaching main."],
    terms: [["CI", "continuous integration", "⚙️"], ["workflow", "automation file", "📄"], ["job", "steps on a runner", "🧱"], ["step", "one unit of work", "👣"],
      ["action", "reusable step", "🎬"], ["runner", "the VM that executes it", "🏃"], ["trigger/on", "when to run", "⚡"], ["secret", "stored credential", "🔑"], ["status check", "pass/fail on a PR", "✅"]],
    steps: [
      { do: "In your repo, create <code>.github/workflows/ci.yml</code> with the workflow from the example.", see: "A workflow file committed." },
      { do: "Push it.", cmd: "git add .github && git commit -m 'Add CI' && git push", see: "The Actions tab shows a run starting." },
      { do: "Open the <b>Actions</b> tab and watch the steps run.", see: "checkout → setup → npm ci → test → build, each with a tick." },
      { do: "Break a test on purpose and push.", see: "The run goes <b>red</b>; the failing step's log shows the error." },
      { do: "Fix it and push again.", see: "The run goes <b>green</b> ✓." },
      { do: "Add a <b>secret</b> (Settings → Secrets) and use it in a step with <code>${{ secrets.NAME }}</code>.", see: "The secret is available but hidden in logs." }
    ],
    example: { run: false, outputLabel: "Actions run log", title: "A failing then passing pipeline", code: "# push with a broken test:\nnpm test\n# ... then fix and push again",
      output: "RED run:\n ✓ checkout\n ✓ setup-node\n ✓ npm ci\n ✗ npm test   -> 1 failing: expected 200 but got 500\nError: Process completed with exit code 1.\n\nGREEN run (after fix):\n ✓ npm test   -> 3 passing\n ✓ npm run build\nAll checks have passed",
      note: "CI caught the bug automatically before it could reach anyone. The log points straight at the failing step and line — fix, push, green." },
    mistakes: [["Workflow doesn't run", "File must be in .github/workflows/ and valid YAML; check indentation."],
      ["Secrets printed in logs", "Use ${{ secrets.NAME }} — GitHub masks them; never echo them."],
      ["Passes locally, fails in CI", "CI starts clean — commit lockfiles, don't rely on local-only tools."],
      ["Ignoring red builds", "A red build means something's broken — fix it before merging."]],
    practice: "Add a GitHub Actions workflow to your demo-session repo (Unit 3.3) that installs, tests and builds on every push. Make it go red with a broken test, read the log to find the failure, fix it, and get a green run. Add a status badge to your README.",
    quiz: [
      { q: "CI means…", o: ["Manual testing once a month", "Automatically build & test every change", "Deleting history", "A firewall"], a: 1, why: "Catch problems early." },
      { q: "A workflow file lives in…", o: ["/src", ".github/workflows/", "/docs", "the README"], a: 1, why: "GitHub looks there." },
      { q: "'on: push' is a…", o: ["Job", "Trigger", "Secret", "Runner"], a: 1, why: "When to run." },
      { q: "Passwords in CI should be…", o: ["In the YAML", "Repository secrets", "In the README", "Printed to logs"], a: 1, why: "${{ secrets.NAME }}." },
      { q: "A red run means…", o: ["Success", "Something failed — read the log", "Deploying", "Nothing"], a: 1, why: "Fix and re-push." }
    ],
    links: [["GitHub Actions — Quickstart", "https://docs.github.com/en/actions/quickstart"], ["GitHub Actions — Workflow syntax", "https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions"], ["GitHub Actions — Encrypted secrets", "https://docs.github.com/en/actions/security-guides/encrypted-secrets"]]
  });

  // 5.2 Jenkins pipelines
  LK.add("cloud", 4, 1, {
    hero: { icon: "🤵", color: C.t, line: "The self-hosted classic: Jenkins runs your build pipeline on your own server, defined by a Jenkinsfile in the repo.",
      learn: ["What Jenkins is", "Self-hosted vs cloud CI", "The Jenkinsfile", "Stages & steps", "Agents & plugins", "When to choose Jenkins"] },
    tools: ["Jenkins", "Docker Engine"],
    explain: [
      "<b>Jenkins</b> is a long-established, free, <b>self-hosted</b> automation server. Where GitHub Actions runs on GitHub's machines, Jenkins runs on <b>your own server</b> — you install and maintain it, which gives full control.",
      "You define the pipeline in a <b>Jenkinsfile</b> kept in the repo (pipeline-as-code, like a workflow). It has <b>stages</b> (Build, Test, Deploy) and each stage has <b>steps</b>.",
      "Jobs run on <b>agents</b> (the Jenkins server itself or connected machines). A huge <b>plugin</b> ecosystem adds integrations (Git, Docker, email, etc.).",
      "Choose <b>Jenkins</b> when you need to run CI inside your own network, have special hardware, or want total control; choose <b>GitHub Actions</b> for convenience and zero maintenance. Many places use both.",
      "The concepts transfer: stages/steps in a Jenkinsfile map closely to jobs/steps in a Actions workflow — learn one and the other is easy."
    ],
    concepts: cards([
      ["🤵", "Jenkins", "Self-hosted CI server.", "t"],
      ["🏠", "Self-hosted", "Runs on your own server.", "o"],
      ["📄", "Jenkinsfile", "Pipeline-as-code in the repo.", "b"],
      ["🎬", "Stage", "Build / Test / Deploy.", "g"],
      ["👣", "Step", "One command in a stage.", "p"],
      ["🏃", "Agent", "Where the work runs.", "y"],
      ["🔌", "Plugin", "Adds integrations.", "r"],
      ["⚖️", "vs Actions", "Control vs convenience.", "k"]
    ]),
    visuals: [
      { title: "🎬 Pipeline stages", html: flow([["📥", "Checkout", "b"], ["🔨", "Build", "o"], ["🧪", "Test", "g"], ["📦", "Package", "t"], ["🚀", "Deploy", "p"]]) },
      { title: "📄 A simple Jenkinsfile", html: out("Jenkinsfile", "pipeline {\n  agent any\n  stages {\n    stage('Build') { steps { sh 'npm ci' } }\n    stage('Test')  { steps { sh 'npm test' } }\n    stage('Docker'){ steps { sh 'docker build -t myapp .' } }\n  }\n}") },
      { title: "⚖️ Jenkins vs GitHub Actions", html: vs(
        { title: "Jenkins", icon: "🤵", color: C.t, points: ["Self-hosted (your server)", "Full control + plugins", "You maintain it", "Good inside private networks"] },
        { title: "GitHub Actions", icon: "⚙️", color: C.b, points: ["Hosted by GitHub", "Zero maintenance", "Free minutes for public repos", "Tightly tied to GitHub"] }) },
      { after: "steps", title: "🎮 Jenkins or Actions trait?", html: game("classify", { title: "Which CI does this describe?", options: ["Jenkins", "GitHub Actions"],
        items: [["Runs on a server you manage", "Jenkins"], ["Hosted by GitHub, no server to run", "GitHub Actions"], ["Pipeline in a Jenkinsfile", "Jenkins"], ["Workflow in .github/workflows", "GitHub Actions"], ["Big plugin ecosystem, self-managed", "Jenkins"]] }) }
    ],
    facts: ["Jenkins grew out of the 'Hudson' project (2011) and has been a CI mainstay for over a decade.",
      "Pipeline-as-code (a Jenkinsfile in the repo) means your build process is version-controlled alongside the code.",
      "Jenkins can orchestrate builds across many agent machines — useful for large or specialised workloads."],
    terms: [["Jenkins", "self-hosted CI", "🤵"], ["self-hosted", "on your own server", "🏠"], ["Jenkinsfile", "pipeline definition", "📄"], ["stage", "a pipeline phase", "🎬"],
      ["step", "a command", "👣"], ["agent/node", "where it runs", "🏃"], ["plugin", "add-on integration", "🔌"], ["declarative pipeline", "structured Jenkinsfile", "📐"], ["controller", "the main Jenkins server", "🧠"]],
    steps: [
      { do: "Run Jenkins in Docker to try it.", cmd: "docker run -d -p 8080:8080 -v jenkins_home:/var/jenkins_home jenkins/jenkins:lts", see: "Jenkins at http://localhost:8080 (unlock with the initial admin password from the logs)." },
      { do: "Complete setup: install suggested plugins, create an admin user.", see: "The Jenkins dashboard." },
      { do: "Add a <b>Jenkinsfile</b> (see example) to your repo.", see: "Pipeline-as-code in the project." },
      { do: "Create a <b>Pipeline</b> job pointing at your repo (SCM = Git).", see: "Jenkins reads the Jenkinsfile." },
      { do: "Run the job and watch the <b>Stage View</b>.", see: "Build → Test → Docker stages, each green or red." },
      { do: "Compare the experience with your GitHub Actions workflow.", see: "Same idea (stages/steps), different host." }
    ],
    example: { run: false, outputLabel: "Jenkins Stage View", title: "A pipeline run in Jenkins", code: "Jenkins → your pipeline job → Build Now",
      output: "Stage View:\n  Build   ✓  (12s)   npm ci\n  Test    ✓  (8s)    npm test — 3 passing\n  Docker  ✓  (20s)   docker build -t myapp .\nFinished: SUCCESS",
      note: "The same Build→Test→Docker stages you had in GitHub Actions — but running on your own Jenkins server, defined by the Jenkinsfile in your repo." },
    mistakes: [["Can't unlock Jenkins", "The initial admin password is in the container logs: docker logs <id>."],
      ["docker command fails inside Jenkins", "The agent needs access to Docker (mount the socket or use an agent with Docker)."],
      ["Pipeline not found", "Point the job at the repo and branch; the Jenkinsfile must be at the path you set."],
      ["Forgetting Jenkins needs upkeep", "Self-hosted means you patch and back it up — that's the trade-off for control."]],
    practice: "Run Jenkins in Docker, add a Jenkinsfile to your project with Build, Test and Docker stages, and create a pipeline job that runs them. Write a short note comparing Jenkins and GitHub Actions and when you'd pick each.",
    quiz: [
      { q: "Jenkins is…", o: ["Hosted by GitHub", "A self-hosted CI server", "A database", "A firewall"], a: 1, why: "Runs on your server." },
      { q: "A Jenkins pipeline is defined in a…", o: ["workflow.yml", "Jenkinsfile", "Dockerfile", "README"], a: 1, why: "Pipeline-as-code." },
      { q: "Build/Test/Deploy are…", o: ["Plugins", "Stages", "Agents", "Secrets"], a: 1, why: "Pipeline stages." },
      { q: "Choose Jenkins when you want…", o: ["Zero maintenance", "Full control / run in your own network", "Only public repos", "No pipeline"], a: 1, why: "Self-hosted control." },
      { q: "Jenkins functionality is extended with…", o: ["Secrets", "Plugins", "Branches", "Volumes"], a: 1, why: "A big plugin ecosystem." }
    ],
    links: [["Jenkins — Pipeline", "https://www.jenkins.io/doc/book/pipeline/"], ["Jenkins — Install with Docker", "https://www.jenkins.io/doc/book/installing/docker/"], ["Jenkins — Jenkinsfile", "https://www.jenkins.io/doc/book/pipeline/jenkinsfile/"]]
  });

  // 5.3 Continuous deployment
  LK.add("cloud", 4, 2, {
    hero: { icon: "🚢", color: C.g, line: "From 'tests passed' to 'live' automatically. CD deploys good builds for you — this very department website works that way.",
      learn: ["CI vs CD (delivery vs deployment)", "The deploy step", "Environments & approvals", "This site's Vercel pipeline", "Rollbacks", "Safe deployment habits"] },
    tools: ["GitHub Actions", "Vercel / Netlify"],
    explain: [
      "<b>CI</b> checks every change (build + test). <b>CD</b> takes it further: <b>Continuous Delivery</b> keeps every passing build ready to release (often with a human approval), and <b>Continuous Deployment</b> goes all the way and <b>releases automatically</b> when tests pass.",
      "The pipeline gains a final <b>deploy</b> step after test/build: push the image or files to the server or hosting platform.",
      "Teams use <b>environments</b> (staging → production) and sometimes an <b>approval</b> gate before production, so a human okays the release of important systems.",
      "You're already using CD: <b>this department website</b> is in a GitHub repo, and <b>Vercel</b> automatically builds and deploys it on every push to main — change the code, push, and the live site updates in under a minute.",
      "Two safety habits: be able to <b>roll back</b> instantly to the previous version if something's wrong, and deploy small changes often (easier to test and to undo) rather than giant risky releases."
    ],
    concepts: cards([
      ["⚙️", "CI", "Build + test every change.", "b"],
      ["📦", "Continuous Delivery", "Always ready to release (approve).", "o"],
      ["🚢", "Continuous Deployment", "Auto-release on green.", "g"],
      ["🪜", "Environments", "staging → production.", "t"],
      ["✋", "Approval gate", "Human okays production.", "p"],
      ["▲", "Vercel/Netlify", "Auto-deploy on push.", "y"],
      ["↩️", "Rollback", "Instantly revert a bad release.", "r"],
      ["🤏", "Small & often", "Safer than big releases.", "k"]
    ]),
    visuals: [
      { title: "🛣️ CI → CD", html: flow([["🧪", "CI: test + build", "b"], ["📦", "CD: ready/release", "o"], ["🪜", "staging", "t"], ["✋", "approve (optional)", "p"], ["🚢", "production (live)", "g"]]) },
      { title: "📦 Delivery vs 🚢 deployment", html: vs(
        { title: "Continuous Delivery", icon: "📦", color: C.o, points: ["Every build is release-ready", "A human clicks 'release'", "Control over timing", "Common for critical systems"] },
        { title: "Continuous Deployment", icon: "🚢", color: C.g, points: ["Auto-release when tests pass", "No manual step", "Fast, frequent releases", "This website works this way"] }) },
      { title: "▲ This site's pipeline", html: flow([["✏️", "edit + git push", "b"], ["▲", "Vercel builds", "o"], ["🧪", "checks", "t"], ["🌐", "live in <1 min", "g"]]), caption: "The department site auto-deploys from GitHub to Vercel on every push to main." },
      { after: "steps", title: "🎮 CI, Delivery or Deployment?", html: game("classify", { title: "Classify the behaviour", options: ["CI", "Continuous Delivery", "Continuous Deployment"],
        items: [["Run tests on every push", "CI"], ["Build is ready; a human clicks release", "Continuous Delivery"], ["Auto-goes live when tests pass", "Continuous Deployment"], ["This website updating on push to main", "Continuous Deployment"]] }) }
    ],
    facts: ["High-performing teams deploy many times a day — small, automated, reversible changes make that safe.",
      "A fast rollback is as important as a fast deploy: being able to undo in seconds turns a scary release into a routine one.",
      "Static-site hosts like Vercel and Netlify give instant previews for each PR and one-click rollback to any past deploy."],
    terms: [["CI", "integrate + test", "⚙️"], ["CD (delivery)", "ready to release", "📦"], ["CD (deployment)", "auto-release", "🚢"], ["environment", "staging/production", "🪜"],
      ["approval gate", "manual okay", "✋"], ["rollback", "revert a release", "↩️"], ["deploy", "put it live", "🌐"], ["preview deploy", "a per-PR test site", "👁️"], ["blue-green", "swap between two live versions", "🔵"]],
    steps: [
      { do: "Extend your CI workflow with a <b>deploy</b> step that runs only on main after tests pass.", see: "A deploy job gated on the test job." },
      { do: "Pick a target: connect your repo to <b>Vercel/Netlify</b> (for a static/Node site), or add a step that SSHes to your server and pulls the new image.", see: "A real deploy destination." },
      { do: "Push a change to main and watch it go live automatically.", see: "The site updates within a minute — no manual steps." },
      { do: "Add a <b>staging</b> environment and (optionally) an approval gate before production.", see: "staging auto-deploys; production waits for approval." },
      { do: "Practise a <b>rollback</b>: in Vercel/Netlify, redeploy a previous version (or git revert and push).", see: "The site returns to the previous version quickly." },
      { do: "Note how this department site itself deploys from GitHub to Vercel on push.", see: "A real, live CD pipeline you can see." }
    ],
    example: { run: false, outputLabel: "Deploy on push to main", title: "The deploy step", code: "# add to ci.yml\n  deploy:\n    needs: test            # only if tests passed\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: echo \"Deploying...\"   # e.g. vercel deploy / ssh + docker pull",
      output: "push to main:\n  ✓ test (3 passing)\n  ✓ deploy -> Deploying...  -> live\npush to a feature branch:\n  ✓ test\n  (deploy skipped — not main)",
      note: "Deploy runs only on main and only after tests pass. Keep a one-click rollback ready, and prefer small, frequent deploys." },
    mistakes: [["Deploying every branch", "Gate deploy on main (if: github.ref == 'refs/heads/main')."],
      ["No rollback plan", "Always keep the previous version ready to restore."],
      ["Deploying without tests", "needs: test — never ship a red build."],
      ["Huge, rare releases", "Small, frequent deploys are easier to test and to undo."]],
    practice: "Set up continuous deployment for a small site: connect the repo to Vercel/Netlify (or a deploy step to your server) so pushes to main go live after tests pass. Make a visible change, push, and confirm it deploys. Then roll back to the previous version and note how long it took.",
    quiz: [
      { q: "Continuous Deployment means…", o: ["Manual releases only", "Auto-release when tests pass", "No testing", "Deploy once a year"], a: 1, why: "Fully automated release." },
      { q: "Continuous Delivery differs by…", o: ["Never testing", "Keeping builds ready, with a human release step", "Deleting history", "Using Jenkins only"], a: 1, why: "Approval before release." },
      { q: "The deploy step should run…", o: ["On every branch", "On main, after tests pass", "Before tests", "Never"], a: 1, why: "Gated and safe." },
      { q: "This department website deploys via…", o: ["Manual FTP", "Vercel, automatically on push", "Email", "USB"], a: 1, why: "Real CD pipeline." },
      { q: "A key safety habit is…", o: ["No rollback", "Fast rollback + small frequent deploys", "Giant releases", "Skipping tests"], a: 1, why: "Easy to undo." }
    ],
    links: [["Atlassian — CI/CD explained", "https://www.atlassian.com/continuous-delivery/principles/continuous-integration-vs-delivery-vs-deployment"], ["Vercel — Git deployments", "https://vercel.com/docs/deployments/git"], ["GitHub Actions — Deployment environments", "https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment"]]
  });
})();
