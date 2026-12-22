/* Cloud · Unit 1 — Linux server administration. Permission example in 1.2 run and output copied. Server commands shown run:false. */
(function () {
  const { C, flow, cycle, vs, cheat, cards, out, game, layers, stats, tree, timeline } = LK;

  // 1.1 Install Ubuntu Server and SSH in
  LK.add("cloud", 0, 0, {
    hero: { icon: "🐧", color: C.o, line: "Almost every server in the world runs Linux with no screen. Learn to install one and manage it from the command line over SSH.",
      learn: ["Server vs desktop Linux", "Installing Ubuntu Server", "What SSH is", "Connecting with ssh", "First commands", "Updating the system"] },
    tools: ["Ubuntu Server", "VS Code + Remote SSH"],
    explain: [
      "The computers that run websites, apps and databases — <b>servers</b> — almost always run <b>Linux</b>, usually with <b>no monitor or keyboard</b>. You manage them remotely by typing commands.",
      "<b>Ubuntu Server</b> is a popular, free Linux. It installs without a desktop (less to attack, fewer resources) and is what you'll meet in most cloud and DevOps jobs.",
      "<b>SSH</b> (Secure Shell) gives you an encrypted terminal on the remote machine. From your PC: <code>ssh user@server-ip</code>, enter the password (or use a key, Lesson 1.3), and you're typing commands on the server as if you were there.",
      "The essential first commands: <code>pwd</code> (where am I), <code>ls</code> (list files), <code>cd</code> (change directory), <code>cat</code> (show a file), <code>sudo</code> (run as admin). You'll live in these.",
      "On any new server, update first: <code>sudo apt update && sudo apt upgrade</code>. Tools like <b>VS Code Remote-SSH</b> even let you edit files on the server from a nice editor."
    ],
    concepts: cards([
      ["🖥️", "Server", "A computer that provides services.", "o"],
      ["🐧", "Ubuntu Server", "Linux with no desktop.", "b"],
      ["🔑", "SSH", "Encrypted remote terminal.", "t"],
      ["⌨️", "Shell", "Where you type commands (bash).", "p"],
      ["📂", "ls / cd / pwd", "List, change, show directory.", "g"],
      ["🛡️", "sudo", "Run a command as admin.", "r"],
      ["🔄", "apt", "Install & update software.", "y"],
      ["🧑‍💻", "Remote-SSH", "Edit server files in VS Code.", "k"]
    ]),
    visuals: [
      { title: "🛣️ From zero to managing a server", html: flow([["💿", "Install Ubuntu Server", "o"], ["🌐", "Note its IP", "b"], ["🔑", "ssh user@ip", "t"], ["⌨️", "run commands", "g"], ["🔄", "apt update && upgrade", "p"]]) },
      { title: "📂 Commands you'll use constantly", html: cheat([["pwd", "print working directory (where am I)", "b"], ["ls -l", "list files with details", "o"], ["cd /var/www", "change directory", "t"], ["cat file.txt", "show a file", "g"], ["sudo <cmd>", "run as administrator", "r"], ["apt update && apt upgrade", "refresh + install updates", "y"]]) },
      { title: "⚖️ Server vs desktop Linux", html: vs(
        { title: "Server", icon: "🖥️", color: C.o, points: ["No desktop (headless)", "Managed over SSH", "Fewer packages = safer", "Runs 24×7"] },
        { title: "Desktop", icon: "🖱️", color: C.b, points: ["Graphical interface", "Keyboard + monitor", "For daily personal use", "More software installed"] }) },
      { after: "steps", title: "🎮 What does this command do?", html: game("classify", { title: "Match the command", options: ["List files", "Change directory", "Run as admin", "Update system"],
        items: [["ls -l", "List files"], ["cd /etc", "Change directory"], ["sudo systemctl restart nginx", "Run as admin"], ["sudo apt upgrade", "Update system"]] }) }
    ],
    facts: ["The majority of the world's web servers and nearly all of the top supercomputers run Linux.",
      "'Headless' just means no monitor/keyboard — the server has no 'head', you reach it over the network.",
      "SSH replaced the old Telnet (which you saw in the Cyber lab) precisely because Telnet sent passwords in clear text."],
    terms: [["Server", "provides services to clients", "🖥️"], ["Headless", "no monitor/keyboard", "🧢"], ["SSH", "secure shell", "🔑"], ["Shell/bash", "command interpreter", "⌨️"],
      ["Prompt", "where you type (user@host:~$)", "💬"], ["sudo", "superuser do", "🛡️"], ["apt", "Debian/Ubuntu package manager", "📦"], ["Distribution", "a Linux flavour", "🐧"], ["uptime", "how long it's been running", "⏱️"]],
    steps: [
      { do: "Install <b>Ubuntu Server</b> in a VM (VirtualBox) or on a spare PC. During install, enable 'OpenSSH server'.", see: "A text login prompt after reboot." },
      { do: "Find the server's IP.", cmd: "ip -br addr", see: "Something like 192.168.56.30." },
      { do: "From your PC, SSH in.", cmd: "ssh student@192.168.56.30", see: "A prompt: student@ubuntu:~$" },
      { do: "Explore: where am I, what's here, who am I.", cmd: "pwd\nls -l\nwhoami", see: "Your home directory, its files, your username." },
      { do: "Update the system.", cmd: "sudo apt update && sudo apt upgrade -y", see: "Package lists refresh; updates install." },
      { do: "(Optional) Open the server folder in <b>VS Code</b> via the Remote-SSH extension.", see: "Server files editable in VS Code." }
    ],
    example: { run: false, outputLabel: "Terminal over SSH", title: "Your first minutes on a server", code: "ssh student@192.168.56.30\n# then:\nwhoami\nhostname\nuptime\ndf -h /",
      output: "student@ubuntu:~$ whoami\nstudent\nstudent@ubuntu:~$ hostname\nubuntu\nstudent@ubuntu:~$ uptime\n 10:05:12 up 3 days,  2:14,  1 user,  load average: 0.00, 0.01, 0.05\nstudent@ubuntu:~$ df -h /\nFilesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        25G  4.1G   20G  18% /",
      note: "No desktop, just text — but this is how real servers (and most of the cloud) are run. Everything in this lab builds on these basics." },
    mistakes: [["ssh: connection refused", "Install/enable the OpenSSH server, and check the IP and that the VM is running."],
      ["Permission denied", "Wrong username/password, or you need sudo for admin tasks."],
      ["'command not found'", "Typo, or the tool isn't installed — install with sudo apt install <tool>."],
      ["Editing system files without sudo", "You'll get 'read-only' — use sudo for files outside your home."]],
    practice: "Set up an Ubuntu Server VM with SSH. Connect from your PC and: find its IP, check disk space and uptime, create a folder <code>~/projects</code>, and install a package (e.g. <code>htop</code>) then run it. Note each command in your log book.",
    quiz: [
      { q: "Most servers run…", o: ["Windows desktop", "Linux, often headless", "macOS", "Android"], a: 1, why: "Linux dominates servers." },
      { q: "SSH gives you…", o: ["A web page", "An encrypted remote terminal", "A database", "A firewall"], a: 1, why: "Secure shell." },
      { q: "Which command shows where you are?", o: ["ls", "pwd", "cd", "cat"], a: 1, why: "Print working directory." },
      { q: "To run a command as admin you use…", o: ["run", "sudo", "admin", "root()"], a: 1, why: "sudo." },
      { q: "First thing on a new server?", o: ["Install a game", "sudo apt update && upgrade", "Delete logs", "Turn off SSH"], a: 1, why: "Get updates." }
    ],
    links: [["Ubuntu Server — Tutorial", "https://ubuntu.com/tutorials/install-ubuntu-server"], ["Ubuntu — Basic command line", "https://ubuntu.com/tutorials/command-line-for-beginners"], ["VS Code — Remote SSH", "https://code.visualstudio.com/docs/remote/ssh"]]
  });

  // 1.2 Users, permissions and sudo
  LK.add("cloud", 0, 1, {
    hero: { icon: "🔐", color: C.t, line: "Who can read, write or run each file? Master Linux permissions — the rwx system behind every secure server.",
      learn: ["Users and groups", "Owner / group / others", "read, write, execute (rwx)", "Octal (644, 755)", "chmod & chown", "sudo and least privilege"] },
    tools: ["Ubuntu Server"],
    explain: [
      "Every file and folder has an <b>owner</b> (a user) and a <b>group</b>. Permissions are set separately for three audiences: the <b>owner</b>, the <b>group</b>, and <b>others</b> (everyone else).",
      "For each audience there are three permissions: <b>r</b> (read), <b>w</b> (write), <b>x</b> (execute — run a program, or enter a directory). <code>ls -l</code> shows them as a 10-character string like <code>-rw-r--r--</code>.",
      "The same thing is written as <b>octal</b>, adding r=4, w=2, x=1 per audience. So <b>644</b> = rw-r--r-- (owner rw, group r, others r) and <b>755</b> = rwxr-xr-x (owner all, others read+run). The example below converts several.",
      "You change permissions with <b>chmod</b> (<code>chmod 644 file</code>) and ownership with <b>chown</b> (<code>sudo chown alice:dev file</code>).",
      "<b>Least privilege</b>: give each user and file only the access it needs. Secrets like private keys should be <b>600</b> (owner only). Use <b>sudo</b> for admin tasks instead of logging in as root all the time."
    ],
    concepts: cards([
      ["👤", "User", "An account on the system.", "b"],
      ["👥", "Group", "A set of users.", "o"],
      ["🏠", "Owner/group/others", "Three permission audiences.", "p"],
      ["📖", "r w x", "read, write, execute.", "g", "4 2 1"],
      ["🔢", "Octal", "644, 755, 600…", "t"],
      ["🛠️", "chmod", "Change permissions.", "y"],
      ["🏷️", "chown", "Change owner/group.", "r"],
      ["🔐", "Least privilege", "Only the access needed.", "k"]
    ]),
    visuals: [
      { title: "📖 Reading -rw-r--r--", html: layers([["First char: type", "- = file, d = directory, l = link", "n"], ["Chars 2–4: owner", "rw- (read, write)", "b"], ["Chars 5–7: group", "r-- (read only)", "o"], ["Chars 8–10: others", "r-- (read only)", "t"]]) },
      { title: "🔢 Octal: add r=4, w=2, x=1", html: cheat([["7 = rwx", "read + write + execute", "g"], ["6 = rw-", "read + write", "b"], ["5 = r-x", "read + execute", "t"], ["4 = r--", "read only", "o"], ["644", "rw-r--r-- (normal file)", "p"], ["755", "rwxr-xr-x (program/dir)", "y"], ["600", "rw------- (private: keys)", "r"]]) },
      { title: "🛠️ chmod & chown", html: out("commands", "chmod 644 notes.txt      # rw-r--r--\nchmod 600 id_rsa         # rw------- (private key)\nchmod 755 deploy.sh      # make a script runnable by all\nsudo chown alice:dev app.log   # owner alice, group dev") },
      { after: "steps", title: "🎮 Octal → who can do what?", html: game("classify", { title: "What does this mode allow?", options: ["Owner only", "Owner write, others read", "Everyone read+run"],
        items: [["600", "Owner only"], ["644", "Owner write, others read"], ["755", "Everyone read+run"], ["700", "Owner only"]] }) }
    ],
    facts: ["A private SSH key with permissions looser than 600 is refused by ssh — security built into the tool.",
      "The 'x' permission on a directory means you may enter it (cd into it), not run it.",
      "Running everything as root is the classic beginner mistake — sudo for specific tasks is far safer."],
    terms: [["User", "an account", "👤"], ["Group", "set of users", "👥"], ["Owner", "the file's user", "🏠"], ["rwx", "read/write/execute", "📖"],
      ["Octal", "numeric permissions", "🔢"], ["chmod", "change mode", "🛠️"], ["chown", "change owner", "🏷️"], ["root", "the admin user", "👑"], ["least privilege", "minimum needed access", "🔐"]],
    steps: [
      { do: "On the server, make a file and look at its permissions.", cmd: "touch notes.txt\nls -l notes.txt", see: "Something like -rw-r--r-- 1 student student ... notes.txt" },
      { do: "Make it private to you, then check.", cmd: "chmod 600 notes.txt\nls -l notes.txt", see: "-rw------- (only you can read/write)." },
      { do: "Make a script runnable.", cmd: "echo 'echo hello' > run.sh\nchmod 755 run.sh\n./run.sh", see: "It prints 'hello' (now executable)." },
      { do: "Create a user and a group (admin task).", cmd: "sudo adduser alice\nsudo groupadd dev\nsudo usermod -aG dev alice", see: "alice created and added to group dev." },
      { do: "Change ownership of a file.", cmd: "sudo chown alice:dev notes.txt\nls -l notes.txt", see: "Owner alice, group dev." },
      { do: "Run the Python example to convert octal modes to rwx.", see: "644 → rw-r--r--, 755 → rwxr-xr-x, etc." }
    ],
    example: { outputLabel: "Output (verified)", title: "Octal permissions → rwx", code: "def symbolic(octal):\n    bits = ['---','--x','-w-','-wx','r--','r-x','rw-','rwx']   # index = 4r+2w+1x\n    return ''.join(bits[int(d)] for d in f'{octal:03o}')\n\nfor mode in (0o644, 0o600, 0o755, 0o700, 0o640):\n    print(f'chmod {mode:03o}  ->  {symbolic(mode)}')",
      output: "chmod 644  ->  rw-r--r--\nchmod 600  ->  rw-------\nchmod 755  ->  rwxr-xr-x\nchmod 700  ->  rwx------\nchmod 640  ->  rw-r-----",
      note: "Each octal digit is one audience (owner, group, others), and each digit = 4·r + 2·w + 1·x. 600 keeps a file truly private — exactly what SSH keys need." },
    mistakes: [["Permission denied running a script", "Add execute: chmod +x script.sh (or 755)."],
      ["SSH refuses your key", "The private key must be 600 — chmod 600 id_rsa."],
      ["chmod 777 'to fix it'", "777 lets everyone write — a security hole. Give only what's needed."],
      ["Editing a root-owned file", "Use sudo, or chown it to your user if appropriate."]],
    practice: "On the server, create <code>secret.txt</code> (make it 600), a shared <code>team/</code> directory owned by group <code>dev</code> (755), and a script <code>deploy.sh</code> (755). Verify each with <code>ls -l</code>, and explain in one line why a private key must be 600.",
    quiz: [
      { q: "In -rw-r--r--, the group can…", o: ["read and write", "read only", "nothing", "execute"], a: 1, why: "Chars 5–7 are r--." },
      { q: "Octal 755 means…", o: ["rw-r--r--", "rwxr-xr-x", "rwx------", "r--r--r--"], a: 1, why: "7=rwx, 5=r-x, 5=r-x." },
      { q: "A private SSH key should be…", o: ["777", "644", "600", "755"], a: 2, why: "Owner-only rw." },
      { q: "x on a directory means…", o: ["run it", "enter it (cd)", "delete it", "nothing"], a: 1, why: "Traverse the directory." },
      { q: "'Least privilege' means…", o: ["Give everyone 777", "Give only the access needed", "Always use root", "No permissions at all"], a: 1, why: "Minimise access." }
    ],
    links: [["Ubuntu — File permissions", "https://ubuntu.com/server/docs/security-introduction"], ["Linux Handbook — chmod explained", "https://linuxhandbook.com/chmod-command/"], ["DigitalOcean — Linux permissions basics", "https://www.digitalocean.com/community/tutorials/an-introduction-to-linux-permissions"]]
  });

  // 1.3 Secure the server
  LK.add("cloud", 0, 2, {
    hero: { icon: "🛡️", color: C.r, line: "A server on the internet is attacked within minutes. Lock it down: SSH keys, a firewall, and automatic updates.",
      learn: ["Why servers get attacked", "SSH keys vs passwords", "Disabling password login", "The UFW firewall", "fail2ban", "Automatic security updates"] },
    tools: ["Ubuntu Server", "ufw (Ubuntu firewall)"],
    explain: [
      "Put a server on the public internet and bots start trying to log in <b>within minutes</b>, guessing common passwords. Basic hardening stops almost all of it.",
      "The biggest win is <b>SSH keys</b> instead of passwords. You make a key pair (<code>ssh-keygen</code>), copy the <b>public</b> key to the server (<code>ssh-copy-id</code>), and keep the <b>private</b> key safe (permissions 600, Lesson 1.2). Then you <b>disable password login</b> entirely — no password to guess.",
      "Turn on a <b>firewall</b> with <b>UFW</b>: default deny incoming, then allow only what you need (<code>ufw allow OpenSSH</code>, <code>ufw allow 80,443</code>). Everything else is blocked.",
      "<b>fail2ban</b> watches the logs and temporarily bans IPs that fail to log in too many times — it stops brute-force attempts automatically.",
      "Finally, keep it patched: enable <b>unattended-upgrades</b> so security updates install themselves. SSH keys + firewall + auto-updates + fail2ban covers the basics for any small server."
    ],
    concepts: cards([
      ["🤖", "Bots", "Attack new servers in minutes.", "r"],
      ["🔑", "SSH key pair", "Public (server) + private (you).", "g"],
      ["🚫", "No password login", "Disable it — nothing to guess.", "o"],
      ["🧱", "UFW firewall", "Deny all, allow only needed.", "b"],
      ["⛔", "fail2ban", "Bans repeat offenders.", "p"],
      ["🔄", "Auto-updates", "unattended-upgrades.", "y"],
      ["🔐", "Key perms 600", "Protect the private key.", "t"],
      ["🛡️", "Defence in depth", "Layers of protection.", "k"]
    ]),
    visuals: [
      { title: "🔑 Password vs key login", html: vs(
        { title: "Password", icon: "⌨️", color: C.r, points: ["Guessable / brute-forceable", "Bots try millions", "Reused across sites", "Weak on its own"] },
        { title: "SSH key", icon: "🔑", color: C.g, points: ["Huge, uncrackable key", "Private key stays with you", "No password to steal", "Disable passwords entirely"] }) },
      { title: "🧱 A minimal UFW policy", html: cheat([["ufw default deny incoming", "block everything inbound", "r"], ["ufw default allow outgoing", "the server can reach out", "g"], ["ufw allow OpenSSH", "so you can still log in!", "o"], ["ufw allow 80,443/tcp", "web traffic", "b"], ["ufw enable", "turn it on", "y"]]) },
      { title: "🛡️ Hardening checklist", html: flow([["🔑", "SSH keys only", "g"], ["🚫", "disable password login", "o"], ["🧱", "enable UFW", "b"], ["⛔", "install fail2ban", "p"], ["🔄", "auto security updates", "y"]]) },
      { after: "steps", title: "🎮 Helps security?", html: game("classify", { title: "Hardening or hole?", options: ["Hardening", "Hole"],
        items: [["SSH keys, password login off", "Hardening"], ["ufw default deny incoming", "Hardening"], ["Allowing root login with password", "Hole"], ["fail2ban banning brute-force IPs", "Hardening"], ["Opening every port 'to be safe'", "Hole"], ["Automatic security updates", "Hardening"]] }) }
    ],
    facts: ["Honeypot servers often record thousands of login attempts a day, mostly bots trying 'root/123456' and similar.",
      "Once you use SSH keys and disable passwords, password brute-force attacks simply can't work — there's nothing to guess.",
      "UFW ('Uncomplicated Firewall') is a friendly front-end to the powerful iptables/nftables underneath."],
    terms: [["Hardening", "making a server secure", "🛡️"], ["Key pair", "public + private keys", "🔑"], ["ssh-keygen", "make a key pair", "🗝️"], ["authorized_keys", "allowed public keys on the server", "📄"],
      ["UFW", "uncomplicated firewall", "🧱"], ["default deny", "block unless allowed", "🚫"], ["fail2ban", "auto-ban brute force", "⛔"], ["unattended-upgrades", "auto security patches", "🔄"], ["brute force", "guessing many passwords", "🔨"]],
    steps: [
      { do: "On your PC, make an SSH key pair (if you don't have one).", cmd: "ssh-keygen -t ed25519 -C 'you@college'", see: "A private key (id_ed25519) and public key (id_ed25519.pub)." },
      { do: "Copy the PUBLIC key to the server, then log in with the key.", cmd: "ssh-copy-id student@192.168.56.30\nssh student@192.168.56.30", see: "You log in without typing a password." },
      { do: "Turn on the firewall, allowing SSH and web first.", cmd: "sudo ufw default deny incoming\nsudo ufw allow OpenSSH\nsudo ufw allow 80,443/tcp\nsudo ufw enable", see: "'Firewall is active and enabled on system startup'." },
      { do: "Disable password login (only after keys work!). Edit SSH config and restart.", cmd: "sudo sed -i 's/^#\\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config\nsudo systemctl restart ssh", see: "Password logins now refused; keys still work." },
      { do: "Install fail2ban.", cmd: "sudo apt install -y fail2ban", see: "It starts watching for brute-force attempts." },
      { do: "Enable automatic security updates.", cmd: "sudo apt install -y unattended-upgrades\nsudo dpkg-reconfigure --priority=low unattended-upgrades", see: "Security updates will install automatically." }
    ],
    example: { run: false, outputLabel: "ufw status after setup", title: "A locked-down firewall", code: "sudo ufw status verbose",
      output: "Status: active\nDefault: deny (incoming), allow (outgoing), disabled (routed)\n\nTo                         Action      From\n--                         ------      ----\nOpenSSH                    ALLOW IN    Anywhere\n80,443/tcp                 ALLOW IN    Anywhere\nOpenSSH (v6)               ALLOW IN    Anywhere (v6)\n80,443/tcp (v6)            ALLOW IN    Anywhere (v6)",
      note: "Everything inbound is denied except SSH and web. Combined with key-only login, fail2ban and auto-updates, this stops the vast majority of attacks." },
    mistakes: [["Locked yourself out", "Always keep an SSH session open and test key login BEFORE disabling passwords; allow OpenSSH in UFW first."],
      ["UFW blocked SSH", "Run ufw allow OpenSSH before ufw enable."],
      ["Private key shared or world-readable", "Keep it on your machine only, permissions 600."],
      ["Disabling passwords before keys work", "Confirm key login works first — or you can't get back in."]],
    practice: "Harden your Ubuntu VM: set up SSH key login, enable UFW (SSH + web only), install fail2ban, and turn on automatic security updates. Prove password login is refused while your key still works. Write a 5-line 'server hardening' checklist for the department.",
    quiz: [
      { q: "The biggest SSH security win is…", o: ["A longer password", "Keys instead of passwords (then disable passwords)", "Changing the hostname", "Turning off the firewall"], a: 1, why: "Nothing to guess." },
      { q: "Before 'ufw enable' you must…", o: ["Reboot", "allow OpenSSH", "Disable SSH", "Delete logs"], a: 1, why: "Or you lock yourself out." },
      { q: "fail2ban does what?", o: ["Encrypts files", "Bans IPs after repeated failed logins", "Updates the OS", "Opens ports"], a: 1, why: "Stops brute force." },
      { q: "A private SSH key must be kept…", o: ["On the server for everyone", "On your machine, permissions 600", "On GitHub", "In the firewall"], a: 1, why: "Private and protected." },
      { q: "Automatic security updates come from…", o: ["fail2ban", "unattended-upgrades", "ufw", "ssh-keygen"], a: 1, why: "Auto-patching." }
    ],
    links: [["Ubuntu — OpenSSH server & keys", "https://ubuntu.com/server/docs/service-openssh"], ["Ubuntu — UFW firewall", "https://ubuntu.com/server/docs/security-firewall"], ["DigitalOcean — Initial server setup hardening", "https://www.digitalocean.com/community/tutorials/initial-server-setup-with-ubuntu-22-04"]]
  });
})();
