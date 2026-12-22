/* AI · Unit 8 — AI agents & automation (Flowise, n8n) and Responsible AI. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 8.1 Visual flows in Flowise
  LK.add("ai", 7, 0, {
    hero: { icon: "🧱", color: C.p, line: "Build AI apps by dragging and connecting blocks — a no-code way to make chatbots and RAG bots in minutes.",
      learn: ["Low-code / no-code tools", "Nodes and connections", "Chatflow with ChatOllama", "Memory", "A no-code RAG bot", "When to switch to code"] },
    tools: ["Flowise", "Ollama", "LangChain"],
    explain: [
      "<b>Flowise</b> is an open-source tool where you build LLM apps by dragging <b>nodes</b> (blocks) onto a canvas and connecting them with lines. Underneath, it uses LangChain — the same building blocks you would write in Python.",
      "A simple chatbot needs only two nodes: a <b>chat model</b> (ChatOllama pointing to your local llama3.2) and a <b>chain</b> (Conversation Chain) that sends messages to the model. Add a <b>Buffer Memory</b> node so it remembers the conversation.",
      "A no-code <b>RAG bot</b> adds four more nodes: a <b>PDF loader</b>, a <b>text splitter</b> (chunking, Lesson 7.2), an <b>embeddings</b> node (Ollama Embeddings) and a <b>vector store</b>. Connect them to a Conversational Retrieval QA Chain — and you have Lesson 7.2 without code.",
      "Low-code tools are perfect for <b>prototypes</b>: quickly showing an idea to your HOD or a client. When you need full control, testing and version control, you move to code.",
      "Flowise also gives an API and an embed code, so the chatbot you build can be placed on a website."
    ],
    concepts: cards([
      ["🧱", "Low-code / no-code", "Build apps with visual blocks instead of writing code.", "p"],
      ["🟦", "Node", "One block that does one job.", "b", "ChatOllama, PDF File"],
      ["🔗", "Edge / connection", "A line that passes data from one node to another.", "t"],
      ["💬", "Chatflow", "Flowise's name for one chatbot design.", "o"],
      ["🧠", "Buffer memory", "Keeps the recent conversation.", "g"],
      ["⛓️", "Chain", "Steps that run in order: prompt → model → output.", "k"],
      ["🧪", "Prototype", "A quick working demo of an idea.", "y"],
      ["🔌", "Embed / API", "Put the bot on a website or call it from code.", "n"]
    ]),
    visuals: [
      { title: "🧱 Chatflow 1 — a simple chatbot", html: flow([["🦙", "ChatOllama<br>model: llama3.2", "p"], ["🧠", "Buffer Memory", "g"], ["⛓️", "Conversation Chain", "b"], ["💬", "Chat window", "o"]]) },
      { title: "📚 Chatflow 2 — a no-code RAG bot", html: layers([["PDF File", "upload sample_handbook.pdf", "n"], ["Recursive Character Text Splitter", "chunk size 400, overlap 80", "o"], ["Ollama Embeddings", "model: nomic-embed-text", "t"], ["In-Memory Vector Store", "stores chunks + vectors", "b"], ["ChatOllama + Conversational Retrieval QA Chain", "answers from retrieved chunks, returns sources", "p"]]), caption: "Exactly the same pipeline you coded in Lesson 7.2 — now as boxes and lines." },
      { title: "🧱 Low-code or code?", html: vs(
        { title: "Flowise (low-code)", icon: "🧱", color: C.p, points: ["Prototype in minutes", "Easy to explain to others", "Limited custom logic", "Harder to test automatically"] },
        { title: "Python (code)", icon: "🐍", color: C.b, points: ["Full control", "Version control with Git", "Automated tests (Lesson 7.3)", "Takes longer to start"] }) },
      { after: "steps", title: "🔢 Build the RAG chatflow in order", html: game("order", { title: "Order the Flowise RAG build", steps: ["Start Ollama and pull llama3.2 + nomic-embed-text", "Start Flowise and create a new Chatflow", "Add PDF File node and upload the handbook", "Connect a Text Splitter to the PDF node", "Add Ollama Embeddings and an In-Memory Vector Store", "Add ChatOllama and a Conversational Retrieval QA Chain", "Save, upsert the vector store, and chat"] }) }
    ],
    facts: ["Flowise is open source under the Apache 2.0 licence, so colleges can run it free on their own server.",
      "Many startups first build a no-code prototype, show it to users, and only then write production code — it saves weeks of wasted work.",
      "Everything you connect in Flowise maps to a LangChain class — a great way to understand the code version later."],
    terms: [["Flowise", "visual LLM app builder", "🧱"], ["Node", "one block", "🟦"], ["Canvas", "the drawing area", "🖼️"], ["Chatflow", "one chatbot design", "💬"],
      ["Memory", "stored conversation", "🧠"], ["Upsert", "add or update data in a vector store", "⬆️"], ["Prototype", "quick demo", "🧪"], ["Embed code", "snippet to put the bot on a website", "🔌"], ["Low-code", "mostly visual, a little code", "🧩"]],
    steps: [
      { do: "Make sure Node.js 18+ is installed, then start Flowise. Keep Ollama running.", cmd: "node --version\nnpx flowise start", see: "Flowise running at http://localhost:3000 (first start downloads packages; takes a few minutes)." },
      { do: "Open http://localhost:3000 → <b>Chatflows</b> → <b>Add New</b>.", see: "An empty canvas with a + button." },
      { do: "Add <b>ChatOllama</b> (Base URL http://localhost:11434, model llama3.2), <b>Buffer Memory</b> and <b>Conversation Chain</b>. Connect them.", see: "Three nodes joined by lines; no red warnings." },
      { do: "Save the chatflow and click the 💬 chat button. Ask two related questions.", see: "Answers that remember the first question." },
      { do: "Create a second chatflow for RAG using the five nodes in the diagram. Upload <b>sample_handbook.pdf</b>.", see: "A connected flow from PDF File to the QA chain." },
      { do: "Click <b>Upsert</b> on the vector store (or the database icon), then chat: 'When does the library close on Saturday?'", see: "An answer about 1 PM with source documents shown." }
    ],
    example: { run: false, outputLabel: "What to note in your record", title: "Flowise RAG bot — record sheet", code: "Chatflow name:      Handbook Bot\nChat model:         ChatOllama · llama3.2 · temperature 0\nEmbeddings:         Ollama Embeddings · nomic-embed-text\nText splitter:      chunk size 400 · overlap 80\nVector store:       In-Memory Vector Store\nChain:              Conversational Retrieval QA Chain (return source documents: ON)\n\nTest questions (5) → answer → correct? → source shown?",
      output: "1. Library closing time on Saturday → 1 PM → ✅ → yes\n2. Minimum attendance → 75% → ✅ → yes\n3. Who is the Principal? → I don't know → ✅ (not in PDF) → –\n…",
      note: "Fill the sheet with your own results. Compare with your Python RAG bot from Lesson 7.2: which was faster to build? which gave better answers?" },
    mistakes: [["ChatOllama: connection refused", "Ollama is not running, or the Base URL is wrong — use http://localhost:11434 (or http://host.docker.internal:11434 if Flowise runs in Docker)."],
      ["npx: command not found", "Install Node.js LTS from nodejs.org first."],
      ["RAG bot answers without using the PDF", "You forgot to Upsert the vector store after uploading, or the nodes are not connected."],
      ["Red outline on a node", "A required input is missing — click the node and fill all fields."]],
    practice: "Build a <b>Fab Lab FAQ bot</b> in Flowise from the Fab Lab framework PDF. Test 8 questions and fill the record sheet. Then write 5 lines comparing Flowise with your Python RAG bot (speed to build, answer quality, control).",
    quiz: [
      { q: "What is Flowise used for?", o: ["Editing photos", "Building LLM apps visually by connecting blocks", "Training neural networks from scratch", "Making PCB designs"], a: 1, why: "Drag, drop and connect nodes." },
      { q: "Which node remembers the conversation?", o: ["PDF File", "Text Splitter", "Buffer Memory", "Vector Store"], a: 2, why: "Memory nodes keep recent messages." },
      { q: "Why must you Upsert in a RAG chatflow?", o: ["To delete old chats", "To store the chunks and embeddings in the vector store", "To change the model", "To download Flowise"], a: 1, why: "No vectors = nothing to retrieve." },
      { q: "When is low-code a great choice?", o: ["Quick prototypes and demos", "Bank-grade production systems only", "Never", "Only for images"], a: 0, why: "Fast to build and show." },
      { q: "Flowise runs by default on port…", o: ["3000", "11434", "5678", "8501"], a: 0, why: "http://localhost:3000" }
    ],
    links: [["Flowise — docs", "https://docs.flowiseai.com"], ["Flowise — GitHub", "https://github.com/FlowiseAI/Flowise"], ["LangChain — concepts", "https://docs.langchain.com/oss/python/langchain/overview"]]
  });

  // 8.2 Automation with n8n
  LK.add("ai", 7, 1, {
    hero: { icon: "⚙️", color: C.k, line: "Let the computer do boring office work: watch a folder, summarise new documents with AI, and keep a human in charge.",
      learn: ["What automation is", "Trigger → steps → output", "n8n workflows", "Calling Ollama from n8n", "Human-in-the-loop approval", "Logs and safety"] },
    tools: ["n8n", "Ollama", "Docker Engine"],
    explain: [
      "<b>Automation</b> means letting software do repeated tasks for you. Every workflow has the same shape: a <b>trigger</b> (something happens), one or more <b>steps</b> (do work), and an <b>output</b> (save, send, notify).",
      "<b>n8n</b> is a workflow tool where each step is a node — like Flowise, but for connecting apps: files, email, Google Sheets, Telegram, databases and AI models. You can run it on your own server with Docker.",
      "Our workflow: <b>Trigger</b> — every morning (or by clicking 'Execute'); <b>Step 1</b> — read the circular text file; <b>Step 2</b> — send it to Ollama with the prompt 'Summarise in 5 bullet points for students'; <b>Step 3</b> — save the summary into a 'for-review' folder.",
      "Notice what is <b>not</b> automated: sending the summary to students. A teacher reads and approves it first. This is called <b>human-in-the-loop</b>. AI can misread a date or a fee amount — a person must check before anything is sent or acted on.",
      "Good automations are also <b>logged</b> (n8n keeps an execution history) and <b>safe</b> (no passwords inside workflows; use n8n credentials)."
    ],
    concepts: cards([
      ["⚙️", "Automation", "Software doing repeated tasks for you.", "k"],
      ["⏰", "Trigger", "The event that starts a workflow.", "o", "schedule, new file, form"],
      ["🔗", "Workflow", "Trigger + steps + output connected together.", "b"],
      ["🌐", "HTTP Request node", "Calls any API — here, Ollama.", "t"],
      ["🙋", "Human-in-the-loop", "A person approves before action.", "g"],
      ["📜", "Execution log", "History of every run and its data.", "n"],
      ["🔑", "Credentials", "Stored secrets used by nodes.", "r", "never paste passwords in a node"],
      ["🐳", "Self-hosting", "Running the tool on your own server.", "p", "docker run n8n"]
    ]),
    visuals: [
      { title: "⚙️ Our workflow", html: flow([["⏰", "Trigger<br>schedule 8 AM / manual", "o"], ["📄", "Read circular.txt", "n"], ["🧠", "HTTP Request → Ollama<br>summarise in 5 points", "p"], ["💾", "Save to for-review/", "b"], ["🙋", "Teacher approves → shares", "g"]]) },
      { title: "🙋 Why keep a human in the loop?", html: vs(
        { title: "Fully automatic", icon: "🤖", color: C.r, points: ["AI misreads '₹1,500' as '₹15,000' → sent to 200 parents", "No one notices until complaints", "Trust is lost"] },
        { title: "Human-in-the-loop", icon: "🙋", color: C.g, points: ["AI drafts the summary in seconds", "Teacher checks dates and amounts in 1 minute", "Only correct information is shared"] }) },
      { title: "🌐 The HTTP Request node settings", html: cheat([["Method: POST", "We are sending data", "o"], ["URL: http://host.docker.internal:11434/api/generate", "Ollama on the host PC, seen from the n8n container", "b"], ["Body (JSON): {\"model\":\"llama3.2\", \"prompt\": …, \"stream\": false}", "Same JSON as Lesson 4.3", "p"], ["Output field: response", "Use {{ $json.response }} in the next node", "g"]]) },
      { after: "steps", title: "🎮 Automate fully, or keep a human?", html: game("classify", { title: "Should a human approve before this runs?", options: ["Human approves", "Can be automatic"],
        items: [["Sending exam-fee reminders to all parents", "Human approves", "Money + many people — check first."], ["Backing up the lab's project folder every night", "Can be automatic", "Low risk, easy to undo."],
          ["Posting an AI-written notice on the college website", "Human approves", "Public and official."], ["Saving AI summaries into a review folder", "Can be automatic", "Nobody sees them until approved."], ["Marking students absent based on face recognition", "Human approves", "High impact on students — must be checked."]] }) }
    ],
    facts: ["n8n describes itself as 'fair-code': the source is available and you can self-host it, with some limits on commercial resale.",
      "Indian businesses use workflow automation for invoices, GST reminders, WhatsApp order updates and attendance reports.",
      "A good rule: automate the <i>preparation</i>, keep a human on the <i>decision</i> — especially for money, marks, health and public notices."],
    terms: [["Workflow", "connected automated steps", "🔗"], ["Trigger", "what starts the workflow", "⏰"], ["Node", "one step", "🟦"], ["Execution", "one run of the workflow", "▶️"],
      ["Expression", "{{ }} code to use earlier data", "🧮"], ["Cron / schedule", "run at fixed times", "🗓️"], ["Human-in-the-loop", "person approves", "🙋"], ["host.docker.internal", "the host PC as seen from a container", "🐳"], ["Webhook", "URL that starts a workflow when called", "🪝"]],
    steps: [
      { do: "Let Ollama accept connections from Docker containers (Linux): edit the service and restart.", cmd: "sudo systemctl edit ollama\n# add these two lines, then save:\n# [Service]\n# Environment=\"OLLAMA_HOST=0.0.0.0\"\nsudo systemctl restart ollama", see: "Ollama restarts. (On Windows/Mac the desktop app usually works without this.)" },
      { do: "Start n8n with Docker, sharing a folder for files.", cmd: "mkdir -p ~/n8n-files/for-review\ndocker run -it --rm -p 5678:5678 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v n8n_data:/home/node/.n8n \\\n  -v ~/n8n-files:/files \\\n  -e N8N_RESTRICT_FILE_ACCESS_TO=/files \\\n  docker.n8n.io/n8nio/n8n", see: "Editor is now accessible via: http://localhost:5678" },
      { do: "Open http://localhost:5678, create the owner account, then <b>Create Workflow</b>.", see: "An empty workflow canvas." },
      { do: "Add nodes: <b>Manual Trigger</b> → <b>Read/Write Files from Disk</b> (read /files/circular.txt) → <b>Extract from File</b> (text) → <b>HTTP Request</b> (settings above).", see: "Four connected nodes." },
      { do: "Add a final <b>Read/Write Files from Disk</b> node in write mode to save the summary to /files/for-review/summary.txt. Click <b>Execute workflow</b>.", see: "Green ticks on every node and a new summary.txt in ~/n8n-files/for-review." },
      { do: "Open the summary as the 'teacher': check dates and amounts against the original. Only then share it.", see: "A checked summary — and a note of any AI mistake you caught." }
    ],
    example: { run: false, title: "The prompt used in the HTTP Request node (n8n expression)", code: "{\n  \"model\": \"llama3.2\",\n  \"stream\": false,\n  \"options\": { \"temperature\": 0 },\n  \"prompt\": \"Summarise this college circular for students in 5 short bullet points. Keep every date, time and amount exactly as written. Do not add anything.\\n\\n{{ $json.data }}\"\n}",
      note: "<code>{{ $json.data }}</code> is an n8n expression — it inserts the text from the previous node. 'Keep every date, time and amount exactly as written' reduces mistakes, but the human check is still required." },
    mistakes: [["HTTP Request: connect ECONNREFUSED", "n8n (inside Docker) cannot reach Ollama. Use host.docker.internal with --add-host, and set OLLAMA_HOST=0.0.0.0."],
      ["Read file: The file does not exist", "Inside the container the folder is /files, not ~/n8n-files."],
      ["Access to the file is not allowed", "Newer n8n versions limit file access. Start the container with -e N8N_RESTRICT_FILE_ACCESS_TO=/files (as in step 2)."],
      ["Workflow lost after restart", "You forgot the -v n8n_data:/home/node/.n8n volume."],
      ["Sending AI output directly to everyone", "Always route through a review step for anything public or important."]],
    practice: "Extend the workflow with a <b>Schedule Trigger</b> (every weekday at 8:15 AM) and an <b>IF</b> node: if the circular contains the word 'fee' or 'exam', add '⚠️ CHECK AMOUNTS/DATES' at the top of the summary file. Export your workflow (… → Download) and submit the JSON.",
    quiz: [
      { q: "Every workflow has which three parts?", o: ["Input, CPU, output", "Trigger, steps, output", "Model, token, answer", "Login, logout, error"], a: 1, why: "Something starts it, work happens, result saved/sent." },
      { q: "Why keep a human approval step?", o: ["AI can make mistakes; a person checks before anything is sent or acted on", "n8n requires it", "To slow things down", "It is cheaper"], a: 0, why: "Human-in-the-loop protects people." },
      { q: "From inside a Docker container, which host name reaches Ollama on the PC?", o: ["localhost", "host.docker.internal", "ollama.com", "127.0.0.2"], a: 1, why: "localhost inside a container means the container itself." },
      { q: "n8n's web editor runs on port…", o: ["3000", "5678", "11434", "7860"], a: 1, why: "http://localhost:5678" },
      { q: "Which task should NOT be fully automatic?", o: ["Nightly backup", "Saving drafts to a review folder", "Sending fee reminders to all parents", "Logging executions"], a: 2, why: "Money + many people = check first." }
    ],
    links: [["n8n — docs", "https://docs.n8n.io"], ["n8n — Docker install", "https://docs.n8n.io/hosting/installation/docker/"], ["n8n — HTTP Request node", "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/"]]
  });

  // 8.3 Responsible AI
  LK.add("ai", 7, 2, {
    hero: { icon: "⚖️", color: C.n, line: "Powerful tools need responsible builders. Learn to spot bias, protect privacy and design AI that is fair, safe and honest.",
      learn: ["Bias and fairness", "Privacy & India's DPDP Act", "Explainability", "Deepfakes & misuse", "Risk checklist", "Writing an AI use policy"] },
    tools: ["India data & language platforms"],
    explain: [
      "AI systems learn from data made by people — and people's data contains unfairness. If a face-recognition model is trained mostly on light-skinned faces, it may work worse for darker skin. This is <b>bias</b>, and it can hurt real people.",
      "<b>Privacy</b>: AI apps often handle names, phone numbers, photos and voices. India's <b>Digital Personal Data Protection (DPDP) Act, 2023</b> says organisations must take consent, use data only for the stated purpose, keep it safe and delete it when no longer needed.",
      "<b>Explainability</b>: if an AI decides who gets a scholarship, students deserve to know why. Simple, explainable models (like the decision tree in Lesson 2.2) are often better for important decisions than black boxes.",
      "<b>Misuse</b>: the same tools can make <b>deepfake</b> videos, fake voices for scam calls, or fake news. As builders we add safeguards, and as citizens we verify before sharing.",
      "A practical habit: for every AI project ask four questions — <b>Is it fair? Is it private? Can we explain it? Is it actually useful?</b> — and write down how you will handle each risk."
    ],
    concepts: cards([
      ["⚖️", "Bias", "Unfair results for some groups, often from unbalanced data.", "r"],
      ["🤝", "Fairness", "Similar people get similar treatment.", "g"],
      ["🔒", "Privacy", "Control over one's personal data.", "b"],
      ["✋", "Consent", "Clear permission before collecting data.", "t"],
      ["🔍", "Explainability", "Being able to say why the AI decided something.", "p"],
      ["🎭", "Deepfake", "AI-made fake video, image or voice of a real person.", "k"],
      ["🙋", "Accountability", "A human is responsible for the AI's use.", "o"],
      ["📜", "AI use policy", "Written rules for using AI in a team.", "n"]
    ]),
    visuals: [
      { title: "🧭 Four questions for every AI project", html: `<div class="lk-4q">${[["⚖️", "Is it fair?", "Does it work equally well for all students — girls and boys, Tamil and English medium, rural and urban?", C.r], ["🔒", "Is it private?", "What personal data does it use? Who can see it? When is it deleted? Did people consent?", C.b], ["🔍", "Can we explain it?", "Can we tell a student why the AI decided this?", C.p], ["🎯", "Is it useful?", "Does it actually help, or is AI being used just for show?", C.g]].map(([i, t, d, c], k) => `<div style="--nc:${c}; --i:${k}"><span>${i}</span><b>${t}</b><p>${d}</p></div>`).join("")}</div>` },
      { title: "📷 Case study: face-recognition attendance", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th>Risk</th><th>What could go wrong</th><th>Fix</th></tr></thead><tbody>
        <tr><td>⚖️ Bias</td><td>Works worse for some skin tones or with spectacles/hijab → wrongly marked absent</td><td>Test accuracy for every group; manual override by teacher</td></tr>
        <tr><td>🔒 Privacy</td><td>Face photos leaked or reused for other purposes</td><td>Consent forms; store only face templates; delete at course end; DPDP compliance</td></tr>
        <tr><td>🎭 Misuse</td><td>Used to track students outside class</td><td>Written purpose limit; access only to class teacher</td></tr>
        <tr><td>🔍 Errors</td><td>Absent student marked present by a photo of their face</td><td>Liveness check; teacher spot-checks</td></tr></tbody></table></div>` },
      { title: "📜 Responsible AI — key moments", html: timeline([["2018", "NITI Aayog publishes India's National Strategy for Artificial Intelligence ('AI for All').", "n"], ["2021", "NITI Aayog releases 'Principles for Responsible AI'.", "b"], ["2023", "India passes the Digital Personal Data Protection (DPDP) Act.", "g"], ["2024", "Government launches the IndiaAI Mission to build compute, datasets and skills.", "o"], ["2025", "DPDP Rules are notified, setting out how the Act will be applied.", "p"]]) },
      { after: "steps", title: "🎮 Spot the risk", html: game("classify", { title: "Which risk is this mainly about?", options: ["Bias", "Privacy", "Misuse"],
        items: [["A loan app's AI rejects more applicants from certain pin codes", "Bias"], ["A chatbot stores students' phone numbers in a public spreadsheet", "Privacy"],
          ["A fake voice of the Principal asks parents to pay fees to a new UPI ID", "Misuse"], ["A speech app understands city accents well but not village accents", "Bias"], ["Uploading classmates' photos to a face-swap app without asking", "Privacy"], ["Using an AI to write fake product reviews", "Misuse"]] }) }
    ],
    facts: ["Deepfake voice scams are rising in India: criminals clone a relative's voice from social-media videos and call asking for urgent money. Always verify by calling back on a known number.",
      "Report cyber fraud in India by calling 1930 or at cybercrime.gov.in.",
      "The DPDP Act, 2023 allows penalties of up to ₹250 crore for failing to take reasonable security safeguards against a personal data breach."],
    terms: [["Bias", "unfair, systematic error for a group", "⚖️"], ["Fairness", "equal treatment", "🤝"], ["Personal data", "information that identifies a person", "🪪"], ["Consent", "clear permission", "✋"],
      ["Purpose limitation", "use data only for the stated purpose", "🎯"], ["Data minimisation", "collect only what's needed", "✂️"], ["Explainability", "showing why a decision was made", "🔍"], ["Deepfake", "AI-generated fake media of a real person", "🎭"],
      ["Accountability", "a human is responsible", "🙋"], ["DPDP Act", "India's 2023 personal data law", "📜"]],
    steps: [
      { do: "In teams, pick an AI idea from your college (face attendance, AI marks predictor, chatbot for admissions…).", see: "One idea per team." },
      { do: "Answer the four questions (fair? private? explainable? useful?) for your idea.", see: "Four short paragraphs." },
      { do: "List 3 risks and a fix for each, like the case-study table.", see: "A 3-row risk table." },
      { do: "Check the DPDP basics: what personal data, whose consent, how long kept, who can access.", see: "A data box: data type · purpose · consent · retention · access." },
      { do: "Write a 5-line <b>AI use policy</b> for your Fab Lab (see Worked example) and present it in 2 minutes.", see: "A policy poster to put up in the lab." }
    ],
    example: { run: false, outputLabel: "Sample policy (adapt for your lab)", title: "A 5-line AI use policy for the Fab Lab", code: "Fab Lab — AI Use Policy",
      output: "1. We never paste personal data (names + marks, phone numbers, Aadhaar, photos) into online AI tools; we use local models for such data.\n2. Every AI answer used in reports is checked against a reliable source, and AI help is mentioned honestly.\n3. We collect photos or voices only with written consent, and delete them when the project ends.\n4. AI may draft, but a human approves anything sent to students, parents or the public.\n5. We test our AI projects for fairness across different groups before demonstrating them.",
      note: "Keep it short enough to remember. A policy nobody reads does not protect anyone." },
    mistakes: [["'The AI decided, not me'", "A person is always accountable for how AI is used."],
      ["Collecting more data 'just in case'", "Collect only what the project needs (data minimisation)."],
      ["Testing only on your own team", "Test with people of different backgrounds, accents and appearances."],
      ["Sharing a shocking video before checking", "Verify the source; deepfakes spread fast."]],
    practice: "Prepare a 1-page <b>AI Impact Card</b> for your team's Unit 6 or 7 project: purpose, data used, who could be harmed, 3 risks with fixes, how a user can complain or opt out, and a one-line verdict.",
    quiz: [
      { q: "Which Indian law protects personal data?", o: ["IT Act 2000 only", "The Digital Personal Data Protection (DPDP) Act, 2023", "RTI Act", "Consumer Protection Act"], a: 1, why: "DPDP Act, 2023." },
      { q: "A speech app works badly for village accents. This is…", o: ["Bias", "Privacy", "Encryption", "Overclocking"], a: 0, why: "Unequal performance across groups." },
      { q: "A cloned voice asking for money on a new UPI ID is…", o: ["A helpful feature", "Misuse (a deepfake scam)", "Data minimisation", "Fairness"], a: 1, why: "Verify by calling back on a known number." },
      { q: "Data minimisation means…", o: ["Compressing files", "Collecting only the data you need", "Deleting the model", "Using small fonts"], a: 1, why: "Less data = less risk." },
      { q: "Where can cyber fraud be reported in India?", o: ["1930 / cybercrime.gov.in", "100 only", "Any social media", "Nowhere"], a: 0, why: "National cybercrime helpline and portal." }
    ],
    links: [["MeitY — Data protection framework (DPDP)", "https://www.meity.gov.in/data-protection-framework"], ["NITI Aayog — Responsible AI", "https://www.niti.gov.in/sites/default/files/2021-02/Responsible-AI-22022021.pdf"], ["National Cyber Crime Reporting Portal", "https://cybercrime.gov.in"]]
  });
})();
