// CCNA Zero to Hero - Main State & Routing Orchestrator

class CCNALearningApp {
  constructor() {
    this.state = {
      xp: 0,
      streak: 1,
      lastActiveTopic: 'basics',
      completedSubtopics: [], // Saves completed subtopics
      completedLabs: [],      // Saves completed Packet Tracer labs
      unlockedBadges: [' cadet_fresh '],
      activeScreen: 'home',
      currentLessonTopic: 'basics',
      currentSubtopicId: 'data-comm-intro',
      currentCardIndex: 0
    };

    // CLI Sandbox State
    this.cliState = {
      promptMode: 'user', // user (>), priv (#), config (config#), interface (config-if#), router (config-router#), vlan (config-vlan#)
      hostname: 'Router',
      interfaceName: 'fa0/0',
      portShutdown: true,
      lastCommand: '',
      // Simulated state for show commands
      interfaces: {
        'fa0/0': { ip: '192.168.1.1', mask: '255.255.255.0', status: 'up', proto: 'up', shutdown: false },
        'fa0/1': { ip: '10.1.1.1',   mask: '255.255.255.252', status: 'up', proto: 'up', shutdown: false },
        'fa0/2': { ip: 'unassigned',  mask: '',               status: 'administratively down', proto: 'down', shutdown: true }
      },
      routingTable: [
        { code:'C', net:'192.168.1.0/24', via:'directly connected', iface:'FastEthernet0/0' },
        { code:'C', net:'10.1.1.0/30',   via:'directly connected', iface:'FastEthernet0/1' }
      ],
      arpTable: [
        { ip:'192.168.1.10', mac:'aabb.cc00.1001', iface:'FastEthernet0/0', age:12 },
        { ip:'192.168.1.20', mac:'aabb.cc00.1002', iface:'FastEthernet0/0', age:5 },
        { ip:'10.1.1.2',     mac:'aabb.cc00.2001', iface:'FastEthernet0/1', age:28 }
      ],
      vlans: [
        { id:1,  name:'default',   ports:['Fa0/3','Fa0/4','Fa0/5'] },
        { id:10, name:'HR_Dept',   ports:['Fa0/1'] },
        { id:20, name:'Dev_Dept',  ports:['Fa0/2'] }
      ],
      ospfNeighbors: [],
      ospfConfigured: false,
      ospfProcessId: null,
      currentVlan: null,
      macTable: [
        { mac:'aabb.cc00.1001', vlan:10, port:'Fa0/1', type:'DYNAMIC' },
        { mac:'aabb.cc00.1002', vlan:20, port:'Fa0/2', type:'DYNAMIC' }
      ]
    };

    this.timer = null;
  }

  init() {
    this.loadState();
    this.setupClock();
    this.setupRouting();
    this.setupProfileReset();
    this.renderHomeCurriculum();
    this.setupLessonNavigation();
    this.setupQuizEngine();
    this.setupCLISandbox();
    
    // Expanded Premium Features
    this.setupDailyFact();
    this.setupNetworkExplorer();
    this.setupPracticalLabs();

    // Initial UI Sync
    this.syncStatsUI();
  }

