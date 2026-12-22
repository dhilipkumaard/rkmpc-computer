/* AI · Unit 9 — Computer Vision. The 9.1 OpenCV example was run here on the provided shapes.png. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;
  const DATA = "../fablab/data/";

  // 9.1 Images as numbers
  LK.add("ai", 8, 0, {
    hero: { icon: "🖼️", color: C.b, line: "See images the way a computer does — as grids of numbers you can measure, change and analyse with OpenCV.",
      learn: ["Pixels and resolution", "Colour channels (B, G, R)", "Grayscale", "Resizing", "Edges with Canny", "Counting shapes"] },
    tools: ["OpenCV", "JupyterLab", "pandas + Matplotlib"],
    explain: [
      "A digital photo is a grid of tiny squares called <b>pixels</b>. A 12-megapixel phone photo has about 1.2 crore pixels. Each pixel stores numbers for its colour.",
      "Colour pixels have three <b>channels</b> — red, green and blue — each from 0 to 255. (255, 255, 255) is white, (0, 0, 0) is black. <b>OpenCV</b> stores them in the order <b>B, G, R</b> (blue first!) — a famous surprise for beginners.",
      "So an image becomes a 3-D array: <code>height × width × 3</code>. Our sample image is 240 × 360 × 3 = 2,59,200 numbers. With NumPy-style indexing, <code>img[120, 70]</code> gives the pixel at row 120, column 70.",
      "<b>Grayscale</b> turns 3 channels into 1 brightness channel (OpenCV uses 0.299 R + 0.587 G + 0.114 B — our eyes are most sensitive to green). Many vision steps work on grayscale because it is simpler and faster.",
      "<b>Edges</b> are places where brightness changes sharply — outlines of objects. The <b>Canny</b> edge detector finds them. From outlines we can find <b>contours</b> and count objects — the first step of many inspection systems in factories."
    ],
    concepts: cards([
      ["🟥", "Pixel", "One tiny square of an image.", "r"],
      ["📐", "Resolution", "Width × height in pixels.", "b", "360 × 240"],
      ["🎨", "Channel", "One colour layer: B, G or R.", "p"],
      ["🔢", "0–255", "Range of each channel value (8 bits).", "y"],
      ["⬛", "Grayscale", "One brightness channel instead of three.", "n"],
      ["📏", "Resize", "Change the number of pixels.", "t"],
      ["✏️", "Edge", "Sharp change in brightness — an outline.", "o", "cv2.Canny"],
      ["🔷", "Contour", "A closed outline around an object.", "g", "cv2.findContours"]
    ]),
    visuals: [
      { title: "🎨 Try it: mix a pixel", html: `<div class="wdg" data-widget="pixel"></div>`, caption: "Notice the order OpenCV prints: [B, G, R]." },
      { title: "🛣️ A classic image-processing pipeline", html: flow([["📷", "Read image<br><code>cv2.imread</code>", "b"], ["⬛", "Grayscale<br><code>cvtColor</code>", "n"], ["✏️", "Edges<br><code>Canny</code>", "o"], ["🔷", "Contours<br><code>findContours</code>", "g"], ["🔢", "Count / measure", "p"]]) },
      { after: "example", title: "🖼️ What our code produced", html: `<figure class="fl-img"><img src="../fablab/img/ai-9-1-steps.png" alt="Original shapes, grayscale version and Canny edges side by side"><figcaption>Original (colour) · Grayscale · Canny edges — real output of the Worked example</figcaption></figure>` },
      { title: "📏 Image sizes you meet every day", html: stats([["28 × 28", "MNIST digit (Lesson 3.2)", "p"], ["224 × 224", "typical input for image AI models", "b"], ["1920 × 1080", "Full HD video frame", "o"], ["~1.2 crore", "pixels in a 12 MP phone photo", "g"]]) }
    ],
    facts: ["OpenCV started at Intel in 1999 and is now one of the most used computer-vision libraries in the world — free and open source.",
      "The BGR order in OpenCV comes from early camera and Windows image formats that stored blue first. It is kept for compatibility.",
      "Indian railways and highways use camera systems that read number plates and inspect tracks — they all start with the steps in this lesson."],
    terms: [["Pixel", "picture element", "🟥"], ["Resolution", "image width × height", "📐"], ["Channel", "one colour layer", "🎨"], ["BGR", "OpenCV's channel order", "🔄"],
      ["Grayscale", "brightness only", "⬛"], ["Array shape", "(height, width, channels)", "🧮"], ["Threshold", "turn pixels black/white at a cut-off", "🌗"], ["Canny", "edge-detection method", "✏️"],
      ["Contour", "outline of an object", "🔷"], ["imread / imwrite", "read / save an image", "💾"]],
    dataset: [["shapes.png", "360 × 240 sample image: red circle, green square, blue triangle (made for this lesson)", DATA + "shapes.png"]],
    steps: [
      { do: "Install OpenCV and download <b>shapes.png</b> into your folder.", cmd: "pip install opencv-python", see: "Successfully installed opencv-python-…" },
      { do: "Read the image and print its shape and one pixel.", cmd: "import cv2\nimg = cv2.imread(\"shapes.png\")\nprint(img.shape, img[120, 70])", see: "(240, 360, 3) [  0   0 220] — the red circle in B, G, R order." },
      { do: "Run the full Worked example.", see: "Grayscale shape (240, 360), an edge-pixel count, Shapes counted: 3, and three new image files." },
      { do: "Open gray.png and edges.png to look at them (or show with Matplotlib).", cmd: "import matplotlib.pyplot as plt\nplt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)); plt.show()", see: "The colours look correct in Matplotlib only after converting BGR → RGB." },
      { do: "Now use your own photo (e.g. coins on a sheet of paper). Count the coins with threshold + contours.", see: "A count that matches — or a note about why it doesn't (shadows, touching coins)." }
    ],
    example: { title: "Read, inspect, grayscale, edges, count", code: "import cv2\n\nimg = cv2.imread(\"shapes.png\")                 # OpenCV stores colours as B, G, R\nprint(\"Shape (height, width, channels):\", img.shape)\nprint(\"Pixel at the circle centre (B, G, R):\", img[120, 70])\nprint(\"Pixel in the white background:\", img[10, 10])\n\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)  # 3 channels -> 1 brightness channel\nprint(\"Grayscale shape:\", gray.shape)\n\nedges = cv2.Canny(gray, 100, 200)             # white lines where brightness changes sharply\nprint(\"Edge pixels found:\", int((edges > 0).sum()))\n\n_, mask = cv2.threshold(gray, 240, 255, cv2.THRESH_BINARY_INV)\ncontours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)\nprint(\"Shapes counted:\", len(contours))\n\nsmall = cv2.resize(img, (180, 120))\ncv2.imwrite(\"gray.png\", gray)\ncv2.imwrite(\"edges.png\", edges)\ncv2.imwrite(\"small.png\", small)\nprint(\"Saved gray.png, edges.png, small.png\")",
      output: "Shape (height, width, channels): (240, 360, 3)\nPixel at the circle centre (B, G, R): [  0   0 220]\nPixel in the white background: [255 255 255]\nGrayscale shape: (240, 360)\nEdge pixels found: 933\nShapes counted: 3\nSaved gray.png, edges.png, small.png",
      note: "<code>cv2.resize(img, (180, 120))</code> takes <b>(width, height)</b>, but <code>img.shape</code> gives <b>(height, width)</b> — another classic trap. The edge-pixel count can differ slightly between OpenCV versions; everything else should match exactly." },
    mistakes: [["img is None / 'NoneType' object has no attribute 'shape'", "The file path is wrong. imread does not raise an error — it returns None. Check the name and folder."],
      ["Colours look blue-ish in Matplotlib", "Convert first: plt.imshow(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))."],
      ["cv2.imshow window freezes or crashes in Jupyter", "Use Matplotlib in notebooks; cv2.imshow is for normal scripts (with cv2.waitKey)."],
      ["Too many contours counted", "Noise and shadows. Blur first (cv2.GaussianBlur) and choose a better threshold."]],
    practice: "Place 5–10 coins on a white sheet, photograph from straight above, and write a script that counts them. Print the count, draw each contour in green on the photo with <code>cv2.drawContours</code>, and save the result. Report where it fails (touching coins? shadows?).",
    quiz: [
      { q: "What does grayscale conversion do?", o: ["Makes the image smaller", "Turns 3 colour channels into 1 brightness channel", "Removes edges", "Adds colour"], a: 1, why: "One channel of brightness." },
      { q: "In OpenCV, a pure red pixel is printed as…", o: ["[255, 0, 0]", "[0, 0, 255]", "[0, 255, 0]", "[255, 255, 255]"], a: 1, why: "OpenCV uses B, G, R order." },
      { q: "img.shape returned (240, 360, 3). The width is…", o: ["240", "360", "3", "600"], a: 1, why: "(height, width, channels)." },
      { q: "cv2.imread returned None. The most likely reason is…", o: ["Wrong file path or name", "GPU missing", "Image too colourful", "Python version"], a: 0, why: "imread returns None silently." },
      { q: "Edges are places where…", o: ["Colour is exactly red", "Brightness changes sharply", "The image is blurred", "Pixels are white"], a: 1, why: "That's what Canny detects." }
    ],
    links: [["OpenCV — Python tutorials", "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html"], ["OpenCV — Canny edge detection", "https://docs.opencv.org/4.x/da/d22/tutorial_py_canny.html"], ["OpenCV — Contours: getting started", "https://docs.opencv.org/4.x/d4/d73/tutorial_py_contours_begin.html"]]
  });

  // 9.2 Detect faces and objects
  LK.add("ai", 8, 1, {
    hero: { icon: "🎯", color: C.o, line: "Find and box faces and everyday objects in photos with pre-trained detectors — and use them responsibly.",
      learn: ["Classification vs detection", "Bounding boxes & confidence", "Haar face detector", "Deep-learning object detection", "Confidence threshold", "Consent & privacy"] },
    tools: ["OpenCV", "Hugging Face (transformers + hub)", "Google Colab"],
    explain: [
      "<b>Classification</b> answers 'what is in this photo?' (one label). <b>Detection</b> answers 'what is where?' — it draws a <b>bounding box</b> around each object and gives a label and a <b>confidence</b> score (0 to 1).",
      "OpenCV includes a classic <b>Haar cascade</b> face detector (from 2001). It slides a small window across the image looking for face-like patterns of light and dark. It is fast and runs on any laptop, but misses tilted faces and makes mistakes in poor light.",
      "Modern detectors are deep neural networks trained on large datasets like <b>COCO</b> (80 everyday object types: person, car, bus, dog, bottle, cell phone…). On Hugging Face you can use one in a few lines with <code>pipeline(\"object-detection\")</code>.",
      "Every detection has a confidence. A <b>threshold</b> (e.g. 0.7) decides which boxes to keep: too low → many false boxes; too high → misses real objects. Try it in the widget below.",
      "Faces are <b>personal data</b>. Use only photos of people who agreed, don't store faces unnecessarily, never identify strangers, and never use detection to harass or track anyone."
    ],
    concepts: cards([
      ["🏷️", "Classification", "One label for the whole image.", "b"],
      ["🎯", "Detection", "Boxes + labels for each object.", "o"],
      ["⬜", "Bounding box", "Rectangle: x, y, width, height.", "p"],
      ["📊", "Confidence", "How sure the model is (0–1).", "g"],
      ["🎚️", "Threshold", "Minimum confidence to keep a box.", "y", "0.7"],
      ["👤", "Haar cascade", "Classic fast face detector in OpenCV.", "n"],
      ["📦", "COCO", "Dataset with 80 everyday object types.", "t"],
      ["✋", "Consent", "Permission to use someone's photo.", "r"]
    ]),
    visuals: [
      { title: "🏷️ Classification vs 🎯 detection", html: vs(
        { title: "Classification", icon: "🏷️", color: C.b, points: ["Input: whole image", "Output: one label — 'street'", "Lesson 3.3 (fruits)", "Can't count or locate"] },
        { title: "Detection", icon: "🎯", color: C.o, points: ["Input: whole image", "Output: many boxes — 'bus 0.97', 'person 0.88'", "Can count and locate", "Used in traffic, retail, safety"] }) },
      { title: "🎚️ Try it: confidence threshold", html: `<div class="wdg" data-widget="boxes"></div>`, caption: "Illustrative detections on a street scene. Raise the threshold to remove doubtful boxes." },
      { title: "🛣️ Detection pipeline", html: flow([["📷", "Image (with consent)", "n"], ["🧠", "Pre-trained detector", "p"], ["⬜", "Boxes + labels + scores", "o"], ["🎚️", "Keep score ≥ threshold", "y"], ["🖍️", "Draw & count", "g"]]) },
      { after: "steps", title: "🎮 Responsible or not?", html: game("classify", { title: "Is this use of face detection OK?", options: ["OK", "Not OK"],
        items: [["Counting how many people are in the seminar hall for safety, without saving faces", "OK", "Counts only, no identities stored."], ["Detecting faces in a team photo that everyone agreed to share", "OK", "Consent given."],
          ["Identifying strangers from photos taken secretly on a bus", "Not OK", "No consent; privacy violation."], ["Blurring faces of children before posting an event photo", "OK", "Detection used to protect privacy!"], ["Tracking one student's movements around campus all day", "Not OK", "Surveillance of an individual."]] }) }
    ],
    facts: ["The Viola–Jones face detector (2001) was one of the first to run in real time — it made face detection in digital cameras possible.",
      "COCO (Common Objects in Context) has about 3.3 lakh images with 80 object categories and is used to train most everyday object detectors.",
      "Face detection (finding a face) is different from face recognition (finding WHO it is). Recognition raises much bigger privacy questions."],
    terms: [["Object detection", "finding what and where", "🎯"], ["Bounding box", "rectangle around an object", "⬜"], ["Confidence", "model's certainty", "📊"], ["Threshold", "cut-off for keeping boxes", "🎚️"],
      ["Haar cascade", "classic face detector", "👤"], ["False positive", "a box where there is no object", "❌"], ["False negative", "a missed object", "🙈"], ["COCO", "80-class detection dataset", "📦"],
      ["Face detection", "finding faces", "🙂"], ["Face recognition", "identifying a person — high privacy risk", "🪪"]],
    steps: [
      { do: "Take a group photo of your team <b>with everyone's permission</b>. Save it as <code>group.jpg</code>.", see: "A photo where all faces face the camera." },
      { do: "Run the Haar face detector (first part of the Worked example).", see: "Faces found: N and a new file faces.jpg with green boxes." },
      { do: "Change <code>minNeighbors</code> from 5 to 2 and then 8. Count the boxes each time.", see: "Lower → more boxes (some wrong); higher → fewer boxes (some missed)." },
      { do: "In Colab, run the Hugging Face object detector (second part) on a street or classroom photo without identifiable strangers.", see: "A list like 'person 0.99 [x1, y1, x2, y2]', 'chair 0.93 …' (labels and scores vary)." },
      { do: "Try thresholds 0.5, 0.7, 0.9 and record the number of boxes and mistakes.", see: "A table showing the trade-off." },
      { do: "Bonus for privacy: use the face boxes to <b>blur</b> faces before sharing a photo (cv2.GaussianBlur on each box).", see: "The same photo with faces blurred." }
    ],
    example: { run: false, title: "Faces with OpenCV, objects with Hugging Face", code: "# ── Part 1: faces with OpenCV's Haar cascade (runs on any laptop) ──\nimport cv2\nimg = cv2.imread(\"group.jpg\")\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\ndetector = cv2.CascadeClassifier(cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\")\nfaces = detector.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(40, 40))\nfor (x, y, w, h) in faces:\n    cv2.rectangle(img, (x, y), (x + w, y + h), (0, 200, 0), 3)\nprint(\"Faces found:\", len(faces))\ncv2.imwrite(\"faces.jpg\", img)\n\n# ── Part 2: everyday objects with a pre-trained model (run in Colab) ──\nfrom transformers import pipeline\ndetect = pipeline(\"object-detection\", model=\"facebook/detr-resnet-50\")\nfor d in detect(\"street.jpg\"):\n    if d[\"score\"] >= 0.7:\n        b = d[\"box\"]\n        print(d[\"label\"], round(d[\"score\"], 2), [b[\"xmin\"], b[\"ymin\"], b[\"xmax\"], b[\"ymax\"]])",
      note: "Part 2 downloads the model (about 160 MB) the first time — use Colab. In Colab, install with <code>!pip install transformers timm</code> if needed. Each line printed is one detected object: label, confidence and box corners." },
    mistakes: [["Faces found: 0", "Faces too small, tilted or dark. Try scaleFactor=1.05, lower minSize, and a well-lit front-facing photo."],
      ["Boxes on walls or shirts", "False positives — raise minNeighbors or the confidence threshold."],
      ["ModuleNotFoundError: timm", "The DETR model needs it: pip install timm."],
      ["Using classmates' photos without asking", "Always get consent. Delete photos after the lesson."]],
    practice: "Build a <b>privacy filter</b>: a script that detects faces in any photo and blurs them, then saves <code>blurred.jpg</code>. Test on 3 photos (with consent). Report missed faces and why. This is how news channels and Google Street View protect people.",
    quiz: [
      { q: "Detection differs from classification because it…", o: ["Uses colour", "Finds WHERE objects are with boxes", "Is always slower", "Needs no model"], a: 1, why: "Boxes + labels for each object." },
      { q: "Raising the confidence threshold usually…", o: ["Adds more boxes", "Removes doubtful boxes but may miss some objects", "Changes the labels", "Crashes the model"], a: 1, why: "Fewer false positives, more misses." },
      { q: "Name one privacy rule for face detection.", o: ["Store every face forever", "Use only images of people who gave consent", "Share faces online", "Identify strangers"], a: 1, why: "Consent and minimal storage." },
      { q: "COCO is…", o: ["A dataset of 80 everyday object types", "A Python library", "A camera brand", "A face recognition law"], a: 0, why: "Common Objects in Context." },
      { q: "Face detection vs face recognition: recognition means…", o: ["Finding there is a face", "Identifying who the person is", "Blurring faces", "Drawing boxes"], a: 1, why: "Higher privacy risk." }
    ],
    links: [["OpenCV — Cascade classifier tutorial", "https://docs.opencv.org/4.x/db/d28/tutorial_cascade_classifier.html"], ["Hugging Face — Object detection task", "https://huggingface.co/docs/transformers/tasks/object_detection"], ["COCO dataset", "https://cocodataset.org"]]
  });

  // 9.3 Label your own dataset
  LK.add("ai", 8, 2, {
    hero: { icon: "🏷️", color: C.g, line: "Real AI projects start with real data. Collect and label your own Indian dataset — potholes, paddy leaves, PPE — ready for training.",
      learn: ["Why your own data matters", "Planning classes", "Label Studio setup", "Boxes vs tags", "Labelling guidelines & quality", "Export formats (YOLO, COCO)"] },
    tools: ["Label Studio", "Kaggle + Kaggle API", "India data & language platforms"],
    explain: [
      "Public datasets are mostly photographed abroad. A pothole detector trained on smooth European roads, or a leaf-disease model trained on foreign crops, may fail on Indian roads and Indian fields. Your <b>own data</b> makes the model fit <b>your</b> problem.",
      "<b>Labelling</b> (annotation) means adding the right answer to each example: a <b>tag</b> for the whole image (classification, e.g. 'healthy' / 'blast disease') or a <b>bounding box</b> around each object (detection, e.g. every pothole).",
      "<b>Label Studio</b> is a free, open-source tool that runs in your browser. A team can share one project: each member labels images, and the results are exported in standard formats like <b>YOLO</b>, <b>COCO</b> or <b>Pascal VOC</b> that training code understands.",
      "Labels must be <b>consistent</b>. Before starting, write short <b>labelling guidelines</b>: what counts as a pothole? Do we box small cracks? What about a pothole full of water? Two people labelling the same 10 images and comparing is a quick quality check.",
      "Plan for <b>balance and variety</b>: similar numbers per class, different times of day, angles, phones and places — remember the 'red plate' trap from Lesson 3.3."
    ],
    concepts: cards([
      ["🗂️", "Dataset", "All your images + labels.", "g"],
      ["🏷️", "Annotation", "Adding labels to data.", "b"],
      ["🔖", "Tag (class label)", "One label for a whole image.", "p", "healthy / diseased"],
      ["⬜", "Bounding box", "Rectangle around each object.", "o", "every pothole"],
      ["📘", "Guidelines", "Written rules so everyone labels the same way.", "y"],
      ["👥", "Agreement check", "Two people label the same images and compare.", "t"],
      ["📤", "Export format", "File layout training tools read.", "n", "YOLO, COCO, VOC"],
      ["⚖️", "Class balance", "Similar numbers of examples per class.", "r"]
    ]),
    visuals: [
      { title: "🛣️ From idea to training-ready data", html: flow([["💡", "Choose problem & classes", "n"], ["📘", "Write guidelines", "y"], ["📸", "Collect photos (with permission)", "b"], ["🏷️", "Label in Label Studio", "g"], ["👥", "Quality check", "t"], ["📤", "Export (YOLO / COCO)", "o"]]) },
      { title: "🇮🇳 Project ideas with Indian data", html: `<div class="lk-4q">${[["🕳️", "Potholes", "Box potholes on Chennai roads for a city-repair app", C.o], ["🌾", "Paddy leaf disease", "Tag healthy / blast / brown spot leaves from a nearby field", C.g], ["⛑️", "Helmet & PPE", "Box helmet / no-helmet riders, or lab safety goggles", C.b], ["🗑️", "Waste sorting", "Tag dry / wet / plastic waste for a smart bin", C.p]].map(([i, t, d, c], k) => `<div style="--nc:${c}; --i:${k}"><span>${i}</span><b>${t}</b><p>${d}</p></div>`).join("")}</div>` },
      { title: "📤 Export formats", html: cheat([["YOLO (.txt per image)", "class x_center y_center width height — all 0 to 1. Used by Ultralytics YOLO.", "o"], ["COCO (one .json)", "All images and boxes in one JSON file. Used by many research tools.", "b"], ["Pascal VOC (.xml per image)", "Older XML format, still widely supported.", "p"], ["CSV", "Simple table — good for image tags (classification).", "g"]]) },
      { after: "steps", title: "🎮 Good labelling or bad?", html: game("classify", { title: "Is this good labelling practice?", options: ["Good", "Bad"],
        items: [["Boxing the whole pothole tightly, edge to edge", "Good", "Tight boxes teach the model the exact object."], ["Skipping potholes that are hard to see", "Bad", "Missing labels teach the model to ignore them."],
          ["Writing guidelines before labelling", "Good", "Everyone labels the same way."], ["One person labels 'crack' as pothole, another doesn't", "Bad", "Inconsistent labels confuse the model."], ["Including photos taken at night and in rain", "Good", "Variety helps real-world use."], ["Labelling 400 healthy leaves and 20 diseased", "Bad", "Imbalanced classes."]] }) }
    ],
    facts: ["Large AI datasets are labelled by many people; India has a big data-annotation industry employing thousands, including in smaller towns.",
      "Label Studio is open source (Apache 2.0) and can run fully offline on a lab PC — your photos never leave the college.",
      "A model is only as good as its labels: careful labelling of 300 images often beats sloppy labelling of 3,000."],
    terms: [["Annotation", "adding labels", "🏷️"], ["Label Studio", "open-source labelling tool", "🧰"], ["Tag", "whole-image class", "🔖"], ["Bounding box", "rectangle label", "⬜"],
      ["Guidelines", "written labelling rules", "📘"], ["Inter-annotator agreement", "how often two labellers agree", "👥"], ["YOLO format", "class + normalised box per line", "📄"], ["COCO format", "one JSON for all labels", "🧾"], ["Class balance", "similar counts per class", "⚖️"]],
    steps: [
      { do: "As a team, choose one problem and 2–4 classes. Write 5 labelling rules (guidelines).", see: "A one-page guideline document." },
      { do: "Collect 50+ photos with phones (different places, times, angles). Do not photograph people's faces or number plates unnecessarily.", see: "A folder of photos, renamed like pothole_001.jpg." },
      { do: "Install and start Label Studio.", cmd: "pip install label-studio\nlabel-studio start", see: "Label Studio opens at http://localhost:8080 — create an account (stays on your PC)." },
      { do: "Create a project → Labeling Setup → choose <b>Object Detection with Bounding Boxes</b> (or Image Classification) → add your classes → Import your photos.", see: "Your photos listed as tasks." },
      { do: "Label all images. Then two members re-label the same 10 images and compare.", see: "An agreement count, e.g. 9/10 matched — fix the guidelines where you disagreed." },
      { do: "Export in <b>YOLO</b> (for detection) or <b>CSV</b> (for classification).", see: "A zip with images/ and labels/ folders (YOLO) or a CSV file." }
    ],
    example: { run: false, outputLabel: "Example YOLO label file (pothole_001.txt)", title: "What a YOLO label file contains", code: "# one line per box:\n# class_id  x_center  y_center  width  height   (all divided by image size → 0 to 1)",
      output: "0 0.512 0.640 0.210 0.145\n0 0.188 0.705 0.090 0.060",
      note: "Class 0 = pothole (from classes.txt). The first box's centre is at 51.2% of the image width and 64% of the height, and the box is 21% wide and 14.5% tall. Your numbers will come from your own labels." },
    mistakes: [["label-studio: command not found", "Activate your environment, or run python -m label_studio start."],
      ["Port 8080 already in use", "Start on another port: label-studio start --port 8081."],
      ["Labels exported but images missing", "Choose an export option that includes images, or keep the original image folder with the labels."],
      ["Everyone labels differently", "Write and follow the guidelines; do an agreement check early."]],
    practice: "Deliver a <b>mini-dataset card</b>: problem, classes, number of images per class, where/when collected, labelling rules, agreement score, and export format. Upload the export to your team's Git repository (without any personal photos). If time allows, train a small model in Colab using Lesson 3.3 (classification) or a YOLO tutorial (detection).",
    quiz: [
      { q: "Why label our own data?", o: ["Public datasets may not match Indian conditions", "It is faster than downloading", "Models need no data", "To avoid using Python"], a: 0, why: "Our data fits our problem." },
      { q: "A bounding box label is used for…", o: ["Classification", "Object detection", "Translation", "Regression"], a: 1, why: "It marks where each object is." },
      { q: "Why write labelling guidelines first?", o: ["To slow the team", "So everyone labels the same way", "Label Studio requires it", "For the export format"], a: 1, why: "Consistency." },
      { q: "In YOLO format, the box numbers are…", o: ["In centimetres", "Pixel counts only", "Normalised to 0–1 by image size", "Random"], a: 2, why: "Divided by width/height." },
      { q: "Label Studio runs by default at…", o: ["localhost:8080", "localhost:3000", "localhost:11434", "localhost:5678"], a: 0, why: "http://localhost:8080" }
    ],
    links: [["Label Studio — Quick start", "https://labelstud.io/guide/quick_start"], ["Label Studio — Export formats", "https://labelstud.io/guide/export"], ["Ultralytics YOLO — dataset format", "https://docs.ultralytics.com/datasets/detect/"]]
  });

  // ── Widgets ──
  const W = window.FL_WIDGETS;
  W.pixel = (el) => {
    el.innerHTML = `<h5>🎨 One pixel = three numbers</h5>
      <div class="lk-pxw"><div class="lk-sw" data-sw></div><div class="lk-sw" data-gw></div>
        <div class="lk-nrows">${[["R", 220, "#dc2626"], ["G", 0, "#16a34a"], ["B", 0, "#2563eb"]].map(([n, v, c]) => `<div><b style="color:${c}">${n}</b><input type="range" min="0" max="255" value="${v}" data-c="${n}" style="accent-color:${c}"><span data-v="${n}"></span></div>`).join("")}</div></div>
      <div class="out" data-o></div>`;
    const draw = () => {
      const v = {}; ["R", "G", "B"].forEach(n => { v[n] = +el.querySelector(`[data-c="${n}"]`).value; el.querySelector(`[data-v="${n}"]`).textContent = v[n]; });
      const g = Math.round(0.299 * v.R + 0.587 * v.G + 0.114 * v.B);
      el.querySelector("[data-sw]").style.background = `rgb(${v.R},${v.G},${v.B})`;
      el.querySelector("[data-gw]").style.background = `rgb(${g},${g},${g})`;
      el.querySelector("[data-o]").textContent = `print(img[y, x])            → [${v.B} ${v.G} ${v.R}]   (B, G, R)\ngray = 0.299×${v.R} + 0.587×${v.G} + 0.114×${v.B} = ${g}`;
    };
    el.addEventListener("input", draw); draw();
  };
  W.boxes = (el) => {
    const D = [["bus", 0.97, 8, 18, 46, 52], ["person", 0.91, 60, 30, 10, 40], ["person", 0.84, 72, 34, 9, 36], ["auto-rickshaw*", 0.76, 48, 44, 18, 26], ["dog", 0.58, 84, 60, 10, 12], ["person", 0.41, 33, 30, 6, 20], ["bicycle", 0.33, 90, 30, 8, 14]];
    el.innerHTML = `<h5>🎚️ Detections kept at threshold <b data-v>0.70</b></h5>
      <input type="range" min="0.3" max="0.95" step="0.05" value="0.7" data-r aria-label="Threshold" style="width:min(320px,100%)">
      <div class="lk-scene" data-s>${D.map(([l, s, x, y, w, h], i) => `<div class="bx" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${l} ${s.toFixed(2)}</span></div>`).join("")}</div>
      <div class="out" data-o></div><p class="hint">* 'auto-rickshaw' is not one of COCO's 80 classes — a model trained on Indian data would be needed to detect it reliably.</p>`;
    const draw = () => {
      const t = +el.querySelector("[data-r]").value; el.querySelector("[data-v]").textContent = t.toFixed(2);
      let kept = [];
      el.querySelectorAll(".bx").forEach(b => { const d = D[+b.dataset.i]; const on = d[1] >= t; b.classList.toggle("off", !on); if (on) kept.push(d[0]); });
      el.querySelector("[data-o]").textContent = `kept ${kept.length} of ${D.length} boxes: ${kept.join(", ") || "none"}`;
    };
    el.querySelector("[data-r]").addEventListener("input", draw); draw();
  };
})();
