/* Cloud · Unit 2 — Git & GitHub. .gitignore matcher in 2.3 run and output copied. Git command output shown run:false (hashes vary). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 2.1 Commits and history
  LK.add("cloud", 1, 0, {
    hero: { icon: "📸", color: C.b, line: "Git is a time machine for your project: it saves snapshots so you can see what changed, when, and by whom — and undo mistakes.",
      learn: ["Why version control", "Repository, commit, history", "The three areas (working/staging/repo)", "add → commit → log", "Good commit messages", "Undoing changes"] },
    tools: ["Git"],
    explain: [
      "<b>Git</b> is a <b>version control</b> system: it records <b>snapshots</b> of your project called <b>commits</b>. You can see the full history, compare versions, and go back if something breaks — far better than 'project_final_v2_REALLY_final.zip'.",
      "A <b>repository</b> (repo) is a folder Git tracks. Git has three areas: your <b>working directory</b> (your files now), the <b>staging area</b> (changes you've chosen for the next commit), and the <b>repository</b> (the saved history).",
      "The core loop: edit files → <code>git add</code> (stage) → <code>git commit -m \"message\"</code> (save a snapshot) → <code>git log</code> (see history). <code>git status</code> tells you where you are at any time.",
      "Write <b>good commit messages</b>: a short, clear line in the imperative — 'Add login page', 'Fix marks calculation'. Future-you (and your team) will thank you.",
      "Git makes undo safe: <code>git checkout -- file</code> discards changes to a file, <code>git revert</code> undoes a commit by making a new one. Because every snapshot is kept, you rarely lose work."
    ],
    concepts: cards([
      ["🕰️", "Version control", "History of every change.", "b"],
      ["📁", "Repository", "A Git-tracked folder.", "o"],
      ["📸", "Commit", "A saved snapshot.", "g"],
      ["📋", "Staging area", "Changes chosen for next commit.", "t"],
      ["➕", "git add", "Stage changes.", "p"],
      ["💾", "git commit", "Save a snapshot + message.", "y"],
      ["📜", "git log", "View the history.", "r"],
      ["↩️", "revert/checkout", "Safely undo.", "k"]
    ]),
    visuals: [
      { title: "🛣️ The commit loop", html: flow([["✏️", "edit files", "n"], ["➕", "git add", "p"], ["💾", "git commit -m", "g"], ["📜", "git log", "b"], ["🔁", "repeat", "o"]]) },
      { title: "📦 Git's three areas", html: layers([["Working directory", "your files as they are now", "b"], ["Staging area (index)", "changes picked for the next commit (git add)", "o"], ["Repository (.git)", "the saved history of commits", "g"]]) },
      { title: "✍️ Good vs poor commit messages", html: vs(
        { title: "Good", icon: "✅", color: C.g, points: ["Add student login page", "Fix marks rounding bug", "Short, imperative, clear", "Explains the change"] },
        { title: "Poor", icon: "🚫", color: C.r, points: ["stuff", "asdf", "final final v2", "update (update what?)"] }) },
      { after: "steps", title: "🎮 Which Git command?", html: game("classify", { title: "Pick the command", options: ["git add", "git commit", "git log", "git status"],
        items: [["Stage a changed file", "git add"], ["Save a snapshot with a message", "git commit"], ["See the history of commits", "git log"], ["Check what's changed/staged", "git status"]] }) }
    ],
    facts: ["Git was created in 2005 by Linus Torvalds (who also started Linux) to manage the Linux kernel's huge codebase.",
      "Every commit has a unique ID (a long SHA-1/SHA-256 hash) — you'll see the first 7 characters in git log.",
      "Because Git keeps every snapshot, 'losing work' almost always means it's still recoverable from the history."],
    terms: [["Git", "version control system", "🕰️"], ["Repository", "tracked project", "📁"], ["Commit", "a snapshot", "📸"], ["Staging/index", "next-commit changes", "📋"],
      ["git add", "stage changes", "➕"], ["git commit", "save snapshot", "💾"], ["git log", "history", "📜"], ["HEAD", "the current commit", "👉"], ["hash/SHA", "a commit's unique ID", "🔑"]],
    steps: [
      { do: "Make a project folder and start a repo.", cmd: "mkdir myapp && cd myapp\ngit init", see: "'Initialized empty Git repository'." },
      { do: "Tell Git who you are (once per machine).", cmd: "git config --global user.name 'Your Name'\ngit config --global user.email 'you@college'", see: "No output; it's saved." },
      { do: "Create a file, check status, stage it.", cmd: "echo '# My App' > README.md\ngit status\ngit add README.md", see: "status shows README.md as 'Changes to be committed'." },
      { do: "Commit the snapshot.", cmd: "git commit -m 'Add README'", see: "'1 file changed' with a short commit hash." },
      { do: "Make another change and commit, then view history.", cmd: "echo 'Hello' >> README.md\ngit commit -am 'Add greeting'\ngit log --oneline", see: "Two commits listed, newest first." },
      { do: "Practise undo: change a file and discard it.", cmd: "echo oops >> README.md\ngit checkout -- README.md", see: "The 'oops' line is gone — back to the last commit." }
    ],
    example: { run: false, outputLabel: "git log --oneline", title: "A project's history", code: "git add .\ngit commit -m 'Add login page'\ngit log --oneline",
      output: "d3c1ed9 Add login page\n1f1498d Initial project setup\n\n# git status before committing:\nChanges to be committed:\n  new file:   login.html\nChanges not staged for commit:\n  modified:   README.md",
      note: "Each line of git log is one snapshot: a short hash + your message. (Your hashes will differ — they're computed from the content, author and time.)" },
    mistakes: [["'Please tell me who you are'", "Set git config user.name and user.email first."],
      ["Committed the wrong files", "Use git add <specific files>, not always git add . — and check git status."],
      ["Nothing to commit", "You forgot to git add the changes to the staging area."],
      ["Vague messages", "Write imperative, specific messages — you'll need them later."]],
    practice: "Create a repo for a small web page. Make at least <b>4 commits</b> with clear messages as you build it (page, style, content, fix). Use <code>git log --oneline</code> to show the history, and practise discarding an unwanted change with <code>git checkout -- &lt;file&gt;</code>.",
    quiz: [
      { q: "A commit is…", o: ["A branch", "A saved snapshot of the project", "A server", "A file type"], a: 1, why: "Point-in-time snapshot." },
      { q: "git add moves changes to the…", o: ["Repository", "Staging area", "Internet", "Trash"], a: 1, why: "Staged for the next commit." },
      { q: "Which shows the history?", o: ["git add", "git log", "git init", "git clone"], a: 1, why: "git log." },
      { q: "A good commit message is…", o: ["'stuff'", "'Add student login page'", "'asdf'", "'final'"], a: 1, why: "Short, clear, imperative." },
      { q: "Git was created to manage…", o: ["Windows", "The Linux kernel", "Excel", "Photoshop"], a: 1, why: "By Linus Torvalds, 2005." }
    ],
    links: [["Git — Official book (Pro Git)", "https://git-scm.com/book/en/v2"], ["GitHub — Git handbook", "https://docs.github.com/en/get-started/using-git/about-git"], ["Git — Reference", "https://git-scm.com/docs"]]
  });

  // 2.2 Branches and pull requests
  LK.add("cloud", 1, 1, {
    hero: { icon: "🌿", color: C.g, line: "Work without breaking the main code: each feature on its own branch, merged back with a reviewed pull request.",
      learn: ["Why branches", "Creating & switching branches", "Merging", "Remotes & push", "Pull requests (PRs)", "Code review & resolving conflicts"] },
    tools: ["Git", "GitHub (+ Classroom)"],
    explain: [
      "A <b>branch</b> is a separate line of work. The shared, working code lives on <b>main</b>. For each new feature or fix you make a branch, work there safely, and only merge back when it's ready — so main always works.",
      "Create and switch with <code>git switch -c feature-login</code>, commit as usual, then <b>merge</b> back into main (<code>git merge feature-login</code>) when done.",
      "<b>GitHub</b> hosts your repo online (a <b>remote</b>). You <code>git push</code> your branch up and <code>git pull</code> others' changes down. This is how teams share code — and how you back it up.",
      "A <b>pull request (PR)</b> proposes merging your branch into main. Teammates <b>review</b> it, comment, and approve — catching bugs and sharing knowledge before the code lands. (GitHub Classroom uses this for assignments.)",
      "Sometimes two branches change the same lines — a <b>merge conflict</b>. Git marks the clashing sections; you pick the right result, then commit. It's normal and not scary once you've done it once."
    ],
    concepts: cards([
      ["🌿", "Branch", "A separate line of work.", "g"],
      ["🌳", "main", "The shared, working branch.", "b"],
      ["🔀", "merge", "Combine a branch into main.", "o"],
      ["☁️", "Remote", "The repo on GitHub.", "t"],
      ["⬆️", "push / pull", "Send / fetch changes.", "p"],
      ["🔁", "Pull request", "Propose + review a merge.", "y"],
      ["👀", "Code review", "Teammates check the change.", "k"],
      ["💥", "Merge conflict", "Same lines changed two ways.", "r"]
    ]),
    visuals: [
      { title: "🌿 Branch, work, merge", html: `
        <svg class="lk-hub" viewBox="0 0 320 130" role="img" aria-label="main branch with a feature branch splitting off and merging back">
          <line x1="20" y1="40" x2="300" y2="40" stroke="#2563eb" stroke-width="3"/><text x="20" y="30" font-size="10" fill="#2563eb">main</text>
          ${[60,120,250].map(x=>`<circle cx="${x}" cy="40" r="6" fill="#2563eb"/>`).join("")}
          <path d="M120 40 C 150 90, 170 90, 200 90" fill="none" stroke="#16a34a" stroke-width="3"/>
          <line x1="200" y1="90" x2="240" y2="90" stroke="#16a34a" stroke-width="3"/><text x="150" y="112" font-size="10" fill="#16a34a">feature-login</text>
          ${[200,240].map(x=>`<circle cx="${x}" cy="90" r="6" fill="#16a34a"/>`).join("")}
          <path d="M240 90 C 250 60, 250 60, 250 46" fill="none" stroke="#16a34a" stroke-width="3" stroke-dasharray="4 3"/>
          <text x="256" y="70" font-size="9" fill="#16a34a">merge (PR)</text>
        </svg>`, caption: "main always works; features grow on branches and merge back after review." },
      { title: "🔁 Pull request flow", html: flow([["🌿", "branch + commits", "g"], ["⬆️", "push to GitHub", "p"], ["🔁", "open PR", "y"], ["👀", "review + approve", "b"], ["🔀", "merge to main", "o"]]) },
      { title: "💥 A merge conflict (and the fix)", html: out("README.md (conflict markers)", "<<<<<<< HEAD\nWelcome to our app\n=======\nWelcome to the Student Portal\n>>>>>>> feature-login\n\n# You edit it to the correct final text, remove the markers, then:\n# git add README.md && git commit") },
      { after: "steps", title: "🎮 Order the team workflow", html: game("order", { title: "Add a feature with a PR", steps: ["git switch -c feature-x", "Make commits on the branch", "git push -u origin feature-x", "Open a pull request on GitHub", "Teammate reviews and approves", "Merge into main"] }) }
    ],
    facts: ["Keeping main always working (so it could be deployed any time) is a core idea behind continuous delivery (Unit 5).",
      "Pull requests aren't just gatekeeping — they're how teams learn from each other's code.",
      "GitHub Classroom lets teachers hand out and collect assignments as repositories, with automatic feedback."],
    terms: [["Branch", "a line of work", "🌿"], ["main", "primary branch", "🌳"], ["switch/checkout", "change branch", "🔀"], ["merge", "combine branches", "➕"],
      ["remote/origin", "the GitHub copy", "☁️"], ["push/pull", "upload/download", "🔄"], ["pull request", "proposed merge", "🔁"], ["review", "check before merge", "👀"], ["conflict", "clashing edits", "💥"]],
    steps: [
      { do: "In your repo, create and switch to a feature branch.", cmd: "git switch -c feature-login", see: "'Switched to a new branch feature-login'." },
      { do: "Make a change and commit it on the branch.", cmd: "echo '<form>login</form>' > login.html\ngit add login.html && git commit -m 'Add login form'", see: "A commit on feature-login (main is untouched)." },
      { do: "Create a repo on GitHub and connect it; push your branch.", cmd: "git remote add origin <your-repo-url>\ngit push -u origin feature-login", see: "The branch appears on GitHub." },
      { do: "On GitHub, open a <b>pull request</b> from feature-login into main.", see: "A PR page with your changes and a review area." },
      { do: "Have a teammate review and approve, then <b>merge</b> the PR.", see: "The feature is now on main." },
      { do: "Update your local main.", cmd: "git switch main\ngit pull", see: "main now includes the merged feature." }
    ],
    example: { run: false, outputLabel: "Branch workflow", title: "Working on a branch", code: "git switch -c feature-login\n# ...edit, commit...\ngit push -u origin feature-login\ngit log --oneline --graph --all",
      output: "* d3c1ed9 (feature-login) Add login form\n* 1f1498d (HEAD -> main, origin/main) Initial project setup\n\n# After the PR is merged on GitHub and you pull:\n* a9f0c21 (HEAD -> main) Merge pull request #1 from feature-login\n|\\\n| * d3c1ed9 Add login form\n|/\n* 1f1498d Initial project setup",
      note: "The graph shows the branch splitting off and merging back. main stayed safe the whole time your feature was in progress." },
    mistakes: [["Committed straight to main", "Make a branch first — keep main always working."],
      ["push rejected (non-fast-forward)", "Someone pushed first — git pull, resolve, then push."],
      ["Scared of conflicts", "Edit the marked section to the correct text, remove the <<<< ==== >>>> markers, add and commit."],
      ["Giant PRs", "Keep PRs small and focused — easier to review and safer to merge."]],
    practice: "With a classmate (or two of your own GitHub accounts): create a repo, each make a branch, add a feature, open PRs, review each other's, and merge. Deliberately cause a small <b>merge conflict</b> on one line and resolve it together.",
    quiz: [
      { q: "Why use branches?", o: ["To slow down", "To work without breaking main", "To delete history", "For colour"], a: 1, why: "main stays working." },
      { q: "A pull request is…", o: ["A way to delete a repo", "A proposed, reviewable merge", "A backup", "A firewall"], a: 1, why: "Propose + review." },
      { q: "GitHub is a… ", o: ["Local-only tool", "Remote host for repos + collaboration", "Compiler", "Database"], a: 1, why: "Hosts remotes, PRs." },
      { q: "A merge conflict happens when…", o: ["Two branches change the same lines", "You make a branch", "You push", "You commit once"], a: 0, why: "Clashing edits." },
      { q: "You send local commits to GitHub with…", o: ["git pull", "git push", "git log", "git init"], a: 1, why: "push = upload." }
    ],
    links: [["GitHub — Hello World (branches & PRs)", "https://docs.github.com/en/get-started/start-your-journey/hello-world"], ["Git — Branching (Pro Git)", "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"], ["GitHub Classroom", "https://classroom.github.com/"]]
  });

  // 2.3 README, .gitignore and licences
  LK.add("cloud", 1, 2, {
    hero: { icon: "📄", color: C.p, line: "Three files make a repo professional: a README that explains it, a .gitignore that keeps junk out, and a licence that says how others may use it.",
      learn: ["What a README should contain", "Why .gitignore matters", "Common ignore patterns", "Never commit secrets", "Choosing a licence", "Keeping repos clean"] },
    tools: ["Git", "GitHub (+ Classroom)"],
    explain: [
      "A <b>README.md</b> is the first thing anyone sees. It should say: what the project is, how to install and run it, how to use it, and (if open) how to contribute. Written in Markdown, it renders nicely on GitHub.",
      "A <b>.gitignore</b> lists files Git should <b>not</b> track: build output, dependencies (<code>node_modules/</code>), logs, and — critically — <b>secrets</b> (<code>.env</code>, keys). This keeps the repo small and clean.",
      "The golden rule: <b>never commit secrets</b>. Passwords, API keys and <code>.env</code> files pushed to GitHub are found by bots within minutes (you saw this in the IoT Wi-Fi lesson). If it happens, rotate the secret immediately — removing it from history isn't enough.",
      "Common ignore patterns: <code>*.log</code> (all log files), <code>node_modules/</code> (a folder), <code>.env</code> (secrets), <code>build/</code>, <code>__pycache__/</code>. The example below shows a matcher deciding which files are ignored.",
      "A <b>licence</b> tells others their rights. <b>MIT</b> is simple and permissive (do almost anything, keep the notice); <b>GPL</b> requires sharing changes; <b>no licence</b> means others have no rights to use it. Add one via choosealicense.com."
    ],
    concepts: cards([
      ["📄", "README.md", "What/why/how, in Markdown.", "p"],
      ["🙈", ".gitignore", "Files Git should skip.", "o"],
      ["🔑", "Secrets", "Never commit .env / keys.", "r"],
      ["📦", "node_modules/", "Dependencies — ignore them.", "t"],
      ["🗑️", "build/ *.log", "Generated junk — ignore.", "y"],
      ["⚖️", "Licence", "How others may use it.", "b"],
      ["📜", "MIT / GPL", "Permissive / copyleft.", "g"],
      ["🧹", "Clean repo", "Only source, no junk.", "k"]
    ]),
    visuals: [
      { title: "📄 A good README has…", html: layers([["Title + one-line description", "what it is", "p"], ["Install / setup", "how to get it running", "o"], ["Usage", "how to use it, with examples", "b"], ["Contributing / licence", "how others can help & their rights", "g"]]) },
      { title: "🙈 Common .gitignore entries", html: cheat([["*.log", "all log files", "y"], ["node_modules/", "installed dependencies", "t"], [".env", "secrets — NEVER commit", "r"], ["build/  dist/", "generated output", "o"], ["__pycache__/", "Python cache", "b"], [".DS_Store", "OS junk", "n"]]) },
      { title: "⚖️ Picking a licence", html: vs(
        { title: "MIT", icon: "🟢", color: C.g, points: ["Do almost anything", "Keep the copyright notice", "Very popular, simple", "Great for student projects"] },
        { title: "GPL", icon: "🔵", color: C.b, points: ["Must share source of changes", "'Copyleft'", "Keeps derivatives open", "Stronger conditions"] }) },
      { after: "steps", title: "🎮 Track it or ignore it?", html: game("classify", { title: "Should Git track this file?", options: ["Track", "Ignore"],
        items: [["src/index.js", "Track"], [".env (API keys)", "Ignore"], ["node_modules/", "Ignore"], ["README.md", "Track"], ["debug.log", "Ignore"], ["LICENSE", "Track"]] }) }
    ],
    facts: ["Secret-scanning bots crawl new GitHub commits constantly; a leaked AWS key can be abused within minutes of being pushed.",
      "A repo with no licence is 'all rights reserved' by default — others legally can't reuse it, even if it's public.",
      "GitHub shows your README automatically on the repo's front page — it's your project's shop window."],
    terms: [["README", "project front page", "📄"], ["Markdown", "simple formatting", "📝"], [".gitignore", "untracked patterns", "🙈"], ["secret", "password/key/token", "🔑"], [".env", "environment/secrets file", "🗝️"],
      ["glob pattern", "*.log, build/", "✳️"], ["licence", "usage terms", "⚖️"], ["MIT", "permissive licence", "🟢"], ["rotate", "replace a leaked secret", "🔄"]],
    steps: [
      { do: "In your repo, create a <b>README.md</b> with title, description, setup and usage sections.", see: "It renders nicely on GitHub's front page." },
      { do: "Create a <b>.gitignore</b> with the common patterns (node_modules/, *.log, .env, build/).", see: "Those files no longer appear in git status." },
      { do: "Test it: make a fake secret and confirm Git ignores it.", cmd: "echo 'API_KEY=secret123' > .env\ngit status", see: ".env is NOT listed (ignored) — good." },
      { do: "If you ever committed a secret before ignoring it, remove it and <b>rotate</b> (regenerate) the secret.", see: "Old key invalidated; new key kept out of Git." },
      { do: "Add a <b>LICENSE</b> (e.g. MIT) via GitHub's 'Add file → Create new file → LICENSE' template.", see: "GitHub shows the licence on the repo page." },
      { do: "Run the Python example to see which files a .gitignore would skip.", see: "IGNORED vs tracked for each file." }
    ],
    example: { outputLabel: "Output (verified)", title: "Which files does .gitignore skip?", code: "import fnmatch\npatterns = ['*.log', 'node_modules/', '*.env', 'build/', '*.tmp']\nfiles = ['app.js', 'debug.log', 'node_modules/', '.env',\n         'src/index.js', 'build/', 'notes.tmp', 'README.md']\n\ndef ignored(path):\n    for p in patterns:\n        pat = p.rstrip('/')\n        if fnmatch.fnmatch(path.rstrip('/'), pat) or path.rstrip('/') == pat:\n            return True\n    return False\n\nfor f in files:\n    print(f'{f:18} {\"IGNORED\" if ignored(f) else \"tracked\"}')",
      output: "app.js             tracked\ndebug.log          IGNORED\nnode_modules/      IGNORED\n.env               IGNORED\nsrc/index.js       tracked\nbuild/             IGNORED\nnotes.tmp          IGNORED\nREADME.md          tracked",
      note: "Source files are tracked; logs, dependencies, build output and secrets are ignored. Real Git uses richer rules, but this is the core idea — match a path against patterns." },
    mistakes: [["Committed node_modules/", "Add it to .gitignore and git rm -r --cached node_modules/."],
      ["Leaked a secret", "Rotate it immediately — deleting the file isn't enough, it's in history."],
      ["No README", "Add one — it's the first thing people (and examiners) read."],
      ["No licence on an 'open' project", "Without one, others legally can't reuse it."]],
    practice: "Give one of your repos a professional finish: a complete <b>README</b> (title, setup, usage), a sensible <b>.gitignore</b> for its language, and an <b>MIT LICENSE</b>. Prove a <code>.env</code> file is ignored, and write one line on what to do if a secret is ever leaked.",
    quiz: [
      { q: "The README's job is to…", o: ["Store secrets", "Explain what the project is and how to run it", "Ignore files", "Compile code"], a: 1, why: "Project front page." },
      { q: ".gitignore is for…", o: ["Files Git should NOT track", "Secrets to commit", "The licence", "Branches"], a: 0, why: "Keeps junk/secrets out." },
      { q: "If you leak a secret, you should…", o: ["Nothing", "Rotate (regenerate) it immediately", "Rename the repo", "Add more secrets"], a: 1, why: "It's already in history." },
      { q: "A repo with NO licence means…", o: ["Anyone can use it", "Others have no legal right to reuse it", "It's MIT", "It's GPL"], a: 1, why: "All rights reserved by default." },
      { q: "Which should be in .gitignore?", o: ["src/index.js", ".env", "README.md", "LICENSE"], a: 1, why: "Secrets never get committed." }
    ],
    links: [["Make a README", "https://www.makeareadme.com/"], ["GitHub — Ignoring files (.gitignore)", "https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files"], ["Choose a License", "https://choosealicense.com/"]]
  });
})();
