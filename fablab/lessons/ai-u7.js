/* AI · Unit 7 — RAG: ask your documents. 7.1 and 7.3 examples run here (scikit-learn); the 7.2 RAG program was tested end to end against a stand-in model server. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree } = LK;
  const DATA = "../fablab/data/";

  // 7.1 Embeddings and vector search
  LK.add("ai", 6, 0, {
    hero: { icon: "🧭", color: C.t, line: "Teach the computer to find text by meaning, not just by matching words — the engine behind smart search and RAG chatbots.",
      learn: ["Keyword search and its limits", "Vectors and similarity", "Embeddings capture meaning", "Cosine similarity", "Vector databases (ChromaDB)"] },
    tools: ["ChromaDB", "Ollama", "Scikit-learn"],
    explain: [
      "Normal search matches <b>words</b>. Ask \"When does the library open?\" and a keyword search finds the sentence with 'library'. But ask \"What time can I borrow books?\" — no shared words — and it finds nothing useful. Our Worked example shows exactly this.",
      "An <b>embedding</b> is a list of numbers (a <b>vector</b>) that represents the <b>meaning</b> of a piece of text. An embedding model is trained so that sentences with similar meanings get vectors that point in similar directions — even if they use different words.",
      "Think of a map: Chennai and Kanchipuram are close; Chennai and Delhi are far. Embeddings place sentences on a 'meaning map' with hundreds of directions instead of two. 'Borrow books' lands near 'library'.",
      "We measure closeness with <b>cosine similarity</b>: 1.0 means the same direction (same meaning), 0 means unrelated. Search becomes: turn the question into a vector, then find the stored vectors with the highest similarity.",
      "A <b>vector database</b> like <b>ChromaDB</b> stores thousands of text pieces with their vectors and finds the nearest ones in milliseconds. In Ollama, the model <code>nomic-embed-text</code> makes the embeddings."
    ],
    concepts: cards([
      ["🔤", "Keyword search", "Finds text that shares the same words.", "n"],
      ["➡️", "Vector", "A list of numbers — a point/arrow in space.", "b", "[0.12, −0.40, 0.88, …]"],
      ["🧭", "Embedding", "A vector that represents the meaning of text.", "t"],
      ["📐", "Cosine similarity", "How closely two vectors point the same way (−1 to 1).", "p"],
      ["🗄️", "Vector database", "Stores vectors and finds the nearest ones fast.", "o", "ChromaDB"],
      ["🧲", "Nearest neighbours", "The stored items most similar to the query.", "g"],
      ["🔢", "Dimensions", "How many numbers are in each vector.", "y", "nomic-embed-text: 768"],
      ["🏷️", "Metadata", "Extra info saved with each chunk.", "k", "page number, file name"]
    ]),
    visuals: [
      { title: "🗺️ A meaning map (simplified to 2 directions)", html: `
        <svg class="lk-map" viewBox="0 0 420 230" role="img" aria-label="Sentences about books cluster together, food sentences cluster elsewhere; the question lands near the books cluster">
          <rect x="1" y="1" width="418" height="228" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
          ${[[70, 60, "library opens 8 AM"], [110, 95, "borrow 3 books"], [55, 110, "late-return fine"]].map(([x, y, t], i) => `<circle class="dot" style="--d:${i * 0.12}s" cx="${x}" cy="${y}" r="7" fill="${C.b}"/><text x="${x + 11}" y="${y + 4}" font-size="11.5">${t}</text>`).join("")}
          ${[[300, 60, "lunch 12:30–2"], [330, 100, "breakfast 8 AM"]].map(([x, y, t], i) => `<circle class="dot" style="--d:${0.4 + i * 0.12}s" cx="${x}" cy="${y}" r="7" fill="${C.o}"/><text x="${x - 8}" y="${y - 12}" font-size="11.5" text-anchor="middle">${t}</text>`).join("")}
          ${[[230, 185, "hostel fees each semester"], [120, 190, "bonafide certificate"]].map(([x, y, t], i) => `<circle class="dot" style="--d:${0.7 + i * 0.12}s" cx="${x}" cy="${y}" r="7" fill="${C.g}"/><text x="${x}" y="${y + 20}" font-size="11.5" text-anchor="middle">${t}</text>`).join("")}
          <polygon points="150,55 160,73 140,73" fill="${C.k}"/><text x="168" y="62" font-size="12" font-weight="700" fill="${C.k}">Q: "What time can I borrow books?"</text>
          <path class="ln" d="M148 70 L118 92" style="stroke:${C.k}"/>
        </svg>`, caption: "Real embeddings have hundreds of directions, but the idea is the same: similar meanings sit close together." },
      { title: "🔤 Keyword search vs 🧭 meaning search", html: vs(
        { title: "Keyword search (TF-IDF)", icon: "🔤", color: C.n, points: ["Matches shared words", "Fast and simple", "Fails on synonyms: 'borrow books' ≠ 'library'", "No model needed"] },
        { title: "Embedding search", icon: "🧭", color: C.t, points: ["Matches meaning", "Finds synonyms and paraphrases", "Needs an embedding model", "Base of RAG chatbots"] }) },
      { title: "🛣️ How vector search works", html: flow([["📄", "Text pieces", "n"], ["🧭", "Embedding model → vectors", "t"], ["🗄️", "Store in ChromaDB", "o"], ["❓", "Question → vector", "k"], ["🧲", "Find nearest vectors", "p"], ["📋", "Return top matches", "g"]]) },
      { after: "example", title: "📐 Cosine similarity — the angle between arrows", html: `<div class="wdg" data-widget="cosine"></div>`, caption: "Turn the second arrow. Same direction → 1.00; right angle → 0.00; opposite → −1.00." }
    ],
    facts: ["Google Search has used meaning-based models (like BERT, introduced to Search in 2019) to understand queries better than plain keyword matching.",
      "nomic-embed-text in Ollama turns each piece of text into a list of 768 numbers.",
      "Music and shopping apps use the same idea: songs or products are vectors, and 'you may also like' means 'nearest vectors'."],
    terms: [["Embedding", "vector that represents meaning", "🧭"], ["Vector", "list of numbers", "➡️"], ["Dimension", "one number position in a vector", "🔢"], ["Cosine similarity", "direction match score", "📐"],
      ["TF-IDF", "keyword weighting method", "🔤"], ["Vector database", "stores and searches vectors", "🗄️"], ["Collection", "a table-like group in ChromaDB", "📁"], ["Query", "the search question", "❓"],
      ["Top-k", "the k best matches", "🥇"], ["Semantic search", "search by meaning", "💡"]],
    steps: [
      { do: "Run the Worked example (keyword search with TF-IDF). Read both results carefully.", see: "Q1 finds the library fact (0.14). Q2 scores 0.00 everywhere — keyword search fails." },
      { do: "Pull the embedding model in Ollama and install ChromaDB.", cmd: "ollama pull nomic-embed-text\npip install chromadb requests", see: "nomic-embed-text in ollama list; chromadb installed." },
      { do: "Get an embedding for one sentence and check its length.", cmd: "import requests\nr = requests.post(\"http://localhost:11434/api/embed\", json={\"model\": \"nomic-embed-text\", \"input\": [\"The library opens at 8 AM.\"]})\nvec = r.json()[\"embeddings\"][0]\nprint(len(vec), vec[:4])", see: "768 and four decimal numbers." },
      { do: "Store the 6 college facts in ChromaDB with their embeddings and query 'What time can I borrow books?'.", cmd: "import chromadb\ndef embed(t): return requests.post(\"http://localhost:11434/api/embed\", json={\"model\": \"nomic-embed-text\", \"input\": t}).json()[\"embeddings\"]\ncol = chromadb.Client().get_or_create_collection(\"facts\")\ncol.add(ids=[str(i) for i in range(len(facts))], documents=facts, embeddings=embed(facts))\nprint(col.query(query_embeddings=embed([\"What time can I borrow books?\"]), n_results=2)[\"documents\"])", see: "The library sentence should now be at or near the top — found by meaning." },
      { do: "Try 5 questions of your own with different words. Note which ones keyword search would miss but embedding search finds.", see: "A short table: question, keyword result, embedding result." }
    ],
    example: { title: "Keyword search — and where it fails", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nfacts = [\n    \"The library opens at 8 AM and closes at 6 PM on working days.\",\n    \"Hostel fees are paid at the start of every semester.\",\n    \"The Fab Lab runs on Monday and Wednesday forenoon.\",\n    \"Students must carry their ID card inside the campus.\",\n    \"The canteen serves lunch from 12:30 PM to 2 PM.\",\n    \"Bonafide certificates are issued by the college office in two days.\",\n]\n\ndef search(question, k=2):\n    vec = TfidfVectorizer()\n    X = vec.fit_transform(facts + [question])          # last row = the question\n    scores = cosine_similarity(X[-1], X[:-1])[0]\n    print(\"Q:\", question)\n    for i in scores.argsort()[::-1][:k]:\n        print(f\"  {scores[i]:.2f}  {facts[i]}\")\n\nsearch(\"When does the library open?\")\nsearch(\"What time can I borrow books?\")",
      output: "Q: When does the library open?\n  0.14  The library opens at 8 AM and closes at 6 PM on working days.\n  0.03  The Fab Lab runs on Monday and Wednesday forenoon.\nQ: What time can I borrow books?\n  0.00  Bonafide certificates are issued by the college office in two days.\n  0.00  The canteen serves lunch from 12:30 PM to 2 PM.",
      note: "The second question shares no words with the library fact, so every score is 0.00 and the 'top' results are random. Even 'open' and 'opens' count as different words here. Embeddings fix both problems." },
    mistakes: [["Mixing embedding models", "Use the SAME embedding model for stored text and for questions, or similarities are meaningless."],
      ["ChromaDB: Expected embeddings to be a list…", "Pass a list of vectors, one per document: embeddings=[[...], [...]]."],
      ["model 'nomic-embed-text' not found", "Run ollama pull nomic-embed-text first."],
      ["Comparing scores between different models", "Similarity numbers are only meaningful within one model — compare rankings, not raw values."]],
    practice: "Write 15 facts about your department (timings, labs, rules). Make 10 test questions using <b>different words</b> from the facts. Count how many each method gets right at rank 1: TF-IDF vs nomic-embed-text in ChromaDB. Present the two scores.",
    quiz: [
      { q: "What does an embedding represent?", o: ["The font of text", "The meaning of text as numbers", "The file size", "A password"], a: 1, why: "Similar meanings → similar vectors." },
      { q: "What does a vector database return?", o: ["The longest chunks", "Random chunks", "The stored chunks most similar in meaning to the query", "Only exact word matches"], a: 2, why: "Nearest vectors = most similar meaning." },
      { q: "Cosine similarity of 1.0 means…", o: ["Unrelated", "Opposite", "Same direction — very similar", "An error"], a: 2, why: "Arrows point the same way." },
      { q: "Why did keyword search fail on 'borrow books'?", o: ["No shared words with the library fact", "The PDF was broken", "Python error", "Too many facts"], a: 0, why: "TF-IDF only matches words." },
      { q: "Which Ollama model makes embeddings in this lesson?", o: ["llama3.2", "whisper", "nomic-embed-text", "mobilenet"], a: 2, why: "A dedicated embedding model." }
    ],
    links: [["ChromaDB — Getting started", "https://docs.trychroma.com/docs/overview/getting-started"], ["Ollama — Embeddings", "https://docs.ollama.com/capabilities/embeddings"], ["Google ML Crash Course — Embeddings", "https://developers.google.com/machine-learning/crash-course/embeddings"]]
  });

  // 7.2 Build a RAG app
  LK.add("ai", 6, 1, {
    hero: { icon: "📚", color: C.b, line: "Build a chatbot that answers from YOUR documents — the college handbook — and shows where each answer came from.",
      learn: ["What RAG is", "Reading PDFs", "Chunking with overlap", "Storing chunks in ChromaDB", "Grounded prompts", "Showing sources"] },
    tools: ["ChromaDB", "Ollama", "LangChain", "Gradio"],
    explain: [
      "An LLM does not know your college handbook. If you ask about your library timings, it will guess — and may hallucinate. <b>RAG</b> (Retrieval-Augmented Generation) fixes this: first <b>retrieve</b> the relevant text from your documents, then let the model <b>generate</b> an answer using only that text.",
      "Step 1 is <b>chunking</b>: a PDF is too long to send at once, so we cut it into pieces of a few hundred characters. A small <b>overlap</b> between pieces makes sure a sentence cut at the edge still appears whole in one chunk.",
      "Step 2: each chunk is turned into an <b>embedding</b> and stored in <b>ChromaDB</b> (Lesson 7.1). Step 3: for each question, we find the 3 nearest chunks.",
      "Step 4 is the <b>grounded prompt</b>: 'Answer using ONLY the context below. If the answer is not there, say I don't know.' The model now reads real text, like an open-book exam, instead of answering from memory.",
      "Step 5: return the <b>sources</b> (chunk ids, page numbers) with every answer, so a human can check. This is how serious RAG systems build trust."
    ],
    concepts: cards([
      ["📚", "RAG", "Retrieve relevant text, then generate an answer from it.", "b"],
      ["✂️", "Chunk", "A small piece of a long document.", "o", "about 400 characters"],
      ["🔗", "Overlap", "Shared characters between neighbouring chunks.", "y", "80 characters"],
      ["🗄️", "Index", "All chunks + embeddings stored for search.", "t"],
      ["🧲", "Retriever", "Finds the top-k chunks for a question.", "p"],
      ["📖", "Context", "The retrieved chunks pasted into the prompt.", "g"],
      ["🔒", "Grounding", "Forcing the model to answer only from context.", "n"],
      ["📎", "Citation / source", "Where the answer came from.", "k"]
    ]),
    visuals: [
      { title: "📚 RAG = open-book exam for the AI", html: vs(
        { title: "Plain LLM (closed book)", icon: "🧠", color: C.r, points: ["Answers from memory", "Doesn't know your documents", "Guesses → hallucinations", "No sources"] },
        { title: "RAG (open book)", icon: "📖", color: C.g, points: ["Reads the right pages first", "Knows your own documents", "Says 'I don't know' when needed", "Shows sources"] }) },
      { title: "🛣️ The two halves of a RAG app", html: `${flow([["📄", "PDF", "n"], ["✂️", "Chunk", "o"], ["🧭", "Embed", "t"], ["🗄️", "Store (once)", "b"]])}<p class="small center" style="margin:8px 0">⬆️ <b>Indexing</b> — done once &nbsp;&nbsp;|&nbsp;&nbsp; ⬇️ <b>Answering</b> — every question</p>${flow([["❓", "Question", "k"], ["🧲", "Retrieve top 3", "p"], ["📝", "Grounded prompt", "y"], ["🧠", "LLM answers", "n"], ["📎", "Answer + sources", "g"]])}` },
      { title: "✂️ Chunking with overlap", html: `<div class="wdg" data-widget="chunker"></div>`, caption: "Change size and overlap and watch the chunks. Bigger chunks keep more context; smaller chunks are more precise." },
      { after: "example", title: "🔒 Anatomy of the grounded prompt", html: layers([["Rule", "Answer the question using ONLY the context below.", "r"], ["Escape hatch", "If the answer is not in the context, say \"I don't know.\"", "y"], ["Context", "chunk 1 --- chunk 2 --- chunk 3 (retrieved from ChromaDB)", "b"], ["Question", "When does the library close on Saturday?", "o"]]) }
    ],
    facts: ["The term RAG comes from a 2020 research paper by Facebook AI (now Meta) researchers: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks'.",
      "Most company chatbots that answer from manuals, policies or product catalogues today are RAG systems.",
      "Our sample handbook PDF becomes 7 chunks with size 400 and overlap 80 — small enough to understand fully, big enough to practise."],
    terms: [["RAG", "retrieval-augmented generation", "📚"], ["Indexing", "preparing chunks + embeddings", "🗂️"], ["Chunk size", "characters per chunk", "📏"], ["Overlap", "shared text between chunks", "🔗"],
      ["Top-k", "how many chunks to retrieve", "🥇"], ["Context window", "how much text the LLM can read", "🪟"], ["Grounded answer", "answer based only on given text", "🔒"], ["Source / citation", "where the answer came from", "📎"],
      ["pypdf", "Python library to read PDFs", "📄"], ["PersistentClient", "ChromaDB saved to disk", "💾"]],
    dataset: [["sample_handbook.pdf", "Demo Polytechnic student handbook — invented sample data for practice (library, attendance, fees, Fab Lab, certificates…)", DATA + "sample_handbook.pdf"]],
    steps: [
      { do: "Install the libraries and pull both models.", cmd: "pip install chromadb pypdf requests\nollama pull nomic-embed-text\nollama pull llama3.2", see: "All installed; both models in ollama list." },
      { do: "Download <b>sample_handbook.pdf</b> into your project folder.", see: "The PDF opens — 2 pages, 9 short sections." },
      { do: "Save the Worked example as <code>rag.py</code> and run it.", cmd: "python rag.py", see: "Characters: 2204  Chunks: 7, then Stored in ChromaDB: 7, then two answers with Sources: ['chunk…', …]." },
      { do: "Check the first answer against the PDF (Saturday library timings).", see: "It should say 1 PM — and list the library chunk among the sources." },
      { do: "Ask a question that is NOT in the handbook, e.g. 'Who is the Principal?'.", see: "\"I don't know.\" — grounding is working." },
      { do: "Ask 10 of your own questions and record answer + sources in a table.", see: "Your evidence table for Lesson 7.3." }
    ],
    example: { run: false, outputLabel: "Example output (answer wording and chunk ids may differ)", title: "rag.py — answer questions from a PDF with sources", code: "import requests\nimport chromadb\nfrom pypdf import PdfReader\n\nOLLAMA = \"http://localhost:11434\"\n\ndef embed(texts):\n    r = requests.post(f\"{OLLAMA}/api/embed\", json={\"model\": \"nomic-embed-text\", \"input\": texts}, timeout=120)\n    return r.json()[\"embeddings\"]\n\n# 1. Read the PDF and cut the text into overlapping chunks\ntext = \" \".join(page.extract_text() or \"\" for page in PdfReader(\"sample_handbook.pdf\").pages)\nsize, overlap = 400, 80\nchunks = [text[i:i + size] for i in range(0, len(text), size - overlap)]\nprint(\"Characters:\", len(text), \" Chunks:\", len(chunks))\n\n# 2. Store chunks with their embeddings in ChromaDB (saved in the folder 'db')\ndb = chromadb.PersistentClient(path=\"db\")\ncol = db.get_or_create_collection(\"handbook\")\ncol.upsert(ids=[f\"chunk{i}\" for i in range(len(chunks))], documents=chunks, embeddings=embed(chunks))\nprint(\"Stored in ChromaDB:\", col.count())\n\n# 3. Retrieve the closest chunks, then let the LLM answer ONLY from them\ndef ask(question, k=3):\n    hits = col.query(query_embeddings=embed([question]), n_results=k)\n    context = \"\\n---\\n\".join(hits[\"documents\"][0])\n    prompt = (\"Answer the question using ONLY the context below. \"\n              \"If the answer is not in the context, say \\\"I don't know.\\\"\\n\\n\"\n              f\"Context:\\n{context}\\n\\nQuestion: {question}\\nAnswer:\")\n    r = requests.post(f\"{OLLAMA}/api/generate\", timeout=120, json={\n        \"model\": \"llama3.2\", \"prompt\": prompt, \"stream\": False, \"options\": {\"temperature\": 0}})\n    return r.json()[\"response\"], hits[\"ids\"][0]\n\nfor q in [\"When does the library close on Saturday?\", \"What is the minimum attendance?\"]:\n    answer, sources = ask(q)\n    print(\"\\nQ:\", q)\n    print(\"A:\", answer)\n    print(\"Sources:\", sources)",
      output: "Characters: 2204  Chunks: 7\nStored in ChromaDB: 7\n\nQ: When does the library close on Saturday?\nA: On Saturdays the library is open from 9 AM to 1 PM.\nSources: ['chunk0', 'chunk1', 'chunk2']\n\nQ: What is the minimum attendance?\nA: Students need at least 75 percent attendance in each subject.\nSources: ['chunk1', 'chunk0', 'chunk2']",
      note: "We ran this exact program end to end: the first two lines (2204 characters, 7 chunks, 7 stored) are what you should get with the sample PDF. <code>upsert</code> means 'insert or update', so running the script twice doesn't create duplicates." },
    mistakes: [["The answer is 'I don't know' for an easy question", "The right chunk was not retrieved. Increase k to 4–5 or reduce chunk size (Lesson 7.3)."],
      ["Answers ignore the context and guess", "Make the rule stronger, keep temperature 0, and put the question after the context."],
      ["PDF text comes out empty", "It is a scanned image PDF. Use an OCR tool first, or a text-based PDF."],
      ["Old answers after changing the PDF", "Delete the db folder (or the collection) and re-index."],
      ["Using a different embedding model for questions", "Questions and chunks must use the same embedding model."]],
    practice: "Wrap <code>ask()</code> in a <b>Gradio ChatInterface</b> (Lesson 6.1) so the reply shows the answer and, below it, '📎 Sources: …'. Then index a second PDF (e.g. your Fab Lab framework PDF) into the same collection with ids like 'fablab0, fablab1…' and test questions about both.",
    quiz: [
      { q: "Why does RAG reduce hallucination?", o: ["It uses a bigger model", "The model answers from retrieved real text instead of guessing", "It turns off the model", "It uses higher temperature"], a: 1, why: "Open-book, not memory." },
      { q: "Why do chunks overlap?", o: ["To use more disk", "So sentences cut at a boundary still appear whole in one chunk", "ChromaDB requires it", "To make answers longer"], a: 1, why: "Prevents losing information at edges." },
      { q: "What should the bot say if the answer is not in the documents?", o: ["Make a good guess", "Nothing", "That it doesn't know", "Repeat the question"], a: 2, why: "Honesty is part of grounding." },
      { q: "Which step is done only once for a document?", o: ["Indexing (chunk + embed + store)", "Retrieving", "Prompting", "Answering"], a: 0, why: "Questions reuse the stored index." },
      { q: "Why return sources with each answer?", o: ["To look professional", "So a human can verify the answer", "To slow down the bot", "It is needed by Python"], a: 1, why: "Trust needs checking." }
    ],
    links: [["Ollama — Embeddings", "https://docs.ollama.com/capabilities/embeddings"], ["ChromaDB — docs", "https://docs.trychroma.com"], ["LangChain — RAG tutorial", "https://docs.langchain.com/oss/python/langchain/rag"]]
  });

  // 7.3 Evaluate and improve
  LK.add("ai", 6, 2, {
    hero: { icon: "🧪", color: C.g, line: "Engineers don't say 'it seems to work' — they measure. Build a test set, score your RAG bot and improve it one setting at a time.",
      learn: ["Test sets for chatbots", "Retrieval hit rate (Hit@k)", "Answer correctness", "Changing one setting at a time", "Chunk size, top-k and prompt"] },
    tools: ["ChromaDB", "Ollama", "Scikit-learn"],
    explain: [
      "A RAG bot can fail in two places: the <b>retriever</b> may fetch the wrong chunks, or the <b>generator</b> (LLM) may answer badly even with the right chunks. You must measure both.",
      "First build a <b>test set</b>: 15–20 questions where you already know the correct answer <i>and</i> which part of the document holds it. Include questions with different words, and a few questions whose answer is <b>not</b> in the document.",
      "<b>Hit@k</b> measures the retriever: in how many questions is the correct chunk among the top k results? Hit@1 = top result correct; Hit@3 = correct chunk anywhere in the top 3.",
      "Then score the <b>answers</b>: correct ✅, partly correct 🟡, wrong ❌, and for missing-info questions, did it say 'I don't know'? ✅",
      "Improve with the scientific method: change <b>one</b> setting (chunk size, overlap, top-k, embedding model or prompt wording), re-run the same test set, compare scores, keep the better one."
    ],
    concepts: cards([
      ["🧪", "Test set", "Questions with known answers and sources.", "g"],
      ["🎯", "Hit@k", "Is the right chunk in the top k?", "b", "Hit@3 = 7/8"],
      ["✅", "Answer accuracy", "How many answers are correct.", "t"],
      ["🙅", "Refusal check", "Says 'I don't know' when info is missing.", "y"],
      ["🔧", "Setting / parameter", "Something you can change.", "o", "chunk size, k"],
      ["🔬", "One change at a time", "So you know what caused the difference.", "p"],
      ["📉", "Regression", "A change that makes things worse.", "r"],
      ["📋", "Results log", "Table of every experiment.", "n"]
    ]),
    visuals: [
      { title: "🔍 Where can a RAG bot fail?", html: tree("The answer was wrong. Was the right chunk retrieved?", [["No → retrieval problem", "🔧 chunk size, overlap, k, embedding model", "b"], ["Yes → generation problem", "🔧 prompt wording, temperature, model", "o"], ["Info not in the document", "✅ bot should say 'I don't know'", "g"]]) },
      { title: "🔁 The improvement loop", html: cycle([["🧪", "Run the test set", "g"], ["📊", "Score Hit@k + answers", "b"], ["🔧", "Change ONE setting", "o"], ["📋", "Log and compare", "p"]]) },
      { title: "🔧 Settings you can tune", html: cheat([["chunk size 200 / 400 / 800", "Small = precise; large = more context", "o"], ["overlap 0 / 80 / 150", "Avoid cutting facts in half", "y"], ["k = 2 / 3 / 5", "How many chunks go into the prompt", "b"], ["embedding model", "nomic-embed-text vs another", "t"], ["prompt rule", "\"ONLY the context… say I don't know\"", "r"], ["temperature 0", "Repeatable answers for testing", "p"]]) },
      { after: "example", title: "📊 Our keyword baseline", html: stats([["7 / 8", "Hit@1 (TF-IDF)", "b"], ["7 / 8", "Hit@3 (TF-IDF)", "p"], ["1 miss", "\"Can I eat in the afternoon?\"", "r"], ["Goal", "beat it with embeddings", "g"]]) }
    ],
    facts: ["Big AI companies keep large private test sets (often called 'evals') and run them after every change — exactly what you are doing on a small scale.",
      "A useful habit from science: write down what you expect BEFORE running a test. If the result surprises you, you have learned something.",
      "Our keyword baseline missed 'Can I eat in the afternoon?' because it shares no words with 'lunch from 12:30 PM to 2 PM'."],
    terms: [["Evaluation", "measuring how well a system works", "🧪"], ["Test set", "fixed questions with known answers", "📋"], ["Baseline", "the first score to beat", "📏"], ["Hit@k", "right chunk in top k", "🎯"],
      ["Precision", "how many returned items are relevant", "🔍"], ["Ablation", "changing/removing one part to see its effect", "✂️"], ["Regression", "a change that makes results worse", "📉"], ["Ground truth", "the known correct answer", "✔️"]],
    steps: [
      { do: "Run the Worked example — a small evaluation of keyword retrieval.", see: "MISS: Can I eat in the afternoon? … and Hit@1: 7/8   Hit@3: 7/8" },
      { do: "Write <code>tests.csv</code> for the handbook: 15 questions, the correct answer, and the section number that holds it. Add 3 questions NOT in the handbook.", see: "A CSV with question, answer, section columns." },
      { do: "Change your rag.py to loop over tests.csv, print the retrieved chunk ids and the answer for each.", see: "18 rows of results." },
      { do: "Score every answer ✅ / 🟡 / ❌ and every missing-info question (did it say I don't know?).", see: "Baseline scores, e.g. 12/15 correct, 2/3 refusals." },
      { do: "Change ONE setting (e.g. chunk size 400 → 250), re-index, re-run, re-score.", see: "A second row in your results log — better or worse?" },
      { do: "Repeat for k and the prompt. Keep the best configuration.", see: "A results log table and your final settings." }
    ],
    example: { title: "Evaluate a retriever with Hit@1 and Hit@3", code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nfacts = [\n    \"The library opens at 8 AM and closes at 6 PM on working days.\",\n    \"Hostel fees are paid at the start of every semester.\",\n    \"The Fab Lab runs on Monday and Wednesday forenoon.\",\n    \"Students must carry their ID card inside the campus.\",\n    \"The canteen serves lunch from 12:30 PM to 2 PM.\",\n    \"Bonafide certificates are issued by the college office in two days.\",\n]\n# test set: question -> index of the fact that holds the answer\ntests = [\n    (\"When does the library close?\", 0),\n    (\"When should I pay the hostel fees?\", 1),\n    (\"Which days is the Fab Lab?\", 2),\n    (\"Do I need my ID card?\", 3),\n    (\"What time is lunch?\", 4),\n    (\"How long does a bonafide certificate take?\", 5),\n    (\"Where can I get a study certificate?\", 5),\n    (\"Can I eat in the afternoon?\", 4),\n]\nvec = TfidfVectorizer().fit(facts)\nF = vec.transform(facts)\nhit1 = hit3 = 0\nfor q, want in tests:\n    scores = cosine_similarity(vec.transform([q]), F)[0]\n    top = list(scores.argsort()[::-1])\n    hit1 += top[0] == want\n    hit3 += want in top[:3]\n    if top[0] != want:\n        print(\"MISS:\", q, \"->\", facts[top[0]])\nprint(f\"Hit@1: {hit1}/{len(tests)}   Hit@3: {hit3}/{len(tests)}\")",
      output: "MISS: Can I eat in the afternoon? -> Bonafide certificates are issued by the college office in two days.\nHit@1: 7/8   Hit@3: 7/8",
      note: "This is a <b>baseline</b>. Replace the TF-IDF part with nomic-embed-text embeddings (Lesson 7.1) and run the same 8 tests — the goal is to fix the 'eat in the afternoon' miss." },
    mistakes: [["Changing three settings at once", "You won't know which one helped. One change per experiment."],
      ["Testing only easy questions", "Include paraphrases and questions whose answer is missing."],
      ["Forgetting to re-index after changing chunk size", "Chunk settings only take effect after you rebuild the collection."],
      ["No written log", "Keep a table: date, setting changed, Hit@3, answer accuracy, notes."]],
    practice: "Run at least <b>4 experiments</b> on your handbook bot (chunk size, overlap, k, prompt wording) using the same 18-question test set. Present a results-log table and a bar chart of answer accuracy for each experiment. Recommend final settings with one sentence of reasoning.",
    quiz: [
      { q: "What should the bot say if the answer isn't in the documents?", o: ["Invent a likely answer", "That it doesn't know", "Repeat the question", "Show a random chunk"], a: 1, why: "Not inventing is part of being correct." },
      { q: "Hit@3 = 7/8 means…", o: ["7 answers were perfect", "For 7 of 8 questions the right chunk was in the top 3", "The bot took 7 seconds", "3 chunks were stored"], a: 1, why: "It measures retrieval." },
      { q: "Why change only one setting at a time?", o: ["It is faster", "To know which change caused the difference", "ChromaDB requires it", "To save memory"], a: 1, why: "Fair experiments." },
      { q: "Right chunk retrieved but the answer is wrong — what should you change?", o: ["Chunk size", "The prompt / model (generation side)", "The PDF", "Nothing"], a: 1, why: "Retrieval worked; generation failed." },
      { q: "A 'baseline' is…", o: ["The final result", "The first simple score you try to beat", "A type of chunk", "A database"], a: 1, why: "You need a starting point to compare." }
    ],
    links: [["ChromaDB — Querying collections", "https://docs.trychroma.com/docs/querying-collections/query-and-get"], ["Hugging Face cookbook — RAG evaluation", "https://huggingface.co/learn/cookbook/rag_evaluation"], ["scikit-learn — TF-IDF", "https://scikit-learn.org/stable/modules/feature_extraction.html#tfidf-term-weighting"]]
  });

  // ── Widgets ──
  const W = window.FL_WIDGETS;
  W.cosine = (el) => {
    el.innerHTML = `<h5>📐 Two vectors and their cosine similarity</h5>
      <div class="wdg-row"><label>Angle of arrow B: <b data-v>40</b>°</label><input type="range" min="0" max="180" value="40" data-r aria-label="Angle"></div>
      <svg viewBox="0 0 240 140" class="lk-cos" aria-hidden="true"><line x1="120" y1="120" x2="220" y2="120" stroke="#2563eb" stroke-width="4" marker-end="url(#cosA)"/><line data-b x1="120" y1="120" x2="200" y2="60" stroke="#db2777" stroke-width="4" marker-end="url(#cosB)"/>
        <defs><marker id="cosA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker><marker id="cosB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#db2777"/></marker></defs>
        <text x="224" y="136" font-size="11" fill="#2563eb">A</text></svg>
      <div class="out" data-o></div>`;
    const draw = () => {
      const a = +el.querySelector("[data-r]").value, r = a * Math.PI / 180;
      el.querySelector("[data-v]").textContent = a;
      const ln = el.querySelector("[data-b]"); ln.setAttribute("x2", 120 + 100 * Math.cos(r)); ln.setAttribute("y2", 120 - 100 * Math.sin(r));
      const c = Math.cos(r);
      el.querySelector("[data-o]").textContent = `cosine similarity = cos(${a}°) = ${c.toFixed(2)}\n${c > 0.8 ? "very similar meaning" : c > 0.3 ? "somewhat related" : c > -0.3 ? "unrelated" : "opposite"}`;
    };
    el.querySelector("[data-r]").addEventListener("input", draw); draw();
  };
  W.chunker = (el) => {
    const TEXT = "1. Library. The central library opens at 8 AM and closes at 6 PM on all working days. On Saturdays it is open from 9 AM to 1 PM. Students may borrow up to three books for fourteen days using their ID card. A fine of two rupees per day is charged for late returns.";
    el.innerHTML = `<h5>✂️ Chunk the library section (${TEXT.length} characters)</h5>
      <div class="wdg-row"><label>size <input type="number" min="40" max="300" step="10" value="120" data-s></label><label>overlap <input type="number" min="0" max="100" step="10" value="30" data-o></label><span class="hint" data-n style="margin:0"></span></div>
      <div class="lk-chunks" data-c></div>`;
    const draw = () => {
      let s = Math.max(40, +el.querySelector("[data-s]").value || 120), o = Math.max(0, Math.min(s - 10, +el.querySelector("[data-o]").value || 0));
      const cs = []; for (let i = 0; i < TEXT.length; i += s - o) cs.push([i, TEXT.slice(i, i + s)]);
      el.querySelector("[data-n]").textContent = `→ ${cs.length} chunks · step = size − overlap = ${s - o}`;
      el.querySelector("[data-c]").innerHTML = cs.map(([i, t], k) => `<div style="--nc:${[C.b, C.o, C.g, C.p, C.k, C.t][k % 6]}"><b>chunk${k}</b> <span>${o && k ? `<mark>${t.slice(0, o).replace(/</g, "&lt;")}</mark>${t.slice(o).replace(/</g, "&lt;")}` : t.replace(/</g, "&lt;")}</span></div>`).join("");
    };
    el.addEventListener("input", draw); draw();
  };
})();
