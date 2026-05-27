// CCNA Zero to Hero - Interactive Visual Labs Engine v2.0
// 12 Total Labs | Animated Simulations | Hinglish Descriptions

class CCNAVisualLabs {
  constructor() {
    this.activeLab = null;
    this.animationTimer = null;
  }

  initLab(labId, containerEl) {
    if (this.animationTimer) {
      clearInterval(this.animationTimer);
      clearTimeout(this.animationTimer);
      this.animationTimer = null;
    }
    containerEl.innerHTML = '';
    this.activeLab = labId;

    switch (labId) {
      case 'packet-journey':      this.renderPacketJourney(containerEl); break;
      case 'osi-encapsulation':   this.renderOSIEncapsulation(containerEl); break;
      case 'subnetting-calculator': this.renderSubnettingLab(containerEl); break;
      case 'routing-trace':       this.renderRoutingTrace(containerEl); break;
      case 'vlan-isolation':      this.renderVlanLab(containerEl); break;
      case 'dhcp-dora':           this.renderDhcpDoraLab(containerEl); break;
      case 'nat-translation':     this.renderNatTranslationLab(containerEl); break;
      case 'wireless-roaming':    this.renderWirelessRoamingLab(containerEl); break;
      case 'ospf-convergence':    this.renderOspfConvergenceLab(containerEl); break;
      case 'stp-election':        this.renderStpElectionLab(containerEl); break;
      case 'tcp-handshake':       this.renderTcpHandshakeLab(containerEl); break;
      case 'arp-resolution':      this.renderArpResolutionLab(containerEl); break;
      default:
        containerEl.innerHTML = `<div class="cyber-alert">Lab loading...</div>`;
    }
  }

  // ─────────────────────────────────────────────
  // LAB 1: Packet Journey Visualizer
  // ─────────────────────────────────────────────
  renderPacketJourney(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🚀 Packet Journey — Phone to Google Server</h3>
        <p class="lab-desc">Click <b>"Start Journey"</b> to watch a data packet travel from your Phone to Google's server. Each hop explains what happens at that OSI layer!</p>

        <div class="visual-canvas-container">
          <svg id="packet-journey-svg" viewBox="0 0 800 300" width="100%">
            <defs>
              <linearGradient id="pkt-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ff6b00"/>
                <stop offset="100%" stop-color="#ff3c00"/>
              </linearGradient>
              <filter id="glow-filter">
                <feGaussianBlur stdDeviation="3" result="blur"/>
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>

            <!-- Cable paths -->
            <path d="M 80 180 Q 140 120 200 180" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
            <line x1="200" y1="180" x2="320" y2="180" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="320" y1="180" x2="450" y2="180" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>
            <path d="M 450 180 C 520 120 600 120 700 180" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-dasharray="4 3"/>

            <!-- Phone Node -->
            <g transform="translate(80,180)">
              <circle r="28" fill="#fff" stroke="#ff6b00" stroke-width="2.5" filter="url(#glow-filter)"/>
              <text y="-38" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">📱 Phone</text>
              <text y="5" text-anchor="middle" fill="#475569" font-size="9">L7 App</text>
            </g>

            <!-- WiFi AP Node -->
            <g transform="translate(200,180)">
              <circle r="28" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="-38" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="11">📡 WiFi AP</text>
              <text y="5" text-anchor="middle" fill="#475569" font-size="9">L1 Radio</text>
            </g>

            <!-- Switch Node -->
            <g transform="translate(320,180)">
              <circle r="28" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="-38" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">🏷️ Switch</text>
              <text y="5" text-anchor="middle" fill="#475569" font-size="9">L2 Frame</text>
            </g>

            <!-- Router Node -->
            <g transform="translate(450,180)">
              <circle r="28" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="-38" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="11">📍 Router</text>
              <text y="5" text-anchor="middle" fill="#475569" font-size="9">L3 Packet</text>
            </g>

            <!-- Google Server Node -->
            <g transform="translate(700,180)">
              <circle r="28" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="-38" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">☁️ Google</text>
              <text y="5" text-anchor="middle" fill="#475569" font-size="9">Server</text>
            </g>

            <!-- Animated packet dot -->
            <circle id="visual-packet" r="10" fill="url(#pkt-grad)" filter="url(#glow-filter)" style="display:none;"/>
          </svg>
        </div>

        <div class="lab-controls" style="margin-top:10px;">
          <button id="btn-start-journey" class="cyber-btn btn-primary">Start Journey ⚡</button>
          <button id="btn-reset-journey" class="cyber-btn btn-outline" style="margin-left:8px;">Reset 🔄</button>
        </div>

        <div id="packet-inspector-card" class="glass-card active-card-box" style="margin-top:15px; display:none;">
          <h4 class="text-cyan" style="margin-bottom:5px; font-size:13px;">🔍 Real-Time Packet Inspector</h4>
          <p id="packet-inspector-text" style="font-size:12px; line-height:1.55; color:#334155;"></p>
        </div>
      </div>`;

    const startBtn = document.getElementById('btn-start-journey');
    const resetBtn = document.getElementById('btn-reset-journey');
    const packet = document.getElementById('visual-packet');
    const inspector = document.getElementById('packet-inspector-card');
    const inspText = document.getElementById('packet-inspector-text');

    const steps = [
      { x:80, y:180, desc:"<b>📱 L7 Application:</b> Aapne Google.com type kiya. Browser ne HTTP GET Request create ki. DNS resolution pehle hua — google.com → IP 142.250.x.x. Ab TCP 3-way handshake bhi hua. Data ready hai!<br><span class='text-cyan'>🇮🇳 Hinglish:</span> Phone ne 'Main Google se baat karna chahta hoon' waali request pack ki. Ab ye neeche layers se travel karegi!"},
      { x:200, y:180, desc:"<b>📡 L1 Physical — WiFi AP:</b> Phone ne data bits ko radio waves (2.4/5 GHz RF signals) mein convert kiya. WiFi AP ne signals capture kiye aur electrical ethernet frames mein badla.<br><span class='text-cyan'>🇮🇳 Hinglish:</span> Hawa mein 'bits ki hawa' aayi! AP ne pakdi aur cable pe daal di. Physics ho gayi networking mein!"},
      { x:320, y:180, desc:"<b>🏷️ L2 Data Link — Switch:</b> Switch ne incoming frame ka Destination MAC dekha. CAM table check kiya — 'Router ka port konsa hai?' Woh port directly frame forward kar diya.<br><span class='text-cyan'>🇮🇳 Hinglish:</span> Switch ek intelligent guard hai! Usne address book (CAM) mein dhundha aur seedha Router ki taraf parcel bhej diya."},
      { x:450, y:180, desc:"<b>📍 L3 Network — Router:</b> Router ne MAC frame strip kiya (remove kiya) aur IP Packet header padha. Destination IP 142.250.x.x → Routing table check ki → ISP gateway se bahar bhejo!<br><span class='text-cyan'>🇮🇳 Hinglish:</span> Router ne packet khola, destination dekha — 'Ye toh Google ka IP hai, bahar bhejo!' New MAC header lagaya next-hop ka."},
      { x:700, y:180, desc:"<b>☁️ Google Server — Destination Reached!</b> Server ne packet receive kiya, IP strip kiya, TCP segment nikala, HTTP request padhi. Response HTML page ready kiya aur return journey start!<br><span class='text-purple'>✅ Success:</span> Data reached Google! Response packet same reverse path se aayega. +10 XP unlocked! 🎉"}
    ];

    let step = 0;
    const animate = () => {
      if (step >= steps.length) {
        inspText.innerHTML = "<b>🔄 Return Journey:</b> Google Server ne response pack kiya. Same path par wapas aayega — Server → ISP → Router → Switch → AP → Phone. Page load ho jayega! <span style='color:#10b981;'>Connection Successful! ✅</span>";
        packet.setAttribute('transform', 'translate(80,180)');
        if (window.CCNA_APP) window.CCNA_APP.addXP(10);
        return;
      }
      const s = steps[step];
      packet.style.display = 'block';
      inspector.style.display = 'block';
      packet.setAttribute('transform', `translate(${s.x},${s.y})`);
      inspText.innerHTML = s.desc;
      step++;
      this.animationTimer = setTimeout(animate, 2800);
    };

    startBtn.onclick = () => { if (this.animationTimer) clearTimeout(this.animationTimer); step=0; animate(); };
    resetBtn.onclick = () => { if (this.animationTimer) clearTimeout(this.animationTimer); packet.style.display='none'; inspector.style.display='none'; step=0; };
  }

  // ─────────────────────────────────────────────
  // LAB 2: OSI Encapsulation Stack Builder
  // ─────────────────────────────────────────────
  renderOSIEncapsulation(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">📦 OSI Encapsulation Stack Builder</h3>
        <p class="lab-desc">Click each layer from Application down to Physical to encapsulate your data. Watch the PDU grow with each header added!</p>

        <div class="flex-lab-layout">
          <div class="osi-stack-controls" style="flex:1; min-width:220px;">
            <button class="osi-step-btn" data-layer="7">7. Application [DATA] 💻</button>
            <button class="osi-step-btn" data-layer="6" disabled>6. Presentation [Encrypt] 🔐</button>
            <button class="osi-step-btn" data-layer="5" disabled>5. Session [Dialog] 🤝</button>
            <button class="osi-step-btn" data-layer="4" disabled>4. Transport [Segment] 📦</button>
            <button class="osi-step-btn" data-layer="3" disabled>3. Network [Packet] 📍</button>
            <button class="osi-step-btn" data-layer="2" disabled>2. Data Link [Frame] 🏷️</button>
            <button class="osi-step-btn" data-layer="1" disabled>1. Physical [Bits] ⚡</button>
          </div>

          <div class="osi-visual-box glass-card" style="flex:1.5; min-width:280px; padding:15px; text-align:center;">
            <h4 class="text-cyan" style="margin-bottom:10px;">PDU Structure</h4>
            <div id="pdu-visualizer-block" style="margin:15px 0; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:3px; font-family:monospace; font-size:10px; min-height:50px;">
              <div style="border:1px dashed #cbd5e1; padding:12px 20px; color:#94a3b8;">[ Waiting for data... ]</div>
            </div>
            <div class="cyber-alert" id="osi-helper-text" style="font-size:12px; text-align:left;">
              Click <b>Application Layer</b> to enter your message and start encapsulation!
            </div>
          </div>
        </div>

        <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
          <span id="osi-layer-count" style="font-size:11px; color:#64748b;">Layer: 7/7</span>
          <button id="btn-reset-osi" class="cyber-btn btn-outline">Clear Stack 🗑️</button>
        </div>
      </div>`;

    const buttons = container.querySelectorAll('.osi-step-btn');
    const visualizer = document.getElementById('pdu-visualizer-block');
    const helper = document.getElementById('osi-helper-text');
    const layerCount = document.getElementById('osi-layer-count');
    const resetBtn = document.getElementById('btn-reset-osi');
    let currentLayer = 7;
    let payload = '';

    const layerColors = {
      7:'rgba(255,107,0,0.15)', 6:'rgba(189,0,255,0.12)', 5:'rgba(0,240,255,0.12)',
      4:'rgba(255,60,0,0.15)', 3:'rgba(255,107,0,0.1)', 2:'rgba(255,60,0,0.1)', 1:'none'
    };
    const layerBorders = {
      7:'#ff6b00', 6:'#bd00ff', 5:'#00f0ff', 4:'#ff3c00', 3:'#ff6b00', 2:'#ff3c00', 1:'#ff6b00'
    };

    const updateButtons = () => {
      buttons.forEach(btn => {
        const l = parseInt(btn.dataset.layer);
        btn.disabled = (l !== currentLayer);
        btn.classList.toggle('btn-active-highlight', l === currentLayer);
        btn.classList.toggle('btn-completed-highlight', l > currentLayer && currentLayer < 7);
      });
      layerCount.innerText = `Layer: ${currentLayer > 0 ? currentLayer : 'Done'}/7`;
    };

    buttons.forEach(btn => {
      btn.onclick = () => {
        const l = parseInt(btn.dataset.layer);
        if (l === 7) {
          payload = prompt('Data message type karo (e.g., "GET youtube.com"):') || 'GET youtube.com';
          visualizer.innerHTML = `<div style="background:${layerColors[7]};border:2px solid ${layerBorders[7]};padding:8px 12px;border-radius:4px;color:#d95d00;font-weight:bold;">DATA: "${payload}"</div>`;
          helper.innerHTML = '<b>✅ L7 Application:</b> HTTP/FTP/DNS data loaded! Next → <b>Presentation Layer</b> to encrypt/encode.';
          currentLayer = 6;
        } else if (l === 6) {
          visualizer.innerHTML = `<div style="background:${layerColors[6]};border:2px solid ${layerBorders[6]};padding:8px;border-radius:4px 0 0 4px;color:#bd00ff;font-weight:bold;font-size:10px;">L6 TLS HDR<br>(Encrypted)</div>${visualizer.innerHTML}`;
          helper.innerHTML = '<b>✅ L6 Presentation:</b> TLS encryption applied! Data is now encrypted. Next → <b>Session Layer</b>.';
          currentLayer = 5;
        } else if (l === 5) {
          visualizer.innerHTML = `<div style="background:${layerColors[5]};border:2px solid ${layerBorders[5]};padding:8px;border-radius:4px 0 0 4px;color:#00aabb;font-weight:bold;font-size:10px;">L5 SESSION<br>ID: 0xA3F2</div>${visualizer.innerHTML}`;
          helper.innerHTML = '<b>✅ L5 Session:</b> Session established! Dialog control managed. Next → <b>Transport Layer</b>.';
          currentLayer = 4;
        } else if (l === 4) {
          visualizer.innerHTML = `<div style="background:${layerColors[4]};border:2px solid ${layerBorders[4]};padding:8px;border-radius:4px 0 0 4px;color:#ff3c00;font-weight:bold;font-size:10px;">TCP HDR<br>Port:443 SEQ:1</div>${visualizer.innerHTML}`;
          helper.innerHTML = '<b>✅ L4 Transport:</b> TCP Segment created! Port 443 + sequence numbers. PDU name = <b>Segment</b>. Next → <b>Network Layer</b>.';
          currentLayer = 3;
        } else if (l === 3) {
          visualizer.innerHTML = `<div style="background:${layerColors[3]};border:2px solid ${layerBorders[3]};padding:8px;border-radius:4px 0 0 4px;color:#ff6b00;font-weight:bold;font-size:10px;">IP HDR<br>Dst:142.250.x.x</div>${visualizer.innerHTML}`;
          helper.innerHTML = '<b>✅ L3 Network:</b> IP Packet formed! Source + Destination IPs added. PDU name = <b>Packet</b>. Next → <b>Data Link Layer</b>.';
          currentLayer = 2;
        } else if (l === 2) {
          visualizer.innerHTML = `<div style="background:${layerColors[2]};border:2px solid ${layerBorders[2]};padding:8px;border-radius:4px 0 0 4px;color:#ff3c00;font-weight:bold;font-size:10px;">MAC HDR<br>Dst: AA:BB:CC</div>${visualizer.innerHTML}<div style="background:${layerColors[2]};border:2px solid ${layerBorders[2]};padding:8px;border-radius:0 4px 4px 0;margin-left:2px;color:#ff3c00;font-weight:bold;font-size:10px;">FCS<br>CRC</div>`;
          helper.innerHTML = '<b>✅ L2 Data Link:</b> Ethernet Frame created! MAC headers + FCS trailer. PDU name = <b>Frame</b>. Finally → <b>Physical Layer</b>!';
          currentLayer = 1;
        } else if (l === 1) {
          visualizer.innerHTML = `<div style="font-family:monospace;font-size:13px;color:#ff6b00;letter-spacing:3px;animation:pulse 1s infinite;font-weight:bold;padding:10px;">01001000 01101001 00100001<br>⚡ BITS ON THE WIRE! ⚡</div>`;
          helper.innerHTML = '🎉 <b>L1 Physical Complete!</b> Frame serialized into electrical signals (bits) and transmitted! Full OSI encapsulation done! +15 XP!';
          if (window.CCNA_APP) window.CCNA_APP.addXP(15);
          currentLayer = 0;
        }
        updateButtons();
      };
    });

    resetBtn.onclick = () => {
      currentLayer = 7;
      payload = '';
      visualizer.innerHTML = '<div style="border:1px dashed #cbd5e1;padding:12px 20px;color:#94a3b8;">[ Waiting for data... ]</div>';
      helper.innerHTML = 'Click <b>Application Layer</b> to enter your message and start encapsulation!';
      updateButtons();
    };
    updateButtons();
  }

