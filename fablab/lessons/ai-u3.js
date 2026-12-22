/* AI · Unit 3 — Deep Learning. 3.1 and 3.2 outputs were produced by running the code (NumPy, Keras 3 / TensorFlow CPU). */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, timeline } = LK;
  const D3 = [[0, 0, 7, 15, 13, 1, 0, 0], [0, 8, 13, 6, 15, 4, 0, 0], [0, 2, 1, 13, 13, 0, 0, 0], [0, 0, 2, 15, 11, 1, 0, 0], [0, 0, 0, 1, 12, 12, 1, 0], [0, 0, 0, 0, 1, 10, 8, 0], [0, 0, 8, 4, 5, 14, 9, 0], [0, 0, 7, 13, 13, 9, 0, 0]];
  const pix = (m) => `<div class="lk-pix">${m.flat().map(v => `<i class="${v >= 6 ? "dk" : ""}" style="--v:${v / 16}"><span>${v}</span></i>`).join("")}</div>`;

  // 3.1 Neural networks in simple words
  LK.add("ai", 2, 0, {
    hero: { icon: "🕸️", color: C.p, line: "Meet the artificial neuron — the tiny building block behind face unlock, Google Translate and ChatGPT.",
      learn: ["Neuron = weighted sum + activation", "Weights & bias", "Layers: input, hidden, output", "How learning reduces error", "Why 'deep' learning"] },
    tools: ["TensorFlow / Keras", "Google Colab"],
    explain: [
      "Your brain has about 86 billion <b>neurons</b>. Each one receives signals, and if the total signal is strong enough, it 'fires'. An <b>artificial neuron</b> copies this idea with simple maths.",
      "An artificial neuron takes some <b>inputs</b> (numbers), multiplies each by a <b>weight</b> (how important it is), adds them up, adds a <b>bias</b>, and passes the total through an <b>activation function</b> that squashes it into a useful range — for example 0 to 1 for a probability.",
      "Example: will a student pass? Inputs: attendance 0.9, assignments 0.8, phone hours 0.3. The neuron gives attendance weight +2, assignments +3, phone hours −4. The weighted sum decides the answer — try it in the widget below.",
      "A <b>neural network</b> connects many neurons in <b>layers</b>: an input layer receives the data, one or more <b>hidden layers</b> find patterns, and an output layer gives the answer. 'Deep' learning simply means many hidden layers.",
      "Nobody types the weights by hand. During <b>training</b> the network makes a guess, measures how wrong it was (the <b>loss</b>), and nudges every weight a little in the direction that reduces the error. Repeat this thousands of times — that is learning."
    ],
    concepts: cards([
      ["⚪", "Neuron", "Takes inputs, multiplies by weights, adds them, applies an activation.", "p"],
      ["⚖️", "Weight", "How important an input is. Learned during training.", "b", "+3 for assignments"],
      ["➕", "Bias", "An extra number that shifts the result up or down.", "t", "b = −2"],
      ["📉", "Activation", "A function that shapes the output.", "o", "sigmoid → 0 to 1, ReLU → 0 or more"],
      ["🧱", "Layer", "A group of neurons working side by side.", "g"],
      ["🕳️", "Hidden layer", "Layers between input and output that find patterns.", "k"],
      ["❌", "Loss", "A number that says how wrong the guess was.", "r"],
      ["🔁", "Training", "Guess → measure error → adjust weights → repeat.", "n"]
    ]),
    visuals: [
      { title: "⚪ Inside one artificial neuron", html: `
        <svg class="lk-neuron" viewBox="0 0 520 200" role="img" aria-label="Three inputs with weights flow into a sum, then a sigmoid activation, giving an output">
          ${[["Attendance 0.9", 40, "×2"], ["Assignments 0.8", 100, "×3"], ["Phone hrs 0.3", 160, "×−4"]].map(([t, y, w], i) => `
            <rect x="6" y="${y - 16}" width="128" height="32" rx="8" fill="#ede9fe" stroke="${C.p}" stroke-width="2"/><text x="70" y="${y + 5}" text-anchor="middle" font-size="12.5">${t}</text>
            <path class="ln" d="M134 ${y} L262 100" style="stroke:${i === 2 ? C.r : C.g}"/><text x="${190}" y="${y + (100 - y) / 2 - 6}" font-size="13" font-weight="700" fill="${i === 2 ? C.r : C.g}">${w}</text>`).join("")}
          <circle cx="290" cy="100" r="30" fill="${C.b}"/><text x="290" y="96" text-anchor="middle" fill="#fff" font-size="20" font-weight="700">Σ</text><text x="290" y="116" text-anchor="middle" fill="#fff" font-size="10">+ bias −2</text>
          <path class="ln" d="M320 100 H356"/>
          <rect x="358" y="78" width="76" height="44" rx="10" fill="#ffedd5" stroke="${C.o}" stroke-width="2"/><text x="396" y="98" text-anchor="middle" font-size="12" font-weight="700">sigmoid</text><text x="396" y="113" text-anchor="middle" font-size="10">squash 0–1</text>
          <path class="ln" d="M434 100 H468"/>
          <circle cx="490" cy="100" r="24" fill="${C.g}"/><text x="490" y="105" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">0.73</text>
          <text x="290" y="160" text-anchor="middle" font-size="12" fill="#475569">z = 0.9×2 + 0.8×3 + 0.3×(−4) − 2 = 1.0</text>
        </svg>` },
      { title: "🎛️ Try it: be the neuron", html: `<div class="wdg" data-widget="neuron"></div>`, caption: "Move the inputs and weights. Green = likely to pass, red = likely to fail." },
      { title: "🧱 A small neural network", html: `
        <svg class="lk-net" viewBox="0 0 440 220" role="img" aria-label="Network with 3 input neurons, 4 hidden neurons and 2 output neurons, all connected">
          ${(() => { const L = [[3, 60], [4, 220], [2, 380]]; const pos = L.map(([n, x]) => Array.from({ length: n }, (_, i) => [x, 110 + (i - (n - 1) / 2) * 46]));
            let s = ""; for (let l = 0; l < 2; l++) pos[l].forEach(a => pos[l + 1].forEach(bb => { s += `<line class="ln" x1="${a[0]}" y1="${a[1]}" x2="${bb[0]}" y2="${bb[1]}" stroke-width="1.5"/>`; }));
            const cols = [C.p, C.b, C.g]; pos.forEach((col, l) => col.forEach(([x, y], i) => { s += `<circle class="dot" style="--d:${(l * 4 + i) * 0.07}s" cx="${x}" cy="${y}" r="15" fill="${cols[l]}"/>`; }));
            return s; })()}
          <text x="60" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="${C.p}">Input layer</text>
          <text x="220" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="${C.b}">Hidden layer</text>
          <text x="380" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="${C.g}">Output layer</text>
        </svg>`, caption: "Every line is one weight. Even this small network has 3×4 + 4×2 = 20 weights (plus biases) to learn." },
      { title: "🔁 How a network learns", html: cycle([["🔮", "<b>Guess</b><br>forward pass", "b"], ["❌", "<b>Measure error</b><br>loss", "r"], ["🧭", "<b>Find direction</b><br>backpropagation", "p"], ["🔧", "<b>Adjust weights</b><br>a little", "g"]], "Training loop — repeated thousands of times") },
      { title: "📜 A short history of deep learning", html: timeline([["1958", "Frank Rosenblatt builds the <b>Perceptron</b>, one of the first learning machines.", "n"], ["1986", "<b>Backpropagation</b> popularised — networks with hidden layers can be trained.", "p"], ["2012", "A deep network (AlexNet) wins the ImageNet image contest by a huge margin — the deep learning boom starts.", "b"], ["2017", "The <b>Transformer</b> design is published — the base of today's chatbots.", "o"], ["2022", "ChatGPT brings large language models to everyone.", "g"]]) }
    ],
    facts: ["Face unlock on your phone, Google Lens and voice typing in Tamil all use deep neural networks running directly on the phone.",
      "The 2024 Nobel Prize in Physics went to John Hopfield and Geoffrey Hinton for foundational work on artificial neural networks.",
      "Large language models have billions of weights. Our tiny digit model in Lesson 3.2 has just 4,810 — and still reads digits with about 96% accuracy."],
    terms: [["Neuron", "unit: weighted sum + activation", "⚪"], ["Weight", "importance of an input", "⚖️"], ["Bias", "shift added to the sum", "➕"], ["Activation", "function shaping the output", "📉"],
      ["Sigmoid", "squashes any number into 0–1", "〰️"], ["ReLU", "keeps positives, turns negatives to 0", "📐"], ["Layer", "a group of neurons", "🧱"], ["Hidden layer", "layer between input and output", "🕳️"],
      ["Loss", "how wrong the prediction is", "❌"], ["Backpropagation", "method to find how each weight should change", "🧭"], ["Deep learning", "neural networks with many layers", "🕸️"]],
    steps: [
      { do: "On paper, draw a network with 3 input, 4 hidden and 2 output neurons. Count the connections (weights).", see: "20 lines — 12 between input and hidden, 8 between hidden and output." },
      { do: "Run the single-neuron example (Worked example) in Jupyter or Colab.", see: "Weighted sum z = 1.0 and Output (chance of pass) = 0.73." },
      { do: "Open <b>playground.tensorflow.org</b> in your browser. Choose the <b>spiral</b> dataset (bottom-right of the data options).", see: "Orange and blue dots in a spiral." },
      { do: "Press ▶ Play with 1 hidden layer of 2 neurons. Watch the 'Test loss' for 200 epochs.", see: "The network cannot separate the spiral — test loss stays high." },
      { do: "Add hidden layers (+) and neurons until it works. Try ReLU vs Tanh activation.", see: "With more layers and neurons the coloured background follows the spiral and test loss drops." },
      { do: "Write two observations: what changed when you added layers, and what happened with too few neurons.", see: "Your teacher checks the notes." }
    ],
    example: { title: "One neuron in NumPy", code: "import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\n# Will a student pass? inputs are scaled 0..1\nx = np.array([0.90, 0.80, 0.30])     # attendance, assignments, phone hours per day (scaled)\nw = np.array([2.0, 3.0, -4.0])       # weights: what the neuron thinks is important\nb = -2.0                              # bias\n\nz = np.dot(x, w) + b                  # weighted sum\nprint(\"Weighted sum z =\", round(z, 2))\nprint(\"Output (chance of pass) =\", round(sigmoid(z), 2))\n\nx2 = np.array([0.50, 0.40, 0.90])     # low attendance, many phone hours\nprint(\"Second student =\", round(sigmoid(np.dot(x2, w) + b), 2))",
      output: "Weighted sum z = 1.0\nOutput (chance of pass) = 0.73\nSecond student = 0.03",
      note: "<code>np.dot(x, w)</code> multiplies matching items and adds them: 0.9×2 + 0.8×3 + 0.3×(−4) = 3.0. A real network does exactly this, millions of times, with weights it learned itself." },
    mistakes: [["Thinking AI neurons work exactly like brain cells", "They are inspired by the brain but are just simple maths. Real neurons are far more complex."],
      ["More layers is always better", "Too many layers can overfit or train slowly. Start small and grow only if needed."],
      ["Forgetting to scale inputs", "Inputs like 0–100 and 0–1 mixed together confuse training. Scale them to similar ranges (e.g. 0–1)."],
      ["Playground: loss goes up and down wildly", "The learning rate is too high. Lower it (e.g. 0.03 → 0.01)."]],
    practice: "Change the weights in the NumPy example so the <b>second student</b> gets a pass chance above 0.5. Which weight did you change and why? Then describe in 3–4 lines what each part of the network does, using an Indian everyday example (e.g. a cricket selector deciding on a player).",
    quiz: [
      { q: "What does training change inside a network?", o: ["The number of inputs", "The weights and biases", "The dataset", "The activation name"], a: 1, why: "Learning = adjusting weights and biases to reduce loss." },
      { q: "A sigmoid activation outputs values between…", o: ["−1 and 1", "0 and 100", "0 and 1", "any number"], a: 2, why: "Sigmoid squashes everything into 0–1." },
      { q: "'Deep' in deep learning means…", o: ["Many hidden layers", "Very large datasets only", "Underwater computing", "Very accurate"], a: 0, why: "Depth = number of layers." },
      { q: "A weight of −4 on 'phone hours' means…", o: ["Phone hours are ignored", "More phone hours increase the output", "It is the bias", "More phone hours decrease the output"], a: 3, why: "Negative weights pull the sum down." },
      { q: "The number that tells how wrong a prediction is, is called…", o: ["Loss", "Bias", "Epoch", "Layer"], a: 0, why: "Training tries to reduce the loss." }
    ],
    links: [["TensorFlow Playground (in your browser)", "https://playground.tensorflow.org"], ["3Blue1Brown — But what is a neural network? (video)", "https://www.3blue1brown.com/lessons/neural-networks"], ["Google ML Crash Course — Neural networks", "https://developers.google.com/machine-learning/crash-course/neural-networks"]]
  });

  // 3.2 Recognise handwritten digits
  LK.add("ai", 2, 1, {
    hero: { icon: "✍️", color: C.b, line: "Train a neural network that reads handwritten digits — the same idea Indian Post and banks use to read PIN codes and cheques.",
      learn: ["Images are numbers", "Flatten & Dense layers", "Softmax for 10 classes", "Epochs & batches", "Train / evaluate / predict", "MNIST in Colab"] },
    tools: ["TensorFlow / Keras", "Google Colab", "Scikit-learn"],
    explain: [
      "To a computer, a picture is a grid of numbers. In our small digit images, each image is <b>8 × 8 = 64 pixels</b> and each pixel is a number from 0 (white) to 16 (black). Look at the real '3' below.",
      "We build a network in <b>Keras</b> with three layers: <code>Flatten</code> turns the 8×8 grid into one row of 64 numbers; a <code>Dense</code> hidden layer of 64 neurons finds strokes and curves; a final <code>Dense</code> layer of <b>10 neurons</b> — one for each digit 0–9 — uses <b>softmax</b> to give a probability for each digit.",
      "Training happens in <b>epochs</b>. One epoch = the model sees every training image once. Images are fed in small <b>batches</b> (32 at a time), and weights are updated after each batch.",
      "After training we <b>evaluate</b> on test images the model never saw. Our small model reaches about <b>96%</b> test accuracy in a few seconds on a normal CPU.",
      "The famous <b>MNIST</b> dataset has 70,000 larger digits (28 × 28 pixels). The same code — with the input shape changed to (28, 28) — reaches around 97–98% in Google Colab. That is your main task."
    ],
    concepts: cards([
      ["🔢", "Pixel", "One small dot of an image — stored as a number.", "b", "0 = white, 16 = black"],
      ["🖼️", "Image as array", "A grid of pixel numbers.", "p", "8 × 8 = 64 numbers"],
      ["📄", "Flatten", "Turns a grid into one long row.", "t"],
      ["🔗", "Dense layer", "Every neuron is connected to every input.", "o"],
      ["🎲", "Softmax", "Turns 10 scores into 10 probabilities that add up to 1.", "k"],
      ["🔁", "Epoch", "One full pass over all training images.", "g"],
      ["📦", "Batch", "A small group of images processed together.", "y", "batch_size=32"],
      ["🧮", "Parameters", "All the weights and biases the model learns.", "n", "4,810 in our model"]
    ]),
    visuals: [
      { title: "🔢 A real '3' from the dataset — as the computer sees it", html: `<div class="lk-pixwrap">${pix(D3)}<p class="small">Each square is one pixel; the number is its darkness (0–16). The network never sees a '3' — it only sees these 64 numbers.</p></div>` },
      { title: "🧱 Our model, layer by layer", html: layers([["Input 8 × 8", "64 pixel values (scaled to 0–1)", "n"], ["Flatten", "8 × 8 grid → 64 numbers in a row · 0 weights", "t"], ["Dense 64, ReLU", "64 hidden neurons find strokes and curves · 4,160 weights", "b"], ["Dense 10, softmax", "one neuron per digit 0–9 → probabilities · 650 weights", "g"], ["Answer", "the digit with the highest probability", "o"]]) },
      { title: "🛣️ The Keras recipe", html: flow([["📥", "Load & scale<br>images ÷ 16", "n"], ["🧱", "<code>Sequential([…])</code><br>build", "b"], ["⚙️", "<code>compile()</code><br>optimizer, loss", "p"], ["🏋️", "<code>fit()</code><br>epochs", "o"], ["📝", "<code>evaluate()</code><br>test accuracy", "g"], ["🔮", "<code>predict()</code><br>new digits", "k"]]) },
      { after: "example", title: "📈 Accuracy grows epoch by epoch", html: stats([["0.34", "after epoch 1", "r"], ["0.97", "after epoch 15 (training)", "b"], ["0.96", "on 360 unseen test digits", "g"], ["4,810", "weights learned", "p"]]) }
    ],
    facts: ["India Post's PIN code (Postal Index Number) system started on 15 August 1972. Today, sorting machines and OCR read addresses automatically using ideas like this lesson.",
      "MNIST was created from handwriting of US Census staff and high-school students. It has 60,000 training and 10,000 test images.",
      "Cheque clearing in India (CTS) works from images of cheques — computers read the amount and account details from the scanned image."],
    terms: [["Pixel", "one dot of an image", "🔢"], ["Grayscale", "an image with only shades of grey", "⬛"], ["Normalise", "scale values to 0–1", "📏"], ["Flatten", "grid → single row", "📄"],
      ["Dense", "fully connected layer", "🔗"], ["ReLU", "activation: negative → 0", "📐"], ["Softmax", "scores → probabilities", "🎲"], ["Epoch", "one pass over the training data", "🔁"],
      ["Batch size", "images per weight update", "📦"], ["Optimizer (Adam)", "rule for updating weights", "🧭"], ["Parameters", "weights + biases", "🧮"], ["MNIST", "70,000 handwritten digits dataset", "✍️"]],
    steps: [
      { do: "Install TensorFlow in your environment (or use Google Colab, where it is already installed).", cmd: "pip install tensorflow scikit-learn", see: "Successfully installed tensorflow-… (takes a few minutes; 500+ MB)." },
      { do: "Run the Worked example on the small 8×8 digits.", see: "Train images: (1437, 8, 8), a model summary with 4,810 params, and Test accuracy: 0.96." },
      { do: "Read the model summary table. Check the Param # column adds up to the total.", see: "0 + 4,160 + 650 = 4,810." },
      { do: "Now MNIST in Colab: open <b>colab.research.google.com</b> → New notebook. Load MNIST with Keras.", cmd: "import keras\n(x_train, y_train), (x_test, y_test) = keras.datasets.mnist.load_data()\nx_train, x_test = x_train / 255.0, x_test / 255.0\nprint(x_train.shape, x_test.shape)", see: "(60000, 28, 28) (10000, 28, 28)" },
      { do: "Reuse the model from the Worked example with <code>keras.Input(shape=(28, 28))</code> and <code>Dense(128)</code>. Train for 5 epochs.", see: "Five lines of progress; test accuracy usually around 0.97–0.98 (your exact number may differ slightly)." },
      { do: "Write a digit on white paper with a thick black pen, photograph it, crop to a square, and test it (teacher will share a helper cell to resize to 28×28 and invert colours).", see: "The predicted digit. If wrong, note why (thin lines, off-centre, background shadow)." }
    ],
    example: { title: "A digit reader with Keras (8×8 digits, runs on any laptop)", code: "import keras\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\n\nkeras.utils.set_random_seed(42)\ndigits = load_digits()\nX = digits.images / 16.0          # 1797 images, 8x8 pixels, scaled to 0..1\ny = digits.target\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(\"Train images:\", X_train.shape, \" Test images:\", X_test.shape)\n\nmodel = keras.Sequential([\n    keras.Input(shape=(8, 8)),\n    keras.layers.Flatten(),\n    keras.layers.Dense(64, activation=\"relu\"),\n    keras.layers.Dense(10, activation=\"softmax\"),\n])\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.summary()\nhistory = model.fit(X_train, y_train, epochs=15, batch_size=32, verbose=0)\nprint(\"Accuracy after epoch 1 :\", round(history.history[\"accuracy\"][0], 2))\nprint(\"Accuracy after epoch 15:\", round(history.history[\"accuracy\"][-1], 2))\nloss, acc = model.evaluate(X_test, y_test, verbose=0)\nprint(\"Test accuracy:\", round(acc, 2))\npred = model.predict(X_test[:5], verbose=0).argmax(axis=1)\nprint(\"Predicted:\", pred)\nprint(\"Actual:   \", y_test[:5])",
      output: "Train images: (1437, 8, 8)  Test images: (360, 8, 8)\nModel: \"sequential\"\n┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━┓\n┃ Layer (type)                    ┃ Output Shape           ┃       Param # ┃\n┡━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━┩\n│ flatten (Flatten)               │ (None, 64)             │             0 │\n├─────────────────────────────────┼────────────────────────┼───────────────┤\n│ dense (Dense)                   │ (None, 64)             │         4,160 │\n├─────────────────────────────────┼────────────────────────┼───────────────┤\n│ dense_1 (Dense)                 │ (None, 10)             │           650 │\n└─────────────────────────────────┴────────────────────────┴───────────────┘\n Total params: 4,810 (18.79 KB)\n Trainable params: 4,810 (18.79 KB)\n Non-trainable params: 0 (0.00 B)\nAccuracy after epoch 1 : 0.34\nAccuracy after epoch 15: 0.97\nTest accuracy: 0.96\nPredicted: [6 9 3 7 2]\nActual:    [6 9 3 7 2]",
      note: "<code>keras.utils.set_random_seed(42)</code> makes our numbers repeatable; on a different computer or TensorFlow version your accuracy may differ by 1–2%. Why 4,160? 64 inputs × 64 neurons + 64 biases. Why 650? 64 × 10 + 10." },
    mistakes: [["ValueError: Input 0 of layer … is incompatible", "The input shape does not match the images. Use keras.Input(shape=(8, 8)) for 8×8 digits and (28, 28) for MNIST."],
      ["Accuracy stuck around 0.10", "You forgot to scale the pixels (÷16 or ÷255), or the labels do not match the images."],
      ["Training is very slow on the lab PC", "Use Google Colab (Runtime → Change runtime type → GPU) or reduce epochs."],
      ["My photo digit is always wrong", "MNIST digits are white-on-black, centred, thick strokes. Invert colours, centre and crop your photo."],
      ["sparse_categorical_crossentropy vs categorical_crossentropy", "Use 'sparse' when labels are plain numbers (0–9), as here."]],
    practice: "Change the hidden layer to <b>16</b>, <b>32</b> and <b>128</b> neurons and train each for 15 epochs. Make a table: neurons, total parameters, test accuracy. Then add a <b>second</b> hidden layer and report whether it helps. <span class='muted'>Hint: parameters for Dense(n) after 64 inputs = 64×n + n.</span>",
    quiz: [
      { q: "What is an epoch?", o: ["One image", "One full pass over the training data", "One layer", "One prediction"], a: 1, why: "Every training image is seen once per epoch." },
      { q: "Why does the last layer have 10 neurons?", o: ["Because there are 10 digits (0–9)", "Because of 10 epochs", "To make it faster", "Keras requires 10"], a: 0, why: "One output per class." },
      { q: "What does softmax produce?", o: ["The image", "A single 0 or 1", "Probabilities that add up to 1", "The loss"], a: 2, why: "Softmax turns scores into probabilities." },
      { q: "Each 8×8 image becomes how many numbers after Flatten?", o: ["8", "16", "128", "64"], a: 3, why: "8 × 8 = 64." },
      { q: "Pixel values 0–16 are divided by 16 to…", o: ["Scale them to 0–1 so training is stable", "Make the image smaller", "Remove noise", "Change the label"], a: 0, why: "Normalised inputs train faster and better." }
    ],
    links: [["TensorFlow — Beginner quickstart (MNIST)", "https://www.tensorflow.org/tutorials/quickstart/beginner"], ["Keras — Getting started", "https://keras.io/getting_started/"], ["Google Colab", "https://colab.research.google.com"]]
  });

  // 3.3 Transfer learning
  LK.add("ai", 2, 2, {
    hero: { icon: "🎁", color: C.g, line: "Borrow the knowledge of a model trained on 1 million photos and teach it your own task with just a few hundred pictures.",
      learn: ["Why training from zero is hard", "Pretrained models", "Freeze & add a new head", "Small datasets", "Testing on your own photos"] },
    tools: ["TensorFlow / Keras", "Hugging Face (transformers + hub)", "Google Colab"],
    explain: [
      "Training a big image model from zero needs <b>millions</b> of labelled photos, powerful GPUs and days of time. Most colleges and startups cannot do that.",
      "<b>Transfer learning</b> is the shortcut: take a model already trained on a huge dataset like <b>ImageNet</b> (about 1.2 million photos, 1,000 classes). Its early layers have already learned general things — edges, colours, textures, shapes.",
      "We <b>freeze</b> those learned layers (do not change them) and replace only the last layer — the <b>head</b> — with a new one for our task, for example 5 classes of Indian fruits. Then we train just the new head on our small dataset.",
      "It is like a cricketer learning kabaddi: fitness, balance and teamwork transfer — only the game-specific skills must be learned. That is why transfer learning works with only a few hundred images and finishes in minutes on Colab.",
      "Hugging Face hosts thousands of pretrained models that anyone can download and reuse — for images, speech and text."
    ],
    concepts: cards([
      ["🎁", "Transfer learning", "Reusing a model trained on one task for a new task.", "g"],
      ["🏛️", "Pretrained model", "A model already trained on a big dataset.", "b", "MobileNetV2 on ImageNet"],
      ["🖼️", "ImageNet", "About 1.2 million photos in 1,000 categories.", "p"],
      ["🧊", "Freeze", "Keep learned layers unchanged during training.", "t", "base.trainable = False"],
      ["🧢", "Head", "The new final layer(s) for your own classes.", "o"],
      ["🔧", "Fine-tuning", "Later, unfreezing a few top layers and training gently.", "k"],
      ["📸", "Data augmentation", "Making extra training images by flipping, rotating, zooming.", "y"],
      ["🤗", "Model hub", "Online library of shared models.", "n", "huggingface.co/models"]
    ]),
    visuals: [
      { title: "🧠 What the layers of an image model learn", html: layers([["Early layers", "edges and lines ━ ┃ ╱", "n"], ["Middle layers", "textures and simple shapes ◯ ▢ ≋", "b"], ["Deeper layers", "parts: eyes, wheels, leaves, petals", "p"], ["Final layer (head)", "the actual class: mango, banana, guava…  ← we replace only this", "g"]]) },
      { title: "🔄 From scratch vs transfer learning", html: vs(
        { title: "Train from scratch", icon: "🏗️", color: C.r, points: ["Needs 100,000+ labelled images", "Hours or days on GPUs", "Easily overfits small data", "Full control"] },
        { title: "Transfer learning", icon: "🎁", color: C.g, points: ["A few hundred images can work", "Minutes on Colab", "Reuses general features", "Best choice for student projects"] }) },
      { title: "🛣️ Transfer learning steps", html: flow([["📸", "Collect photos<br>per class folder", "n"], ["🏛️", "Load pretrained base<br><code>MobileNetV2</code>", "b"], ["🧊", "Freeze base", "t"], ["🧢", "Add new head<br>Dense(n_classes)", "o"], ["🏋️", "Train head only", "p"], ["📝", "Test on new photos", "g"]]) },
      { after: "steps", title: "🎮 Good dataset or bad dataset?", html: game("classify", { title: "Is this a good way to build your dataset?", options: ["Good idea", "Bad idea"],
        items: [["Taking 50 photos of each fruit from different angles and lighting", "Good idea", "Variety helps the model generalise."], ["All mango photos on a red plate, all banana photos on a white plate", "Bad idea", "The model may learn the plate colour, not the fruit!"],
          ["Keeping 20% of photos aside as a test set", "Good idea", "You need unseen photos to measure honestly."], ["Downloading photos with watermarks and text", "Bad idea", "The model may learn the watermark."],
          ["Flipping and rotating training photos (augmentation)", "Good idea", "Creates useful extra examples."], ["Using 500 photos of one class and 10 of another", "Bad idea", "Unbalanced classes make the model biased."]] }) }
    ],
    facts: ["ImageNet was led by Prof. Fei-Fei Li and released in 2009. The yearly ImageNet challenge drove most of the progress in computer vision in the 2010s.",
      "MobileNet models are designed to run on phones — small and fast, which makes them perfect for transfer learning on student laptops.",
      "Farmers' apps that identify crop diseases from a leaf photo are often built with transfer learning on a few thousand labelled leaf images."],
    terms: [["Transfer learning", "reusing a trained model for a new task", "🎁"], ["Pretrained", "already trained on big data", "🏛️"], ["Base model", "the reused part of the network", "🧱"],
      ["Head", "new final layer for your classes", "🧢"], ["Freeze", "stop layers from changing", "🧊"], ["Fine-tune", "carefully retrain some top layers", "🔧"], ["ImageNet", "1.2M photos, 1,000 classes", "🖼️"],
      ["Augmentation", "creating varied copies of training images", "🔄"], ["Class imbalance", "far more images of one class than others", "⚖️"], ["Inference", "using a trained model to predict", "🔮"]],
    steps: [
      { do: "Collect photos: create a folder <code>fruits/</code> with one sub-folder per class (e.g. mango, banana, guava, papaya, sapota), at least 40 photos each, taken by your team.", see: "Folders like fruits/mango/IMG_001.jpg." },
      { do: "Zip the folder, upload to Colab (Files panel), and unzip.", cmd: "!unzip -q fruits.zip", see: "A fruits/ folder appears in the Files panel." },
      { do: "Load the images and split 80/20 automatically.", cmd: "import keras\ntrain = keras.utils.image_dataset_from_directory(\"fruits\", validation_split=0.2, subset=\"training\", seed=42, image_size=(160, 160))\nval = keras.utils.image_dataset_from_directory(\"fruits\", validation_split=0.2, subset=\"validation\", seed=42, image_size=(160, 160))\nprint(train.class_names)", see: "Found … files belonging to 5 classes … and your class names in alphabetical order." },
      { do: "Build the model from the Worked example and train for 5 epochs.", see: "Validation accuracy rising each epoch — with clear photos it often reaches 85–95%, but it depends on your data." },
      { do: "Test 20 new photos the model has never seen. Record correct and wrong predictions in a table.", see: "A table of photo → predicted → actual. Look for patterns in the mistakes." }
    ],
    example: { run: false, title: "Transfer learning with MobileNetV2 (run in Colab)", code: "import keras\n\nIMG = (160, 160)\ntrain = keras.utils.image_dataset_from_directory(\"fruits\", validation_split=0.2, subset=\"training\", seed=42, image_size=IMG)\nval   = keras.utils.image_dataset_from_directory(\"fruits\", validation_split=0.2, subset=\"validation\", seed=42, image_size=IMG)\nn_classes = len(train.class_names)\n\n# 1. Pretrained base (downloads ImageNet weights the first time)\nbase = keras.applications.MobileNetV2(input_shape=IMG + (3,), include_top=False, weights=\"imagenet\")\nbase.trainable = False                    # 2. freeze it\n\n# 3. New head for our classes\nmodel = keras.Sequential([\n    keras.Input(shape=IMG + (3,)),\n    keras.layers.RandomFlip(\"horizontal\"),            # augmentation\n    keras.layers.Rescaling(1/127.5, offset=-1),        # MobileNetV2 expects -1..1\n    base,\n    keras.layers.GlobalAveragePooling2D(),\n    keras.layers.Dropout(0.2),\n    keras.layers.Dense(n_classes, activation=\"softmax\"),\n])\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])\nmodel.fit(train, validation_data=val, epochs=5)\nmodel.save(\"fruit_model.keras\")",
      note: "This needs internet to download the ImageNet weights (about 9 MB), so run it in Colab. Results depend on your photos — that is why each team reports its own accuracy and mistakes." },
    mistakes: [["Found 0 files belonging to 0 classes", "The folder path is wrong or images are not inside class sub-folders. Check fruits/<class>/*.jpg."],
      ["Accuracy very high in training but poor on new photos", "Your photos are too similar (same background). Take photos in different places and lighting."],
      ["ResourceExhaustedError / out of memory", "Reduce image_size to (128, 128) or batch_size to 16."],
      ["Forgot base.trainable = False", "The whole network retrains and can destroy the pretrained knowledge on a small dataset."]],
    practice: "As a team, collect photos for <b>5 Indian fruits or vegetables</b> (at least 40 each, taken by you, with permission where needed). Train the model, test on 20 new photos, and present a one-slide report: accuracy, confusion between which classes, and two ideas to improve.",
    quiz: [
      { q: "Why does transfer learning need less data?", o: ["It skips testing", "The model already learned general features like edges and shapes", "It uses smaller images", "It does not use neural networks"], a: 1, why: "We only adapt the final part." },
      { q: "What does base.trainable = False do?", o: ["Deletes the base", "Freezes the pretrained layers", "Makes training faster by skipping epochs", "Downloads weights"], a: 1, why: "Frozen layers keep their learned weights." },
      { q: "ImageNet has roughly how many images?", o: ["1,000", "70,000", "1.2 million", "1 billion"], a: 2, why: "About 1.2 million photos in 1,000 classes." },
      { q: "All mango photos have a red plate. What may the model learn?", o: ["Plate colour instead of the fruit", "Better mango shape", "Nothing", "Faster training"], a: 0, why: "Models learn any shortcut in the data." },
      { q: "The new final layer we add is called the…", o: ["Base", "Kernel", "Epoch", "Head"], a: 3, why: "We replace the head with one for our classes." }
    ],
    links: [["TensorFlow — Transfer learning tutorial", "https://www.tensorflow.org/tutorials/images/transfer_learning"], ["Keras — Transfer learning guide", "https://keras.io/guides/transfer_learning/"], ["Hugging Face — image classification models", "https://huggingface.co/models?pipeline_tag=image-classification"]]
  });

  // ── Widgets ──
  const W = window.FL_WIDGETS;
  W.neuron = (el) => {
    const F = [["Attendance", 0.9, 2], ["Assignments", 0.8, 3], ["Phone hours", 0.3, -4]];
    el.innerHTML = `<h5>🎛️ One neuron: will this student pass?</h5>
      <div class="lk-nrows">${F.map(([n, x, w], i) => `<div><b>${n}</b><label>input <input type="range" min="0" max="1" step="0.05" value="${x}" data-x="${i}"> <span data-xv="${i}"></span></label><label>weight <input type="range" min="-5" max="5" step="0.5" value="${w}" data-w="${i}"> <span data-wv="${i}"></span></label></div>`).join("")}
        <div><b>Bias</b><label><input type="range" min="-5" max="5" step="0.5" value="-2" data-b> <span data-bv></span></label></div></div>
      <div class="out" data-o></div><div class="lk-meter"><i data-m></i></div>`;
    const q = (s) => el.querySelector(s);
    const draw = () => {
      let z = +q("[data-b]").value; const parts = [];
      F.forEach((_, i) => { const x = +q(`[data-x="${i}"]`).value, w = +q(`[data-w="${i}"]`).value; z += x * w; parts.push(`${x.toFixed(2)}×${w}`); q(`[data-xv="${i}"]`).textContent = x.toFixed(2); q(`[data-wv="${i}"]`).textContent = w; });
      q("[data-bv]").textContent = q("[data-b]").value;
      const s = 1 / (1 + Math.exp(-z));
      q("[data-o]").textContent = `z = ${parts.join(" + ")} + (${q("[data-b]").value}) = ${z.toFixed(2)}\nsigmoid(z) = ${s.toFixed(2)}  →  ${s >= 0.5 ? "PASS likely ✅" : "FAIL likely ❌"}`;
      q("[data-m]").style.width = `${(s * 100).toFixed(0)}%`; q("[data-m]").style.background = s >= 0.5 ? "#16a34a" : "#dc2626";
    };
    el.addEventListener("input", draw); draw();
  };
})();
