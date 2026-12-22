/* AI · Unit 5 — Prompt Engineering. Model answers vary every run; outputs are labelled as examples. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree } = LK;

  // 5.1 The prompt formula
  LK.add("ai", 4, 0, {
    hero: { icon: "✍️", color: C.k, line: "The same AI gives a weak or a brilliant answer — depending on how you ask. Learn the 5-part prompt formula.",
      learn: ["Why prompts matter", "Role · Task · Context · Format · Limits", "Weak vs strong prompts", "Iterating on a prompt", "Scoring answers"] },
    tools: ["Ollama", "Open WebUI"],
    explain: [
      "A <b>prompt</b> is the instruction you give to an AI model. The model does not know who you are, who the answer is for, or how long it should be — unless you tell it. A vague prompt gets a vague answer.",
      "Think of asking a senior student for help. \"Explain MQTT\" may get a 20-minute lecture. \"Explain MQTT to a first-year diploma student in 5 bullet points with one farm example\" gets exactly what you need.",
      "A strong prompt has five parts — remember <b>R-T-C-F-L</b>: <b>Role</b> (who the AI should act as), <b>Task</b> (what to do), <b>Context</b> (background and audience), <b>Format</b> (bullets, table, steps, word count) and <b>Limits</b> (what to avoid, language, tone).",
      "Prompting is <b>iterative</b>: write → read the answer → improve the prompt → try again. Professionals keep their best prompts in a file and reuse them.",
      "Prompting does not make the model more truthful. Even a perfect prompt can get a hallucination, so you still check facts."
    ],
    concepts: cards([
      ["🎭", "Role", "Who the AI should be.", "p", "\"You are a lab instructor…\""],
      ["🎯", "Task", "The exact job, with an action verb.", "b", "\"Explain…\", \"Compare…\", \"List…\""],
      ["🗺️", "Context", "Background: audience, purpose, situation.", "t", "\"…for first-year diploma students\""],
      ["📐", "Format", "Shape of the answer.", "o", "\"5 bullet points\", \"a table\""],
      ["🚧", "Limits", "Rules: length, language, tone, what to avoid.", "r", "\"Under 100 words, no jargon\""],
      ["🔁", "Iteration", "Improving the prompt step by step.", "g"],
      ["📋", "Template", "A reusable prompt with blanks to fill.", "y"],
      ["⭐", "Rubric", "A fixed scoring guide to judge answers.", "n", "Correct / Clear / Format / Length"]
    ]),
    visuals: [
      { title: "🧩 The R-T-C-F-L prompt formula", html: layers([["R · Role", "You are a friendly lab instructor.", "p"], ["T · Task", "Explain what MQTT is.", "b"], ["C · Context", "The students are first-year diploma students who know basic networking.", "t"], ["F · Format", "Give 5 bullet points, then one example from an Indian farm.", "o"], ["L · Limits", "Simple English, under 120 words, no formulas.", "r"]]) },
      { title: "😕 Weak prompt vs 😃 strong prompt", html: vs(
        { title: "Weak", icon: "😕", color: C.r, points: ["\"Explain MQTT\"", "No audience → too technical or too long", "No format → a wall of text", "You spend time cutting and fixing"] },
        { title: "Strong", icon: "😃", color: C.g, points: ["Role + Task + Context + Format + Limits", "Right level for the reader", "Ready-to-use format", "Repeatable — save it as a template"] }) },
      { title: "🛠️ Try it: prompt builder", html: `<div class="wdg" data-widget="prompt"></div>`, caption: "Fill the boxes and copy the finished prompt into Ollama or Open WebUI." },
      { title: "🔁 The prompt improvement loop", html: cycle([["✍️", "Write a prompt", "p"], ["🤖", "Run it", "b"], ["🔍", "Score with a rubric", "o"], ["🔧", "Fix the weakest part", "g"]]) },
      { after: "example", title: "🎮 Which part is missing?", html: game("classify", { title: "Which part of R-T-C-F-L is missing?", options: ["Role", "Context", "Format", "Limits"],
        items: [["\"You are a teacher. Explain photosynthesis in a table.\" (who is it for? how long?)", "Context", "No audience is given."], ["\"Explain photosynthesis to class 8 students, under 80 words, simple English.\"", "Format", "How should it look — bullets, steps, table?"],
          ["\"Explain photosynthesis to class 8 students as 3 bullet points.\"", "Limits", "No length, language or tone limits."], ["\"Explain photosynthesis to class 8 students in 3 bullets, under 60 words.\"", "Role", "It doesn't say who the AI should be."]] }) }
    ],
    facts: ["Studies of LLM prompting show that stating the audience and output format often improves answers more than any 'magic words'.",
      "Many companies keep a shared 'prompt library' just like a code library — tested prompts that everyone reuses.",
      "'Prompt engineer' became a job title in 2023 — but today prompting is simply a skill every professional is expected to have, like using a search engine."],
    terms: [["Prompt", "instruction given to an AI", "✍️"], ["Role", "who the AI acts as", "🎭"], ["Task", "what to do", "🎯"], ["Context", "background information", "🗺️"],
      ["Format", "shape of the output", "📐"], ["Constraint / limit", "a rule the answer must follow", "🚧"], ["Template", "reusable prompt with blanks", "📋"], ["Iteration", "improving step by step", "🔁"],
      ["Rubric", "fixed scoring guide", "⭐"], ["Tone", "formal, friendly, simple…", "🎵"]],
    steps: [
      { do: "Open Ollama (terminal) or Open WebUI (browser).", cmd: "ollama run llama3.2", see: "A ready prompt." },
      { do: "Run a <b>weak</b> prompt: <i>Explain MQTT</i>. Save the answer.", see: "A long or very technical answer." },
      { do: "Build a <b>strong</b> prompt with the prompt builder above and run it.", see: "A short, well-shaped answer at the right level." },
      { do: "Score both answers 1–5 on four points: Correct, Clear for the audience, Right format, Right length.", see: "A small table with two rows of scores." },
      { do: "Improve the strong prompt once more (change only one part) and score again.", see: "A third row — did the score go up?" },
      { do: "Save the final prompt in <code>prompt-pack.md</code> under a heading 'Explain a concept'.", see: "Your first reusable template." }
    ],
    example: { run: false, outputLabel: "Example answer (yours will differ)", title: "A strong prompt and the kind of answer it gives", code: "You are a friendly lab instructor.\nExplain what MQTT is.\nThe students are first-year diploma students who know basic networking.\nGive 5 bullet points, then one example from an Indian farm.\nUse simple English, under 120 words, no formulas.",
      output: "• MQTT is a simple way for devices to send small messages over the internet.\n• A central server called a broker receives every message.\n• Devices 'publish' messages to a topic, like farm/field1/moisture.\n• Other devices 'subscribe' to topics they care about.\n• It uses very little data, so it works on weak mobile networks.\n\nExample: A soil sensor in a Thanjavur paddy field publishes moisture every 10 minutes. The farmer's phone app subscribes and alerts him when the soil is dry.",
      note: "Each sentence of the prompt is one part of R-T-C-F-L. Compare this with the answer to just 'Explain MQTT' — that comparison is your evidence for this lesson." },
    mistakes: [["Asking two big tasks in one prompt", "Split them. One prompt = one clear task. Chain prompts for bigger jobs."],
      ["'Make it better' without saying how", "Name the change: shorter, simpler words, add an example, use a table."],
      ["Forgetting the audience", "The same topic needs different answers for a 10th-standard student and an engineer."],
      ["Trusting the answer because the prompt was good", "Good prompts improve style, not truth. Check facts."]],
    practice: "Write strong prompts for these three tasks and save them in your prompt pack: (1) a leave letter to the HOD, (2) a 5-question quiz on Ohm's law with answers, (3) a summary of a news article in 3 bullet points for a WhatsApp group. Score each answer with the 4-point rubric.",
    quiz: [
      { q: "What does R-T-C-F-L stand for?", o: ["Read, Type, Check, Fix, Learn", "Role, Task, Context, Format, Limits", "Run, Test, Compile, Format, Loop", "Role, Topic, Code, File, Length"], a: 1, why: "The five parts of a strong prompt." },
      { q: "\"…for first-year diploma students\" is which part?", o: ["Role", "Format", "Context", "Limits"], a: 2, why: "It gives the audience/background." },
      { q: "\"Answer in a table with 3 columns\" is which part?", o: ["Format", "Task", "Role", "Context"], a: 0, why: "It shapes the output." },
      { q: "After a weak answer, the best next step is to…", o: ["Give up", "Ask the same thing louder", "Change one part of the prompt and test again", "Switch off the computer"], a: 2, why: "Iterate one change at a time." },
      { q: "Does a perfect prompt guarantee true facts?", o: ["Yes", "Only in English", "Only with local models", "No — you must still check facts"], a: 3, why: "Prompts shape answers, not truth." }
    ],
    links: [["Google — Prompting essentials / prompt design guide", "https://ai.google.dev/gemini-api/docs/prompting-strategies"], ["Anthropic — Prompt engineering overview", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"], ["Learn Prompting (free course)", "https://learnprompting.org/docs/introduction"]]
  });

  // 5.2 Zero-shot, few-shot, step-by-step
  LK.add("ai", 4, 1, {
    hero: { icon: "🎯", color: C.b, line: "Three powerful prompting techniques: just ask, show examples, or ask the model to think step by step.",
      learn: ["Zero-shot", "Few-shot examples", "Step-by-step reasoning", "Asking for a fixed output format", "Measuring accuracy on 10 test messages"] },
    tools: ["Ollama", "Python 3 + venv"],
    explain: [
      "<b>Zero-shot</b> prompting means you simply ask, with no examples: \"Classify this message as complaint, query or praise.\" Modern models are often good at this.",
      "<b>Few-shot</b> prompting means you first show 2–5 solved examples, then give the new item. The model copies the pattern — the labels, the style and the exact format. This is very useful when you want answers that a program can read, like one word only.",
      "For maths, logic and multi-step problems, ask the model to <b>think step by step</b> and show its working before the final answer. Breaking the problem into steps usually reduces silly mistakes — and lets <i>you</i> see where it went wrong.",
      "To compare techniques fairly, build a small <b>test set</b>: 10 messages where you already know the right label. Run each technique on all 10 and count how many are correct. This is the same train/test idea from Unit 2.",
      "Ask for a <b>strict output format</b> (\"Reply with only one word: complaint, query or praise\") so a Python program can check answers automatically."
    ],
    concepts: cards([
      ["0️⃣", "Zero-shot", "Asking with no examples.", "b"],
      ["🔢", "Few-shot", "Showing a few solved examples first.", "p", "2–5 examples"],
      ["🪜", "Step-by-step", "Asking the model to show its reasoning steps.", "o"],
      ["🏷️", "Label set", "The fixed list of allowed answers.", "t", "complaint / query / praise"],
      ["🧪", "Test set", "Items with known answers for checking.", "g"],
      ["🎯", "Accuracy", "Correct ÷ total, as in Unit 2.", "k"],
      ["📏", "Output format", "Exact shape of the reply so code can read it.", "y", "one word, JSON"],
      ["🧮", "Self-check", "Asking the model to verify its own answer.", "n"]
    ]),
    visuals: [
      { title: "🧭 Which technique should I use?", html: tree("What kind of task is it?", [["Simple, common task", "0️⃣ Zero-shot", "b"], ["Specific labels or exact format", "🔢 Few-shot", "p"], ["Maths, logic, many steps", "🪜 Step-by-step", "o"], ["Important decision", "🧮 Step-by-step + check it yourself", "r"]]) },
      { title: "🔢 Anatomy of a few-shot prompt", html: layers([["Instruction", "Classify each customer message as complaint, query or praise. Reply with one word.", "n"], ["Example 1", "Message: The fan I bought stopped working in 2 days. → complaint", "p"], ["Example 2", "Message: Do you deliver to Tambaram? → query", "b"], ["Example 3", "Message: Super fast service, thank you! → praise", "g"], ["New item", "Message: When will my refund come? → ?", "o"]]) },
      { title: "🪜 Step-by-step on a word problem", html: flow([["📖", "Read: 3 notebooks at ₹45 and 2 pens at ₹12", "n"], ["✖️", "3 × 45 = ₹135", "b"], ["✖️", "2 × 12 = ₹24", "p"], ["➕", "135 + 24 = ₹159", "o"], ["✅", "Answer: ₹159", "g"]]), caption: "Asking for these steps makes errors easy to spot." },
      { after: "steps", title: "🎮 Label these messages yourself first", html: game("classify", { title: "Complaint, query or praise?", options: ["complaint", "query", "praise"],
        items: [["The courier came late and the box was wet.", "complaint"], ["What time does your shop open on Sunday?", "query"], ["The staff explained everything patiently. Thank you!", "praise"], ["Is this phone available in blue?", "query"], ["I was charged twice for one order.", "complaint"], ["Best biryani in Mylapore!", "praise"]] }), caption: "You need correct answers (a test set) before you can measure the AI." }
    ],
    facts: ["The 2020 GPT-3 paper was titled 'Language Models are Few-Shot Learners' — showing that a few examples in the prompt can teach a new task without retraining.",
      "A 2022 study found that simply adding 'Let's think step by step' improved large models' accuracy on maths word problems a lot — now called chain-of-thought prompting.",
      "Customer-support teams in Indian e-commerce and banking use message classification to route complaints to the right team faster."],
    terms: [["Zero-shot", "no examples given", "0️⃣"], ["Few-shot", "a few examples given", "🔢"], ["Chain-of-thought", "step-by-step reasoning", "🪜"], ["Label", "allowed answer category", "🏷️"],
      ["Test set", "items with known answers", "🧪"], ["Accuracy", "correct ÷ total", "🎯"], ["Output parsing", "reading the model's answer in code", "🧾"], ["Temperature 0", "most repeatable answers — best for testing", "🌡️"]],
    steps: [
      { do: "Write a test set: 10 customer messages with the correct label (complaint / query / praise) in <code>messages.csv</code>.", cmd: "text,label\nThe fan stopped working in 2 days.,complaint\nDo you deliver to Tambaram?,query\n…", see: "A CSV with 10 rows and 2 columns." },
      { do: "Run the zero-shot version of the Worked example.", see: "10 predictions and an accuracy like 7/10 or 8/10 (varies by model)." },
      { do: "Run the few-shot version (3 examples in the prompt) on the same 10 messages.", see: "Usually the same or higher accuracy, and cleaner one-word answers." },
      { do: "Try a maths word problem twice: once plain, once with 'Think step by step, then give the final answer on the last line'.", see: "The step-by-step answer shows its working." },
      { do: "Record both accuracies and one example where few-shot fixed a mistake.", see: "Your comparison table." }
    ],
    example: { run: false, outputLabel: "Example output (your results will differ)", title: "Measure zero-shot vs few-shot accuracy", code: "import csv, requests\n\ndef ask(prompt):\n    r = requests.post(\"http://localhost:11434/api/generate\", json={\n        \"model\": \"llama3.2\", \"prompt\": prompt, \"stream\": False,\n        \"options\": {\"temperature\": 0}}, timeout=120)\n    return r.json()[\"response\"].strip().lower()\n\nRULE = \"Classify the customer message as complaint, query or praise. Reply with only one word.\\n\"\nSHOTS = (\"Message: The fan I bought stopped working in 2 days.\\nLabel: complaint\\n\"\n         \"Message: Do you deliver to Tambaram?\\nLabel: query\\n\"\n         \"Message: Super fast service, thank you!\\nLabel: praise\\n\")\n\nrows = list(csv.DictReader(open(\"messages.csv\", encoding=\"utf-8\")))\nfor name, prefix in [(\"Zero-shot\", RULE), (\"Few-shot\", RULE + SHOTS)]:\n    correct = 0\n    for row in rows:\n        answer = ask(prefix + f\"Message: {row['text']}\\nLabel:\")\n        correct += row[\"label\"] in answer\n    print(f\"{name}: {correct}/{len(rows)} correct\")",
      output: "Zero-shot: 8/10 correct\nFew-shot: 10/10 correct",
      note: "<code>\"temperature\": 0</code> makes answers repeatable, which is important when testing. <code>row[\"label\"] in answer</code> counts it correct even if the model adds a full stop." },
    mistakes: [["The model writes a sentence instead of one word", "Say 'Reply with only one word' and use few-shot examples in the exact format."],
      ["Examples all from one label", "Give at least one example of every label, otherwise the model leans towards that label."],
      ["Testing on the same messages used as examples", "Keep few-shot examples separate from the test set — same rule as Unit 2."],
      ["Results change every run", "Set temperature to 0 for testing."]],
    practice: "Pick a new task — e.g. classify college WhatsApp messages as 'exam', 'fees', 'event' or 'other'. Create 12 test messages, write zero-shot and few-shot prompts, and report accuracy for both with the Python script.",
    quiz: [
      { q: "Few-shot prompting means…", o: ["Asking with no examples", "Giving 2–5 solved examples first", "Using a small model", "Asking few questions"], a: 1, why: "Examples teach the pattern and format." },
      { q: "When does few-shot help most?", o: ["When you need specific labels or an exact format", "Never", "Only for images", "Only in Tamil"], a: 0, why: "The model copies the examples' format." },
      { q: "'Think step by step' helps most with…", o: ["Spelling", "Maths and logic problems", "Choosing colours", "Downloading models"], a: 1, why: "Breaking into steps reduces mistakes." },
      { q: "Why use temperature 0 when testing prompts?", o: ["It is faster", "Answers become repeatable", "It uses less RAM", "It is required by Ollama"], a: 1, why: "Fair comparison needs stable answers." },
      { q: "Your few-shot examples should be…", o: ["The same as the test messages", "All one label", "Different from the test set and cover every label", "Very long"], a: 2, why: "Otherwise the test is unfair or biased." }
    ],
    links: [["Prompting guide — Few-shot", "https://www.promptingguide.ai/techniques/fewshot"], ["Prompting guide — Chain-of-thought", "https://www.promptingguide.ai/techniques/cot"], ["Ollama API — options (temperature)", "https://docs.ollama.com/api"]]
  });

  // 5.3 Prompt pack for Indian languages
  LK.add("ai", 4, 2, {
    hero: { icon: "🇮🇳", color: C.o, line: "Make AI useful for everyone — in Tamil, Hindi and other Indian languages — and learn why a human must always check.",
      learn: ["How LLMs handle Indian languages", "Script, tokens and mixing", "Translation vs explanation prompts", "Human review", "Building a team prompt pack"] },
    tools: ["Ollama", "India data & language platforms", "Hugging Face (transformers + hub)"],
    explain: [
      "India has 22 scheduled languages and hundreds more. Most LLMs learned mostly from English text, so their quality in Tamil, Hindi or Telugu is often <b>lower and uneven</b> — sometimes very good, sometimes with grammar mistakes or odd words.",
      "Indian scripts usually need <b>more tokens</b> than English for the same sentence. That makes answers slower on local models and costlier on paid APIs — and small models may struggle more.",
      "Good habits: ask for <b>simple, everyday words</b>; tell the model the audience (\"for parents in a village\"); keep technical words in English where people actually use them (Wi-Fi, OTP, password); and ask for the script you want (Tamil script, not Tanglish).",
      "A <b>human native speaker must always review</b> anything important — safety rules, health or legal information, official notices. A wrong word in a safety sign can be dangerous.",
      "India is building its own language AI: <b>Bhashini</b> (government language platform), <b>AI4Bharat</b> at IIT Madras (open models and datasets) and companies like Sarvam AI. Your team's tested prompts become a <b>prompt pack</b> others can reuse."
    ],
    concepts: cards([
      ["🗣️", "Multilingual model", "A model trained on many languages.", "o"],
      ["🔤", "Script", "The writing system.", "p", "தமிழ், हिन्दी, Latin"],
      ["🔀", "Code-mixing", "Mixing languages in one sentence.", "b", "\"Tomorrow class irukka?\""],
      ["🧩", "Token cost", "Indian scripts often need more tokens.", "t"],
      ["🔁", "Back-translation", "Translate back to English to catch meaning errors.", "g"],
      ["👀", "Human review", "A native speaker checks the final text.", "r"],
      ["📦", "Prompt pack", "Your team's tested, reusable prompts.", "y"],
      ["🇮🇳", "Bhashini / AI4Bharat", "Indian efforts for language AI.", "n"]
    ]),
    visuals: [
      { title: "🛣️ A safe translation workflow", html: flow([["✍️", "Write clear English first", "n"], ["🤖", "Prompt: translate for the audience", "o"], ["🔁", "Back-translate to English", "b"], ["👀", "Native speaker review", "r"], ["✅", "Publish + save prompt", "g"]]) },
      { title: "📦 A prompt pack entry", html: `
        <div class="lk-pp"><p class="lk-json-h" style="--nc:${C.o}">prompt-pack.md → Translate a safety rule</p><pre>You are a careful translator for a Tamil Nadu polytechnic.
Translate the lab safety rule below into simple, everyday Tamil
(Tamil script) for first-year students.
Keep these words in English: Fab Lab, laptop, power supply.
Give only the translation, then one line of back-translation in English.

Rule: "Switch off the power supply before touching any wires."</pre>
        <p class="small"><b>Tested on:</b> llama3.2 · <b>Reviewed by:</b> (student name) · <b>Notes:</b> model used a formal word for 'switch off'; replaced with the common word.</p></div>` },
      { title: "🔄 Translate vs explain", html: vs(
        { title: "Translate", icon: "🔤", color: C.b, points: ["Word-for-word meaning", "Good for notices and rules", "Risk: stiff, bookish words", "Always back-translate"] },
        { title: "Explain in the language", icon: "🗣️", color: C.o, points: ["Explains the idea naturally", "Good for teaching concepts", "Can use local examples", "Still needs native review"] }) },
      { after: "steps", title: "🎮 Must a human check this?", html: game("classify", { title: "Is human review essential here?", options: ["Essential", "Nice to have"],
        items: [["A Tamil notice about fire exits", "Essential", "Safety information must be exactly right."], ["A Tamil greeting for a festival poster", "Nice to have", "Low risk, but still good to check."],
          ["Hindi instructions for a medicine schedule", "Essential", "Health information — mistakes can harm."], ["Tamil summary of your own class notes for revision", "Nice to have", "You can compare with your notes yourself."], ["Telugu version of the college fee circular", "Essential", "Money and official rules must be accurate."]] }) }
    ],
    facts: ["The Constitution's Eighth Schedule lists 22 languages, including Tamil, Hindi, Telugu, Malayalam, Kannada and Bengali.",
      "Bhashini (Digital India BHASHINI) is the Government of India's platform to make AI translation and speech tools available in Indian languages.",
      "AI4Bharat at IIT Madras has released open datasets and models for Indian-language translation and speech that anyone can use."],
    terms: [["Multilingual", "works in many languages", "🗣️"], ["Script", "writing system", "🔤"], ["Transliteration", "writing a language in another script (Tanglish)", "🔀"], ["Code-mixing", "two languages in one sentence", "🔀"],
      ["Back-translation", "translate back to check meaning", "🔁"], ["Native speaker", "someone whose first language it is", "👀"], ["Prompt pack", "shared tested prompts", "📦"], ["Bhashini", "India's language AI platform", "🇮🇳"], ["Localisation", "adapting content to local culture and language", "📍"]],
    steps: [
      { do: "Choose 5 Fab Lab safety rules written in clear English.", see: "Five short sentences." },
      { do: "Run the prompt-pack entry above for each rule (change the Rule line).", cmd: "ollama run llama3.2", see: "Tamil translations with a back-translation line." },
      { do: "Read each back-translation. Mark any rule whose meaning changed.", see: "A ✅ / ⚠️ against each rule." },
      { do: "Ask a classmate who speaks Tamil at home to correct the Tamil text. Note every change.", see: "A corrected version with changes underlined." },
      { do: "Repeat for one more language your team speaks (Hindi, Telugu, Malayalam…).", see: "A second set, reviewed." },
      { do: "Save the best prompts with notes (model, reviewer, common mistakes) in <code>prompt-pack.md</code>.", see: "Your team's prompt pack — share it with the class." }
    ],
    example: { run: false, outputLabel: "Example answer (get it checked by a Tamil speaker)", title: "Translate + back-translate", code: "Translate into simple Tamil (Tamil script) for first-year students.\nKeep 'power supply' in English. Then give a one-line back-translation.\n\nRule: \"Switch off the power supply before touching any wires.\"",
      output: "எந்த வயரையும் தொடுவதற்கு முன் power supply-ஐ அணைக்கவும்.\nBack-translation: Switch off the power supply before touching any wire.",
      note: "Even a good-looking translation must be read by a native Tamil speaker before you use it. Your model's answer may use different or more formal words — that is exactly why the review step exists." },
    mistakes: [["Model replies in Tanglish (Tamil in English letters)", "Say 'in Tamil script' clearly, and give one example line in Tamil script."],
      ["Very formal or old-fashioned words", "Ask for 'simple, everyday spoken words that a 16-year-old uses'."],
      ["Technical words translated strangely", "List the English words to keep: Wi-Fi, OTP, laptop, password."],
      ["Publishing without review", "Never publish safety, health, legal or money information without a native speaker's check."]],
    practice: "Create a team <b>prompt pack</b> with 5 entries: translate a notice, explain a concept in Tamil, summarise English news in Tamil, write a formal Hindi email, and make a bilingual quiz. Each entry: prompt, model used, reviewer name, and one mistake found.",
    quiz: [
      { q: "Why must a human check AI translations?", o: ["Models make grammar and meaning mistakes, especially in Indian languages", "It is a legal rule for all text", "Models cannot type Tamil", "To make it faster"], a: 0, why: "Quality is uneven; mistakes can mislead." },
      { q: "Back-translation means…", o: ["Translating from the end of the text", "Translating the output back into English to check meaning", "Using two models", "Deleting the translation"], a: 1, why: "A quick way to catch meaning errors." },
      { q: "Why is Tamil text often slower and costlier on LLMs?", o: ["Tamil is illegal online", "It usually needs more tokens than English", "Models refuse Tamil", "Because of fonts"], a: 1, why: "More tokens = more work." },
      { q: "Which is India's government platform for language AI?", o: ["UPI", "DigiLocker", "Bhashini", "Aadhaar"], a: 2, why: "Digital India BHASHINI." },
      { q: "A good prompt for Tamil students should…", o: ["Use very formal literary Tamil", "Avoid the audience", "Translate every English tech word", "Ask for simple everyday words and keep common tech terms in English"], a: 3, why: "Clarity for real readers." }
    ],
    links: [["Bhashini — Digital India", "https://bhashini.gov.in"], ["AI4Bharat — IIT Madras", "https://ai4bharat.iitm.ac.in"], ["Hugging Face — multilingual models", "https://huggingface.co/models?language=ta"]]
  });

  // ── Widget: prompt builder ──
  window.FL_WIDGETS.prompt = (el) => {
    const F = [["role", "🎭 Role", "You are a friendly lab instructor."], ["task", "🎯 Task", "Explain what MQTT is."], ["context", "🗺️ Context", "The students are first-year diploma students who know basic networking."],
      ["format", "📐 Format", "Give 5 bullet points, then one example from an Indian farm."], ["limits", "🚧 Limits", "Use simple English, under 120 words, no formulas."]];
    el.innerHTML = `<h5>🛠️ Build a strong prompt</h5><div class="lk-pb">${F.map(([k, l, v]) => `<label>${l}<input data-k="${k}" value="${v.replace(/"/g, "&quot;")}"></label>`).join("")}</div>
      <div class="out" data-o></div><div class="wdg-row" style="margin-top:8px"><button type="button" class="btn btn-ghost" data-c>📋 Copy prompt</button><span class="hint" data-s style="margin:0"></span></div>`;
    const draw = () => {
      const vals = F.map(([k]) => el.querySelector(`[data-k="${k}"]`).value.trim());
      el.querySelector("[data-o]").textContent = vals.filter(Boolean).join("\n");
      const n = vals.filter(Boolean).length;
      el.querySelector("[data-s]").textContent = `Strength: ${"⭐".repeat(n)}${"☆".repeat(5 - n)} (${n}/5 parts)`;
    };
    el.addEventListener("input", draw);
    el.querySelector("[data-c]").addEventListener("click", () => { try { navigator.clipboard.writeText(el.querySelector("[data-o]").textContent); el.querySelector("[data-c]").textContent = "✅ Copied"; setTimeout(() => (el.querySelector("[data-c]").textContent = "📋 Copy prompt"), 1500); } catch (e) { /* no clipboard */ } });
    draw();
  };
})();