  // ─────────────────────────────────────────────
  // LAB 3: Subnetting Calculator Sandbox
  // ─────────────────────────────────────────────
  renderSubnettingLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🎚️ Subnet Bit-Borrowing Sandbox</h3>
        <p class="lab-desc">Slide the <b>Bit Borrowing</b> slider to borrow host bits from Class C 192.168.1.0/24. Watch subnets and ranges calculate live!</p>

        <div class="glass-card" style="padding:15px; margin-bottom:15px;">
          <label class="text-cyan" style="font-size:13px;font-weight:bold;display:block;margin-bottom:8px;">
            Bits Borrowed: <span id="val-borrowed-bits" style="color:#ff6b00;font-size:16px;font-weight:bold;">0</span>
          </label>
          <input type="range" id="borrow-bits-slider" min="0" max="6" value="0" style="width:100%; margin-bottom:12px; accent-color:#ff6b00;">

          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;font-size:12px;">
            <div>CIDR Prefix: <span id="sub-prefix" style="color:#ff6b00;font-weight:bold;">/24</span></div>
            <div>Subnet Mask: <span id="sub-mask" style="color:#ff6b00;font-weight:bold;">255.255.255.0</span></div>
            <div>Total Subnets: <span id="sub-count" style="color:#ff3c00;font-weight:bold;">1</span></div>
            <div>Usable Hosts/Net: <span id="sub-hosts" style="color:#ff3c00;font-weight:bold;">254</span></div>
            <div>Block Size: <span id="sub-block" style="color:#bd00ff;font-weight:bold;">256</span></div>
            <div>Magic Number: <span id="sub-magic" style="color:#bd00ff;font-weight:bold;">256 - 0 = 256</span></div>
          </div>
        </div>

