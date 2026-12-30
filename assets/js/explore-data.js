/*
 * ─────────────────────────────────────────────────────────────
 *  EXPLORE — curated website links for students.
 *  To add a link: copy one line in the matching category and edit it.
 *  Commit & push — Vercel redeploys automatically.
 *
 *  Fields:  { name, url, cat, desc, tags: [ ... ] }
 *    name : the website's name
 *    url  : full https link
 *    cat  : must match a "name" in LINK_CATS below
 *    desc : one line — WHAT it is for (students read this before clicking)
 *    tags : labels students can filter by (Free, Course, Practice, Tool, …)
 * ─────────────────────────────────────────────────────────────
 */
window.LINK_CATS = [
  { name: "Programming",     icon: "💻" },
  { name: "Web Development", icon: "🌐" },
  { name: "AI & ML",         icon: "🤖" },
  { name: "Cloud & DevOps",  icon: "☁️" },
  { name: "Cybersecurity",   icon: "🔒" },
  { name: "Git & GitHub",    icon: "🔀" },
  { name: "Practice & Placements", icon: "🎯" },
  { name: "Developer Tools", icon: "🛠️" }
];

window.LINKS = [
  // ── Programming ──
  { name: "freeCodeCamp", url: "https://www.freecodecamp.org", cat: "Programming", desc: "Free full coding curriculum (web, Python, DSA) with certificates.", tags: ["Free", "Course"] },
  { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org", cat: "Programming", desc: "Tutorials, data structures and interview prep — very popular in India.", tags: ["Learn", "Practice"] },
  { name: "W3Schools", url: "https://www.w3schools.com", cat: "Programming", desc: "Quick tutorials with a 'try it yourself' editor for many languages.", tags: ["Reference", "Beginner"] },
  { name: "Programiz", url: "https://www.programiz.com", cat: "Programming", desc: "Beginner tutorials and online compilers for C, Python and Java.", tags: ["Learn", "Beginner"] },
  { name: "CS50 (Harvard)", url: "https://cs50.harvard.edu/x/", cat: "Programming", desc: "Harvard's famous free introduction to computer science.", tags: ["Free", "Course"] },
  { name: "Codecademy", url: "https://www.codecademy.com", cat: "Programming", desc: "Interactive, hands-on coding lessons right in the browser.", tags: ["Learn"] },
  { name: "Exercism", url: "https://exercism.org", cat: "Programming", desc: "Free coding practice with mentor feedback in 70+ languages.", tags: ["Free", "Practice"] },
  { name: "Replit", url: "https://replit.com", cat: "Programming", desc: "Write and run code in 50+ languages online — nothing to install.", tags: ["Tool", "Free"] },
  { name: "Stack Overflow", url: "https://stackoverflow.com", cat: "Programming", desc: "The Q&A community where programmers solve real doubts.", tags: ["Community"] },
  { name: "The Odin Project", url: "https://www.theodinproject.com", cat: "Programming", desc: "Free, from-scratch full-stack web development path.", tags: ["Free", "Course"] },

  // ── Web Development ──
  { name: "MDN Web Docs", url: "https://developer.mozilla.org", cat: "Web Development", desc: "The authoritative reference for HTML, CSS and JavaScript.", tags: ["Docs", "Reference"] },
  { name: "JavaScript.info", url: "https://javascript.info", cat: "Web Development", desc: "The modern JavaScript tutorial, from beginner to advanced.", tags: ["Learn", "Free"] },
  { name: "CSS-Tricks", url: "https://css-tricks.com", cat: "Web Development", desc: "Guides, snippets and tips for CSS and page layout.", tags: ["Reference"] },
  { name: "Frontend Mentor", url: "https://www.frontendmentor.io", cat: "Web Development", desc: "Real-world front-end projects to build and practise on.", tags: ["Practice"] },
  { name: "React", url: "https://react.dev", cat: "Web Development", desc: "Official place to learn and reference the React library.", tags: ["Docs"] },
  { name: "web.dev (Google)", url: "https://web.dev", cat: "Web Development", desc: "Modern web best practices, performance and the Lighthouse tool.", tags: ["Learn", "Reference"] },
  { name: "Can I use", url: "https://caniuse.com", cat: "Web Development", desc: "Check which browsers support a given web feature.", tags: ["Tool", "Reference"] },
  { name: "Flexbox Froggy", url: "https://flexboxfroggy.com", cat: "Web Development", desc: "A simple game that teaches CSS flexbox layout.", tags: ["Game", "Beginner"] },
  { name: "Tailwind CSS", url: "https://tailwindcss.com", cat: "Web Development", desc: "Docs for the popular utility-first CSS framework.", tags: ["Docs", "Tool"] },
  { name: "Netlify", url: "https://www.netlify.com", cat: "Web Development", desc: "Free hosting to deploy your website in minutes.", tags: ["Tool", "Free"] },

  // ── AI & ML ──
  { name: "ML Crash Course (Google)", url: "https://developers.google.com/machine-learning/crash-course", cat: "AI & ML", desc: "Google's free, practical introduction to machine learning.", tags: ["Free", "Course"] },
  { name: "Kaggle", url: "https://www.kaggle.com", cat: "AI & ML", desc: "Datasets, free micro-courses and competitions to practise ML.", tags: ["Practice", "Datasets"] },
  { name: "Google Colab", url: "https://colab.research.google.com", cat: "AI & ML", desc: "Run Python and ML notebooks free in the browser — no setup.", tags: ["Tool", "Free"] },
  { name: "Hugging Face", url: "https://huggingface.co", cat: "AI & ML", desc: "Ready-made AI models, datasets and the ML community hub.", tags: ["Tool", "Models"] },
  { name: "Elements of AI", url: "https://www.elementsofai.com", cat: "AI & ML", desc: "A free, beginner-friendly course on what AI really is.", tags: ["Free", "Beginner"] },
  { name: "fast.ai", url: "https://www.fast.ai", cat: "AI & ML", desc: "Free 'practical deep learning for coders' course.", tags: ["Free", "Course"] },
  { name: "Teachable Machine", url: "https://teachablemachine.withgoogle.com", cat: "AI & ML", desc: "Train a simple AI model with no code — a great first demo.", tags: ["Tool", "Beginner"] },
  { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", cat: "AI & ML", desc: "Visual videos that build real intuition for neural networks.", tags: ["Video"] },
  { name: "DeepLearning.AI", url: "https://www.deeplearning.ai", cat: "AI & ML", desc: "Andrew Ng's well-known AI and machine-learning courses.", tags: ["Course"] },
  { name: "Papers with Code", url: "https://paperswithcode.com", cat: "AI & ML", desc: "Latest AI research papers linked to their actual code.", tags: ["Reference", "Advanced"] },

  // ── Cloud & DevOps ──
  { name: "Docker Docs", url: "https://docs.docker.com", cat: "Cloud & DevOps", desc: "Learn containers straight from the source.", tags: ["Docs"] },
  { name: "Kubernetes Docs", url: "https://kubernetes.io/docs/home/", cat: "Cloud & DevOps", desc: "Official Kubernetes concepts and tutorials.", tags: ["Docs"] },
  { name: "Play with Docker", url: "https://labs.play-with-docker.com", cat: "Cloud & DevOps", desc: "A free in-browser lab to try Docker with no install.", tags: ["Tool", "Practice"] },
  { name: "KodeKloud", url: "https://kodekloud.com", cat: "Cloud & DevOps", desc: "Hands-on DevOps labs for Docker, Kubernetes and Linux.", tags: ["Practice"] },
  { name: "roadmap.sh", url: "https://roadmap.sh", cat: "Cloud & DevOps", desc: "Visual learning roadmaps for DevOps, backend and more.", tags: ["Reference", "Free"] },
  { name: "AWS Skill Builder", url: "https://skillbuilder.aws", cat: "Cloud & DevOps", desc: "Free training for Amazon Web Services cloud.", tags: ["Course", "Free"] },
  { name: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google", cat: "Cloud & DevOps", desc: "Hands-on labs for Google Cloud.", tags: ["Course"] },
  { name: "GitHub Actions Docs", url: "https://docs.github.com/actions", cat: "Cloud & DevOps", desc: "Learn CI/CD automation that runs on every push.", tags: ["Docs"] },
  { name: "Vercel", url: "https://vercel.com", cat: "Cloud & DevOps", desc: "Free hosting and deployment for web apps (this site uses it).", tags: ["Tool", "Free"] },
  { name: "Linux Journey", url: "https://linuxjourney.com", cat: "Cloud & DevOps", desc: "Learn Linux basics step by step, free.", tags: ["Learn", "Free"] },

  // ── Cybersecurity ──
  { name: "TryHackMe", url: "https://tryhackme.com", cat: "Cybersecurity", desc: "Guided, beginner-friendly hands-on security labs.", tags: ["Practice", "Beginner"] },
  { name: "Hack The Box", url: "https://www.hackthebox.com", cat: "Cybersecurity", desc: "Practise penetration testing on real target machines.", tags: ["Practice"] },
  { name: "OWASP", url: "https://owasp.org", cat: "Cybersecurity", desc: "The reference for web application security (Top 10 and more).", tags: ["Reference", "Docs"] },
  { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", cat: "Cybersecurity", desc: "Free, excellent hands-on web-hacking labs.", tags: ["Free", "Practice"] },
  { name: "OverTheWire", url: "https://overthewire.org/wargames/", cat: "Cybersecurity", desc: "Wargames that teach Linux and security basics.", tags: ["Game", "Practice"] },
  { name: "Cybrary", url: "https://www.cybrary.it", cat: "Cybersecurity", desc: "Free cybersecurity courses and career paths.", tags: ["Course"] },
  { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", cat: "Cybersecurity", desc: "The 'Swiss-army knife' for encoding, decoding and analysis.", tags: ["Tool"] },
  { name: "VirusTotal", url: "https://www.virustotal.com", cat: "Cybersecurity", desc: "Scan a file or URL against many antivirus engines at once.", tags: ["Tool"] },
  { name: "Have I Been Pwned", url: "https://haveibeenpwned.com", cat: "Cybersecurity", desc: "Check if an email appears in known data breaches.", tags: ["Tool"] },
  { name: "CERT-In", url: "https://www.cert-in.org.in", cat: "Cybersecurity", desc: "India's national cyber incident response and advisory body.", tags: ["Reference"] },

  // ── Git & GitHub ──
  { name: "Pro Git book", url: "https://git-scm.com/book", cat: "Git & GitHub", desc: "The official, free, complete Git book.", tags: ["Free", "Docs"] },
  { name: "Learn Git Branching", url: "https://learngitbranching.js.org", cat: "Git & GitHub", desc: "Interactive visual playground to practise Git commands.", tags: ["Interactive", "Practice"] },
  { name: "GitHub Skills", url: "https://skills.github.com", cat: "Git & GitHub", desc: "Hands-on guided courses using real GitHub repos.", tags: ["Learn"] },
  { name: "Oh My Git!", url: "https://ohmygit.org", cat: "Git & GitHub", desc: "A free game that teaches Git visually.", tags: ["Game", "Beginner"] },
  { name: "Atlassian Git Tutorials", url: "https://www.atlassian.com/git/tutorials", cat: "Git & GitHub", desc: "Clear explanations of Git concepts with diagrams.", tags: ["Learn"] },
  { name: "GitHub Docs", url: "https://docs.github.com", cat: "Git & GitHub", desc: "Official how-to for everything on GitHub.", tags: ["Docs"] },
  { name: "GitHub Student Pack", url: "https://education.github.com/pack", cat: "Git & GitHub", desc: "Free developer tools and credits for verified students.", tags: ["Free"] },
  { name: "gitignore generator", url: "https://www.toptal.com/developers/gitignore", cat: "Git & GitHub", desc: "Generate the right .gitignore file for your project.", tags: ["Tool"] },
  { name: "GitHub Desktop", url: "https://desktop.github.com", cat: "Git & GitHub", desc: "An easy point-and-click Git app for beginners.", tags: ["Tool"] },
  { name: "Git — the simple guide", url: "https://rogerdudler.github.io/git-guide/", cat: "Git & GitHub", desc: "A one-page cheat sheet of the commands you need daily.", tags: ["Cheat sheet"] },

  // ── Practice & Placements ──
  { name: "LeetCode", url: "https://leetcode.com", cat: "Practice & Placements", desc: "Coding practice and company interview problems.", tags: ["Practice"] },
  { name: "HackerRank", url: "https://www.hackerrank.com", cat: "Practice & Placements", desc: "Practice problems plus skill certificates employers recognise.", tags: ["Practice"] },
  { name: "CodeChef", url: "https://www.codechef.com", cat: "Practice & Placements", desc: "Competitive programming and contests (Indian platform).", tags: ["Practice"] },
  { name: "InterviewBit", url: "https://www.interviewbit.com", cat: "Practice & Placements", desc: "Structured interview preparation with a guided path.", tags: ["Practice"] },
  { name: "GfG Practice", url: "https://practice.geeksforgeeks.org", cat: "Practice & Placements", desc: "Company-wise data-structures practice problems.", tags: ["Practice"] },
  { name: "takeuforward (Striver)", url: "https://takeuforward.org", cat: "Practice & Placements", desc: "The popular ordered DSA sheet for placement prep.", tags: ["Reference", "Practice"] },
  { name: "NeetCode", url: "https://neetcode.io", cat: "Practice & Placements", desc: "A curated set of DSA problems with video solutions.", tags: ["Practice", "Video"] },
  { name: "Pramp", url: "https://www.pramp.com", cat: "Practice & Placements", desc: "Free peer-to-peer mock interviews.", tags: ["Practice", "Free"] },
  { name: "NPTEL", url: "https://nptel.ac.in", cat: "Practice & Placements", desc: "Free certified courses from IITs and IISc (India).", tags: ["Course", "Free"] },
  { name: "Overleaf", url: "https://www.overleaf.com", cat: "Practice & Placements", desc: "Free online editor with clean LaTeX resume templates.", tags: ["Tool", "Free"] },

  // ── Developer Tools ──
  { name: "VS Code", url: "https://code.visualstudio.com", cat: "Developer Tools", desc: "The most popular free code editor.", tags: ["Tool", "Free"] },
  { name: "GitHub", url: "https://github.com", cat: "Developer Tools", desc: "Host your code and collaborate with others.", tags: ["Tool"] },
  { name: "Postman", url: "https://www.postman.com", cat: "Developer Tools", desc: "Test and explore APIs easily.", tags: ["Tool"] },
  { name: "DevDocs", url: "https://devdocs.io", cat: "Developer Tools", desc: "Fast, searchable API docs for many languages in one place.", tags: ["Tool", "Reference"] },
  { name: "Regex101", url: "https://regex101.com", cat: "Developer Tools", desc: "Build and test regular expressions with live explanation.", tags: ["Tool"] },
  { name: "Excalidraw", url: "https://excalidraw.com", cat: "Developer Tools", desc: "Quick hand-drawn-style diagrams and flowcharts.", tags: ["Tool", "Free"] },
  { name: "draw.io", url: "https://app.diagrams.net", cat: "Developer Tools", desc: "Free flowchart and diagram maker.", tags: ["Tool", "Free"] },
  { name: "CodePen", url: "https://codepen.io", cat: "Developer Tools", desc: "Try HTML/CSS/JS instantly and share the result.", tags: ["Tool"] },
  { name: "JSON Formatter", url: "https://jsonformatter.org", cat: "Developer Tools", desc: "Format, validate and view JSON data.", tags: ["Tool"] },
  { name: "Carbon", url: "https://carbon.now.sh", cat: "Developer Tools", desc: "Make beautiful images of your code to share.", tags: ["Tool"] }
];
