/* AI · Unit 2 — Machine Learning basics. Outputs below were produced by running the code (scikit-learn 1.9). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, tree, stats, layers } = LK;
  const DATA = "../fablab/data/";

  // 2.1 How a model learns
  LK.add("ai", 1, 0, {
    hero: { icon: "🧠", color: C.p, line: "Teach a computer by showing examples — instead of writing every rule yourself.",
      learn: ["What machine learning is", "Features & labels", "Training vs testing", "Classification vs regression", "The ML workflow"] },
    tools: ["Scikit-learn", "JupyterLab", "Google Colab"],
    explain: [
      "In normal programming <b>you</b> write the rules: <code>if marks &gt;= 35: print(\"Pass\")</code>. In <b>machine learning (ML)</b> you give the computer many <b>examples with answers</b>, and it finds the rules by itself.",
      "Think of how a child learns to recognise a mango. Nobody gives a rulebook — the child sees many mangoes and many other fruits, and slowly learns the pattern: shape, colour, smell. ML works the same way, only with numbers.",
      "Each example has <b>features</b> (the inputs we measure, like length and width) and a <b>label</b> (the answer we want, like the flower's name). The model studies the features and labels together during <b>training</b>.",
      "To know if the model really learned, we hide some examples during training and use them later for <b>testing</b> — like a surprise test with new questions. If we test on the same examples it studied, the score is falsely high.",
      "There are two big kinds of problems: <b>classification</b> predicts a <i>category</i> (spam / not spam, setosa / versicolor) and <b>regression</b> predicts a <i>number</i> (tomorrow's PM2.5, the price of a house)."
    ],
    concepts: cards([
      ["🤖", "Machine learning", "Computers learning patterns from examples instead of fixed rules.", "p", "UPI fraud alerts, YouTube suggestions"],
      ["📏", "Feature", "An input value we measure about each example.", "b", "Petal length, attendance %"],
      ["🏷️", "Label", "The correct answer for each example.", "k", "Flower name, Pass/Fail"],
      ["🧪", "Model", "The 'pattern' the computer learns — a mathematical rule.", "t", "A decision tree, a line"],
      ["🏋️", "Training", "Showing labelled examples so the model can learn.", "o", "model.fit(X_train, y_train)"],
      ["📝", "Testing", "Checking the model on examples it has never seen.", "g", "model.predict(X_test)"],
      ["🗂️", "Classification", "Predicting a category.", "y", "Is this SMS spam? Yes/No"],
      ["📈", "Regression", "Predicting a number.", "n", "Tomorrow's temperature"]
    ]),
    visuals: [
      { title: "🔄 Normal programming vs machine learning", html: vs(
        { title: "Normal programming", icon: "👩‍💻", color: C.b, points: ["You write the <b>rules</b>", "Input: data + rules", "Output: answers", "Good when rules are clear (tax, grade)"] },
        { title: "Machine learning", icon: "🤖", color: C.p, points: ["Computer finds the <b>rules</b>", "Input: data + answers (examples)", "Output: a model (rules)", "Good when rules are hard to write (faces, speech, fraud)"] }) },
      { title: "🛣️ The machine-learning workflow", html: flow([
        ["📥", "Collect data", "n"], ["🧹", "Clean & explore", "t"], ["✂️", "Split train / test", "k"],
        ["🏋️", "Train the model", "o"], ["📝", "Test & measure", "g"], ["🚀", "Use it (predict)", "p"]]) },
      { title: "🌸 Meet the Iris dataset — features and label", html: `
        <div class="table-scroll"><table class="act-table"><thead><tr><th style="background:#dbeafe">sepal length</th><th style="background:#dbeafe">sepal width</th><th style="background:#dbeafe">petal length</th><th style="background:#dbeafe">petal width</th><th style="background:#fce7f3">species (label)</th></tr></thead>
        <tbody><tr><td>5.1</td><td>3.5</td><td>1.4</td><td>0.2</td><td>setosa</td></tr><tr><td>7.0</td><td>3.2</td><td>4.7</td><td>1.4</td><td>versicolor</td></tr><tr><td>6.3</td><td>3.3</td><td>6.0</td><td>2.5</td><td>virginica</td></tr></tbody></table></div>
        <p class="small"><b style="color:#2563eb">Blue columns = features (X)</b> — what we measure in cm. <b style="color:#db2777">Pink column = label (y)</b> — the answer. 150 flowers, 50 of each species.</p>` },
      { title: "✂️ Try it: split the data", html: `<div class="wdg" data-widget="split"></div>`, caption: "Each dot is one flower. Orange dots are hidden from the model during training and used for the test." },
      { after: "example", title: "🎮 Classification or regression?", html: game("classify", { title: "Classification or regression?", options: ["Classification", "Regression"],
        items: [["Will it rain tomorrow? (Yes / No)", "Classification"], ["How many mm of rain tomorrow?", "Regression"], ["Is this SMS spam?", "Classification"],
          ["Price of a used two-wheeler", "Regression"], ["Which disease does this leaf photo show?", "Classification"], ["Tomorrow's PM2.5 in Chennai", "Regression"], ["Will this student pass?", "Classification"], ["Marks a student will score (out of 100)", "Regression"]],
        why: { Classification: "The answer is a category.", Regression: "The answer is a number on a scale." } }) }
    ],
    facts: [
      "The Iris flower dataset was published by statistician Ronald Fisher in <b>1936</b> — it is still the 'hello world' of machine learning.",
      "Indian banks and UPI apps use ML models to flag unusual payments in real time — a classification problem: <i>normal or suspicious?</i>",
      "The term 'machine learning' was popularised by Arthur Samuel in <b>1959</b>, who built a computer program that learned to play checkers."
    ],
    terms: [["Machine learning", "computers learning patterns from examples", "🤖"], ["Feature (X)", "an input value for each example", "📏"], ["Label (y)", "the correct answer for each example", "🏷️"],
      ["Dataset", "all the examples together", "🗂️"], ["Model", "the learned pattern / rule", "🧪"], ["Training set", "examples used to learn", "🏋️"], ["Test set", "hidden examples used to check", "📝"],
      ["Classification", "predicting a category", "🗂️"], ["Regression", "predicting a number", "📈"], ["fit()", "train the model on data", "🔧"], ["predict()", "ask the model for answers", "🔮"], ["random_state", "a fixed seed so results repeat", "🎲"]],
    steps: [
      { do: "Activate your environment and install scikit-learn.", cmd: "source ~/ai-env/bin/activate\npip install scikit-learn pandas", see: "Successfully installed scikit-learn-… (or Requirement already satisfied)." },
      { do: "Load the Iris dataset as a pandas table.", cmd: "from sklearn.datasets import load_iris\niris = load_iris(as_frame=True)\nX, y = iris.data, iris.target\nprint(X.shape)\nprint(X.head(3))\nprint(iris.target_names)", see: "(150, 4), the first 3 rows of measurements, and ['setosa' 'versicolor' 'virginica']." },
      { do: "Split into 80% training and 20% testing.", cmd: "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(\"Training rows:\", len(X_train))\nprint(\"Testing rows:\", len(X_test))", see: "Training rows: 120 and Testing rows: 30." },
      { do: "In a Markdown cell, write in your own words what <b>feature</b>, <b>label</b>, <b>training</b> and <b>testing</b> mean, with one example from your daily life.", see: "Four short definitions — your teacher checks these." }
    ],
    example: { title: "Load, look and split", code: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\niris = load_iris(as_frame=True)\nX, y = iris.data, iris.target\nprint(X.shape)\nprint(X.head(3))\nprint(iris.target_names)\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42)\nprint(\"Training rows:\", len(X_train))\nprint(\"Testing rows:\", len(X_test))",
      output: "(150, 4)\n   sepal length (cm)  sepal width (cm)  petal length (cm)  petal width (cm)\n0                5.1               3.5                1.4               0.2\n1                4.9               3.0                1.4               0.2\n2                4.7               3.2                1.3               0.2\n['setosa' 'versicolor' 'virginica']\nTraining rows: 120\nTesting rows: 30",
      note: "Capital <code>X</code> holds the features (a table), small <code>y</code> holds the labels (one column). This naming is a convention every ML programmer uses. <code>random_state=42</code> makes the split the same every time, so your numbers match ours." },
    mistakes: [["ModuleNotFoundError: No module named 'sklearn'", "Install it with pip install scikit-learn (the import name is sklearn, the install name is scikit-learn)."],
      ["Testing on the training data", "The score looks perfect but means nothing. Always keep X_test separate until the end."],
      ["ValueError: Found input variables with inconsistent numbers of samples", "X and y have different numbers of rows. Check you did not filter one and not the other."],
      ["Different numbers from your friend", "Use the same random_state (e.g. 42); otherwise each split is random."]],
    practice: "Split the Iris data <b>70/30</b> instead of 80/20. How many training and testing rows do you get? Then count how many flowers of each species are in your test set with <code>y_test.value_counts()</code>. <span class='muted'>Check: 105 training and 45 testing rows.</span>",
    quiz: [
      { q: "In ML, what does the computer learn from?", o: ["Examples with answers", "Rules typed by the teacher", "Only images", "The internet automatically"], a: 0, why: "ML finds patterns from labelled examples." },
      { q: "Why keep the test data separate?", o: ["To save memory", "To check the model on examples it has never seen", "Because sklearn needs it", "To make training faster"], a: 1, why: "Otherwise accuracy looks falsely high." },
      { q: "Predicting tomorrow's temperature in °C is…", o: ["Classification", "Clustering", "Regression", "Sorting"], a: 2, why: "The answer is a number." },
      { q: "In the Iris data, 'petal length' is a…", o: ["Label", "Model", "Test set", "Feature"], a: 3, why: "It is a measured input." },
      { q: "With 150 rows and test_size=0.2, how many test rows?", o: ["20", "30", "120", "15"], a: 1, why: "20% of 150 = 30." }
    ],
    links: [["scikit-learn — Getting started", "https://scikit-learn.org/stable/getting_started.html"], ["Kaggle Learn: Intro to Machine Learning (free)", "https://www.kaggle.com/learn/intro-to-machine-learning"], ["Google — Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"]]
  });

  // 2.2 Train your first classifier
  LK.add("ai", 1, 1, {
    hero: { icon: "🌳", color: C.g, line: "Build a model that names a flower from four measurements — and see exactly where it makes mistakes.",
      learn: ["Decision trees", "fit → predict → score", "Accuracy", "Confusion matrix", "k-Nearest Neighbours", "Comparing models"] },
    tools: ["Scikit-learn", "JupyterLab"],
    explain: [
      "A <b>classifier</b> is a model that puts things into groups. Our first one is a <b>decision tree</b>: it asks a series of yes/no questions about the features, like a game of 20 Questions, until it reaches an answer.",
      "The tree is not written by us. During <code>fit()</code>, scikit-learn tries many possible questions and keeps the ones that best separate the flowers. The tree below is the real one our code learned.",
      "We judge a classifier with <b>accuracy</b> = correct predictions ÷ total predictions. But accuracy alone hides <i>which</i> mistakes happen. A <b>confusion matrix</b> is a table that shows, for each true class, where the predictions went.",
      "A second, very different classifier is <b>k-Nearest Neighbours (KNN)</b>: to label a new flower, it looks at the <i>k</i> most similar flowers it has seen and takes a vote. \"Tell me who your neighbours are and I'll tell you who you are.\"",
      "Trying two or three models and comparing them on the <b>same test set</b> is normal practice — no single model is best for every problem."
    ],
    concepts: cards([
      ["🌳", "Decision tree", "A model that asks yes/no questions to reach an answer.", "g", "Is petal length ≤ 2.6 cm?"],
      ["❓", "Node", "One question inside the tree.", "b"],
      ["🍃", "Leaf", "The end of a branch — gives the final answer.", "y"],
      ["📏", "max_depth", "How many questions deep the tree may go. Small = simple.", "o", "max_depth=3"],
      ["🎯", "Accuracy", "Correct predictions ÷ all predictions.", "p", "43 / 45 = 0.956"],
      ["🧮", "Confusion matrix", "Table of true class vs predicted class.", "k"],
      ["🏘️", "KNN", "Labels a new item by a vote of its nearest neighbours.", "t", "n_neighbors=5"],
      ["⚖️", "Baseline", "A simple score to beat before trying fancy models.", "n"]
    ]),
    visuals: [
      { title: "🌳 The real tree our code learned (max_depth = 3)", html: `
        <div class="lk-dtree">
          <div class="q" style="--nc:${C.n}">Petal length ≤ 2.60 cm?</div>
          <div class="br">
            <div><span class="yes">Yes</span><div class="leaf" style="--nc:${C.k}">🌸 setosa</div></div>
            <div><span class="no">No</span><div class="q" style="--nc:${C.b}">Petal width ≤ 1.65 cm?</div>
              <div class="br">
                <div><span class="yes">Yes</span><div class="q" style="--nc:${C.t}">Petal length ≤ 5.00?</div>
                  <div class="br"><div><span class="yes">Yes</span><div class="leaf" style="--nc:${C.g}">🌼 versicolor</div></div><div><span class="no">No</span><div class="leaf" style="--nc:${C.p}">💮 virginica</div></div></div></div>
                <div><span class="no">No</span><div class="leaf" style="--nc:${C.p}">💮 virginica</div></div>
              </div></div>
          </div>
        </div>`, caption: "Read from the top. Petal size alone is enough to separate most flowers — the tree discovered this by itself." },
      { title: "🔁 Every scikit-learn model uses the same 3 steps", html: flow([["🛠️", "<code>model = DecisionTreeClassifier()</code><br>create", "n"], ["🏋️", "<code>model.fit(X_train, y_train)</code><br>learn", "o"], ["🔮", "<code>model.predict(X_test)</code><br>answer", "p"], ["🎯", "<code>accuracy_score(…)</code><br>check", "g"]]) },
      { after: "example", title: "🧮 Reading the confusion matrix", html: `
        <div class="lk-cm">
          <table><thead><tr><th></th><th>pred: setosa</th><th>pred: versicolor</th><th>pred: virginica</th></tr></thead>
          <tbody><tr><th>true: setosa</th><td class="ok">14</td><td>0</td><td>0</td></tr>
          <tr><th>true: versicolor</th><td>0</td><td class="ok">17</td><td class="bad">1</td></tr>
          <tr><th>true: virginica</th><td>0</td><td class="bad">1</td><td class="ok">12</td></tr></tbody></table>
          <ul><li><b style="color:#16a34a">Green diagonal</b> = correct (14 + 17 + 12 = 43)</li><li><b style="color:#dc2626">Red cells</b> = mistakes: one versicolor called virginica, one virginica called versicolor</li><li>Setosa is never confused — it is very different in size</li><li>Accuracy = 43 / 45 = <b>0.956</b></li></ul>
        </div>` },
      { title: "🏘️ How KNN decides (k = 5)", html: `
        <svg class="lk-knn" viewBox="0 0 320 170" role="img" aria-label="A new point with its 5 nearest neighbours: 4 green and 1 purple, so it is labelled green">
          <circle cx="160" cy="85" r="58" fill="none" stroke="#94a3b8" stroke-dasharray="5 5"/>
          ${[[120, 60], [140, 120], [190, 55], [205, 105]].map(([x, y], i) => `<circle class="dot" style="--d:${i * 0.15}s" cx="${x}" cy="${y}" r="9" fill="${C.g}"/>`).join("")}
          ${[[110, 100]].map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="9" fill="${C.p}"/>`).join("")}
          ${[[40, 40], [55, 140], [270, 30], [285, 140], [30, 95]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i % 2 ? C.p : C.g}" opacity=".35"/>`).join("")}
          <polygon points="160,73 171,92 149,92" fill="${C.o}"/><text x="160" y="160" text-anchor="middle" font-size="12" fill="#334155">New flower ▲: 4 green + 1 purple neighbours → green</text>
        </svg>` }
    ],
    facts: ["Doctors use decision-tree style checklists every day — 'Fever above 100°F? Rash present?' — because each step is easy to explain. Explainable models build trust.",
      "KNN has no real 'training' — it just remembers all the examples. That makes it slow when there are millions of examples.",
      "On the same 45 test flowers, KNN scored 0.978 and the tree 0.956 — a difference of just one flower. Always look at the confusion matrix too."],
    terms: [["Classifier", "a model that predicts a category", "🗂️"], ["Decision tree", "model made of yes/no questions", "🌳"], ["Node", "one question in the tree", "❓"], ["Leaf", "end of a branch with the answer", "🍃"],
      ["max_depth", "limit on how deep the tree grows", "📏"], ["Accuracy", "correct ÷ total", "🎯"], ["Confusion matrix", "true vs predicted table", "🧮"], ["KNN", "k-Nearest Neighbours — vote of the closest examples", "🏘️"],
      ["n_neighbors", "how many neighbours KNN asks", "🔢"], ["Prediction", "the model's answer for an input", "🔮"]],
    dataset: [["Iris (built into scikit-learn)", "150 flowers · 4 measurements · 3 species — loaded with load_iris()", null]],
    steps: [
      { do: "Split the Iris data 70/30 with <code>random_state=1</code> (this split has a few hard flowers, which makes the lesson interesting).", cmd: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\niris = load_iris(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.3, random_state=1)", see: "No output — four variables are created (105 training, 45 test rows)." },
      { do: "Train a decision tree and measure accuracy.", see: "Decision tree accuracy: 0.956 (see Worked example)." },
      { do: "Print the confusion matrix and find the two mistakes.", see: "A 3×3 table with 14, 17, 12 on the diagonal and two 1s off the diagonal." },
      { do: "Print the tree's rules in plain text.", cmd: "from sklearn.tree import export_text\nprint(export_text(tree, feature_names=list(iris.data.columns)))", see: "|--- petal length (cm) <= 2.60 … — the same tree as the diagram above." },
      { do: "Train KNN with 5 neighbours on the same split and compare.", see: "KNN accuracy: 0.978." },
      { do: "Predict the species of a new flower: 5.0, 3.4, 1.5, 0.2.", see: "Prediction: setosa." }
    ],
    example: { title: "Tree vs KNN on the same test set", code: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score, confusion_matrix\nimport pandas as pd\n\niris = load_iris(as_frame=True)\nX_train, X_test, y_train, y_test = train_test_split(\n    iris.data, iris.target, test_size=0.3, random_state=1)\n\ntree = DecisionTreeClassifier(max_depth=3, random_state=42)\ntree.fit(X_train, y_train)\npred = tree.predict(X_test)\nprint(\"Decision tree accuracy:\", round(accuracy_score(y_test, pred), 3))\nprint(confusion_matrix(y_test, pred))\n\nknn = KNeighborsClassifier(n_neighbors=5)\nknn.fit(X_train, y_train)\nprint(\"KNN accuracy:\", round(accuracy_score(y_test, knn.predict(X_test)), 3))\n\nnew = pd.DataFrame([[5.0, 3.4, 1.5, 0.2]], columns=iris.data.columns)\nprint(\"Prediction:\", iris.target_names[tree.predict(new)[0]])",
      output: "Decision tree accuracy: 0.956\n[[14  0  0]\n [ 0 17  1]\n [ 0  1 12]]\nKNN accuracy: 0.978\nPrediction: setosa",
      note: "The new flower is passed as a DataFrame with the same column names as training — this avoids a warning. <code>iris.target_names[...]</code> turns the number 0/1/2 into a name." },
    mistakes: [["UserWarning: X does not have valid feature names", "You passed a plain list to predict(). Wrap it in pd.DataFrame(..., columns=iris.data.columns)."],
      ["NotFittedError: This DecisionTreeClassifier instance is not fitted yet", "Call model.fit(X_train, y_train) before predict()."],
      ["Accuracy 1.0 every time", "Your split may be easy, or you tested on training data. Try another random_state and check X_test is separate."],
      ["Confusion matrix rows look wrong", "Rows are TRUE classes, columns are PREDICTED classes — read row by row."]],
    practice: "Train decision trees with <code>max_depth</code> = 1, 2, 3 and 5 on the same split and make a small table of accuracy for each. Which depth is enough? Then try KNN with <code>n_neighbors</code> = 1, 3, 5, 15. Write two observations. <span class='muted'>Hint: a <code>for</code> loop over a list of depths saves typing.</span>",
    quiz: [
      { q: "A decision tree makes predictions by…", o: ["Drawing a straight line", "Asking yes/no questions about features", "Voting of neighbours", "Random guessing"], a: 1, why: "Each node is a question; leaves give the answer." },
      { q: "Accuracy is…", o: ["Correct predictions ÷ total predictions", "Training time", "Number of features", "Depth of the tree"], a: 0, why: "Example: 43 / 45 = 0.956." },
      { q: "In our confusion matrix, which species was never confused?", o: ["versicolor", "virginica", "setosa", "all were confused"], a: 2, why: "Its row is 14, 0, 0." },
      { q: "KNN with n_neighbors=5 labels a new point by…", o: ["The first training row", "The average of all rows", "A random choice", "A vote of the 5 most similar examples"], a: 3, why: "Majority vote of nearest neighbours." },
      { q: "Which method trains a scikit-learn model?", o: ["predict()", "fit()", "score()", "train()"], a: 1, why: "fit(X_train, y_train) learns from data." }
    ],
    links: [["scikit-learn — Decision Trees (user guide)", "https://scikit-learn.org/stable/modules/tree.html"], ["scikit-learn — Nearest Neighbors", "https://scikit-learn.org/stable/modules/neighbors.html"], ["R2D3 — A visual intro to machine learning", "http://www.r2d3.us/visual-intro-to-machine-learning-part-1/"]]
  });

  // 2.3 Regression and overfitting
  LK.add("ai", 1, 2, {
    hero: { icon: "🌫️", color: C.o, line: "Predict air pollution (PM2.5) from other readings — and learn the most common ML trap: overfitting.",
      learn: ["Regression", "Linear regression", "Error (MAE)", "Train vs test error", "Overfitting & underfitting", "Choosing a simpler model"] },
    tools: ["Scikit-learn", "pandas + Matplotlib", "India data & language platforms"],
    explain: [
      "<b>Regression</b> predicts a number. Here we predict <b>PM2.5</b> — tiny dust particles that harm our lungs — from other readings: PM10, NO₂, CO, temperature, humidity and wind speed.",
      "<b>Linear regression</b> finds the best straight-line rule: PM2.5 ≈ a×PM10 + b×NO₂ + … + c. Each feature gets a <b>weight</b>. A positive weight pushes the prediction up; a negative one pulls it down. Our model learned that more wind means less PM2.5 — wind blows the dust away!",
      "To measure a regression model we use <b>Mean Absolute Error (MAE)</b>: the average distance between prediction and truth. MAE 3.2 means \"on average we are off by about 3.2 µg/m³\". Smaller is better.",
      "<b>Overfitting</b> happens when a model memorises the training data — even its noise — instead of learning the real pattern. It scores perfectly in training but badly on new data. It is like a student who memorised last year's answers and fails when the questions change.",
      "The opposite, <b>underfitting</b>, is a model that is too simple to learn the pattern. The goal is the 'just right' model: similar error on training and test data, and as low as possible."
    ],
    concepts: cards([
      ["📈", "Regression", "Predicting a number on a scale.", "o", "PM2.5 = 54.9"],
      ["📐", "Linear regression", "Finds the best straight-line rule using weights.", "b"],
      ["⚖️", "Weight / coefficient", "How much one feature pushes the answer up or down.", "p", "WindSpeed −2.12"],
      ["📏", "MAE", "Average size of the error (same unit as the answer).", "t", "3.21 µg/m³"],
      ["🎭", "Overfitting", "Memorising training data; fails on new data.", "r", "train 0.0, test 5.47"],
      ["😴", "Underfitting", "Too simple to learn the pattern.", "y"],
      ["🎯", "Generalisation", "Doing well on data never seen before.", "g"],
      ["🌫️", "PM2.5", "Particles smaller than 2.5 micrometres — they reach deep into lungs.", "n"]
    ]),
    visuals: [
      { title: "🎯 Underfit · Just right · Overfit", html: `
        <div class="lk-fit">
          ${[["Underfit", "Too simple — misses the pattern", "M10,70 L110,40", C.y], ["Just right", "Follows the real trend", "M10,78 C40,60 70,35 110,20", C.g], ["Overfit", "Chases every dot — noise too", "M10,80 L22,60 L30,78 L42,48 L52,64 L62,30 L74,52 L84,22 L96,40 L110,14", C.r]].map(([t, d, path, c]) => `
          <figure style="--nc:${c}"><svg viewBox="0 0 120 90" aria-hidden="true">${[[10, 80], [22, 60], [30, 78], [42, 48], [52, 64], [62, 30], [74, 52], [84, 22], [96, 40], [110, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#64748b"/>`).join("")}<path class="lp" d="${path}" fill="none" stroke="${c}" stroke-width="3"/></svg><figcaption><b>${t}</b>${d}</figcaption></figure>`).join("")}
        </div>` },
      { title: "🧪 Try it: three models, same data", html: `<div class="wdg" data-widget="overfit"></div>`, caption: "Real results from the Worked example. Watch the gap between training error and test error." },
      { after: "example", title: "⚖️ What the linear model learned", html: `
        <div class="lk-weights">${[["PM10", 0.42], ["NO2", 0.36], ["CO", 9.22], ["Temp", -0.16], ["Humidity", -0.02], ["WindSpeed", -2.12]].map(([f, w]) => `
          <div><span>${f}</span><i style="--w:${Math.min(100, Math.abs(w) * 10)}%; --nc:${w > 0 ? C.r : C.g}"></i><b>${w > 0 ? "+" : ""}${w.toFixed(2)}</b></div>`).join("")}</div>
        <p class="small">Red = pushes PM2.5 <b>up</b>, green = pulls it <b>down</b>. CO has a big weight because its values are small (around 1), so each unit matters more. Compare weights carefully when features use different units.</p>` }
    ],
    facts: ["India's <b>National Air Quality Index</b> uses PM2.5, PM10, NO₂, SO₂, CO, O₃, NH₃ and lead, and reports the result in six colour bands from 'Good' to 'Severe'.",
      "Air-quality data from monitoring stations across India is published by the Central Pollution Control Board (CPCB) and on data.gov.in — perfect for regression projects.",
      "A model with training error 0.0 is not a genius — it is usually a memoriser. Our deep tree had train MAE 0.0 but the worst test MAE (5.47)."],
    terms: [["Regression", "predicting a number", "📈"], ["Linear regression", "best straight-line rule", "📐"], ["Coefficient", "weight of a feature", "⚖️"], ["Intercept", "the starting value when all features are 0", "📍"],
      ["MAE", "mean absolute error — average mistake size", "📏"], ["R² score", "how much of the variation is explained (1.0 = perfect)", "📊"], ["Overfitting", "memorising, fails on new data", "🎭"],
      ["Underfitting", "too simple to learn", "😴"], ["Generalisation", "working well on unseen data", "🎯"], ["Noise", "random variation that is not a real pattern", "〰️"]],
    dataset: [["air_quality_sample.csv", "240 days · PM10, NO2, CO, Temp, Humidity, WindSpeed, PM2.5 — sample data generated for practice (not real station readings)", DATA + "air_quality_sample.csv"]],
    steps: [
      { do: "Download <b>air_quality_sample.csv</b> and load it.", cmd: "import pandas as pd\ndf = pd.read_csv(\"air_quality_sample.csv\")\nprint(df.shape)\ndf.head()", see: "(240, 8) and the first five days of readings." },
      { do: "Choose features X and the target y, then split 75/25.", cmd: "X = df[[\"PM10\", \"NO2\", \"CO\", \"Temp\", \"Humidity\", \"WindSpeed\"]]\ny = df[\"PM2.5\"]", see: "No output yet." },
      { do: "Train <b>LinearRegression</b> and compare train vs test MAE.", see: "Linear - train MAE: 3.18  test MAE: 3.21 — very close: good generalisation." },
      { do: "Train a <b>DecisionTreeRegressor</b> with no depth limit.", see: "Deep tree - train MAE: 0.0  test MAE: 5.47 — classic overfitting." },
      { do: "Limit the tree with <code>max_depth=3</code>.", see: "Small tree - train MAE: 3.73  test MAE: 4.47 — gap is smaller." },
      { do: "Print the linear model's weights and predict one new day: PM10 90, NO2 35, CO 1.1, Temp 29, Humidity 65, Wind 2.5.", see: "Predicted PM2.5: 54.9" }
    ],
    example: { title: "Linear vs deep tree vs small tree", code: "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.tree import DecisionTreeRegressor\nfrom sklearn.metrics import mean_absolute_error\n\ndf = pd.read_csv(\"air_quality_sample.csv\")\nX = df[[\"PM10\", \"NO2\", \"CO\", \"Temp\", \"Humidity\", \"WindSpeed\"]]\ny = df[\"PM2.5\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\ndef report(name, model):\n    model.fit(X_train, y_train)\n    tr = mean_absolute_error(y_train, model.predict(X_train))\n    te = mean_absolute_error(y_test, model.predict(X_test))\n    print(f\"{name:10s} train MAE: {tr:.2f}   test MAE: {te:.2f}\")\n    return model\n\nlin = report(\"Linear\", LinearRegression())\nreport(\"Deep tree\", DecisionTreeRegressor(random_state=42))\nreport(\"Small tree\", DecisionTreeRegressor(max_depth=3, random_state=42))\n\nfor col, w in zip(X.columns, lin.coef_):\n    print(f\"{col:10s} {w:+.2f}\")\nrow = pd.DataFrame([[90, 35, 1.1, 29, 65, 2.5]], columns=X.columns)\nprint(\"Predicted PM2.5:\", round(lin.predict(row)[0], 1))",
      output: "Linear     train MAE: 3.18   test MAE: 3.21\nDeep tree  train MAE: 0.00   test MAE: 5.47\nSmall tree train MAE: 3.73   test MAE: 4.47\nPM10       +0.42\nNO2        +0.36\nCO         +9.22\nTemp       -0.16\nHumidity   -0.02\nWindSpeed  -2.12\nPredicted PM2.5: 54.9",
      note: "The small helper function <code>report()</code> trains and prints in one line — writing functions keeps experiments tidy. Notice: the model with the <b>lowest training error</b> has the <b>highest test error</b>." },
    mistakes: [["ValueError: could not convert string to float: '2025-01-01'", "You included the Date column in X. Select only number columns."],
      ["KeyError: 'PM2.5'", "Check the exact column name with df.columns — spelling and capitals must match."],
      ["Test error much higher than training error", "That is overfitting. Use a simpler model (max_depth), more data, or fewer features."],
      ["Comparing weights directly when units differ", "Weights depend on units. Scale features (StandardScaler) before comparing importance."]],
    practice: "Train <code>DecisionTreeRegressor</code> with <code>max_depth</code> = 1, 2, 3, 4, 6, 8 and None. Make a table of train and test MAE and draw a line chart with two lines (train, test) against depth. Where does the test error start rising? That point is where overfitting begins. <span class='muted'>Bonus: download a real CPCB station CSV from data.gov.in and repeat.</span>",
    quiz: [
      { q: "MAE of 3.2 means…", o: ["The model is 3.2% accurate", "Predictions are off by about 3.2 units on average", "There are 3.2 errors", "Training took 3.2 seconds"], a: 1, why: "MAE is the average absolute error, in the target's unit." },
      { q: "Train MAE 0.0, test MAE 5.47 — what is this?", o: ["Underfitting", "Perfect model", "Data leakage", "Overfitting"], a: 3, why: "Memorised training data, fails on new data." },
      { q: "Our model gave WindSpeed a weight of −2.12. This means…", o: ["More wind → lower PM2.5", "More wind → higher PM2.5", "Wind has no effect", "Wind is the label"], a: 0, why: "A negative weight pulls the prediction down." },
      { q: "Which change usually reduces overfitting in a decision tree?", o: ["Removing the test set", "Increasing depth", "Limiting max_depth", "Adding random noise to labels"], a: 2, why: "A shallower tree cannot memorise every detail." },
      { q: "Predicting PM2.5 (a number) is…", o: ["Classification", "Regression", "Clustering", "Labelling"], a: 1, why: "The answer is a number." }
    ],
    links: [["scikit-learn — Linear models", "https://scikit-learn.org/stable/modules/linear_model.html"], ["Google ML Crash Course — Overfitting", "https://developers.google.com/machine-learning/crash-course/overfitting"], ["data.gov.in — air quality datasets", "https://data.gov.in"]]
  });

  // ── Widgets for this unit ──
  const W = window.FL_WIDGETS;
  W.split = (el) => {
    el.innerHTML = `<h5>✂️ train_test_split on 150 flowers</h5>
      <div class="wdg-row"><label>test_size = <b data-v>0.20</b></label><input type="range" min="10" max="50" step="5" value="20" data-r aria-label="Test size percent"></div>
      <div class="lk-dots" aria-hidden="true">${Array.from({ length: 150 }, (_, i) => `<i style="--c:${[C.k, C.g, C.p][Math.floor(i / 50)]}"></i>`).join("")}</div>
      <div class="out" data-o></div>`;
    const dots = [...el.querySelectorAll(".lk-dots i")];
    // fixed pseudo-random order so the test dots are spread across species
    const order = dots.map((_, i) => i).sort((a, b) => ((a * 37) % 150) - ((b * 37) % 150));
    const draw = () => {
      const p = +el.querySelector("[data-r]").value / 100, nTest = Math.ceil(150 * p);
      el.querySelector("[data-v]").textContent = p.toFixed(2);
      dots.forEach(d => d.classList.remove("test")); order.slice(0, nTest).forEach(i => dots[i].classList.add("test"));
      el.querySelector("[data-o]").textContent = `train_test_split(X, y, test_size=${p.toFixed(2)})\nTraining rows: ${150 - nTest}\nTesting rows:  ${nTest}`;
    };
    el.querySelector("[data-r]").addEventListener("input", draw); draw();
  };
  W.overfit = (el) => {
    const M = [["Linear", 3.18, 3.21, "Train and test errors are close — it generalises well. ✅"], ["Deep tree (no limit)", 0.0, 5.47, "Perfect on training, worst on test — it memorised the noise. 🎭 Overfitting!"], ["Small tree (depth 3)", 3.73, 4.47, "Limiting depth narrows the gap. Better than the deep tree on new data."]];
    el.innerHTML = `<h5>🧪 Training error vs test error (MAE, lower is better)</h5>
      <div class="ops" role="group" aria-label="Model">${M.map((m, i) => `<button type="button" data-m="${i}" aria-pressed="${i === 1}">${m[0]}</button>`).join("")}</div>
      <div class="lk-bars"><div><span>Training</span><i data-t></i><b data-tv></b></div><div><span>Test</span><i data-s></i><b data-sv></b></div></div>
      <p class="hint" data-h></p>`;
    const draw = (i) => {
      const m = M[i];
      el.querySelector("[data-t]").style.width = `${m[1] / 6 * 100}%`; el.querySelector("[data-tv]").textContent = m[1].toFixed(2);
      el.querySelector("[data-s]").style.width = `${m[2] / 6 * 100}%`; el.querySelector("[data-sv]").textContent = m[2].toFixed(2);
      el.querySelector("[data-h]").textContent = m[3];
      el.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.m === i)));
    };
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (b) draw(+b.dataset.m); });
    draw(1);
  };
})();