        <div class="glass-card" style="padding:15px;">
          <h4 class="text-cyan" style="margin-bottom:10px;">Visual Network Slices</h4>
          <div id="subnet-slice-container" style="display:flex;height:40px;border:1px solid #cbd5e1;border-radius:4px;overflow:hidden;margin-bottom:15px;"></div>

          <h4 class="text-cyan" style="margin-bottom:8px;">Subnet Ranges</h4>
          <div style="overflow-x:auto;">
            <table style="width:100%;font-size:11px;border-collapse:collapse;">
              <thead>
                <tr style="border-bottom:1px solid #cbd5e1;color:#475569;">
                  <th style="padding:5px;text-align:left;">Subnet ID</th>
                  <th style="padding:5px;text-align:left;">First Usable</th>
                  <th style="padding:5px;text-align:left;">Last Usable</th>
                  <th style="padding:5px;text-align:left;">Broadcast</th>
                </tr>
              </thead>
              <tbody id="subnet-ranges-table-body"></tbody>
            </table>
          </div>
        </div>
      </div>`;

    const slider = document.getElementById('borrow-bits-slider');
    const colors = ['rgba(255,107,0,0.5)','rgba(255,60,0,0.5)','rgba(251,146,60,0.5)','rgba(253,186,116,0.5)','rgba(255,200,100,0.5)','rgba(255,140,80,0.5)'];

    const update = () => {
      const b = parseInt(slider.value);
      document.getElementById('val-borrowed-bits').innerText = b;
      const prefix = 24 + b;
      document.getElementById('sub-prefix').innerText = `/${prefix}`;
      let lastOctet = 0;
      for (let i=0;i<b;i++) lastOctet += Math.pow(2,7-i);
      document.getElementById('sub-mask').innerText = `255.255.255.${lastOctet}`;
      const totalNets = Math.pow(2,b);
      document.getElementById('sub-count').innerText = `${totalNets} (2^${b})`;
      const hostBits = 8-b;
      const usable = Math.max(0, Math.pow(2,hostBits)-2);
      document.getElementById('sub-hosts').innerText = `${usable} (2^${hostBits}-2)`;
      const block = Math.pow(2,hostBits);
      document.getElementById('sub-block').innerText = block;
      document.getElementById('sub-magic').innerText = `256 - ${lastOctet} = ${block}`;

      const slices = document.getElementById('subnet-slice-container');
      slices.innerHTML = '';
      for (let i=0;i<Math.min(8,totalNets);i++) {
        slices.innerHTML += `<div style="flex:1;background:${colors[i%colors.length]};border-right:1px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:bold;color:#fff;overflow:hidden;">/${prefix}</div>`;
      }
      if (totalNets > 8) slices.innerHTML += `<div style="padding:0 8px;display:flex;align-items:center;font-size:10px;color:#64748b;font-weight:bold;">+${totalNets-8}</div>`;

      const tbody = document.getElementById('subnet-ranges-table-body');
      tbody.innerHTML = '';
      for (let i=0;i<Math.min(4,totalNets);i++) {
        const net = i*block;
        tbody.innerHTML += `<tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:5px;color:#ff3c00;font-weight:bold;">192.168.1.${net}</td>
          <td style="padding:5px;">192.168.1.${net+1}</td>
          <td style="padding:5px;">192.168.1.${net+block-2}</td>
          <td style="padding:5px;color:#ff6b00;font-weight:bold;">192.168.1.${net+block-1}</td>
        </tr>`;
      }
      if (totalNets > 4) tbody.innerHTML += `<tr><td colspan="4" style="padding:5px;text-align:center;color:#94a3b8;font-size:10px;">... ${totalNets-4} more subnets ...</td></tr>`;
    };
    slider.oninput = update;
    update();
  }

  // ─────────────────────────────────────────────
  // LAB 4: Router-to-Router Packet Trace
  // ─────────────────────────────────────────────
  renderRoutingTrace(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">📍 Router Packet Trace — Static Route Toggle</h3>
        <p class="lab-desc">Toggle the static route on R1. Then send an ICMP Ping to see if packet reaches R2's network!</p>

        <div style="margin:15px 0; background:#fff; padding:10px; border-radius:8px;">
          <svg viewBox="0 0 800 200" width="100%">
            <g transform="translate(150,100)">
              <circle r="28" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="12">R1</text>
              <text y="45" text-anchor="middle" fill="#475569" font-size="10">192.168.1.1</text>
            </g>
            <line id="trace-cable" x1="178" y1="100" x2="422" y2="100" stroke="#cbd5e1" stroke-dasharray="6 4" stroke-width="2.5"/>
            <g transform="translate(450,100)">
              <circle r="28" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="12">R2</text>
              <text y="45" text-anchor="middle" fill="#475569" font-size="10">192.168.2.1</text>
            </g>
            <g transform="translate(650,100)">
              <circle r="20" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#475569" font-size="10">PC2</text>
              <text y="30" text-anchor="middle" fill="#94a3b8" font-size="9">192.168.2.10</text>
            </g>
            <line x1="478" y1="100" x2="630" y2="100" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
            <circle id="trace-packet" r="9" fill="#ff6b00" cx="150" cy="100" style="display:none;" filter="url(#glow-filter)"/>
          </svg>
        </div>

        <div class="glass-card" style="padding:15px; margin-bottom:12px;">
          <h4 class="text-cyan" style="margin-bottom:8px;">R1 — Routing Table Console</h4>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <button id="btn-toggle-route" class="cyber-btn btn-outline">➕ Add Static Route</button>
            <code id="route-cmd" style="font-size:12px;color:#94a3b8;">No route for 192.168.2.0/24</code>
          </div>
        </div>

        <button id="btn-send-ping" class="cyber-btn btn-primary">Send ICMP Ping 🚀</button>
        <div id="ping-result" style="margin-top:12px;display:none;" class="glass-card active-card-box">
          <p id="ping-result-text" style="font-size:12px;line-height:1.5;color:#334155;"></p>
        </div>
      </div>`;

    const toggleBtn = document.getElementById('btn-toggle-route');
    const routeCmd = document.getElementById('route-cmd');
    const pingBtn = document.getElementById('btn-send-ping');
    const tracePkt = document.getElementById('trace-packet');
    const pingResult = document.getElementById('ping-result');
    const pingText = document.getElementById('ping-result-text');
    const cable = document.getElementById('trace-cable');
    let routeOn = false;

    toggleBtn.onclick = () => {
      routeOn = !routeOn;
      if (routeOn) {
        toggleBtn.innerText = '❌ Remove Route';
        routeCmd.innerHTML = `<span style="color:#10b981;font-weight:bold;">R1(config)# ip route 192.168.2.0 255.255.255.0 10.1.1.2 ✅</span>`;
        cable.setAttribute('stroke','#ff6b00');
      } else {
        toggleBtn.innerText = '➕ Add Static Route';
        routeCmd.innerHTML = `<span style="color:#94a3b8;">No route for 192.168.2.0/24</span>`;
        cable.setAttribute('stroke','#cbd5e1');
      }
    };

