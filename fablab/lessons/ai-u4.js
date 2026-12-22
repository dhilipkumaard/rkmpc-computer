/* AI · Unit 4 — Generative AI & LLMs. Model answers differ every run; outputs are labelled as examples. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, timeline, tree } = LK;

  // 4.1 What an LLM really is
  LK.add("ai", 3, 0, {
    hero: { icon: "💬", color: C.p, line: "Find out what really happens inside ChatGPT-style models — and why they sometimes confidently get things wrong.",
      learn: ["Tokens", "Next-token prediction", "Training on huge text", "Temperature", "Context window", "Hallucinations & fact-checking"] },
    tools: ["Ollama", "Hugging Face (transformers + hub)"],
    explain: [
      "A <b>Large Language Model (LLM)</b> is a very big neural network trained on a huge amount of text — books, websites, code. Its job during training is simple: <b>predict the next piece of text</b>.",
      "Text is cut into small pieces called <b>tokens</b>. A token can be a whole word (\"Chennai\"), part of a word (\"un\" + \"believ\" + \"able\"), a space or a punctuation mark. Llama 3.2's vocabulary has about 1.28 lakh different tokens.",
      "When you ask a question, the model looks at all the tokens so far and gives a <b>probability</b> for every possible next token. It picks one, adds it to the text, and repeats — token by token — until the answer is complete. It is like the phone keyboard's word suggestion, but trillions of times better trained.",
      "<b>Temperature</b> controls how adventurous the choice is. Low temperature → it almost always picks the most likely token (safe, repeatable). High temperature → it sometimes picks less likely tokens (creative, but riskier).",
      "Because the model predicts <i>likely-sounding</i> text, it can produce a confident answer that is completely false. This is called a <b>hallucination</b>. An LLM has no live internet and no memory of you unless an app gives it that information. Always check facts, dates, numbers and references from a reliable source."
    ],
    concepts: cards([
      ["💬", "LLM", "A huge neural network that predicts the next token of text.", "p", "Llama, Gemma, GPT, Claude"],
      ["🧩", "Token", "A small piece of text — word, part of word or symbol.", "b", "\"Chen\" + \"nai\""],
      ["🎲", "Probability", "How likely each possible next token is.", "t"],
      ["🌡️", "Temperature", "Low = safe and repeatable; high = creative and random.", "o", "0.2 vs 1.2"],
      ["🪟", "Context window", "How many tokens the model can 'see' at once.", "g", "Llama 3.2: 128K tokens"],
      ["🏋️", "Pre-training", "Learning language from huge text by predicting next tokens.", "n"],
      ["🎓", "Instruction tuning", "Extra training so the model follows instructions and chats politely.", "y"],
      ["🌀", "Hallucination", "A confident answer that is false or made up.", "r"]
    ]),
    visuals: [
      { title: "🔁 How an LLM writes an answer — one token at a time", html: cycle([["📥", "Read all tokens so far", "n"], ["🧠", "Neural network computes scores", "p"], ["🎲", "Turn scores into probabilities", "b"], ["☝️", "Pick one token (temperature)", "o"], ["➕", "Add it to the text", "g"]], "Prompt: \"The capital of Tamil Nadu is\" → \" Chennai\" → \".\" → (stop)") },
      { title: "🌡️ Try it: next-token probabilities and temperature", html: `<div class="wdg" data-widget="temp"></div>`, caption: "Illustrative scores for one prompt (not from a real model). The maths — softmax with temperature — is exactly what real LLMs use." },
      { title: "🧩 What tokens look like", html: `
        <div class="lk-tok">${["The", " capital", " of", " Tamil", " Nadu", " is", " Chennai", "."].map((t, i) => `<span style="--nc:${[C.p, C.b, C.t, C.g, C.o, C.k, C.y, C.n][i]}">${t.replace(" ", "␣")}</span>`).join("")}</div>
        <p class="small">␣ marks a space — most tokenizers keep the space with the next word. Long or rare words are split into several tokens. Tamil and Hindi text often needs <b>more tokens</b> than the same sentence in English, which makes it slower and costlier on paid APIs.</p>` },
      { title: "🧱 How a chat model is made", html: layers([["1 · Pre-training", "predict the next token on trillions of tokens of text — learns language and facts", "n"], ["2 · Instruction tuning", "trained on question → good answer examples", "b"], ["3 · Feedback / safety tuning", "humans rate answers; model learns to be helpful and refuse harmful requests", "g"], ["4 · Your app", "system prompt + your question + any documents you give it", "o"]]) },
      { after: "steps", title: "🎮 Can you trust it? Check or trust?", html: game("classify", { title: "Should you double-check this LLM answer?", options: ["Must check", "Low risk"],
        items: [["Exact date when a Tamil Nadu scheme started", "Must check", "Dates and numbers are common hallucinations."], ["Ideas for a college fest name", "Low risk", "Creative ideas cannot be 'wrong'."],
          ["A medicine dosage", "Must check", "Health facts must come from a doctor or official source."], ["Rewriting your own paragraph in simpler English", "Low risk", "You can see and judge the result yourself."],
          ["Book references with page numbers for your report", "Must check", "Models often invent references."], ["Today's petrol price", "Must check", "The model has no live internet — it cannot know today's price."]] }) }
    ],
    facts: ["Llama 3.2 (released 25 September 2024) comes in 1B and 3B sizes that run on a normal laptop, with a context window of 128K tokens.",
      "The 'T' in GPT stands for <b>Transformer</b> — the network design published by Google researchers in 2017 in the paper 'Attention Is All You Need'.",
      "Indian efforts like AI4Bharat (IIT Madras), Sarvam AI and the government's Bhashini mission build models and datasets specially for Indian languages."],
    terms: [["LLM", "large language model", "💬"], ["Token", "small piece of text", "🧩"], ["Vocabulary", "all tokens a model knows", "📖"], ["Next-token prediction", "guessing what comes next", "🔮"],
      ["Temperature", "randomness of choices", "🌡️"], ["Context window", "max tokens the model sees at once", "🪟"], ["Parameters", "the model's learned weights (e.g. 3B = 3 billion)", "🧮"], ["Pre-training", "learning from huge text", "🏋️"],
      ["Fine-tuning", "extra training for a specific style or task", "🎓"], ["Hallucination", "confident but false answer", "🌀"], ["Knowledge cut-off", "date after which the model knows nothing", "📅"], ["Prompt", "the text you give the model", "✍️"]],
    steps: [
      { do: "Install Ollama (Linux). On Windows/macOS use the installer from ollama.com.", cmd: "curl -fsSL https://ollama.com/install.sh | sh\nollama --version", see: "ollama version is 0.x.x" },
      { do: "Download and chat with Llama 3.2 (3B, about 2 GB — download once in the lab).", cmd: "ollama run llama3.2", see: "A >>> prompt. Type a question and press Enter. Type /bye to exit." },
      { do: "Ask 5 factual questions about Tamil Nadu (e.g. year of formation of a district, number of districts, a minister's name, a dam's height).", see: "Confident answers — some may be wrong." },
      { do: "Check every answer with a reliable source (tn.gov.in, a textbook, Wikipedia with references). Mark ✅ or ❌ in a table.", see: "Your table. Most groups find at least one hallucination." },
      { do: "Ask the same creative question 3 times (e.g. 'Give a slogan for our Fab Lab').", see: "Three different answers — generation is random by default." },
      { do: "Inside the chat, lower the temperature and ask again.", cmd: "/set parameter temperature 0\nGive a slogan for our Fab Lab", see: "Answers become more repeatable." }
    ],
    example: { run: false, title: "A fact-check log (what your table should look like)", code: "Question                                   | Model answer            | Source says        | OK?\n-------------------------------------------|-------------------------|--------------------|----\nWhen was the state renamed Tamil Nadu?     | 1969                    | 14 January 1969    | ✅\nHow many districts does Tamil Nadu have?   | (model's number)        | (official number)  | ?\nHeight of Mettur dam?                      | (model's number)        | (official number)  | ?\n…                                          |                         |                    |",
      note: "Do not trust the model's numbers — fill the 'Source says' column only from official or reliable sources, and write the source link below the table." },
    mistakes: [["Error: could not connect to ollama app, is it running?", "Start it: ollama serve (Linux) or open the Ollama app (Windows/Mac)."],
      ["Download is very slow or stops", "Download once on the lab server and share; models are stored in ~/.ollama/models."],
      ["Model replies very slowly", "Use the smaller model: ollama run llama3.2:1b, and close other heavy programs."],
      ["Believing a confident answer", "Confidence is not correctness. Verify facts, numbers and references every time."]],
    practice: "Make a <b>Hallucination Hunt</b> poster: 5 questions, the model's answers, the correct answers with sources, and a ✅/❌ score. Add one line: 'An LLM is good for …, but not for …'.",
    quiz: [
      { q: "At its core, an LLM is trained to…", o: ["Search Google", "Predict the next token", "Store a database of facts", "Translate only"], a: 1, why: "Everything comes from next-token prediction." },
      { q: "What is a hallucination?", o: ["A slow answer", "A confident but false answer made up by the model", "An image output", "A network error"], a: 1, why: "It sounds right but is false." },
      { q: "Low temperature makes answers…", o: ["More random", "Longer", "More repeatable and safe", "In Tamil"], a: 2, why: "It almost always picks the most likely token." },
      { q: "Can a local LLM tell you today's petrol price?", o: ["No — it has no live internet unless an app gives it data", "Yes, always", "Only in English", "Only at night"], a: 0, why: "Its knowledge stops at training time." },
      { q: "'3B' in Llama 3.2 3B means…", o: ["3 bytes", "3 billion parameters", "3rd version", "3 GB of RAM exactly"], a: 1, why: "B = billion parameters (weights)." }
    ],
    links: [["Ollama — model library", "https://ollama.com/library"], ["Ollama — docs", "https://docs.ollama.com"], ["Hugging Face — free LLM course", "https://huggingface.co/learn/llm-course"]]
  });

  // 4.2 Local vs cloud models
  LK.add("ai", 3, 1, {
    hero: { icon: "🏠", color: C.t, line: "Run AI on your own PC or use a big cloud model? Learn to choose like an engineer: privacy, cost, speed and quality.",
      learn: ["Local models (Ollama)", "Cloud models & APIs", "Model size & RAM", "Quantisation", "Privacy & data laws", "Benchmarking two models"] },
    tools: ["Ollama", "Open WebUI", "Hugging Face (transformers + hub)"],
    explain: [
      "A <b>local model</b> runs on your own computer. Your text never leaves the machine, it works without internet, and there is no per-question bill. But laptop-sized models (1–8 billion parameters) are less knowledgeable than the biggest models.",
      "A <b>cloud model</b> runs on a company's servers and you reach it through a website or an <b>API</b> (with a key). Cloud models are much bigger and stronger, but your data is sent to another company, you need internet, and heavy use costs money.",
      "Bigger models need more memory. Tools like Ollama use <b>quantisation</b> — storing each weight in about 4 bits instead of 16 — so a 3-billion-parameter model fits in a 2 GB download and runs on an 8 GB RAM laptop.",
      "Choosing is an engineering decision. Student marks, medical notes or an internal college circular should stay <b>local</b>. Writing a public poster caption can use a <b>cloud</b> tool. India's Digital Personal Data Protection (DPDP) Act also makes organisations responsible for how they handle people's personal data.",
      "The only honest way to compare models is a small <b>benchmark</b>: the same prompts, scored the same way, with speed measured."
    ],
    concepts: cards([
      ["🏠", "Local model", "Runs on your own computer. Private, offline, free per use.", "t", "Ollama + llama3.2"],
      ["☁️", "Cloud model", "Runs on company servers via website or API.", "b"],
      ["🔑", "API key", "A secret password that lets your program use a cloud API.", "r", "Never put it in GitHub!"],
      ["🗜️", "Quantisation", "Storing weights with fewer bits so models fit in less memory.", "p", "Q4 = about 4 bits per weight"],
      ["💾", "RAM", "Memory the model needs while running.", "o", "3B model → 8 GB laptop OK"],
      ["⚡", "Tokens / second", "Speed of generation.", "y"],
      ["🔒", "Privacy", "Keeping personal data from going where it shouldn't.", "g"],
      ["📏", "Benchmark", "Same tests on different models, scored fairly.", "n"]
    ]),
    visuals: [
      { title: "🏠 vs ☁️", html: vs(
        { title: "Local (Ollama)", icon: "🏠", color: C.t, points: ["Data stays on your PC 🔒", "Works offline", "No per-question cost", "Smaller, less knowledgeable", "Speed depends on your hardware"] },
        { title: "Cloud (web / API)", icon: "☁️", color: C.b, points: ["Strongest models", "Fast on big servers", "Data leaves the college", "Needs internet", "May cost money per use"] }) },
      { title: "📦 Model sizes in Ollama (download sizes)", html: stats([["1.3 GB", "llama3.2:1b · 1B parameters", "t"], ["2.0 GB", "llama3.2 · 3B parameters", "b"], ["4.7 GB", "llama3.1 · 8B parameters", "p"], ["43 GB", "llama3.3 · 70B — server only", "r"]]), caption: "Sizes from Ollama's model library (4-bit quantised). Bigger = usually smarter but slower and needs more RAM." },
      { title: "🧭 Which one should I use?", html: tree("Does the task involve personal or confidential data?", [["Yes — marks, phone numbers, health, internal documents", "🏠 Local model", "t"], ["No — public info, creative writing, general learning", "☁️ Cloud is fine (if allowed)", "b"], ["Offline lab / no internet", "🏠 Local model", "g"], ["Needs the very best reasoning", "☁️ Cloud (with care)", "o"]]) },
      { after: "steps", title: "🎮 Local or cloud?", html: game("classify", { title: "Local or cloud — which fits best?", options: ["Local", "Cloud"],
        items: [["Summarise 200 students' marks and phone numbers", "Local", "Personal data must stay inside."], ["Write a poster caption for Science Day", "Cloud", "Public, creative, no personal data."],
          ["Chatbot for a village with no internet", "Local", "Works offline."], ["Analyse a hospital's patient notes", "Local", "Health data is highly sensitive."], ["Brainstorm project names", "Cloud", "Nothing private involved."], ["Answer questions about the college's unpublished exam paper", "Local", "Confidential documents stay inside."]] }) }
    ],
    facts: ["Ollama's library lists the 3B Llama 3.2 as a 2.0 GB download and the 1B as 1.3 GB — small enough for lab PCs.",
      "India's Digital Personal Data Protection Act, 2023 sets rules for how organisations collect and use personal data, with penalties for breaches.",
      "Quantisation is like compressing a photo: a little detail is lost, but the file becomes much smaller and still looks good."],
    terms: [["Local model", "runs on your computer", "🏠"], ["Cloud model", "runs on remote servers", "☁️"], ["API", "a way for programs to talk to a service", "🔌"], ["API key", "secret that authorises API use", "🔑"],
      ["Quantisation", "fewer bits per weight", "🗜️"], ["Parameters", "learned weights; 3B = 3 billion", "🧮"], ["Latency", "waiting time before the reply starts", "⏱️"], ["Tokens/sec", "generation speed", "⚡"],
      ["Benchmark", "fair comparison test", "📏"], ["DPDP Act", "India's personal data protection law (2023)", "🔒"]],
    steps: [
      { do: "Download the small model as well.", cmd: "ollama pull llama3.2:1b\nollama list", see: "Both llama3.2:latest (2.0 GB) and llama3.2:1b (1.3 GB) in the list." },
      { do: "Prepare 5 prompts in a text file: 1 fact, 1 maths word problem, 1 explanation for a 10th-standard student, 1 email in formal English, 1 translation to Tamil.", see: "prompts.txt with 5 lines." },
      { do: "Run each prompt on both models with <code>--verbose</code> to see the speed.", cmd: "ollama run llama3.2:1b --verbose \"Explain what a router does in 3 lines\"\nollama run llama3.2 --verbose \"Explain what a router does in 3 lines\"", see: "The answer, then timing lines including 'eval rate: … tokens/s'." },
      { do: "Score each answer 1–5 for correctness and clarity. Record speed (tokens/s).", see: "A 5 × 2 score table plus speeds." },
      { do: "Check memory use while a model is loaded.", cmd: "ollama ps", see: "Loaded model, its size in memory and whether it runs on CPU or GPU." },
      { do: "Write 3 rules for your college: when to use local, when cloud is fine, what must never be pasted into any AI tool.", see: "A short 'AI use policy' for your lab." }
    ],
    example: { run: false, outputLabel: "Example output (your numbers will differ)", title: "Measure speed with --verbose", code: "ollama run llama3.2:1b --verbose \"Explain what a router does in 3 lines\"",
      output: "A router connects different networks and forwards data packets between them…\n\ntotal duration:       3.1s\nload duration:        0.6s\nprompt eval count:    35 token(s)\neval count:           62 token(s)\neval rate:            24.8 tokens/s",
      note: "'eval rate' is the generation speed. On the same PC, the 1B model is usually faster than the 3B model; the 3B model usually gives better answers. Your benchmark shows the trade-off with real numbers." },
    mistakes: [["Pasting student data into a public chatbot", "Never do this. Use a local model or remove names and phone numbers first."],
      ["Committing an API key to GitHub", "Keep keys in environment variables or a .env file listed in .gitignore. Rotate the key if it leaks."],
      ["Comparing models with different prompts", "A fair benchmark uses the exact same prompts and scoring rules."],
      ["Error: model requires more system memory", "Use a smaller model (llama3.2:1b) or close other programs."]],
    practice: "Create a one-page <b>model report card</b>: two models × five prompts, scores, speeds, and a final recommendation for your Fab Lab (which model for which job). Include one rule about personal data.",
    quiz: [
      { q: "Why use a local model for student data?", o: ["It is always smarter", "The data never leaves our computer", "It needs internet", "It is newer"], a: 1, why: "Privacy — nothing is sent to another company." },
      { q: "Quantisation makes a model…", o: ["Bigger and slower", "Smaller so it fits in less memory", "Able to browse the internet", "Speak more languages"], a: 1, why: "Fewer bits per weight." },
      { q: "Where should an API key be stored?", o: ["In the README", "In a public GitHub repo", "In an environment variable / .env not committed", "In the prompt"], a: 2, why: "Keys are secrets." },
      { q: "What does 'eval rate: 25 tokens/s' tell you?", o: ["Answer accuracy", "Generation speed", "RAM size", "Number of users"], a: 1, why: "Tokens produced per second." },
      { q: "Which law in India covers handling of personal data?", o: ["Motor Vehicles Act", "DPDP Act, 2023", "Indian Contract Act", "RTI Act"], a: 1, why: "Digital Personal Data Protection Act." }
    ],
    links: [["Ollama — model library", "https://ollama.com/library"], ["Open WebUI — docs", "https://docs.openwebui.com"], ["MeitY — DPDP Act, 2023", "https://www.meity.gov.in/data-protection-framework"]]
  });

  // 4.3 Using the Ollama API
  LK.add("ai", 3, 2, {
    hero: { icon: "🔌", color: C.o, line: "Talk to an LLM from your own Python program — the first step to building any AI app.",
      learn: ["What an API is", "HTTP POST & JSON", "Port 11434", "/api/generate vs /api/chat", "Calling from Python", "System prompts"] },
    tools: ["Ollama", "Postman", "Python 3 + venv"],
    explain: [
      "An <b>API</b> (Application Programming Interface) is a door that lets one program use another program. A restaurant waiter is a good picture: you (the app) give the order to the waiter (the API), the kitchen (the model) cooks, and the waiter brings back the food (the answer).",
      "When Ollama is running, it opens a small web server on your own computer at <b>http://localhost:11434</b>. Any program — Python, JavaScript, Postman, even curl — can send it a request.",
      "We send an HTTP <b>POST</b> request with a <b>JSON</b> body: which model, and what prompt. Ollama replies with JSON too. The answer text is inside the <code>\"response\"</code> field for <code>/api/generate</code>, or inside <code>\"message\" → \"content\"</code> for <code>/api/chat</code>.",
      "<code>/api/chat</code> takes a list of messages with roles: <b>system</b> (rules for the assistant), <b>user</b> (questions) and <b>assistant</b> (earlier answers). Sending the earlier messages again is how a chatbot 'remembers' the conversation.",
      "By default Ollama <b>streams</b> the answer piece by piece. For simple programs we set <code>\"stream\": false</code> to get the whole answer in one JSON."
    ],
    concepts: cards([
      ["🔌", "API", "A door that lets programs talk to each other.", "o", "Waiter between you and the kitchen"],
      ["🏠", "localhost", "Your own computer, as a network address.", "t", "127.0.0.1"],
      ["🚪", "Port", "A numbered door on a computer for one service.", "b", "Ollama: 11434"],
      ["📮", "POST request", "Sending data to a server to ask for something.", "p"],
      ["{ }", "JSON", "Text format for data: keys and values.", "g", "{\"model\": \"llama3.2\"}"],
      ["🧭", "Endpoint", "A specific URL path on the API.", "k", "/api/generate, /api/chat"],
      ["🎭", "System prompt", "Hidden instructions that set the assistant's role.", "y"],
      ["🌊", "Streaming", "Receiving the answer in small pieces as it is generated.", "n"]
    ]),
    visuals: [
      { title: "🍽️ An API is like a waiter", html: flow([["🧑‍💻", "Your Python program", "b"], ["📮", "POST /api/generate<br>JSON request", "o"], ["🧠", "Ollama + llama3.2<br>on port 11434", "p"], ["📦", "JSON reply<br><code>\"response\"</code>", "g"], ["🖨️", "Print the answer", "t"]]) },
      { title: "📮 Request and reply — side by side", html: `
        <div class="lk-json">
          <div><p class="lk-json-h" style="--nc:${C.o}">Request → POST http://localhost:11434/api/generate</p><pre>{
  <b>"model"</b>: "llama3.2",
  <b>"prompt"</b>: "Explain MQTT in 2 lines",
  <b>"stream"</b>: false
}</pre></div>
          <div><p class="lk-json-h" style="--nc:${C.g}">Reply (shortened)</p><pre>{
  "model": "llama3.2",
  "created_at": "…",
  <b>"response"</b>: "MQTT is a lightweight…",
  "done": true,
  "eval_count": 48,
  …
}</pre></div>
        </div>`, caption: "We only need the \"response\" field. In Python: r.json()[\"response\"]." },
      { title: "💬 How /api/chat remembers", html: layers([["system", "\"You are the RKM Polytechnic help desk. Answer in simple English.\"", "y"], ["user", "\"When does the Fab Lab run?\"", "b"], ["assistant", "\"Monday and Wednesday forenoon.\" (the earlier answer)", "g"], ["user", "\"And how long is each session?\" ← new question", "o"]]), caption: "The whole list is sent every time — the model itself has no memory between calls." },
      { after: "example", title: "🔢 Put the API call in order", html: game("order", { title: "Order the steps of an API call", steps: ["Start Ollama (ollama serve)", "Build the JSON with model and prompt", "Send POST to localhost:11434/api/generate", "Ollama runs the model", "Read r.json()[\"response\"]", "Print or show the answer"] }) }
    ],
    facts: ["Port numbers go from 0 to 65535. Famous ones: 80 for web (HTTP), 443 for HTTPS, 22 for SSH — and Ollama picked 11434.",
      "Almost every AI app you see — chatbots, writing assistants, coding helpers — is just a user interface that sends prompts to an LLM API.",
      "JSON was popularised by Douglas Crockford in the early 2000s and is now the most common data format on web APIs."],
    terms: [["API", "a way for programs to talk", "🔌"], ["Endpoint", "a URL path of an API", "🧭"], ["HTTP", "the language of the web", "🌐"], ["POST", "send data to a server", "📮"],
      ["JSON", "key–value text data format", "{ }"], ["localhost", "this computer", "🏠"], ["Port", "numbered door for a service", "🚪"], ["Status code", "200 = OK, 404 = not found, 500 = server error", "🔢"],
      ["requests", "Python library for HTTP", "🐍"], ["System prompt", "role and rules for the assistant", "🎭"], ["Streaming", "answer arrives in pieces", "🌊"], ["timeout", "max seconds to wait", "⏱️"]],
    steps: [
      { do: "Make sure Ollama is running and the model is downloaded.", cmd: "ollama list\ncurl http://localhost:11434/api/tags", see: "A JSON list of your models." },
      { do: "Call the API with curl.", cmd: "curl http://localhost:11434/api/generate -d '{\"model\":\"llama3.2\",\"prompt\":\"Explain MQTT in 2 lines\",\"stream\":false}'", see: "One long JSON line containing \"response\":\"…\"." },
      { do: "Install the requests library in your environment.", cmd: "pip install requests", see: "Successfully installed requests (or already satisfied)." },
      { do: "Run the Worked example. It prints only the answer text.", see: "Two or three lines about MQTT." },
      { do: "Run the chat version with a system prompt (second part of the Worked example).", see: "An answer in the help-desk style." },
      { do: "Try it in Postman: POST to http://localhost:11434/api/generate, Body → raw → JSON, paste the request JSON, Send.", see: "Status 200 OK and the JSON reply." }
    ],
    example: { run: false, outputLabel: "Example output (your answer text will differ)", title: "Generate and chat from Python", code: "import requests\n\nURL = \"http://localhost:11434\"\n\n# 1. One-shot question with /api/generate\nr = requests.post(f\"{URL}/api/generate\", json={\n    \"model\": \"llama3.2\",\n    \"prompt\": \"Explain MQTT in 2 lines for a diploma student.\",\n    \"stream\": False,\n}, timeout=120)\nr.raise_for_status()                 # stop with an error if status is not 200\nprint(r.json()[\"response\"])\n\n# 2. Chat with a system prompt using /api/chat\nmessages = [\n    {\"role\": \"system\", \"content\": \"You are the RKM Polytechnic help desk. Reply in 2 short sentences.\"},\n    {\"role\": \"user\", \"content\": \"What should I bring to the Fab Lab?\"},\n]\nr = requests.post(f\"{URL}/api/chat\", json={\"model\": \"llama3.2\", \"messages\": messages, \"stream\": False}, timeout=120)\nprint(r.json()[\"message\"][\"content\"])",
      output: "MQTT is a lightweight messaging protocol where devices publish messages to a broker, and other devices subscribe to receive them. It is widely used in IoT because it needs very little bandwidth.\nPlease bring your ID card, a notebook and your laptop if you have one. Wear closed shoes for lab safety.",
      note: "<code>json=…</code> converts the Python dictionary into JSON automatically. <code>timeout=120</code> stops the program from waiting forever if the model is slow. <code>raise_for_status()</code> turns HTTP errors into clear Python errors." },
    mistakes: [["requests.exceptions.ConnectionError: … port=11434", "Ollama is not running. Start it with ollama serve, or open the Ollama app."],
      ["KeyError: 'response' when using /api/chat", "Chat replies use r.json()['message']['content'], not 'response'."],
      ["404 model 'llama3' not found", "Use the exact name from ollama list (e.g. llama3.2), or pull it first."],
      ["JSONDecodeError: Extra data", "You forgot \"stream\": False, so many JSON lines came back. Add it, or read the stream line by line."],
      ["ReadTimeout", "The model is slow on this PC. Increase timeout or use llama3.2:1b."]],
    practice: "Write <code>ask.py</code> that reads questions from <code>questions.txt</code> (one per line), sends each to Ollama with a system prompt of your choice, and writes question + answer into <code>answers.md</code>. Print the time taken for each answer using the <code>time</code> module.",
    quiz: [
      { q: "Which port does Ollama's API use by default?", o: ["80", "8080", "11434", "443"], a: 2, why: "http://localhost:11434" },
      { q: "With /api/generate and stream false, where is the answer text?", o: ["r.json()[\"response\"]", "r.text[0]", "r.json()[\"answer\"]", "r.status_code"], a: 0, why: "The 'response' field." },
      { q: "What does a system prompt do?", o: ["Speeds up the model", "Sets the assistant's role and rules", "Stores the API key", "Downloads the model"], a: 1, why: "It shapes every reply." },
      { q: "How does a chatbot 'remember' earlier messages?", o: ["The model saves them automatically", "Ollama saves them in a database", "The app sends the earlier messages again each time", "It cannot"], a: 2, why: "The message list is re-sent on each call." },
      { q: "HTTP status code 200 means…", o: ["Not found", "Server error", "Unauthorised", "OK — success"], a: 3, why: "200 = success." }
    ],
    links: [["Ollama — API reference", "https://docs.ollama.com/api"], ["Python requests — quickstart", "https://requests.readthedocs.io/en/latest/user/quickstart/"], ["MDN — An overview of HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"]]
  });

  // ── Widget: temperature ──
  window.FL_WIDGETS.temp = (el) => {
    const T = [[" Chennai", 6.0], [" Madras", 3.2], [" a", 1.6], [" Coimbatore", 1.4], [" the", 1.1], [" Madurai", 0.9]];
    el.innerHTML = `<h5>🌡️ Prompt: "The capital of Tamil Nadu is …"</h5>
      <div class="wdg-row"><label>temperature = <b data-v>1.0</b></label><input type="range" min="0.1" max="3" step="0.1" value="1" data-r aria-label="Temperature"></div>
      <div class="lk-bars lk-tbars" data-b></div><button type="button" class="btn btn-ghost" data-s>🎲 Sample 10 next tokens</button><div class="out" data-o style="margin-top:8px">Click sample…</div>`;
    const probs = (t) => { const ex = T.map(([, s]) => Math.exp(s / t)); const z = ex.reduce((a, b) => a + b, 0); return ex.map(x => x / z); };
    const draw = () => {
      const t = +el.querySelector("[data-r]").value; el.querySelector("[data-v]").textContent = t.toFixed(1);
      el.querySelector("[data-b]").innerHTML = probs(t).map((p, i) => `<div><span>${T[i][0].replace(" ", "␣")}</span><i style="width:${(p * 100).toFixed(1)}%"></i><b>${(p * 100).toFixed(1)}%</b></div>`).join("");
    };
    el.querySelector("[data-r]").addEventListener("input", draw);
    el.querySelector("[data-s]").addEventListener("click", () => {
      const p = probs(+el.querySelector("[data-r]").value), picks = [];
      for (let k = 0; k < 10; k++) { let r = Math.random(), i = 0; while (r > p[i] && i < p.length - 1) { r -= p[i]; i++; } picks.push(T[i][0].trim()); }
      el.querySelector("[data-o]").textContent = picks.join(" · ");
    });
    draw();
  };
})();