  // LocalStorage Persistence
  loadState() {
    const saved = localStorage.getItem('CCNA_ZERO_TO_HERO_STATE');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      } catch (e) {
        console.error("State corrupt, resetting...", e);
      }
    }
  }

  saveState() {
    localStorage.setItem('CCNA_ZERO_TO_HERO_STATE', JSON.stringify(this.state));
    this.syncStatsUI();
  }

  addXP(amount) {
    this.state.xp += amount;
    this.checkBadges();
    this.saveState();
  }

  checkBadges() {
    const badges = [' cadet_fresh '];
    if (this.state.xp >= 100 && !this.state.unlockedBadges.includes('bits_byte_cadet')) {
      badges.push('bits_byte_cadet');
      alert("🏆 BADGE UNLOCKED: 'Bits & Bytes Cadet'! Shabaash, networking basics clear ho gaye hain.");
    }
    if (this.state.xp >= 250 && !this.state.unlockedBadges.includes('ip_archer')) {
      badges.push('ip_archer');
      alert("🏆 BADGE UNLOCKED: 'IP Archer'! IP Addresses aur Subnetting domains me aap nishana laga chuke hain.");
    }
    if (this.state.xp >= 400 && !this.state.unlockedBadges.includes('ospf_commander')) {
      badges.push('ospf_commander');
      alert("🏆 BADGE UNLOCKED: 'OSPF Commander'! OSPF routing protocol aur link states par control mila.");
    }
    if (this.state.xp >= 600 && !this.state.unlockedBadges.includes('cli_hacker')) {
      badges.push('cli_hacker');
      alert("🏆 BADGE UNLOCKED: 'Cisco CLI Hacker'! Cisco Router CLI console commands par maharat haasil ki!");
    }

    this.state.unlockedBadges = [...new Set([...this.state.unlockedBadges, ...badges])];
  }

  getUserRank() {
    if (this.state.xp < 100) return 'Networking Intern 🛡️';
    if (this.state.xp < 250) return 'IP Subnetter Cadet 🎯';
    if (this.state.xp < 400) return 'OSPF Routing Master 📍';
    if (this.state.xp < 600) return 'Cisco Console Warden 💻';
    return 'CCNA Cyber Zero-to-Hero 👑';
  }

  syncStatsUI() {
    // Sync XP
    document.getElementById('header-xp-val').innerText = `${this.state.xp} XP`;
    document.getElementById('profile-total-xp').innerText = `${this.state.xp} XP`;

    // Sync Streak
    document.getElementById('header-streak-count').innerText = this.state.streak;
    document.getElementById('profile-streak').innerText = `${this.state.streak} Days`;

    // Sync level ranks
    const rank = this.getUserRank();
    document.getElementById('home-user-level').innerText = rank;
    document.getElementById('profile-rank-badge').innerText = rank;

    // Render unlocked badges in profile
    const badgesContainer = document.getElementById('profile-badges-container');
    if (badgesContainer) {
      badgesContainer.innerHTML = '';
      const badgeData = {
        ' cadet_fresh ': { name: 'Fresh Cadet', icon: '🐣' },
        'bits_byte_cadet': { name: 'Bits Cadet', icon: '🛡️' },
        'ip_archer': { name: 'IP Archer', icon: '🎯' },
        'ospf_commander': { name: 'OSPF Comm.', icon: '📍' },
        'cli_hacker': { name: 'CLI Hacker', icon: '💻' }
      };

      this.state.unlockedBadges.forEach(badgeId => {
        const item = badgeData[badgeId];
        if (item) {
          badgesContainer.innerHTML += `
            <div class="badge-item-unlocked">
              <span style="font-size: 24px;">${item.icon}</span>
              <div style="font-size: 9px; font-weight: bold; margin-top: 5px;">${item.name}</div>
            </div>
          `;
        }
      });
    }

    // Sync Welcome continues learning label
    const continueTitle = document.getElementById('continue-lesson-title');
    if (continueTitle) {
      const topic = CCNA_CURRICULUM.find(t => t.id === this.state.lastActiveTopic) || CCNA_CURRICULUM[0];
      continueTitle.innerText = topic.title;
    }
  }

  setupClock() {
    const clockEl = document.getElementById('notch-clock');
    const updateClock = () => {
      const now = new Date();
      const hrs = now.getHours().toString().padStart(2, '0');
      const mins = now.getMinutes().toString().padStart(2, '0');
      if (clockEl) clockEl.innerText = `${hrs}:${mins}`;
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  // Routing Router (SPA View Swapper)
  setupRouting() {
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.app-screen');

    navItems.forEach(item => {
      item.onclick = () => {
        const targetScreen = item.dataset.screen;
        this.changeScreen(targetScreen);

        // Update Bottom Nav UI selection
        navItems.forEach(n => n.classList.remove('active-nav'));
        item.classList.add('active-nav');
      };
    });

    // Portal Click Swaps from Home
    document.getElementById('btn-portal-explorer').onclick = () => this.changeScreen('explorer');
    document.getElementById('btn-portal-labs').onclick = () => this.changeScreen('practical-labs');

    // Continue Learning Action button
    const continueBtn = document.getElementById('btn-home-continue');
    if (continueBtn) {
      continueBtn.onclick = () => {
        this.loadTopicDirectory(this.state.lastActiveTopic);
      };
    }
  }

  changeScreen(screenId) {
    const screens = document.querySelectorAll('.app-screen');
    screens.forEach(scr => scr.classList.remove('active-screen'));
    
    const activeScreenEl = document.getElementById(`screen-${screenId}`);
    if (activeScreenEl) activeScreenEl.classList.add('active-screen');

    this.state.activeScreen = screenId;

    // Trigger visual labs selection triggers
    if (screenId === 'labs') {
      const activeLabTab = document.querySelector('#labs-tab-menu .active-tab');
      const labId = activeLabTab ? activeLabTab.dataset.lab : 'packet-journey';
      this.loadVisualLab(labId);
    }

    if (screenId === 'practical-labs') {
      this.renderPracticalLabsList();
    }

    this.syncStatsUI();
  }

  // 1. Daily fact widget setup
  setupDailyFact() {
    const factText = document.getElementById('daily-fact-text');
    if (factText && typeof NETWORKING_DAILY_FACTS !== 'undefined') {
      const randomFact = NETWORKING_DAILY_FACTS[Math.floor(Math.random() * NETWORKING_DAILY_FACTS.length)];
      factText.innerHTML = randomFact;
    }
  }

  // 2. Network Explorer click maps loader
  setupNetworkExplorer() {
    const backBtn = document.getElementById('btn-back-explorer-home');
    const nodes = document.querySelectorAll('.explorer-node');
    const modal = document.getElementById('explorer-node-card');
    const title = document.getElementById('explorer-node-title');
    const body = document.getElementById('explorer-node-body');

    backBtn.onclick = () => this.changeScreen('home');

    const nodeData = {
      pc: {
        title: "💻 LAN Client host (PC1)",
        body: "<b>Layer:</b> Layer 7 (Application) down to Layer 1 (Physical).<br><b>Hinglish:</b> Humare network ka aakhri endpoint host! PC1 local subnets me private IP (`192.168.1.10`) use karke switch se data bhejta hai.<br><b>Analogy:</b> Ye building ka rent par rehne wala tenant hai jo chitthiyan likhta hai."
      },
      switch: {
        title: "🏷️ Local LAN Switch",
        body: "<b>Layer:</b> Layer 2 (Data Link).<br><b>Hinglish:</b> Switch local network me aapas me devices jodne ki intelligent machine hai. Ye MAC Address registry (MAT Table) check karke frames direct bhejta hai, flood control badhata hai.<br><b>Analogy:</b> Building ka high-tech security guard jo flat registry details ke sath post box distribute karta hai."
      },
      router: {
        title: "📍 L3 Gateway Router",
        body: "<b>Layer:</b> Layer 3 (Network Layer).<br><b>Hinglish:</b> Router Gateway ek boundary post hai jo local Private subnets ko external Public networks se jodta hai. Ye packets ke IP header read karke static/default routes choose karta hai.<br><b>Analogy:</b> City post office head jo pure desh ke post boxes and routes check karke chitthiyan correct destination state me transport karta hai."
      },
      ap: {
        title: "📡 Wireless Access Point (WiFi AP)",
        body: "<b>Layer:</b> Layer 1 (Physical / Radio Link).<br><b>Hinglish:</b> WiFi AP laptop aur cellphones ke local radio frequency signals (2.4GHz / 5GHz) capture karke wired switch par bits feed karta hai.<br><b>Analogy:</b> Sound amplifier jo wireless sound waves ko wire pulses me transfer karta hai."
      },
      server: {
        title: "☁️ Google Web Server",
        body: "<b>Layer:</b> Layer 7 application host.<br><b>Hinglish:</b> Server remote public data stores coordinate karta hai. Google.com client request accept karke response HTML frame packets wrap up karke reply path trace karta hai.<br><b>Analogy:</b> Badi centralized library jahan se chahne wale kisi bhi letter ka reply auto-dispatch ho jata hai."
      }
    };

    nodes.forEach(node => {
      node.onclick = () => {
        const id = node.dataset.node;
        const data = nodeData[id];
        if (data) {
          modal.style.display = 'block';
          title.innerText = data.title;
          body.innerHTML = data.body;
        }
      };
    });
  }

  // 3. 9 Practical Packet Tracer Lab Guides selectors
  setupPracticalLabs() {
    const backBtn = document.getElementById('btn-back-practical-home');
    const exitBtn = document.getElementById('btn-exit-lab-sheet');

    backBtn.onclick = () => this.changeScreen('home');
    exitBtn.onclick = () => {
      document.getElementById('practical-lab-sheet-view').style.display = 'none';
      document.getElementById('practical-lab-directory-view').style.display = 'block';
    };
  }

  renderPracticalLabsList() {
    const container = document.getElementById('practical-labs-list-container');
    if (!container) return;
    container.innerHTML = '';

    CCNA_LAB_GUIDES.forEach(lab => {
      const isCompleted = this.state.completedLabs.includes(lab.id);
      const label = isCompleted ? 'Completed ✅' : 'Deploy Lab ⚙️';
      
      container.innerHTML += `
        <div class="topic-item-card" data-lab-id="${lab.id}">
          <div class="topic-details-area">
            <h4>${lab.title}</h4>
            <p>${lab.objective.substring(0, 75)}...</p>
          </div>
          <span class="topic-xp-indicator" style="background: rgba(255, 107, 0, 0.1)">${label}</span>
        </div>
      `;
    });

    // Attach click events
    container.querySelectorAll('.topic-item-card').forEach(card => {
      card.onclick = () => {
        const labId = card.dataset.labId;
        this.loadLabSheet(labId);
      };
    });
  }

  loadLabSheet(labId) {
    document.getElementById('practical-lab-directory-view').style.display = 'none';
    document.getElementById('practical-lab-sheet-view').style.display = 'block';

    const lab = CCNA_LAB_GUIDES.find(l => l.id === labId);
    
    document.getElementById('breadcrumb-lab-title').innerText = lab.title;
    document.getElementById('lab-sheet-title').innerText = lab.title;
    document.getElementById('lab-sheet-objective').innerText = lab.objective;
    document.getElementById('lab-sheet-commands').innerText = lab.commands;
    document.getElementById('lab-sheet-output').innerText = lab.output;
    document.getElementById('lab-sheet-trouble').innerHTML = lab.troubleshooting;

    // Add Complete Action button at the bottom of the lab card
    const sheetCard = document.querySelector('#practical-lab-sheet-view .glass-card');
    
    // Remove existing checkBtn if any
    const oldBtn = document.getElementById('btn-mark-lab-complete');
    if (oldBtn) oldBtn.remove();

    const isCompleted = this.state.completedLabs.includes(labId);
    if (!isCompleted) {
      const completeBtn = document.createElement('button');
      completeBtn.id = "btn-mark-lab-complete";
      completeBtn.className = "cyber-btn btn-primary";
      completeBtn.style.width = "100%";
      completeBtn.style.marginTop = "15px";
      completeBtn.innerText = "Mark Lab as Completed & Claim +50 XP! 🏆";
      
      completeBtn.onclick = () => {
        if (!this.state.completedLabs.includes(labId)) {
          this.state.completedLabs.push(labId);
          this.addXP(50);
          alert(`🎉 LAB COMPLETED! Shabaash, Cisco configure lab "${lab.title}" completed. +50 XP rewarded!`);
          completeBtn.remove();
          this.loadLabSheet(labId); // reload sheet view to update status
        }
      };
      sheetCard.appendChild(completeBtn);
    }
  }

  // Render Home Chapter lists
  renderHomeCurriculum() {
    const listContainer = document.getElementById('home-topics-list-container');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    CCNA_CURRICULUM.forEach(topic => {
      listContainer.innerHTML += `
        <div class="topic-item-card" data-topic-id="${topic.id}">
          <div class="topic-details-area">
            <h4>${topic.title}</h4>
            <p>${topic.subtitle} (${topic.difficulty})</p>
          </div>
          <span class="topic-xp-indicator">+${topic.xpReward} XP</span>
        </div>
      `;
    });

    // Attach click events
    listContainer.querySelectorAll('.topic-item-card').forEach(card => {
      card.onclick = () => {
        const id = card.dataset.topicId;
        this.loadTopicDirectory(id);
      };
    });
  }

  // Learn screen: State A - Load Subtopics Directory selector view
  loadTopicDirectory(topicId) {
    this.state.lastActiveTopic = topicId;
    this.state.currentLessonTopic = topicId;
    this.saveState();

    const topic = CCNA_CURRICULUM.find(t => t.id === topicId) || CCNA_CURRICULUM[0];
    this.changeScreen('learn');

    // Show directory / Hide cards
    document.getElementById('learn-directory-view').style.display = 'block';
    document.getElementById('learn-lesson-view').style.display = 'none';
    document.getElementById('cli-sandbox-wrapper').style.display = 'none';

    // Load Header details
    document.getElementById('learn-topic-heading').innerText = topic.title;
    document.getElementById('learn-topic-difficulty').innerText = topic.difficulty;

    // Populate subtopic list rows
    const subList = document.getElementById('learn-subtopics-list');
    subList.innerHTML = '';

    topic.subtopics.forEach(sub => {
      const isCompleted = this.state.completedSubtopics.includes(sub.id);
      const icon = isCompleted ? '🟢' : '⚫';
      const label = isCompleted ? 'Completed' : 'Start Reading';

      subList.innerHTML += `
        <div class="topic-item-card" data-subtopic-id="${sub.id}" style="border-color: rgba(255, 107, 0, 0.1)">
          <div class="topic-details-area">
            <h4>${icon} ${sub.title}</h4>
            <p>${sub.cards.length} Interactive concept card(s)</p>
          </div>
          <span class="topic-xp-indicator" style="background: rgba(255, 107, 0, 0.15)">${label}</span>
        </div>
      `;
    });

    // Attach click events to subtopics
    subList.querySelectorAll('.topic-item-card').forEach(card => {
      card.onclick = () => {
        const subId = card.dataset.subtopicId;
        this.loadSubtopicCards(subId);
      };
    });
  }

  // Learn screen: State B - Open Concept Cards Viewer
  loadSubtopicCards(subtopicId) {
    this.state.currentSubtopicId = subtopicId;
    this.state.currentCardIndex = 0;

    // Show cards / Hide directory view
    document.getElementById('learn-directory-view').style.display = 'none';
    document.getElementById('learn-lesson-view').style.display = 'block';

    const topic = CCNA_CURRICULUM.find(t => t.id === this.state.currentLessonTopic) || CCNA_CURRICULUM[0];
    const sub = topic.subtopics.find(s => s.id === subtopicId);

    // Update breadcrumb nav
    document.getElementById('breadcrumb-subtopic').innerText = sub.title;

    this.renderActiveLessonCard();
  }

  renderActiveLessonCard() {
    const topic = CCNA_CURRICULUM.find(t => t.id === this.state.currentLessonTopic) || CCNA_CURRICULUM[0];
    const sub = topic.subtopics.find(s => s.id === this.state.currentSubtopicId);
    const card = sub.cards[this.state.currentCardIndex];
    const cardContainer = document.getElementById('lesson-card-container');
    const counter = document.getElementById('lesson-card-counter');
    const cliSandbox = document.getElementById('cli-sandbox-wrapper');

    if (!cardContainer || !card) return;

    counter.innerText = `${this.state.currentCardIndex + 1} / ${sub.cards.length}`;

    // CLI Commands structure injection if present
    let cliHtml = "";
    if (card.cli) {
      cliHtml = `
        <div style="margin-top: 15px;">
          <h4 class="text-cyan" style="font-size: 11px; margin-bottom: 5px;">🔧 Cisco IOS Configuration commands:</h4>
          <div style="background: rgba(0,0,0,0.5); padding: 8px; border-radius: 6px; border: 1px solid #333; font-family: var(--font-code); font-size: 11px;">
            ${card.cli.map(c => `<div style="margin-bottom: 5px;"><b class="text-purple">${c.cmd}</b><br><span style="color: #888; font-size: 10px;">Desc: ${c.desc}</span></div>`).join('')}
          </div>
        </div>
      `;
    }

    cardContainer.innerHTML = `
      <div class="concept-lesson-card">
        <div class="concept-header-area">
          <h3>${card.title}</h3>
          <div class="concept-body-text">${card.hinglish}</div>
        </div>
        <div>
          <div class="concept-analogy-box">
            <b>Analogy:</b> ${card.analogy}
          </div>
          ${cliHtml}
          <div style="font-size: 10px; color: #666; margin-top: 15px; font-style: italic;">
            English term reference: "${card.english}"
          </div>
        </div>
      </div>
    `;

    // Trigger Sandbox block visually if lesson focuses on routers/switches/ports
    const sandboxTriggers = ['basics of cisco routers & ios', 'vlans & trunking', 'routing fundamentals', 'ospf routing protocol', 'cisco network security', 'ipv6 addressing'];
    if (sandboxTriggers.includes(topic.subtitle.toLowerCase()) || card.cli) {
      cliSandbox.style.display = 'block';
      this.resetCLISandboxTerminal();
    } else {
      cliSandbox.style.display = 'none';
    }
  }

  setupLessonNavigation() {
    const prevBtn = document.getElementById('btn-prev-card');
    const nextBtn = document.getElementById('btn-next-card');
    const backBtn = document.getElementById('btn-back-to-curriculum');
    const exitBtn = document.getElementById('btn-exit-lesson');

    prevBtn.onclick = () => {
      if (this.state.currentCardIndex > 0) {
        this.state.currentCardIndex--;
        this.renderActiveLessonCard();
      }
    };

    nextBtn.onclick = () => {
      const topic = CCNA_CURRICULUM.find(t => t.id === this.state.currentLessonTopic) || CCNA_CURRICULUM[0];
      const sub = topic.subtopics.find(s => s.id === this.state.currentSubtopicId);

      if (this.state.currentCardIndex < sub.cards.length - 1) {
        this.state.currentCardIndex++;
        this.renderActiveLessonCard();
      } else {
        // Sub-topic completed reward
        if (!this.state.completedSubtopics.includes(this.state.currentSubtopicId)) {
          this.state.completedSubtopics.push(this.state.currentSubtopicId);
          this.addXP(20);
          alert(`🎉 EXCELLENT! Aapne sub-topic "${sub.title}" safely padh liya hai! +20 XP awarded.`);
        } else {
          alert(`⭐ Quick revision completed!`);
        }
        
        this.loadTopicDirectory(this.state.currentLessonTopic);
      }
    };

    exitBtn.onclick = () => {
      this.loadTopicDirectory(this.state.currentLessonTopic);
    };

    backBtn.onclick = () => {
      this.changeScreen('home');
    };
  }

  // WLC / Simulators Loader (labs.js integration)
  loadVisualLab(labId) {
    const container = document.getElementById('lab-render-container');
    if (container && window.CCNA_LABS) {
      window.CCNA_LABS.initLab(labId, container);
    }
  }

  setupRoutingTraceLabs() {
    const menuButtons = document.querySelectorAll('#labs-tab-menu .lab-tab-btn');
    menuButtons.forEach(btn => {
      btn.onclick = () => {
        menuButtons.forEach(b => b.classList.remove('active-tab'));
        btn.classList.add('active-tab');
        const labId = btn.dataset.lab;
        this.loadVisualLab(labId);
      };
    });
  }

  setupProfileReset() {
    const resetBtn = document.getElementById('btn-reset-profile');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm("⚠️ ARE YOU SURE? Ye aapka saara XP progress, unlocks aur badges delete kar dega!")) {
          localStorage.removeItem('CCNA_ZERO_TO_HERO_STATE');
          this.state = {
            xp: 0,
            streak: 1,
            lastActiveTopic: 'basics',
            completedSubtopics: [],
            completedLabs: [],
            unlockedBadges: [' cadet_fresh '],
            activeScreen: 'home',
            currentLessonTopic: 'basics',
            currentSubtopicId: 'data-comm-intro',
            currentCardIndex: 0
          };
          this.saveState();
          alert("🗑️ Progress profile successfully wiped! Cadet, aao phirse shuru karein!");
          location.reload();
        }
      };
    }
  }

  // Dynamic Quiz arena drivers
  setupQuizEngine() {
    const topicsSelect = document.getElementById('quiz-topics-select-container');
    const questionBox = document.getElementById('quiz-question-box');
    const setupPanel = document.getElementById('quiz-setup-panel');
    const nextBtn = document.getElementById('btn-quiz-next');

    let activeQuizQuestions = [];
    let currentQuizIndex = 0;
    let quizTopicReward = 100;

    const renderQuizSelectOptions = () => {
      if (!topicsSelect) return;
      topicsSelect.innerHTML = '';
      CCNA_CURRICULUM.forEach(topic => {
        topicsSelect.innerHTML += `
          <div class="topic-item-card" data-quiz-id="${topic.id}" style="border-color: rgba(189,0,255,0.15)">
            <div class="topic-details-area">
              <h4>${topic.title} Challenge</h4>
              <p>Practice MCQs (${topic.quiz.length} Questions)</p>
            </div>
            <span class="topic-xp-indicator" style="background: rgba(189,0,255,0.1); color: #df80ff;">Play ⚔️</span>
          </div>
        `;
      });

      topicsSelect.querySelectorAll('.topic-item-card').forEach(card => {
        card.onclick = () => {
          const id = card.dataset.quizId;
          const topic = CCNA_CURRICULUM.find(t => t.id === id) || CCNA_CURRICULUM[0];
          activeQuizQuestions = topic.quiz;
          currentQuizIndex = 0;
          quizTopicReward = topic.xpReward / 2;
          
          setupPanel.style.display = 'none';
          questionBox.style.display = 'block';

          renderActiveQuizQuestion();
        };
      });
    };

    const renderActiveQuizQuestion = () => {
      const q = activeQuizQuestions[currentQuizIndex];
      const qTitle = document.getElementById('quiz-question-badge');
      const qText = document.getElementById('quiz-question-text');
      const optList = document.getElementById('quiz-options-list');
      const feedback = document.getElementById('quiz-feedback-box');

      if (!q) {
        // Quiz completed
        this.addXP(quizTopicReward);
        alert(`🏆 SHABAASH CHAMP! Challenge successfully crack ho gaya! +${quizTopicReward} XP added to profile!`);
        questionBox.style.display = 'none';
        setupPanel.style.display = 'block';
        renderQuizSelectOptions();
        return;
      }

      qTitle.innerText = `Question ${currentQuizIndex + 1} / ${activeQuizQuestions.length}`;
      qText.innerText = q.question;
      feedback.style.display = 'none';
      optList.innerHTML = '';

      q.options.forEach((opt, idx) => {
        optList.innerHTML += `
          <button class="quiz-option-btn" data-opt-idx="${idx}">${opt}</button>
        `;
      });

      optList.querySelectorAll('.quiz-option-btn').forEach(btn => {
        btn.onclick = () => {
          const selected = parseInt(btn.dataset.optIdx);
          const correct = q.answer;
          
          // Disable options
          optList.querySelectorAll('.quiz-option-btn').forEach(b => b.disabled = true);

          if (selected === correct) {
            btn.classList.add('opt-correct');
            document.getElementById('quiz-feedback-title').innerHTML = "🟢 Shabaash! Ekdum Sahi Jawab! 🎉";
          } else {
            btn.classList.add('opt-incorrect');
            const correctBtn = optList.querySelector(`[data-opt-idx="${correct}"]`);
            if (correctBtn) correctBtn.classList.add('opt-correct');
            document.getElementById('quiz-feedback-title').innerHTML = "🔴 Oops! Packet Drop ho gaya!";
          }

          document.getElementById('quiz-feedback-desc').innerHTML = q.explanation;
          feedback.style.display = 'block';
        };
      });
    };

    nextBtn.onclick = () => {
      currentQuizIndex++;
      renderActiveQuizQuestion();
    };

    renderQuizSelectOptions();
    this.setupRoutingTraceLabs();
  }

  // Cisco CLI Sandbox engine parser
  setupCLISandbox() {
    const input = document.getElementById('terminal-input');
    const promptEl = document.getElementById('terminal-prompt');
    
    if (!input) return;

    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        const cmd = input.value.trim().toLowerCase();
        if (cmd) {
          this.parseCLICommand(cmd);
          input.value = '';
        }
      }
    };
  }

  resetCLISandboxTerminal() {
    this.cliState = {
      promptMode: 'user',
      hostname: 'Router',
      interfaceName: 'fa0/0',
      portShutdown: true,
      lastCommand: '',
      interfaces: {
        'fa0/0': { ip: '192.168.1.1', mask: '255.255.255.0', status: 'up', proto: 'up', shutdown: false },
        'fa0/1': { ip: '10.1.1.1',   mask: '255.255.255.252', status: 'up', proto: 'up', shutdown: false },
        'fa0/2': { ip: 'unassigned',  mask: '',               status: 'administratively down', proto: 'down', shutdown: true }
      },
      routingTable: [
        { code:'C', net:'192.168.1.0/24', via:'directly connected', iface:'FastEthernet0/0' },
        { code:'C', net:'10.1.1.0/30',   via:'directly connected', iface:'FastEthernet0/1' }
      ],
      arpTable: [
        { ip:'192.168.1.10', mac:'aabb.cc00.1001', iface:'FastEthernet0/0', age:12 },
        { ip:'192.168.1.20', mac:'aabb.cc00.1002', iface:'FastEthernet0/0', age:5 },
        { ip:'10.1.1.2',     mac:'aabb.cc00.2001', iface:'FastEthernet0/1', age:28 }
      ],
      vlans: [
        { id:1,  name:'default',  ports:['Fa0/3','Fa0/4','Fa0/5'] },
        { id:10, name:'HR_Dept',  ports:['Fa0/1'] },
        { id:20, name:'Dev_Dept', ports:['Fa0/2'] }
      ],
      ospfNeighbors: [],
      ospfConfigured: false,
      ospfProcessId: null,
      currentVlan: null,
      macTable: [
        { mac:'aabb.cc00.1001', vlan:10, port:'Fa0/1', type:'DYNAMIC' },
        { mac:'aabb.cc00.1002', vlan:20, port:'Fa0/2', type:'DYNAMIC' }
      ]
    };
    this.updateCLITerminalPrompt();
    const history = document.getElementById('terminal-history');
    if (history) history.innerHTML = 'Router&gt;';
  }

  updateCLITerminalPrompt() {
    const promptEl = document.getElementById('terminal-prompt');
    if (!promptEl) return;
    const pre = this.cliState.hostname;
    const modeMap = {
      user:      `${pre}>`,
      priv:      `${pre}#`,
      config:    `${pre}(config)#`,
      interface: `${pre}(config-if)#`,
      router:    `${pre}(config-router)#`,
      vlan:      `${pre}(config-vlan)#`,
      line:      `${pre}(config-line)#`
    };
    promptEl.innerText = modeMap[this.cliState.promptMode] || `${pre}>`;
  }

  parseCLICommand(rawCmd) {
    const history = document.getElementById('terminal-history');
    const portPill = document.getElementById('visual-port-pill');
    const cmd = rawCmd.trim().toLowerCase();
    let output = '';
    const promptPrefix = document.getElementById('terminal-prompt').innerText;
    const st = this.cliState;

    // ── Helper: show multi-line output cleanly
    const lines = (...arr) => arr.join('\n');

    // ════════════════════════════════════════
    // MODE NAVIGATION
    // ════════════════════════════════════════
    if (cmd === 'enable' || cmd === 'en') {
      if (st.promptMode === 'user') { st.promptMode = 'priv'; }
      else { output = '% Already in privileged EXEC mode'; }
    }
    else if (cmd === 'configure terminal' || cmd === 'conf t' || cmd === 'conf ter') {
      if (st.promptMode === 'priv') { st.promptMode = 'config'; output = 'Enter configuration commands, one per line.  End with CNTL/Z.'; }
      else { output = '% Not in privileged EXEC mode. Type "enable" first.'; }
    }
    else if (cmd.startsWith('interface ') || cmd.startsWith('int ')) {
      if (st.promptMode === 'config') {
        const raw = rawCmd.trim().replace(/^interface\s+/i,'').replace(/^int\s+/i,'').trim();
        st.interfaceName = raw || 'fa0/0';
        st.promptMode = 'interface';
      } else { output = '% Enter global config mode first (configure terminal)'; }
    }
    else if (cmd.startsWith('router ospf')) {
      if (st.promptMode === 'config') {
        const pid = parseInt(cmd.replace('router ospf','').trim()) || 1;
        st.ospfProcessId = pid;
        st.ospfConfigured = true;
        st.promptMode = 'router';
        output = '! OSPF Process ' + pid + ' started. Add networks with: network [IP] [wildcard] area [area-id]';
      } else { output = '% Must be in config mode'; }
    }
    else if (cmd.startsWith('vlan ')) {
      if (st.promptMode === 'config') {
        const vid = parseInt(cmd.replace('vlan','').trim());
        if (vid >= 1 && vid <= 4094) {
          st.currentVlan = vid;
          st.promptMode = 'vlan';
          const exists = st.vlans.find(v=>v.id===vid);
          if (!exists) { st.vlans.push({id:vid,name:'VLAN'+vid,ports:[]}); output=''; }
        } else { output = '% Invalid VLAN ID (1-4094)'; }
      } else { output = '% Enter global config mode first'; }
    }
    else if (cmd.startsWith('line ')) {
      if (st.promptMode === 'config') { st.promptMode = 'line'; }
      else { output = '% Enter global config mode first'; }
    }
    else if (cmd === 'end') {
      st.promptMode = 'priv';
    }
    else if (cmd === 'exit' || cmd === 'q') {
      const modeChain = { interface:'config', router:'config', vlan:'config', line:'config', config:'priv', priv:'user' };
      st.promptMode = modeChain[st.promptMode] || 'user';
    }

    // ════════════════════════════════════════
    // SHOW COMMANDS
    // ════════════════════════════════════════
    else if (cmd === 'show version' || cmd === 'sh ver') {
      const mem = Math.floor(Math.random()*128+256);
      output = lines(
        `Cisco IOS Software, Version 15.4(3)M3, RELEASE SOFTWARE (fc1)`,
        `Technical Support: http://www.cisco.com/techsupport`,
        `Copyright (c) 1986-2015 by Cisco Systems, Inc.`,
        ``,
        `${st.hostname} uptime is 3 days, 2 hours, 14 minutes`,
        `System returned to ROM by power-on`,
        ``,
        `Cisco 2901 (revision 1.0) with ${mem}K/32768K bytes of memory.`,
        `Processor board ID FTX1512ABCD`,
        `2 FastEthernet interfaces`,
        `DRAM configuration is 64 bits wide with parity disabled.`,
        `255K bytes of non-volatile configuration memory.`,
        `250880K bytes of ATA System CompactFlash 0 (Read/Write)`,
        ``,
        `License Info:`,
        `License UDI:`,
        `Device#   PID                   SN`,
        `---------+---------+`,
        `*0        CISCO2901/K9          FTX1512ABCD`,
        ``,
        `Configuration register is 0x2102`
      );
    }
    else if (cmd === 'show interfaces' || cmd === 'sh int') {
      const rows = Object.entries(st.interfaces).map(([name,inf])=>
        `${name.toUpperCase()} is ${inf.status}, line protocol is ${inf.proto}\n  Internet address is ${inf.ip}${inf.mask?' /'+inf.mask:''}\n  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec\n  Full-duplex, 100Mb/s\n  5 minute input rate 1000 bits/sec, 2 packets/sec\n  5 minute output rate 800 bits/sec, 1 packets/sec`
      );
      output = rows.join('\n');
    }
    else if (cmd === 'show ip interface brief' || cmd === 'sh ip int br' || cmd === 'sh ip int brief') {
      const hdr = 'Interface              IP-Address      OK? Method Status                Protocol';
      const rows = Object.entries(st.interfaces).map(([n,i])=> {
        const iname = n.toUpperCase().padEnd(22);
        const ip = i.ip.padEnd(15);
        const ok = 'YES';
        const meth = (i.ip!=='unassigned'?'manual':'unset').padEnd(7);
        const stat = i.status.padEnd(22);
        return `${iname}${ip} ${ok}  ${meth}${stat}${i.proto}`;
      });
      output = [hdr, ...rows].join('\n');
    }
    else if (cmd === 'show ip route' || cmd === 'sh ip route' || cmd === 'sh ip ro') {
      const hdr = lines(
        'Codes: C - connected, S - static, R - RIP, O - OSPF, D - EIGRP',
        '       * - candidate default, U - per-user static route',
        '',
        `Gateway of last resort is ${st.routingTable.find(r=>r.code==='S')?'configured':'not set'}`,
        ''
      );
      const rows = st.routingTable.map(r=>
        `${r.code.padEnd(2)}   ${r.net.padEnd(20)} ${r.via==='directly connected'?`is ${r.via}, ${r.iface}`:`[1/0] via ${r.via}`}`
      ).join('\n');
      output = hdr + rows;
    }
    else if (cmd === 'show arp' || cmd === 'sh arp') {
      const hdr = 'Protocol  Address          Age (min)  Hardware Addr   Type   Interface';
      const rows = st.arpTable.map(e=>
        `Internet  ${e.ip.padEnd(17)}${String(e.age).padEnd(11)}${e.mac}   ARPA   ${e.iface}`
      ).join('\n');
      output = [hdr, ...[''], rows].join('\n');
    }
    else if (cmd === 'show vlan brief' || cmd === 'sh vlan br' || cmd === 'sh vlan brief') {
      const hdr = 'VLAN Name                             Status    Ports';
      const sep = '---- -------------------------------- --------- -------------------------------';
      const rows = st.vlans.map(v=>
        `${String(v.id).padEnd(5)}${v.name.padEnd(33)} active    ${v.ports.join(', ')}`
      ).join('\n');
      output = [hdr, sep, rows].join('\n');
    }
    else if (cmd === 'show mac address-table' || cmd === 'sh mac addr' || cmd === 'sh mac address-table') {
      const hdr = lines(
        '          Mac Address Table',
        '-------------------------------------------',
        '',
        'Vlan    Mac Address       Type        Ports',
        '----    -----------       --------    -----'
      );
      const rows = st.macTable.map(m=>
        `   ${String(m.vlan).padEnd(8)}${m.mac.padEnd(18)}${m.type.padEnd(12)}${m.port}`
      ).join('\n');
      output = hdr + '\n' + rows;
    }
    else if (cmd === 'show ip ospf neighbor' || cmd === 'sh ip ospf neigh') {
      if (!st.ospfConfigured || st.ospfNeighbors.length===0) {
        output = lines(
          'Neighbor ID     Pri   State           Dead Time   Address         Interface',
          '(No OSPF neighbors. Configure: router ospf 10 → network [IP] [wildcard] area 0)'
        );
      } else {
        const hdr = 'Neighbor ID     Pri   State           Dead Time   Address         Interface';
        const rows = st.ospfNeighbors.map(n=>
          `${n.id.padEnd(16)}${String(n.pri).padEnd(6)}${n.state.padEnd(16)}00:00:35    ${n.addr.padEnd(16)}${n.iface}`
        ).join('\n');
        output = [hdr, rows].join('\n');
      }
    }
    else if (cmd === 'show running-config' || cmd === 'sh run') {
      output = lines(
        '!',
        `! Last configuration change`,
        '!',
        `version 15.4`,
        `service timestamps debug datetime msec`,
        `hostname ${st.hostname}`,
        `!`,
        `interface FastEthernet0/0`,
        ` ip address 192.168.1.1 255.255.255.0`,
        ` no shutdown`,
        `!`,
        `interface FastEthernet0/1`,
        ` ip address 10.1.1.1 255.255.255.252`,
        ` no shutdown`,
        `!`,
        st.ospfConfigured ? `router ospf ${st.ospfProcessId}\n network 192.168.1.0 0.0.0.255 area 0` : '! No routing protocol configured',
        `!`,
        `line vty 0 4`,
        ` transport input ssh`,
        `!`,
        `end`
      );
    }
    else if (cmd === 'show ip ospf' || cmd === 'sh ip ospf') {
      if (!st.ospfConfigured) { output = '% OSPF is not enabled. Run: router ospf [pid]'; }
      else {
        output = lines(
          ` Routing Process "ospf ${st.ospfProcessId}" with ID 1.1.1.1`,
          ` Start time: 00:02:30.432, Time elapsed: 00:15:21.003`,
          ` Supports only single TOS(TOS0) routes`,
          ` Supports opaque LSA`,
          ` Supports Link-local Signaling (LLS)`,
          ` Area BACKBONE(0)`,
          `     Number of interfaces in this area is 1 (1 loopback)`,
          `     Area has no authentication`,
          `     SPF algorithm last executed 00:02:30.123 ago`,
          `     Number of LSA 3. Checksum Sum 0x016E2F`
        );
      }
    }
    else if (cmd === 'show spanning-tree' || cmd === 'sh span') {
      output = lines(
        'VLAN0001',
        '  Spanning tree enabled protocol ieee',
        '  Root ID    Priority    32769',
        '             Address     aabb.cc00.0001',
        '             This bridge is the root',
        '             Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec',
        '',
        '  Bridge ID  Priority    32769  (priority 32768 sys-id-ext 1)',
        '             Address     aabb.cc00.0001',
        '',
        'Interface           Role Sts Cost      Prio.Nbr Type',
        '------------------- ---- --- --------- -------- ----',
        'Fa0/1               Desg FWD 19        128.1    P2p',
        'Fa0/2               Desg FWD 19        128.2    P2p'
      );
    }
    else if (cmd === 'show port-security' || cmd === 'sh port-sec') {
      output = lines(
        'Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action',
        '                (Count)       (Count)          (Count)',
        '---------------------------------------------------------------------------',
        '      Fa0/1              2             1                  0         Shutdown'
      );
    }

    // ════════════════════════════════════════
    // PING SIMULATION
    // ════════════════════════════════════════
    else if (cmd.startsWith('ping ')) {
      const target = rawCmd.trim().split(/\s+/)[1];
      const isPrivate = target && (target.startsWith('192.168') || target.startsWith('10.') || target.startsWith('172.') || target === '127.0.0.1');
      const reachable = isPrivate || Math.random()>0.2;
      if (!target) { output = '% Ping target IP required. Usage: ping 192.168.1.1'; }
      else if (target==='127.0.0.1') {
        output = lines(
          `Type escape sequence to abort.`,
          `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
          `!!!!!`,
          `Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms`,
          `(Loopback OK! NIC software stack verified.)`
        );
      } else if (reachable) {
        const rtt = Math.floor(Math.random()*8)+1;
        output = lines(
          `Type escape sequence to abort.`,
          `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
          `!!!!!`,
          `Success rate is 100 percent (5/5), round-trip min/avg/max = ${rtt}/${rtt+2}/${rtt+5} ms`
        );
      } else {
        output = lines(
          `Type escape sequence to abort.`,
          `Sending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:`,
          `.....`,
          `Success rate is 0 percent (0/5)`,
          `% Destination host unreachable — check routing table (show ip route)`
        );
      }
    }
    else if (cmd.startsWith('traceroute ') || cmd.startsWith('trace ')) {
      const target = rawCmd.trim().split(/\s+/)[1] || '8.8.8.8';
      output = lines(
        `Type escape sequence to abort.`,
        `Tracing the route to ${target}`,
        `VRF info: (vrf in name/id, vrf out name/id)`,
        `  1 192.168.1.1  2 msec  1 msec  2 msec`,
        `  2 10.1.1.2  5 msec  4 msec  6 msec`,
        `  3 203.0.113.1  12 msec  10 msec  11 msec`,
        `  4 ${target}  22 msec  20 msec  23 msec`
      );
    }

    // ════════════════════════════════════════
    // CONFIGURATION COMMANDS
    // ════════════════════════════════════════
    else if (cmd === 'no shutdown' || cmd === 'no shut') {
      if (st.promptMode === 'interface') {
        st.portShutdown = false;
        const iface = st.interfaces[st.interfaceName];
        if (iface) { iface.status='up'; iface.proto='up'; iface.shutdown=false; }
        if (portPill) { portPill.innerText='UP / NO SHUTDOWN 🟢'; portPill.classList.remove('port-state-red'); portPill.classList.add('port-state-green'); }
        output = `\n*Mar 26 20:30:12.415: %LINK-5-CHANGED: Interface ${st.interfaceName.toUpperCase()}, changed state to up\n*Mar 26 20:30:13.415: %LINEPROTO-5-UPDOWN: Line protocol on Interface ${st.interfaceName.toUpperCase()}, changed state to up`;
        alert('🎉 CLI HACK SUCCESSFUL! Interface UP! +30 XP!');
        this.addXP(30);
      } else { output = '% Command only valid in interface config mode'; }
    }
    else if (cmd === 'shutdown' || cmd === 'shut') {
      if (st.promptMode === 'interface') {
        st.portShutdown = true;
        const iface = st.interfaces[st.interfaceName];
        if (iface) { iface.status='administratively down'; iface.proto='down'; iface.shutdown=true; }
        if (portPill) { portPill.innerText='SHUTDOWN 🔴'; portPill.classList.remove('port-state-green'); portPill.classList.add('port-state-red'); }
        output = `\n*Mar 26 20:30:25.105: %LINK-5-CHANGED: Interface ${st.interfaceName.toUpperCase()}, changed state to administratively down`;
      } else { output = '% Command only valid in interface config mode'; }
    }
    else if (cmd.startsWith('hostname ')) {
      if (st.promptMode === 'config') {
        st.hostname = rawCmd.trim().replace(/^hostname\s+/i,'').trim() || 'Router';
      } else { output = '% Must be in global config mode (configure terminal)'; }
    }
    else if (cmd.startsWith('ip address ')) {
      if (st.promptMode === 'interface') {
        const parts = rawCmd.trim().split(/\s+/);
        const ip = parts[2]; const mask = parts[3];
        if (ip && mask) {
          const iface = st.interfaces[st.interfaceName];
          if (!iface) { st.interfaces[st.interfaceName] = { ip, mask, status:'up', proto:'up', shutdown:false }; }
          else { iface.ip = ip; iface.mask = mask; }
          output = `! IP ${ip}/${mask} assigned to ${st.interfaceName.toUpperCase()}`;
          this.addXP(10);
        } else { output = '% Syntax: ip address [IP] [SUBNET-MASK]'; }
      } else { output = '% Must be in interface config mode'; }
    }
    else if (cmd.startsWith('ip route ')) {
      if (st.promptMode === 'config') {
        const parts = rawCmd.trim().split(/\s+/);
        const net = parts[2]; const mask = parts[3]; const via = parts[4];
        if (net && mask && via) {
          const cidr = net + '/' + (via==='0.0.0.0'?'0': Object.keys({}).length);
          st.routingTable.push({ code:'S', net: net+'/'+mask.split('.').reduce((a,b)=>a+(b==='255'?8:b==='0'?0:Math.log2(256-parseInt(b))),0), via, iface:'Static' });
          output = `! Static route added: ${net} ${mask} via ${via}`;
          this.addXP(10);
        } else { output = '% Syntax: ip route [DEST-NETWORK] [MASK] [NEXT-HOP-IP]'; }
      } else { output = '% Must be in global config mode'; }
    }
    else if (cmd.startsWith('network ')) {
      if (st.promptMode === 'router' && st.ospfConfigured) {
        const parts = rawCmd.trim().split(/\s+/);
        const net=parts[1], wildcard=parts[2], area=parts[4];
        if (net && wildcard) {
          st.ospfNeighbors.push({ id:'2.2.2.2', pri:1, state:'FULL/DR', addr:'10.1.1.2', iface:'FastEthernet0/1' });
          output = `! OSPF: Network ${net} ${wildcard} area ${area||'0'} added.\n! Neighbor forming... Use 'show ip ospf neighbor' to verify FULL state.`;
          this.addXP(15);
        } else { output = '% Syntax: network [IP] [WILDCARD] area [AREA-ID]'; }
      } else { output = '% Must be in router ospf config mode'; }
    }
    else if (cmd.startsWith('router-id ')) {
      if (st.promptMode === 'router') {
        output = `! Router-ID set to ${rawCmd.trim().split(/\s+/)[1]}`;
      } else { output = '% Must be in router config mode'; }
    }
    else if (cmd.startsWith('name ')) {
      if (st.promptMode === 'vlan' && st.currentVlan) {
        const vname = rawCmd.trim().replace(/^name\s+/i,'').trim();
        const vlan = st.vlans.find(v=>v.id===st.currentVlan);
        if (vlan) { vlan.name = vname; output = `! VLAN ${st.currentVlan} renamed to ${vname}`; }
      } else { output = '% Must be in VLAN config mode'; }
    }
    else if (cmd === 'switchport mode access') {
      if (st.promptMode==='interface') { output='! Port set to access mode. Now assign VLAN: switchport access vlan [ID]'; }
      else { output = '% Must be in interface config mode'; }
    }
    else if (cmd.startsWith('switchport access vlan ')) {
      if (st.promptMode==='interface') {
        const vid = parseInt(cmd.replace('switchport access vlan','').trim());
        const vlan = st.vlans.find(v=>v.id===vid);
        if (vlan) { vlan.ports.push(st.interfaceName.toUpperCase()); output = `! Interface ${st.interfaceName.toUpperCase()} assigned to VLAN ${vid} (${vlan.name})`; this.addXP(5); }
        else { output = `% VLAN ${vid} does not exist. Create with: vlan ${vid}`; }
      } else { output = '% Must be in interface config mode'; }
    }
    else if (cmd === 'switchport mode trunk') {
      if (st.promptMode==='interface') { output='! Interface set to trunk mode. 802.1Q tagging active. All VLANs allowed.'; this.addXP(5); }
      else { output = '% Must be in interface config mode'; }
    }
    else if (cmd === 'copy running-config startup-config' || cmd === 'copy run start') {
      if (st.promptMode === 'priv') {
        output = lines(
          'Destination filename [startup-config]? ',
          'Building configuration...',
          '[OK]',
          '! Configuration saved to NVRAM.'
        );
        this.addXP(5);
      } else { output = '% Must be in privileged EXEC mode (#)'; }
    }
    else if (cmd === 'write memory' || cmd === 'wr') {
      if (st.promptMode === 'priv') {
        output = lines('Building configuration...', '[OK]', '! Config written to NVRAM.');
        this.addXP(5);
      } else { output = '% Must be in privileged EXEC mode (#)'; }
    }
    else if (cmd === 'erase startup-config' || cmd === 'erase nvram') {
      if (st.promptMode==='priv') { output='Erasing the nvram filesystem will remove all configuration files! Continue? [confirm]\n% NVRAM erased.'; }
      else { output='% Must be in privileged EXEC mode'; }
    }
    else if (cmd === 'reload') {
      if (st.promptMode==='priv') {
        output='Proceed with reload? [confirm]\n*Reloading device...';
        setTimeout(()=>this.resetCLISandboxTerminal(), 1500);
      } else { output='% Must be in privileged EXEC mode'; }
    }
    else if (cmd.startsWith('debug ip ospf')) {
      if (st.promptMode==='priv') {
        output = lines(
          'OSPF debugging is on for process 10',
          '',
          '*Jun 1 12:00:01.003: OSPF-1 ADJ Fa0/1: 2.2.2.2 address 10.1.1.2 on FastEthernet0/1, hello timer expired',
          '*Jun 1 12:00:01.011: OSPF-1 HELLO Fa0/1: Send hello to 224.0.0.5 area 0 from 10.1.1.1',
          '*Jun 1 12:00:01.015: OSPF-1 ADJ Fa0/1: Nbr 2.2.2.2 state FULL -- neighbor established'
        );
      } else { output = '% Must be in privileged EXEC mode'; }
    }
    else if (cmd === 'undebug all' || cmd === 'u all' || cmd === 'no debug all') {
      output = 'All possible debugging has been turned off';
    }
    else if (cmd === '?' || cmd === 'help') {
      const modeHelp = {
        user: ['enable', 'ping [IP]', 'traceroute [IP]', 'show version', 'exit', '?'],
        priv: ['configure terminal', 'show ip route', 'show ip interface brief', 'show interfaces', 'show version', 'show arp', 'show vlan brief', 'show mac address-table', 'show ip ospf neighbor', 'show running-config', 'show spanning-tree', 'show port-security', 'copy running-config startup-config', 'write memory', 'erase startup-config', 'reload', 'ping [IP]', 'traceroute [IP]', 'debug ip ospf events', 'undebug all', 'exit'],
        config: ['hostname [NAME]', 'interface [fa0/0]', 'ip route [DEST] [MASK] [NEXTHOP]', 'router ospf [PID]', 'vlan [ID]', 'line vty 0 4', 'end', 'exit'],
        interface: ['ip address [IP] [MASK]', 'no shutdown', 'shutdown', 'switchport mode access', 'switchport access vlan [ID]', 'switchport mode trunk', 'end', 'exit'],
        router: ['network [IP] [WILDCARD] area [AREA]', 'router-id [RID]', 'end', 'exit'],
        vlan: ['name [VLAN-NAME]', 'end', 'exit']
      };
      const helps = modeHelp[st.promptMode] || modeHelp.user;
      output = 'Available commands:\n  ' + helps.join('\n  ');
    }
    else if (cmd === 'clear' || cmd === 'cls') {
      history.innerHTML = '';
      this.updateCLITerminalPrompt();
      return;
    }
    else {
      output = `% Unknown command or incomplete input: "${rawCmd.trim()}"\n% Type '?' for available commands in current mode`;
    }

    // ── Render output
    const cleanOutput = output ? `<div style="color:#a3c4ff;margin:2px 0;white-space:pre-line;font-size:12px;">${output}</div>` : '';
    history.innerHTML += `<div style="color:#fff;margin-top:4px;">${promptPrefix} ${rawCmd.trim()}</div>${cleanOutput}`;
    this.updateCLITerminalPrompt();
    const consoleBody = document.querySelector('.terminal-body');
    if (consoleBody) consoleBody.scrollTop = consoleBody.scrollHeight;
  }
}

// Global initialization
window.onload = () => {
  window.CCNA_APP = new CCNALearningApp();
  window.CCNA_APP.init();
};