    pingBtn.onclick = () => {
      if (this.animationTimer) clearInterval(this.animationTimer);
      tracePkt.style.display = 'block';
      tracePkt.setAttribute('cx','150');
      pingResult.style.display = 'none';
      let x = 150;
      const dest = routeOn ? 450 : 290;
      this.animationTimer = setInterval(() => {
        if (x < dest) { x += 6; tracePkt.setAttribute('cx', x.toString()); }
        else {
          clearInterval(this.animationTimer);
          tracePkt.style.display = 'none';
          pingResult.style.display = 'block';
          if (routeOn) {
            pingText.innerHTML = '✅ <b>PING SUCCESS!</b> Packet R1 se R2 ke paas 192.168.2.10 tak pahunch gaya!<br>ICMP Reply aaya: 64 bytes from 192.168.2.10, time=2ms, TTL=254. <b>+15 XP! 🏆</b>';
            if (window.CCNA_APP) window.CCNA_APP.addXP(15);
          } else {
            pingText.innerHTML = '❌ <b>PING FAILED!</b> Destination Host Unreachable.<br>R1 ke routing table mein 192.168.2.0 ka route nahi hai! Static route add karo pehle.';
          }
        }
      }, 25);
    };
  }

  // ─────────────────────────────────────────────
  // LAB 5: VLAN Isolation Simulator
  // ─────────────────────────────────────────────
  renderVlanLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🔒 VLAN Isolation & Inter-VLAN Routing</h3>
        <p class="lab-desc">VLANs isolate broadcast domains. Enable the Router-on-a-Stick trunk to allow inter-VLAN communication!</p>

        <div style="margin:15px 0; background:#fff; padding:10px; border-radius:8px;">
          <svg viewBox="0 0 800 250" width="100%">
            <rect x="365" y="105" width="70" height="30" rx="3" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
            <text x="400" y="125" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">L2 Switch</text>

            <line x1="400" y1="105" x2="250" y2="50" stroke="#ff6b00" stroke-width="1.5"/>
            <line x1="400" y1="105" x2="250" y2="195" stroke="#ff3c00" stroke-width="1.5"/>
            <line x1="400" y1="105" x2="550" y2="50" stroke="#ff6b00" stroke-width="1.5"/>
            <line x1="400" y1="105" x2="550" y2="195" stroke="#ff3c00" stroke-width="1.5"/>

            <g transform="translate(250,50)">
              <circle r="20" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="-28" text-anchor="middle" fill="#475569" font-size="10">PC1 [VLAN 10]</text>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-size="9">HR</text>
            </g>
            <g transform="translate(250,195)">
              <circle r="20" fill="#fff" stroke="#ff3c00" stroke-width="2"/>
              <text y="30" text-anchor="middle" fill="#475569" font-size="10">PC2 [VLAN 20]</text>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-size="9">Dev</text>
            </g>
            <g transform="translate(550,50)">
              <circle r="20" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="-28" text-anchor="middle" fill="#475569" font-size="10">PC3 [VLAN 10]</text>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-size="9">HR</text>
            </g>
            <g transform="translate(550,195)">
              <circle r="20" fill="#fff" stroke="#ff3c00" stroke-width="2"/>
              <text y="30" text-anchor="middle" fill="#475569" font-size="10">PC4 [VLAN 20]</text>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-size="9">Dev</text>
            </g>

            <circle id="vp1" r="7" fill="#ff6b00" cx="250" cy="50" style="display:none;"/>
            <circle id="vp2" r="7" fill="#10b981" cx="250" cy="50" style="display:none;"/>
          </svg>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-bottom:15px;">
          <div class="glass-card" style="padding:15px;">
            <h4 class="text-cyan" style="margin-bottom:8px;">Test Broadcast from PC1</h4>
            <p style="font-size:11px;color:#475569;margin-bottom:10px;">PC1 (VLAN 10) se broadcast bhejo. Sirf VLAN 10 devices sunenge!</p>
            <button id="btn-vlan-ping" class="cyber-btn btn-primary" style="width:100%;">📡 Broadcast PC1 → VLAN 10</button>
          </div>
          <div class="glass-card" style="padding:15px;">
            <h4 class="text-cyan" style="margin-bottom:8px;">Inter-VLAN Trunk Status</h4>
            <p id="trunk-status" style="font-size:11px;font-weight:bold;color:#ff3c00;margin-bottom:10px;">🔴 DISABLED — VLANs Isolated</p>
            <button id="btn-toggle-trunk" class="cyber-btn btn-outline" style="width:100%;">Enable Router-on-a-Stick 🔗</button>
          </div>
        </div>
        <div id="vlan-result" class="glass-card active-card-box" style="display:none; padding:12px;">
          <p id="vlan-result-text" style="font-size:12px;line-height:1.5;"></p>
        </div>
      </div>`;

    let trunkOn = false;
    const tStatus = document.getElementById('trunk-status');
    const tBtn = document.getElementById('btn-toggle-trunk');
    const pingBtn = document.getElementById('btn-vlan-ping');
    const result = document.getElementById('vlan-result');
    const resText = document.getElementById('vlan-result-text');
    const p1 = document.getElementById('vp1');
    const p2 = document.getElementById('vp2');

    tBtn.onclick = () => {
      trunkOn = !trunkOn;
      tStatus.innerHTML = trunkOn ? '🟢 ENABLED — Router-on-a-Stick Active' : '🔴 DISABLED — VLANs Isolated';
      tStatus.style.color = trunkOn ? '#10b981' : '#ff3c00';
      tBtn.innerText = trunkOn ? 'Disable Trunk ❌' : 'Enable Router-on-a-Stick 🔗';
    };

    pingBtn.onclick = () => {
      if (this.animationTimer) clearInterval(this.animationTimer);
      p1.style.display='block'; p1.setAttribute('cx','250'); p1.setAttribute('cy','50');
      let step=0;
      this.animationTimer = setInterval(()=>{
        step++;
        if(step<20){ p1.setAttribute('cx',(250+step*7).toString()); p1.setAttribute('cy',(50+step*3).toString()); }
        else if(step===20){ p1.setAttribute('cx','400'); p1.setAttribute('cy','120'); }
        else if(step<40){
          p1.setAttribute('cx',(400+(step-20)*7).toString()); p1.setAttribute('cy',(120-(step-20)*3).toString());
          if(trunkOn){ p2.style.display='block'; p2.setAttribute('cx',(400+(step-20)*7).toString()); p2.setAttribute('cy',(120+(step-20)*3).toString()); }
        }
        else {
          clearInterval(this.animationTimer);
          p1.style.display='none'; p2.style.display='none';
          result.style.display='block';
          if(trunkOn){
            resText.innerHTML='✅ <b>Inter-VLAN Routing SUCCESS!</b> PC1 (VLAN 10) → Router sub-interface → PC4 (VLAN 20) reached! 802.1Q trunk active. <b>+20 XP!</b>';
            if(window.CCNA_APP) window.CCNA_APP.addXP(20);
          } else {
            resText.innerHTML='🔒 <b>VLAN Isolation Working!</b> PC1 broadcast sirf PC3 (same VLAN 10) tak pahuncha. PC2 aur PC4 (VLAN 20) isolated — completely blocked!';
          }
        }
      }, 35);
    };
  }

  // ─────────────────────────────────────────────
  // LAB 6: DHCP DORA Animation
  // ─────────────────────────────────────────────
  renderDhcpDoraLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">⚡ DHCP DORA Negotiation Simulator</h3>
        <p class="lab-desc">Watch the 4-step DHCP process: <b>D</b>iscover → <b>O</b>ffer → <b>R</b>equest → <b>A</b>ck. See how a device gets its IP automatically!</p>

        <div style="background:#fff;padding:10px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 200" width="100%">
            <g transform="translate(150,100)">
              <circle r="28" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">💻 Host</text>
              <text id="dora-ip-display" y="45" text-anchor="middle" fill="#94a3b8" font-size="9">IP: 0.0.0.0</text>
            </g>
            <line x1="178" y1="100" x2="622" y2="100" stroke="#cbd5e1" stroke-dasharray="5 4" stroke-width="2"/>
            <g transform="translate(650,100)">
              <circle r="28" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="10">DHCP Svr</text>
              <text y="45" text-anchor="middle" fill="#475569" font-size="9">192.168.1.1</text>
            </g>
            <circle id="dora-pkt" r="10" fill="#ff6b00" cx="150" cy="100" style="display:none;"/>
          </svg>
        </div>

        <button id="btn-start-dora" class="cyber-btn btn-primary">Start DORA ⚡</button>

        <div id="dora-card" class="glass-card" style="margin-top:15px;padding:12px;display:none;">
          <h4 id="dora-step-title" class="text-cyan" style="font-size:13px;margin-bottom:6px;"></h4>
          <p id="dora-step-desc" style="font-size:12px;color:#334155;line-height:1.5;"></p>
        </div>
      </div>`;

    const steps = [
      { title:'1. 📢 DISCOVER — Broadcast', desc:'<b>Host → All (255.255.255.255):</b> "Koi DHCP server hai? Mujhe IP chahiye!" Src: 0.0.0.0, Dst: 255.255.255.255 — pure subnet mein chillata hai!', sx:150, ex:650, color:'#ff6b00' },
      { title:'2. 🎁 OFFER — Server Reply', desc:'<b>DHCP Server → Host:</b> "Haan! Mere paas IP 192.168.1.15 khali hai. Ye lo! Lease: 24 hours, Gateway: 192.168.1.1, DNS: 8.8.8.8"', sx:650, ex:150, color:'#ff3c00' },
      { title:'3. 🙋 REQUEST — Host Accepts', desc:'<b>Host → Broadcast:</b> "Haan! Mujhe 192.168.1.15 chahiye. Sab dusre servers sun lein — deal close ho gayi!" Broadcast isliye ki dusre servers ko pata chale.', sx:150, ex:650, color:'#ff6b00' },
      { title:'4. ✅ ACK — Server Confirms', desc:'<b>DHCP Server → Host:</b> "Perfect! IP 192.168.1.15 lease confirm! Gateway: 192.168.1.1, DNS: 8.8.8.8, Lease: 24hrs." Ab host IP use kar sakta hai!', sx:650, ex:150, color:'#10b981' }
    ];
    let cur = 0;
    const pkt = document.getElementById('dora-pkt');
    const card = document.getElementById('dora-card');
    const title = document.getElementById('dora-step-title');
    const desc = document.getElementById('dora-step-desc');
    const ipDisp = document.getElementById('dora-ip-display');

    const runStep = () => {
      if (cur >= steps.length) {
        ipDisp.textContent = 'IP: 192.168.1.15 ✅';
        ipDisp.style.fill = '#10b981';
        pkt.style.display='none';
        if(window.CCNA_APP) window.CCNA_APP.addXP(20);
        return;
      }
      const s = steps[cur];
      card.style.display='block'; title.innerText=s.title; desc.innerHTML=s.desc;
      pkt.style.display='block'; pkt.setAttribute('fill',s.color); pkt.setAttribute('cx',s.sx.toString());
      let x = s.sx;
      const speed = s.sx < s.ex ? 12 : -12;
      if(this.animationTimer) clearInterval(this.animationTimer);
      this.animationTimer = setInterval(()=>{
        const reached = speed>0 ? x>=s.ex : x<=s.ex;
        if(!reached){ x+=speed; pkt.setAttribute('cx',x.toString()); }
        else { clearInterval(this.animationTimer); cur++; setTimeout(runStep, 1800); }
      }, 25);
    };

    document.getElementById('btn-start-dora').onclick = () => {
      cur=0; ipDisp.textContent='IP: 0.0.0.0'; card.style.display='none'; runStep();
    };
  }

  // ─────────────────────────────────────────────
  // LAB 7: NAT Translation Flow
  // ─────────────────────────────────────────────
  renderNatTranslationLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🔄 NAT/PAT IP Translation Visualizer</h3>
        <p class="lab-desc">Watch private IP 192.168.1.10 get translated to public IP 171.23.19.3 at the NAT Router, then reach Google server!</p>

        <div style="background:#fff;padding:10px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 200" width="100%">
            <g transform="translate(120,100)">
              <circle r="24" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="10">Client</text>
              <text y="38" text-anchor="middle" fill="#64748b" font-size="9">192.168.1.10</text>
            </g>
            <line x1="144" y1="100" x2="376" y2="100" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="2"/>
            <g transform="translate(400,100)">
              <circle r="26" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="10">NAT Router</text>
              <text y="40" text-anchor="middle" fill="#64748b" font-size="9">Public: 171.23.19.3</text>
            </g>
            <line x1="426" y1="100" x2="656" y2="100" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="2"/>
            <g transform="translate(680,100)">
              <circle r="24" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="10">Google</text>
              <text y="38" text-anchor="middle" fill="#64748b" font-size="9">8.8.8.8</text>
            </g>
            <circle id="nat-pkt" r="9" fill="#ff3c00" cx="120" cy="100" style="display:none;"/>
          </svg>
        </div>

        <button id="btn-run-nat" class="cyber-btn btn-primary">Translate & Send ⚡</button>

        <div id="nat-info" class="glass-card" style="margin-top:15px;padding:12px;display:none;">
          <h4 class="text-cyan" style="font-size:12px;margin-bottom:8px;">📋 NAT Translation Table</h4>
          <table style="width:100%;font-size:11px;border-collapse:collapse;margin-bottom:8px;">
            <thead><tr style="border-bottom:1px solid #cbd5e1;color:#475569;">
              <th style="padding:4px;">Inside Local</th><th style="padding:4px;">Inside Global</th><th style="padding:4px;">Outside</th>
            </tr></thead>
            <tbody><tr>
              <td style="padding:4px;color:#ff3c00;font-weight:bold;">192.168.1.10:1024</td>
              <td style="padding:4px;color:#ff6b00;font-weight:bold;">171.23.19.3:5024</td>
              <td style="padding:4px;">8.8.8.8:80</td>
            </tr></tbody>
          </table>
          <p id="nat-explain" style="font-size:11px;color:#334155;line-height:1.5;"></p>
        </div>
      </div>`;

    const sendBtn = document.getElementById('btn-run-nat');
    const pkt = document.getElementById('nat-pkt');
    const info = document.getElementById('nat-info');
    const explain = document.getElementById('nat-explain');

    sendBtn.onclick = () => {
      if(this.animationTimer) clearInterval(this.animationTimer);
      pkt.style.display='block'; pkt.setAttribute('cx','120'); pkt.setAttribute('fill','#ff3c00');
      info.style.display='block';
      explain.innerHTML = '🔴 <b>Private Packet:</b> Src IP = 192.168.1.10 (Private). Can\'t go on internet directly!';
      let x=120, translated=false;
      this.animationTimer = setInterval(()=>{
        if(x<680){ x+=7; pkt.setAttribute('cx',x.toString());
          if(x>=400 && !translated){ translated=true; pkt.setAttribute('fill','#10b981');
            explain.innerHTML = '🟢 <b>NAT Translation at Router!</b> Source IP changed: 192.168.1.10:1024 → 171.23.19.3:5024. Router ne entry NAT table mein save ki.';
          }
        } else {
          clearInterval(this.animationTimer); pkt.style.display='none';
          explain.innerHTML = '✅ <b>Success!</b> Google server ne request receive ki. Usse sirf Public IP 171.23.19.3 dikh raha hai. Reply aayega → Router reverse translate karega → 192.168.1.10 ko deliver! +20 XP! 🏆';
          if(window.CCNA_APP) window.CCNA_APP.addXP(20);
        }
      }, 25);
    };
  }

  // ─────────────────────────────────────────────
  // LAB 8: Wireless Roaming Simulator
  // ─────────────────────────────────────────────
  renderWirelessRoamingLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">📡 Wireless BSS Cell & Roaming Simulator</h3>
        <p class="lab-desc">Drag the slider to move the Laptop between two Access Points. Watch real-time WiFi roaming and BSSID handoff!</p>

        <div style="background:#fff;padding:10px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 240" width="100%">
            <circle cx="200" cy="120" r="110" fill="rgba(255,107,0,0.05)" stroke="rgba(255,107,0,0.25)" stroke-dasharray="3 3"/>
            <circle cx="600" cy="120" r="110" fill="rgba(255,60,0,0.05)" stroke="rgba(255,60,0,0.25)" stroke-dasharray="3 3"/>
            <g transform="translate(200,120)">
              <circle r="16" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="9">AP1</text>
              <text y="-25" text-anchor="middle" fill="#ff6b00" font-size="9">Ch 1 / 2.4GHz</text>
            </g>
            <g transform="translate(600,120)">
              <circle r="16" fill="#fff" stroke="#ff3c00" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="9">AP2</text>
              <text y="-25" text-anchor="middle" fill="#ff3c00" font-size="9">Ch 11 / 5GHz</text>
            </g>
            <line id="roam-link" x1="200" y1="120" x2="200" y2="170" stroke="#ff6b00" stroke-width="2" stroke-dasharray="4 3"/>
            <g id="roam-client" transform="translate(200,170)">
              <rect x="-14" y="-6" width="28" height="12" fill="none" stroke="#ff6b00" stroke-width="2" rx="1"/>
              <rect x="-12" y="6" width="24" height="4" fill="#475569" rx="1"/>
              <text y="-14" text-anchor="middle" fill="#d95d00" font-size="9" font-weight="bold">Laptop</text>
            </g>
          </svg>
        </div>

        <div class="glass-card" style="padding:15px;">
          <label class="text-cyan" style="font-size:12px;font-weight:bold;display:block;margin-bottom:8px;">Move Laptop (drag):</label>
          <input type="range" id="roam-slider" min="100" max="700" value="200" style="width:100%;accent-color:#ff6b00;margin-bottom:12px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:11px;">
            <div>🔗 SSID: <b id="roam-ssid" style="color:#ff6b00;">Corporate_WiFi</b></div>
            <div>📟 BSSID: <b id="roam-bssid" style="color:#ff3c00;font-family:monospace;">AA:BB:CC:11:01</b></div>
            <div>📻 Channel: <b id="roam-ch" style="color:#bd00ff;">Ch 1 (2.4GHz)</b></div>
          </div>
          <div id="roam-status" style="margin-top:10px;font-size:11px;padding:6px 10px;border-radius:4px;background:rgba(255,107,0,0.1);color:#d95d00;font-weight:bold;">📡 Connected to AP1 — Strong Signal</div>
        </div>
      </div>`;

    const slider = document.getElementById('roam-slider');
    const client = document.getElementById('roam-client');
    const link = document.getElementById('roam-link');
    slider.oninput = () => {
      const x = parseInt(slider.value);
      client.setAttribute('transform', `translate(${x},170)`);
      const status = document.getElementById('roam-status');
      if (x < 400) {
        link.setAttribute('x1','200'); link.setAttribute('x2',x.toString()); link.setAttribute('stroke','#ff6b00');
        document.getElementById('roam-ssid').innerText='Corporate_WiFi';
        document.getElementById('roam-bssid').innerText='AA:BB:CC:11:01';
        document.getElementById('roam-ch').innerText='Ch 1 (2.4GHz)';
        const pct = Math.max(0,Math.round(100-(x-100)/3));
        status.innerHTML=`📡 Connected to <b>AP1</b> — Signal: ${pct}% ${pct>60?'🟢 Excellent':'🟡 Weak'}`;
        status.style.background='rgba(255,107,0,0.1)'; status.style.color='#d95d00';
      } else {
        link.setAttribute('x1','600'); link.setAttribute('x2',x.toString()); link.setAttribute('stroke','#ff3c00');
        document.getElementById('roam-ssid').innerText='Corporate_WiFi';
        document.getElementById('roam-bssid').innerText='AA:BB:CC:11:02';
        document.getElementById('roam-ch').innerText='Ch 11 (5GHz)';
        const pct = Math.max(0,Math.round(100-(700-x)/3));
        status.innerHTML=`📡 Roamed to <b>AP2</b> — Signal: ${pct}% ${pct>60?'🟢 Excellent':'🟡 Fair'} <span style="color:#bd00ff;">(5GHz — Faster!)</span>`;
        status.style.background='rgba(255,60,0,0.1)'; status.style.color='#ff3c00';
      }
    };
  }

  // ─────────────────────────────────────────────
  // LAB 9: OSPF Convergence Simulator (NEW)
  // ─────────────────────────────────────────────
  renderOspfConvergenceLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🔗 OSPF Neighbor State Machine</h3>
        <p class="lab-desc">Watch OSPF neighbor relationship form step-by-step — from <b>Down</b> to <b>FULL</b> state! Click each phase to animate.</p>

        <div style="background:#fff;padding:15px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 220" width="100%">
            <g transform="translate(150,110)">
              <circle r="30" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="12">R1</text>
              <text y="50" text-anchor="middle" fill="#475569" font-size="10">RID: 1.1.1.1</text>
              <text id="ospf-r1-state" y="-40" text-anchor="middle" fill="#ff6b00" font-size="10" font-weight="bold">DOWN</text>
            </g>
            <line id="ospf-link" x1="180" y1="110" x2="620" y2="110" stroke="#cbd5e1" stroke-dasharray="6 4" stroke-width="2"/>
            <circle id="ospf-hello-pkt" r="9" fill="#ff6b00" cx="180" cy="110" style="display:none;" filter="url(#glow-filter)"/>
            <g transform="translate(650,110)">
              <circle r="30" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="12">R2</text>
              <text y="50" text-anchor="middle" fill="#475569" font-size="10">RID: 2.2.2.2</text>
              <text id="ospf-r2-state" y="-40" text-anchor="middle" fill="#ff3c00" font-size="10" font-weight="bold">DOWN</text>
            </g>
          </svg>
        </div>

        <div id="ospf-state-display" style="text-align:center;margin-bottom:15px;">
          <span class="cyber-badge" style="font-size:14px;padding:8px 16px;" id="ospf-cur-state">Current State: DOWN</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:15px;">
          <button class="ospf-state-btn cyber-btn btn-outline" data-state="init">1. INIT ▶</button>
          <button class="ospf-state-btn cyber-btn btn-outline" data-state="2way">2. 2-WAY ▶</button>
          <button class="ospf-state-btn cyber-btn btn-outline" data-state="exstart">3. EXSTART ▶</button>
          <button class="ospf-state-btn cyber-btn btn-outline" data-state="exchange">4. EXCHANGE ▶</button>
          <button class="ospf-state-btn cyber-btn btn-outline" data-state="loading">5. LOADING ▶</button>
          <button class="ospf-state-btn cyber-btn btn-primary" data-state="full">6. FULL ✅</button>
        </div>

        <div id="ospf-explain" class="glass-card active-card-box" style="padding:12px;">
          <p style="font-size:12px;line-height:1.55;color:#334155;">Click a state button to animate that OSPF neighbor phase aur explanation padho!</p>
        </div>
      </div>`;

    const stateInfo = {
      init: { r1:'INIT', r2:'DOWN', color:'#ff6b00', link:'#ff6b00', explain:'<b>📤 INIT State:</b> R1 ne Hello packet broadcast kiya (224.0.0.5). R2 ne receive kiya par R1 ka RID R2 ke Hello mein nahi tha. R2 ne socha — "Mujhe R1 ka Hello mila, par usne mera naam nahi liya!" Relationship sirf one-way hai abhi.' },
      '2way': { r1:'2-WAY', r2:'2-WAY', color:'#ff3c00', link:'#ff3c00', explain:'<b>🤝 2-WAY State:</b> Dono routers ne ek doosre ke Hello packets receive kiye aur RIDs match kiye. Bidirectional communication confirmed! Isi stage par DR/BDR election hoti hai (multi-access networks par). Non-DR routers 2-WAY state par hi rukh sakte hain.' },
      exstart: { r1:'EXSTART', r2:'EXSTART', color:'#bd00ff', link:'#bd00ff', explain:'<b>⚙️ EXSTART State:</b> Master/Slave relationship decide hoti hai Database Description (DBD) exchange ke liye. Higher Router ID = Master. Master DBD exchange sequence start karta hai. Ye negotiation phase hai — koi actual routing info exchange nahi.' },
      exchange: { r1:'EXCHANGE', r2:'EXCHANGE', color:'#ff6b00', link:'#ff6b00', explain:'<b>📋 EXCHANGE State:</b> Routers Database Description (DBD) packets exchange karte hain. DBD = Summary of Link State Database. Isse pata chalta hai kiske paas kaun si routing information hai. Missing entries note karte hain.' },
      loading: { r1:'LOADING', r2:'LOADING', color:'#ff3c00', link:'#ff3c00', explain:'<b>📥 LOADING State:</b> LSR (Link State Request) packets bheje jaate hain missing entries ke liye. LSU (Link State Update) mein actual LSAs aate hain. LSAck (Acknowledgment) confirm karta hai. Database sync ho raha hai!' },
      full: { r1:'FULL ✅', r2:'FULL ✅', color:'#10b981', link:'#10b981', explain:'<b>🏆 FULL State — OSPF Neighbors Adjacent!</b> Dono routers ki Link State Database (LSDB) perfectly synchronized! Dijkstra SPF algorithm run karo → Routing Table update! Har 10s pe Hello aate rahe adjacency maintain karne ke liye. <b>+25 XP! 🎉</b>' }
    };

    container.querySelectorAll('.ospf-state-btn').forEach(btn => {
      btn.onclick = () => {
        const s = stateInfo[btn.dataset.state];
        if (!s) return;
        document.getElementById('ospf-r1-state').textContent = s.r1;
        document.getElementById('ospf-r2-state').textContent = s.r2;
        document.getElementById('ospf-link').setAttribute('stroke', s.link);
        document.getElementById('ospf-cur-state').textContent = `Current State: ${s.r1}`;
        document.getElementById('ospf-cur-state').style.background = `${s.color}22`;
        document.getElementById('ospf-explain').innerHTML = `<p style="font-size:12px;line-height:1.55;color:#334155;">${s.explain}</p>`;

        // Animate hello packet
        const pkt = document.getElementById('ospf-hello-pkt');
        pkt.style.display='block'; pkt.setAttribute('cx','180'); pkt.setAttribute('fill',s.color);
        if(this.animationTimer) clearInterval(this.animationTimer);
        let x=180;
        this.animationTimer = setInterval(()=>{
          if(x<620){ x+=10; pkt.setAttribute('cx',x.toString()); }
          else { clearInterval(this.animationTimer);
            if(btn.dataset.state==='full' && window.CCNA_APP) window.CCNA_APP.addXP(25);
          }
        }, 25);
      };
    });
  }

  // ─────────────────────────────────────────────
  // LAB 10: STP Election Simulator (NEW)
  // ─────────────────────────────────────────────
  renderStpElectionLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🌳 STP Root Bridge Election Lab</h3>
        <p class="lab-desc">Modify switch priorities to control which switch becomes Root Bridge. Watch port roles change dynamically!</p>

        <div style="background:#fff;padding:15px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 280" width="100%">
            <!-- SW1 (top) -->
            <g transform="translate(400,60)">
              <rect x="-40" y="-18" width="80" height="36" rx="4" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">SW1</text>
              <text id="sw1-bid" y="-28" text-anchor="middle" fill="#475569" font-size="9">Priority: 32768</text>
              <text id="sw1-role" y="32" text-anchor="middle" fill="#ff6b00" font-size="9" font-weight="bold">Checking...</text>
            </g>
            <!-- SW2 (bottom-left) -->
            <g transform="translate(200,200)">
              <rect x="-40" y="-18" width="80" height="36" rx="4" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="11">SW2</text>
              <text id="sw2-bid" y="-28" text-anchor="middle" fill="#475569" font-size="9">Priority: 32768</text>
              <text id="sw2-role" y="32" text-anchor="middle" fill="#ff3c00" font-size="9" font-weight="bold">Checking...</text>
            </g>
            <!-- SW3 (bottom-right) -->
            <g transform="translate(600,200)">
              <rect x="-40" y="-18" width="80" height="36" rx="4" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">SW3</text>
              <text id="sw3-bid" y="-28" text-anchor="middle" fill="#475569" font-size="9">Priority: 32768</text>
              <text id="sw3-role" y="32" text-anchor="middle" fill="#ff6b00" font-size="9" font-weight="bold">Checking...</text>
            </g>
            <!-- Links -->
            <line id="stp-l12" x1="368" y1="72" x2="238" y2="188" stroke="#ff6b00" stroke-width="2"/>
            <line id="stp-l13" x1="432" y1="72" x2="562" y2="188" stroke="#ff6b00" stroke-width="2"/>
            <line id="stp-l23" x1="240" y1="200" x2="560" y2="200" stroke="#ff6b00" stroke-width="2" stroke-dasharray="6 4"/>
            <!-- Port labels -->
            <text id="pt-sw1-2" x="330" y="120" fill="#475569" font-size="9" text-anchor="middle">DP</text>
            <text id="pt-sw2-1" x="255" y="155" fill="#475569" font-size="9" text-anchor="middle">RP</text>
            <text id="pt-sw1-3" x="490" y="120" fill="#475569" font-size="9" text-anchor="middle">DP</text>
            <text id="pt-sw3-1" x="545" y="155" fill="#475569" font-size="9" text-anchor="middle">RP</text>
            <text id="pt-sw23-blk" x="400" y="195" fill="#ff3c00" font-size="9" text-anchor="middle">BLK 🔴</text>
          </svg>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:15px;">
          <div class="glass-card" style="padding:12px;text-align:center;">
            <div style="font-size:11px;font-weight:bold;color:#ff6b00;margin-bottom:6px;">SW1 Priority</div>
            <select id="sw1-priority" style="width:100%;padding:4px;border:1px solid #ff6b00;border-radius:4px;font-size:12px;outline:none;">
              <option value="4096">4096 (Lowest)</option>
              <option value="8192">8192</option>
              <option value="32768" selected>32768 (Default)</option>
            </select>
          </div>
          <div class="glass-card" style="padding:12px;text-align:center;">
            <div style="font-size:11px;font-weight:bold;color:#ff3c00;margin-bottom:6px;">SW2 Priority</div>
            <select id="sw2-priority" style="width:100%;padding:4px;border:1px solid #ff3c00;border-radius:4px;font-size:12px;outline:none;">
              <option value="4096">4096 (Lowest)</option>
              <option value="8192">8192</option>
              <option value="32768" selected>32768 (Default)</option>
            </select>
          </div>
          <div class="glass-card" style="padding:12px;text-align:center;">
            <div style="font-size:11px;font-weight:bold;color:#ff6b00;margin-bottom:6px;">SW3 Priority</div>
            <select id="sw3-priority" style="width:100%;padding:4px;border:1px solid #ff6b00;border-radius:4px;font-size:12px;outline:none;">
              <option value="4096">4096 (Lowest)</option>
              <option value="8192">8192</option>
              <option value="32768" selected>32768 (Default)</option>
            </select>
          </div>
        </div>

        <button id="btn-run-stp" class="cyber-btn btn-primary" style="width:100%;">⚡ Run STP Election</button>
        <div id="stp-result" class="glass-card active-card-box" style="margin-top:12px;padding:12px;display:none;">
          <p id="stp-result-text" style="font-size:12px;line-height:1.55;color:#334155;"></p>
        </div>
      </div>`;

    document.getElementById('btn-run-stp').onclick = () => {
      const p1=parseInt(document.getElementById('sw1-priority').value);
      const p2=parseInt(document.getElementById('sw2-priority').value);
      const p3=parseInt(document.getElementById('sw3-priority').value);

      // Fake MACs for tiebreak: SW1=01, SW2=02, SW3=03
      const bids = [{sw:'SW1',p:p1,mac:'00:00:01'},{sw:'SW2',p:p2,mac:'00:00:02'},{sw:'SW3',p:p3,mac:'00:00:03'}];
      bids.sort((a,b)=>a.p-b.p || a.mac.localeCompare(b.mac));
      const root = bids[0];

      document.getElementById('sw1-bid').textContent=`Priority: ${p1}`;
      document.getElementById('sw2-bid').textContent=`Priority: ${p2}`;
      document.getElementById('sw3-bid').textContent=`Priority: ${p3}`;

      const roles={SW1:'',SW2:'',SW3:''};
      roles[root.sw]='👑 ROOT BRIDGE';
      bids.slice(1).forEach(s=>{ roles[s.sw]='Non-Root'; });

      document.getElementById('sw1-role').textContent=roles['SW1'];
      document.getElementById('sw2-role').textContent=roles['SW2'];
      document.getElementById('sw3-role').textContent=roles['SW3'];

      const result=document.getElementById('stp-result');
      result.style.display='block';
      document.getElementById('stp-result-text').innerHTML=
        `🏆 <b>${root.sw} = ROOT BRIDGE!</b> Priority ${root.p} (lowest wins).<br>
        All ${root.sw} ports = <b>Designated Ports (DP)</b> — all forwarding!<br>
        Other switches: 1 <b>Root Port (RP)</b> → path toward root. Redundant link = <b>Blocked (BLK) 🔴</b><br>
        Yeh STP ne loop prevent kar diya! +20 XP 🎉`;
      if(window.CCNA_APP) window.CCNA_APP.addXP(20);
    };
  }

  // ─────────────────────────────────────────────
  // LAB 11: TCP 3-Way Handshake (NEW)
  // ─────────────────────────────────────────────
  renderTcpHandshakeLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">🤝 TCP 3-Way Handshake Simulator</h3>
        <p class="lab-desc">Animate the complete TCP connection lifecycle — SYN → SYN-ACK → ACK (connect) then FIN → ACK → FIN → ACK (disconnect)!</p>

        <div style="background:#fff;padding:15px;border-radius:8px;margin-bottom:15px;">
          <svg id="tcp-svg" viewBox="0 0 800 260" width="100%">
            <!-- Client -->
            <g transform="translate(150,130)">
              <circle r="30" fill="#fff" stroke="#ff6b00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="11">Client</text>
              <text id="tcp-client-state" y="-40" text-anchor="middle" fill="#ff6b00" font-size="10" font-weight="bold">CLOSED</text>
            </g>
            <!-- Server -->
            <g transform="translate(650,130)">
              <circle r="30" fill="#fff" stroke="#ff3c00" stroke-width="2.5"/>
              <text y="5" text-anchor="middle" fill="#ff3c00" font-weight="bold" font-size="11">Server</text>
              <text id="tcp-server-state" y="-40" text-anchor="middle" fill="#ff3c00" font-size="10" font-weight="bold">LISTEN</text>
            </g>
            <!-- Timeline lines -->
            <line x1="150" y1="160" x2="150" y2="240" stroke="#ff6b00" stroke-width="1.5" stroke-dasharray="3 3"/>
            <line x1="650" y1="160" x2="650" y2="240" stroke="#ff3c00" stroke-width="1.5" stroke-dasharray="3 3"/>
            <!-- Packet -->
            <circle id="tcp-pkt" r="10" fill="#ff6b00" cx="180" cy="130" style="display:none;"/>
            <text id="tcp-pkt-label" x="180" y="115" text-anchor="middle" fill="#ff6b00" font-size="10" font-weight="bold" style="display:none;">SYN</text>
          </svg>
        </div>

        <div id="tcp-phase-label" style="text-align:center;margin-bottom:12px;">
          <span class="cyber-badge" style="font-size:13px;padding:8px 16px;" id="tcp-phase-badge">Phase: Not Started</span>
        </div>

        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;">
          <button id="btn-tcp-connect" class="cyber-btn btn-primary">🔗 3-Way Handshake</button>
          <button id="btn-tcp-disconnect" class="cyber-btn btn-outline">🔚 4-Way FIN</button>
          <button id="btn-tcp-reset" class="cyber-btn btn-outline">🔄 Reset</button>
        </div>

        <div id="tcp-explain" class="glass-card active-card-box" style="padding:12px;">
          <p style="font-size:12px;line-height:1.55;color:#334155;">Click <b>3-Way Handshake</b> to start TCP connection animation!</p>
        </div>
      </div>`;

    const pkt=document.getElementById('tcp-pkt');
    const pktLabel=document.getElementById('tcp-pkt-label');
    const cState=document.getElementById('tcp-client-state');
    const sState=document.getElementById('tcp-server-state');
    const phase=document.getElementById('tcp-phase-badge');
    const explain=document.getElementById('tcp-explain');

    const movePkt = (sx,ex,label,color,cb) => {
      pkt.style.display='block'; pktLabel.style.display='block';
      pkt.setAttribute('cx',sx.toString()); pkt.setAttribute('fill',color);
      pktLabel.setAttribute('x',sx.toString()); pktLabel.textContent=label;
      let x=sx; const spd=sx<ex?12:-12;
      if(this.animationTimer) clearInterval(this.animationTimer);
      this.animationTimer=setInterval(()=>{
        const done=spd>0?x>=ex:x<=ex;
        if(!done){ x+=spd; pkt.setAttribute('cx',x.toString()); pktLabel.setAttribute('x',x.toString()); }
        else { clearInterval(this.animationTimer); pkt.style.display='none'; pktLabel.style.display='none'; cb(); }
      },20);
    };

    document.getElementById('btn-tcp-connect').onclick=()=>{
      cState.textContent='SYN_SENT'; sState.textContent='LISTEN';
      phase.textContent='Step 1: SYN';
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>SYN:</b> Client → Server. "Bhai connection shuru karte hain! Mera seq number 100 hai." Client state: SYN_SENT</p>';
      movePkt(180,620,'SYN →','#ff6b00',()=>{
        sState.textContent='SYN_RCVD'; phase.textContent='Step 2: SYN-ACK';
        explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>SYN-ACK:</b> Server → Client. "Theek hai! Tera 100 milgaya (ACK=101), mera seq 200 hai. Tu ready hai?" Server: SYN_RCVD</p>';
        movePkt(620,180,'← SYN-ACK','#ff3c00',()=>{
          cState.textContent='ESTABLISHED'; sState.textContent='ESTABLISHED';
          phase.textContent='Step 3: ACK — CONNECTED ✅';
          explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>ACK:</b> Client → Server. "Tera 200 mil gaya (ACK=201). Connection established! Ab data bhejte hain." Both: ESTABLISHED. <b>+20 XP! 🎉</b></p>';
          movePkt(180,620,'ACK →','#10b981',()=>{ if(window.CCNA_APP) window.CCNA_APP.addXP(20); });
        });
      });
    };

    document.getElementById('btn-tcp-disconnect').onclick=()=>{
      cState.textContent='FIN_WAIT1'; phase.textContent='FIN Step 1';
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>FIN:</b> Client → Server. "Mera kaam ho gaya, band karna chahta hoon." Client: FIN_WAIT_1</p>';
      movePkt(180,620,'FIN →','#bd00ff',()=>{
        sState.textContent='CLOSE_WAIT'; phase.textContent='FIN Step 2: ACK';
        explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>ACK:</b> Server → Client. "Tera FIN mila. Main bhi band ho raha hoon thodi der mein." Client: FIN_WAIT_2</p>';
        cState.textContent='FIN_WAIT2';
        movePkt(620,180,'← ACK','#ff3c00',()=>{
          sState.textContent='LAST_ACK'; phase.textContent='FIN Step 3: Server FIN';
          explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>FIN:</b> Server → Client. "Main bhi close ho raha hoon. Tera ACK mil gaya." Server: LAST_ACK. Client: TIME_WAIT</p>';
          cState.textContent='TIME_WAIT';
          movePkt(620,180,'← FIN','#bd00ff',()=>{
            sState.textContent='CLOSED'; phase.textContent='FIN Step 4: Final ACK — CLOSED ✅';
            explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📤 <b>ACK:</b> Client → Server. "Tera FIN mila. Connection fully closed!" Server: CLOSED. Client: TIME_WAIT (2MSL) → CLOSED. <b>+15 XP!</b></p>';
            movePkt(180,620,'ACK →','#10b981',()=>{ cState.textContent='CLOSED'; if(window.CCNA_APP) window.CCNA_APP.addXP(15); });
          });
        });
      });
    };

    document.getElementById('btn-tcp-reset').onclick=()=>{
      if(this.animationTimer) clearInterval(this.animationTimer);
      pkt.style.display='none'; pktLabel.style.display='none';
      cState.textContent='CLOSED'; sState.textContent='LISTEN';
      phase.textContent='Phase: Not Started';
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">Click <b>3-Way Handshake</b> to start TCP connection animation!</p>';
    };
  }

  // ─────────────────────────────────────────────
  // LAB 12: ARP Resolution Simulator (NEW)
  // ─────────────────────────────────────────────
  renderArpResolutionLab(container) {
    container.innerHTML = `
      <div class="lab-workspace">
        <h3 class="lab-title text-cyan">📬 ARP Resolution — IP to MAC Discovery</h3>
        <p class="lab-desc">PC1 ko 192.168.1.20 ka MAC address pata nahi! Watch the ARP Request (broadcast) and Reply (unicast) process!</p>

        <div style="background:#fff;padding:15px;border-radius:8px;margin-bottom:15px;">
          <svg viewBox="0 0 800 220" width="100%">
            <!-- Switch in middle -->
            <rect x="362" y="90" width="76" height="30" rx="4" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
            <text x="400" y="110" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="10">L2 Switch</text>
            <!-- PC1 -->
            <g transform="translate(150,105)">
              <circle r="26" fill="#fff" stroke="#ff6b00" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#ff6b00" font-weight="bold" font-size="10">PC1</text>
              <text y="38" text-anchor="middle" fill="#475569" font-size="9">192.168.1.10</text>
              <text y="48" text-anchor="middle" fill="#94a3b8" font-size="8">MAC: AA:BB:01</text>
            </g>
            <!-- PC2 -->
            <g transform="translate(650,105)">
              <circle r="26" fill="#fff" stroke="#10b981" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#10b981" font-weight="bold" font-size="10">PC2</text>
              <text y="38" text-anchor="middle" fill="#475569" font-size="9">192.168.1.20</text>
              <text y="48" text-anchor="middle" fill="#94a3b8" font-size="8">MAC: CC:DD:02</text>
            </g>
            <!-- PC3 (passive) -->
            <g transform="translate(400,200)">
              <circle r="22" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
              <text y="5" text-anchor="middle" fill="#94a3b8" font-size="9">PC3</text>
              <text y="28" text-anchor="middle" fill="#94a3b8" font-size="8">192.168.1.30</text>
            </g>
            <!-- Links -->
            <line x1="176" y1="105" x2="362" y2="105" stroke="#cbd5e1" stroke-width="2"/>
            <line x1="438" y1="105" x2="624" y2="105" stroke="#cbd5e1" stroke-width="2"/>
            <line x1="400" y1="120" x2="400" y2="178" stroke="#cbd5e1" stroke-width="1.5"/>
            <!-- ARP packet -->
            <circle id="arp-pkt" r="9" fill="#ff6b00" cx="176" cy="105" style="display:none;"/>
            <text id="arp-label" x="176" y="88" text-anchor="middle" fill="#ff6b00" font-size="9" font-weight="bold" style="display:none;">ARP?</text>
          </svg>
        </div>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;">
          <button id="btn-arp-request" class="cyber-btn btn-primary">📢 ARP Request (Broadcast)</button>
          <button id="btn-arp-reply" class="cyber-btn btn-outline" disabled>📬 ARP Reply (Unicast)</button>
          <button id="btn-arp-reset" class="cyber-btn btn-outline">🔄 Reset</button>
        </div>

        <div id="arp-cache-display" class="glass-card" style="padding:12px;margin-bottom:10px;">
          <h4 class="text-cyan" style="font-size:12px;margin-bottom:8px;">📋 PC1 ARP Cache</h4>
          <div id="arp-cache-content" style="font-family:monospace;font-size:11px;color:#334155;">IP Address&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;MAC Address<br><span style="color:#94a3b8;">(empty — no entries yet)</span></div>
        </div>

        <div id="arp-explain" class="glass-card active-card-box" style="padding:12px;">
          <p style="font-size:12px;line-height:1.55;color:#334155;">PC1 ko 192.168.1.20 ko ping karna hai par uska MAC address pata nahi. <b>ARP Request bhejo!</b></p>
        </div>
      </div>`;

    const pkt=document.getElementById('arp-pkt');
    const lbl=document.getElementById('arp-label');
    const explain=document.getElementById('arp-explain');
    const cache=document.getElementById('arp-cache-content');
    const replyBtn=document.getElementById('btn-arp-reply');

    const movePkt=(sx,ex,label,color,cb)=>{
      pkt.style.display='block'; lbl.style.display='block';
      pkt.setAttribute('cx',sx.toString()); pkt.setAttribute('fill',color);
      lbl.setAttribute('x',sx.toString()); lbl.textContent=label;
      let x=sx; const spd=sx<ex?10:-10;
      if(this.animationTimer)clearInterval(this.animationTimer);
      this.animationTimer=setInterval(()=>{
        const done=spd>0?x>=ex:x<=ex;
        if(!done){x+=spd;pkt.setAttribute('cx',x.toString());lbl.setAttribute('x',x.toString());}
        else{clearInterval(this.animationTimer);pkt.style.display='none';lbl.style.display='none';cb();}
      },20);
    };

    document.getElementById('btn-arp-request').onclick=()=>{
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📢 <b>ARP REQUEST (Broadcast):</b> PC1 ne broadcast bheja — "Suno sablog! 192.168.1.20 wala kaun hai? Bata apna MAC!" Broadcast = FF:FF:FF:FF:FF:FF. Switch ne SABHI ports par forward kiya!</p>';
      movePkt(176,624,'ARP?→→','#ff6b00',()=>{
        explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">✅ ARP Request sabhi devices ko mili! PC2 (192.168.1.20) ne recognize kiya — "Ye mujhe pucha hai!" PC3 ne ignore kiya (uska IP nahi). Ab PC2 ARP Reply bhejega!</p>';
        replyBtn.disabled=false;
        document.getElementById('btn-arp-request').disabled=true;
      });
    };

    replyBtn.onclick=()=>{
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">📬 <b>ARP REPLY (Unicast):</b> PC2 ne directly PC1 ko unicast reply bheja — "Main hoon 192.168.1.20! Mera MAC CC:DD:02 hai." Switch ne sirf PC1 ke port par forward kiya!</p>';
      movePkt(624,176,'←MAC!','#10b981',()=>{
        cache.innerHTML=`IP Address&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;MAC Address<br><span style="color:#10b981;font-weight:bold;">192.168.1.20&nbsp;&nbsp;&nbsp;CC:DD:02</span>`;
        explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">🎉 <b>ARP Resolution Complete!</b> PC1 ke ARP cache mein 192.168.1.20 → CC:DD:02 entry save ho gayi! Ab PC1 seedha frame bhej sakta hai. Entry 300s tak valid. <b>+15 XP!</b></p>';
        if(window.CCNA_APP) window.CCNA_APP.addXP(15);
        replyBtn.disabled=true;
      });
    };

    document.getElementById('btn-arp-reset').onclick=()=>{
      if(this.animationTimer)clearInterval(this.animationTimer);
      pkt.style.display='none'; lbl.style.display='none';
      cache.innerHTML='IP Address&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;MAC Address<br><span style="color:#94a3b8;">(empty — no entries yet)</span>';
      explain.innerHTML='<p style="font-size:12px;line-height:1.55;color:#334155;">PC1 ko 192.168.1.20 ko ping karna hai par uska MAC address pata nahi. <b>ARP Request bhejo!</b></p>';
      document.getElementById('btn-arp-request').disabled=false;
      replyBtn.disabled=true;
    };
  }
}

window.CCNA_LABS = new CCNAVisualLabs();
