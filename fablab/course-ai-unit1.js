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
})();
