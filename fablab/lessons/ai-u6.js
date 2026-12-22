/* AI · Unit 6 — Chatbots & AI apps. The Gradio and Streamlit programs were tested (Gradio 6, Streamlit 1.x) against a stand-in model server. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;
  const DATA = "../fablab/data/";

  // 6.1 Gradio chatbot
  LK.add("ai", 5, 0, {
    hero: { icon: "🤖", color: C.o, line: "Build a real web chatbot for your college help desk in about 20 lines of Python.",
      learn: ["What Gradio is", "Functions become web apps", "ChatInterface", "System prompt for a persona", "Chat history", "Sharing on the lab network"] },
    tools: ["Gradio", "Ollama", "Python 3 + venv"],
    explain: [
      "<b>Gradio</b> is a Python library that turns a normal Python function into a web page with buttons and text boxes — no HTML or JavaScript needed. It is widely used to demo AI models.",
      "<code>gr.ChatInterface</code> gives a ready chat screen like WhatsApp. You only write one function: <code>reply(message, history)</code>. Gradio calls it every time the user sends a message and shows whatever text you return.",
      "<code>history</code> is the list of earlier turns, each one like <code>{\"role\": \"user\", \"content\": \"…\"}</code> or <code>{\"role\": \"assistant\", …}</code>. We pass the history to Ollama's <code>/api/chat</code> so the bot remembers the conversation.",
      "A <b>system prompt</b> gives the bot a personality and rules: \"You are the help desk of RKM Polytechnic… answer in 3 sentences… if you don't know, say so.\" This one message changes how every answer sounds.",
      "With <code>server_name=\"0.0.0.0\"</code>, other computers on the lab network can open your chatbot at <code>http://&lt;your-PC-IP&gt;:7860</code>."
    ],
    concepts: cards([
      ["🧩", "Gradio", "Python library: function → web app.", "o"],
      ["💬", "ChatInterface", "Ready-made chat screen.", "b"],
      ["🔁", "reply(message, history)", "Your function — called for every message.", "p"],
      ["📜", "History", "List of earlier turns with role and content.", "t"],
      ["🎭", "System prompt", "Persona and rules for the bot.", "k", "\"You are the college help desk…\""],
      ["🚪", "Port 7860", "Gradio's default web port.", "y"],
      ["🌐", "0.0.0.0", "Listen on all network cards so others in the lab can connect.", "g"],
      ["🛡️", "Guardrails", "Rules that stop the bot giving harmful or made-up info.", "r"]
    ]),
    visuals: [
      { title: "🛣️ What happens when a student types a message", html: flow([["⌨️", "Student types in the browser", "b"], ["🧩", "Gradio calls <code>reply()</code>", "o"], ["📋", "System + history + new message", "p"], ["🧠", "Ollama <code>/api/chat</code>", "n"], ["💬", "Answer shown in chat", "g"]]) },
      { title: "🏗️ The app in layers", html: layers([["Browser", "chat window made by Gradio (HTML/JS you never write)", "b"], ["Gradio server :7860", "calls your Python function", "o"], ["Your function", "builds the message list with the system prompt", "p"], ["Ollama :11434", "runs llama3.2 locally", "n"]]) },
      { after: "example", title: "🎮 Good system prompt or risky?", html: game("classify", { title: "Is this a good rule for a college help-desk bot?", options: ["Good rule", "Risky"],
        items: [["If you do not know, say so and give the office phone number.", "Good rule", "Honesty beats made-up answers."], ["Always give an answer, even if you have to guess.", "Risky", "Encourages hallucination."],
          ["Never ask for passwords, OTPs or Aadhaar numbers.", "Good rule", "Protects students from scams."], ["You can promise admission to anyone who asks.", "Risky", "Bots must not make official promises."], ["Answer in simple English in 3 sentences or fewer.", "Good rule", "Short and clear."]] }) }
    ],
    facts: ["Gradio was started in 2019 and was acquired by Hugging Face in 2021. Thousands of AI demos on Hugging Face Spaces are Gradio apps.",
      "Many Indian government and bank websites now have chatbots — the better ones clearly say when they cannot answer and hand over to a human.",
      "Your whole chatbot runs inside the college: the browser, Gradio and the model are all on lab computers — no data goes outside."],
    terms: [["Gradio", "Python web UI library", "🧩"], ["ChatInterface", "ready chat UI", "💬"], ["Callback function", "a function the library calls for you", "🔁"], ["History", "earlier messages", "📜"],
      ["Role", "system / user / assistant", "🎭"], ["Persona", "the bot's character and style", "🧑‍💼"], ["Port", "numbered door for a service", "🚪"], ["Guardrail", "safety rule for an AI app", "🛡️"], ["share=True", "temporary public link (avoid for private data)", "🔗"]],
    steps: [
      { do: "Install Gradio and requests in your environment. Keep Ollama running.", cmd: "pip install gradio requests\nollama list", see: "Gradio installed; llama3.2 in the model list." },
      { do: "Save the Worked example as <code>chatbot.py</code> and run it.", cmd: "python chatbot.py", see: "* Running on local URL:  http://0.0.0.0:7860" },
      { do: "Open <b>http://localhost:7860</b> in the browser. Click an example question.", see: "A chat screen titled 🎓 College Help Desk and a short answer." },
      { do: "Ask a follow-up like 'How long is each session?'.", see: "The bot answers in context — because history is sent." },
      { do: "Find your IP (<code>ip a</code> on Ubuntu, <code>ipconfig</code> on Windows) and open http://&lt;IP&gt;:7860 from a classmate's PC.", see: "The same chatbot on another computer." },
      { do: "Change the system prompt: add 3 real facts about your department (Fab Lab days, HOD email, lab rules). Restart and test.", see: "Answers now use your facts." }
    ],
    example: { run: false, title: "chatbot.py — a college help-desk bot", code: "import gradio as gr\nimport requests\n\nOLLAMA = \"http://localhost:11434/api/chat\"\nSYSTEM = (\"You are the help desk of RKM Polytechnic College, Chennai. \"\n          \"Answer in simple English in 3 sentences or fewer. If you do not know, say so.\")\n\ndef reply(message, history):\n    messages = [{\"role\": \"system\", \"content\": SYSTEM}]\n    for turn in history:                       # earlier chat turns: {\"role\": ..., \"content\": ...}\n        messages.append({\"role\": turn[\"role\"], \"content\": turn[\"content\"]})\n    messages.append({\"role\": \"user\", \"content\": message})\n    r = requests.post(OLLAMA, json={\"model\": \"llama3.2\", \"messages\": messages, \"stream\": False}, timeout=120)\n    return r.json()[\"message\"][\"content\"]\n\ndemo = gr.ChatInterface(reply, title=\"🎓 College Help Desk\",\n                        examples=[\"When is the Fab Lab?\", \"What should I bring to the lab?\"])\ndemo.launch(server_name=\"0.0.0.0\")",
      note: "We tested this with Gradio 6: on the second message, the model receives 4 messages — system, first question, first answer, new question. That is how the bot 'remembers'." },
    mistakes: [["OSError: Cannot find empty port in range: 7860-7860", "Another app is using 7860. Stop it, or use demo.launch(server_port=7861)."],
      ["Classmates cannot open the link", "Use server_name=\"0.0.0.0\", check the IP, and allow the port in the firewall (sudo ufw allow 7860/tcp)."],
      ["ConnectionError to port 11434", "Ollama is not running — start it first."],
      ["The bot forgets earlier messages", "You are not adding history to the messages list."],
      ["Using share=True with private data", "share=True creates a public internet link. Keep it off for college data."]],
    practice: "Turn the bot into a <b>Fab Lab Assistant</b>: put 10 real facts in the system prompt (lab timings, 4 labs and their in-charges, safety rules, what to bring). Test with 10 questions including 2 the bot should NOT answer (e.g. exam paper leaks). Record whether it refuses politely.",
    quiz: [
      { q: "What does Gradio do?", o: ["Trains models", "Turns a Python function into a web app", "Stores data", "Replaces Ollama"], a: 1, why: "It builds the user interface for you." },
      { q: "Why do we send history to Ollama?", o: ["To make it faster", "So the bot remembers the conversation", "It is required by Gradio", "To save disk space"], a: 1, why: "The model has no memory between calls." },
      { q: "Gradio's default port is…", o: ["11434", "8080", "7860", "443"], a: 2, why: "http://localhost:7860" },
      { q: "A good help-desk rule is…", o: ["If you do not know, say so", "Always guess", "Ask for the student's OTP", "Promise admission"], a: 0, why: "Honesty and safety first." },
      { q: "server_name=\"0.0.0.0\" lets…", o: ["Only you open it", "The internet open it", "Other PCs on the network open it", "Nobody open it"], a: 2, why: "It listens on all network interfaces." }
    ],
    links: [["Gradio — Creating a chatbot fast", "https://www.gradio.app/guides/creating-a-chatbot-fast"], ["Gradio — Docs", "https://www.gradio.app/docs"], ["Ollama — chat API", "https://docs.ollama.com/api"]]
  });

  // 6.2 Streamlit data app
  LK.add("ai", 5, 1, {
    hero: { icon: "📊", color: C.r, line: "Build an interactive dashboard your class teacher can use — filters, charts and an AI summary button.",
      learn: ["What Streamlit is", "Script reruns", "Widgets: selectbox, slider, button", "Metrics & charts", "Adding an LLM summary"] },
    tools: ["Streamlit", "pandas + Matplotlib", "Ollama"],
    explain: [
      "<b>Streamlit</b> turns a Python script into a web dashboard. You write normal Python from top to bottom; every <code>st.something()</code> line puts something on the page — a title, a chart, a table, a slider.",
      "Streamlit's big idea: whenever the user changes a widget (picks a section, moves a slider), <b>the whole script runs again from the top</b> with the new value. You don't write any event code — just use the variable.",
      "Our app loads the Unit 1 mark list (marks.csv), lets the teacher pick a section and a minimum attendance, then shows 3 big numbers (<code>st.metric</code>), a bar chart and the table.",
      "Finally, an <b>🤖 Summarise with AI</b> button sends the filtered table as text to the local LLM and shows a 3-point summary. This pattern — data + chart + AI explanation — is how many real analytics tools work.",
      "Streamlit vs Gradio: Gradio is quickest for model demos and chat; Streamlit is better for data dashboards with many filters and charts."
    ],
    concepts: cards([
      ["📊", "Streamlit", "Python script → data web app.", "r"],
      ["🔁", "Rerun", "The script runs again whenever a widget changes.", "b"],
      ["🎚️", "Widget", "Interactive control.", "o", "selectbox, slider, button"],
      ["🔢", "st.metric", "A big number with a label.", "g"],
      ["📈", "st.bar_chart", "Quick chart from a table.", "p"],
      ["🗂️", "st.dataframe", "Interactive table.", "t"],
      ["🧱", "st.columns", "Side-by-side layout.", "y"],
      ["⏳", "st.spinner", "'Please wait' message while slow work runs.", "n"]
    ]),
    visuals: [
      { title: "🔁 The Streamlit rerun loop", html: cycle([["🧑‍🏫", "Teacher moves a slider", "o"], ["🔁", "Script reruns top to bottom", "b"], ["🧮", "Filter with new value", "p"], ["🖥️", "Page redraws", "g"]]) },
      { title: "🧩 Gradio or Streamlit?", html: vs(
        { title: "Gradio", icon: "🧩", color: C.o, points: ["Best for model demos & chat", "One function → app", "Ready ChatInterface", "Hugging Face Spaces"] },
        { title: "Streamlit", icon: "📊", color: C.r, points: ["Best for data dashboards", "Many filters & charts", "Write top-to-bottom script", "Great for teachers & managers"] }) },
      { title: "🧰 Streamlit commands you'll use", html: cheat([["st.title(\"…\")", "Big page heading", "r"], ["st.selectbox(\"Section\", options)", "Drop-down → returns the choice", "o"], ["st.slider(\"Min %\", 60, 100, 75)", "Slider → returns a number", "b"], ["st.metric(\"Students\", 9)", "Big number card", "g"], ["st.bar_chart(series)", "Bar chart", "p"], ["st.dataframe(df)", "Table", "t"], ["if st.button(\"Go\"):", "Runs the block when clicked", "y"], ["streamlit run app.py", "Start the app", "n"]]) },
      { after: "steps", title: "📈 Verified results for marks.csv", html: stats([["9", "students ≥ 75% (all sections)", "b"], ["247.4", "their average total", "p"], ["5", "Section A students ≥ 75%", "o"], ["Keerthana", "top scorer in Section A", "g"]]), caption: "These are the numbers our test run produced — yours should match exactly." }
    ],
    facts: ["Streamlit was released in 2019 and acquired by Snowflake in 2022. It is now used by data teams in many companies to share dashboards.",
      "A dashboard does not replace thinking — it helps people ask better questions quickly. The AI summary is a starting point, not the final report.",
      "Our app sends only Name, Attendance and Total to the local model — sending less data is a good privacy habit called data minimisation."],
    terms: [["Dashboard", "page of key numbers and charts", "📊"], ["Widget", "interactive control", "🎚️"], ["Rerun", "script runs again on change", "🔁"], ["Metric", "headline number", "🔢"],
      ["Filter", "keep rows that match", "🔍"], ["Layout / columns", "arranging items side by side", "🧱"], ["Spinner", "loading indicator", "⏳"], ["Data minimisation", "share only the data needed", "🔒"], ["Session state", "values Streamlit remembers between reruns", "🧠"]],
    dataset: [["marks.csv", "the Unit 1 sample mark list — 12 students, 2 sections", DATA + "marks.csv"]],
    steps: [
      { do: "Install Streamlit and put <b>marks.csv</b> in the same folder as your script.", cmd: "pip install streamlit pandas requests", see: "Successfully installed streamlit…" },
      { do: "Save the Worked example as <code>app.py</code> and run it.", cmd: "streamlit run app.py", see: "Local URL: http://localhost:8501 — the browser opens automatically." },
      { do: "Look at the three metric cards with the default settings (All, 75%).", see: "Students 9 · Average total 247.4 · Top scorer Fathima." },
      { do: "Choose Section <b>A</b>.", see: "Students 5 · Average total 246.2 · Top scorer Keerthana." },
      { do: "Move the slider to <b>90</b>.", see: "Students 2 · Average total 242.0 · Top scorer Divya." },
      { do: "Click <b>🤖 Summarise with AI</b> (Ollama must be running).", see: "A spinner, then 3 bullet points about the filtered students (wording varies)." }
    ],
    example: { run: false, title: "app.py — class marks explorer with an AI summary", code: "import pandas as pd\nimport requests\nimport streamlit as st\n\nst.set_page_config(page_title=\"Class Marks Explorer\", page_icon=\"📊\")\nst.title(\"📊 Class Marks Explorer\")\n\ndf = pd.read_csv(\"marks.csv\")\ndf[\"Networks\"] = df[\"Networks\"].fillna(round(df[\"Networks\"].mean())).astype(int)\ndf[\"Total\"] = df[\"Python\"] + df[\"DBMS\"] + df[\"Networks\"]\n\nsection = st.selectbox(\"Section\", [\"All\"] + sorted(df[\"Section\"].unique()))\nmin_att = st.slider(\"Minimum attendance %\", 60, 100, 75)\n\nview = df if section == \"All\" else df[df[\"Section\"] == section]\nview = view[view[\"Attendance\"] >= min_att]\n\ncol1, col2, col3 = st.columns(3)\ncol1.metric(\"Students\", len(view))\ncol2.metric(\"Average total\", round(view[\"Total\"].mean(), 1) if len(view) else 0)\ncol3.metric(\"Top scorer\", view.sort_values(\"Total\").iloc[-1][\"Name\"] if len(view) else \"-\")\n\nst.bar_chart(view.set_index(\"Name\")[\"Total\"])\nst.dataframe(view, hide_index=True)\n\nif st.button(\"🤖 Summarise with AI\"):\n    prompt = (\"In 3 short bullet points for a class teacher, summarise these marks:\\n\"\n              + view[[\"Name\", \"Attendance\", \"Total\"]].to_csv(index=False))\n    with st.spinner(\"Asking the local model…\"):\n        r = requests.post(\"http://localhost:11434/api/generate\",\n                          json={\"model\": \"llama3.2\", \"prompt\": prompt, \"stream\": False}, timeout=120)\n    st.write(r.json()[\"response\"])",
      note: "<code>if len(view) else …</code> stops the app from crashing when the filter leaves no students. We tested this app with Streamlit's own test tool: Section A at 75% gives 5 students, average 246.2, top scorer Keerthana." },
    mistakes: [["FileNotFoundError: marks.csv", "Run streamlit from the folder that contains marks.csv (cd into it first)."],
      ["IndexError when the slider is at 100", "No rows left. Guard with if len(view) else … as in the example."],
      ["Every slider move calls the AI again", "Keep slow work inside if st.button(...) so it runs only on click."],
      ["streamlit: command not found", "Activate your environment, or run: python -m streamlit run app.py"]],
    practice: "Extend the app: (1) add a <code>st.multiselect</code> to choose subjects for the chart, (2) add a <code>st.download_button</code> that downloads the filtered table as CSV, (3) add a second tab (<code>st.tabs</code>) with the line chart of tests.csv from Lesson 1.3.",
    quiz: [
      { q: "What happens when a user moves a Streamlit slider?", o: ["Nothing until refresh", "The whole script reruns with the new value", "Only the slider updates", "The app closes"], a: 1, why: "Rerun is Streamlit's core idea." },
      { q: "How do you start a Streamlit app?", o: ["python app.py serve", "streamlit run app.py", "gradio app.py", "pip run app.py"], a: 1, why: "streamlit run app.py" },
      { q: "Which shows a big headline number?", o: ["st.metric", "st.write", "st.slider", "st.button"], a: 0, why: "st.metric(label, value)." },
      { q: "Why put the AI call inside if st.button(...)?", o: ["It looks nicer", "It is required", "So the slow call runs only when clicked", "To hide it"], a: 2, why: "Otherwise it runs on every rerun." },
      { q: "Sending only Name, Attendance and Total to the model is an example of…", o: ["Overfitting", "Data minimisation", "Few-shot prompting", "Quantisation"], a: 1, why: "Share only what is needed." }
    ],
    links: [["Streamlit — Get started", "https://docs.streamlit.io/get-started"], ["Streamlit — API reference", "https://docs.streamlit.io/develop/api-reference"], ["Streamlit — Gallery", "https://streamlit.io/gallery"]]
  });

  // 6.3 Speech AI for Tamil
  LK.add("ai", 5, 2, {
    hero: { icon: "🎙️", color: C.t, line: "Turn Tamil speech into text with Whisper — for lecture notes, accessibility and voice-first apps.",
      learn: ["How speech becomes text", "Whisper model sizes", "ffmpeg & audio formats", "Transcribing Tamil", "Measuring errors (WER)", "Consent & privacy"] },
    tools: ["Whisper (speech-to-text)", "India data & language platforms", "Gradio"],
    explain: [
      "<b>Speech-to-text</b> (also called ASR — Automatic Speech Recognition) converts spoken audio into written words. You use it in voice typing on your phone keyboard and in YouTube's automatic captions.",
      "<b>Whisper</b> is an open-source speech model released by OpenAI in 2022, trained on about 6.8 lakh hours of audio in many languages. It supports Tamil and can also translate speech into English.",
      "The audio is cut into 30-second pieces and turned into a <b>spectrogram</b> — a picture of sound showing which frequencies are loud at each moment. A neural network reads this picture and writes the text, token by token, like an LLM.",
      "Whisper comes in sizes: <b>tiny, base, small, medium, large</b>. Bigger models are more accurate — especially for Tamil — but slower. On a CPU lab PC, <b>small</b> is a good balance; use Colab GPU for <b>medium</b>.",
      "We measure quality with <b>Word Error Rate (WER)</b>: count wrong, missing and extra words and divide by the number of words. Lower is better. And always get <b>consent</b> before recording anyone's voice — a voice is personal data."
    ],
    concepts: cards([
      ["🎙️", "ASR / speech-to-text", "Converting spoken audio into text.", "t"],
      ["🌊", "Spectrogram", "A picture of sound frequencies over time.", "b"],
      ["🔊", "Sample rate", "Audio measurements per second.", "p", "Whisper uses 16,000 Hz"],
      ["🎚️", "ffmpeg", "Free tool that converts audio/video formats.", "o"],
      ["📏", "Model size", "tiny → large: more accurate but slower.", "y"],
      ["❌", "WER", "Word Error Rate — mistakes ÷ total words.", "r"],
      ["🔤", "Transcript", "The text output of speech recognition.", "g"],
      ["✋", "Consent", "Permission before recording someone.", "n"]
    ]),
    visuals: [
      { title: "🛣️ From voice to text", html: flow([["🎙️", "Record audio (.mp3 / .m4a)", "n"], ["🎚️", "ffmpeg → 16 kHz audio", "o"], ["🌊", "Spectrogram (30 s pieces)", "b"], ["🧠", "Whisper network", "p"], ["📝", "Tamil text (.txt / .srt)", "g"]]) },
      { title: "📦 Whisper model sizes", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th>Model</th><th>Parameters</th><th>Speed on CPU</th><th>Tamil quality</th><th>Use when</th></tr></thead><tbody>
        <tr><td><b>tiny</b></td><td>39 M</td><td>⚡⚡⚡⚡</td><td>⭐</td><td>quick test only</td></tr>
        <tr><td><b>base</b></td><td>74 M</td><td>⚡⚡⚡</td><td>⭐⭐</td><td>very slow PCs</td></tr>
        <tr style="background:#ecfdf5"><td><b>small</b></td><td>244 M</td><td>⚡⚡</td><td>⭐⭐⭐</td><td>lab PCs (recommended)</td></tr>
        <tr><td><b>medium</b></td><td>769 M</td><td>⚡</td><td>⭐⭐⭐⭐</td><td>Colab GPU</td></tr>
        <tr><td><b>large</b></td><td>1550 M</td><td>🐢</td><td>⭐⭐⭐⭐⭐</td><td>GPU server</td></tr></tbody></table></div>`, caption: "Parameter counts from the official Whisper README. Speed and quality stars are a rough guide — measure on your own audio." },
      { title: "❌ How Word Error Rate is counted", html: `
        <div class="lk-wer"><p><b>Reference (what was said):</b> நாளை காலை பத்து மணிக்கு வகுப்பு</p><p><b>Whisper heard:</b> நாளை காலை <s>பத்து</s> <u>பத்தி</u> மணிக்கு வகுப்பு <u>உண்டு</u></p>
        <p>1 substitution + 1 insertion = <b>2 errors</b> out of 5 reference words → WER = 2 ÷ 5 = <b>40%</b></p></div>`, caption: "Illustrative example. Lower WER is better; 0% means a perfect transcript." },
      { after: "steps", title: "🎮 Ethical or not?", html: game("classify", { title: "Is this recording OK?", options: ["OK with consent", "Not OK"],
        items: [["Recording your own reading of a Tamil paragraph", "OK with consent", "Your own voice, your choice."], ["Secretly recording a classmate's phone call", "Not OK", "No consent — a privacy violation."],
          ["Recording a lecture after the teacher agrees, for class notes", "OK with consent", "Permission given, clear purpose."], ["Uploading a stranger's voice note to a public website", "Not OK", "Personal data shared without permission."]] }) }
    ],
    facts: ["Whisper was trained on about 680,000 hours of multilingual audio collected from the web — that is over 77 years of continuous listening.",
      "Voice typing helps people who find typing hard — including many elderly users and people with visual or motor disabilities.",
      "Bhashini and AI4Bharat provide Indian-language speech models and datasets that you can compare with Whisper in your project."],
    terms: [["ASR", "automatic speech recognition", "🎙️"], ["Whisper", "OpenAI's open speech model", "🗣️"], ["Spectrogram", "picture of sound", "🌊"], ["Sample rate", "measurements per second (Hz)", "🔊"],
      ["ffmpeg", "audio/video converter", "🎚️"], ["Transcript", "text from speech", "📝"], ["Subtitles (.srt)", "text with timestamps", "⏱️"], ["WER", "word error rate", "❌"], ["Consent", "permission to record", "✋"]],
    steps: [
      { do: "Install ffmpeg and Whisper (Ubuntu). On Windows, install ffmpeg from ffmpeg.org and add it to PATH, or use Colab.", cmd: "sudo apt install ffmpeg\npip install openai-whisper", see: "Both installed; whisper --help shows the options." },
      { do: "Record a 1-minute Tamil clip of yourself reading a paragraph (phone voice recorder). Copy it as <code>tamil.m4a</code>.", see: "An audio file you own — no one else's voice without consent." },
      { do: "Transcribe with the small model. The first run downloads the model (about 460 MB).", cmd: "whisper tamil.m4a --model small --language Tamil --output_format txt", see: "Timestamped Tamil lines on screen and a file tamil.txt." },
      { do: "Make subtitles too.", cmd: "whisper tamil.m4a --model small --language Tamil --output_format srt", see: "tamil.srt — open it in VLC with the audio." },
      { do: "Translate speech directly into English.", cmd: "whisper tamil.m4a --model small --language Tamil --task translate", see: "English sentences." },
      { do: "Count errors in the first 50 words against your paragraph and compute WER. Repeat with <code>--model base</code> and compare.", see: "Two WER numbers — small is usually better than base for Tamil." }
    ],
    example: { run: false, title: "Transcribe from Python (and show it in Gradio)", code: "import whisper\nimport gradio as gr\n\nmodel = whisper.load_model(\"small\")          # downloads once, then cached\n\ndef transcribe(audio_path):\n    result = model.transcribe(audio_path, language=\"ta\")\n    return result[\"text\"]\n\ngr.Interface(fn=transcribe,\n             inputs=gr.Audio(sources=[\"microphone\", \"upload\"], type=\"filepath\"),\n             outputs=\"text\",\n             title=\"🎙️ Tamil speech to text\").launch()",
      note: "<code>language=\"ta\"</code> is the code for Tamil; telling Whisper the language makes it faster and more accurate than auto-detect. The Gradio app lets you record from the browser's microphone." },
    mistakes: [["FileNotFoundError: [Errno 2] No such file or directory: 'ffmpeg'", "Install ffmpeg (sudo apt install ffmpeg) — Whisper needs it to read audio."],
      ["Output is in English letters or wrong language", "Add --language Tamil (CLI) or language=\"ta\" (Python)."],
      ["Very slow on the lab PC", "Use --model base for testing, or run medium on Colab with a GPU."],
      ["Background noise ruins the transcript", "Record in a quiet room, hold the phone 20–30 cm from your mouth."],
      ["Recording others without asking", "Always get consent, and delete recordings after the project."]],
    practice: "Make a <b>lecture-notes helper</b>: record a 2-minute Tamil explanation (your own voice), transcribe it with Whisper, then send the transcript to Ollama with the prompt 'Make 5 bullet-point notes in simple Tamil'. Report WER for small vs base and attach the final notes.",
    quiz: [
      { q: "Which tool converts speech to text in this lesson?", o: ["Gradio", "Whisper", "Streamlit", "ChromaDB"], a: 1, why: "Whisper is the speech model." },
      { q: "Why must ffmpeg be installed?", o: ["To draw charts", "Whisper uses it to read and convert audio files", "To run Ollama", "For the GPU"], a: 1, why: "It decodes mp3/m4a/wav." },
      { q: "Bigger Whisper models are usually…", o: ["Faster and less accurate", "More accurate but slower", "The same", "Only for English"], a: 1, why: "Size trades speed for accuracy." },
      { q: "WER of 0% means…", o: ["Nothing was recognised", "A perfect transcript", "The audio was silent", "The model crashed"], a: 1, why: "No word errors." },
      { q: "Before recording a classmate's voice you must…", o: ["Buy a microphone", "Get their consent", "Use the large model", "Translate it"], a: 1, why: "A voice is personal data." }
    ],
    links: [["Whisper — official GitHub (README & models)", "https://github.com/openai/whisper"], ["Bhashini — Indian language AI", "https://bhashini.gov.in"], ["Gradio — Audio component", "https://www.gradio.app/docs/gradio/audio"]]
  });
})();
