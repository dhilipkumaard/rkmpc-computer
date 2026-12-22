/* Cloud · Unit 6 — Kubernetes. Reconcile/self-healing example in 6.2 run and output copied. K8s YAML/kubectl shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 6.1 Pods, Deployments, Services
  LK.add("cloud", 5, 0, {
    hero: { icon: "☸️", color: C.b, line: "Run containers across many machines, reliably. Kubernetes keeps the right number running and gives them a stable address.",
      learn: ["What Kubernetes is", "Pods (the smallest unit)", "Deployments (keep N running)", "Services (stable address)", "kubectl basics", "YAML manifests"] },
    tools: ["Kubernetes (k3s) + kubectl", "Docker Engine"],
    explain: [
      "<b>Kubernetes (K8s)</b> runs containers across one or many machines (a <b>cluster</b>) and keeps them healthy. It's how large systems run containers at scale. For learning, <b>k3s</b> is a tiny, full Kubernetes you can run on one PC or a Pi.",
      "A <b>Pod</b> is the smallest unit — one (or a few tightly-coupled) containers running together. You rarely create pods directly.",
      "A <b>Deployment</b> manages pods for you: you say 'I want <b>3 replicas</b> of this image', and Kubernetes makes it so — and keeps it so (Lesson 6.2).",
      "Pods come and go (and get new IPs), so a <b>Service</b> gives them a single, stable address and load-balances across them. Other parts of the app talk to the Service, not individual pods.",
      "You drive it with <b>kubectl</b>: <code>kubectl apply -f deploy.yaml</code> (create/update from a YAML manifest), <code>kubectl get pods</code> (see what's running), <code>kubectl logs</code>, <code>kubectl describe</code>."
    ],
    concepts: cards([
      ["☸️", "Kubernetes", "Runs containers across machines.", "b"],
      ["🧊", "Pod", "Smallest unit (1+ containers).", "o"],
      ["📑", "Deployment", "Keeps N replicas running.", "g"],
      ["🔢", "Replicas", "How many copies you want.", "y"],
      ["🌐", "Service", "Stable address + load balance.", "t"],
      ["🕹️", "kubectl", "The command-line tool.", "p"],
      ["📄", "Manifest", "YAML describing what you want.", "r"],
      ["🪶", "k3s", "Tiny K8s for learning.", "k"]
    ]),
    visuals: [
      { title: "🧱 Pod → Deployment → Service", html: layers([["Pod", "one running container (your app)", "o"], ["Deployment", "keeps N identical pods alive", "g"], ["Service", "one stable address, load-balances to the pods", "t"], ["Cluster", "the machine(s) it all runs on", "b"]]) },
      { title: "📄 A Deployment + Service", html: out("app.yaml", "apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: web }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: web } }\n  template:\n    metadata: { labels: { app: web } }\n    spec:\n      containers:\n        - name: web\n          image: myapp:1.0\n          ports: [{ containerPort: 3000 }]\n---\napiVersion: v1\nkind: Service\nmetadata: { name: web }\nspec:\n  selector: { app: web }\n  ports: [{ port: 80, targetPort: 3000 }]") },
      { title: "🕹️ Everyday kubectl", html: cheat([["kubectl apply -f app.yaml", "create/update from YAML", "b"], ["kubectl get pods", "list running pods", "o"], ["kubectl get deploy,svc", "deployments + services", "t"], ["kubectl logs <pod>", "a pod's output", "g"], ["kubectl describe pod <pod>", "details & events", "p"], ["kubectl scale deploy/web --replicas=5", "change the count", "y"]]) },
      { after: "steps", title: "🎮 Which Kubernetes object?", html: game("classify", { title: "What provides this?", options: ["Pod", "Deployment", "Service"],
        items: [["One running container", "Pod"], ["Keeps 3 copies alive", "Deployment"], ["A stable address for the app", "Service"], ["Load-balances across pods", "Service"], ["What a Deployment creates and manages", "Pod"]] }) }
    ],
    facts: ["Kubernetes came from Google's internal system 'Borg' and was open-sourced in 2014; the name is Greek for 'helmsman'.",
      "'K8s' is shorthand: K, then 8 letters, then s.",
      "k3s packs all of Kubernetes into a single small binary — ideal for a Raspberry Pi or a classroom laptop."],
    terms: [["Kubernetes/K8s", "container orchestrator", "☸️"], ["cluster", "the machines it runs on", "🖧"], ["node", "one machine in the cluster", "🖥️"], ["Pod", "smallest unit", "🧊"],
      ["Deployment", "manages replicas", "📑"], ["replica", "a copy of a pod", "🔢"], ["Service", "stable address + LB", "🌐"], ["kubectl", "CLI tool", "🕹️"], ["manifest", "YAML spec", "📄"]],
    steps: [
      { do: "Install <b>k3s</b> on a Linux VM (one command) and check the node.", cmd: "curl -sfL https://get.k3s.io | sh -\nsudo kubectl get nodes", see: "One node, status Ready." },
      { do: "Write <b>app.yaml</b> with a Deployment (3 replicas) and a Service (see example).", see: "A manifest describing your app." },
      { do: "Apply it.", cmd: "kubectl apply -f app.yaml", see: "'deployment.apps/web created', 'service/web created'." },
      { do: "See what's running.", cmd: "kubectl get deploy,pods,svc", see: "Deployment web 3/3, three pods Running, a service web." },
      { do: "Read one pod's logs.", cmd: "kubectl logs deploy/web", see: "Your app's startup output." },
      { do: "Reach the service (port-forward for a quick test).", cmd: "kubectl port-forward svc/web 8080:80", see: "Your app at http://localhost:8080." }
    ],
    example: { run: false, outputLabel: "kubectl get", title: "A Deployment with 3 replicas", code: "kubectl apply -f app.yaml\nkubectl get deploy,pods,svc",
      output: "deployment.apps/web created\nservice/web created\n\nNAME                  READY   UP-TO-DATE   AVAILABLE\ndeployment.apps/web   3/3     3            3\n\nNAME                        READY   STATUS    RESTARTS\npod/web-7d9c... -abc         1/1     Running   0\npod/web-7d9c... -def         1/1     Running   0\npod/web-7d9c... -ghi         1/1     Running   0\n\nNAME          TYPE        CLUSTER-IP      PORT(S)\nservice/web   ClusterIP   10.43.0.12      80/TCP",
      note: "You declared 'I want 3 of these'; Kubernetes created three pods and a Service to reach them. You describe the desired state — K8s makes reality match it." },
    mistakes: [["kubectl: connection refused", "k3s not running / wrong kubeconfig — use sudo kubectl or set KUBECONFIG."],
      ["Pods stuck in ImagePullBackOff", "The image name/tag is wrong or not reachable from the cluster."],
      ["Creating bare pods", "Use a Deployment so pods are managed and self-healing (6.2)."],
      ["Expecting a public URL", "ClusterIP is internal; use port-forward (now) or an Ingress/LoadBalancer (later)."]],
    practice: "On k3s, deploy your app image with 3 replicas and a Service. Use kubectl to list the pods, read logs, and port-forward to reach it. Then edit the YAML to <code>replicas: 4</code>, re-apply, and watch a fourth pod appear.",
    quiz: [
      { q: "The smallest unit in Kubernetes is a…", o: ["Service", "Pod", "Node", "Volume"], a: 1, why: "One+ containers together." },
      { q: "A Deployment's job is to…", o: ["Give a stable IP", "Keep N replicas running", "Encrypt traffic", "Build images"], a: 1, why: "Manages pods." },
      { q: "A Service provides…", o: ["A build pipeline", "A stable address + load balancing", "A database", "A firewall"], a: 1, why: "Pods are ephemeral." },
      { q: "You talk to the cluster with…", o: ["docker", "kubectl", "git", "ssh only"], a: 1, why: "The K8s CLI." },
      { q: "k3s is…", o: ["A database", "A tiny full Kubernetes for learning", "A firewall", "A language"], a: 1, why: "Lightweight K8s." }
    ],
    links: [["Kubernetes — Concepts", "https://kubernetes.io/docs/concepts/"], ["k3s — Quick start", "https://docs.k3s.io/quick-start"], ["kubectl — Cheat sheet", "https://kubernetes.io/docs/reference/kubectl/cheatsheet/"]]
  });

  // 6.2 Scaling and self-healing
  LK.add("cloud", 5, 1, {
    hero: { icon: "💪", color: C.g, line: "Kill a pod and it comes back. Need more power on results day? Scale up in seconds. Kubernetes keeps reality matching your wish.",
      learn: ["Desired vs actual state", "The reconcile loop", "Self-healing (restart dead pods)", "Manual scaling", "Autoscaling (HPA)", "Rolling updates"] },
    tools: ["Kubernetes (k3s) + kubectl"],
    explain: [
      "Kubernetes is built on one powerful idea: you declare the <b>desired state</b> ('3 replicas'), and a <b>controller</b> constantly compares it with the <b>actual state</b> and fixes any difference. This is the <b>reconcile loop</b>.",
      "<b>Self-healing</b>: if a pod crashes or you delete one, the Deployment notices actual (2) &lt; desired (3) and starts a replacement — automatically. Try it: <code>kubectl delete pod &lt;name&gt;</code> and a new one appears.",
      "<b>Scaling</b> is just changing the desired number: <code>kubectl scale deploy/web --replicas=5</code> (or edit the YAML). K8s adds pods to match. Great for a results-day traffic spike.",
      "<b>Autoscaling</b> (Horizontal Pod Autoscaler) does this by itself based on load — e.g. add pods when CPU goes above 70%, remove them when it drops.",
      "<b>Rolling updates</b>: deploy a new image version and K8s replaces pods a few at a time, so the app stays up throughout — and can roll back if the new version misbehaves. The example below simulates the reconcile loop so you can see the logic."
    ],
    concepts: cards([
      ["🎯", "Desired state", "What you asked for.", "b"],
      ["📸", "Actual state", "What's really running.", "o"],
      ["🔁", "Reconcile loop", "Make actual match desired.", "g"],
      ["💚", "Self-healing", "Dead pods are replaced.", "t"],
      ["📈", "Scale", "Change the replica count.", "y"],
      ["🤖", "HPA", "Autoscale on load.", "p"],
      ["🔄", "Rolling update", "Replace pods gradually.", "r"],
      ["↩️", "Rollback", "Revert a bad version.", "k"]
    ]),
    visuals: [
      { title: "🔁 The reconcile loop", html: cycle([["🎯", "desired = 3", "b"], ["📸", "observe actual", "o"], ["➗", "difference?", "y"], ["🔧", "add/remove pods", "g"]]) },
      { title: "💚 Self-healing in action", html: flow([["🗑️", "pod crashes (actual 2)", "r"], ["👀", "controller notices < 3", "o"], ["🧊", "starts a new pod", "g"], ["✅", "back to 3", "t"]]) },
      { title: "📈 Scaling for results day", html: stats([["3", "normal replicas", "b"], ["kubectl scale --replicas=10", "before results", "o"], ["10", "handle the spike", "g"], ["back to 3", "after (or HPA auto)", "t"]]) },
      { after: "steps", title: "🎮 What will Kubernetes do?", html: game("classify", { title: "Given desired=3…", options: ["Add a pod", "Remove a pod", "Do nothing"],
        items: [["Actual is 2 (one crashed)", "Add a pod"], ["Actual is 3", "Do nothing"], ["You scaled to 5, actual is 3", "Add a pod"], ["Actual is 4 after scaling back to 3", "Remove a pod"]] }) }
    ],
    facts: ["The reconcile loop runs continuously — Kubernetes is always checking and correcting, which is why clusters are so resilient.",
      "A rolling update with readiness checks means users often don't notice a new version is being deployed.",
      "Exam-results days famously overwhelm many Indian portals — autoscaling is exactly the tool for predictable spikes."],
    terms: [["desired state", "your declaration", "🎯"], ["actual state", "reality", "📸"], ["controller", "watches & fixes", "👁️"], ["reconcile", "match actual to desired", "🔁"],
      ["self-healing", "auto-replace pods", "💚"], ["scale", "change replicas", "📈"], ["HPA", "horizontal pod autoscaler", "🤖"], ["rolling update", "gradual replace", "🔄"], ["readiness probe", "is the pod ready?", "🩺"]],
    steps: [
      { do: "With your 3-replica Deployment running, list the pods.", cmd: "kubectl get pods", see: "Three pods, all Running." },
      { do: "Delete one pod and watch.", cmd: "kubectl delete pod <one-pod-name>\nkubectl get pods", see: "The deleted pod is Terminating and a <b>new</b> one is already starting — self-healing." },
      { do: "Scale up for a spike.", cmd: "kubectl scale deploy/web --replicas=6", see: "Three more pods appear; 6/6." },
      { do: "Scale back down.", cmd: "kubectl scale deploy/web --replicas=3", see: "Extra pods terminate; back to 3/3." },
      { do: "Do a rolling update to a new image.", cmd: "kubectl set image deploy/web web=myapp:2.0\nkubectl rollout status deploy/web", see: "Pods replaced a few at a time; 'successfully rolled out'." },
      { do: "Run the Python example to see the reconcile logic behind all of this.", see: "Pods added back after crashes and scaling." }
    ],
    example: { outputLabel: "Output (verified) — the reconcile logic", title: "Simulating self-healing and scaling", code: "import itertools\ndesired = 3\ncurrent = ['pod-a', 'pod-b', 'pod-c']\nevents = ['pod-b crashed', 'scale to 5', 'pod-a crashed']\ncounter = itertools.count(4)\n\ndef reconcile(cur):\n    while len(cur) < desired:\n        cur.append(f'pod-{next(counter)}')   # start replacements\n    while len(cur) > desired:\n        cur.pop()                            # remove extras\n    return cur\n\nprint(f'start: desired={desired} current={current}')\nfor e in events:\n    if e == 'pod-b crashed': current.remove('pod-b')\n    elif e == 'pod-a crashed': current.remove('pod-a')\n    elif e.startswith('scale to'): desired = int(e.split()[-1])\n    current = reconcile(current)\n    print(f\"after '{e}': desired={desired} -> {current}\")",
      output: "start: desired=3 current=['pod-a', 'pod-b', 'pod-c']\nafter 'pod-b crashed': desired=3 -> ['pod-a', 'pod-c', 'pod-4']\nafter 'scale to 5': desired=5 -> ['pod-a', 'pod-c', 'pod-4', 'pod-5', 'pod-6']\nafter 'pod-a crashed': desired=5 -> ['pod-c', 'pod-4', 'pod-5', 'pod-6', 'pod-7']",
      note: "This is exactly how Kubernetes thinks: whenever actual ≠ desired, it adds or removes pods to match. Crashes are healed; scaling is just a new desired number." },
    mistakes: [["Deleted pod didn't come back", "You deleted the Deployment, not a pod — the Deployment is what heals pods."],
      ["Scaled but no new pods", "Not enough cluster resources, or the image can't be pulled — check describe/events."],
      ["Update took everything down", "Set readiness probes and a rolling strategy so old pods stay until new ones are ready."],
      ["Autoscaler does nothing", "HPA needs the metrics-server installed and resource requests set on the pods."]],
    practice: "Prove self-healing: delete a pod and show a replacement appears. Scale your Deployment from 3 → 8 → 3 and record the pod counts. Do a rolling update to a new image tag and run <code>kubectl rollout status</code>; then roll it back with <code>kubectl rollout undo</code>.",
    quiz: [
      { q: "Kubernetes keeps actual state matching…", o: ["The weather", "Your declared desired state", "The time", "The logs"], a: 1, why: "The reconcile loop." },
      { q: "Delete one pod of a 3-replica Deployment and…", o: ["You now have 2 forever", "K8s starts a replacement", "The app stops", "Nothing"], a: 1, why: "Self-healing." },
      { q: "To handle a results-day spike you…", o: ["Delete pods", "Scale up replicas (or autoscale)", "Turn off the Service", "Reboot"], a: 1, why: "More replicas." },
      { q: "A rolling update…", o: ["Takes the app down", "Replaces pods gradually, staying up", "Deletes data", "Is manual only"], a: 1, why: "Zero-downtime deploys." },
      { q: "HPA stands for…", o: ["High Power Amplifier", "Horizontal Pod Autoscaler", "Hyper Proxy Agent", "Host Protection API"], a: 1, why: "Autoscale on load." }
    ],
    links: [["Kubernetes — Deployments", "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"], ["Kubernetes — Horizontal Pod Autoscaling", "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"], ["Kubernetes — Rolling updates", "https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/"]]
  });

  // 6.3 ConfigMaps and Secrets
  LK.add("cloud", 5, 2, {
    hero: { icon: "🗝️", color: C.o, line: "Keep settings and passwords out of your images. ConfigMaps hold config; Secrets hold sensitive values — injected at run time.",
      learn: ["Why not bake config into images", "ConfigMaps for settings", "Secrets for passwords", "As env vars or files", "Secrets aren't encryption", "Good practice"] },
    tools: ["Kubernetes (k3s) + kubectl"],
    explain: [
      "Never bake settings or passwords into a container <b>image</b>: the same image should run in dev, test and production with different config, and images get shared (so secrets would leak).",
      "A <b>ConfigMap</b> stores non-secret settings (a database host, a feature flag, an app mode). A <b>Secret</b> stores sensitive values (passwords, API keys, tokens).",
      "You inject them into pods either as <b>environment variables</b> or as <b>files mounted</b> into the container. The app reads them at run time — the image stays generic.",
      "Important caveat: Kubernetes Secrets are only <b>base64-encoded, not encrypted</b>, by default. Treat them as 'kept separate from images and code', enable encryption-at-rest on the cluster, and limit who can read them (RBAC). For stronger needs, use a secrets manager (e.g. Vault).",
      "This reinforces the rule from the Cyber and Git lessons: <b>secrets never live in code or images</b> — they're supplied to the running app from a controlled place."
    ],
    concepts: cards([
      ["🧱", "No config in images", "Same image, different config.", "b"],
      ["🗂️", "ConfigMap", "Non-secret settings.", "t"],
      ["🗝️", "Secret", "Passwords, keys, tokens.", "r"],
      ["🔧", "As env vars", "Injected into the pod.", "o"],
      ["📄", "As files", "Mounted into the container.", "p"],
      ["⚠️", "base64 ≠ encryption", "Secrets aren't encrypted by default.", "y"],
      ["🔐", "Encrypt at rest", "Turn it on + RBAC.", "g"],
      ["🏦", "Secrets manager", "Vault for stronger needs.", "k"]
    ]),
    visuals: [
      { title: "🗂️ ConfigMap vs 🗝️ Secret", html: vs(
        { title: "ConfigMap", icon: "🗂️", color: C.t, points: ["Non-sensitive settings", "DB_HOST, APP_MODE, feature flags", "Plain text is fine", "Change without rebuilding"] },
        { title: "Secret", icon: "🗝️", color: C.r, points: ["Sensitive values", "passwords, API keys, tokens", "base64 (not encryption!)", "Restrict who can read it"] }) },
      { title: "📄 ConfigMap + Secret in YAML", html: out("config.yaml", "apiVersion: v1\nkind: ConfigMap\nmetadata: { name: app-config }\ndata:\n  DB_HOST: \"db\"\n  APP_MODE: \"production\"\n---\napiVersion: v1\nkind: Secret\nmetadata: { name: app-secrets }\ntype: Opaque\nstringData:\n  DB_PASSWORD: \"lab_secret\"   # stringData is written for you") },
      { title: "🔧 Injecting into a pod", html: layers([["envFrom: configMapRef app-config", "all settings as env vars", "t"], ["env: ... secretKeyRef app-secrets", "DB_PASSWORD from the Secret", "r"], ["volumeMount a Secret", "as files under /etc/secrets", "p"], ["App reads at run time", "image stays generic", "g"]]) },
      { after: "steps", title: "🎮 ConfigMap or Secret?", html: game("classify", { title: "Where does this value belong?", options: ["ConfigMap", "Secret"],
        items: [["DB_HOST = db", "ConfigMap"], ["DB_PASSWORD", "Secret"], ["APP_MODE = production", "ConfigMap"], ["API_KEY", "Secret"], ["FEATURE_NEW_UI = true", "ConfigMap"], ["TLS private key", "Secret"]] }) }
    ],
    facts: ["By default a Kubernetes Secret is just base64-encoded — anyone who can read it can decode it instantly, so access control matters.",
      "The same app image running with a 'dev' ConfigMap and a 'prod' ConfigMap behaves differently — no rebuild needed.",
      "Mounting secrets as files (rather than env vars) can be safer, since env vars sometimes leak into logs or crash dumps."],
    terms: [["ConfigMap", "non-secret settings", "🗂️"], ["Secret", "sensitive values", "🗝️"], ["Opaque", "generic secret type", "📦"], ["base64", "encoding, not encryption", "🔡"],
      ["envFrom", "inject all keys as env", "🔧"], ["secretKeyRef", "one secret value", "🗝️"], ["volume mount", "secret as files", "📄"], ["encryption at rest", "encrypt stored secrets", "🔐"], ["RBAC", "who can read what", "🛂"]],
    steps: [
      { do: "Create a <b>ConfigMap</b> for settings.", cmd: "kubectl create configmap app-config --from-literal=DB_HOST=db --from-literal=APP_MODE=production", see: "configmap/app-config created." },
      { do: "Create a <b>Secret</b> for the password.", cmd: "kubectl create secret generic app-secrets --from-literal=DB_PASSWORD=lab_secret", see: "secret/app-secrets created." },
      { do: "In your Deployment YAML, inject them: <code>envFrom</code> the ConfigMap and a <code>secretKeyRef</code> for DB_PASSWORD.", see: "Pods get the settings + password as env vars." },
      { do: "Apply and check inside a pod.", cmd: "kubectl apply -f app.yaml\nkubectl exec deploy/web -- printenv DB_HOST APP_MODE", see: "db and production (the password is set but don't print it in class)." },
      { do: "Show that a Secret is only base64.", cmd: "kubectl get secret app-secrets -o jsonpath='{.data.DB_PASSWORD}' | base64 -d", see: "It decodes to lab_secret — proof it isn't encrypted by default." },
      { do: "Note the hardening: enable encryption-at-rest and restrict read access (RBAC); keep secrets out of Git.", see: "A short security note for your cluster." }
    ],
    example: { run: false, outputLabel: "Injected into the pod", title: "Config and secret as env vars", code: "# in the Deployment's container spec:\nenvFrom:\n  - configMapRef: { name: app-config }\nenv:\n  - name: DB_PASSWORD\n    valueFrom:\n      secretKeyRef: { name: app-secrets, key: DB_PASSWORD }\n\n# then:\nkubectl exec deploy/web -- sh -c 'echo $DB_HOST $APP_MODE'",
      output: "db production\n\n# a Secret is only base64-encoded, not encrypted:\n$ kubectl get secret app-secrets -o jsonpath='{.data.DB_PASSWORD}' | base64 -d\nlab_secret",
      note: "The image carries no settings or passwords — they're injected at run time. And note: base64 is NOT security, so restrict who can read Secrets and enable encryption at rest." },
    mistakes: [["Passwords baked into the image", "Use a Secret and inject at run time; images get shared."],
      ["Treating Secrets as encrypted", "They're base64 by default — enable encryption at rest and limit access."],
      ["Committing the Secret YAML to Git", "Keep it out of Git (it's effectively plain text)."],
      ["Changing config means rebuilding", "No — update the ConfigMap/Secret and restart the pods."]],
    practice: "Give your app a ConfigMap (DB_HOST, APP_MODE) and a Secret (DB_PASSWORD), inject both into the Deployment, and confirm the pod sees them. Then prove a Secret is only base64-encoded, and write a 3-line note on how you'd properly protect secrets in production.",
    quiz: [
      { q: "Settings like DB_HOST belong in a…", o: ["Secret", "ConfigMap", "Dockerfile", "the image"], a: 1, why: "Non-sensitive config." },
      { q: "Passwords belong in a…", o: ["ConfigMap", "Secret", "README", "the image"], a: 1, why: "Sensitive values." },
      { q: "Kubernetes Secrets are by default…", o: ["Strongly encrypted", "Only base64-encoded", "Deleted", "Public"], a: 1, why: "Encoding ≠ encryption." },
      { q: "Config/Secrets reach the app as…", o: ["Nothing", "Env vars or mounted files", "Git commits", "Emails"], a: 1, why: "Injected at run time." },
      { q: "Why not bake config into the image?", o: ["Images are tiny", "Same image should run anywhere with different config, and secrets would leak", "It's faster", "No reason"], a: 1, why: "Portability + security." }
    ],
    links: [["Kubernetes — ConfigMaps", "https://kubernetes.io/docs/concepts/configuration/configmap/"], ["Kubernetes — Secrets", "https://kubernetes.io/docs/concepts/configuration/secret/"], ["Kubernetes — Encrypt secrets at rest", "https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/"]]
  });
})();
