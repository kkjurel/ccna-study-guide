// CCNA Zero to Hero - COMPLETE EXPANDED Educational Curriculum v2.0
// Deep Hinglish Content | Story-Based | Interactive Cards | Exam Traps | Interview Prep

const CCNA_CURRICULUM = [
  // ========================================================================
  // TOPIC 1: NETWORKING BASICS — DEEP EXPANSION
  // ========================================================================
  {
    id: "basics",
    title: "1. Networking Basics",
    subtitle: "Data Communication & Modes",
    difficulty: "Beginner",
    xpReward: 100,
    labId: "packet-journey",
    subtopics: [
      {
        id: "what-is-network",
        title: "1.1 What is a Network? — Origin Story",
        cards: [
          {
            title: "🌐 Network Ka Janm — The Origin Story",
            hinglish: "Socho 1969 ka time. America Cold War se dara hua tha. Military ne socha — agar ek hi central computer bomb se destroy ho gaya to saari information khatam? Solution nikala: Ek aisi network banao jo multiple routes se data bhej sake. Is project ka naam tha <b>ARPANET</b> — yahi aaj ka internet ban gaya!",
            english: "ARPANET (Advanced Research Projects Agency Network) was the first operational packet-switching network and predecessor of the internet, created in 1969.",
            analogy: "<b>City Roads Analogy:</b> Ek hi highway hogi to jam se sab ruk jayenge. Multiple roads (network routes) honge to traffic alternate paths se chal sakti hai — exactly yahi packet routing karta hai!"
          },
          {
            title: "🤔 What Exactly is a Network?",
            hinglish: "Jab <b>2 ya 2 se zyada devices ek doosre se communicate kar sakein</b> — files share karein, internet use karein, printer share karein — to us group ko <b>Network</b> kehte hain. Chhota ho ya bada, concept ek hi hai: devices ko connect karo, resources share karo!",
            english: "A network is a collection of interconnected computing devices that communicate to share resources, data, and services.",
            analogy: "<b>Gossip Network:</b> School mein friend group socho — ek ke paas khabar aai, sab tak pahunch jaati hai. Computers bhi bilkul aise hi binary (0s & 1s) language mein 'gossip' karte hain!"
          },
          {
            title: "📊 Network ke 5 Core Components",
            hinglish: "Kisi bhi data communication ke liye precisely <b>5 cheezein</b> zaroori hain:<br>1. <b>Message</b> — Jo bheja ja raha hai (text, photo, video)<br>2. <b>Sender</b> — Bhejne wala device<br>3. <b>Receiver</b> — Receive karne wala device<br>4. <b>Medium</b> — Rasta (cable ya wireless)<br>5. <b>Protocol</b> — Rules jo communication control karte hain",
            english: "The five components of data communication: Message, Sender, Receiver, Medium, and Protocol.",
            analogy: "<b>Speed Post Analogy:</b> Letter (Message) + Aap (Sender) + Dost (Receiver) + Road/Van (Medium) + Post Office Rules (Protocol). Ek bhi missing hua to delivery fail!"
          },
          {
            title: "🏠 Real-Life Network Examples — Hamare Ghar Mein!",
            hinglish: "Networks sirf data centers mein nahi hote! Aapke ghar mein:<br>• <b>WiFi Router</b> → Mobile, Laptop, Smart TV — sab connect hain<br>• <b>Bluetooth</b> → Phone se Earbuds ka network<br>• <b>Smart Home</b> → AC, Bulb, Camera — IoT network<br>• <b>Bank ATM</b> → Bank server se real-time connected<br>Har jagah network hai, bas dikhta nahi!",
            english: "Networks are everywhere — home WiFi, Bluetooth, cellular networks, ATM banking networks, and IoT smart devices.",
            analogy: "<b>Electricity Grid Analogy:</b> Bijli ka network socho — power station se lines nikaali, har ghar mein plug point hai. Data network bhi exactly aisa hai, bas current ki jagah data packets flow karte hain!"
          },
          {
            title: "🔍 Did You Know? — Network Facts Jo Jaw Drop Kar Den",
            hinglish: "• Internet par <b>5 billion+ users</b> hain! Poori duniya ki 60%+ population!<br>• Har second mein approximately <b>8 lakh emails</b> bheje jaate hain<br>• Google ka data center itna bada hai ki uski electricity ek chote sheher ke barabar hai<br>• Samundar ke neeche <b>submarine cables</b> se 99% international internet traffic chalta hai — satellites se nahi!<br>• Aapka WhatsApp message technically <b>17+ routers</b> se pass hota hai!",
            english: "Fun networking facts: 5B+ internet users, undersea fiber cables carry 99% global traffic, and emails travel through dozens of routers.",
            analogy: "<b>Iceberg Analogy:</b> Jo internet aap dekhte ho (websites, apps) wo surface ka 4% hai. Deep web aur infrastructure iceberg ki tarah neeche chhupi hui hai!"
          }
        ]
      },
      {
        id: "network-types",
        title: "1.2 PAN / LAN / MAN / WAN — Network Types",
        cards: [
          {
            title: "📱 PAN — Personal Area Network",
            hinglish: "<b>PAN (Personal Area Network)</b> sabse chhota network type hai — sirf aapke personal devices ke liye! Range: <b>1-10 meter</b>.<br><br>Examples:<br>• Phone se Earbuds (Bluetooth)<br>• Laptop se Mouse (Wireless USB)<br>• Smartwatch se Phone sync<br>• Infra-red TV remote<br><br>Technology: Bluetooth, ZigBee, Infrared",
            english: "A PAN (Personal Area Network) connects personal devices within a very short range, typically using Bluetooth or infrared technology.",
            analogy: "<b>Pocket Network:</b> Jaise aapki pocket mein jo cheezein hain (phone, wallet, earbuds) — ye sab 'personal area' mein hain. PAN literally aapke personal bubble ka network hai!"
          },
          {
            title: "🏢 LAN — Local Area Network (Sabse Important!)",
            hinglish: "<b>LAN (Local Area Network)</b> CCNA ka core topic hai! Ek building ya campus ke andar ka network.<br><br>• Range: <b>100 meter to 1 km</b><br>• Speed: <b>100 Mbps to 10 Gbps</b><br>• Technology: Ethernet cables, WiFi<br>• Devices: Switch, Router, Access Point<br><br>Examples:<br>• Aapka ghar ka WiFi network<br>• School/College computer lab<br>• Office ka internal network",
            english: "A LAN (Local Area Network) covers a limited geographic area like a building or campus, typically using Ethernet or WiFi technology.",
            analogy: "<b>Society Analogy:</b> Ek housing society mein sab ghar aapas mein connected hain (intercom, cable TV, common WiFi). Ye ek LAN jaisa hai — bahar se koi directly nahi aata!"
          },
          {
            title: "🏙️ MAN — Metropolitan Area Network",
            hinglish: "<b>MAN (Metropolitan Area Network)</b> ek sheher ya shahri area cover karta hai.<br><br>• Range: <b>5-50 km</b><br>• Speed: <b>34 Mbps to 155 Mbps</b><br>• Technology: Fiber Optic, DSL<br><br>Examples:<br>• Cable TV network (city mein)<br>• City government ka connected offices<br>• University ka multi-campus network<br>• ISP jo ek sheher mein internet deta hai",
            english: "A MAN (Metropolitan Area Network) spans a city or metropolitan area, covering a range of 5-50 kilometers using fiber or DSL infrastructure.",
            analogy: "<b>City Bus Route:</b> Bus ek hi route pe chalti hai, city ke andar — na ghar ke andar jaati hai (LAN), na dusre city jaati hai (WAN). MAN city ki 'backbone road' jaisi hai!"
          },
          {
            title: "🌍 WAN — Wide Area Network",
            hinglish: "<b>WAN (Wide Area Network)</b> duniya bhar ko connect karta hai — yahi INTERNET hai!<br><br>• Range: <b>Unlimited (Global)</b><br>• Speed: <b>Variable (1 Mbps to 100+ Gbps)</b><br>• Technology: Submarine Cables, Satellites, MPLS<br><br>Examples:<br>• Internet itself<br>• Company HQ se branch offices across countries<br>• ATM network (bank servers across India)<br>• International video calls (Google Meet, Zoom)",
            english: "A WAN (Wide Area Network) spans large geographic areas like countries or continents. The internet is the largest example of a WAN.",
            analogy: "<b>Highway vs Gully:</b> LAN ek gali hai (local), MAN ek sheher ki ring road hai, WAN ek national highway hai jo pure desh ko connect karta hai. Internet ek international superhighway network hai!"
          },
          {
            title: "⚠️ EXAM TRAP: Network Types Confusion",
            hinglish: "<b>EXAM TRAP ALERT! 🚨</b><br><br>Bahut log confuse ho jaate hain:<br><br>❌ GALAT: 'WiFi = Wireless network type'<br>✅ SAHI: WiFi is a TECHNOLOGY. Network type (LAN/WAN) alag hota hai.<br><br>❌ GALAT: 'WAN sirf internet hai'<br>✅ SAHI: Company ka private leased line bhi WAN hai<br><br>❌ GALAT: 'MAN ek specific type hai'<br>✅ SAHI: CCNA exam mein mostly LAN aur WAN pe focus hota hai. MAN is secondary.",
            english: "Common exam traps: WiFi is a technology not a network type. WAN includes private leased lines, not just the internet.",
            analogy: "<b>Vehicle vs Road Type:</b> Car (technology/medium) aur Highway (network type) alag hain. Aap car se LAN bhi travel karte ho, WAN bhi — medium aur coverage area alag concepts hain!"
          },
          {
            title: "💼 Interview Question: Network Types",
            hinglish: "<b>Interview Ready Karo! 🎤</b><br><br><b>Q: LAN aur WAN mein kya difference hai?</b><br>A: LAN ek limited area (building/campus) cover karta hai, typically organization ke control mein hota hai. WAN large geographic areas cover karta hai, ISP/telecom provider maintain karta hai, aur usually leased infrastructure use karta hai.<br><br><b>Q: Ek company apna MAN kyun deploy karti hai?</b><br>A: Jab company ke multiple offices ek hi sheher mein hon aur unhe high-speed dedicated connectivity chahiye without internet routing delays.",
            english: "Interview answers for LAN vs WAN differences and MAN deployment scenarios.",
            analogy: "<b>Simple Formula:</b> LAN = Apna, WAN = Doosron ka infrastructure. MAN = Middle ground. Ye formula interviews mein kaam aata hai!"
          }
        ]
      },
      {
        id: "transmission-types",
        title: "1.3 Unicast, Multicast, Broadcast — Traffic Types",
        cards: [
          {
            title: "📡 Unicast — One to One Communication",
            hinglish: "<b>Unicast</b> ek sabse common traffic type hai. <b>Ek sender, ek specific receiver</b>.<br><br>• HTTP Web Browsing — aapka request ek server tak<br>• WhatsApp private chat — ek dost ko message<br>• SSH Terminal session — ek specific router ko<br>• FTP File Download<br><br>Unicast me destination kisi ek <b>specific MAC aur IP address</b> ka hota hai. Switch is ko <b>directly targeted port</b> par forward karta hai.",
            english: "Unicast is one-to-one communication where data is sent from one sender to one specific receiver, identified by a unique IP and MAC address.",
            analogy: "<b>Personal WhatsApp Message:</b> Jab aap ek specific dost ko message karo — sirf usse milta hai, doosron ko nahi. Bilkul yahi Unicast hai — targeted, precise delivery!"
          },
          {
            title: "👥 Multicast — One to Group Communication",
            hinglish: "<b>Multicast</b> ek selective group communication hai. <b>Ek sender, specific group ke receivers</b>.<br><br>• IPTV Live Streaming — select subscribers ko<br>• Video Conferencing — conference participants<br>• OSPF Hello Packets — <b>224.0.0.5</b> (all OSPF routers)<br>• EIGRP updates — <b>224.0.0.10</b><br><br>Multicast IP range: <b>224.0.0.0 to 239.255.255.255</b> (Class D)<br>Har device jo chahti hai wo group mein join ho sakti hai!",
            english: "Multicast delivers data to a group of interested receivers, using Class D IP addresses (224.0.0.0-239.255.255.255). Used in video streaming and routing protocols.",
            analogy: "<b>WhatsApp Group:</b> Group mein jo member hain unhe hi message milta hai, pure world ko nahi. OSPF routers ek 'group' mein hote hain — sirf woh multicast packet sunenge!"
          },
          {
            title: "📢 Broadcast — One to All Communication",
            hinglish: "<b>Broadcast</b> mein data <b>subnet ke sab devices ko</b> milta hai.<br><br>Types:<br>1. <b>Limited Broadcast</b>: <code>255.255.255.255</code> — sirf local segment<br>2. <b>Directed Broadcast</b>: <code>192.168.1.255</code> — specific subnet ka sab<br><br>Uses:<br>• DHCP Discover — 'Koi DHCP server hai?'<br>• ARP Request — 'Ye IP kiska MAC hai?'<br>• Router ne new VLAN broadcast<br><br>⚠️ Routers broadcast forward NAHI karte (by default)!",
            english: "Broadcast delivers data to all devices in a network segment. Limited broadcast (255.255.255.255) stays local; directed broadcast targets a specific subnet.",
            analogy: "<b>School PA System:</b> Principal ne mic par announcement ki — pure school ne suna! Koi bhi 'ignore' nahi kar sakta. Broadcast aise hi hai — sabko data milta hai, chahe chahiye ya na chahiye!"
          },
          {
            title: "🔥 Broadcast Domain vs Collision Domain",
            hinglish: "<b>CRITICAL CONCEPT! 🎯</b><br><br><b>Collision Domain:</b> Area jahan frames aapas mein 'collide' ho sakti hain. Hub ke paas ek hi collision domain hota hai.<br><br><b>Broadcast Domain:</b> Area jahan broadcast packets pahunch sakti hain.<br><br>• <b>Hub</b>: 1 collision domain, 1 broadcast domain<br>• <b>Switch</b>: Har port = alag collision domain, but 1 broadcast domain<br>• <b>Router</b>: Har interface = alag collision + broadcast domain<br>• <b>VLAN</b>: Switch par multiple broadcast domains!",
            english: "A collision domain is where frames can collide (hub/half-duplex). A broadcast domain is where broadcasts reach. Switches separate collision domains; routers separate both.",
            analogy: "<b>Traffic Light Analogy:</b> Collision domain = ek lane. Switch ne har car ko alag lane de di (no collision). Router ne alag sheher ka rasta diya — wahan se broadcast wapas nahi aayega!"
          },
          {
            title: "🧪 Troubleshooting: Broadcast Storm — Network Ka Dushman!",
            hinglish: "<b>SCENARIO: Aapka office network achanak 100% slow ho gaya!</b><br><br>Reason: <b>Broadcast Storm</b>!<br>• Switches mein loop ban gaya (STP nahi tha)<br>• Ek broadcast packet loop mein ghoom raha hai<br>• Har loop pe naye copies ban rahe hain<br>• Network bandwidth 100% consume ho gayi<br><br><b>Fix:</b><br>1. STP (Spanning Tree Protocol) enable karo<br>2. BPDU Guard configure karo<br>3. VLAN se broadcast domain limit karo<br>4. Physically loop cable dhundo",
            english: "A broadcast storm occurs when broadcast packets loop infinitely in a Layer 2 network without STP, consuming 100% bandwidth.",
            analogy: "<b>Megaphone Echo:</b> Socho ek hall mein kisi ne megaphone se kuch bola, sound wall se bounce ho ke wapas megaphone mein gayi, aur volume badhta hi gaya! Network loop bilkul aisa hai — ek packet exponentially grow karta hai!"
          }
        ]
      },
      {
        id: "transmission-modes",
        title: "1.4 Simplex, Half-Duplex, Full-Duplex — Flow Modes",
        cards: [
          {
            title: "📺 Simplex — One-Way Road",
            hinglish: "<b>Simplex</b> mein data sirf <b>ek direction</b> mein flow karta hai. No return path!<br><br>Real Examples:<br>• TV broadcast — aap sirf dekh sakte ho, channel ko reply nahi kar sakte<br>• Radio FM — sirf sunna<br>• Keyboard → Computer (keyboard CPU ko message bhejta hai, CPU keyboard ko nahi)<br>• Digital Signage boards (airport, mall)<br><br><b>CCNA me:</b> Modern networks mein Simplex rarely used hai. Mostly theory ke liye samjhna zaroori hai.",
            english: "Simplex communication allows data flow in only one direction. Examples include TV broadcasting and FM radio.",
            analogy: "<b>One-Way Street:</b> Ek taraf se hi gaadi ja sakti hai. Wapas wahi raste nahi aa sakte. Aap TV dekhte ho — channel ko 'seen' nahi dikhata!"
          },
          {
            title: "📻 Half-Duplex — Over, aur Bolo!",
            hinglish: "<b>Half-Duplex</b> mein dono side communicate kar sakte hain, <b>par ek waqt par sirf ek</b>!<br><br>Real Examples:<br>• Walkie-Talkie — 'Over' bolne ke baad dusra bolta hai<br>• Old Ethernet Hub connections<br>• WiFi (technically half-duplex in same channel!)<br>• Older 10BASE-T Ethernet<br><br><b>CSMA/CD:</b> Ethernet collision avoid karne ke liye CSMA/CD use karta tha. Agar collision hua — stop, wait, retry!",
            english: "Half-duplex allows bidirectional communication but only one direction at a time. Ethernet hubs and older WiFi are half-duplex.",
            analogy: "<b>Walkie-Talkie Protocol:</b> Jab main bolunga to 'Over' bolunga. Tab tak tum mat bolo. Ye CSMA/CD ka human version hai!"
          },
          {
            title: "📞 Full-Duplex — Simultaneous Both Ways",
            hinglish: "<b>Full-Duplex</b> mein dono side <b>same time par</b> communicate kar sakte hain!<br><br>Real Examples:<br>• Mobile Phone Call — aap aur woh simultaneously bol sakte hain<br>• Modern Ethernet Switch connections<br>• Fiber Optic links<br><br><b>Why Faster?</b><br>• No waiting for other side<br>• No collision (dedicated paths)<br>• Switch har device ko dedicated 'lane' deta hai<br><br>Modern network mein <b>sab Full-Duplex</b> hai — yahi standard hai!",
            english: "Full-duplex allows simultaneous bidirectional communication. Modern switches and Ethernet connections operate in full-duplex mode.",
            analogy: "<b>Dual-Lane Highway:</b> Ek lane aane ke liye, ek lane jaane ke liye — dono simultaneously chal sakte hain. Switch ne har device ko yahi diya hai — dedicated full-duplex path!"
          },
          {
            title: "⚠️ EXAM TRAP: Duplex Mismatch — Silent Killer!",
            hinglish: "<b>EXAM + REAL WORLD TRAP! 🚨</b><br><br><b>Duplex Mismatch:</b> Jab ek side full-duplex pe ho aur dusri side half-duplex pe.<br><br>Symptoms:<br>• Slow network performance (but connected!)<br>• High collision errors in `show interfaces`<br>• Late collision errors<br><br>Diagnosis:<br><code>show interfaces fa0/0</code> → dekhlo 'duplex' line<br><br>Fix:<br><code>duplex full</code> — both sides same set karo<br><br>Auto-negotiation fail bhi duplex mismatch cause karta hai!",
            english: "Duplex mismatch occurs when connected interfaces operate at different duplex settings, causing collisions, errors, and slow performance.",
            cli: [
              { cmd: "show interfaces fa0/0", desc: "Interface duplex, speed aur error counters check karne ke liye." },
              { cmd: "duplex full", desc: "Interface ko explicitly full-duplex set karne ke liye (interface mode mein)." }
            ]
          }
        ]
      },
      {
        id: "mac-address",
        title: "1.5 MAC Address — Hardware Ka Adhaar Card",
        cards: [
          {
            title: "🔖 MAC Address — 48-bit Hardware Identity",
            hinglish: "<b>MAC Address (Media Access Control)</b> har network interface card (NIC) ka unique hardware address hai.<br><br>Format: <code>AA:BB:CC:DD:EE:FF</code> (Hexadecimal)<br>Size: <b>48 bits = 6 bytes = 12 hex digits</b><br><br>Structure:<br>• Pehle 3 bytes (24 bits): <b>OUI — Vendor ID</b> (Intel, Cisco, Apple...)<br>• Aakhri 3 bytes (24 bits): <b>Device Serial Number</b><br><br>Example: <code>00:1A:2B:3C:4D:5E</code><br>• 00:1A:2B = Cisco ka OUI<br>• 3C:4D:5E = specific device ID",
            english: "A MAC address is a 48-bit hardware identifier burned into a NIC. The first 24 bits (OUI) identify the vendor; the last 24 bits identify the specific device.",
            analogy: "<b>Adhaar Card Analogy:</b> Adhaar mein pehle digits state/district batate hain (OUI = Vendor). Baad ke digits aapka unique number (Device Serial). MAC bhi exactly aisa hai — factory mein burn kar diya jaata hai!"
          },
          {
            title: "🏭 MAC Address — Burn-In vs Spoofing",
            hinglish: "<b>Burned-In Address (BIA):</b> Factory mein permanently set. Ye hardware level par hota hai.<br><br><b>MAC Spoofing:</b> Software se MAC temporarily change karna!<br>• Privacy ke liye (public WiFi tracking avoid karna)<br>• Hacking ke liye (identity chhupana)<br>• Testing ke liye<br><br>Commands:<br>• Windows: <code>ipconfig /all</code> — current MAC<br>• Linux: <code>ifconfig eth0</code><br>• Cisco: <code>show interfaces fa0/0</code> → 'Hardware is...'<br><br>⚠️ MAC spoofing se Port Security break ho sakti hai!",
            english: "MAC addresses are burned into hardware (BIA) but can be changed via software (MAC spoofing), which can bypass port security configurations.",
            analogy: "<b>Fake Adhaar:</b> Original Adhaar factory-made hota hai. Koi software se 'face' change kare to wo fake identity hai — yahi MAC spoofing hai. Security systems isko detect kar sakte hain!"
          },
          {
            title: "📬 ARP — MAC Address Discover Karna",
            hinglish: "<b>ARP (Address Resolution Protocol)</b> — IP se MAC dhundhne ka tarika!<br><br>Problem: Router/Switch ko IP mila, par MAC kya hai?<br><br>ARP Process:<br>1. Device broadcast karta hai: 'Kisne 192.168.1.1 IP liya hai?'<br>2. Jo device ke paas ye IP hai wo reply karta hai: 'Main hoon! Mera MAC hai XX:XX:XX:XX:XX:XX'<br>3. Sender ARP cache mein save karta hai<br><br>ARP Cache dekho: <code>arp -a</code> (Windows/Linux)<br>Cisco: <code>show arp</code>",
            english: "ARP (Address Resolution Protocol) resolves IP addresses to MAC addresses using broadcast requests and unicast replies, caching results in the ARP table.",
            cli: [
              { cmd: "show arp", desc: "Router ke ARP cache table mein IP-to-MAC mappings dekhne ke liye." }
            ]
          }
        ]
      },
      {
        id: "beginner-mistakes",
        title: "1.6 Beginner Mistakes & Troubleshooting Mindset",
        cards: [
          {
            title: "🤦 Top 5 Beginner Networking Mistakes",
            hinglish: "<b>Ye mistakes har beginner karta hai — aap mat karna! 😄</b><br><br>1. <b>Subnet mask bhoolna</b> — IP dedi par mask nahi diya<br>2. <b>Same IP ko do devices dena</b> — IP conflict!<br>3. <b>Default gateway galat dena</b> — local network works, internet nahi<br>4. <b>Cable pinout galat</b> — straight-through vs crossover confusion<br>5. <b>Duplex mismatch ignore karna</b> — connected hai par slow hai<br><br><b>Golden Rule:</b> Networking mein 90% problems Layer 1-3 mein hoti hain. Physical → IP → Routing check karo!",
            english: "Common beginner mistakes: wrong subnet mask, IP conflicts, wrong default gateway, wrong cable type, and duplex mismatches.",
            analogy: "<b>Doctor Ka Diagnosis:</b> Doctor pehle pulse check karta hai, phir blood pressure, phir complex tests. Network troubleshooting bhi OSI model neeche se upar karo — Physical pehle, Application baad mein!"
          },
          {
            title: "🔧 Troubleshooting Framework — OSI Bottom-Up",
            hinglish: "<b>Professional Troubleshooting Framework 🛡️</b><br><br><b>Layer 1 — Physical:</b><br>• Cable connected hai? Lights on hain?<br>• <code>show interfaces</code> → Line is up, protocol is up?<br><br><b>Layer 2 — Data Link:</b><br>• <code>show mac address-table</code> → MAC registered?<br>• VLAN correct hai?<br><br><b>Layer 3 — Network:</b><br>• <code>ping 192.168.1.1</code> → Reachable hai?<br>• <code>show ip route</code> → Route exists?<br><br><b>Layer 7 — Application:</b><br>• DNS working? Browser cache?",
            english: "Professional troubleshooting follows OSI bottom-up approach: verify physical connectivity, then Layer 2, then IP routing, then application-level issues.",
            cli: [
              { cmd: "show interfaces", desc: "Sabhi interfaces ka status, errors, duplex, speed dekhne ke liye." },
              { cmd: "ping 192.168.1.1", desc: "Layer 3 reachability test — ICMP ping bhejo." },
              { cmd: "show ip route", desc: "Router ki routing table check karo — kaunse routes hain." }
            ]
          },
          {
            title: "🎤 Interview Questions — Networking Basics",
            hinglish: "<b>Top Interview Questions 🎯</b><br><br><b>Q: Hub aur Switch mein kya fark hai?</b><br>A: Hub stupid broadcast device hai (1 collision domain). Switch intelligent Layer 2 device hai jo MAC table use karta hai, har port pe alag collision domain banata hai.<br><br><b>Q: Broadcast domain kaise limit karte hain?</b><br>A: VLANs aur Routers se. Router har interface pe separate broadcast domain banata hai.<br><br><b>Q: CSMA/CD kya hai?</b><br>A: Carrier Sense Multiple Access with Collision Detection — half-duplex Ethernet ka collision avoidance mechanism.",
            english: "Key interview answers: Hub vs Switch, broadcast domain limitation, CSMA/CD explanation.",
            analogy: "<b>Interview Tip:</b> Jab 'compare karo' puchen — hamesha 3 points dena: (1) Definition, (2) Kaise kaam karta hai, (3) Real use case. Ye structured answer interviewer ko impress karta hai!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Walkie-Talkie kis communication mode ka perfect example hai?",
        options: ["Simplex", "Half Duplex", "Full Duplex", "Anycast"],
        answer: 1,
        explanation: "Walkie-talkie mein dono side communicate kar sakte hain par ek time par sirf ek banda bol sakta hai. Ye Half-Duplex hai. 'Over' bolne ke baad dusra bolta hai!"
      },
      {
        question: "Whatsapp Group Message kis type ka data transmission hai?",
        options: ["Unicast", "Broadcast", "Multicast", "Anycast"],
        answer: 2,
        explanation: "WhatsApp group mein sirf group members ko message milta hai. Ye selective One-to-Many yaani 'Multicast' hai. Broadcast mein pure subnet ko milta."
      },
      {
        question: "MAC address ke pehle 24 bits (3 bytes) kya represent karte hain?",
        options: ["Device Serial Number", "OUI — Vendor/Manufacturer ID", "IP Address Mapping", "VLAN Tag ID"],
        answer: 1,
        explanation: "MAC address ke pehle 24 bits ko OUI (Organizationally Unique Identifier) kehte hain — ye vendor/manufacturer ka globally unique ID hota hai (e.g., Cisco, Intel, Apple)."
      },
      {
        question: "Router broadcast packets ko forward kyon nahi karta (by default)?",
        options: ["Bandwidth bachane ke liye sirf", "Broadcast domain separate karne ke liye — routing function", "Router Layer 1 device hai", "Broadcast packets illegal hote hain"],
        answer: 1,
        explanation: "Router har interface pe alag broadcast domain banata hai. Broadcast forward nahi karta kyunki broadcast sirf local segment ke liye hota hai. Isi se broadcast storms inter-network nahi failte."
      },
      {
        question: "Network troubleshooting mein konsa approach sahi hai?",
        options: ["Application se neeche aao (Top-Down)", "Physical se upar jao (Bottom-Up OSI)", "Router se directly check karo", "User se poocho aur maano"],
        answer: 1,
        explanation: "Professional troubleshooting mein pehle Physical (Layer 1) check karo — cable connected? Then Layer 2, Layer 3, aur finally Application. Bottom-up approach fast diagnosis deta hai!"
      },
      {
        question: "ARP protocol ka primary function kya hai?",
        options: ["Domain name ko IP mein convert karna", "IP address ko MAC address mein resolve karna", "IP address dynamically assign karna", "Routing table update karna"],
        answer: 1,
        explanation: "ARP (Address Resolution Protocol) known IP address ka unknown MAC address discover karta hai. Broadcast request bhejta hai, target device unicast reply deta hai."
      },
      {
        question: "Switch ke MAC Address Table ko aur kya kehte hain?",
        options: ["ARP Table", "CAM Table (Content Addressable Memory)", "Routing Table", "VLAN Table"],
        answer: 1,
        explanation: "Switch ke MAC table ko CAM Table (Content Addressable Memory) bhi kehte hain. Ye hardware-based lookup table hai jo extremely fast frame forwarding enable karta hai."
      },
      {
        question: "OSPF multicast packets ke liye konsa IP address use hota hai (All OSPF Routers)?",
        options: ["224.0.0.1", "224.0.0.5", "255.255.255.255", "192.168.1.255"],
        answer: 1,
        explanation: "224.0.0.5 'All OSPF Routers' multicast address hai. 224.0.0.6 'OSPF Designated Routers' ke liye use hota hai. Ye Class D address range mein hain."
      }
    ]
  },

  // ========================================================================
  // TOPIC 2: OSI MODEL — EACH LAYER AS MINI-COURSE
  // ========================================================================
  {
    id: "osi",
    title: "2. OSI Reference Model",
    subtitle: "7 Layers of Networking",
    difficulty: "Beginner",
    xpReward: 150,
    labId: "osi-encapsulation",
    subtopics: [
      {
        id: "osi-intro",
        title: "2.1 OSI Ka Janam — Why 7 Layers?",
        cards: [
          {
            title: "📖 OSI Model Ki Story — 1984 Ki Kahani",
            hinglish: "1970s mein problem thi: Har company apna network banati thi jo <b>sirf apne devices se kaam karta tha</b>. IBM ka network Cisco se nahi bolta tha! Solution chahiye tha.<br><br>1984 mein <b>ISO (International Organization for Standardization)</b> ne OSI Model introduce kiya — ek universal framework jo batata hai ki networking kaise kaam karni chahiye.<br><br>OSI = <b>Open Systems Interconnection</b><br>Goal: Alag vendors ke devices bhi ek saath kaam karein!",
            english: "OSI (Open Systems Interconnection) model was created in 1984 by ISO to standardize network communication, enabling interoperability between different vendors.",
            analogy: "<b>Universal Language:</b> Socho duniya mein sabki alag bhasha thi — koi kisi se baat nahi kar pata. OSI Model networking ka 'English' ban gaya — sab isko follow karte hain!"
          },
          {
            title: "🔢 7 Layers — Memory Tricks Kamaal Ke",
            hinglish: "<b>7 Layers (Neeche se Upar):</b><br>1. Physical<br>2. Data Link<br>3. Network<br>4. Transport<br>5. Session<br>6. Presentation<br>7. Application<br><br><b>Hindi Mnemonic (Neeche se Upar):</b><br><i>'<b>P</b>lease <b>D</b>o <b>N</b>ot <b>T</b>hrow <b>S</b>ausage <b>P</b>izza <b>A</b>way'</i><br><br><b>Hinglish trick:</b><br><i>'<b>P</b>yaar se <b>D</b>ata <b>N</b>etwork <b>T</b>ransport mein <b>S</b>ecure <b>P</b>resent ho ke <b>A</b>pplication tak'</i>",
            english: "OSI layers from bottom to top: Physical, Data Link, Network, Transport, Session, Presentation, Application. Mnemonic: Please Do Not Throw Sausage Pizza Away.",
            analogy: "<b>Building Floors Analogy:</b> Ground floor (Physical) se 7th floor (Application) tak lift chalta hai. Data neeche se upar (encapsulation) aur upar se neeche (de-encapsulation) jata hai!"
          },
          {
            title: "📦 Encapsulation vs De-encapsulation — Gift Wrapping!",
            hinglish: "<b>Encapsulation</b> — Sender side (Layer 7 → Layer 1):<br>Har layer apna header/trailer add karti hai data ke saath.<br><br><b>De-encapsulation</b> — Receiver side (Layer 1 → Layer 7):<br>Har layer apna header remove karti hai.<br><br><b>PDU Names by Layer:</b><br>• L7/6/5: <b>Data</b><br>• L4: <b>Segment</b> (TCP) / Datagram (UDP)<br>• L3: <b>Packet</b><br>• L2: <b>Frame</b><br>• L1: <b>Bits</b>",
            english: "Encapsulation adds headers at each layer as data moves down. De-encapsulation removes them as data moves up at the receiver.",
            analogy: "<b>Courier Gift Wrapping:</b> Aapka letter (Data). Tissue paper wrap (Session). Cardboard box (Network). Address sticker (IP header). Delivery van (Physical). Receiver ek ek layer kholta hai!"
          },
          {
            title: "🎯 Which Layer Does What? Quick Reference",
            hinglish: "<b>Layer Responsibilities — Super Quick Reference:</b><br><br>• L7 Application: User interface, HTTP/FTP/DNS<br>• L6 Presentation: Encoding, Encryption, Compression<br>• L5 Session: Session setup/teardown, RPC<br>• L4 Transport: TCP/UDP, Segmentation, Port numbers<br>• L3 Network: IP addressing, Routing<br>• L2 Data Link: MAC addressing, Frame, Switch<br>• L1 Physical: Cables, Bits, Electricity/Light<br><br><b>Device by Layer:</b><br>Hub=L1, Switch=L2, Router=L3, Firewall=L3-L7",
            english: "Each OSI layer has specific responsibilities: L7-Application, L6-Presentation, L5-Session, L4-Transport, L3-Network, L2-DataLink, L1-Physical.",
            analogy: "<b>Post Office System:</b> Application=Letter writer. Presentation=Translator. Session=Call scheduled. Transport=Envelope size. Network=Address label. DataLink=Sorting bag. Physical=Delivery van!"
          }
        ]
      },
      {
        id: "layer1-physical",
        title: "2.2 Layer 1: Physical — Bits ka Sansar",
        cards: [
          {
            title: "⚡ Layer 1 Physical — Raw Bits Transmission",
            hinglish: "<b>Physical Layer</b> raw bits (0s aur 1s) ko electrical signals, light pulses, ya radio waves mein convert karta hai.<br><br>What it defines:<br>• Cable types (UTP, STP, Fiber, Coaxial)<br>• Connector types (RJ-45, LC, SC)<br>• Voltage levels (high = 1, low = 0)<br>• Bit rate (bandwidth)<br>• Signal timing<br><br><b>Devices at L1:</b><br>• Hub, Repeater, Cable, NIC (physical part)",
            english: "Physical Layer transmits raw bits as electrical, optical, or radio signals. It defines cables, connectors, voltage levels, and bit rates.",
            analogy: "<b>Electricity Grid:</b> Jaise electricity current wires se aata hai — Physical layer bhi exactly aisa hai. Data ka 'current' cables ya radio waves mein flow karta hai!"
          },
          {
            title: "🔌 Cable Types — UTP vs Fiber vs Coaxial",
            hinglish: "<b>Copper Cables (UTP/STP):</b><br>• Cat5e: 100Mbps, 100m max<br>• Cat6: 1Gbps, 100m max<br>• Cat6a: 10Gbps, 100m max<br>• Cost: Low ✅, Interference susceptible ❌<br><br><b>Fiber Optic:</b><br>• Single-Mode: Long distance (km), Laser light<br>• Multi-Mode: Short distance (meters), LED light<br>• Cost: High ❌, No EMI ✅, Very fast ✅<br><br><b>Coaxial:</b><br>• Cable TV, older Ethernet<br>• Better shielding than UTP",
            english: "Cable types: UTP (Cat5e/6/6a for LAN), Fiber Optic (SMF for long distance, MMF for short), Coaxial (TV/older networks).",
            analogy: "<b>Road Types:</b> UTP = Normal road (cheap, common). Fiber = Expressway (fast, expensive). Coaxial = Old highway (still used for specific purposes). Choose based on distance and budget!"
          },
          {
            title: "🔧 Layer 1 Troubleshooting — Physical Cheko Pehle!",
            hinglish: "<b>Layer 1 Problems — Most Common Network Issues!</b><br><br>Check karo:<br>• ✅ Cable physically connected hai?<br>• ✅ Interface LEDs green hain? (Amber = error)<br>• ✅ Cable sahi type hai? (Straight-through vs Crossover)<br>• ✅ RJ-45 connector crimp sahi hai?<br>• ✅ Fiber mein bend toh nahi?<br><br><b>Commands:</b><br><code>show interfaces fa0/0</code> → 'Line is up' = L1 ok<br><code>show interfaces fa0/0</code> → 'Line is down' = L1 problem",
            english: "Layer 1 troubleshooting: check physical connections, cable type (straight-through vs crossover), LED indicators, and interface status.",
            cli: [
              { cmd: "show interfaces fa0/0", desc: "Interface physical status check karo — 'line is up/down' Layer 1 state batata hai." }
            ]
          }
        ]
      },
      {
        id: "layer2-datalink",
        title: "2.3 Layer 2: Data Link — Frame Ki Duniya",
        cards: [
          {
            title: "🏷️ Layer 2 Data Link — MAC aur Frames",
            hinglish: "<b>Data Link Layer</b> directly connected nodes ke beech reliable data transfer handle karta hai.<br><br>Responsibilities:<br>• <b>Framing</b> — Data ko frames mein wrap karna<br>• <b>MAC Addressing</b> — Physical hardware addresses<br>• <b>Error Detection</b> — FCS (Frame Check Sequence) / CRC<br>• <b>Flow Control</b> — Buffer overflow prevent karna<br>• <b>Media Access Control</b> — CSMA/CD<br><br><b>Sub-layers:</b><br>• LLC (Logical Link Control) — L3 se interface<br>• MAC (Media Access Control) — Hardware addressing",
            english: "Data Link Layer provides node-to-node data transfer using MAC addressing and frames. It handles framing, error detection via CRC/FCS, and media access control.",
            analogy: "<b>Intra-Building Mail:</b> Data Link Layer building ke andar ki post system hai. Har department ko room number (MAC) se mail milti hai. Post room errors check karta hai — damaged parcels wapas bhejta hai!"
          },
          {
            title: "📊 Ethernet Frame Structure — Anatomy",
            hinglish: "<b>Ethernet Frame structure samjho:</b><br><br>| Preamble | Dest MAC | Src MAC | Type | Data | FCS |<br><br>• <b>Preamble (8 bytes)</b>: Synchronization signal<br>• <b>Destination MAC (6 bytes)</b>: Kisko bhejra hai<br>• <b>Source MAC (6 bytes)</b>: Kisne bheja<br>• <b>EtherType (2 bytes)</b>: L3 protocol (0x0800=IPv4)<br>• <b>Data (46-1500 bytes)</b>: Actual payload<br>• <b>FCS (4 bytes)</b>: CRC error check<br><br>Maximum Frame Size: <b>1518 bytes</b>",
            english: "Ethernet frame structure: Preamble + Destination MAC + Source MAC + EtherType + Data (46-1500 bytes) + FCS (CRC check).",
            analogy: "<b>Courier Package:</b> Preamble = 'Delivery aai!' bell. Dest MAC = Receiver address. Src MAC = Sender address. Data = Package content. FCS = Seal jo verify karta hai damage nahi hua!"
          },
          {
            title: "🔍 Switch Learning Process — Intelligence Kaise Aati Hai",
            hinglish: "<b>Switch kaise seekhta hai? 3-step process:</b><br><br>1. <b>Learning</b>: Incoming frame ka Source MAC + incoming port → CAM table mein save karo<br>2. <b>Forwarding</b>: Dest MAC CAM table mein milgaya → direct us port pe bhejo<br>3. <b>Flooding</b>: Dest MAC CAM table mein nahi mila → sab ports pe bhejo (except source port)<br><br>CAM table entries <b>300 seconds</b> baad expire hote hain (aging timer).",
            english: "Switch learns MAC addresses from source address of incoming frames, stores port-MAC mappings in CAM table, forwards known unicasts, and floods unknown destinations.",
            cli: [
              { cmd: "show mac address-table", desc: "Switch ka CAM table dekho — MAC, VLAN, aur port mappings." }
            ]
          }
        ]
      },
      {
        id: "layer3-network",
        title: "2.4 Layer 3: Network — Packets Ka GPS",
        cards: [
          {
            title: "🗺️ Layer 3 Network — IP Routing",
            hinglish: "<b>Network Layer</b> alag networks ke beech packets route karta hai.<br><br>Responsibilities:<br>• <b>Logical Addressing</b> — IP addresses<br>• <b>Routing</b> — Best path select karna<br>• <b>Packet Forwarding</b> — Router decision making<br>• <b>Fragmentation</b> — Large packets chhote karna<br><br><b>Key Protocols:</b><br>• IPv4, IPv6 — Addressing<br>• ICMP — Error messages, Ping<br>• OSPF, EIGRP, BGP — Dynamic Routing<br>• ARP — IP to MAC resolution<br><br><b>Device:</b> Router (L3 Switch bhi!)",
            english: "Network Layer handles logical IP addressing, routing between networks, packet forwarding, and fragmentation. Key protocols: IPv4, IPv6, ICMP, routing protocols.",
            analogy: "<b>GPS System:</b> Aap destination address (IP) daalo. GPS (Router) map (Routing Table) check karta hai. Best road (route) choose karta hai. Traffic jam (congestion) pe alternate route!"
          },
          {
            title: "📍 Router Decision Process — Packet Kahan Jaayega?",
            hinglish: "<b>Router Packet Decision:</b><br><br>1. Packet aaya → Destination IP read karo<br>2. Routing Table check karo:<br>   → Direct network match? → Us interface se bhejo<br>   → Static route match? → Next-hop pe forward karo<br>   → Dynamic route match? → OSPF/EIGRP selected path<br>   → Default route? → ISP gateway<br>   → Kuch nahi mila? → ICMP 'Destination Unreachable'<br><br><b>Longest Prefix Match rule:</b><br>Router hamesha <b>most specific</b> route choose karta hai!",
            english: "Router forwarding decision: check routing table for longest prefix match — direct connected first, then specific routes, then default route.",
            cli: [
              { cmd: "show ip route", desc: "Complete routing table dekho — C=Connected, S=Static, O=OSPF, *=Default." }
            ]
          }
        ]
      },
      {
        id: "layer4-transport",
        title: "2.5 Layer 4: Transport — TCP vs UDP Deep Dive",
        cards: [
          {
            title: "🚚 Layer 4 Transport — End-to-End Delivery",
            hinglish: "<b>Transport Layer</b> end-to-end communication handle karta hai — source host se destination host tak.<br><br>Responsibilities:<br>• <b>Segmentation</b> — Data ko segments mein todna<br>• <b>Port Numbering</b> — Application identify karna<br>• <b>Multiplexing</b> — Multiple apps simultaneously<br>• <b>Error Recovery</b> — TCP ka job<br>• <b>Flow Control</b> — Window sizing<br><br><b>Two Main Protocols:</b><br>• <b>TCP</b> — Reliable, ordered, connection-oriented<br>• <b>UDP</b> — Fast, connectionless, best-effort",
            english: "Transport Layer provides end-to-end communication using TCP (reliable, ordered) and UDP (fast, connectionless), port numbers for app identification, and segmentation.",
            analogy: "<b>Courier vs Normal Post:</b> TCP = Speed Post with tracking, signature, guaranteed delivery. UDP = Normal envelope thrown in letterbox — fast, no tracking, might get lost!"
          },
          {
            title: "🔌 Port Numbers — Applications Ki Addresses",
            hinglish: "<b>Port Numbers — Kaunsi app kaunsa port use karti hai:</b><br><br><b>Well-Known Ports (0-1023):</b><br>• 20/21 — FTP (Data/Control)<br>• 22 — SSH<br>• 23 — Telnet<br>• 25 — SMTP (Email send)<br>• 53 — DNS<br>• 67/68 — DHCP (Server/Client)<br>• 80 — HTTP<br>• 110 — POP3<br>• 443 — HTTPS<br><br><b>Registered (1024-49151), Dynamic (49152-65535)</b>",
            english: "Well-known ports: FTP(21), SSH(22), Telnet(23), DNS(53), HTTP(80), HTTPS(443), DHCP(67/68). Port numbers identify specific application services.",
            analogy: "<b>Building Flat Numbers:</b> IP = Building address. Port = Flat number. Packet building (IP) pe pahuncha, phir sahi flat (port 80 = HTTP) mein deliver hua!"
          },
          {
            title: "⚠️ EXAM TRAP: TCP vs UDP kab use karein",
            hinglish: "<b>EXAM CRITICAL: Kab kya use hota hai?</b><br><br><b>TCP use karo when:</b><br>• File transfer (FTP, HTTP downloads)<br>• Email (SMTP, POP3, IMAP)<br>• Web browsing (HTTP/HTTPS)<br>• Database queries<br>• SSH/Telnet connections<br><br><b>UDP use karo when:</b><br>• Live video streaming (YouTube, Netflix real-time)<br>• Online gaming (PUBG, valorant)<br>• DNS queries (mostly)<br>• VoIP calls (WhatsApp, Zoom audio)<br>• DHCP discovery broadcasts",
            english: "TCP for reliable transfers (HTTP, FTP, email). UDP for real-time/low-latency (gaming, VoIP, DNS, streaming). CCNA exam frequently tests this distinction.",
            analogy: "<b>Simple Rule:</b> 'Kho gaya to redo karna theek hai' → TCP. 'Redo nahi chahiye, speed chahiye' → UDP. Video call mein 1 frame miss hua to theek hai — par page load half mein nahi chahiye!"
          }
        ]
      },
      {
        id: "upper-layers",
        title: "2.6 Layers 5-6-7: Session, Presentation, Application",
        cards: [
          {
            title: "🤝 Layer 5: Session — Connection Manager",
            hinglish: "<b>Session Layer</b> applications ke beech sessions establish, maintain, aur terminate karta hai.<br><br>Functions:<br>• Session establishment aur teardown<br>• Session checkpointing (crash recovery)<br>• Dialog control (who speaks when)<br><br><b>Real Examples:</b><br>• NetBIOS sessions<br>• RPC (Remote Procedure Call)<br>• SQL database session management<br>• Online exam — agar page refresh hua bhi to session alive raha!<br><br>Note: TCP/IP mein Session layer ki functions Transport layer mein absorbed hain.",
            english: "Session Layer establishes, maintains, and terminates communication sessions. Examples: NetBIOS, RPC, SQL session management.",
            analogy: "<b>Phone Call Setup:</b> Phone call mein pehle ring hota hai (session establish). Baat karte ho (session maintained). 'Bye bye' bolke rakho (session terminated). Layer 5 yahi karta hai!"
          },
          {
            title: "🔐 Layer 6: Presentation — Data Chef",
            hinglish: "<b>Presentation Layer</b> data ka 'format chef' hai — translation, encryption, compression karta hai.<br><br>Functions:<br>• <b>Data Translation</b> — EBCDIC to ASCII<br>• <b>Encryption/Decryption</b> — SSL/TLS<br>• <b>Compression</b> — JPEG, MP3, ZIP<br><br>Real Examples:<br>• HTTPS → SSL encryption (L6 ka kaam!)<br>• PNG/JPEG image encoding<br>• MP3/AAC audio compression<br>• Character encoding (UTF-8, ASCII)",
            english: "Presentation Layer handles data translation, encryption (SSL/TLS), and compression (JPEG, MP3, ZIP). Makes data presentable to the application.",
            analogy: "<b>Language Translator:</b> Socho ek document English mein aaya, aapko Hindi chahiye — Presentation layer translate karta hai. Encrypted PDF aaya — L6 decrypt karta hai. JPEG image — L6 compress karta hai!"
          },
          {
            title: "💻 Layer 7: Application — User Ki Duniya",
            hinglish: "<b>Application Layer</b> user-facing services provide karta hai — yahi wo layer hai jo aap actually use karte ho!<br><br><b>Key Protocols (yaad rakhna zaroori hai!):</b><br>• HTTP/HTTPS — Web browsing<br>• FTP/SFTP — File transfer<br>• SMTP/POP3/IMAP — Email<br>• DNS — Name resolution<br>• DHCP — IP assignment<br>• SSH/Telnet — Remote access<br>• SNMP — Network management<br><br>Layer 7 devices: Firewalls, Load Balancers, Web Proxies, Application Delivery Controllers",
            english: "Application Layer provides network services directly to user applications. Protocols: HTTP(S), FTP, SMTP, DNS, DHCP, SSH, SNMP.",
            analogy: "<b>Customer Service Counter:</b> Bank mein aap cashier se baat karte ho — cashier (Application Layer) aapki request sunti hai aur backend system (neeche ki layers) ko process karne deti hai!"
          },
          {
            title: "🎤 OSI Interview Master Questions",
            hinglish: "<b>TOP OSI Interview Questions 🎯</b><br><br><b>Q: Kaunsa layer encryption handle karta hai?</b><br>A: Layer 6 (Presentation) — SSL/TLS encryption<br><br><b>Q: TCP 3-way handshake kaunsi layer pe hota hai?</b><br>A: Layer 4 (Transport)<br><br><b>Q: Switch kaunsi layer pe kaam karta hai?</b><br>A: Layer 2. Lekin L3 Switch bhi hote hain jo Layer 3 routing bhi karte hain.<br><br><b>Q: Router kaunsi layers process karta hai?</b><br>A: L1, L2, L3 process karta hai — incoming frame decode karta hai, IP packet read karta hai, next-hop MAC ke saath new frame banata hai.",
            english: "OSI interview answers: Encryption=L6, TCP handshake=L4, Switch=L2, Router processes L1-L3.",
            analogy: "<b>Interview Trick:</b> Jab OSI puchha jaaye, pehle PDU name bolo (Frame/Packet/Segment), phir device bolo (Switch/Router), phir protocol examples do. Ye 3-part answer interviewer ko impress karta hai!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Layer 4 (Transport Layer) ke PDU ko kya kaha jata hai?",
        options: ["Frame", "Packet", "Segment", "Bits"],
        answer: 2,
        explanation: "Transport layer par data ko 'Segment' (TCP) ya 'Datagram' (UDP) bolte hain. Frame=L2, Packet=L3, Bits=L1."
      },
      {
        question: "Kaunsi layer SSL/TLS encryption handle karti hai?",
        options: ["Layer 4 Transport", "Layer 5 Session", "Layer 6 Presentation", "Layer 7 Application"],
        answer: 2,
        explanation: "Layer 6 Presentation layer encryption, decryption, aur compression handle karti hai. SSL/TLS ka L6 function hai."
      },
      {
        question: "Switch primarily kaunsi OSI layer pe kaam karta hai?",
        options: ["Layer 1 Physical", "Layer 2 Data Link", "Layer 3 Network", "Layer 4 Transport"],
        answer: 1,
        explanation: "Standard switch Layer 2 (Data Link) par kaam karta hai — MAC addresses use karke frames forward karta hai. L3 switch bhi hote hain jo routing bhi karte hain."
      },
      {
        question: "Encapsulation process mein data kis direction mein travel karta hai?",
        options: ["Layer 1 se Layer 7 tak (Bottom-Up)", "Layer 7 se Layer 1 tak (Top-Down)", "Layer 4 se Layer 7 (Middle-Up)", "Koi direction nahi hota"],
        answer: 1,
        explanation: "Encapsulation sender side par hota hai — Application (L7) se Physical (L1) tak. Har layer header add karti hai. De-encapsulation receiver par L1 se L7 tak hota hai."
      },
      {
        question: "OSI Model mein 'Packet' kaunsi layer ka PDU hai?",
        options: ["Layer 2 Data Link", "Layer 3 Network", "Layer 4 Transport", "Layer 5 Session"],
        answer: 1,
        explanation: "Packet = Layer 3 Network layer ka PDU. IP header (Source IP, Dest IP) Packet mein hota hai."
      },
      {
        question: "Router kaunsi OSI layers process karta hai packet forwarding ke liye?",
        options: ["Sirf Layer 3", "Layer 1, 2 aur 3", "Layer 4 se Layer 7", "Sirf Layer 1 aur 2"],
        answer: 1,
        explanation: "Router incoming Frame (L2) strip karta hai, IP Packet (L3) read karta hai, aur new Frame banata hai next-hop ke MAC address ke saath. So L1, L2, L3 sab process hota hai."
      },
      {
        question: "CSMA/CD kaunsi layer ka function hai?",
        options: ["Layer 1 Physical", "Layer 2 Data Link (MAC sub-layer)", "Layer 3 Network", "Layer 4 Transport"],
        answer: 1,
        explanation: "CSMA/CD (Carrier Sense Multiple Access with Collision Detection) Layer 2 ka MAC sub-layer function hai — half-duplex Ethernet collision management ke liye."
      }
    ]
  },

  // ========================================================================
  // TOPIC 3: TCP/IP MODEL — REAL INTERNET STACK
  // ========================================================================
  {
    id: "tcpip",
    title: "3. TCP/IP Model",
    subtitle: "Real-world Internet Stack",
    difficulty: "Medium",
    xpReward: 120,
    subtopics: [
      {
        id: "tcpip-vs-osi",
        title: "3.1 OSI vs TCP/IP — Real-World Compare",
        cards: [
          {
            title: "🌐 TCP/IP Model — Internet Ka Actual Engine",
            hinglish: "OSI model ek <b>theoretical reference</b> hai. Real internet actually <b>TCP/IP model</b> pe chalta hai.<br><br><b>TCP/IP 4 Layers:</b><br>1. Network Access (L1+L2 combined)<br>2. Internet (L3 = IP)<br>3. Transport (L4 = TCP/UDP)<br>4. Application (L5+L6+L7 combined)<br><br><b>Why TCP/IP?</b> DARPA ne 1970s mein design kiya — practical implementation ke liye. OSI baad mein standard ke roop mein aaya.",
            english: "TCP/IP model is the practical 4-layer framework the internet runs on: Network Access, Internet, Transport, and Application layers.",
            analogy: "<b>Blueprint vs Building:</b> OSI = Architect ka detailed blueprint (reference). TCP/IP = Actual banaya hua building (implementation). Dono zaroori hain — blueprint samajhne ke liye, building use karne ke liye!"
          },
          {
            title: "🔄 TCP/IP aur OSI Layer Mapping",
            hinglish: "<b>Layers Ka Mapping:</b><br><br>OSI → TCP/IP<br>L7 Application →<br>L6 Presentation → Application Layer<br>L5 Session →<br>─────────────<br>L4 Transport → Transport Layer<br>─────────────<br>L3 Network → Internet Layer<br>─────────────<br>L2 Data Link →<br>L1 Physical → Network Access Layer<br><br><b>CCNA exam important:</b> OSI model terminology use karo (Frame, Packet, Segment) — interview mein bhi!",
            english: "OSI to TCP/IP mapping: L7-L6-L5 collapse into Application; L4 stays Transport; L3 becomes Internet; L2-L1 become Network Access.",
            analogy: "<b>Menu vs Recipe:</b> OSI har step ko alag note karta hai. TCP/IP related steps combine karta hai. Dono same khana banana sikhate hain — bas detail level alag hai!"
          }
        ]
      },
      {
        id: "tcp-deep",
        title: "3.2 TCP — The Reliable Postman",
        cards: [
          {
            title: "🤝 TCP 3-Way Handshake — Connection Ka Janam",
            hinglish: "<b>TCP Connection establish kaise hoti hai? Story:</b><br><br>Tum ek website open karo (youtube.com):<br><br>1. <b>SYN</b> — Tumhara browser server ko bolta hai: 'Bhai, connection start karna hai! Mera sequence number hai 100.'<br><br>2. <b>SYN-ACK</b> — YouTube server bolta hai: 'Theek hai! Main ready hoon. Tere 100 ka ack liya, mera number hai 200.'<br><br>3. <b>ACK</b> — Browser: 'Perfect! Tere 200 ka ack liya. Ab data bhejte hain!'<br><br>Connection established! Ab data flow start.",
            english: "TCP 3-way handshake: SYN (client) → SYN-ACK (server) → ACK (client). Establishes synchronized sequence numbers for reliable data transfer.",
            analogy: "<b>Phone Call Connect:</b> Ring (SYN). 'Haan, bol?' (SYN-ACK). 'Haan, sun raha hoon' (ACK). Phir baat start. TCP bhi exactly aisa hai — pehle connect, phir data!"
          },
          {
            title: "📦 TCP Windowing & Flow Control",
            hinglish: "<b>TCP Window Size — Speed Control kaise hota hai:</b><br><br>• Receiver apna <b>Window Size</b> batata hai (kitne bytes accept kar sakta hai)<br>• Sender usi ke hisaab se data bhejta hai<br>• Data receive hua → Window slide karo (Sliding Window)<br>• Network congested? → Window size chhhota karo<br><br><b>Congestion Control:</b><br>• <b>Slow Start</b> — Connection shuru mein slowly badhao<br>• <b>Congestion Avoidance</b> — Smooth increase<br>• <b>Fast Retransmit</b> — Lost segment quickly resend",
            english: "TCP uses sliding window mechanism for flow control — receiver advertises its buffer size, sender transmits accordingly. Congestion control adjusts window dynamically.",
            analogy: "<b>Shopkeeper Analogy:</b> Aap shopkeeper ko order de rahe ho. Shopkeeper bolta hai 'meri capacity 10 items hai' — aap 10 se zyada nahi bhejte. Ye TCP window size hai — overflow se bachata hai!"
          },
          {
            title: "🔚 TCP 4-Way FIN — Connection Khatam",
            hinglish: "<b>TCP Connection Close Process (4-way FIN):</b><br><br>1. <b>FIN</b> — Client: 'Main data bhej chuka, band karna chahta hoon'<br>2. <b>ACK</b> — Server: 'Theek hai, tera FIN mila'<br>3. <b>FIN</b> — Server: 'Main bhi apna data bhej chuka hoon'<br>4. <b>ACK</b> — Client: 'Tera FIN mila, connection close'<br><br>Why 4-way? Kyunki TCP full-duplex hai — dono side independently close hote hain.<br><br>State after close: <b>TIME_WAIT</b> state kuch time ke liye.",
            english: "TCP connection termination uses 4-way FIN handshake (FIN→ACK→FIN→ACK) because each direction closes independently in full-duplex communication.",
            analogy: "<b>Phone Call End:</b> Aap: 'Chalo main rakha' (FIN). Woh: 'Theek hai' (ACK). Woh: 'Main bhi rakha' (FIN). Aap: 'Okay, bye' (ACK). 4 steps kyunki dono ne independently phone rakha!"
          }
        ]
      },
      {
        id: "udp-uses",
        title: "3.3 UDP — The Speed Racer",
        cards: [
          {
            title: "⚡ UDP — Connectionless aur Blazing Fast",
            hinglish: "<b>UDP (User Datagram Protocol)</b> ka motto hai: <b>'Jao aur bhool jao!'</b><br><br>Features:<br>• <b>No connection establishment</b> — seedha data bhejdo<br>• <b>No acknowledgment</b> — mila ya nahi, koi check nahi<br>• <b>No sequencing</b> — order guarantee nahi<br>• <b>Low overhead</b> — header sirf 8 bytes (TCP = 20+ bytes)<br>• <b>Blazing fast</b> — no wait, no retransmit<br><br><b>Uses:</b> DNS (53), DHCP (67/68), SNMP (161), VoIP, Gaming, Live Streaming",
            english: "UDP is connectionless, unreliable, and fast with only 8-byte header. Used for DNS, DHCP, VoIP, gaming, and live streaming where speed > reliability.",
            analogy: "<b>Courier vs WhatsApp Status:</b> Agar aap WhatsApp Status daalo — aap check nahi karte ki 1000 logon ne dekha ya nahi. UDP aise hai — bhejo aur bhool jao. TCP = registered post with tracking!"
          },
          {
            title: "🎮 Real Story: PUBG mein UDP kyun use hota hai?",
            hinglish: "<b>Story: PUBG ka ek match chalal raha hai...</b><br><br>Problem with TCP gaming:<br>• Ek packet miss hua → TCP retransmit karega<br>• Retransmit mein 50-100ms delay<br>• Teri position update 100ms late hui<br>• Enemy ne tujhe dekha, tune nahi dekha<br>• <b>Lag = Death! 💀</b><br><br>UDP solution:<br>• Packet miss hua? → New position packet already aa raha hai!<br>• 10ms later latest position — accurate!<br>• No retransmit needed — stale position data useless anyway<br><br>Isliye gaming = UDP!",
            english: "Gaming uses UDP because stale retransmitted position data is useless. New position packets arrive faster than TCP retransmission, reducing lag.",
            analogy: "<b>Live Match Commentary:</b> Agar cricket mein ball bowled ki commentary miss ho gayi to koi baat nahi — अगली ball ki commentary fresh aayegi. Miss hua audio retransmit karna useless hai!"
          }
        ]
      },
      {
        id: "dns-story",
        title: "3.4 Story: Jab Aapne YouTube Khola...",
        cards: [
          {
            title: "🎬 STORY: YouTube.com kholne pe kya hota hai? Part 1",
            hinglish: "<b>Complete Network Journey — Step by Step:</b><br><br><b>Step 1: DNS Query</b><br>Browser bolta hai: 'Mujhe youtube.com ka IP chahiye!'<br>→ OS cache check (agar pehle gaya tha)<br>→ Router DNS (192.168.1.1) se pucha<br>→ ISP DNS Server (8.8.8.8) se pucha<br>→ Root DNS → .com DNS → YouTube DNS<br>→ Mila! youtube.com = 142.250.195.174<br><br><b>Step 2: TCP Connection</b><br>Browser IP pe TCP 3-way handshake (Port 443 HTTPS)<br>SYN → SYN-ACK → ACK",
            english: "When you open YouTube: DNS resolution first (cache→router→ISP→root→authoritative), then TCP 3-way handshake to YouTube's IP on port 443.",
            analogy: "<b>Restaurant Call:</b> Pehle Google Maps se number dhundha (DNS). Phir call lagai aur line connected (TCP handshake). Phir order diya (HTTP request). Phir food aaya (response)!"
          },
          {
            title: "🎬 STORY: YouTube.com kholne pe kya hota hai? Part 2",
            hinglish: "<b>Step 3: HTTPS Request</b><br>TCP connection ke baad, browser HTTP GET request bhejta hai:<br>'GET /index.html HTTP/1.1 Host: youtube.com'<br><br><b>Step 4: Packet Journey</b><br>→ App layer: HTTP request<br>→ L6: TLS encrypt<br>→ L4: TCP segment (Port 443)<br>→ L3: IP packet (Dest: 142.250.x.x)<br>→ L2: Ethernet frame (Router ka MAC)<br>→ L1: Electrical/fiber signals<br><br><b>Step 5: YouTube Server ka Response</b><br>→ HTML page, JavaScript, CSS — sab TCP segments mein aata hai<br>→ Video stream UDP mein aata hai!",
            english: "HTTPS request follows OSI encapsulation, travels through ISP routers to YouTube CDN, and HTML/JavaScript arrives via TCP while video stream uses UDP/QUIC.",
            analogy: "<b>Pizza Delivery:</b> Order (HTTP request) gaya. Kitchen ne pizza banaya (server processed). Delivery boy (router/ISP) lekar aaya. Aapne unpacked kiya (de-encapsulation). Pizza khaya (browser rendered page)!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "TCP 3-Way Handshake ka correct sequence kya hai?",
        options: ["SYN → ACK → SYN-ACK", "SYN → SYN-ACK → ACK", "ACK → SYN → FIN", "SYN → FIN → ACK"],
        answer: 1,
        explanation: "TCP 3-way handshake: Client SYN bhejta hai, Server SYN-ACK reply karta hai, Client ACK bhejta hai. Connection established!"
      },
      {
        question: "Live PUBG gaming aur live video streaming mein kaunsa protocol prefer hota hai?",
        options: ["TCP", "UDP", "FTP", "HTTP"],
        answer: 1,
        explanation: "Real-time gaming aur live streaming mein speed critical hai. Retransmitted stale data useless hota hai. UDP low overhead aur no wait time provide karta hai."
      },
      {
        question: "DNS typically kaunsa port use karta hai?",
        options: ["Port 80", "Port 443", "Port 53", "Port 25"],
        answer: 2,
        explanation: "DNS (Domain Name System) port 53 use karta hai — typically UDP mein queries ke liye, aur large responses ya zone transfers ke liye TCP."
      },
      {
        question: "TCP header ka minimum size kya hota hai?",
        options: ["8 bytes", "20 bytes", "64 bytes", "1500 bytes"],
        answer: 1,
        explanation: "TCP header minimum 20 bytes ka hota hai. UDP header sirf 8 bytes ka hota hai (Source Port + Dest Port + Length + Checksum). Isliye UDP faster hai."
      },
      {
        question: "TCP aur UDP mein sabse important difference kya hai?",
        options: ["TCP Layer 4 hai, UDP Layer 3 hai", "TCP reliable & connection-oriented, UDP unreliable & connectionless", "UDP ports use nahi karta", "TCP sirf IPv4 pe kaam karta hai"],
        answer: 1,
        explanation: "TCP = Connection-oriented, reliable, ordered delivery, flow control, congestion control. UDP = Connectionless, unreliable, no ordering, no flow control — but much faster."
      }
    ]
  },

  // ========================================================================
  // TOPIC 4: IP ADDRESSING — DEEP EXPANSION
  // ========================================================================
  {
    id: "ip",
    title: "4. IP Addressing",
    subtitle: "Dotted Decimal Network IDs",
    difficulty: "Medium",
    xpReward: 180,
    subtopics: [
      {
        id: "ipv4-basics",
        title: "4.1 IPv4 Format — Ghar Ka Address",
        cards: [
          {
            title: "📮 IPv4 — 32-Bit Address System",
            hinglish: "<b>IPv4 Address</b> ek <b>32-bit binary number</b> hai jo 4 groups (octets) mein divide hota hai, dotted-decimal format mein likha jaata hai.<br><br>Format: <code>192.168.1.100</code><br><br>Binary mein: <code>11000000.10101000.00000001.01100100</code><br><br>Each octet = 8 bits → 0-255 range<br>Total possible addresses: <b>2^32 = 4.29 billion</b><br><br>Problem: 4.29 billion addresses duniya ke sab devices ke liye kaafi nahi — isliye IPv6 aaya!",
            english: "IPv4 uses 32-bit addresses in dotted-decimal notation. 4 octets, each 0-255, giving 4.29 billion total addresses — now exhausted, driving IPv6 adoption.",
            analogy: "<b>Phone Number System:</b> Jaise phone number mein country code + area code + local number hota hai, IPv4 mein bhi Network part + Host part hota hai. Subnet mask batata hai konsa hissa kya hai!"
          },
          {
            title: "🏫 IP Address Classes — A, B, C, D, E",
            hinglish: "<b>Classful Addressing (Old System, CCNA ke liye zaroori!):</b><br><br>• <b>Class A</b>: 1.0.0.0 – 126.0.0.0 | Mask: /8 | Large corps (IBM, MIT)<br>• <b>Class B</b>: 128.0.0.0 – 191.255.0.0 | Mask: /16 | Universities<br>• <b>Class C</b>: 192.0.0.0 – 223.255.255.0 | Mask: /24 | Small orgs<br>• <b>Class D</b>: 224.0.0.0 – 239.255.255.255 | Multicast<br>• <b>Class E</b>: 240.0.0.0+ | Research/Reserved<br><br>127.0.0.0/8 = Loopback (reserved, not routable!)",
            english: "IPv4 classful addressing: Class A (/8, large), Class B (/16, medium), Class C (/24, small). Class D for multicast, Class E reserved.",
            analogy: "<b>Bungalow vs Flat vs Room:</b> Class A = Bungalow (16M rooms). Class B = Apartment building (65K flats). Class C = Studio apartment (254 residents). Sab ke size alag!"
          },
          {
            title: "🔒 Private vs Public IP — Ghar vs Dunia",
            hinglish: "<b>Private IP Ranges (RFC 1918):</b><br>• Class A Private: <b>10.0.0.0 – 10.255.255.255</b> (/8)<br>• Class B Private: <b>172.16.0.0 – 172.31.255.255</b> (/12)<br>• Class C Private: <b>192.168.0.0 – 192.168.255.255</b> (/16)<br><br><b>Private IPs internet par routable nahi hain!</b><br><br>Public IP: ISP deta hai, globally unique<br>NAT: Private → Public translation (router karta hai)<br><br><b>APIPA:</b> 169.254.0.0/16 — DHCP fail hone par auto-assign",
            english: "Private IPs (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Not routable on internet. NAT translates private to public. APIPA (169.254.x.x) auto-assigns when DHCP fails.",
            analogy: "<b>Intercom vs Mobile:</b> Office intercom 'extension 101' internal mein kaam karta hai (Private IP). Mobile number internationally reach karta hai (Public IP). NAT = Receptionist jo intercom to mobile calls connect karta hai!"
          },
          {
            title: "🔁 Special IP Addresses — Reserved Territory",
            hinglish: "<b>Special Reserved IPs — Exam Mein Aate Hain!</b><br><br>• <b>127.0.0.1</b> — Loopback (ping karo NIC test hoti hai, wire par nahi jaata)<br>• <b>0.0.0.0</b> — Default route / unspecified address<br>• <b>255.255.255.255</b> — Limited broadcast<br>• <b>169.254.x.x</b> — APIPA (DHCP fail)<br>• <b>192.0.2.0/24</b> — TEST-NET (documentation)<br><br><b>Network & Broadcast:</b><br>• Network ID = first address (.0) — devices ko assign nahi<br>• Broadcast = last address (.255) — devices ko assign nahi",
            english: "Special IPs: 127.0.0.1 (loopback), 0.0.0.0 (default/unspecified), 255.255.255.255 (broadcast), 169.254.x.x (APIPA). First and last of subnet are network/broadcast IDs.",
            analogy: "<b>Apartment Block:</b> Ground floor office (Network ID) aur rooftop terrace (Broadcast) sab ke use ke liye reserved hain — kisi ko flat (host address) nahi milti!"
          },
          {
            title: "⚠️ EXAM TRAP: Class aur Private Range Confusion",
            hinglish: "<b>SUPER COMMON EXAM TRAP! 🚨</b><br><br>❌ 'Class B sirf private hai' → GALAT!<br>✅ 172.16-31 private Class B hain, baaki Class B public hain<br><br>❌ '10.x.x.x sirf Class A' → Aadha sahi<br>✅ 10.0.0.0/8 Class A range, aur yahi private range bhi hai<br><br>❌ 'APIPA = DHCP assigned' → GALAT!<br>✅ APIPA tab hota hai jab DHCP fail ho<br><br><b>Quick Test:</b> 192.168.1.1 → Class C? ✅ Private? ✅<br>172.20.1.1 → Class B? ✅ Private? ✅ (172.16-31 range)",
            english: "Exam traps: Not all Class B is private (only 172.16-31). APIPA is self-assigned when DHCP fails, not DHCP-assigned.",
            analogy: "<b>Trap Detector:</b> Exam mein har IP question mein 2 cheezein check karo: Class (first octet) aur Private/Public (RFC 1918 ranges). Dono alag concepts hain!"
          }
        ]
      },
      {
        id: "binary-conversion",
        title: "4.2 Binary Conversion — Numbers Ki Duniya",
        cards: [
          {
            title: "🔢 Decimal to Binary — Practical Method",
            hinglish: "<b>IP Address Binary Conversion — Zaroori Skill!</b><br><br><b>Powers of 2 memorize karo:</b><br>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1<br><br><b>Example: 192 convert karo</b><br>192 ≥ 128? ✅ → bit=1, remainder=64<br>64 ≥ 64? ✅ → bit=1, remainder=0<br>32 ≤ 0? ❌ → bit=0<br>16 ≤ 0? ❌ → bit=0...<br><b>192 = 11000000</b><br><br><b>Example: 255 = 11111111 (all 1s)</b><br><b>Example: 0 = 00000000 (all 0s)</b>",
            english: "Binary conversion: use power-of-2 positions (128,64,32,16,8,4,2,1). 192=11000000, 255=11111111, 168=10101000.",
            analogy: "<b>Light Switch Analogy:</b> 8 switches hain (128,64,32,16,8,4,2,1). Jo 'ON' hain unhe add karo. 192 ke liye: 128 ON + 64 ON = 192. Binary = 11000000!"
          },
          {
            title: "📐 Subnet Mask Binary — Network vs Host",
            hinglish: "<b>Subnet Mask kya batata hai:</b><br><br>IP: 192.168.1.100 → <code>11000000.10101000.00000001.01100100</code><br>Mask: 255.255.255.0 → <code>11111111.11111111.11111111.00000000</code><br><br>• Mask ka <b>1s = Network portion</b><br>• Mask ka <b>0s = Host portion</b><br><br>AND operation se Network ID nikalo:<br>IP AND Mask = Network ID<br><code>192.168.1.100 AND 255.255.255.0 = 192.168.1.0</code><br><br>Network ID = 192.168.1.0, Host = 100",
            english: "Subnet mask binary 1s define network portion, 0s define host portion. IP AND mask = Network ID. Determines which part identifies the network vs individual host.",
            analogy: "<b>Address Format:</b> Full address = 'Mumbai, Andheri, Building A, Flat 100'. Network ID = 'Mumbai, Andheri, Building A' (1s in mask). Host = 'Flat 100' (0s in mask)!"
          }
        ]
      },
      {
        id: "nat-basics",
        title: "4.3 NAT — Private Ko Public Banana",
        cards: [
          {
            title: "🔄 NAT — Network Address Translation",
            hinglish: "<b>NAT Problem solve karta hai:</b> Aapke ghar mein 10 devices hain — sabke paas Private IP hai. Internet pe Public IP chahiye. ISP ne aapko ek Public IP di. NAT kaise manage karta hai?<br><br><b>NAT Router kya karta hai:</b><br>1. PC (192.168.1.10) → YouTube request<br>2. Router: 'Private IP → replace with Public IP (203.0.113.5)'<br>3. NAT Table mein entry: 192.168.1.10:1024 ↔ 203.0.113.5:5024<br>4. YouTube response aaya → NAT table check → 192.168.1.10 ko forward",
            english: "NAT (Network Address Translation) translates private IPs to public IP, maintaining a translation table to map return traffic to correct internal hosts.",
            cli: [
              { cmd: "show ip nat translations", desc: "Active NAT translation entries dekho — inside local to inside global mappings." }
            ]
          },
          {
            title: "📋 NAT Types — Static, Dynamic, PAT",
            hinglish: "<b>3 Types of NAT:</b><br><br>1. <b>Static NAT</b>: One private IP → One public IP (1:1). Servers ke liye (web server jisko bahar se access karna ho).<br><br>2. <b>Dynamic NAT</b>: Pool of public IPs available. Private IP → koi bhi available public IP. Limited by pool size.<br><br>3. <b>PAT (Port Address Translation) / NAT Overload</b>: Multiple private IPs → ONE public IP using different port numbers. Ye sabse common hai (aapka home router PAT karta hai!)",
            english: "NAT types: Static (1:1 permanent), Dynamic (pool-based), PAT/Overload (many:1 using port numbers). PAT is most common — enables entire LAN to share one public IP.",
            analogy: "<b>Hotel Reception Analogy:</b> Static NAT = Specific room (Room 101) ka ek permanent extension number. Dynamic NAT = Koi bhi available room mein guest. PAT = Ek number se sab rooms reach (extension differentiate karke)!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Kaunsa IP address range Class C ka valid Private IP range hai?",
        options: ["10.0.0.0 - 10.255.255.255", "172.16.0.0 - 172.31.255.255", "192.168.0.0 - 192.168.255.255", "169.254.0.0 - 169.254.255.255"],
        answer: 2,
        explanation: "192.168.0.0/16 Class C ka private range hai (RFC 1918). 10.0.0.0/8 Class A private, 172.16.0.0/12 Class B private hai."
      },
      {
        question: "Kisi device ko IP 169.254.1.100 mila — iska matlab kya hai?",
        options: ["DHCP ne successfully IP assign ki", "Device Class B range mein hai", "DHCP fail hua, APIPA auto-assign hua", "Public IP assign hua"],
        answer: 2,
        explanation: "169.254.0.0/16 APIPA range hai — jab DHCP server se IP nahi mili, Windows/OS automatically is range se IP self-assign karta hai. Network issue indicate karta hai."
      },
      {
        question: "192 ko binary mein convert karo (8-bit):?",
        options: ["10000000", "11000000", "11100000", "10100000"],
        answer: 1,
        explanation: "192 = 128+64 = 11000000. Powers: 128✅+64✅+32❌+16❌+8❌+4❌+2❌+1❌ = 11000000."
      },
      {
        question: "Loopback address kya hai aur iska use kya hai?",
        options: ["10.0.0.1 — Private network testing", "127.0.0.1 — Own device ki network stack test karna", "192.168.1.1 — Default gateway", "255.255.255.255 — Broadcast"],
        answer: 1,
        explanation: "127.0.0.1 loopback address hai. Ping 127.0.0.1 karo — packets actual wire par nahi jaate, apni hi NIC ka software test hota hai."
      },
      {
        question: "PAT (Port Address Translation) aur simple Dynamic NAT mein kya fark hai?",
        options: ["Koi fark nahi, same cheez hai", "PAT ek public IP se many private IPs ko port numbers se differentiate karta hai", "PAT sirf servers ke liye hai", "Dynamic NAT me port numbers nahi hote aur PAT mein private IPs nahi"],
        answer: 1,
        explanation: "PAT (aka NAT Overload) multiple private IPs ko ONE public IP share karvata hai, port numbers se differentiate karke. Dynamic NAT multiple public IPs ka pool use karta hai."
      },
      {
        question: "Class B ka default subnet mask kya hai?",
        options: ["255.0.0.0 (/8)", "255.255.0.0 (/16)", "255.255.255.0 (/24)", "255.255.255.128 (/25)"],
        answer: 1,
        explanation: "Class B default mask = 255.255.0.0 (/16). Class A = 255.0.0.0 (/8). Class C = 255.255.255.0 (/24)."
      }
    ]
  },

  // ========================================================================
  // TOPIC 5: SUBNETTING MASTERCLASS
  // ========================================================================
  {
    id: "subnetting",
    title: "5. Subnetting Masterclass",
    subtitle: "Bit Borrowing & CIDR Masks",
    difficulty: "Hard",
    xpReward: 250,
    labId: "subnetting-calculator",
    subtopics: [
      {
        id: "subnet-concepts",
        title: "5.1 Subnetting Ki Zaroorat — Kyun?",
        cards: [
          {
            title: "🏗️ Subnetting Kyun Zaroori Hai?",
            hinglish: "<b>Problem without subnetting:</b><br>Socho ek company ko 300 employees ke liye IPs chahiye. Class C mein 254 hosts — kaafi nahi! Class B mein 65,534 hosts — bahut zyada (wastage!).<br><br><b>Subnetting ke fayde:</b><br>1. <b>IP Address conservation</b> — exact zaroorat ke hisaab se<br>2. <b>Reduced broadcast traffic</b> — har subnet ka apna broadcast domain<br>3. <b>Better security</b> — departments isolated<br>4. <b>Easier troubleshooting</b> — chhote networks manage karna aasaan",
            english: "Subnetting partitions a network into smaller segments to conserve IPs, reduce broadcast traffic, improve security, and simplify management.",
            analogy: "<b>Joint Family Partition:</b> Ek bada ghar (Class C). Family ne deewar khadd ki (Subnet mask). Ab har kamra (subnet) ka alag entrance, alag address — fir bhi ek building mein!"
          },
          {
            title: "🔬 CIDR Notation — /24 Ka Matlab Kya Hai?",
            hinglish: "<b>CIDR (Classless Inter-Domain Routing):</b><br><br>/24 matlab = 24 bits network, 8 bits host<br><br>Quick reference:<br>• /8 = 255.0.0.0 = 16M hosts (Class A)<br>• /16 = 255.255.0.0 = 65K hosts (Class B)<br>• /24 = 255.255.255.0 = 254 hosts (Class C)<br>• /25 = 255.255.255.128 = 126 hosts<br>• /26 = 255.255.255.192 = 62 hosts<br>• /27 = 255.255.255.224 = 30 hosts<br>• /28 = 255.255.255.240 = 14 hosts<br>• /30 = 255.255.255.252 = 2 hosts (P2P links!)",
            english: "CIDR notation /n means n network bits. Common: /24=254 hosts, /25=126, /26=62, /27=30, /28=14, /30=2 (point-to-point links).",
            analogy: "<b>Cake Cutting:</b> /24 = Full cake (254 pieces). /25 = Half cake (126 pieces). /26 = Quarter (62). Jitna slice karoge, pieces chhoti hongi but zyada tukde!"
          }
        ]
      },
      {
        id: "magic-trick",
        title: "5.2 Magic Number Trick — Subnetting Shortcut",
        cards: [
          {
            title: "✨ Magic Number Method — 60 Second Subnetting",
            hinglish: "<b>Step-by-Step Magic Number Trick:</b><br><br><b>Question:</b> 192.168.1.0/27 ka subnet info nikalo.<br><br>1. <b>Magic Number</b>: 256 - 224 (last octet of mask) = <b>32</b><br>2. <b>Subnets</b>: 2^3 = 8 subnets (3 bits borrowed)<br>3. <b>Hosts</b>: 2^5 - 2 = 30 usable hosts per subnet<br>4. <b>Ranges</b>: 0, 32, 64, 96, 128, 160, 192, 224<br><br>Subnet kaunsa hai? 192.168.1.50 → between 32 aur 64 → Subnet 192.168.1.32<br>Range: .33 to .62 usable, .63 broadcast",
            english: "Magic number method: 256 - interesting octet of mask = block size. Subnets start at multiples of block size. Usable hosts = block size - 2.",
            analogy: "<b>Building Floors:</b> Magic number = Floor height (32 meters). Floors 0, 32, 64, 96... Heights. Koi IP is mein kahan hai? Nearest lower multiple mein!"
          },
          {
            title: "📐 Subnetting Design — Office Network",
            hinglish: "<b>Real Scenario: Office Network Design</b><br><br>Company chahti hai 192.168.10.0/24 se 4 departments ke liye subnets:<br>• HR: 50 hosts<br>• Dev: 25 hosts<br>• Finance: 10 hosts<br>• Management: 5 hosts<br><br><b>Solution (VLSM):</b><br>• HR: /26 (62 hosts) → 192.168.10.0/26<br>• Dev: /27 (30 hosts) → 192.168.10.64/27<br>• Finance: /28 (14 hosts) → 192.168.10.96/28<br>• Mgmt: /29 (6 hosts) → 192.168.10.112/29<br><br>VLSM = Variable Length Subnet Masking!",
            english: "VLSM (Variable Length Subnet Masking) allows different subnet sizes within the same major network, optimizing IP address utilization.",
            analogy: "<b>Hotel Rooms:</b> Ground floor = Big conference hall (HR, /26). 1st floor = Meeting rooms (Dev, /27). 2nd floor = Small offices (Finance, /28). Penthouse = Executive suite (Mgmt, /29)!"
          },
          {
            title: "⚠️ Common Subnetting Exam Mistakes",
            hinglish: "<b>TOP SUBNETTING MISTAKES 🚨</b><br><br>❌ Network ID hosts ko assign karna → /27 mein .0 host nahi hai!<br>❌ Broadcast ID use karna → .31 use nahi hota<br>❌ Hosts calculate mein -2 bhoolna → 2^5 = 32, usable = 30<br>❌ /30 mein 0 hosts poochna → 2 hosts hain (P2P links ke liye perfect!)<br>❌ Slash notation wrong → /24 = 255.255.255.0, /25 ≠ 255.255.255.0<br><br><b>Golden Rules:</b><br>• Network ID = First address (never assign)<br>• Broadcast = Last address (never assign)<br>• Usable = 2^(host bits) - 2",
            english: "Subnetting mistakes: assigning network/broadcast IDs as host addresses, forgetting to subtract 2, wrong slash-to-mask conversion.",
            analogy: "<b>Apartment Block Rule:</b> Flat 0 = Society Office (Network ID). Last flat = Rooftop (Broadcast). In dono mein koi resident nahi reh sakta — ye 'reserved' hain!"
          }
        ]
      },
      {
        id: "subnet-practice",
        title: "5.3 Practice Scenarios — Aadat Banao",
        cards: [
          {
            title: "🎯 Subnetting Practice — 5 Quick Calculations",
            hinglish: "<b>Practice Set — Khud karo phir check karo:</b><br><br>1. 10.0.0.0/8 — Hosts per subnet?<br>   Answer: 2^24 - 2 = 16,777,214<br><br>2. 172.16.0.0/20 — Magic number? Hosts?<br>   Answer: 256-240=16, 2^12-2=4094<br><br>3. 192.168.1.0/29 — Usable hosts?<br>   Answer: 2^3-2 = 6 hosts<br><br>4. 192.168.5.65 /27 — Subnet ID aur Broadcast?<br>   Answer: Subnet 192.168.5.64, Broadcast 192.168.5.95<br><br>5. /30 = kitne hosts? Why commonly used?<br>   Answer: 2 hosts — Router-to-router links ke liye!",
            english: "Subnetting practice: /8 gives 16M hosts, /20 gives 4094 hosts, /29 gives 6 hosts, /30 gives 2 hosts (router P2P links).",
            analogy: "<b>Exam Prep:</b> Subnetting ek sport ki tarah hai — practice se speed aati hai. Pehle slow karo, phir speed. Cisco exam mein time limit hoti hai — practice zaroori hai!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Agar Subnet Mask 255.255.255.192 hai, to Magic Number (block size) kya hoga?",
        options: ["32", "64", "128", "16"],
        answer: 1,
        explanation: "Magic Number = 256 - 192 = 64. Subnets 0, 64, 128, 192 pe start honge. Har subnet mein 64-2=62 usable hosts."
      },
      {
        question: "/27 subnet mein kitne usable host addresses hote hain?",
        options: ["32", "30", "28", "34"],
        answer: 1,
        explanation: "/27 mein host bits = 32-27=5. Total = 2^5 = 32. Usable = 32-2 = 30 (Network ID aur Broadcast minus)."
      },
      {
        question: "192.168.1.200 ka subnet kya hoga agar mask /27 hai?",
        options: ["192.168.1.192", "192.168.1.224", "192.168.1.160", "192.168.1.128"],
        answer: 0,
        explanation: "Magic number = 256-224=32. Subnets: 0,32,64,96,128,160,192,224. 200 is between 192 and 224 → Subnet = 192.168.1.192."
      },
      {
        question: "VLSM ka main advantage kya hai?",
        options: ["Same size subnets force karna", "Alag sizes ke subnets same major network mein allow karna", "Public IPs save karna", "Routing protocol speed badhana"],
        answer: 1,
        explanation: "VLSM (Variable Length Subnet Masking) different-sized subnets ek hi major network mein allow karta hai — IP wastage minimize karta hai."
      },
      {
        question: "Point-to-point WAN link ke liye sabse efficient subnet mask kaunsa hai?",
        options: ["/24", "/30", "/27", "/16"],
        answer: 1,
        explanation: "/30 (255.255.255.252) sirf 2 usable hosts deta hai — router interfaces ke liye perfect. Zyada bada subnet IP wastage hai."
      }
    ]
  },

  // ========================================================================
  // TOPIC 6: SWITCHING BASICS
  // ========================================================================
  {
    id: "switching",
    title: "6. Switching Basics",
    subtitle: "L2 MAT & MAC Tables",
    difficulty: "Medium",
    xpReward: 130,
    subtopics: [
      {
        id: "switch-ops",
        title: "6.1 Switch Operations — Intelligence Ki Kahani",
        cards: [
          {
            title: "🏢 Hub vs Switch — Bewaqoof vs Intelligent",
            hinglish: "<b>Hub (Legacy — Avoid karo!)</b><br>• Incoming frame → sabhi ports pe bhejo (flood)<br>• Ek collision domain — sab share karte hain bandwidth<br>• Half-duplex forced<br>• Security zero<br><br><b>Switch (Modern — CCNA ka star!)</b><br>• MAC table (CAM) check karo → specific port pe bhejo<br>• Har port = alag collision domain<br>• Full-duplex support<br>• VLAN support, Port Security, STP<br><br>Hub = Layer 1. Switch = Layer 2.",
            english: "Hub floods all frames to all ports (single collision domain, half-duplex). Switch uses MAC table to forward frames to specific ports (separate collision domains, full-duplex).",
            analogy: "<b>Hub = Gossipy Auntie:</b> Jo bhi khabar aai, poori colony mein share kar di. Switch = Professional secretary: Sirf sahi department ko message pahunchaya, confidential!"
          },
          {
            title: "📋 Switch CAM Table — Intelligence Ka Source",
            hinglish: "<b>Switch kaise frames forward karta hai — 3 Steps:</b><br><br>1. <b>Learning</b>: Frame aaya Port 1 se. Source MAC = AA:BB:CC → CAM mein save: AA:BB:CC → Port 1<br><br>2. <b>Forwarding/Filtering</b>: Destination MAC found in CAM → sirf us port pe send (unicast forwarding)<br><br>3. <b>Flooding</b>: Destination MAC NOT in CAM → sabhi ports pe bhejo (except incoming port) — ye 'unicast flooding' hai, broadcast nahi!<br><br>CAM entries: 300 seconds aging (phir expire)<br>Show command: <code>show mac address-table</code>",
            english: "Switch CAM table operations: Learning (source MAC → port), Forwarding (known destination → specific port), Flooding (unknown destination → all ports except source).",
            cli: [
              { cmd: "show mac address-table", desc: "Switch ka complete CAM table — MAC, VLAN, aur port mappings dekho." },
              { cmd: "clear mac address-table dynamic", desc: "Dynamic CAM table entries clear karo (static entries reh jaate hain)." }
            ]
          },
          {
            title: "⚡ Switch Frame Processing Methods",
            hinglish: "<b>Switch ke 3 Forwarding Methods:</b><br><br>1. <b>Store-and-Forward</b>: Complete frame receive → CRC check → forward. Reliable, error detection, slight delay. Default modern switches.<br><br>2. <b>Cut-Through</b>: Destination MAC padha → immediately forward karna shuru. Fast, lekin errors bhi forward hote hain.<br><br>3. <b>Fragment-Free</b>: 64 bytes receive → forward. Collision check ke liye enough — balance between above two.<br><br>Modern enterprise switches: mostly Store-and-Forward.",
            english: "Switch forwarding modes: Store-and-Forward (full frame + CRC check, reliable), Cut-Through (forward on MAC read, fast), Fragment-Free (64-byte minimum).",
            analogy: "<b>Letter Checking:</b> Store-Forward = Poora letter padho, errors check karo. Cut-Through = Address padha, immediately dispatch. Fragment-Free = Pehla paragraph padha, sufficient!"
          }
        ]
      },
      {
        id: "cisco-ios-navigation",
        title: "6.2 Cisco IOS — CLI Ka Safar",
        cards: [
          {
            title: "💻 Cisco IOS Modes — Step by Step",
            hinglish: "<b>Cisco IOS 3 Main Modes:</b><br><br>1. <b>User EXEC (Router>)</b>: Read-only. Basic show, ping.<br>→ Command: <code>enable</code><br><br>2. <b>Privileged EXEC (Router#)</b>: Full show access, save/load config.<br>→ Command: <code>configure terminal</code><br><br>3. <b>Global Configuration (Router(config)#)</b>: Device-level changes.<br>→ Commands for specific areas:<br>• <code>interface fa0/0</code> → Interface config mode<br>• <code>router ospf 10</code> → Routing protocol mode<br>• <code>line vty 0 4</code> → VTY line config<br><br>Exit: <code>exit</code> ya <code>end</code> (back to privileged)",
            english: "Cisco IOS modes: User EXEC (>) → Privileged EXEC (#) via 'enable' → Global Config (config)# via 'configure terminal'. Navigate with exit/end.",
            cli: [
              { cmd: "enable", desc: "User EXEC se Privileged EXEC mein jaao." },
              { cmd: "configure terminal", desc: "Privileged se Global Configuration mein jaao." },
              { cmd: "end", desc: "Kisi bhi config mode se seedha Privileged EXEC mein jaao (shortcut)." },
              { cmd: "exit", desc: "Ek level peeche jaao (interface → config → priv → user)." }
            ]
          },
          {
            title: "🔧 Essential Show Commands — Network Ka X-Ray",
            hinglish: "<b>Must-Know Show Commands — Interview aur Exam ke liye:</b><br><br>• <code>show version</code> — IOS version, uptime, memory, interfaces<br>• <code>show interfaces</code> — All interfaces status aur counters<br>• <code>show ip interface brief</code> — Clean IP/status summary<br>• <code>show running-config</code> — Current active config<br>• <code>show startup-config</code> — Saved config (NVRAM)<br>• <code>show mac address-table</code> — Switch CAM table<br>• <code>show vlan brief</code> — VLAN assignments<br>• <code>show ip route</code> — Routing table<br>• <code>show ip ospf neighbor</code> — OSPF neighbors",
            english: "Essential show commands: version, interfaces, ip interface brief, running-config, mac address-table, vlan brief, ip route, ospf neighbor.",
            cli: [
              { cmd: "show ip interface brief", desc: "All interfaces ka IP address aur Line/Protocol status quick summary." },
              { cmd: "show running-config", desc: "RAM mein active configuration — what's currently running." }
            ]
          },
          {
            title: "💾 Saving Config — NVRAM vs RAM",
            hinglish: "<b>CRITICAL: Config Save Karna!</b><br><br>• <b>RAM</b>: Running config — power off = data lost!<br>• <b>NVRAM</b>: Startup config — persistent, power-safe<br>• <b>Flash</b>: IOS image storage<br><br><b>Save karne ka command:</b><br><code>copy running-config startup-config</code><br>ya shortcut: <code>write memory</code> ya <code>wr</code><br><br><b>Discard karne ke liye:</b><br><code>erase startup-config</code> → NVRAM clear<br><code>reload</code> → Reboot (saved config load hoga)<br><br>⚠️ Reload se pehle hamesha save karo!",
            english: "Running-config in RAM (volatile), startup-config in NVRAM (persistent). Save with 'copy running-config startup-config' or 'write memory'.",
            cli: [
              { cmd: "copy running-config startup-config", desc: "Current running config ko NVRAM mein save karo (persistent)." },
              { cmd: "show version", desc: "IOS version, license, uptime, RAM/Flash/NVRAM size dekho." }
            ]
          }
        ]
      },
      {
        id: "switch-security-basics",
        title: "6.3 Switch Security — Port Lock Karo",
        cards: [
          {
            title: "🔒 Port Security — Unauthorized Devices Block",
            hinglish: "<b>Port Security</b> switch port ko specific MAC addresses tak limit karta hai.<br><br><b>Configuration:</b><br><code>switchport mode access</code><br><code>switchport port-security</code><br><code>switchport port-security maximum 1</code><br><code>switchport port-security mac-address sticky</code><br><br><b>Violation Modes (important for exam!):</b><br>• <b>Protect</b>: Unknown MAC → frames drop, no alert<br>• <b>Restrict</b>: Drop + SNMP alert + counter increment<br>• <b>Shutdown</b> (default!): Port err-disabled state mein jaata hai",
            english: "Port security limits MAC addresses per port. Violation modes: Protect (silent drop), Restrict (drop + log), Shutdown (err-disable port, default).",
            cli: [
              { cmd: "switchport port-security", desc: "Interface par port security enable karo." },
              { cmd: "switchport port-security maximum 2", desc: "Maximum 2 MAC addresses allow karo is port par." },
              { cmd: "switchport port-security mac-address sticky", desc: "Dynamically connected MAC addresses ko config mein save karo." },
              { cmd: "show port-security interface fa0/1", desc: "Port security status, violation count, sticky MACs dekho." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Switch ke MAC address table mein agar destination address nahi milta, tab switch kya karta hai?",
        options: ["Frame drop kar deta hai", "Control plane par bhejta hai", "Source port chhod kar baki sabhi active ports par flood karta hai", "ARP request bhejta hai"],
        answer: 2,
        explanation: "Jab destination MAC table mein nahi hota — 'Unicast Flooding' hoti hai. Switch sabhi ports par frame bhejta hai (except incoming port). Ye Broadcast nahi hai — Unicast Flooding hai!"
      },
      {
        question: "Switch CAM table mein dynamic entries kitne seconds baad expire hoti hain (default)?",
        options: ["60 seconds", "300 seconds", "600 seconds", "Never expire"],
        answer: 1,
        explanation: "Default aging time 300 seconds (5 minutes) hota hai. Agar is time mein MAC se traffic nahi aaya to entry expire ho jaati hai."
      },
      {
        question: "Port Security mein default violation mode kya hai?",
        options: ["Protect", "Restrict", "Shutdown", "Drop"],
        answer: 2,
        explanation: "Default violation mode 'Shutdown' hai — unauthorized MAC detect hone par port err-disabled state mein chala jaata hai. Admin ko manually 'no shutdown' se recover karna padta hai."
      },
      {
        question: "Running-config aur startup-config mein kya fark hai?",
        options: ["Dono same hote hain", "Running-config RAM mein (volatile), startup-config NVRAM mein (persistent)", "Startup-config current hai, running-config saved hai", "Dono Flash mein hote hain"],
        answer: 1,
        explanation: "Running-config RAM mein hota hai — power off se delete. Startup-config NVRAM mein — persistent across reboots. 'copy run start' se running ko startup mein save karo!"
      },
      {
        question: "Cisco IOS mein 'configure terminal' command kahan se chalaya ja sakta hai?",
        options: ["User EXEC mode (>)", "Privileged EXEC mode (#)", "Interface config mode", "Kisi bhi mode se"],
        answer: 1,
        explanation: "'configure terminal' sirf Privileged EXEC mode (#) se chalaya ja sakta hai. Pehle 'enable' se Privileged mein jaana padta hai."
      }
    ]
  },

  // ========================================================================
  // TOPIC 7: VLANs & TRUNKING
  // ========================================================================
  {
    id: "vlan",
    title: "7. VLANs & Trunking",
    subtitle: "802.1Q Broadcast Isolation",
    difficulty: "Hard",
    xpReward: 200,
    labId: "vlan-isolation",
    subtopics: [
      {
        id: "vlan-basics",
        title: "7.1 VLAN — Virtual Office Partition",
        cards: [
          {
            title: "🏢 VLAN — Logical Network Separation",
            hinglish: "<b>VLAN (Virtual LAN)</b> ek physical switch ko multiple logical switches mein divide karta hai.<br><br><b>Kyun zaroori hai?</b><br>Ek 48-port switch par 100 log connected hain — HR, Developers, Finance, Guests. Problem:<br>• HR ki confidential files Developers bhi dekh sakta tha<br>• Guests same broadcast domain mein the<br>• Ek DHCP broadcast = sabhi 100 log disturb<br><br><b>VLAN Solution:</b><br>• HR = VLAN 10 → Apna broadcast domain<br>• Dev = VLAN 20 → Alag domain<br>• Finance = VLAN 30 → Totally isolated<br>• Guest = VLAN 40 → Internet only",
            english: "VLANs logically segment a physical switch into multiple broadcast domains, providing traffic isolation, security, and flexibility without additional hardware.",
            analogy: "<b>Office Soundproof Cabin:</b> Ek bada hall mein alag departments ke liye soundproof cabins bana do — sab ek building mein hain par alag alag conversation ho rahi hai. VLAN exactly yahi karta hai!"
          },
          {
            title: "⚙️ VLAN Configuration — Cisco Commands",
            hinglish: "<b>VLAN Create aur Configure karna:</b><br><br>Step 1: VLAN create karo<br><code>Switch(config)# vlan 10</code><br><code>Switch(config-vlan)# name HR_Dept</code><br><br>Step 2: Port ko VLAN assign karo (Access port)<br><code>Switch(config)# interface fa0/1</code><br><code>Switch(config-if)# switchport mode access</code><br><code>Switch(config-if)# switchport access vlan 10</code><br><br>Step 3: Verify<br><code>Switch# show vlan brief</code>",
            english: "VLAN config: create VLAN in global config, assign access ports to VLAN, verify with show vlan brief.",
            cli: [
              { cmd: "vlan 10", desc: "VLAN 10 create karo (global config mode mein)." },
              { cmd: "name HR_Dept", desc: "VLAN ko descriptive name do." },
              { cmd: "switchport mode access", desc: "Interface ko access mode set karo (single VLAN)." },
              { cmd: "switchport access vlan 10", desc: "Interface ko VLAN 10 mein assign karo." },
              { cmd: "show vlan brief", desc: "VLAN IDs, names aur port assignments verify karo." }
            ]
          },
          {
            title: "🎯 Access vs Trunk Ports — Key Difference",
            hinglish: "<b>Access Port:</b><br>• Sirf <b>ek VLAN</b> ka traffic carry karta hai<br>• End devices (PCs, Phones, Printers) connect hote hain<br>• Frame untagged hoti hai<br><br><b>Trunk Port:</b><br>• <b>Multiple VLANs</b> ka traffic carry karta hai<br>• Switch-to-Switch, Switch-to-Router links<br>• 802.1Q tags add karta hai har frame mein<br><br><b>Native VLAN:</b><br>• Trunk par untagged traffic ka VLAN (default VLAN 1)<br>• Dono side same native VLAN hona chahiye!",
            english: "Access ports carry one VLAN (end devices, untagged). Trunk ports carry multiple VLANs (switch-to-switch/router links, 802.1Q tagged). Native VLAN carries untagged frames on trunk.",
            analogy: "<b>Road vs Highway:</b> Access port = Single lane road (sirf ek gaadi ka rasta). Trunk port = National Highway (multiple lanes, har lane ka color alag tagged hota hai!)"
          }
        ]
      },
      {
        id: "vlan-trunking",
        title: "7.2 Trunk Ports & 802.1Q — Multi-VLAN Highway",
        cards: [
          {
            title: "🏷️ 802.1Q Tagging — VLAN ID Frame mein",
            hinglish: "<b>802.1Q (dot1q)</b> standard trunking protocol hai.<br><br><b>VLAN Tag kya add karta hai?</b><br>Normal Ethernet frame mein ek <b>4-byte 802.1Q tag</b> insert hota hai:<br>• TPID (0x8100): Tag hai ya nahi identify karna<br>• Priority bits (CoS): Quality of Service<br>• VLAN ID (12 bits): 0-4094 VLAN IDs possible<br><br><b>Trunk Configuration:</b><br><code>switchport mode trunk</code><br><code>switchport trunk encapsulation dot1q</code><br><code>switchport trunk allowed vlan 10,20,30</code>",
            english: "802.1Q inserts a 4-byte tag into Ethernet frames on trunk ports, containing VLAN ID (12 bits, 0-4094) and CoS priority bits.",
            cli: [
              { cmd: "switchport mode trunk", desc: "Interface ko trunk port banao (multiple VLANs carry karega)." },
              { cmd: "switchport trunk encapsulation dot1q", desc: "Trunk ko 802.1Q encapsulation use karne do." },
              { cmd: "switchport trunk allowed vlan 10,20,30", desc: "Sirf VLAN 10, 20, 30 trunk par allow karo." },
              { cmd: "show interfaces trunk", desc: "Trunk ports, allowed VLANs, native VLAN verify karo." }
            ]
          },
          {
            title: "🍕 Router-on-a-Stick — Inter-VLAN Routing",
            hinglish: "<b>Problem:</b> VLAN 10 ke devices VLAN 20 se communicate karna chahte hain.<br>VLANs isolated hain — switch level par ye possible nahi.<br><br><b>Solution: Router-on-a-Stick</b><br>• Switch aur Router ke beech ek trunk link<br>• Router par sub-interfaces banao:<br><code>interface g0/0.10</code><br><code>encapsulation dot1Q 10</code><br><code>ip address 192.168.10.1 255.255.255.0</code><br><br>• Devices apna default gateway = Router sub-interface set karo<br>• VLAN 10 → Router → VLAN 20 → Router decision!",
            english: "Router-on-a-Stick inter-VLAN routing: trunk link to router, sub-interfaces per VLAN with dot1Q encapsulation and IP addresses as gateways.",
            cli: [
              { cmd: "interface g0/0.10", desc: "Sub-interface create karo physical interface g0/0 par." },
              { cmd: "encapsulation dot1Q 10", desc: "Sub-interface ko VLAN 10 ke liye dot1Q tag set karo." },
              { cmd: "ip address 192.168.10.1 255.255.255.0", desc: "Sub-interface ko VLAN 10 ka gateway IP assign karo." }
            ]
          },
          {
            title: "⚠️ VLAN Troubleshooting — Common Problems",
            hinglish: "<b>VLAN Troubleshooting Checklist 🔧</b><br><br>Problem: Same VLAN mein devices ping nahi kar pa rahe<br>✅ Check: Same subnet mein hain? IP conflict nahi?<br>✅ Check: <code>show vlan brief</code> — port correct VLAN mein?<br>✅ Check: <code>show interfaces fa0/1 switchport</code> — mode access hai?<br><br>Problem: Inter-VLAN routing nahi ho rahi<br>✅ Check: Trunk link configured? <code>show interfaces trunk</code><br>✅ Check: Sub-interface correct VLAN ID?<br>✅ Check: Devices ka default gateway = Router sub-interface IP?<br>✅ Check: Router par <code>no shutdown</code> main interface par?",
            english: "VLAN troubleshooting: verify port VLAN assignment, trunk configuration, sub-interface VLAN IDs, and default gateway settings on end devices.",
            analogy: "<b>Elevator Problem:</b> Agar VLAN 10 se VLAN 20 nahi pahunch paate — Router (elevator) check karo. Trunk (elevator shaft) check karo. Sub-interface (floor button) check karo. Default gateway (building address) check karo!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Trunk ports par frame encapsulation aur VLAN tagging ke liye kaunsa standard use hota hai?",
        options: ["ISL (Inter-Switch Link)", "IEEE 802.1Q", "LACP", "VTP"],
        answer: 1,
        explanation: "IEEE 802.1Q (dot1q) industry standard open trunking protocol hai. ISL Cisco proprietary tha aur ab deprecated hai."
      },
      {
        question: "Access port aur Trunk port mein kya main difference hai?",
        options: ["Access port faster hota hai", "Access port sirf ek VLAN carry karta hai, Trunk port multiple VLANs", "Trunk port end devices se connect hota hai", "Access port ko password chahiye"],
        answer: 1,
        explanation: "Access port = ek VLAN, end devices (PCs). Trunk port = multiple VLANs tagged, switch-to-switch ya switch-to-router links."
      },
      {
        question: "Router-on-a-Stick mein kaunsa command sub-interface ko specific VLAN ke liye bind karta hai?",
        options: ["ip vlan 10", "encapsulation dot1Q 10", "switchport access vlan 10", "vlan 10 trunk"],
        answer: 1,
        explanation: "'encapsulation dot1Q 10' router sub-interface ko VLAN 10 tag ke saath associate karta hai. Iske baad us sub-interface par IP assign karo — wo VLAN 10 ka gateway ban jaata hai."
      },
      {
        question: "Native VLAN ka kya matlab hai trunk port par?",
        options: ["Sabse fast VLAN", "Untagged frames ka VLAN (default VLAN 1)", "Management VLAN", "Sabse important VLAN"],
        answer: 1,
        explanation: "Native VLAN wo VLAN hai jiske liye trunk port pe frames untagged bheje jaate hain. Default VLAN 1 hai. Dono sides par same native VLAN hona chahiye — mismatch VLAN hopping security vulnerability!"
      },
      {
        question: "VLAN ka primary benefit kya hai?",
        options: ["Bandwidth automatically badhna", "Physical network pe logical broadcast domain separation", "Internet speed increase", "Automatic IP assignment"],
        answer: 1,
        explanation: "VLANs physical switch ko multiple logical broadcast domains mein divide karte hain — security, traffic isolation, aur flexibility provide karte hain bina extra hardware ke."
      }
    ]
  },

  // ========================================================================
  // TOPIC 8: ROUTING FUNDAMENTALS
  // ========================================================================
  {
    id: "routing",
    title: "8. Routing Fundamentals",
    subtitle: "Static vs Default Route Forwarding",
    difficulty: "Medium",
    xpReward: 160,
    labId: "routing-trace",
    subtopics: [
      {
        id: "routing-basics",
        title: "8.1 How Routers Think — Decision Engine",
        cards: [
          {
            title: "🗺️ Router Kya Hai? — Network Ka GPS",
            hinglish: "<b>Router</b> different IP networks ke beech packets forward karta hai.<br><br>Router ke paas:<br>• Multiple interfaces (har ek alag network mein)<br>• Routing Table (map of all known networks)<br>• Forwarding decision logic<br><br><b>Router kya dekh ke decide karta hai:</b><br>1. Destination IP packet se nikalo<br>2. Routing table mein longest prefix match dhundho<br>3. Match mila → us interface se forward<br>4. Match nahi mila → ICMP 'Destination Unreachable' reply<br><br><b>Router Layer 3 device hai</b> — IP level par kaam karta hai!",
            english: "Router forwards packets between IP networks using routing table (longest prefix match). Layer 3 device — reads IP headers, makes per-packet forwarding decisions.",
            analogy: "<b>Google Maps se Compare:</b> Router = GPS. Routing table = Map. Destination IP = Address jo type ki. Route = Calculated path. Traffic/Cost = Metric. Alternate route = Backup path!"
          },
          {
            title: "📋 Routing Table — Router Ka Gazetteer",
            hinglish: "<b>Routing Table Entries samjho:</b><br><br><code>S 192.168.2.0/24 [1/0] via 10.1.1.2</code><br><br>• <b>S</b> = Source (Static)<br>• <b>192.168.2.0/24</b> = Destination network<br>• <b>[1/0]</b> = [Administrative Distance / Metric]<br>• <b>via 10.1.1.2</b> = Next-hop IP<br><br><b>Route Sources:</b><br>• C = Connected (directly attached)<br>• S = Static (manually configured)<br>• O = OSPF (dynamic learned)<br>• D = EIGRP<br>• R = RIP",
            english: "Routing table entry format: Source code, Network/prefix, [AD/metric], next-hop/interface. C=Connected, S=Static, O=OSPF, D=EIGRP.",
            cli: [
              { cmd: "show ip route", desc: "Complete routing table dekho — all routes with source, metric, next-hop." }
            ]
          },
          {
            title: "⚖️ Administrative Distance — Trust Score",
            hinglish: "<b>Administrative Distance (AD)</b> router ka 'trust score' hai routing protocols ke liye.<br><br>AD values (CCNA must memorize!):<br>• Connected = <b>0</b> (most trusted)<br>• Static = <b>1</b><br>• EIGRP Summary = <b>5</b><br>• eBGP = <b>20</b><br>• EIGRP = <b>90</b><br>• OSPF = <b>110</b><br>• RIP = <b>120</b><br>• Unknown = <b>255</b> (never use)<br><br>Lower AD = More trusted! Agar same network ke liye do routes hain → lower AD wala use hoga!",
            english: "Administrative Distance (AD) ranks routing information sources by trustworthiness. Lower=better: Connected=0, Static=1, EIGRP=90, OSPF=110, RIP=120.",
            analogy: "<b>Doctor vs Google:</b> Doctor (Connected, AD=0) ka advice > Specialist (Static, AD=1) > GP (OSPF, AD=110) > Google random article (RIP, AD=120). Sabse trustworthy source pehle!"
          }
        ]
      },
      {
        id: "static-routes",
        title: "8.2 Static Routing — Manual Map",
        cards: [
          {
            title: "🛠️ Static Route Configuration",
            hinglish: "<b>Static Route Syntax:</b><br><code>ip route [DEST_NETWORK] [MASK] [NEXT_HOP]</code><br><br><b>Examples:</b><br><code>ip route 192.168.2.0 255.255.255.0 10.1.1.2</code><br>→ 192.168.2.0/24 ke liye next-hop 10.1.1.2<br><br><code>ip route 0.0.0.0 0.0.0.0 100.1.1.1</code><br>→ Default route (Gateway of Last Resort)<br><br><b>When to use static?</b><br>• Small networks (1-2 routers)<br>• Stub networks (ek hi path out)<br>• Security sensitive links<br>• Bandwidth-constrained links",
            english: "Static route: ip route [destination] [mask] [next-hop]. Default route: ip route 0.0.0.0 0.0.0.0 [next-hop]. Good for small/stub networks.",
            cli: [
              { cmd: "ip route 192.168.2.0 255.255.255.0 10.1.1.2", desc: "Static route: 192.168.2.0/24 network tak next-hop 10.1.1.2 se jao." },
              { cmd: "ip route 0.0.0.0 0.0.0.0 100.1.1.1", desc: "Default route — koi bhi unknown destination yahan se jaao (ISP gateway)." }
            ]
          },
          {
            title: "🔄 Dynamic vs Static Routing — Tradeoffs",
            hinglish: "<b>Comparison Table:</b><br><br><b>Static Routing:</b><br>✅ Simple, predictable, secure<br>✅ No routing protocol overhead<br>✅ Low CPU/memory usage<br>❌ Manual configuration — scalability nahi<br>❌ Automatic failover nahi (link down → route fail)<br><br><b>Dynamic Routing (OSPF/EIGRP):</b><br>✅ Automatic topology discovery<br>✅ Automatic failover (alternate path find karo)<br>✅ Scales to thousands of routers<br>❌ Protocol overhead (CPU, bandwidth)<br>❌ Complex configuration<br>❌ Security concerns (route injection)",
            english: "Static routing: manual, predictable, simple, no failover. Dynamic routing: automatic discovery, failover, scalable, but complex and resource-intensive.",
            analogy: "<b>GPS vs Memorized Route:</b> Static = Aapko route yaad hai (fast, no overhead). Dynamic = GPS jab bhi traffic update karta hai (adaptive, automatic, lekin battery use karta hai!)"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Default Route path command configuration kya hoti hai Cisco IOS mein?",
        options: ["ip route 192.168.1.0 255.255.255.0 10.1.1.1", "ip route 0.0.0.0 0.0.0.0 10.1.1.1", "router ospf 10", "ip route 0.0.0.0 255.255.255.255 10.1.1.1"],
        answer: 1,
        explanation: "Default route = ip route 0.0.0.0 0.0.0.0 [next-hop]. Destination AND mask dono 0.0.0.0 hote hain — Gateway of Last Resort ke roop mein kaam karta hai."
      },
      {
        question: "OSPF ka Administrative Distance kya hai?",
        options: ["1", "90", "110", "120"],
        answer: 2,
        explanation: "OSPF AD = 110. EIGRP = 90. RIP = 120. Static = 1. Connected = 0. Lower AD = More trusted. OSPF vs EIGRP same route pe — EIGRP (90) win karega!"
      },
      {
        question: "Routing table mein 'C' route source kya indicate karta hai?",
        options: ["Configured/Static route", "Connected/Directly attached network", "OSPF route", "BGP route"],
        answer: 1,
        explanation: "'C' = Connected — directly attached network jo router ka interface is network mein hai. Ye always present hota hai jab interface up hota hai."
      },
      {
        question: "Longest Prefix Match rule kya hai?",
        options: ["Sabse longest route first use karo", "Routing table mein destination IP ko sabse specific (most bits match) route se match karo", "Sabse purani route use karo", "Sabse short route use karo"],
        answer: 1,
        explanation: "Router routing table mein destination IP ke liye most specific match (longest network prefix) choose karta hai. 192.168.1.0/28 beats 192.168.1.0/24 — zyada specific hai."
      }
    ]
  },

  // ========================================================================
  // TOPIC 9: OSPF ROUTING PROTOCOL
  // ========================================================================
  {
    id: "ospf",
    title: "9. OSPF Routing Protocol",
    subtitle: "Dijkstra Link State AD 110",
    difficulty: "Hard",
    xpReward: 220,
    subtopics: [
      {
        id: "ospf-basics",
        title: "9.1 OSPF Fundamentals — How It Thinks",
        cards: [
          {
            title: "🔬 OSPF — Link State Protocol Ka Chemistry",
            hinglish: "<b>OSPF (Open Shortest Path First)</b> ek link-state routing protocol hai.<br><br><b>Link State meaning:</b> Har router apne directly connected links ka state (up/down, cost) advertise karta hai.<br><br><b>How OSPF works:</b><br>1. Neighbors discover karo (Hello packets)<br>2. Link State Database (LSDB) build karo<br>3. Dijkstra SPF algorithm run karo<br>4. Shortest path tree banao<br>5. Best routes routing table mein install karo<br><br><b>OSPF Key Facts:</b><br>• AD = 110<br>• Metric = Cost (based on bandwidth)<br>• Multicast: 224.0.0.5 (all OSPF), 224.0.0.6 (DR/BDR)",
            english: "OSPF is a link-state protocol: routers share full topology, run Dijkstra SPF algorithm to calculate shortest paths. AD=110, metric=cost.",
            analogy: "<b>Google Maps Community:</b> Har router apna local map share karta hai (LSA). Sab maps mila ke complete map banta hai (LSDB). Dijkstra sabse fast route calculate karta hai. Ye community-based navigation hai!"
          },
          {
            title: "🤝 OSPF Neighbor States — 7 Stage Journey",
            hinglish: "<b>OSPF Neighbor Relationship — 7 States:</b><br><br>1. <b>Down</b>: No hello received<br>2. <b>Init</b>: Hello received but my Router ID not in it<br>3. <b>2-Way</b>: Bidirectional communication — DR/BDR election here<br>4. <b>ExStart</b>: Master/Slave determine karo for DBD exchange<br>5. <b>Exchange</b>: Database Descriptor (DBD) packets exchange<br>6. <b>Loading</b>: LSR/LSU/LSAck — actual LSA updates<br>7. <b>Full</b>: Synchronized! OSPF FULL neighbor!<br><br>Normal state = <b>FULL</b> (ya 2-WAY for non-DR/BDR routers)",
            english: "OSPF neighbor states: Down→Init→2-Way→ExStart→Exchange→Loading→Full. Full state means synchronized LSDB and stable adjacency.",
            cli: [
              { cmd: "show ip ospf neighbor", desc: "OSPF neighbors aur unke current state dekho — FULL hona chahiye." }
            ]
          },
          {
            title: "⚙️ OSPF Configuration — Step by Step",
            hinglish: "<b>Basic OSPF Configuration:</b><br><br><code>Router(config)# router ospf 10</code><br>(Process ID 10 — local sirf, neighbors se match nahi chahiye)<br><br><code>Router(config-router)# router-id 1.1.1.1</code><br>(Unique identifier — manually set karna best practice)<br><br><code>Router(config-router)# network 192.168.1.0 0.0.0.255 area 0</code><br>(Wildcard mask use karo! Subnet mask nahi!)<br><br><b>Wildcard mask = Inverted subnet mask</b><br>/24 mask → 255.255.255.0 → Wildcard = 0.0.0.255",
            english: "OSPF config: router ospf [process-id], router-id [IP], network [IP] [wildcard-mask] area [area-id]. Wildcard mask = inverse of subnet mask.",
            cli: [
              { cmd: "router ospf 10", desc: "OSPF process 10 start karo (process ID local only)." },
              { cmd: "router-id 1.1.1.1", desc: "Manual router ID set karo — unique across OSPF domain." },
              { cmd: "network 192.168.1.0 0.0.0.255 area 0", desc: "Is subnet ko OSPF Area 0 mein participate karwao." },
              { cmd: "show ip ospf neighbor", desc: "Neighbor adjacencies aur states verify karo." },
              { cmd: "show ip ospf database", desc: "Link State Database (LSDB) dekho — complete topology." }
            ]
          }
        ]
      },
      {
        id: "ospf-elections",
        title: "9.2 OSPF DR & BDR Election",
        cards: [
          {
            title: "🏆 DR & BDR Election — OSPF Democracy",
            hinglish: "<b>Why DR/BDR?</b> Multi-access networks (switched segments) mein agar 10 routers hain — sab se sab OSPF updates exchange karein to n*(n-1)/2 = 45 adjacencies! Too much!<br><br><b>Solution: Elect DR (Designated Router)</b><br>• Sab routers DR ke saath adjacency banate hain<br>• DR sabko updates distribute karta hai<br>• BDR = Backup (agar DR fail ho)<br>• Others = DROther (sirf 2-WAY state)<br><br><b>Election Criteria:</b><br>1. Highest OSPF Priority (default 1, range 0-255)<br>2. Tie → Highest Router ID wins<br>Priority 0 = Never become DR!",
            english: "DR/BDR elected to reduce OSPF adjacencies on multi-access networks. Criteria: highest priority (0-255), then highest Router ID. Priority 0 = never DR.",
            cli: [
              { cmd: "ip ospf priority 255", desc: "Interface OSPF priority set karo — highest priority = DR banoga." },
              { cmd: "show ip ospf interface fa0/0", desc: "Interface OSPF state, priority, DR/BDR info dekho." }
            ]
          },
          {
            title: "🔧 OSPF Troubleshooting — Common Problems",
            hinglish: "<b>OSPF Neighbors FULL state mein nahi aa rahe — Debug Checklist:</b><br><br>❌ <b>Area ID mismatch</b>: R1 area 0, R2 area 1 → nahi banenge<br>❌ <b>Hello/Dead timer mismatch</b>: Default 10s/40s — dono same hone chahiye<br>❌ <b>Subnet mismatch</b>: /24 vs /25 — alag subnet, no adjacency<br>❌ <b>Authentication mismatch</b>: MD5 key alag<br>❌ <b>MTU mismatch</b>: ExStart/Exchange pe stuck rahenge<br><br><b>Debug commands:</b><br><code>debug ip ospf events</code><br><code>debug ip ospf adj</code>",
            english: "OSPF troubleshooting: verify same area ID, matching Hello/Dead timers (10s/40s), same subnet, authentication, and MTU on both sides.",
            cli: [
              { cmd: "show ip ospf neighbor", desc: "Neighbor state check karo — stuck in INIT/EXSTART means problem." },
              { cmd: "debug ip ospf events", desc: "Real-time OSPF events dekho — authentication, timer issues diagnose." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "OSPF dynamic parameters mein default Hello aur Dead interval kya hote hain (Fast Ethernet)?",
        options: ["5s Hello, 15s Dead", "10s Hello, 40s Dead", "30s Hello, 120s Dead", "60s Hello, 180s Dead"],
        answer: 1,
        explanation: "OSPF Fast Ethernet par Hello = 10 seconds, Dead = 40 seconds (4x Hello). Mismatch hone par neighbors adjacency nahi banate."
      },
      {
        question: "OSPF wildcard mask kya hoga /24 subnet mask ke liye?",
        options: ["255.255.255.0", "0.0.0.255", "255.255.255.255", "0.255.255.255"],
        answer: 1,
        explanation: "Wildcard mask = Subnet mask ka inverse. 255.255.255.0 → Wildcard = 0.0.0.255. Har 255 → 0, har 0 → 255."
      },
      {
        question: "OSPF DR election mein kaunsa router DR banega agar priority same hai?",
        options: ["Sabse old router", "Highest Router ID wala", "Lowest Router ID wala", "Sabse zyada routes wala"],
        answer: 1,
        explanation: "Priority same ho to Highest Router ID wala DR banta hai. Router ID manually set nahi to highest Loopback IP, then highest active interface IP use hota hai."
      },
      {
        question: "OSPF FULL neighbor state ka kya matlab hai?",
        options: ["Too many neighbors connected", "Link State Database successfully synchronized", "Router crash ho gaya", "Authentication fail"],
        answer: 1,
        explanation: "FULL state = Routers ne successfully LSDB synchronize kar lia. Ab dono ke paas same topology map hai aur routing table calculate ho sakti hai."
      },
      {
        question: "OSPF process ID number ka kya significance hai neighbors ke beech?",
        options: ["Dono routers ka same process ID hona zaroori hai", "Process ID sirf local hai — neighbors ke saath match nahi karna", "Higher process ID = Higher priority", "Process ID area number bhi define karta hai"],
        answer: 1,
        explanation: "OSPF process ID locally significant hai — neighbors ke saath match nahi karna. R1 pe 'router ospf 10' aur R2 pe 'router ospf 20' — adjacency banegi!"
      }
    ]
  },

  // ========================================================================
  // TOPIC 10: SPANNING TREE PROTOCOL
  // ========================================================================
  {
    id: "stp",
    title: "10. Spanning Tree Protocol",
    subtitle: "802.1D Loop Prevention",
    difficulty: "Hard",
    xpReward: 240,
    subtopics: [
      {
        id: "stp-concepts",
        title: "10.1 Why STP? — L2 Loop Problem",
        cards: [
          {
            title: "🌪️ L2 Loops — Network Ka Nightmare",
            hinglish: "<b>Scenario:</b> 3 switches redundantly connected (triangle topology).<br><br><b>Without STP kya hoga:</b><br>1. PC1 broadcast bhejta hai<br>2. SW1 sabhi ports par flood karta hai<br>3. SW2 aur SW3 dono receive karte hain<br>4. Dono aage flood karte hain<br>5. SW1 phir same packet receive karta hai<br>6. Again flood → infinite loop!<br><br>Result: <b>Broadcast Storm</b><br>• CPU 100% utilized<br>• Network completely unusable<br>• Physical redundancy = logical disaster!<br><br><b>STP solution:</b> Redundant ports logically block karo!",
            english: "Without STP, redundant L2 paths cause broadcast storms — infinite loops that consume 100% bandwidth and crash the network.",
            analogy: "<b>Echo Chamber:</b> Kisi ne hall mein kuch bola, walls se echo aata hai, echo phir wall se echo → volume badhta jaata hai! L2 loop broadcast storm bilkul aisa hai."
          },
          {
            title: "🌳 STP Port States — 5 Stage Process",
            hinglish: "<b>STP Port States (802.1D Classic STP):</b><br><br>1. <b>Blocking</b>: No data forwarding, BPDUs receive karo<br>2. <b>Listening</b>: BPDUs process, no data (15 sec Forward Delay)<br>3. <b>Learning</b>: MAC table build karo, no data (15 sec Forward Delay)<br>4. <b>Forwarding</b>: Full operation — data + BPDUs<br>5. <b>Disabled</b>: Admin shutdown<br><br>Blocking → Listening → Learning → Forwarding = <b>30-50 seconds!</b><br><br><b>RSTP (802.1w)</b> ise <b>2-3 seconds</b> mein kar deta hai — modern standard!",
            english: "Classic STP port states: Blocking→Listening(15s)→Learning(15s)→Forwarding. Total convergence 30-50s. RSTP (802.1w) achieves 2-3s convergence.",
            analogy: "<b>Traffic Signal:</b> Red (Blocking) → Yellow listen karo (Listening) → Yellow learn karo (Learning) → Green (Forwarding). Purana system 50 second red light tha — RSTP ne 3 second mein kar diya!"
          }
        ]
      },
      {
        id: "root-bridge",
        title: "10.2 Root Bridge — STP Ka President",
        cards: [
          {
            title: "👑 Root Bridge Election — Democracy in Switches",
            hinglish: "<b>STP mein sabse pehle Root Bridge elect hota hai:</b><br><br><b>Election Criteria:</b><br>1. Lowest Bridge ID wins<br>Bridge ID = Priority (16-bit) + MAC Address (48-bit)<br><br>Default Priority = <b>32768</b><br><br><b>Tie (same priority) → Lowest MAC Address</b><br><br>Example:<br>• SW1: Priority 32768, MAC 0000.0000.0001<br>• SW2: Priority 32768, MAC 0000.0000.0002<br>• SW3: Priority 4096, MAC 0000.0000.0003<br><br>Winner: SW3 (lowest priority = 4096)!",
            english: "Root Bridge elected by lowest Bridge ID (Priority + MAC). Default priority 32768. Lower priority = more likely to become Root Bridge.",
            cli: [
              { cmd: "spanning-tree vlan 1 root primary", desc: "Auto lowest priority set karo is VLAN mein Root Bridge banana ke liye." },
              { cmd: "spanning-tree vlan 1 priority 4096", desc: "Manual priority set karo STP election ke liye." },
              { cmd: "show spanning-tree", desc: "Root Bridge, port roles aur states dekho." }
            ]
          },
          {
            title: "🔌 STP Port Roles — Root, Designated, Blocked",
            hinglish: "<b>STP Port Roles:</b><br><br>• <b>Root Port</b>: Non-root switch par wo port jo Root Bridge ki taraf jaata hai (best path). Har non-root switch par exactly ONE root port!<br><br>• <b>Designated Port</b>: Har network segment par wo port jo forwarding karta hai. Root Bridge ke sab ports designated!<br><br>• <b>Non-Designated (Blocked)</b>: Loop prevent karne ke liye blocked. Data forward nahi karta, sirf BPDUs sunata hai.<br><br>STP algorithm: Root Path Cost calculate karo (bandwidth based), best path = Root Port!",
            english: "STP port roles: Root Port (best path toward Root Bridge, one per non-root switch), Designated Port (forwarding port per segment), Non-Designated/Blocked (loop prevention).",
            analogy: "<b>City Map Analogy:</b> Root Bridge = City Center. Root Port = Expressway to center. Designated = Main road on each street. Blocked = Dead end — blocked to prevent circular roads!"
          },
          {
            title: "⚡ PortFast & BPDU Guard — Modern Enhancements",
            hinglish: "<b>PortFast:</b> Access ports (PC/Printer connect) ke liye STP skip karta hai. 30 second wait nahi — directly Forwarding!<br><br><b>Warning:</b> Sirf end devices pe use karo! Switch pe PortFast → loop possible!<br><br><b>BPDU Guard:</b> PortFast port par agar BPDU aaya (matlab switch connect hua) → automatically err-disable karo!<br><br>Configuration:<br><code>spanning-tree portfast</code><br><code>spanning-tree bpduguard enable</code><br><br>Global: <code>spanning-tree portfast default</code>",
            english: "PortFast skips STP listening/learning for access ports (end devices only). BPDU Guard err-disables PortFast ports that receive BPDUs (unauthorized switch connected).",
            cli: [
              { cmd: "spanning-tree portfast", desc: "Interface pe PortFast enable karo — end device ports ke liye only." },
              { cmd: "spanning-tree bpduguard enable", desc: "PortFast port par BPDU receive hone par auto err-disable." },
              { cmd: "show spanning-tree interface fa0/1 detail", desc: "Port STP state, role, timers detail mein dekho." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Cisco standard default STP switch settings base priority value kya hoti hai?",
        options: ["32768", "16384", "4096", "0"],
        answer: 0,
        explanation: "IEEE 802.1D STP default bridge priority = 32768. Manually lower karne se (4096, 8192) wo switch Root Bridge banna ke liye preference milti hai."
      },
      {
        question: "Classic STP mein ek port Blocking se Forwarding mein aane mein kitna time lagta hai?",
        options: ["5-10 seconds", "30-50 seconds", "2-3 seconds", "1 second"],
        answer: 1,
        explanation: "Classic 802.1D STP: Listening (15s Forward Delay) + Learning (15s Forward Delay) = 30s minimum, plus any Max Age time. RSTP (802.1w) = 2-3 seconds!"
      },
      {
        question: "PortFast enable kab karna chahiye?",
        options: ["Har switch port par", "Sirf end devices (PCs, printers) connect hone wale access ports par", "Trunk ports par", "Root Bridge ke sabhi ports par"],
        answer: 1,
        explanation: "PortFast sirf end-device access ports par enable karo. Switch connection par PortFast = STP loop risk! BPDU Guard saath use karo safety ke liye."
      },
      {
        question: "Root Bridge election mein kaunsa switch jitega: Priority 32768, MAC AA:BB:CC:DD:EE:01 vs Priority 4096, MAC AA:BB:CC:DD:EE:FF?",
        options: ["Pehla switch (32768, lower MAC)", "Doosra switch (4096, lower priority)", "MAC address decide karta hai", "Koi nahi jitega"],
        answer: 1,
        explanation: "Lower Bridge ID jitega. Bridge ID = Priority + MAC. Priority 4096 < 32768 → doosra switch (Priority 4096) Root Bridge banega regardless of MAC."
      }
    ]
  },

  // ========================================================================
  // TOPIC 11: CISCO WIRELESS LAN
  // ========================================================================
  {
    id: "wireless",
    title: "11. Cisco Wireless LAN",
    subtitle: "BSS, WLC & CAPWAP",
    difficulty: "Medium",
    xpReward: 140,
    subtopics: [
      {
        id: "wireless-frequency",
        title: "11.1 WiFi Basics — Radio Waves Ki Duniya",
        cards: [
          {
            title: "📡 WiFi 101 — 802.11 Standards",
            hinglish: "<b>802.11 WiFi Standards (Exam Mein Aate Hain!):</b><br><br>• <b>802.11b</b>: 2.4GHz, max 11 Mbps (2000s era)<br>• <b>802.11g</b>: 2.4GHz, max 54 Mbps<br>• <b>802.11a</b>: 5GHz, max 54 Mbps<br>• <b>802.11n (WiFi 4)</b>: 2.4+5GHz, max 600 Mbps, MIMO<br>• <b>802.11ac (WiFi 5)</b>: 5GHz, max 3.5 Gbps, MU-MIMO<br>• <b>802.11ax (WiFi 6)</b>: 2.4+5+6GHz, max 9.6 Gbps, OFDMA<br><br>Newer = faster, better efficiency, more simultaneous users!",
            english: "WiFi standards: 802.11b/g (2.4GHz), 802.11a (5GHz), 802.11n (WiFi4, dual-band), 802.11ac (WiFi5, 5GHz), 802.11ax (WiFi6, tri-band, OFDMA).",
            analogy: "<b>Road Width:</b> 802.11b = dirt road. 802.11g = 2-lane. 802.11n = 4-lane highway. 802.11ac = 8-lane expressway. WiFi 6 = Smart highway with traffic optimization!"
          },
          {
            title: "📻 2.4 GHz vs 5 GHz — Kaunsa Behtar?",
            hinglish: "<b>2.4 GHz Band:</b><br>✅ Long range (walls ke through bhi jaata hai)<br>✅ Backward compatible (old devices)<br>❌ Slow speeds<br>❌ Highly congested (microwave, Bluetooth, neighbors ke WiFi)<br>❌ Sirf 3 non-overlapping channels: 1, 6, 11<br><br><b>5 GHz Band:</b><br>✅ Fast speeds (much less congested)<br>✅ 23 non-overlapping channels<br>❌ Shorter range<br>❌ Poor wall penetration<br>❌ Not all old devices support<br><br>Use 5GHz when close to AP, 2.4GHz when far!",
            english: "2.4GHz: better range and penetration, 3 non-overlapping channels, slower and congested. 5GHz: faster, 23 channels, shorter range, poor penetration.",
            analogy: "<b>FM vs AM Radio:</b> 2.4GHz = AM radio (goes far, quality meh). 5GHz = FM radio (great quality when in range, limited coverage). Choose based on distance!"
          },
          {
            title: "🔐 WiFi Security — WEP se WPA3 Tak",
            hinglish: "<b>WiFi Security Evolution:</b><br><br>• <b>WEP</b>: Easily hackable in minutes. NEVER use!<br>• <b>WPA</b>: TKIP encryption, better but still weak<br>• <b>WPA2</b>: AES encryption, current standard for most<br>  → Personal (Pre-Shared Key)<br>  → Enterprise (802.1X/RADIUS authentication)<br>• <b>WPA3</b>: Latest, SAE (Simultaneous Authentication of Equals), forward secrecy<br><br>CCNA Exam: <b>WPA2-Enterprise = 802.1X + EAP + RADIUS</b><br>Use certificate or username/password for each user!",
            english: "WiFi security: WEP (broken), WPA (weak), WPA2-AES (current standard, Personal PSK or Enterprise 802.1X), WPA3 (latest, SAE handshake).",
            analogy: "<b>Door Lock Evolution:</b> WEP = Paper door. WPA = Basic padlock. WPA2 = Deadbolt. WPA3 = Smart biometric lock. Apne WiFi pe kya hai check karo!"
          }
        ]
      },
      {
        id: "wlc-capwap",
        title: "11.2 Wireless Architecture — WLC & CAPWAP",
        cards: [
          {
            title: "🏗️ Autonomous vs Lightweight AP Architecture",
            hinglish: "<b>Autonomous AP:</b><br>• Self-contained — sab kuch khud karta hai<br>• Individually configure karna padta hai<br>• Small office ke liye theek hai<br><br><b>Lightweight AP (LAP) + WLC Architecture:</b><br>• AP = Sirf radio management karta hai<br>• WLC (Wireless LAN Controller) = Central brain<br>• Configuration, policies, roaming — sab WLC pe<br>• CAPWAP tunnel se communicate karte hain<br><br>Enterprise mein hamesha WLC architecture use karo!",
            english: "Autonomous APs are self-managed. Lightweight APs (LAPs) offload management to a central WLC via CAPWAP tunnel — scalable enterprise solution.",
            analogy: "<b>Franchise vs Standalone:</b> Autonomous AP = Self-owned local restaurant. LAP+WLC = McDonald's franchise — central HQ controls menu, quality, sab kuch. Individual branch sirf serve karta hai!"
          },
          {
            title: "🔗 CAPWAP Tunnel — AP-WLC Communication",
            hinglish: "<b>CAPWAP (Control and Provisioning of Wireless Access Points):</b><br><br>• LAP aur WLC ke beech secure tunnel<br>• 2 tunnels create karta hai:<br>  1. <b>Control Plane</b> (UDP 5246): Configuration, management<br>  2. <b>Data Plane</b> (UDP 5247): Client data forwarding<br><br><b>AP Discovery Process:</b><br>1. AP boot → DHCP se IP lo<br>2. WLC discover karo (DHCP option 43, broadcast, ya DNS)<br>3. CAPWAP Join Request<br>4. WLC authentication + configuration push<br>5. AP operational!",
            english: "CAPWAP creates control (UDP 5246) and data (UDP 5247) tunnels between LAP and WLC. AP discovery via DHCP option 43, broadcast, or DNS.",
            cli: [
              { cmd: "show capwap ip config", desc: "LAP par active WLC connection aur CAPWAP tunnel status check karo." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Lightweight APs aur WLC ke beech secure tunnel ke liye kaunsa protocol use hota hai?",
        options: ["LACP", "CAPWAP", "CDP", "HTTPS"],
        answer: 1,
        explanation: "CAPWAP (Control and Provisioning of Wireless Access Points) — UDP 5246 (control) aur 5247 (data) tunnels banata hai LAP aur WLC ke beech."
      },
      {
        question: "2.4 GHz mein kitne non-overlapping channels hote hain?",
        options: ["6", "3", "11", "23"],
        answer: 1,
        explanation: "2.4 GHz mein sirf 3 non-overlapping channels hain: 1, 6, 11. Adjacent channels overlap karte hain — interference cause karta hai. isliye proper AP placement mein ye 3 channel use karo."
      },
      {
        question: "WPA2-Enterprise authentication mein kaunsa protocol use hota hai?",
        options: ["Pre-Shared Key (PSK)", "802.1X with EAP and RADIUS", "WEP", "TKIP"],
        answer: 1,
        explanation: "WPA2-Enterprise = 802.1X authentication + EAP + RADIUS server. Har user ka alag credential (username/password ya certificate) — no shared key!"
      },
      {
        question: "802.11ac (WiFi 5) kaunse frequency band mein operate karta hai?",
        options: ["Sirf 2.4 GHz", "Sirf 5 GHz", "Dono 2.4 aur 5 GHz", "6 GHz"],
        answer: 1,
        explanation: "802.11ac (WiFi 5) sirf 5 GHz band mein operate karta hai. 802.11n (WiFi 4) dual-band (2.4+5) tha. 802.11ax (WiFi 6) tri-band (2.4+5+6GHz) hai."
      }
    ]
  },

  // ========================================================================
  // TOPIC 12: CISCO NETWORK SECURITY
  // ========================================================================
  {
    id: "security",
    title: "12. Cisco Network Security",
    subtitle: "Mitigating Attacks & Spoofing",
    difficulty: "Hard",
    xpReward: 210,
    subtopics: [
      {
        id: "security-attacks",
        title: "12.1 Attacks & Threats — Enemy Ki Duniya",
        cards: [
          {
            title: "🦠 Common Network Attacks — Know Your Enemy",
            hinglish: "<b>Top Network Attacks (CCNA Syllabus):</b><br><br>• <b>DoS/DDoS</b>: Fake requests flood karke service down karo<br>• <b>MAC Flooding</b>: CAM table overflow karke switch Hub ban jaye<br>• <b>VLAN Hopping</b>: 802.1Q double tagging se alag VLAN access<br>• <b>STP Attack</b>: Malicious switch Root Bridge ban ke traffic capture<br>• <b>ARP Poisoning</b>: Fake ARP replies se traffic redirect<br>• <b>DHCP Starvation</b>: Fake DHCP requests se pool exhaust karo<br>• <b>Rogue DHCP</b>: Fake DHCP server deploy karke wrong IPs distribute",
            english: "Common attacks: DoS/DDoS, MAC flooding (switch→hub), VLAN hopping, STP manipulation, ARP poisoning (MitM), DHCP starvation/rogue server.",
            analogy: "<b>Real World Crimes Map:</b> MAC Flooding = Lock picking master. ARP Poisoning = Identity theft. DHCP Starvation = Booking all hotel rooms so real guests can't check in!"
          },
          {
            title: "🛡️ DHCP Snooping — Rogue DHCP se Bachao",
            hinglish: "<b>DHCP Snooping:</b> Switch par feature jo DHCP traffic filter karta hai.<br><br>How it works:<br>• Trusted Ports: Real DHCP server connected hai (aakar DHCP Offer de sakta hai)<br>• Untrusted Ports: Client devices (DHCP Offer block!)<br><br>Configuration:<br><code>ip dhcp snooping</code><br><code>ip dhcp snooping vlan 10</code><br><code>interface fa0/1 → ip dhcp snooping trust</code><br><br>Result: Rogue DHCP server connected to untrusted port → Offer packet drop!",
            english: "DHCP Snooping filters DHCP traffic — trusted ports (real DHCP server) allow all, untrusted ports (clients) block DHCP Offer/Ack. Prevents rogue DHCP attacks.",
            cli: [
              { cmd: "ip dhcp snooping", desc: "Global DHCP Snooping enable karo." },
              { cmd: "ip dhcp snooping vlan 10", desc: "Specific VLAN 10 par DHCP snooping activate karo." },
              { cmd: "ip dhcp snooping trust", desc: "Trusted port (real DHCP server connection) mark karo." }
            ]
          },
          {
            title: "🔐 AAA — Authentication, Authorization, Accounting",
            hinglish: "<b>AAA Framework:</b><br><br>• <b>Authentication</b>: Aap kaun ho? (Username/password verify)<br>• <b>Authorization</b>: Aap kya kar sakte ho? (Privilege level, commands allowed)<br>• <b>Accounting</b>: Aapne kya kiya? (Logs, audit trail)<br><br><b>RADIUS:</b><br>• UDP (1812 Auth, 1813 Accounting)<br>• Open standard<br>• Auth + Auth combined, password encrypted only<br><br><b>TACACS+:</b><br>• Cisco proprietary, TCP port 49<br>• Full packet encrypted<br>• Auth/Auth/Acc separate — granular control",
            english: "AAA: Authentication (who?), Authorization (what can do?), Accounting (what did?). RADIUS=UDP+open+partial encrypt. TACACS+=TCP/49+proprietary+full encrypt.",
            analogy: "<b>Hotel Check-in:</b> Authentication = ID dikhao. Authorization = Kaunsa room access (standard ya VIP). Accounting = Room se kya use kiya (minibar, room service) — billing ke liye!"
          }
        ]
      },
      {
        id: "cisco-port-security",
        title: "12.2 Layer 2 Security — Switch Hardening",
        cards: [
          {
            title: "🔒 Port Security + Dynamic ARP Inspection",
            hinglish: "<b>Port Security:</b> MAC-based port restriction (already covered in Topic 6)<br><br><b>Dynamic ARP Inspection (DAI):</b><br>• ARP poisoning attacks se bachata hai<br>• DHCP Snooping binding table check karta hai<br>• Agar ARP reply mein IP-MAC match nahi → drop!<br><br><code>ip arp inspection vlan 10</code><br><code>ip arp inspection trust</code> (trusted ports par)<br><br><b>ACL (Access Control Lists):</b><br>• Traffic filter karne ke liye<br>• Standard ACL: Sirf source IP<br>• Extended ACL: Source + Destination IP + Port + Protocol",
            english: "DAI (Dynamic ARP Inspection) validates ARP packets against DHCP snooping binding table, preventing ARP poisoning/MitM attacks.",
            cli: [
              { cmd: "ip arp inspection vlan 10", desc: "VLAN 10 par Dynamic ARP Inspection enable karo." },
              { cmd: "access-list 101 deny icmp any host 192.168.1.100", desc: "Extended ACL — ICMP pings specific host tak block karo." },
              { cmd: "ip access-group 101 in", desc: "Interface par ACL inbound apply karo." }
            ]
          },
          {
            title: "📋 Standard vs Extended ACLs",
            hinglish: "<b>Standard ACL (1-99, 1300-1999):</b><br>• Sirf <b>source IP</b> check karta hai<br>• Apply karo: Destination ke NEAR<br><code>access-list 10 permit 192.168.1.0 0.0.0.255</code><br><br><b>Extended ACL (100-199, 2000-2699):</b><br>• Source + Destination + Protocol + Port<br>• Apply karo: Source ke NEAR<br><code>access-list 101 deny tcp 192.168.1.0 0.0.0.255 host 10.0.0.1 eq 23</code><br>→ Telnet (port 23) block karo specific server ko<br><br>⚠️ <b>Implicit Deny:</b> ACL ke end mein 'deny any' hamesha hota hai — explicitly permit karna mat bhoolna!",
            english: "Standard ACL (1-99): source IP only, apply near destination. Extended ACL (100-199): src+dst+protocol+port, apply near source. Implicit deny-all at end!",
            cli: [
              { cmd: "access-list 101 permit tcp any host 192.168.10.100 eq 80", desc: "Extended ACL: HTTP traffic (port 80) specific server tak allow karo." },
              { cmd: "access-list 101 permit ip any any", desc: "Baki sab traffic allow (implicit deny se pehle yaha rakhna zaroori)." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Cisco TACACS+ protocol kaunsa transport protocol aur port use karta hai?",
        options: ["UDP port 1812", "TCP port 49", "UDP port 53", "TCP port 22"],
        answer: 1,
        explanation: "TACACS+ = TCP port 49, Cisco proprietary, full packet encrypted, separate A+A+A functions. RADIUS = UDP ports 1812/1813, open standard."
      },
      {
        question: "DHCP Snooping ka primary purpose kya hai?",
        options: ["DHCP speed badhana", "Rogue DHCP server attacks se bachna", "IP address save karna", "VLAN isolation"],
        answer: 1,
        explanation: "DHCP Snooping untrusted ports se DHCP Offer/Ack packets block karta hai — sirf trusted (real DHCP server) ports allow hain. Rogue DHCP server prevention!"
      },
      {
        question: "Extended ACL kahan apply karna chahiye (best practice)?",
        options: ["Destination ke NEAR", "Source ke NEAR", "Core router par", "Kahan bhi chalega"],
        answer: 1,
        explanation: "Extended ACL source ke near apply karo — traffic jaldi filter ho, unnecessary bandwidth waste na ho. Standard ACL destination ke near apply karo (kyunki source address hi check karta hai)."
      },
      {
        question: "ARP Poisoning attack mein attacker kya karta hai?",
        options: ["ARP table entries delete karta hai", "Fake ARP replies bhejta hai taaki traffic uske through route ho", "DNS poisoning karta hai", "DHCP pool exhaust karta hai"],
        answer: 1,
        explanation: "ARP Poisoning: Attacker fake ARP replies bhejta hai — victims ke ARP cache mein attacker ka MAC address saved ho jaata hai. Traffic redirect → Man-in-the-Middle attack!"
      }
    ]
  },

  // ========================================================================
  // TOPIC 13: IPv6 ADDRESSING
  // ========================================================================
  {
    id: "ipv6",
    title: "13. IPv6 Addressing",
    subtitle: "128-bit Hexadecimal Networks",
    difficulty: "Medium",
    xpReward: 170,
    subtopics: [
      {
        id: "ipv6-basics",
        title: "13.1 IPv6 — Why 128 Bits?",
        cards: [
          {
            title: "🌍 IPv6 Ki Zaroorat — IPv4 Exhausted!",
            hinglish: "<b>IPv4 Problem:</b><br>4.29 billion addresses → Sab assign ho gaye! 2011 mein IANA ne last IPv4 blocks allocate kiye.<br><br><b>IPv6 Solution:</b><br>• 128 bits → <b>340 undecillion addresses!</b> (3.4 × 10^38)<br>• Har device ko unique public IP mil sakti hai<br>• NAT ki zaroorat nahi!<br>• Built-in security (IPSec mandatory in IPv6)<br>• Auto-configuration (SLAAC)<br>• Simpler header (IPv4 ke 12 fields vs IPv6 ke 8 fields)<br><br>Format: <code>2001:0db8:0000:0000:0000:0000:0000:001a</code>",
            english: "IPv4 exhausted in 2011. IPv6 provides 128-bit addresses (3.4x10^38 unique), built-in IPSec, auto-configuration (SLAAC), simplified headers, and no NAT needed.",
            analogy: "<b>House Numbers:</b> IPv4 = 4-digit flat number (limited). IPv6 = GPS coordinates (infinite precision, har jagah unique address possible)!"
          },
          {
            title: "✂️ IPv6 Compression Rules — Address Chhota Karo",
            hinglish: "<b>2 IPv6 Compression Rules:</b><br><br><b>Rule 1: Leading Zeros Hatao</b><br><code>2001:0db8:00ff:0001</code><br>→ <code>2001:db8:ff:1</code><br>(Leading zeros: 0db8→db8, 00ff→ff, 0001→1)<br><br><b>Rule 2: Double Colon (::) for consecutive zeros</b><br><code>2001:db8:0000:0000:0000:0000:0000:001a</code><br>→ <code>2001:db8::1a</code><br>(:: replaces 5 zero groups)<br><br>⚠️ :: sirf ONCE use ho sakta hai per address!<br><code>2001:db8::ff::1</code> → INVALID!",
            english: "IPv6 compression: Remove leading zeros per group. Replace consecutive all-zero groups with :: (only once per address).",
            analogy: "<b>Short Form Writing:</b> '2001 AD' → '2001 AD'. '000001 AD' → '1 AD' (leading zeros hatao). Address mein zyada zeros → '::' — ek baar shorthand!"
          },
          {
            title: "🏷️ IPv6 Address Types",
            hinglish: "<b>IPv6 Address Types (Important!):</b><br><br>• <b>Global Unicast</b>: <code>2001::/3</code> — routable internet addresses (IPv4 public jaisi)<br>• <b>Link-Local</b>: <code>fe80::/10</code> — sirf local link, auto-generated from MAC, not routable<br>• <b>Loopback</b>: <code>::1</code> (127.0.0.1 jaisi)<br>• <b>Unspecified</b>: <code>::</code> (0.0.0.0 jaisi)<br>• <b>Multicast</b>: <code>ff00::/8</code><br>• <b>Unique Local</b>: <code>fc00::/7</code> — private (IPv4 RFC1918 jaisi)<br><br>No broadcast in IPv6! Multicast ne replace kiya hai.",
            english: "IPv6 types: Global Unicast (2001::/3, internet routable), Link-Local (fe80::/10, auto-generated), Loopback (::1), Unique Local (fc00::/7, private), Multicast (ff00::/8).",
            analogy: "<b>Phone Number Types:</b> Global Unicast = International number. Link-Local = Intercom number (sirf building mein). Loopback = 'Call Yourself' (self-test). Multicast = Conference call!"
          }
        ]
      },
      {
        id: "ipv6-auto-config",
        title: "13.2 SLAAC & EUI-64 — Self-Configuration",
        cards: [
          {
            title: "🤖 SLAAC — Automatic Self-Configuration",
            hinglish: "<b>SLAAC (Stateless Address Autoconfiguration):</b><br>Device khud apna IPv6 address generate karta hai — no DHCP needed!<br><br><b>How SLAAC works:</b><br>1. Device boot → Link-Local address generate (fe80::EUI-64)<br>2. Router Solicitation send karo (ff02::2)<br>3. Router Router Advertisement reply karta hai<br>   (Global prefix + prefix length)<br>4. Device = prefix + EUI-64 interface ID<br>5. DAD (Duplicate Address Detection) — unique hai?<br><br>Stateless = No server tracks assignments!",
            english: "SLAAC automatically generates IPv6 addresses using router-advertised prefix + EUI-64 interface ID (from MAC). No DHCP server needed. DAD verifies uniqueness.",
            analogy: "<b>Self-check-in Hotel:</b> SLAAC = Hotel ki prefix signboard dekhi, apna naam add kiya, room number banaya. Self-registration without receptionist!"
          },
          {
            title: "🔢 EUI-64 — MAC to IPv6 Interface ID",
            hinglish: "<b>EUI-64 Interface ID banane ka process:</b><br><br>MAC Address: <code>AA:BB:CC:DD:EE:FF</code> (48-bit)<br><br>Step 1: Middle mein FF:FE insert karo<br>→ <code>AA:BB:CC:FF:FE:DD:EE:FF</code><br><br>Step 2: 7th bit (Universal/Local bit) flip karo<br>AA = <code>10101010</code> → 7th bit flip → <code>10101000</code> = <code>A8</code><br><br>Result: EUI-64 = <code>A8BB:CCFF:FEDD:EEFF</code><br><br>Link-Local = <code>fe80::A8BB:CCFF:FEDD:EEFF</code>",
            english: "EUI-64: Take 48-bit MAC, insert FF:FE in middle, flip 7th bit of first byte. Result is 64-bit interface ID appended to IPv6 prefix.",
            analogy: "<b>Expanded ID Card:</b> Tera original ID (MAC) liya → middle mein special code add kiya (FF:FE) → ek bit modify kiya → Extended unique ID (EUI-64) bana! No conflict possible!"
          }
        ]
      }
    ],
    quiz: [
      {
        question: "IPv6 address 2001:0db8:0000:0000:0000:0000:0000:001a ka maximum compressed form kya hai?",
        options: ["2001:db8::1a", "2001:db8:0:0:0:0:0:1a", "2001:db8::0::1a", "2001:db8:0::1a"],
        answer: 0,
        explanation: "Leading zeros hatao: 0db8→db8, 001a→1a. 5 consecutive zero groups → ::. Result: 2001:db8::1a. Note: 2001:db8::0::1a invalid hai (:: twice)."
      },
      {
        question: "IPv6 Link-Local address ka prefix kaunsa hai?",
        options: ["2001::/16", "fe80::/10", "fc00::/7", "ff00::/8"],
        answer: 1,
        explanation: "Link-Local addresses fe80::/10 prefix use karte hain. Auto-generated from MAC via EUI-64. Sirf local link par valid — routable nahi."
      },
      {
        question: "SLAAC mein IPv6 address globally unique hai ya nahi check karne ke liye kaunsa process use hota hai?",
        options: ["DHCP ACK", "Duplicate Address Detection (DAD)", "ARP broadcast", "Ping test"],
        answer: 1,
        explanation: "DAD (Duplicate Address Detection) — device apna tentative IPv6 address pe NS (Neighbor Solicitation) bhejta hai. Koi response nahi aaya → address unique aur valid."
      },
      {
        question: "IPv6 mein Broadcast address kyon nahi hai?",
        options: ["IPv6 packets chhote hote hain", "Broadcast ko Multicast ne replace kiya hai IPv6 mein", "Sirf unicast supported hai", "Router broadcast forward nahi karte"],
        answer: 1,
        explanation: "IPv6 mein broadcast address hi nahi hai! Broadcast ki jagah multicast use hoti hai (ff02::1 = all nodes, ff02::2 = all routers). More efficient — sirf interested devices receive karte hain."
      }
    ]
  },

  // ========================================================================
  // TOPIC 14: NETWORK AUTOMATION
  // ========================================================================
  {
    id: "automation",
    title: "14. Network Automation",
    subtitle: "SDN Planes, APIs & Ansible",
    difficulty: "Hard",
    xpReward: 230,
    subtopics: [
      {
        id: "sdn-planes",
        title: "14.1 SDN — Software Defined Networking",
        cards: [
          {
            title: "🧠 Traditional vs SDN Architecture",
            hinglish: "<b>Traditional Networking:</b><br>• Har device (router/switch) mein Control + Data plane dono hain<br>• Distributed intelligence<br>• CLI se individual configure karna<br>• Change → har device pe manually update<br><br><b>SDN Architecture:</b><br>• Control plane = Central SDN Controller<br>• Data plane = Dumb fast forwarding devices<br>• Centralized intelligence<br>• APIs se programmatically configure<br>• Ek change → Controller sab update!",
            english: "Traditional networking: distributed control+data planes per device. SDN: centralized controller (control plane) + dumb forwarding devices (data plane). Programmatic management via APIs.",
            analogy: "<b>Traditional vs Corporate:</b> Traditional = Har employee khud decisions karta tha. SDN = Central HQ sab decisions karta hai, employees sirf execute karte hain. Faster, consistent!"
          },
          {
            title: "📡 3 Network Planes — Data, Control, Management",
            hinglish: "<b>3 Planes Samjho:</b><br><br>• <b>Data Plane (Forwarding Plane)</b>:<br>  → Actual packet/frame forwarding<br>  → Hardware ASIC (very fast)<br>  → MAC lookup, IP routing per packet<br><br>• <b>Control Plane</b>:<br>  → Routing table build karna (OSPF, STP, ARP)<br>  → Software-based<br>  → SDN mein centralize hota hai<br><br>• <b>Management Plane</b>:<br>  → Admin access (SSH, SNMP, RESTAPI)<br>  → Out-of-band vs In-band management",
            english: "Data Plane: fast hardware packet forwarding. Control Plane: routing table/STP/ARP building (software). Management Plane: admin access via SSH/SNMP/API.",
            analogy: "<b>Restaurant Analogy:</b> Data Plane = Kitchen (actual cooking, super fast). Control Plane = Chef (decides recipes, routing decisions). Management Plane = Manager (operations, monitoring, changing menu)!"
          },
          {
            title: "🔌 Northbound vs Southbound APIs",
            hinglish: "<b>SDN Controller ke 2 API interfaces:</b><br><br><b>Northbound Interface (NBI):</b><br>• Controller → Applications/Dashboards<br>• REST APIs (HTTP + JSON/XML)<br>• Orchestration tools (Ansible, Python scripts)<br>• Business logic automation<br><br><b>Southbound Interface (SBI):</b><br>• Controller → Physical network devices<br>• OpenFlow, NETCONF, RESTCONF<br>• Device configuration push<br><br>Simple Formula:<br>NBI = 'Apps se controller ko baat' (North = Up = Apps)<br>SBI = 'Controller se devices ko baat' (South = Down = Hardware)",
            english: "Northbound APIs (REST/JSON) connect controller to applications/orchestration. Southbound APIs (OpenFlow/NETCONF) connect controller to physical network devices.",
            analogy: "<b>Hotel Management System:</b> NBI = Hotel app (guests use it — above). SBI = Room sensors/AC control (below). Management system (controller) dono se baat karta hai!"
          }
        ]
      },
      {
        id: "automation-scripts",
        title: "14.2 Network Automation Tools — Ansible, Python",
        cards: [
          {
            title: "📜 Ansible — Agentless Network Automation",
            hinglish: "<b>Ansible Network Automation:</b><br><br>• <b>Agentless</b>: Devices par koi software install nahi karna — SSH se connect karo<br>• <b>Push model</b>: Controller khud configuration push karta hai<br>• <b>YAML Playbooks</b>: Human-readable automation scripts<br>• <b>Idempotent</b>: Same playbook multiple times run karo — same result<br><br><b>Sample Playbook concept:</b><br>- hosts: all_routers<br>  tasks:<br>  - name: Set hostname<br>    cisco.ios.ios_config:<br>      lines: hostname R1<br><br>Real world mein 100 routers ek saath configure ho jaate hain!",
            english: "Ansible: agentless (SSH-only), push model, YAML playbooks, idempotent. Configure 100+ network devices simultaneously with a single playbook execution.",
            analogy: "<b>Chef's Recipe:</b> Ansible playbook = Recipe. Ansible = Chef. Network devices = Kitchen. Ek recipe se 100 kitchens mein ek saath same dish banao!"
          },
          {
            title: "🐍 Python for Networking — Netmiko & NAPALM",
            hinglish: "<b>Python Network Automation Libraries:</b><br><br>• <b>Netmiko</b>: SSH connection aur command automation<br>• <b>NAPALM</b>: Multi-vendor abstraction (same code Cisco + Juniper + Arista!)<br>• <b>Nornir</b>: Fast parallel network automation<br>• <b>Requests</b>: REST API calls<br><br><b>Simple Netmiko Example concept:</b><br><code>device = {...ssh details...}</code><br><code>connection = ConnectHandler(**device)</code><br><code>output = connection.send_command('show ip route')</code><br><br>1000 routers ka routing table ek script mein!",
            english: "Python libraries: Netmiko (SSH automation), NAPALM (multi-vendor abstraction), Nornir (parallel). Enable programmatic network management at scale.",
            analogy: "<b>Robot vs Manual Worker:</b> Manual = Ek ek router pe SSH login → command type → output copy. Python = Script likha, 1000 routers pe parallel run, output Excel mein save. 1 second vs 8 hours!"
          },
          {
            title: "📊 REST APIs & JSON — Data Exchange Standard",
            hinglish: "<b>REST API Concepts (Exam mein hote hain):</b><br><br><b>HTTP Methods (CRUD operations):</b><br>• <b>GET</b>: Data read karo (show command jaisi)<br>• <b>POST</b>: New data create karo (add route)<br>• <b>PUT/PATCH</b>: Existing data update karo<br>• <b>DELETE</b>: Remove karo<br><br><b>JSON Format (data exchange):</b><br><code>{\"hostname\": \"R1\", \"ip\": \"192.168.1.1\"}</code><br><br>RESTCONF = REST API for YANG data models<br>NETCONF = XML-based config protocol<br>YANG = Data modeling language",
            english: "REST APIs use HTTP methods (GET/POST/PUT/DELETE) with JSON data. RESTCONF uses REST+YANG. NETCONF uses XML+YANG for network device configuration.",
            analogy: "<b>Food Delivery App:</b> GET = Check menu. POST = Place order. PUT = Update order. DELETE = Cancel order. App (NMS) → Kitchen (Network Device) sab REST API se!",
            cli: [
              { cmd: "show version", desc: "Device version, uptime, hardware details — automation scripts isko parse karte hain." }
            ]
          }
        ]
      }
    ],
    quiz: [
      {
        question: "Ansible playbooks scripting mein kaunsa data format use hota hai?",
        options: ["XML", "JSON", "YAML", "Python"],
        answer: 2,
        explanation: "Ansible YAML format use karta hai playbooks ke liye — human-readable, indentation-based structure. JSON API responses ke liye alag use hota hai."
      },
      {
        question: "SDN mein Southbound Interface (SBI) kya connect karta hai?",
        options: ["Controller aur user applications", "Controller aur physical network devices", "Devices aur internet", "Users aur applications"],
        answer: 1,
        explanation: "Southbound Interface = Controller se physical devices (switches/routers) ko. Protocols: OpenFlow, NETCONF, RESTCONF. Northbound = Controller se apps/orchestration."
      },
      {
        question: "REST API mein existing configuration update karne ke liye kaunsa HTTP method use hota hai?",
        options: ["GET", "POST", "PUT", "DELETE"],
        answer: 2,
        explanation: "PUT (or PATCH) = Update existing resource. GET = Read. POST = Create new. DELETE = Remove. CRUD operations → Create(POST), Read(GET), Update(PUT), Delete(DELETE)."
      },
      {
        question: "NETCONF protocol ka primary use kya hai?",
        options: ["Wireless AP management", "Network device configuration via XML-based protocol", "DHCP address assignment", "Routing protocol communication"],
        answer: 1,
        explanation: "NETCONF (Network Configuration Protocol) XML-based protocol hai jo network devices ko programmatically configure karta hai — YANG data models ke saath use hota hai."
      },
      {
        question: "Ansible 'agentless' hone ka kya matlab hai?",
        options: ["Ansible koi kaam nahi karta", "Managed devices par koi special software install nahi karna padta — sirf SSH chahiye", "Ansible bina network ke kaam karta hai", "Ansible alag software 'agents' manage karta hai"],
        answer: 1,
        explanation: "Agentless = Target network devices par Ansible agent/software install nahi karna. Sirf SSH (ya WinRM for Windows) access chahiye. Compare: Puppet/Chef need agents installed on managed nodes."
      }
    ]
  }
];

// ============================================================
// PRACTICAL LAB GUIDES — 9 Complete Cisco Packet Tracer Labs
// ============================================================
const CCNA_LAB_GUIDES = [
  {
    id: "vlan-config",
    title: "1. Basic VLAN & Access Ports Lab",
    objective: "Create VLAN 10 (HR) and VLAN 20 (Devs) on Switch 1, assign access ports, and verify isolated broadcast domains using show vlan brief.",
    commands: `Switch# configure terminal
Switch(config)# vlan 10
Switch(config-vlan)# name HR_Dept
Switch(config-vlan)# exit

Switch(config)# vlan 20
Switch(config-vlan)# name Dev_Dept
Switch(config-vlan)# exit

Switch(config)# interface FastEthernet 0/1
Switch(config-if)# switchport mode access
Switch(config-if)# switchport access vlan 10
Switch(config-if)# no shutdown
Switch(config-if)# exit

Switch(config)# interface FastEthernet 0/2
Switch(config-if)# switchport mode access
Switch(config-if)# switchport access vlan 20
Switch(config-if)# no shutdown
Switch(config-if)# exit
Switch(config)# end
Switch# copy running-config startup-config`,
    output: `Switch# show vlan brief

VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/3, Fa0/4, Fa0/5...
10   HR_Dept                          active    Fa0/1
20   Dev_Dept                         active    Fa0/2`,
    troubleshooting: "1. <b>Error:</b> Ports isolated but ping fails same-VLAN? <br>➔ Check matching subnet on hosts (192.168.10.x for VLAN 10).<br>2. <b>Error:</b> VLAN not in database? <br>➔ Must create VLAN first before assigning to port! VTP mode transparent mein manually create karo.<br>3. <b>Error:</b> Port shows inactive? <br>➔ Verify 'no shutdown' on interface. Check cable connection."
  },
  {
    id: "inter-vlan",
    title: "2. Inter-VLAN Router-on-a-Stick Lab",
    objective: "Configure sub-interfaces on Router 1 using 802.1Q tagging to route traffic between VLAN 10 and VLAN 20. Verify with ping across VLANs.",
    commands: `! First, configure trunk port on switch toward router
Switch(config)# interface FastEthernet 0/24
Switch(config-if)# switchport mode trunk
Switch(config-if)# no shutdown
Switch(config-if)# exit

! Now configure Router sub-interfaces
Router# configure terminal
Router(config)# interface GigabitEthernet 0/0
Router(config-if)# no shutdown
Router(config-if)# exit

Router(config)# interface GigabitEthernet 0/0.10
Router(config-subif)# encapsulation dot1Q 10
Router(config-subif)# ip address 192.168.10.1 255.255.255.0
Router(config-subif)# exit

Router(config)# interface GigabitEthernet 0/0.20
Router(config-subif)# encapsulation dot1Q 20
Router(config-subif)# ip address 192.168.20.1 255.255.255.0
Router(config-subif)# exit
Router(config)# end`,
    output: `Router# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     unassigned      YES unset  up                    up
GigabitEthernet0/0.10  192.168.10.1    YES manual up                    up
GigabitEthernet0/0.20  192.168.20.1    YES manual up                    up`,
    troubleshooting: "1. <b>Error:</b> Sub-interfaces UP but hosts can't reach gateway? <br>➔ Switch-to-Router link MUST be configured as Trunk: 'switchport mode trunk'.<br>2. <b>Error:</b> Wrong VLAN traffic? <br>➔ Check encapsulation dot1Q VLAN number matches access port VLAN on switch.<br>3. <b>Error:</b> Inter-VLAN ping fails? <br>➔ Verify hosts have correct default gateway (sub-interface IP of their VLAN)."
  },
  {
    id: "static-routing",
    title: "3. Static & Default Routing Lab",
    objective: "Configure next-hop static routes on Router 1 to reach R2's LAN. Add a default route for internet access. Test with ping and traceroute.",
    commands: `Router1# configure terminal
! Static route to R2's LAN network
Router1(config)# ip route 192.168.2.0 255.255.255.0 10.1.1.2

! Default route to ISP internet gateway
Router1(config)# ip route 0.0.0.0 0.0.0.0 100.1.1.1
Router1(config)# end

! On R2, configure return static route
Router2# configure terminal
Router2(config)# ip route 192.168.1.0 255.255.255.0 10.1.1.1
Router2(config)# end`,
    output: `Router1# show ip route
Codes: C - connected, S - static
Gateway of last resort is 100.1.1.1 to network 0.0.0.0

S*   0.0.0.0/0 [1/0] via 100.1.1.1
     10.0.0.0/30 is subnetted, 1 subnets
C       10.1.1.0 is directly connected, Serial0/0
S    192.168.2.0/24 [1/0] via 10.1.1.2`,
    troubleshooting: "1. <b>Error:</b> Route present but ping drops? <br>➔ Return route missing on R2! ip route 192.168.1.0 255.255.255.0 10.1.1.1<br>2. <b>Error:</b> Default route shows but internet unreachable? <br>➔ Verify ISP Gateway reachable — ping 100.1.1.1 first.<br>3. <b>Error:</b> Traceroute shows only first hop? <br>➔ ICMP may be filtered on intermediate hops — use 'traceroute' with TCP probes."
  },
  {
    id: "ospf-routing",
    title: "4. Single-Area OSPF Dynamic Routing Lab",
    objective: "Configure OSPF Process 10 in Area 0 across 3 routers. Verify FULL neighbor adjacency and routes in routing table.",
    commands: `! Router 1 Configuration
R1# configure terminal
R1(config)# router ospf 10
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# network 10.1.1.0 0.0.0.3 area 0
R1(config-router)# exit

! Router 2 Configuration  
R2# configure terminal
R2(config)# router ospf 10
R2(config-router)# router-id 2.2.2.2
R2(config-router)# network 192.168.2.0 0.0.0.255 area 0
R2(config-router)# network 10.1.1.0 0.0.0.3 area 0
R2(config-router)# network 10.1.2.0 0.0.0.3 area 0
R2(config-router)# exit`,
    output: `R1# show ip ospf neighbor
Neighbor ID   Pri   State           Dead Time   Address         Interface
2.2.2.2         1   FULL/DR         00:00:35    10.1.1.2        Gig0/0
3.3.3.3         1   FULL/BDR        00:00:32    10.1.2.2        Gig0/1

R1# show ip route ospf
     192.168.2.0/24 [110/2] via 10.1.1.2, 00:15:40, GigabitEthernet0/0`,
    troubleshooting: "1. <b>Error:</b> Neighbors stuck in INIT state? <br>➔ Check bidirectional communication — ACL blocking Hello packets?<br>2. <b>Error:</b> Neighbors in EXSTART stuck? <br>➔ MTU mismatch! Add 'ip mtu 1476' or match MTUs on both interfaces.<br>3. <b>Error:</b> Route not appearing? <br>➔ Verify network statement wildcard mask correct. Missing any link network?"
  },
  {
    id: "dhcp-server",
    title: "5. Cisco Router DHCP Server Lab",
    objective: "Configure Router as DHCP server. Exclude static IPs, define pool with DNS and gateway. Test client auto-assignment.",
    commands: `Router# configure terminal
! Exclude static IPs from pool
Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10

! Create and configure DHCP pool
Router(config)# ip dhcp pool Corporate_LAN
Router(config-dhcp)# network 192.168.1.0 255.255.255.0
Router(config-dhcp)# default-router 192.168.1.1
Router(config-dhcp)# dns-server 8.8.8.8 8.8.4.4
Router(config-dhcp)# lease 7
Router(config-dhcp)# domain-name company.local
Router(config-dhcp)# exit
Router(config)# end`,
    output: `Router# show ip dhcp binding
IP address       Client-ID/              Lease expiration        Type
                 Hardware address
192.168.1.11     0100.50e5.2b.13.ab      Jul 02 2026 10:25:00    Automatic
192.168.1.12     0100.1a.2b.3c.de.ef     Jul 02 2026 10:28:00    Automatic

Router# show ip dhcp pool
Pool Corporate_LAN :
 Utilization mark (high/low)    : 100 / 0
 Subnet size (first/next)       : 0 / 0
 Total addresses                : 254
 Leased addresses               : 2`,
    troubleshooting: "1. <b>Error:</b> Clients not getting IP across router? <br>➔ DHCP Relay needed! 'ip helper-address [DHCP-server-IP]' on client-facing interface.<br>2. <b>Error:</b> Duplicate IPs? <br>➔ Verify excluded-address covers all static IPs (servers, printers, gateways).<br>3. <b>Error:</b> Clients getting wrong pool? <br>➔ DHCP pool network statement must match client's subnet exactly."
  },
  {
    id: "nat-pat",
    title: "6. NAT/PAT (IP Address Translation) Lab",
    objective: "Configure dynamic PAT on Router WAN interface. Verify private IPs translate to single public IP using show ip nat translations.",
    commands: `Router# configure terminal
! Mark inside and outside interfaces
Router(config)# interface GigabitEthernet 0/0
Router(config-if)# ip nat inside
Router(config-if)# exit

Router(config)# interface GigabitEthernet 0/1
Router(config-if)# ip nat outside
Router(config-if)# exit

! Define which IPs to translate (ACL)
Router(config)# access-list 10 permit 192.168.1.0 0.0.0.255

! Enable PAT overload on outside interface
Router(config)# ip nat inside source list 10 interface GigabitEthernet 0/1 overload
Router(config)# end`,
    output: `Router# show ip nat translations
Pro Inside global      Inside local       Outside local      Outside global
tcp 171.23.19.3:5024   192.168.1.10:1024  8.8.8.8:80         8.8.8.8:80
tcp 171.23.19.3:5025   192.168.1.15:1024  8.8.8.8:443        8.8.8.8:443`,
    troubleshooting: "1. <b>Error:</b> NAT translations empty? <br>➔ Generate traffic first (ping external IP from inside host) to create translation entries.<br>2. <b>Error:</b> Inside hosts can't reach internet? <br>➔ Verify 'ip nat inside' on LAN interface AND 'ip nat outside' on WAN interface — not swapped!<br>3. <b>Error:</b> Only some hosts translate? <br>➔ Check ACL — does permit statement include ALL inside LAN addresses?"
  },
  {
    id: "acl-config",
    title: "7. Standard & Extended Access Control Lists Lab",
    objective: "Configure Extended ACL 101 to permit HTTP traffic but deny ICMP pings to a server. Apply inbound on the interface and verify with test traffic.",
    commands: `Router# configure terminal
! Deny pings to specific server
Router(config)# access-list 101 deny icmp any host 192.168.10.100

! Permit HTTP traffic to server
Router(config)# access-list 101 permit tcp any host 192.168.10.100 eq 80

! Permit HTTPS traffic to server
Router(config)# access-list 101 permit tcp any host 192.168.10.100 eq 443

! Permit everything else
Router(config)# access-list 101 permit ip any any

! Apply to interface inbound (source-near)
Router(config)# interface GigabitEthernet 0/0
Router(config-if)# ip access-group 101 in
Router(config-if)# exit
Router(config)# end`,
    output: `Router# show access-lists
Extended IP access list 101
    10 deny icmp any host 192.168.10.100 (8 matches)
    20 permit tcp any host 192.168.10.100 eq www (15 matches)
    30 permit tcp any host 192.168.10.100 eq 443 (22 matches)
    40 permit ip any any (156 matches)`,
    troubleshooting: "1. <b>Error:</b> ALL traffic blocked by ACL? <br>➔ Missing 'permit ip any any' at end! ACL has implicit deny-all — must explicitly permit desired traffic.<br>2. <b>Error:</b> ACL not matching? <br>➔ Check ACL direction (in vs out) and which interface applied. 'show ip interface' to verify.<br>3. <b>Error:</b> Wrong order matching? <br>➔ ACL is top-down first match! More specific rules MUST be first."
  },
  {
    id: "ssh-server",
    title: "8. Secure Shell (SSH) Console Access Lab",
    objective: "Disable Telnet and enable SSH v2 for encrypted management access. Configure local user database with privilege 15.",
    commands: `Router# configure terminal
Router(config)# hostname R1
R1(config)# ip domain-name cisco.local

! Generate RSA crypto keys (required for SSH)
R1(config)# crypto key generate rsa modulus 2048
! (Answer: Yes when prompted)

! Configure SSH version 2
R1(config)# ip ssh version 2
R1(config)# ip ssh authentication-retries 3

! Create local user
R1(config)# username admin privilege 15 secret CyberSafe@2024

! Configure VTY lines for SSH only
R1(config)# line vty 0 4
R1(config-line)# transport input ssh
R1(config-line)# login local
R1(config-line)# exec-timeout 10 0
R1(config-line)# exit
R1(config)# end
R1# copy running-config startup-config`,
    output: `R1# show ip ssh
SSH Enabled - version 2.0
Authentication timeout: 120 secs
Authentication retries: 3
Minimum expected Diffie Hellman key size: 1024 bits

R1# show users
    Line      User         Host(s)         Idle          Location
*   0 con 0              idle             00:00:00      
    1 vty 0   admin        idle             00:02:34      192.168.1.50`,
    troubleshooting: "1. <b>Error:</b> SSH version 2 requires modulus ≥768 bits? <br>➔ Generate keys with at least 'modulus 1024'. Recommended: 2048 for security.<br>2. <b>Error:</b> Login fails? <br>➔ Verify username/password with 'show run | include username'. Password is case-sensitive!<br>3. <b>Error:</b> Telnet still works? <br>➔ Verify 'transport input ssh' on ALL VTY lines (0-4). 'show line vty 0' to check."
  },
  {
    id: "etherchannel-lacp",
    title: "9. EtherChannel (LACP Interface Aggregation) Lab",
    objective: "Bundle FastEthernet 0/1 and 0/2 into EtherChannel Po1 using LACP active mode. Configure as trunk and verify with show etherchannel summary.",
    commands: `Switch1# configure terminal
! Configure interface range with LACP active mode
Switch1(config)# interface range FastEthernet 0/1 - 2
Switch1(config-if-range)# channel-group 1 mode active
Switch1(config-if-range)# exit

! Configure the port-channel interface
Switch1(config)# interface port-channel 1
Switch1(config-if)# switchport mode trunk
Switch1(config-if)# switchport trunk allowed vlan all
Switch1(config-if)# exit
Switch1(config)# end

! On Switch2 (same config, LACP auto or active)
Switch2(config)# interface range FastEthernet 0/1 - 2
Switch2(config-if-range)# channel-group 1 mode active
Switch2(config-if-range)# exit`,
    output: `Switch1# show etherchannel summary
Flags:  D - down     P - in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        U - in use    f - failed to allocate aggregator

Number of channel-groups in use: 1
Number of aggregators:           1

Group Port-channel Protocol    Ports
------+-------------+-----------+------------------------------------------
1     Po1(SU)       LACP        Fa0/1(P)    Fa0/2(P)`,
    troubleshooting: "1. <b>Error:</b> Port-channel goes SUSPENDED? <br>➔ Speed, duplex, trunk mode, allowed VLANs must MATCH exactly on both sides.<br>2. <b>Error:</b> Only one port in channel? <br>➔ Check LACP mode — one side 'active', other can be 'active' or 'passive'. Not 'on' + 'active'!<br>3. <b>Error:</b> Traffic not load-balancing? <br>➔ Verify load-balance method: 'port-channel load-balance src-dst-mac'."
  }
];

// ============================================================
// DAILY NETWORKING FACTS — 30 Rotating Facts
// ============================================================
const NETWORKING_DAILY_FACTS = [
  "Mike Muuss ne 1983 mein sabse pehla <b>'Ping'</b> command likha tha! Unka inspiration sonar wave ka sound echo tha — jaise submarine ocean floor detect karti hai. Networking ka 'ping' bhi waise hi kaam karta hai!",
  "Aapki <b>MAC Address</b> factory mein physically chip par burn hoti hai — isliye ise 'Burned-In Address (BIA)' bhi kehte hain. Pehle 24 bits vendor ka OUI hota hai (Cisco, Intel, Apple...).",
  "Samundar ke neeche <b>submarine fiber optic cables</b> se 99% global internet chalta hai! Satellites se nahi. In cables ki mota pencil ke barabar hoti hai, par terabits data carry karte hain!",
  "<b>Loopback IP 127.0.0.1</b> ping karo — packets actual wire par nahi jaate! Ye apne hi system ki NIC ko test karta hai. 'Lo' interface = 'I talk to myself'!",
  "<b>Dijkstra's Algorithm</b> jo OSPF use karta hai navigation apps (Google Maps), airlines route optimization, aur ride-sharing apps mein bhi use hota hai! One algorithm, multiple worlds!",
  "Cisco IOS mein <b>'no shutdown'</b> command interface active karta hai. Actually ye interface ko 'administratively down' state se nikalta hai. Default hi shutdown mode mein hoti hai!",
  "<b>APIPA (169.254.x.x)</b> = 'Network SOS signal'. Jab computer ko DHCP server nahi mila, wo ye self-assigned IP le leta hai. Windows mein yellow triangle WiFi icon = APIPA!",
  "<b>DNS — Internet Ka Phone Book</b>: Ek simple website open karne par 10+ DNS queries ho sakti hain! www.example.com → CNAME → root domain → CDN endpoint → actual IP.",
  "World ki <b>longest fiber optic cable</b> hai Southeast Asia-Middle East-Western Europe 4 (SEA-ME-WE 4) — 18,800 km! India se Europe tak undersea cable!",
  "<b>IPv4 addresses officially exhausted</b> ho gayi 2011 mein! IANA (Internet Assigned Numbers Authority) ne last batch allocate ki. Isliye NAT ne internet ko 'alive' rakha.",
  "<b>TCP ka full form</b> Transmission Control Protocol hai — lekin original 1974 specification mein TCP aur IP ek hi protocol tha! Baad mein split kiya gaya flexibility ke liye.",
  "Ek standard <b>Ethernet frame</b> mein minimum 64 bytes data REQUIRED hota hai! Isse chhota = Runt Frame (error). Maximum = 1518 bytes (1500 data + 18 overhead).",
  "<b>OSPF ko 'Open' isliye kehte hain</b> kyunki ye open standard hai — koi bhi vendor implement kar sakta hai bina license ke. EIGRP Cisco proprietary tha (ab partially open).",
  "<b>ARP aur Ping bilkul alag hain!</b> ARP = 'Kis device ke paas ye IP hai?' (Layer 2 broadcast). Ping = 'Kya tu alive hai?' (Layer 3 ICMP). Dono daily use hote hain troubleshooting mein.",
  "<b>WiFi ka full form</b> 'Wireless Fidelity' nahi hai! Actually WiFi kisi cheez ka acronym nahi — ye ek marketing term hai jo 'Wi-Fi Alliance' ne banaya. 802.11 = actual technical name!",
  "Cisco routers aur switches mein <b>Flash Memory</b> mein IOS image store hoti hai. Iska size badh sakti hai (USB se bhi). RAM mein IOS runtime chalti hai. NVRAM mein startup-config!",
  "<b>BGP (Border Gateway Protocol)</b> = 'Internet ka backbone'. Sabhi ISPs aur large companies BGP se aapas mein routes share karte hain. Poora internet routing BGP par dependent hai!",
  "Ek <b>Cat6a cable</b> 100 meter tak 10 Gbps le ja sakti hai. Fiber? Multi-mode fiber 550 meter tak 10 Gbps. Single-mode fiber kilometers tak 100 Gbps bhi!",
  "<b>HTTP/1.1 vs HTTP/2 vs HTTP/3</b>: HTTP/3 ab UDP pe chalta hai (QUIC protocol)! Speed dramatically improve hoti hai — ye bilkul TCP ka HTTP nahi hai anymore!",
  "<b>Shortest path algorithms</b> networking mein hi nahi, GPS, games (Dijkstra in video game pathfinding), social networks (shortest connection between users) mein bhi use hote hain!",
  "<b>VLAN Pruning</b> ek smart feature hai — switch trunk par sirf woh VLANs forward karta hai jinki traffic actually needed hai. Unnecessary broadcast traffic save hoti hai!",
  "Cisco IOS mein <b>'?' help system</b> use karo — kisi bhi command ke baad '?' type karo to available options dikhega. Ye CCNA exam mein nahi hota, par real world mein lifesaver hai!",
  "<b>STP (Spanning Tree Protocol)</b> 1985 mein Radia Perlman ne invent kiya. Unhe 'Mother of the Internet' kehte hain! STP ne L2 loops problem solve ki bina STP network crash karta tha.",
  "Ek <b>switch ka CAM table</b> clear ho sakta hai agar power off ho jaye ya 'clear mac address-table dynamic' command chalaya jaye. Static entries manually add ki hoti hain — wo persist karti hain.",
  "<b>DHCP Relay (ip helper-address)</b> ek magical command hai — iska matlab hai 'is broadcast ke liye mere paas jo server hai, uska address ye hai'. Ek subnet ka broadcast dusre subnet ke DHCP server tak!",
  "<b>Port 0</b> officially 'reserved' hai — koi application normally use nahi karti. Range 1-1023 = Well-known ports. 1024-49151 = Registered. 49152-65535 = Dynamic/Ephemeral.",
  "<b>Cisco CDP (Cisco Discovery Protocol)</b> ek proprietary L2 protocol hai jo adjacent Cisco devices ki information share karta hai — IP, platform, capabilities. Network mapping ke liye useful!",
  "<b>EUI-64 ka secret</b>: 7th bit (Universal/Local bit) flip kyun hota hai? Kyunki globally administered addresses (manufacturer-assigned) 7th bit = 0 hota hai. Flip karke locally administered mark karte hain.",
  "<b>QoS (Quality of Service)</b> network traffic ko prioritize karta hai — VoIP calls gaming ke baad bhi clear hoti hain kyunki QoS unhe higher priority deta hai. Same hardware, smart traffic management!",
  "<b>Network Automation future</b> hai! Cisco ka prediction hai ki 2030 tak 90% routine network tasks automated honge. Python, Ansible, NETCONF seekhna = network engineer ki value 10x increase!"
];
