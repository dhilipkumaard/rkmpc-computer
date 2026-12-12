/* Networking Fundamentals — interview questions with simple answers and examples */
window.NET_QA = [
{ id: "basics", icon: "🌐", title: "1. Network basics", items: [
  { q: "What is a computer network?", a: "Two or more devices connected together to share data and resources like files, printers and internet.", eg: "Your college computer lab — all PCs share one printer and one internet line." },
  { q: "What are LAN, MAN and WAN?", a: "LAN (Local Area Network) covers a small area like one building. MAN (Metropolitan) covers a city. WAN (Wide Area) covers countries — the internet is the biggest WAN.", eg: "LAN = college lab. MAN = a cable TV network in Chennai. WAN = a bank connecting all its branches in India." },
  { q: "What are PAN and WLAN?", a: "PAN (Personal Area Network) is very small, around one person — like Bluetooth. WLAN is a wireless LAN — Wi-Fi.", eg: "Phone connected to Bluetooth earbuds = PAN." },
  { q: "What is a topology? Name the types.", a: "Topology is the layout of how devices are connected. Types: Bus, Star, Ring, Mesh, Tree and Hybrid. Star is most common today — all devices connect to a central switch.", eg: "Star = all lab PCs connected to one switch. If one cable breaks, only that PC is affected." },
  { q: "What is bandwidth?", a: "The maximum amount of data that can be sent per second, measured in bps (Mbps, Gbps).", eg: "A 100 Mbps broadband plan." },
  { q: "Bandwidth vs throughput vs latency?", a: "Bandwidth is the maximum capacity. Throughput is the actual speed you get. Latency is the delay for data to travel, measured in milliseconds.", eg: "Road width = bandwidth, cars actually passing = throughput, travel time = latency." },
  { q: "What is a protocol?", a: "A set of rules for how devices communicate.", eg: "HTTP for web pages, SMTP for sending email, DNS for names." },
  { q: "Client vs server?", a: "A client requests a service; a server provides it.", eg: "Your browser (client) asks google.com (server) for a page." },
  { q: "Peer-to-peer vs client-server network?", a: "In peer-to-peer, every computer is equal and shares directly. In client-server, central servers provide services to clients — easier to manage and secure.", eg: "Torrent = peer-to-peer. College ERP = client-server." }
]},
{ id: "models", icon: "🧱", title: "2. OSI & TCP/IP models", diagram: "osi", items: [
  { q: "What is the OSI model?", a: "A 7-layer model that explains how data travels in a network: Physical, Data Link, Network, Transport, Session, Presentation, Application.", eg: "Memory trick (1 → 7): “Please Do Not Throw Sausage Pizza Away”." },
  { q: "What is the TCP/IP model?", a: "The practical 4-layer model used on the internet: Network Access (Link), Internet, Transport, Application.", eg: "OSI layers 5, 6, 7 are combined into Application; layers 1 and 2 into Network Access." },
  { q: "Which devices work at which layer?", a: "Hub — Layer 1. Switch and bridge — Layer 2. Router — Layer 3. Firewall — Layers 3–4 (NGFW up to 7). Proxy / WAF — Layer 7." },
  { q: "What is the data called at each layer?", a: "Layer 4: segment (TCP) or datagram (UDP). Layer 3: packet. Layer 2: frame. Layer 1: bits." },
  { q: "What is encapsulation?", a: "Each layer adds its own header to the data as it goes down the layers. At the receiver, headers are removed going up (de-encapsulation).", eg: "Like putting a letter in an envelope, then in a courier bag, then in a box — each with its own label." },
  { q: "At which layer do IP addresses and MAC addresses work?", a: "IP addresses work at Layer 3 (Network). MAC addresses work at Layer 2 (Data Link)." }
]},
{ id: "ip", icon: "🔢", title: "3. IP addressing & subnetting", items: [
  { q: "What is an IP address?", a: "A logical address that identifies a device on a network. IPv4 is 32 bits written as four numbers 0–255.", eg: "192.168.1.10" },
  { q: "IPv4 vs IPv6?", a: "IPv4 is 32-bit (about 4.3 billion addresses), written in decimal. IPv6 is 128-bit (huge number of addresses), written in hexadecimal with colons. IPv6 was created because IPv4 addresses ran out.", eg: "IPv6: 2001:db8::1" },
  { q: "What are the IPv4 classes?", a: "Class A: 1–126 (default /8). Class B: 128–191 (/16). Class C: 192–223 (/24). Class D: 224–239 (multicast). Class E: 240–255 (experimental). 127.x.x.x is loopback.", eg: "Today classless (CIDR) is used, but classes are still asked in interviews." },
  { q: "What are private IP addresses?", a: "Addresses used inside organisations, not routed on the internet: 10.0.0.0/8, 172.16.0.0 – 172.31.255.255 (/12), 192.168.0.0/16. NAT converts them to a public IP.", eg: "Your home Wi-Fi gives 192.168.1.x to your phone." },
  { q: "What is 127.0.0.1?", a: "The loopback address — it means “this computer itself”. Used to test the network stack.", eg: "ping 127.0.0.1" },
  { q: "What is 169.254.x.x?", a: "APIPA — Automatic Private IP Addressing. Windows gives itself this address when it cannot reach a DHCP server. It means a DHCP problem." },
  { q: "What is a subnet mask?", a: "It tells which part of the IP is the network and which part is the host. 255.255.255.0 (/24) means the first 3 numbers are network.", eg: "In 192.168.1.10/24, network = 192.168.1.0, host = .10" },
  { q: "What is CIDR notation?", a: "A short way to write the subnet mask using the number of network bits after a slash.", eg: "/24 = 255.255.255.0, /16 = 255.255.0.0" },
  { q: "How many usable hosts in a /24, /26, /30?", a: "Formula: 2^(32 − prefix) − 2. /24 = 254. /26 = 62. /30 = 2 (used for point-to-point links).", eg: "We subtract 2 for the network address and the broadcast address." },
  { q: "What are network address and broadcast address?", a: "The network address is the first address (identifies the network). The broadcast address is the last address (sends to all hosts in that network). Neither is given to a device.", eg: "For 192.168.1.0/24: network 192.168.1.0, broadcast 192.168.1.255." },
  { q: "What is a default gateway?", a: "The router address a device sends traffic to when the destination is outside its own network.", eg: "Usually 192.168.1.1 on home routers." },
  { q: "Public vs private IP?", a: "A public IP is unique on the internet and given by the ISP. A private IP is used inside a network and can repeat in different organisations." },
  { q: "Static vs dynamic IP?", a: "A static IP is set manually and does not change — used for servers and printers. A dynamic IP is given by DHCP and can change — used for laptops and phones." }
]},
{ id: "subnet", icon: "🧮", title: "4. Subnetting cheat table", table: true, items: [] },
{ id: "protocols", icon: "📦", title: "5. TCP, UDP & protocols", diagram: "handshake", items: [
  { q: "TCP vs UDP?", a: "TCP is connection-oriented and reliable (handshake, acknowledgements, correct order). UDP is connectionless and fast but does not guarantee delivery.", eg: "TCP = Speed Post with acknowledgement. UDP = railway station announcement." },
  { q: "Explain the TCP three-way handshake.", a: "SYN → SYN-ACK → ACK. The client asks to connect, the server agrees and asks back, the client confirms." },
  { q: "How is a TCP connection closed?", a: "With a four-way process: FIN → ACK → FIN → ACK. RST closes it suddenly." },
  { q: "What is ICMP?", a: "Internet Control Message Protocol — used for error and diagnostic messages. Ping and traceroute use it. It has no port number.", eg: "“Destination unreachable” and “Request timed out” are ICMP messages." },
  { q: "What is HTTP vs HTTPS?", a: "HTTP sends web data in plain text on port 80. HTTPS adds TLS encryption on port 443, so data cannot be read on the way." },
  { q: "FTP vs SFTP vs TFTP?", a: "FTP transfers files in plain text (ports 20/21). SFTP is secure file transfer over SSH (port 22). TFTP is a very simple file transfer over UDP 69, with no login — used for network device configs." },
  { q: "SSH vs Telnet?", a: "Both give remote command-line access. Telnet (port 23) sends everything in plain text, including passwords. SSH (port 22) encrypts everything. Always use SSH." },
  { q: "SMTP, POP3 and IMAP?", a: "SMTP (25/587) sends email. POP3 (110) downloads email and usually removes it from the server. IMAP (143) keeps email on the server and syncs across devices." },
  { q: "What is SNMP?", a: "Simple Network Management Protocol — monitors and manages network devices. Polling on UDP 161, traps on UDP 162. SNMPv3 is secure." },
  { q: "What is NTP and why is it important?", a: "Network Time Protocol (UDP 123) keeps clocks in sync. Correct time is essential for logs, Kerberos login and investigations." }
]},
{ id: "services", icon: "🧭", title: "6. DNS, DHCP, ARP & NAT", diagram: "dns", items: [
  { q: "What is DNS?", a: "Domain Name System — converts names like google.com into IP addresses. Uses port 53.", eg: "Like the contacts app on your phone: you tap a name, it dials the number." },
  { q: "Name common DNS record types.", a: "A (name → IPv4), AAAA (name → IPv6), CNAME (alias), MX (mail server), NS (name server), PTR (IP → name, reverse lookup), TXT (text — used for SPF, verification)." },
  { q: "What is DHCP? Explain DORA.", a: "Dynamic Host Configuration Protocol automatically gives IP address, subnet mask, gateway and DNS. Steps: Discover, Offer, Request, Acknowledge (DORA). Uses UDP 67 (server) and 68 (client).", eg: "Your phone joins college Wi-Fi and gets an IP without you typing anything." },
  { q: "What is ARP?", a: "Address Resolution Protocol — finds the MAC address for a known IP address inside a LAN.", eg: "“Who has 192.168.1.1? Tell me your MAC.”" },
  { q: "What is ARP spoofing?", a: "An attacker sends fake ARP replies saying “I am the gateway”, so victims' traffic goes through the attacker — a man-in-the-middle attack." },
  { q: "What is NAT?", a: "Network Address Translation — changes private IPs to a public IP when going to the internet. Lets many devices share one public IP.", eg: "All 60 PCs in the lab browse the internet using the college's one public IP." },
  { q: "What is PAT?", a: "Port Address Translation (NAT overload) — many private IPs share one public IP, separated by different port numbers. This is what home routers do." },
  { q: "What is a MAC address?", a: "A 48-bit physical address burned into the network card, written in hexadecimal.", eg: "00:1A:2B:3C:4D:5E. The first half identifies the manufacturer." }
]},
{ id: "devices", icon: "🔌", title: "7. Network devices", items: [
  { q: "Hub vs switch vs router?", a: "A hub sends data to all ports (Layer 1, old). A switch sends data only to the correct port using MAC addresses (Layer 2). A router connects different networks using IP addresses (Layer 3).", eg: "Hub = shouting in a classroom. Switch = passing a note to one student. Router = sending a letter to another college." },
  { q: "What is a modem?", a: "It converts signals between your ISP's line (fibre, DSL, cable) and your network. Today many home devices are modem + router + Wi-Fi in one box." },
  { q: "What is an access point?", a: "A device that provides Wi-Fi so wireless devices can join the wired network." },
  { q: "What is a Layer 3 switch?", a: "A switch that can also route between VLANs using IP addresses — faster than a router inside a campus." },
  { q: "What is a firewall?", a: "A device or software that allows or blocks traffic based on rules (IP, port, protocol, application)." },
  { q: "What is a load balancer?", a: "It spreads incoming traffic across many servers so no single server is overloaded.", eg: "Exam result websites use load balancers on result day." },
  { q: "What is a proxy server?", a: "A server that sits between users and the internet, forwarding requests. Used for filtering, caching and logging.", eg: "College proxy that blocks some websites." }
]},
{ id: "switching", icon: "🔀", title: "8. Switching, VLAN & routing", items: [
  { q: "What is a VLAN?", a: "A Virtual LAN splits one physical switch into separate logical networks. Devices in different VLANs cannot talk without a router.", eg: "Students' VLAN and Staff VLAN on the same switch — students cannot reach staff PCs." },
  { q: "Access port vs trunk port?", a: "An access port carries one VLAN (to a PC). A trunk port carries many VLANs between switches, using tags (802.1Q)." },
  { q: "What is STP?", a: "Spanning Tree Protocol prevents loops when switches are connected with extra (backup) links. Loops can cause a broadcast storm that stops the network." },
  { q: "What is routing?", a: "Choosing the path for packets to reach another network. Routers use a routing table." },
  { q: "Static vs dynamic routing?", a: "Static routes are typed manually by the admin. Dynamic routing protocols (OSPF, EIGRP, BGP, RIP) learn routes automatically and adjust to failures." },
  { q: "What is BGP?", a: "Border Gateway Protocol — the routing protocol that connects different organisations' networks on the internet. A BGP mistake caused the big Facebook outage in 2021." },
  { q: "What is a broadcast domain vs collision domain?", a: "A broadcast domain is the area that receives a broadcast — separated by routers (and VLANs). A collision domain is where packets can collide — each switch port is its own collision domain." }
]},
{ id: "wireless", icon: "📶", title: "9. Wireless & security", items: [
  { q: "What is SSID?", a: "The name of a Wi-Fi network.", eg: "“RKM-Students”" },
  { q: "WEP vs WPA2 vs WPA3?", a: "WEP is old and broken. WPA2 (with AES) is widely used. WPA3 is the newest and most secure. Always choose WPA2 or WPA3." },
  { q: "2.4 GHz vs 5 GHz Wi-Fi?", a: "2.4 GHz reaches farther but is slower and more crowded. 5 GHz is faster but has shorter range." },
  { q: "What is a rogue access point / evil twin?", a: "A fake Wi-Fi hotspot with a real-looking name, set up by an attacker to capture traffic.", eg: "“Airport_Free_WiFi” created by a hacker." },
  { q: "What is port security on a switch?", a: "A switch feature that allows only known MAC addresses on a port and shuts the port if an unknown device connects." },
  { q: "What is 802.1X?", a: "Port-based network access control — a device must log in (often with a username/certificate via a RADIUS server) before it gets network access." }
]},
{ id: "commands", icon: "⌨️", title: "10. Troubleshooting & commands", items: [
  { q: "What does ping do?", a: "Sends ICMP echo requests to check if a host is reachable and shows the round-trip time.", eg: "ping 8.8.8.8" },
  { q: "What does traceroute / tracert do?", a: "Shows each router (hop) on the way to a destination — useful to find where the connection stops.", eg: "tracert google.com (Windows), traceroute google.com (Linux)" },
  { q: "How do you see your IP settings?", a: "Windows: ipconfig /all. Linux: ip a (or ifconfig). Shows IP, subnet mask, gateway, DNS and MAC." },
  { q: "How do you check DNS?", a: "nslookup google.com or dig google.com. To clear the Windows DNS cache: ipconfig /flushdns." },
  { q: "How do you check open connections and ports?", a: "Windows: netstat -ano. Linux: ss -tulpn. Shows local/remote addresses, ports and process IDs." },
  { q: "How do you renew a DHCP address on Windows?", a: "ipconfig /release then ipconfig /renew." },
  { q: "A user says “internet not working”. Steps?", a: "Check cable/Wi-Fi → ipconfig (valid IP? 169.254 = DHCP problem) → ping gateway → ping 8.8.8.8 → ping google.com / nslookup (DNS) → tracert → escalate to ISP if their link is down." },
  { q: "Ping by IP works but by name fails. Why?", a: "DNS problem — the name cannot be converted to an IP. Check the DNS server settings." },
  { q: "What does “Request timed out” mean?", a: "No reply came back. The host may be off, unreachable, or a firewall may be blocking ICMP." },
  { q: "What is packet loss and how do you check it?", a: "Packets that never reach the destination. Check with continuous ping (ping -t on Windows) or pathping, and look at monitoring graphs." }
]},
{ id: "netsec", icon: "🛡️", title: "11. Network security questions", items: [
  { q: "What is a DMZ?", a: "A separate zone between the internet and the internal LAN for public servers like the website and mail server." },
  { q: "What is a VPN?", a: "An encrypted tunnel over the internet to connect securely — site-to-site (branch to head office) or remote-access (employee from home)." },
  { q: "What is IDS vs IPS?", a: "IDS detects and alerts on attacks. IPS sits inline and blocks them." },
  { q: "What is a port scan and how do you detect it?", a: "Checking many ports on a host to find open services. Detected when one source IP connects to many ports or hosts in a short time in firewall logs." },
  { q: "What is a DoS vs DDoS attack?", a: "DoS comes from one source; DDoS comes from many sources (a botnet). Both try to make a service unavailable." },
  { q: "Why should Telnet, FTP and HTTP be avoided?", a: "They send data, including passwords, in plain text. Use SSH, SFTP and HTTPS instead." },
  { q: "What is network segmentation?", a: "Dividing the network into smaller zones (VLANs, subnets) so an attacker in one zone cannot easily reach others.", eg: "Keeping CCTV cameras in a separate VLAN from the accounts department." }
]}
];
