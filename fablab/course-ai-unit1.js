/*
 * AI course — Unit 1 full lessons (sample of the detailed lesson format).
 * All example outputs below were produced by actually running the code on fablab/data/marks.csv and tests.csv.
 */
(function () {
  const U = window.COURSES && window.COURSES.ai && window.COURSES.ai.units[0];
  if (!U) return;
  const DATA = "../fablab/data/";

  U.lessons[0].full = {
    explain: [
      "<b>Python</b> is the most used language for Artificial Intelligence. It reads almost like English, and thousands of free <b>packages</b> (ready-made code libraries) do the hard maths for us — for example <code>pandas</code> for tables, <code>matplotlib</code> for charts and <code>scikit-learn</code> for machine learning.",
      "We install packages with <b>pip</b>. But different projects may need different versions of the same package. If everything is installed in one place, one project's update can break another project.",
      "A <b>virtual environment (venv)</b> solves this. It is a separate folder with its own Python and its own packages. Think of a <b>tiffin box with separate compartments</b>: the sambar does not mix with the curd rice. Each project gets its own compartment.",
      "<b>Jupyter</b> is a notebook that opens in your browser. You type code in small boxes called <b>cells</b> and press <kbd>Shift</kbd> + <kbd>Enter</kbd> to run one cell at a time. The answer appears just below the cell. It is like doing rough work in a notebook — try one step, see the result, then go to the next step. Data scientists use it every day."
    ],
    diagram: `<div class="mini-diagram">
      <div class="md-box"><b>Your computer</b><span>Python installed once</span></div>
      <div class="md-arrow">→</div>
      <div class="md-col">
        <div class="md-box md-a"><b>ai-env</b><span>pandas 3 · jupyterlab · scikit-learn</span><small>for this AI course</small></div>
        <div class="md-box md-b"><b>marks-env</b><span>numpy only</span><small>for the practice task</small></div>
        <div class="md-box md-c"><b>old-project-env</b><span>pandas 1 (old version)</span><small>an old project keeps working</small></div>
      </div>
    </div><p class="small muted center">Each virtual environment is a separate 'compartment' — packages in one do not affect the others.</p>`,
    terms: [["Python", "a programming language that is easy to read and used for AI"], ["Package", "ready-made code you can install and reuse (e.g. pandas)"], ["pip", "the tool that installs Python packages"], ["Virtual environment (venv)", "a private folder of packages for one project"], ["Jupyter notebook", "a browser page where you run code cell by cell"], ["Cell", "one box of code or text in a notebook"], ["Kernel", "the Python engine that runs your notebook's code"]],
    steps: [
      { do: "Open a terminal (Ubuntu: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd>; Windows: open <b>PowerShell</b>). Check that Python is installed.", cmd: "python3 --version        # Windows: py --version", see: "Python 3.12.3 (any 3.10 or newer is fine)" },
      { do: "Ubuntu only: install the venv module (one time).", cmd: "sudo apt install python3-venv python3-pip", see: "Packages install, or it says they are already the newest version." },
      { do: "Create a virtual environment called <b>ai-env</b> in your home folder.", cmd: "python3 -m venv ~/ai-env        # Windows: py -m venv ai-env", see: "Nothing is printed — that is normal. A folder named ai-env is created." },
      { do: "Activate it. Do this every time you open a new terminal for this course.", cmd: "source ~/ai-env/bin/activate     # Windows: ai-env\\Scripts\\activate", see: "Your prompt now starts with <b>(ai-env)</b>." },
      { do: "Install JupyterLab inside the environment.", cmd: "pip install jupyterlab", see: "Many lines of downloading, ending with 'Successfully installed … jupyterlab-…'." },
      { do: "Start Jupyter. Keep this terminal open while you work.", cmd: "jupyter lab", see: "Your browser opens at http://localhost:8888/lab. The terminal shows the same link with a token." },
      { do: "Click <b>Python 3 (ipykernel)</b> under Notebook. Type the example code below in the first cell and press <kbd>Shift</kbd>+<kbd>Enter</kbd>.", see: "The output appears under the cell (see Worked example)." },
      { do: "Add a text cell: click a new cell, change its type from <b>Code</b> to <b>Markdown</b> in the toolbar, type <code># My first AI notebook</code>, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.", see: "A big heading appears." },
      { do: "Rename the notebook (right-click the tab → Rename) to <b>lesson-1-1.ipynb</b>. When finished: File → Shut Down, then type <code>deactivate</code> in the terminal.", see: "The (ai-env) label disappears from the prompt." }
    ],
    example: { title: "Your first notebook cell", code: "name = \"Priya\"\nprint(\"Hello, I am\", name)\n\nmarks = [78, 85, 92]\nprint(\"Total:\", sum(marks))\nprint(\"Average:\", sum(marks) / len(marks))", output: "Hello, I am Priya\nTotal: 255\nAverage: 85.0", note: "<code>marks</code> is a <b>list</b>. <code>sum()</code> adds the items; <code>len()</code> counts them. Change the name and marks to your own and run again." },
    mistakes: [
      ["python3: command not found", "Python is not installed. Ubuntu: sudo apt install python3. Windows: install from python.org and tick 'Add python.exe to PATH'."],
      ["error: externally-managed-environment", "You ran pip outside the venv. Activate it first: source ~/ai-env/bin/activate"],
      ["Windows: 'running scripts is disabled on this system'", "Run once in PowerShell: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned — then activate again."],
      ["jupyter: command not found", "The venv is not active, or JupyterLab is not installed in it. Activate, then pip install jupyterlab."],
      ["ModuleNotFoundError: No module named 'pandas' (inside Jupyter)", "The package is not in this environment. In a cell run: %pip install pandas — then Kernel → Restart Kernel."],
      ["Port 8888 is already in use", "Another Jupyter is running. Use it, or start a new one with: jupyter lab --port 8889"]
    ],
    practice: "Create a second environment called <b>marks-env</b>, activate it and install <b>numpy</b> and <b>jupyterlab</b>. In a new notebook, store your five subject marks in a numpy array and print the average and the highest mark. Add a Markdown heading with your name and roll number. <span class='muted'>Hint: <code>import numpy as np</code>, <code>np.array([...])</code>, <code>.mean()</code>, <code>.max()</code>. For marks 78, 85, 92, 66, 74 the answer is Average: 79.0 and Highest: 92.</span>",
    quiz: [
      { q: "Why do we create a virtual environment for each project?", o: ["To make Python run faster", "To keep each project's packages separate", "To connect to the internet", "To save notebooks automatically"], a: 1, why: "Each venv has its own packages, so one project cannot break another." },
      { q: "Which command activates the venv on Ubuntu?", o: ["python3 -m venv ai-env", "source ~/ai-env/bin/activate", "pip activate ai-env", "jupyter lab"], a: 1, why: "source …/bin/activate turns the environment on; the prompt shows (ai-env)." },
      { q: "How do you run a Jupyter cell?", o: ["Ctrl + S", "Shift + Enter", "Alt + F4", "Double-click the cell"], a: 1, why: "Shift + Enter runs the cell and moves to the next one." },
      { q: "What does print(sum([10, 20, 30]) / 3) show?", o: ["60", "20.0", "30", "Error"], a: 1, why: "sum is 60; 60 / 3 = 20.0 (division gives a decimal number)." },
      { q: "Inside Jupyter you get 'No module named pandas'. Best fix?", o: ["Reinstall Windows", "Run %pip install pandas in a cell and restart the kernel", "Rename the notebook", "Delete the venv"], a: 1, why: "It installs pandas into the environment the notebook is using." }
    ],
    links: [["Python official tutorial (chapters 1–5)", "https://docs.python.org/3/tutorial/"], ["Python venv documentation", "https://docs.python.org/3/library/venv.html"], ["JupyterLab — getting started", "https://jupyterlab.readthedocs.io/en/stable/getting_started/overview.html"], ["Kaggle Learn: free Python course", "https://www.kaggle.com/learn/python"]]
  };

  U.lessons[1].full = {
    explain: [
      "In AI, everything starts with <b>data</b>. Most data comes as tables — attendance registers, mark lists, rainfall records. <b>pandas</b> is the Python package for working with tables.",
      "pandas loads a table into a <b>DataFrame</b>. A DataFrame is like an Excel sheet that you control with code: <b>rows</b> are records (one student), <b>columns</b> are fields (Name, Python marks). The row numbers on the left (0, 1, 2…) are called the <b>index</b>.",
      "Why not just use Excel? With code, the same steps can be repeated on a new file in one second, nothing is changed by mistake, and you can work with lakhs of rows. Every step is also written down, so anyone can check your work.",
      "Real data is never perfect. Values can be <b>missing</b> (shown as <code>NaN</code> — 'Not a Number'), wrongly typed or in the wrong format. <b>Cleaning</b> means finding and fixing these problems before any analysis. Data scientists spend most of their time on this step.",
      "In this lesson we use a sample mark list of 12 students in two sections. One mark is missing on purpose so you can practise cleaning it."
    ],
    diagram: `<div class="df-demo">
      <div class="df-label">A DataFrame (first 3 rows of marks.csv)</div>
      <table><thead><tr><th class="idx">index</th><th>Roll</th><th>Name</th><th>Section</th><th>Attendance</th><th>Python</th><th>DBMS</th><th>Networks</th></tr></thead>
      <tbody><tr><td class="idx">0</td><td>101</td><td>Arun</td><td>A</td><td>92</td><td>78</td><td>71</td><td>80</td></tr>
      <tr class="row-hl"><td class="idx">1</td><td>102</td><td>Priya</td><td>A</td><td>88</td><td>91</td><td>84</td><td>89</td></tr>
      <tr><td class="idx">2</td><td>103</td><td>Karthik</td><td>A</td><td>71</td><td>55</td><td>62</td><td>58</td></tr></tbody></table>
      <div class="df-notes"><span>⬅ <b>row</b> = one student (record)</span><span>⬆ <b>column</b> = one field, e.g. df["Python"]</span><span><b>index</b> = row number pandas gives</span></div>
    </div>`,
    terms: [["DataFrame", "a table of rows and columns inside pandas"], ["Row / record", "one entry — here, one student"], ["Column / field", "one type of information — e.g. Python marks"], ["Index", "the row labels pandas adds (0, 1, 2…)"], ["NaN", "a missing value ('Not a Number')"], ["CSV", "Comma-Separated Values — a simple text table file"], ["Filter", "keep only the rows that match a condition"]],
    dataset: [["marks.csv", "12 students: Roll, Name, Section, Attendance, Python, DBMS, Networks (one Networks mark missing)", DATA + "marks.csv"], ["tests.csv", "class average in 6 internal tests (used in Lesson 1.3)", DATA + "tests.csv"]],
    steps: [
      { do: "Download <b>marks.csv</b> (Dataset box above) and put it in the same folder as your notebook. Activate ai-env and install pandas.", cmd: "pip install pandas", see: "Successfully installed pandas-… (or 'Requirement already satisfied')." },
      { do: "Load the file and look at the first 5 rows.", cmd: "import pandas as pd\ndf = pd.read_csv(\"marks.csv\")\ndf.head()", see: "A table of 5 rows. Notice Divya's Networks mark shows NaN (missing)." },
      { do: "Check the size and find missing values.", cmd: "print(df.shape)\nprint(df.isna().sum())", see: "(12, 7) — 12 rows, 7 columns. Networks has 1 missing value." },
      { do: "Get quick statistics for the number columns.", cmd: "df[[\"Attendance\", \"Python\", \"DBMS\", \"Networks\"]].describe().round(1)", see: "count, mean, std, min, 25%, 50%, 75%, max for each column." },
      { do: "Clean: fill the missing mark with the column average (rounded), then add Total and Average columns.", see: "See the Worked example — it does steps 5 to 8 together." },
      { do: "Sort to find the top 5 students.", see: "Fathima is first with 283." },
      { do: "Filter students with attendance below 75%.", see: "Karthik (71), Ravi (68) and Suresh (74)." },
      { do: "Compare sections with groupby, then save the clean data for the next lesson.", cmd: "df.to_csv(\"marks_clean.csv\", index=False)", see: "Section A average 78.1, Section B 75.0. A new file marks_clean.csv appears." }
    ],
    example: { title: "Clean the data, add totals, find toppers and attendance shortage", code: "import pandas as pd\ndf = pd.read_csv(\"marks.csv\")\n\n# 1. Fill the missing Networks mark with the class average\ndf[\"Networks\"] = df[\"Networks\"].fillna(round(df[\"Networks\"].mean())).astype(int)\n\n# 2. New columns\ndf[\"Total\"] = df[\"Python\"] + df[\"DBMS\"] + df[\"Networks\"]\ndf[\"Average\"] = (df[\"Total\"] / 3).round(1)\n\n# 3. Top 5 students\ntop = df.sort_values(\"Total\", ascending=False).head(5)\nprint(top[[\"Name\", \"Total\", \"Average\"]])\n\n# 4. Attendance below 75%\nprint(df[df[\"Attendance\"] < 75][[\"Name\", \"Attendance\"]])\n\n# 5. Section-wise average\nprint(df.groupby(\"Section\")[\"Average\"].mean().round(1))\n\ndf.to_csv(\"marks_clean.csv\", index=False)", output: "         Name  Total  Average\n9     Fathima    283     94.3\n5   Keerthana    273     91.0\n1       Priya    264     88.0\n3       Divya    255     85.0\n11    Lakshmi    248     82.7\n\n       Name  Attendance\n2   Karthik          71\n6      Ravi          68\n10   Suresh          74\n\nSection\nA    78.1\nB    75.0\nName: Average, dtype: float64", note: "<code>df[\"Attendance\"] &lt; 75</code> creates True/False for every row; putting it inside <code>df[ … ]</code> keeps only the True rows. That is how filtering works. The numbers on the left are the original row index." },
    mistakes: [
      ["FileNotFoundError: marks.csv", "The CSV is not in the notebook's folder. Move it there, or give the full path, e.g. pd.read_csv(\"/home/student/Downloads/marks.csv\")."],
      ["KeyError: 'python'", "Column names are case-sensitive. Use df.columns to see the exact names — it is 'Python', not 'python'."],
      ["UnicodeDecodeError while reading a CSV", "The file uses another encoding. Try pd.read_csv(\"file.csv\", encoding=\"latin-1\")."],
      ["Total looks like 255.090909", "The missing value was filled with an unrounded mean. Use round(...) as in the example."],
      ["SettingWithCopyWarning", "You changed a filtered copy. Make an explicit copy first: low = df[df[\"Attendance\"] < 75].copy()"]
    ],
    practice: "Using <b>marks.csv</b>: (1) Find the student with the highest <b>DBMS</b> mark. (2) Count how many students scored <b>80 or more in Python</b>. (3) Add a column <b>Result</b> that says 'Distinction' if Average ≥ 75, otherwise 'Pass'. (4) Show only Section B students sorted by Attendance. <span class='muted'>Hints: <code>df.sort_values(\"DBMS\").tail(1)</code>, <code>(df[\"Python\"] &gt;= 80).sum()</code>, <code>df[\"Result\"] = df[\"Average\"].apply(lambda a: \"Distinction\" if a &gt;= 75 else \"Pass\")</code>. Check: answer (1) is Fathima (92), answer (2) is 6.</span>",
    quiz: [
      { q: "What is a DataFrame?", o: ["A chart", "A table of rows and columns in pandas", "A Python list", "A type of CSV file"], a: 1, why: "pandas stores tables as DataFrames." },
      { q: "What does df.shape return for marks.csv?", o: ["(7, 12)", "(12, 7)", "84", "12"], a: 1, why: "(rows, columns) = 12 students, 7 columns." },
      { q: "NaN in a table means…", o: ["Zero", "A missing value", "Negative number", "An error in Python"], a: 1, why: "NaN = Not a Number, used for missing data." },
      { q: "Which code keeps only rows with Attendance below 75?", o: ["df[\"Attendance\" < 75]", "df[df[\"Attendance\"] < 75]", "df.filter(75)", "df.head(75)"], a: 1, why: "The condition makes True/False per row; df[...] keeps True rows." },
      { q: "Which method gives the section-wise average?", o: ["df.describe()", "df.groupby(\"Section\")[\"Average\"].mean()", "df.sort_values(\"Section\")", "df.isna()"], a: 1, why: "groupby splits rows by Section, then mean() averages each group." }
    ],
    links: [["pandas — 10 minutes to pandas (official)", "https://pandas.pydata.org/docs/user_guide/10min.html"], ["Kaggle Learn: free Pandas course", "https://www.kaggle.com/learn/pandas"], ["Open Government Data Platform India (real datasets)", "https://data.gov.in"]]
  };

  U.lessons[2].full = {
    explain: [
      "A table of numbers is hard to understand quickly. A <b>chart</b> shows the pattern at one glance — who is top, what is increasing, where the problem is. Good charts help teachers, managers and the government take decisions.",
      "Choose the chart by the question: <b>Bar chart</b> to compare items (marks of each student, rainfall of each district). <b>Line chart</b> to show change over time (test averages across the semester, monthly electricity bill). <b>Pie chart</b> only for parts of a whole with few slices — bar charts are usually clearer.",
      "<b>Matplotlib</b> is Python's main charting package. Every good chart needs: a <b>title</b>, <b>axis labels with units</b>, readable labels (rotate long names), and a <b>legend</b> when there is more than one line.",
      "After drawing, write <b>observations</b> — 2 or 3 sentences that say what the chart shows. A chart without a conclusion is only decoration."
    ],
    terms: [["Bar chart", "bars of different heights to compare categories"], ["Line chart", "points joined by lines to show change over time"], ["Axis label", "text that says what each axis measures, with units"], ["Legend", "the key that tells which colour is which line"], ["figsize", "the width and height of the chart in inches"], ["dpi", "dots per inch — image sharpness when saving"]],
    dataset: [["marks_clean.csv", "made by you in Lesson 1.2 (or re-run its Worked example)", null], ["tests.csv", "class average of Python, DBMS and Networks in 6 internal tests", DATA + "tests.csv"]],
    steps: [
      { do: "Install matplotlib in ai-env.", cmd: "pip install matplotlib", see: "Successfully installed matplotlib-…" },
      { do: "Make sure <b>marks_clean.csv</b> (from Lesson 1.2) and <b>tests.csv</b> are in the notebook folder.", see: "Both files appear in Jupyter's left file panel." },
      { do: "Run the Worked example. It draws two charts and saves them as PNG images.", see: "Two charts appear below the cell, and total_marks.png and test_trend.png appear in the folder." },
      { do: "Open the PNG files from the left panel to check they saved correctly.", see: "Same charts, sharp and readable." },
      { do: "Below the charts add a Markdown cell titled <b>Observations</b> and write 3 points.", see: "For example: 'Fathima has the highest total (283)'; 'All three subjects improved from Test 1 to Test 6'." }
    ],
    example: { title: "Bar chart of totals + line chart of test averages", code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"marks_clean.csv\")\n\n# Bar chart: total marks of each student (highest first)\ndf = df.sort_values(\"Total\", ascending=False)\nplt.figure(figsize=(9, 4.5))\nplt.bar(df[\"Name\"], df[\"Total\"], color=\"#1f6fb2\")\nplt.title(\"Total marks of each student\")\nplt.xlabel(\"Student\")\nplt.ylabel(\"Total (out of 300)\")\nplt.xticks(rotation=45)\nplt.tight_layout()\nplt.savefig(\"total_marks.png\", dpi=120)\nplt.show()\n\n# Line chart: class average in each internal test\nt = pd.read_csv(\"tests.csv\")\nplt.figure(figsize=(9, 4.5))\nfor subject in [\"Python\", \"DBMS\", \"Networks\"]:\n    plt.plot(t[\"Test\"], t[subject], marker=\"o\", label=subject)\nplt.title(\"Class average in internal tests\")\nplt.xlabel(\"Test\")\nplt.ylabel(\"Average mark\")\nplt.legend()\nplt.grid(alpha=0.3)\nplt.tight_layout()\nplt.savefig(\"test_trend.png\", dpi=120)\nplt.show()", images: [["../fablab/img/ai-1-3-bar.png", "Expected bar chart — total marks of each student"], ["../fablab/img/ai-1-3-line.png", "Expected line chart — class average in internal tests"]], note: "<code>sort_values</code> puts the highest bar first, which makes comparison easier. <code>xticks(rotation=45)</code> stops long names from overlapping. <code>tight_layout()</code> stops labels from being cut off when saving." },
    mistakes: [
      ["Chart does not appear in Jupyter", "Add plt.show() at the end of the cell, and check there was no error above it."],
      ["Names on the x-axis overlap", "Use plt.xticks(rotation=45) or make the figure wider: figsize=(12, 5)."],
      ["Saved PNG is blank", "Call plt.savefig(...) BEFORE plt.show() — show() clears the figure."],
      ["Labels are cut off in the saved image", "Call plt.tight_layout() before saving."],
      ["KeyError: 'Total'", "You loaded marks.csv instead of marks_clean.csv. The Total column is created in Lesson 1.2."]
    ],
    practice: "Make a <b>grouped comparison</b>: draw a bar chart of the <b>average Python, DBMS and Networks marks for Section A and Section B</b> (use <code>df.groupby(\"Section\")[[\"Python\",\"DBMS\",\"Networks\"]].mean().plot(kind=\"bar\")</code>). Give it a title and axis labels, save it as <b>section_compare.png</b>, and write 3 observations. <span class='muted'>Bonus: download a real CSV from data.gov.in (for example district-wise rainfall of Tamil Nadu) and draw one bar chart and one line chart from it.</span>",
    quiz: [
      { q: "Which chart is best to show how test averages change over the semester?", o: ["Pie chart", "Line chart", "Bar chart of names", "Table only"], a: 1, why: "Line charts show change over time." },
      { q: "Which chart is best to compare total marks of 12 students?", o: ["Line chart", "Bar chart", "Pie chart", "Scatter of index"], a: 1, why: "Bar charts compare separate categories." },
      { q: "Why must plt.savefig() come before plt.show()?", o: ["It is faster", "show() clears the figure, so saving after it gives a blank image", "savefig needs the internet", "It doesn't matter"], a: 1, why: "After show(), the current figure is cleared in many setups." },
      { q: "From the line chart, how much did the Python class average rise from Test 1 to Test 6?", o: ["9 marks", "19 marks", "29 marks", "No change"], a: 1, why: "62 → 81 = 19 marks." },
      { q: "What should every chart you submit include?", o: ["Only colours", "Title, axis labels with units, legend if needed, and observations", "Your photo", "A pie chart"], a: 1, why: "Without these, the reader can't understand or use the chart." }
    ],
    links: [["Matplotlib — Quick start guide (official)", "https://matplotlib.org/stable/users/explain/quick_start.html"], ["Kaggle Learn: Data Visualization", "https://www.kaggle.com/learn/data-visualization"], ["data.gov.in — real Indian datasets to chart", "https://data.gov.in"]]
  };

  // ════════════════════════════════════════════════════════════════
  //  Visual layer — colourful fundamentals, flowcharts, infographics,
  //  animations, interactive widgets, glossary cards, tool logos
  // ════════════════════════════════════════════════════════════════
  const C = { p: "#6d28d9", t: "#0891b2", k: "#db2777", o: "#ea580c", g: "#16a34a", b: "#2563eb", y: "#ca8a04", n: "#1f2d4d" };
  const flow = (nodes) => `<div class="flow">${nodes.map((n, i) => (i ? `<span class="fa" aria-hidden="true">➜</span>` : "") +
    `<div class="fn ${n.k || ""}" style="--nc:${n.c}; --i:${i}"><span class="fi" aria-hidden="true">${n.i}</span>${n.t}</div>`).join("")}</div>`;
  const cards = (arr) => arr.map(([icon, t, d, color, eg]) => ({ icon, t, d, color, eg }));
  const L1 = U.lessons[0].full, L2 = U.lessons[1].full, L3 = U.lessons[2].full;

  // ─────────────────────────── Lesson 1.1 ───────────────────────────
  Object.assign(L1, {
    hero: { icon: "🐍", color: C.p, line: "Set up your AI toolkit and write your first Python code.",
      learn: ["What a program is", "How Python runs your code", "Variables & data types", "Maths operators", "Lists", "venv (your private package box)", "Jupyter notebooks"] },
    tools: ["Python 3 + venv", "JupyterLab", "Google Colab"],
    concepts: cards([
      ["📜", "Program", "A list of step-by-step instructions for the computer.", C.p, "Like a recipe: do step 1, then step 2…"],
      ["🐍", "Python", "An easy programming language used for AI, websites and automation.", C.b, "Reads almost like English."],
      ["⚙️", "Interpreter", "The program that reads your Python code line by line and runs it.", C.t, "Like a translator between you and the computer."],
      ["🏷️", "Variable", "A name that stores a value so you can use it later.", C.g, "name = \"Priya\""],
      ["🔢", "Data type", "The kind of value: whole number, decimal, text, True/False, list.", C.y, "78 is int, 85.5 is float"],
      ["📦", "Package", "Ready-made code written by others that you can install and use.", C.o, "Like apps on your phone."],
      ["🛒", "pip", "The tool that downloads and installs Python packages.", C.k, "Like the Play Store for Python."],
      ["🍱", "venv", "A private folder of packages for one project.", C.p, "Tiffin box with separate compartments."],
      ["📓", "Jupyter notebook", "A browser page where you write and run code in small boxes called cells.", C.t, "Rough notebook for code."],
      ["🔌", "Kernel", "The Python engine running behind your notebook.", C.n, "Restart it when things get stuck."]
    ]),
    visuals: [
      { title: "⚡ How your code runs — from cell to answer", html: flow([
          { i: "⌨️", t: "You type code in a <b>cell</b>", c: C.p, k: "start" },
          { i: "⇧⏎", t: "Press <b>Shift + Enter</b>", c: C.b },
          { i: "⚙️", t: "The <b>kernel</b> (Python interpreter) reads it line by line", c: C.t },
          { i: "🖥️", t: "The computer does the work", c: C.y },
          { i: "✅", t: "<b>Output</b> appears below the cell", c: C.g, k: "end" }
        ]), caption: "If a line has a mistake, Python stops there and shows an error message in red. Read the last line of the error first." },
      { title: "🔢 Python data types — every value has a type", html: `
        <div class="types">
          <div style="--cc:${C.b}"><code>78</code><small>whole number</small><b>int</b></div>
          <div style="--cc:${C.t}"><code>85.5</code><small>decimal number</small><b>float</b></div>
          <div style="--cc:${C.k}"><code>"Priya"</code><small>text, inside quotes</small><b>str</b></div>
          <div style="--cc:${C.g}"><code>True</code><small>yes / no</small><b>bool</b></div>
          <div style="--cc:${C.o}"><code>[78, 85, 92]</code><small>many values in order</small><b>list</b></div>
        </div>
        <div class="fl-out" style="margin-top:10px"><span>Check any value with type( ) — real output</span><pre>type(78)            → &lt;class 'int'&gt;
type(85.5)          → &lt;class 'float'&gt;
type("Priya")       → &lt;class 'str'&gt;
type(True)          → &lt;class 'bool'&gt;
type([78, 85, 92])  → &lt;class 'list'&gt;</pre></div>` },
      { title: "🧩 Python basics on one page", html: `
        <div class="cheat">
          <div style="--cc:${C.p}"><code>name = "Priya"</code><span>Store a value in a variable. <b>=</b> means "put into", not "equal".</span></div>
          <div style="--cc:${C.b}"><code>print("Hello", name)</code><span>Show something on the screen → <i>Hello Priya</i></span></div>
          <div style="--cc:${C.t}"><code># this is a comment</code><span>Python ignores it. Write notes for humans.</span></div>
          <div style="--cc:${C.o}"><code>marks = [78, 85, 92]</code><span>A list. <code>marks[0]</code> is 78 (counting starts at 0), <code>marks[-1]</code> is the last.</span></div>
          <div style="--cc:${C.g}"><code>marks.append(66)</code><span>Add to the end → [78, 85, 92, 66]. <code>len(marks)</code> → 4, <code>max(marks)</code> → 92</span></div>
          <div style="--cc:${C.k}"><code>f"{name} scored {avg}"</code><span>An f-string puts values inside text → <i>Priya scored 85.0</i></span></div>
        </div>` },
      { title: "🧮 Try it: Operator lab", html: `<div class="wdg" data-widget="ops"></div>`, caption: "Change the numbers and click an operator. The result follows the same rules Python uses." },
      { title: "🗺️ Setup flowchart — follow the arrows", html: `
        <svg class="svgflow" viewBox="0 0 360 600" role="img" aria-label="Flowchart: check Python, create venv, activate, install JupyterLab, start Jupyter">
          <defs><marker id="ah11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
          <rect x="70" y="8" width="120" height="34" rx="17" fill="${C.p}"/><text x="130" y="30" text-anchor="middle" fill="#fff" font-weight="700">Start</text>
          <path class="ln" d="M130 42 V66" marker-end="url(#ah11)"/>
          <polygon points="130,68 225,110 130,152 35,110" fill="#fef3c7" stroke="${C.y}" stroke-width="2"/>
          <text x="130" y="106" text-anchor="middle" font-weight="700">Python 3.10+</text><text x="130" y="122" text-anchor="middle" font-weight="700">installed?</text>
          <path class="ln" d="M225 110 H260" marker-end="url(#ah11)"/><text class="lbl" x="232" y="102" fill="#dc2626">No</text>
          <rect x="262" y="86" width="92" height="48" rx="8" fill="#fce7f3" stroke="${C.k}" stroke-width="2"/>
          <text x="308" y="106" text-anchor="middle" font-size="12">Install</text><text x="308" y="122" text-anchor="middle" font-size="12">Python</text>
          <path class="ln" d="M308 134 V206 H243" marker-end="url(#ah11)"/>
          <path class="ln" d="M130 152 V184" marker-end="url(#ah11)"/><text class="lbl" x="138" y="172" fill="${C.g}">Yes</text>
          <rect x="20" y="186" width="220" height="42" rx="8" fill="#e0f2fe" stroke="${C.t}" stroke-width="2"/>
          <text x="130" y="203" text-anchor="middle" font-weight="700">Create venv</text><text x="130" y="220" text-anchor="middle" font-family="monospace" font-size="11">python3 -m venv ~/ai-env</text>
          <path class="ln" d="M130 228 V248" marker-end="url(#ah11)"/>
          <rect x="20" y="250" width="220" height="42" rx="8" fill="#e0f2fe" stroke="${C.t}" stroke-width="2"/>
          <text x="130" y="267" text-anchor="middle" font-weight="700">Activate venv</text><text x="130" y="284" text-anchor="middle" font-family="monospace" font-size="10.5">source ~/ai-env/bin/activate</text>
          <path class="ln" d="M130 292 V310" marker-end="url(#ah11)"/>
          <polygon points="130,312 225,354 130,396 35,354" fill="#fef3c7" stroke="${C.y}" stroke-width="2"/>
          <text x="130" y="350" text-anchor="middle" font-weight="700">Prompt shows</text><text x="130" y="366" text-anchor="middle" font-weight="700">(ai-env)?</text>
          <path class="ln" d="M225 354 H260" marker-end="url(#ah11)"/><text class="lbl" x="232" y="346" fill="#dc2626">No</text>
          <rect x="262" y="322" width="92" height="64" rx="8" fill="#fce7f3" stroke="${C.k}" stroke-width="2"/>
          <text x="308" y="342" text-anchor="middle" font-size="11.5">Check the</text><text x="308" y="357" text-anchor="middle" font-size="11.5">path / see</text><text x="308" y="372" text-anchor="middle" font-size="11.5">Mistakes</text>
          <path class="ln" d="M308 322 V271 H243" marker-end="url(#ah11)"/>
          <path class="ln" d="M130 396 V422" marker-end="url(#ah11)"/><text class="lbl" x="138" y="414" fill="${C.g}">Yes</text>
          <rect x="20" y="424" width="220" height="42" rx="8" fill="#dcfce7" stroke="${C.g}" stroke-width="2"/>
          <text x="130" y="441" text-anchor="middle" font-weight="700">Install JupyterLab</text><text x="130" y="458" text-anchor="middle" font-family="monospace" font-size="11">pip install jupyterlab</text>
          <path class="ln" d="M130 466 V486" marker-end="url(#ah11)"/>
          <rect x="20" y="488" width="220" height="42" rx="8" fill="#dcfce7" stroke="${C.g}" stroke-width="2"/>
          <text x="130" y="505" text-anchor="middle" font-weight="700">Start Jupyter</text><text x="130" y="522" text-anchor="middle" font-family="monospace" font-size="11">jupyter lab</text>
          <path class="ln" d="M130 530 V552" marker-end="url(#ah11)"/>
          <rect x="45" y="554" width="170" height="36" rx="18" fill="${C.g}"/><text x="130" y="577" text-anchor="middle" fill="#fff" font-weight="700">Write code! 🎉</text>
        </svg>`, caption: "Diamonds are questions (decisions). Rectangles are actions. Follow 'Yes' or 'No'." }
    ],
    facts: [
      "Python is named after the British comedy show <i>Monty Python's Flying Circus</i>, not the snake. It was created by Guido van Rossum and first released in 1991.",
      "The name <b>Jupyter</b> comes from three languages it was built for: <b>Ju</b>lia, <b>Pyt</b>hon and <b>R</b>.",
      "No laptop at home? <b>Google Colab</b> runs Jupyter notebooks free in the browser — even on a phone — with a Google account."
    ],
    terms: [
      ["Program", "step-by-step instructions for a computer", "📜"], ["Python", "an easy programming language used for AI", "🐍"],
      ["Interpreter", "runs Python code line by line", "⚙️"], ["Variable", "a name that stores a value", "🏷️"],
      ["int / float", "whole number / decimal number", "🔢"], ["str", "text, written inside quotes", "🔤"],
      ["bool", "True or False", "✔️"], ["List", "many values in order, inside [ ]", "📋"],
      ["Package", "ready-made code you install and reuse", "📦"], ["pip", "the tool that installs Python packages", "🛒"],
      ["Virtual environment (venv)", "a private folder of packages for one project", "🍱"], ["Jupyter notebook", "a browser page where you run code cell by cell", "📓"],
      ["Cell", "one box of code or text in a notebook", "▢"], ["Kernel", "the Python engine behind the notebook", "🔌"],
      ["Error / Traceback", "Python's message when something is wrong — read the last line first", "🚨"]
    ],
    quiz: [
      { q: "Why do we create a virtual environment for each project?", o: ["To keep each project's packages separate", "To make Python run faster", "To connect to the internet", "To save notebooks automatically"], a: 0, why: "Each venv has its own packages, so one project cannot break another." },
      { q: "What is the type of 85.5 in Python?", o: ["int", "str", "float", "bool"], a: 2, why: "A number with a decimal point is a float." },
      { q: "What does 17 % 5 give?", o: ["3.4", "3", "85", "2"], a: 3, why: "% gives the remainder: 17 = 5 × 3 + 2." },
      { q: "Which command activates the venv on Ubuntu?", o: ["python3 -m venv ai-env", "pip activate ai-env", "source ~/ai-env/bin/activate", "jupyter lab"], a: 2, why: "source …/bin/activate turns the environment on; the prompt shows (ai-env)." },
      { q: "marks = [78, 85, 92]. What is marks[0]?", o: ["78", "85", "92", "Error"], a: 0, why: "Python counts from 0, so marks[0] is the first item." },
      { q: "How do you run a Jupyter cell?", o: ["Ctrl + S", "Double-click the cell", "Alt + F4", "Shift + Enter"], a: 3, why: "Shift + Enter runs the cell and moves to the next one." },
      { q: "Inside Jupyter you get 'No module named pandas'. Best fix?", o: ["Reinstall Windows", "Rename the notebook", "Run %pip install pandas in a cell and restart the kernel", "Delete the venv"], a: 2, why: "It installs pandas into the environment the notebook is using." }
    ]
  });
  L1.links.push(["Google Colab — welcome notebook", "https://colab.research.google.com"]);

  // ─────────────────────────── Lesson 1.2 ───────────────────────────
  Object.assign(L2, {
    hero: { icon: "🐼", color: C.t, line: "Load a real mark list, find problems in it, clean it and answer questions with code.",
      learn: ["Data vs information", "Types of data", "CSV files", "DataFrame: rows & columns", "Missing values (NaN)", "Clean → analyse → save", "Sort, filter, group"] },
    tools: ["pandas + Matplotlib", "JupyterLab", "Kaggle + Kaggle API"],
    concepts: cards([
      ["🧾", "Data", "Raw facts and numbers, not yet organised.", C.t, "78, 85, 92, Priya, A"],
      ["💡", "Information", "Data that has been processed so it means something.", C.g, "\"Priya is the 3rd topper in Section A\""],
      ["🗂️", "Dataset", "A collection of related data, usually a table.", C.b, "The mark list of a class"],
      ["📐", "Structured data", "Data in rows and columns — easy for computers.", C.p, "Excel sheets, CSV files, databases"],
      ["🖼️", "Unstructured data", "Data without a fixed table shape.", C.k, "Photos, voice notes, WhatsApp chats"],
      ["🔢", "Numeric data", "Numbers you can add or average.", C.y, "Marks, attendance %, rainfall in mm"],
      ["🏷️", "Categorical data", "Labels or groups — not for maths.", C.o, "Section A/B, district name, gender"],
      ["❓", "Missing value", "An empty cell. pandas shows it as NaN.", C.k, "A student absent for one exam"]
    ]),
    visuals: [
      { title: "📄 ➜ 📊 What a CSV file really is", html: `
        <div class="csv2tbl">
          <pre>Roll<span class="comma">,</span>Name<span class="comma">,</span>Section<span class="comma">,</span>Python
101<span class="comma">,</span>Arun<span class="comma">,</span>A<span class="comma">,</span>78
102<span class="comma">,</span>Priya<span class="comma">,</span>A<span class="comma">,</span>91
103<span class="comma">,</span>Karthik<span class="comma">,</span>A<span class="comma">,</span>55</pre>
          <span class="big" aria-hidden="true"><span class="arw">➜</span></span>
          <table><thead><tr><th>Roll</th><th>Name</th><th>Section</th><th>Python</th></tr></thead>
            <tbody><tr><td>101</td><td>Arun</td><td>A</td><td>78</td></tr><tr><td>102</td><td>Priya</td><td>A</td><td>91</td></tr><tr><td>103</td><td>Karthik</td><td>A</td><td>55</td></tr></tbody></table>
        </div>`, caption: "A CSV is plain text: each line is a row and each <b style='color:#ca8a04'>comma</b> separates columns. Excel, Google Sheets and pandas can all open it." },
      { title: "🛣️ The data journey — every project follows these steps", html: flow([
          { i: "📄", t: "CSV file", c: C.n, k: "start" },
          { i: "📥", t: "<code>read_csv()</code> load", c: C.b },
          { i: "🧮", t: "DataFrame", c: C.p },
          { i: "🔍", t: "Explore<br><code>head() shape info()</code>", c: C.t },
          { i: "🧹", t: "Clean<br><code>fillna()</code>", c: C.k },
          { i: "➕", t: "New columns<br>Total, Average", c: C.y },
          { i: "📊", t: "Analyse<br>sort · filter · group", c: C.o },
          { i: "💾", t: "Save<br><code>to_csv()</code>", c: C.g, k: "end" }
        ]) },
      { title: "🔟 Ten pandas commands you will use every day", html: `
        <div class="cheat">
          <div style="--cc:${C.b}"><code>pd.read_csv("marks.csv")</code><span>Load a CSV file into a DataFrame</span></div>
          <div style="--cc:${C.p}"><code>df.head()</code><span>Show the first 5 rows</span></div>
          <div style="--cc:${C.t}"><code>df.shape</code><span>(rows, columns) → (12, 7)</span></div>
          <div style="--cc:${C.n}"><code>df.info()</code><span>Column names, types and missing count</span></div>
          <div style="--cc:${C.y}"><code>df.describe()</code><span>Average, min, max… of number columns</span></div>
          <div style="--cc:${C.k}"><code>df.isna().sum()</code><span>Count missing values in each column</span></div>
          <div style="--cc:${C.o}"><code>df["Col"].fillna(value)</code><span>Fill the missing values</span></div>
          <div style="--cc:${C.g}"><code>df.sort_values("Total")</code><span>Sort rows (add ascending=False for highest first)</span></div>
          <div style="--cc:${C.k}"><code>df[df["Attendance"] &lt; 75]</code><span>Filter: keep rows that match a condition</span></div>
          <div style="--cc:${C.p}"><code>df.groupby("Section").mean()</code><span>Average for each group</span></div>
        </div>
        <div class="fl-out" style="margin-top:10px"><span>Real output of df.info() on marks.csv (pandas 3 — older pandas 2 shows "object" instead of "str")</span><pre> #   Column      Non-Null Count  Dtype
---  ------      --------------  -----
 0   Roll        12 non-null     int64
 1   Name        12 non-null     str
 2   Section     12 non-null     str
 3   Attendance  12 non-null     int64
 4   Python      12 non-null     int64
 5   DBMS        12 non-null     int64
 6   Networks    11 non-null     float64   ← 11, not 12: one value is missing</pre></div>` },
      { after: "steps", title: "🎚️ Try it: filtering with a condition", html: `<div class="wdg" data-widget="filter"></div>`, caption: "Move the slider. Red rows are the ones pandas would keep for the condition shown." },
      { after: "example", title: "🧩 How groupby works — split, apply, combine", html: `
        <div class="sac">
          <div class="col">
            <div class="grp" style="--cc:${C.n}"><b>All 12 students</b><br>Arun 76.3 · Priya 88.0 · Karthik 58.3 · Divya 85.0 · Mohammed 70.0 · Keerthana 91.0 · Ravi 56.0 · Sneha 82.0 · Vignesh 73.0 · Fathima 94.3 · Suresh 62.0 · Lakshmi 82.7</div>
          </div>
          <div class="ar" aria-hidden="true"><span class="arw">➜</span><small>SPLIT</small></div>
          <div class="col">
            <div class="grp" style="--cc:${C.b}"><b>Section A</b><br>76.3, 88.0, 58.3, 85.0, 70.0, 91.0</div>
            <div class="grp" style="--cc:${C.k}"><b>Section B</b><br>56.0, 82.0, 73.0, 94.3, 62.0, 82.7</div>
          </div>
          <div class="ar" aria-hidden="true"><span class="arw">➜</span><small>APPLY mean()<br>&amp; COMBINE</small></div>
          <div class="res">Section<br>A&nbsp;&nbsp;&nbsp;78.1<br>B&nbsp;&nbsp;&nbsp;75.0</div>
        </div>`, caption: "<code>df.groupby(\"Section\")[\"Average\"].mean()</code> — the same idea works for district-wise rainfall, branch-wise sales or class-wise attendance." }
    ],
    facts: [
      "The name <b>pandas</b> comes from \"<b>pan</b>el <b>da</b>ta\", a term for data tables in economics. Wes McKinney started it in 2008.",
      "India's <b>Open Government Data Platform</b> (data.gov.in) publishes free datasets from government departments — rainfall, crops, schools, health and more — ready to open with pandas.",
      "In real projects, cleaning data often takes more time than the analysis itself. One wrong or missing value can change an average."
    ],
    terms: [
      ["Data", "raw facts and numbers", "🧾"], ["Information", "processed data that has meaning", "💡"],
      ["Dataset", "a collection of related data", "🗂️"], ["CSV", "Comma-Separated Values — a plain-text table file", "📄"],
      ["DataFrame", "a table of rows and columns inside pandas", "🧮"], ["Row / record", "one entry — here, one student", "➡️"],
      ["Column / field", "one kind of information — e.g. Python marks", "⬇️"], ["Index", "the row labels pandas adds (0, 1, 2…)", "#️⃣"],
      ["NaN", "a missing value ('Not a Number')", "❓"], ["Data cleaning", "finding and fixing missing or wrong values", "🧹"],
      ["Filter", "keep only the rows that match a condition", "🎚️"], ["Sort", "arrange rows in order, e.g. highest total first", "↕️"],
      ["groupby", "split rows into groups and calculate for each group", "🧩"], ["dtype", "the data type of a column (int64, float64, str)", "🔢"]
    ],
    quiz: [
      { q: "Which of these is UNSTRUCTURED data?", o: ["An attendance register in Excel", "A CSV of marks", "Photos from the college annual day", "A railway timetable table"], a: 2, why: "Photos have no rows and columns — they are unstructured." },
      { q: "What is a DataFrame?", o: ["A chart", "A Python list", "A type of CSV file", "A table of rows and columns in pandas"], a: 3, why: "pandas stores tables as DataFrames." },
      { q: "What does df.shape return for marks.csv?", o: ["(12, 7)", "(7, 12)", "84", "12"], a: 0, why: "(rows, columns) = 12 students, 7 columns." },
      { q: "NaN in a table means…", o: ["Zero", "Negative number", "A missing value", "An error in Python"], a: 2, why: "NaN = Not a Number, used for missing data." },
      { q: "Which code keeps only rows with Attendance below 75?", o: ["df[\"Attendance\" < 75]", "df.filter(75)", "df.head(75)", "df[df[\"Attendance\"] < 75]"], a: 3, why: "The condition makes True/False per row; df[...] keeps True rows." },
      { q: "Section is 'A' or 'B'. What kind of data is it?", o: ["Categorical", "Numeric", "Unstructured", "Missing"], a: 0, why: "It is a label (a group), not a number for maths." },
      { q: "Which method gives the section-wise average?", o: ["df.describe()", "df.sort_values(\"Section\")", "df.groupby(\"Section\")[\"Average\"].mean()", "df.isna()"], a: 2, why: "groupby splits rows by Section, then mean() averages each group." }
    ]
  });

  // ─────────────────────────── Lesson 1.3 ───────────────────────────
  const bars = [["Fathima", 283], ["Keerthana", 273], ["Priya", 264], ["Divya", 255], ["Lakshmi", 248], ["Sneha", 246]];
  Object.assign(L3, {
    hero: { icon: "📊", color: C.o, line: "Turn numbers into pictures that anyone can understand in 5 seconds.",
      learn: ["Why we draw charts", "Parts of a chart", "Choosing the right chart", "Bar & line charts", "The Matplotlib recipe", "Writing observations"] },
    tools: ["pandas + Matplotlib", "JupyterLab"],
    concepts: cards([
      ["👀", "Visualisation", "Showing data as a picture so patterns are easy to see.", C.o, "A chart instead of a table of 100 numbers"],
      ["📈", "Chart / graph", "A drawing of data using bars, lines, dots or slices.", C.b, "Bar, line, pie, scatter, histogram"],
      ["↔️", "X-axis", "The horizontal line — usually categories or time.", C.t, "Student names, months, tests"],
      ["↕️", "Y-axis", "The vertical line — usually the value being measured.", C.p, "Marks, rupees, °C"],
      ["🏷️", "Labels & title", "Text that says what the chart and each axis show, with units.", C.k, "\"Total (out of 300)\""],
      ["🗝️", "Legend", "The key that tells which colour is which series.", C.g, "Blue = Python, Orange = DBMS"],
      ["🖼️", "Figure", "The whole picture area that Matplotlib draws on.", C.y, "plt.figure(figsize=(9, 4.5))"],
      ["🔍", "Observation", "A sentence that states what the chart shows.", C.n, "\"All subjects improved every test.\""]
    ]),
    visuals: [
      { title: "🔬 Anatomy of a chart — 7 parts to remember", html: `
        <div class="anat">
          <svg viewBox="0 0 420 260" role="img" aria-label="A bar chart with labelled parts: title, y-axis label, y-axis ticks, bars, x-axis labels, gridlines, legend">
            <text x="210" y="22" text-anchor="middle" font-weight="700" font-size="15" fill="#1f2d4d">Total marks of top students</text>
            <circle cx="84" cy="17" r="9" fill="${C.o}"/><text x="84" y="21" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">1</text>
            <text x="16" y="140" font-size="12" fill="#334155" transform="rotate(-90 16 140)" text-anchor="middle">Total (out of 300)</text>
            <circle cx="16" cy="60" r="9" fill="${C.o}"/><text x="16" y="64" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">2</text>
            ${[0, 100, 200, 300].map((v, i) => `<line x1="52" x2="400" y1="${210 - i * 55}" y2="${210 - i * 55}" stroke="#e2e8f0"/><text x="46" y="${214 - i * 55}" text-anchor="end" font-size="11" fill="#475569">${v}</text>`).join("")}
            <circle cx="30" cy="131" r="9" fill="${C.o}"/><text x="30" y="135" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">3</text>
            <line x1="52" y1="210" x2="400" y2="210" stroke="#334155" stroke-width="1.5"/><line x1="52" y1="40" x2="52" y2="210" stroke="#334155" stroke-width="1.5"/>
            ${bars.map(([n, v], i) => `<rect class="bar" style="--d:${i * 120}ms" x="${66 + i * 56}" y="${210 - v * 165 / 300}" width="38" height="${v * 165 / 300}" rx="3" fill="${i === 0 ? C.o : C.b}"/><text x="${85 + i * 56}" y="226" text-anchor="middle" font-size="10.5" fill="#334155">${n}</text>`).join("")}
            <circle cx="104" cy="${210 - 283 * 165 / 300 - 12}" r="9" fill="${C.o}"/><text x="104" y="${214 - 283 * 165 / 300 - 12}" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">4</text>
            <circle cx="230" cy="245" r="9" fill="${C.o}"/><text x="230" y="249" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">5</text>
            <circle cx="408" cy="100" r="9" fill="${C.o}"/><text x="408" y="104" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">6</text>
            <rect x="300" y="34" width="100" height="22" rx="4" fill="#fff" stroke="#cbd5e1"/><rect x="306" y="41" width="10" height="9" fill="${C.b}"/><text x="320" y="49" font-size="11" fill="#334155">Total marks</text>
            <circle cx="290" cy="45" r="9" fill="${C.o}"/><text x="290" y="49" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">7</text>
          </svg>
          <ol>
            <li><b>Title</b> — what the chart is about</li>
            <li><b>Y-axis label</b> — what is measured, <i>with units</i></li>
            <li><b>Ticks / scale</b> — numbers along the axis</li>
            <li><b>Bars (data)</b> — one per category; highlight the important one</li>
            <li><b>X-axis labels</b> — the categories (rotate long names)</li>
            <li><b>Gridlines</b> — light lines to read values</li>
            <li><b>Legend</b> — needed when there is more than one colour/series</li>
          </ol>
        </div>` },
      { title: "🧭 Which chart should I use?", html: `
        <div class="dtree">
          <div class="dt-q">❓ What do you want to show?</div>
          <div class="dt-kids">
            <div class="dt-k" style="--nc:${C.b}; --i:0"><i>Compare separate items</i><b>📊 Bar chart</b></div>
            <div class="dt-k" style="--nc:${C.g}; --i:1"><i>Change over time</i><b>📈 Line chart</b></div>
            <div class="dt-k" style="--nc:${C.k}; --i:2"><i>Parts of one whole (2–5 parts)</i><b>🥧 Pie chart</b></div>
            <div class="dt-k" style="--nc:${C.p}; --i:3"><i>Link between two numbers</i><b>⚬ Scatter plot</b></div>
            <div class="dt-k" style="--nc:${C.o}; --i:4"><i>How values are spread</i><b>▥ Histogram</b></div>
          </div>
        </div>` },
      { title: "🎨 Five chart types at a glance", html: `
        <div class="charts5">
          <figure style="--cc:${C.b}"><svg viewBox="0 0 120 80" aria-hidden="true">${[50, 70, 35, 60].map((h, i) => `<rect class="g" style="--d:${i * 0.12}s" x="${12 + i * 26}" y="${74 - h}" width="18" height="${h}" rx="2" fill="${C.b}"/>`).join("")}</svg><figcaption><b>Bar</b>Marks of each student</figcaption></figure>
          <figure style="--cc:${C.g}"><svg viewBox="0 0 120 80" aria-hidden="true"><polyline class="lp" points="8,64 32,56 56,44 80,36 104,18" fill="none" stroke="${C.g}" stroke-width="3" stroke-linejoin="round"/>${[[8, 64], [32, 56], [56, 44], [80, 36], [104, 18]].map(([x, y], i) => `<circle class="dot" style="--d:${0.3 * i}s" cx="${x}" cy="${y}" r="3.5" fill="${C.g}"/>`).join("")}</svg><figcaption><b>Line</b>Test averages over a semester</figcaption></figure>
          <figure style="--cc:${C.k}"><svg viewBox="0 0 120 80" aria-hidden="true"><circle cx="60" cy="40" r="30" fill="#fbcfe8"/><path d="M60 40 L60 10 A30 30 0 0 1 88.5 49.3 Z" fill="${C.k}"/><path d="M60 40 L88.5 49.3 A30 30 0 0 1 42 64 Z" fill="#f472b6"/></svg><figcaption><b>Pie</b>Share of students by section</figcaption></figure>
          <figure style="--cc:${C.p}"><svg viewBox="0 0 120 80" aria-hidden="true">${[[14, 62], [26, 55], [38, 52], [48, 44], [60, 40], [70, 34], [82, 30], [92, 22], [104, 16], [56, 52], [86, 40]].map(([x, y], i) => `<circle class="dot" style="--d:${i * 0.08}s" cx="${x}" cy="${y}" r="4" fill="${C.p}" opacity=".8"/>`).join("")}</svg><figcaption><b>Scatter</b>Attendance vs marks</figcaption></figure>
          <figure style="--cc:${C.o}"><svg viewBox="0 0 120 80" aria-hidden="true">${[14, 30, 52, 62, 40, 20].map((h, i) => `<rect class="g" style="--d:${i * 0.1}s" x="${10 + i * 17}" y="${74 - h}" width="17" height="${h}" fill="${C.o}" stroke="#fff"/>`).join("")}</svg><figcaption><b>Histogram</b>How many scored 40–50, 50–60…</figcaption></figure>
        </div>` },
      { title: "🍳 The Matplotlib recipe — same 7 steps for every chart", html: flow([
          { i: "1️⃣", t: "<code>import matplotlib<wbr>.pyplot as plt</code>", c: C.n, k: "start" },
          { i: "2️⃣", t: "Get the data ready (pandas)", c: C.t },
          { i: "3️⃣", t: "<code>plt.figure(<wbr>figsize=…)</code>", c: C.b },
          { i: "4️⃣", t: "Draw: <code>plt.bar()</code> / <code>plt.plot()</code>", c: C.o },
          { i: "5️⃣", t: "Title, axis labels, legend", c: C.k },
          { i: "6️⃣", t: "<code>plt.savefig()</code>", c: C.p },
          { i: "7️⃣", t: "<code>plt.show()</code>", c: C.g, k: "end" }
        ]), caption: "Save before show — <code>show()</code> clears the figure in many setups." },
      { after: "steps", title: "🎮 Try it: pick the right chart", html: `<div class="wdg" data-widget="chooser"></div>` }
    ],
    facts: [
      "<b>Florence Nightingale</b>, the famous nurse, drew a 'rose' chart in 1858 showing that more soldiers died from preventable disease than from battle wounds. Her chart helped change hospital hygiene.",
      "William Playfair drew the first <b>line and bar charts</b> in 1786 and the first <b>pie chart</b> in 1801.",
      "Matplotlib was created by John D. Hunter, first released in 2003. Today it is used in science, engineering and AI around the world."
    ],
    terms: [
      ["Visualisation", "showing data as a picture", "👀"], ["Bar chart", "bars of different heights to compare items", "📊"],
      ["Line chart", "points joined by lines to show change over time", "📈"], ["Pie chart", "a circle split into parts of a whole", "🥧"],
      ["Scatter plot", "dots showing the link between two numbers", "⚬"], ["Histogram", "bars showing how values are spread across ranges", "▥"],
      ["X-axis / Y-axis", "horizontal / vertical line of a chart", "➕"], ["Axis label", "text saying what an axis measures, with units", "🏷️"],
      ["Legend", "the key that tells which colour is which series", "🗝️"], ["figsize", "width and height of the chart in inches", "📐"],
      ["dpi", "dots per inch — sharpness of the saved image", "🔍"], ["Observation", "a sentence stating what the chart shows", "📝"]
    ],
    quiz: [
      { q: "Which chart is best to show how test averages change over the semester?", o: ["Pie chart", "Bar chart of names", "Line chart", "Table only"], a: 2, why: "Line charts show change over time." },
      { q: "Which chart is best to compare total marks of 12 students?", o: ["Bar chart", "Line chart", "Pie chart", "Scatter plot"], a: 0, why: "Bar charts compare separate categories." },
      { q: "You want to see if students with higher attendance get higher marks. Which chart?", o: ["Pie chart", "Scatter plot", "Line chart", "Bar chart"], a: 1, why: "A scatter plot shows the link between two numbers." },
      { q: "Why must plt.savefig() come before plt.show()?", o: ["It is faster", "savefig needs the internet", "It doesn't matter", "show() clears the figure, so saving after it can give a blank image"], a: 3, why: "After show(), the current figure is cleared in many setups." },
      { q: "From the line chart, how much did the Python class average rise from Test 1 to Test 6?", o: ["9 marks", "29 marks", "No change", "19 marks"], a: 3, why: "62 → 81 = 19 marks." },
      { q: "What should every chart you submit include?", o: ["Title, axis labels with units, legend if needed, and observations", "Only colours", "Your photo", "A pie chart"], a: 0, why: "Without these, the reader can't understand or use the chart." }
    ]
  });

  // ════════════════════════ Interactive widgets ════════════════════════
  const W = (window.FL_WIDGETS = window.FL_WIDGETS || {});
  const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Operator lab — follows Python's integer rules (floor division, modulo sign, big powers)
  W.ops = (el) => {
    const OPS = [["+", "add"], ["-", "subtract"], ["*", "multiply"], ["/", "divide — always gives a float"], ["//", "floor division — whole-number part (rounds down)"], ["%", "remainder — used to test even/odd"], ["**", "power"]];
    el.innerHTML = `<h5>🧮 Operator lab — Python maths</h5>
      <div class="wdg-row"><label>a = <input type="number" step="1" value="17" data-a></label>
        <div class="ops" role="group" aria-label="Operator">${OPS.map(([o], i) => `<button type="button" data-op="${e(o)}" aria-pressed="${i === 4}">${e(o)}</button>`).join("")}</div>
        <label>b = <input type="number" step="1" value="5" data-b></label></div>
      <div class="out" aria-live="polite"></div><p class="hint"></p>`;
    let op = "//";
    const out = el.querySelector(".out"), hint = el.querySelector(".hint");
    // Python's float repr: shortest digits; scientific form when exponent < -4 or >= 16 (e.g. 7.04e-07, 1e+16)
    const fmtFloat = (x) => {
      if (Number.isNaN(x)) return "nan";
      if (!Number.isFinite(x)) return x > 0 ? "inf" : "-inf";
      if (x === 0) return Object.is(x, -0) ? "-0.0" : "0.0";
      const [mant, ex] = x.toExponential().split("e"); const exp = +ex;
      if (exp < -4 || exp >= 16) return `${mant}e${exp < 0 ? "-" : "+"}${String(Math.abs(exp)).padStart(2, "0")}`;
      const s = String(x);
      return /[.e]/.test(s) ? s : s + ".0";
    };
    const run = () => {
      const ra = el.querySelector("[data-a]").value, rb = el.querySelector("[data-b]").value;
      hint.textContent = "💡 " + OPS.find(o => o[0] === op)[1];
      if (!/^-?\d+$/.test(ra) || !/^-?\d+$/.test(rb)) { out.innerHTML = `<span class="err">Type whole numbers in a and b.</span>`; return; }
      const a = BigInt(ra), b = BigInt(rb);
      let r;
      if (["/", "//", "%"].includes(op) && b === 0n) { out.innerHTML = `&gt;&gt;&gt; ${e(ra)} ${e(op)} ${e(rb)}\n<span class="err">ZeroDivisionError — you cannot divide by zero</span>`; return; }
      if (op === "+") r = String(a + b);
      else if (op === "-") r = String(a - b);
      else if (op === "*") r = String(a * b);
      else if (op === "/") r = fmtFloat(Number(ra) / Number(rb));
      else if (op === "//" || op === "%") {
        let q = a / b; if (a % b !== 0n && ((a < 0n) !== (b < 0n))) q -= 1n;
        r = String(op === "//" ? q : a - b * q);
      } else if (op === "**") {
        if (b < 0n && a === 0n) { out.innerHTML = `&gt;&gt;&gt; ${e(ra)} ** ${e(rb)}\n<span class="err">ZeroDivisionError — 0 cannot be raised to a negative power</span>`; return; }
        if (b < 0n) r = fmtFloat(Math.pow(Number(ra), Number(rb)));
        else if (b > 300n) { out.innerHTML = `<span class="err">That answer is too big for this demo — Python can do it, but it would fill the screen!</span>`; return; }
        else r = String(a ** b);
      }
      out.textContent = `>>> ${ra} ${op} ${rb}\n${r}`;
    };
    el.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-op]"); if (!btn) return;
      op = btn.dataset.op; el.querySelectorAll("button[data-op]").forEach(x => x.setAttribute("aria-pressed", String(x === btn))); run();
    });
    el.addEventListener("input", run);
    run();
  };

  // Filter slider on the real marks.csv attendance values
  W.filter = (el) => {
    const rows = [["Arun", "A", 92], ["Priya", "A", 88], ["Karthik", "A", 71], ["Divya", "A", 95], ["Mohammed", "A", 84], ["Keerthana", "A", 79],
      ["Ravi", "B", 68], ["Sneha", "B", 90], ["Vignesh", "B", 86], ["Fathima", "B", 93], ["Suresh", "B", 74], ["Lakshmi", "B", 81]];
    el.innerHTML = `<h5>🎚️ Attendance filter</h5>
      <div class="wdg-row"><label for="att-${rows.length}">Keep students with attendance below <b data-v>75</b>%</label>
        <input id="att-${rows.length}" type="range" min="65" max="100" value="75" data-r></div>
      <div class="out" data-code></div>
      <div class="table-scroll" style="margin:10px 0 0"><table><thead><tr><th>Name</th><th>Section</th><th>Attendance</th><th>Kept?</th></tr></thead><tbody>
        ${rows.map(([n, s, a]) => `<tr data-a="${a}"><td>${n}</td><td>${s}</td><td>${a}</td><td></td></tr>`).join("")}</tbody></table></div>`;
    const draw = () => {
      const t = +el.querySelector("[data-r]").value; el.querySelector("[data-v]").textContent = t;
      let n = 0;
      el.querySelectorAll("tbody tr").forEach(tr => { const hit = +tr.dataset.a < t; n += hit; tr.className = hit ? "hit" : "miss"; tr.lastElementChild.textContent = hit ? "✔ True" : "False"; });
      el.querySelector("[data-code]").textContent = `low = df[df["Attendance"] < ${t}]\nlen(low)  →  ${n} student${n === 1 ? "" : "s"}`;
    };
    el.querySelector("[data-r]").addEventListener("input", draw); draw();
  };

  // Chart chooser game
  W.chooser = (el) => {
    const Q = [
      ["Monthly electricity bill of your house for 12 months", "Line"],
      ["Total marks of each of the 12 students", "Bar"],
      ["Share of boys and girls in the class", "Pie"],
      ["Does more attendance mean higher marks? (12 students)", "Scatter"],
      ["How many students scored 40–50, 50–60, 60–70, 70–80, 80–90, 90–100", "Histogram"],
      ["Rainfall of 10 Tamil Nadu districts in 2025", "Bar"],
      ["Petrol price every week for one year", "Line"]
    ];
    const OPT = ["Bar", "Line", "Pie", "Scatter", "Histogram"];
    let i = 0, score = 0;
    const show = () => {
      if (i >= Q.length) { el.innerHTML = `<h5>🎮 Pick the right chart</h5><p class="scen">🏁 Done! You scored ${score} / ${Q.length}.</p><button type="button" class="btn btn-ghost" data-again>Play again</button>`; return; }
      el.innerHTML = `<h5>🎮 Pick the right chart <span class="score">— question ${i + 1} of ${Q.length} · score ${score}</span></h5>
        <p class="scen">${e(Q[i][0])}</p><div class="opts">${OPT.map(o => `<button type="button" data-o="${o}">${o}</button>`).join("")}</div><p class="hint" aria-live="polite"></p>`;
    };
    el.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-again]")) { i = 0; score = 0; show(); return; }
      const b = ev.target.closest("button[data-o]"); if (!b || b.disabled) return;
      const ans = Q[i][1], ok = b.dataset.o === ans;
      el.querySelectorAll("button[data-o]").forEach(x => { x.disabled = true; if (x.dataset.o === ans) x.classList.add("ok"); });
      if (!ok) b.classList.add("bad"); else score++;
      el.querySelector(".hint").textContent = (ok ? "✅ Correct! " : `❌ Better: ${ans}. `) + { Bar: "Bars compare separate items.", Line: "Lines show change over time.", Pie: "A pie shows parts of one whole.", Scatter: "Dots show how two numbers are linked.", Histogram: "A histogram shows how values are spread across ranges." }[ans];
      setTimeout(() => { i++; show(); }, 1600);
    });
    show();
  };
})();
