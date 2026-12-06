(() => {
  'use strict';

  /* ============================================================
     DATA
     ============================================================ */

  const MESSAGES = [
    {
      id: 'invoice', sender: 'Finance - Sarah',
      subject: 'Invoice_Oct_Expenses.pdf.exe',
      preview: 'Please find attached this month’s expense form.',
      risk: true,
      feedbackTitle: 'Invoice_Oct_Expenses.pdf.exe',
      feedbackDesc: 'Double-extension disguise: it looks like a PDF but is actually an executable. Clicking it starts the four-stage trojan chain: delivery, installation, persistence, and C2 communication.'
    },
    {
      id: 'bank', sender: 'System Notice',
      subject: 'Unusual activity — verify now',
      preview: 'http://bank-verify.xyz — account frozen within 24h if unverified',
      risk: true,
      feedbackTitle: 'Unusual activity — verify now',
      feedbackDesc: 'Lookalike-domain phishing: real banks never use domains like bank-verify.xyz. The “24h freeze” is urgency pressure to stop you from checking.'
    },
    {
      id: 'friend', sender: 'Old classmate',
      subject: 'lol look at this',
      preview: 'shorturl.cc/xx2 — just open it',
      risk: true,
      feedbackTitle: 'lol look at this',
      feedbackDesc: 'Short links hide the real destination. A friend’s account may be hijacked and mass-sending. Expand the URL or ask them directly before clicking.'
    },
    {
      id: 'appstore', sender: 'App Store',
      subject: 'Your reserved app is ready to update',
      preview: 'Open App Store to view available updates.',
      risk: false,
      feedbackTitle: 'Your reserved app is ready to update',
      feedbackDesc: ''
    },
    {
      id: 'lottery', sender: 'Unknown number',
      subject: 'You won an iPhone! Claim now',
      preview: 'http://... — you have been selected as a lucky user',
      risk: true,
      feedbackTitle: 'You won an iPhone! Claim now',
      feedbackDesc: 'Prize scams are classic social engineering. Free iPhones do not exist, and “claim links” from unknown numbers are almost always phishing or trojan delivery.'
    }
  ];

  const TIMELINE = [
    {
      num: 1, title: 'Delivery',
      analogy: 'Analogy: a burglar dressed as a courier',
      desc: 'The trojan first has to reach your device. Common methods: double-extension files, phishing links, short links, fake app installers.',
      signal: 'Signals you can notice: unknown sender, suspicious extension, short link, urgency language.'
    },
    {
      num: 2, title: 'Installation',
      analogy: 'Analogy: handing your house key to a stranger',
      desc: 'Exploits a vulnerability or tricks you into granting access. Common methods: macro documents, fake installers, excessive permission requests, accessibility-service abuse.',
      signal: 'Signals you can notice: install asks for contacts/SMS/accessibility; document asks to enable macros.'
    },
    {
      num: 3, title: 'Persistence',
      analogy: 'Analogy: a thief hiding in the closet',
      desc: 'The trojan runs hidden in the background, often disguised as a system process, waiting for instructions or continuously stealing data.',
      signal: 'Signals you can notice: slow device, overheating, abnormal data/battery use, unknown process or app.'
    },
    {
      num: 4, title: 'C2 / Exfiltration',
      analogy: 'Analogy: the thief reporting back over a radio',
      desc: 'The trojan connects to a C2 server, uploads contacts, SMS, credentials, or waits for remote commands.',
      signal: 'Signals you can notice: unknown outbound connections, unusual network requests, logins from other locations.'
    }
  ];

  const QUIZ = [
    {
      q: 'Which signal most likely means the trojan has reached the “Installation” stage?',
      options: ['The file extension is .pdf.exe', 'An app asks for contacts permission', 'The device suddenly slows down', 'You receive a prize SMS'],
      answer: 1,
      explain: 'Installation centers on tricking you into granting access. Excessive permission requests are a classic signal. .pdf.exe belongs to delivery.'
    },
    {
      q: 'During “Persistence”, what are you most likely to notice?',
      options: ['Unknown emails arriving', 'Device overheating, abnormal data use', 'Update pop-ups', 'Prize notifications'],
      answer: 1,
      explain: 'Persistence means background running, which shows up as slowness, heat, and abnormal data/battery use.'
    },
    {
      q: 'What role does a C2 server play in a trojan attack?',
      options: ['Disguising itself as a normal file', 'Remote control and data exfiltration', 'Encrypting your files', 'Providing antivirus'],
      answer: 1,
      explain: 'C2 (Command & Control) is used to send remote commands and receive stolen data — the “remote radio”.'
    }
  ];

  const SCENARIOS = [
    {
      tag: 'File delivery',
      q: 'A colleague sends you “resume.pdf.exe”. What do you do?',
      options: [
        { text: 'Double-click it right away', correct: false, feedback: 'Reality: double extensions are executables and run on double-click. Correct: call to confirm, scan with antivirus, or ask for a real PDF.' },
        { text: 'Call to confirm, then scan it', correct: true, feedback: 'Correct. Double extensions are a classic delivery trick. Confirm + scan is the cheapest habit.' },
        { text: 'Forward it to a colleague asking “what is this?”', correct: false, feedback: 'Forwarding spreads risk. Correct: confirm the source, then scan.' }
      ]
    },
    {
      tag: 'Permission request',
      q: 'A flashlight app asks for contacts and SMS on install. What do you do?',
      options: [
        { text: 'Allow — otherwise it won’t work', correct: false, feedback: 'Reality: a flashlight needs no contacts access. Excessive permissions are a classic installation signal. Correct: refuse or pick another app.' },
        { text: 'Refuse and pick an app with reasonable permissions', correct: true, feedback: 'Correct. Permissions should match features. A flashlight asking for contacts is itself a red flag.' },
        { text: 'Allow now, revoke later', correct: false, feedback: 'Once granted, the trojan may have already read data. Correct: refuse at install time.' }
      ]
    },
    {
      tag: 'Public Wi-Fi',
      q: 'On café Wi-Fi, you need to log into online banking. What do you do?',
      options: [
        { text: 'Just log in — probably fine', correct: false, feedback: 'Reality: public Wi-Fi can be man-in-the-middle attacked. Correct: use mobile data or wait for a trusted network.' },
        { text: 'Switch to mobile data first', correct: true, feedback: 'Correct. Avoiding public Wi-Fi for sensitive actions is the simplest prevention habit.' },
        { text: 'A VPN makes it 100% safe', correct: false, feedback: 'A VPN helps but is not a silver bullet. The safest move is a trusted network.' }
      ]
    },
    {
      tag: 'Short links',
      q: 'An old classmate sends “shorturl.cc/xx2, check this”. What do you do?',
      options: [
        { text: 'Open it directly', correct: false, feedback: 'Reality: short links hide the real destination, and a friend’s account can be hijacked. Correct: expand the URL or ask them directly.' },
        { text: 'Expand the real URL first', correct: true, feedback: 'Correct. Expanding the URL or asking directly avoids most short-link traps.' },
        { text: 'Don’t open it, but don’t tell them either', correct: false, feedback: 'Not opening is right, but warning them that their account may be hijacked is more valuable.' }
      ]
    },
    {
      tag: 'System updates',
      q: 'A security update is available but you are busy. What do you do?',
      options: [
        { text: 'Ignore it until I have time', correct: false, feedback: 'Reality: updates patch known vulnerabilities; delaying leaves the door open. Correct: update soon or enable auto-update.' },
        { text: 'Enable auto-update or install soon', correct: true, feedback: 'Correct. Staying updated is one of the most effective preventions.' },
        { text: 'Only update apps, never the OS', correct: false, feedback: 'OS vulnerabilities are exploited too. Correct: update both OS and apps.' }
      ]
    },
    {
      tag: 'Two-factor auth',
      q: 'An important account supports 2FA. What do you do?',
      options: [
        { text: 'Too much hassle — skip it', correct: false, feedback: 'Reality: 2FA is the last line of defense after a password leak. Correct: enable it on important accounts.' },
        { text: 'Enable it, prefer an authenticator app', correct: true, feedback: 'Correct. Authenticator apps are safer than SMS codes.' },
        { text: 'SMS codes are enough', correct: false, feedback: 'SMS codes can be intercepted. Authenticator apps or hardware keys are safer.' }
      ]
    },
    {
      tag: 'Backups',
      q: 'What is your backup habit for important data?',
      options: [
        { text: 'Never back up — local is fine', correct: false, feedback: 'Reality: after ransomware encrypts files, no backup means data loss. Correct: back up regularly and keep offline copies.' },
        { text: 'Back up regularly, keep offline/cloud copies', correct: true, feedback: 'Correct. Backups are the last safeguard against ransomware.' },
        { text: 'Back up to the same drive only', correct: false, feedback: 'If that drive is encrypted or fails, the backup is gone too. Correct: offsite/offline backups.' }
      ]
    },
    {
      tag: 'Scareware pop-up',
      q: 'A web pop-up says “Your PC is infected — scan now”. What do you do?',
      options: [
        { text: 'Click scan immediately', correct: false, feedback: 'Reality: this is classic scareware; clicking may download malware. Correct: close the page and scan with a legitimate antivirus.' },
        { text: 'Close the page and self-scan with real antivirus', correct: true, feedback: 'Correct. Scareware pop-ups can themselves be delivery methods.' },
        { text: 'Call the “support number” in the pop-up', correct: false, feedback: 'That is a common scam script. Correct: close the page and never contact numbers inside it.' }
      ]
    },
    {
      tag: 'App sources',
      q: 'You want an app that is not in the official store. What do you do?',
      options: [
        { text: 'Download an APK from a random site', correct: false, feedback: 'Reality: third-party APKs are a trojan hotspot. Correct: prefer the official store, or verify the signature on the official site.' },
        { text: 'Prefer the official store; if missing, skip or verify the official site', correct: true, feedback: 'Correct. Source trust is the first gate against delivery.' },
        { text: 'Ask a friend to send the installer', correct: false, feedback: 'A friend’s installer can be tampered with too. Correct: get it from the official channel.' }
      ]
    },
    {
      tag: 'Abnormal signals',
      q: 'Your phone suddenly heats up and data usage spikes. What do you do?',
      options: [
        { text: 'Ignore it — maybe it is just the weather', correct: false, feedback: 'Reality: heat + data spikes can be a persistence-stage signal. Correct: check recently installed apps and abnormal permissions.' },
        { text: 'Check recently installed apps and abnormal permissions', correct: true, feedback: 'Correct. This is a classic perceivable signal of the persistence stage.' },
        { text: 'Factory reset immediately', correct: false, feedback: 'Factory reset is a last resort. Correct: first check apps, permissions, and data details.' }
      ]
    }
  ];

  const CHECKLIST = [
    { id: 'apps', text: 'Check apps installed in the last 7 days', how: 'iOS: Settings → General → iPhone Storage, sort by date. Android: Settings → Apps, sort by install time.' },
    { id: 'perm', text: 'Check abnormal permissions (contacts / SMS / accessibility)', how: 'iOS: Settings → Privacy & Security. Android: Settings → Apps → Special access → Accessibility / SMS.' },
    { id: 'traffic', text: 'Check abnormal data / battery usage', how: 'iOS: Settings → Cellular. Android: Settings → Network → Data usage. Look for outlier apps.' },
    { id: 'update', text: 'Confirm your system is up to date', how: 'iOS: Settings → General → Software Update. Android: Settings → System → System update. Windows: Settings → Windows Update.' },
    { id: 'backup', text: 'Confirm important data has a backup', how: 'Keep at least one offline or cloud copy so ransomware cannot wipe everything.' }
  ];

  const SCAN_ITEMS = [
    { id: 'malware', label: 'Malware signatures', weight: 30 },
    { id: 'perms', label: 'Permission abuse', weight: 20 },
    { id: 'update', label: 'System patch level', weight: 20 },
    { id: 'network', label: 'Suspicious network activity', weight: 15 },
    { id: 'backup', label: 'Backup status', weight: 15 }
  ];

  /* ============================================================
     STATE
     ============================================================ */

  const state = {
    step: 'intro',
    clicked: [],
    firstClickId: null,
    safeClicked: false,
    currentMsg: null,
    quizAnswers: {},
    scenarioAnswers: {},
    checklist: {},
    scanResult: null,
    timers: []
  };

  const STEP_LABELS = {
    intro: '', inbox: '1/6 Inbox', loading: '', attack: '', relief: '',
    feedback: '1/6 Feedback', lab: '2/6 Breakdown', quiz: '2/6 Quiz',
    scenarios: '3/6 Decisions', checklist: '4/6 Self-check',
    scan: '5/6 Try Scan', score: '6/6 Report'
  };

  const PROGRESS_MAP = {
    intro: 0, inbox: 8, loading: 8, attack: 8, relief: 12, feedback: 16,
    lab: 32, quiz: 38, scenarios: 58, checklist: 72, scan: 86, score: 100
  };

  /* ============================================================
     UTILITIES
     ============================================================ */

  const $app = document.getElementById('app');
  const $nav = document.getElementById('progress-nav');
  const $fill = document.getElementById('progress-fill');
  const $label = document.getElementById('progress-label');
  const $aiFab = document.getElementById('ai-fab');
  const $aiPanel = document.getElementById('ai-panel');
  const $aiClose = document.getElementById('ai-close');
  const $aiMessages = document.getElementById('ai-messages');
  const $aiQuick = document.getElementById('ai-quick');
  const $aiForm = document.getElementById('ai-form');
  const $aiInput = document.getElementById('ai-input');

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function clearTimers() {
    state.timers.forEach(function (t) { clearTimeout(t); });
    state.timers = [];
  }

  function logEvent(name, data) {
    try {
      var key = 'jws_events';
      var events = JSON.parse(localStorage.getItem(key) || '[]');
      events.push({ name: name, data: data || {}, ts: Date.now() });
      localStorage.setItem(key, JSON.stringify(events.slice(-300)));
    } catch (e) { /* ignore */ }
  }

  function go(step) {
    clearTimers();
    state.step = step;
    render();
    logEvent('step', { step: step });
  }

  function updateNav() {
    var step = state.step;
    if (step === 'intro' || step === 'loading' || step === 'attack') {
      $nav.hidden = true;
    } else {
      $nav.hidden = false;
      $fill.style.width = (PROGRESS_MAP[step] || 0) + '%';
      $label.textContent = STEP_LABELS[step] || '';
    }
    // AI assistant is a global utility — always available, never gated by the simulation flow
    $aiFab.hidden = false;
  }

  /* ============================================================
     ROUTER
     ============================================================ */

  function render() {
    updateNav();
    switch (state.step) {
      case 'intro': return renderIntro();
      case 'inbox': return renderInbox();
      case 'loading': return renderLoading();
      case 'attack': return renderAttack();
      case 'relief': return renderRelief();
      case 'feedback': return renderFeedback();
      case 'lab': return renderLab();
      case 'quiz': return renderQuiz();
      case 'scenarios': return renderScenarios();
      case 'checklist': return renderChecklist();
      case 'scan': return renderScan();
      case 'score': return renderScore();
      default: return renderIntro();
    }
  }

  /* ============================================================
     MODULE 1 — INTRO
     ============================================================ */

  function renderIntro() {
    $app.innerHTML =
      '<div class="card">' +
        '<h1>You just received a new message.</h1>' +
        '<p class="muted">Below is a simulated inbox. Some messages are normal. Some are suspicious.</p>' +
        '<p class="muted">Your task: use it like you normally would. Clicking the wrong thing is fine — everything here is simulated.</p>' +
        '<button class="btn-primary" id="btn-enter">Open the inbox</button>' +
        '<p class="fineprint">This experience contains no real malware. All clicks are used only for local simulation and anonymous statistics.</p>' +
      '</div>';
    document.getElementById('btn-enter').onclick = function () {
      logEvent('enter_inbox');
      go('inbox');
    };
  }

  /* ============================================================
     MODULE 1 — INBOX
     ============================================================ */

  function renderInbox() {
    var shuffled = MESSAGES.slice().sort(function () { return Math.random() - 0.5; });
    $app.innerHTML =
      '<div class="inbox-header">' +
        '<h2>Inbox (' + MESSAGES.length + ')</h2>' +
        '<button class="btn-exit" id="btn-exit">Exit</button>' +
      '</div>' +
      '<ul class="inbox-list" id="inbox-list"></ul>' +
      '<p class="fineprint center">Click any message to open it. Everything is simulated.</p>';

    var list = document.getElementById('inbox-list');
    shuffled.forEach(function (msg) {
      var li = document.createElement('li');
      li.className = 'inbox-item';
      li.innerHTML =
        '<div class="sender">' + esc(msg.sender) + '</div>' +
        '<div class="subject">' + esc(msg.subject) + '</div>' +
        '<div class="preview">' + esc(msg.preview) + '</div>';
      li.onclick = function () { onMessageClick(msg, li); };
      list.appendChild(li);
    });
    document.getElementById('btn-exit').onclick = function () { go('intro'); };
  }

  function onMessageClick(msg, li) {
    if (li.classList.contains('safe-click')) return;
    if (!state.firstClickId) state.firstClickId = msg.id;
    state.clicked.push(msg.id);

    if (!msg.risk) {
      state.safeClicked = true;
      li.classList.add('safe-click');
      if (!li.querySelector('.safe-note')) {
        var note = document.createElement('div');
        note.className = 'safe-note';
        note.textContent = 'This one is normal. You are safe.';
        li.appendChild(note);
      }
      return;
    }

    state.currentMsg = msg;
    go('loading');
    var t = setTimeout(function () { playAttack(); }, 500);
    state.timers.push(t);
  }

  /* ============================================================
     MODULE 1 — LOADING / ATTACK / RELIEF
     ============================================================ */

  function renderLoading() {
    $app.innerHTML =
      '<div class="loading-wrap">' +
        '<div class="spinner"></div>' +
        '<p>Opening…</p>' +
      '</div>';
  }

  function renderAttack() {
    $app.innerHTML =
      '<div class="attack-overlay">' +
        '<div class="attack-warning">' +
          '<div class="warn-title">⚠ WARNING</div>' +
          '<div class="warn-body">Your files are being encrypted…</div>' +
          '<div class="warn-sub">Unknown process detected: <code>svchost_update.exe</code></div>' +
          '<div class="progress"><div id="progress-bar" class="progress-bar"></div></div>' +
          '<div id="attack-log" class="attack-log"></div>' +
        '</div>' +
      '</div>' +
      '<button id="btn-skip" class="btn-skip">Skip simulation</button>';

    document.getElementById('btn-skip').onclick = function () {
      clearTimers();
      go('relief');
    };
  }

  function playAttack() {
    go('attack');
    var bar = document.getElementById('progress-bar');
    var log = document.getElementById('attack-log');

    if (bar) {
      requestAnimationFrame(function () { bar.style.width = '100%'; });
    }

    var logs = [
      'Connecting to remote server…',
      'Uploading contacts…',
      'Reading SMS…'
    ];
    logs.forEach(function (text, i) {
      var t = setTimeout(function () {
        if (log) log.textContent = text;
      }, (i + 1) * 500);
      state.timers.push(t);
    });

    var t2 = setTimeout(function () { go('relief'); }, 3000);
    state.timers.push(t2);
  }

  function renderRelief() {
    $app.innerHTML =
      '<div class="card">' +
        '<h2 class="big">Stop.</h2>' +
        '<p class="strong">That one click could have infected you in the real world.</p>' +
        '<div class="safe-bar">' +
          '✅ Don’t panic — this is the <b>JustWanShot simulation</b>.<br>' +
          'You are not infected. But many people never get this second chance.' +
        '</div>' +
        '<button class="btn-primary" id="btn-next">See what just happened →</button>' +
      '</div>';
    document.getElementById('btn-next').onclick = function () { go('feedback'); };
  }

  /* ============================================================
     MODULE 1 — FEEDBACK
     ============================================================ */

  function renderFeedback() {
    var msg = state.currentMsg || MESSAGES[0];
    var suspicious = state.clicked.filter(function (id) {
      var m = MESSAGES.find(function (x) { return x.id === id; });
      return m && m.risk;
    }).length;

    $app.innerHTML =
      '<div class="card">' +
        '<p class="muted">You clicked:</p>' +
        '<h2 class="fb-title">' + esc(msg.feedbackTitle) + '</h2>' +
        '<p class="muted">' + esc(msg.feedbackDesc) + '</p>' +
        '<div class="divider"></div>' +
        '<p class="muted">A trojan moves through four stages — delivery, installation, persistence, and C2. Next, we break it down in 60 seconds.</p>' +
        '<button class="btn-primary" id="btn-lab">Enter the breakdown lab →</button>' +
        '<button class="btn-ghost" id="btn-retry">Try the inbox again</button>' +
        '<div class="summary">' +
          'This run: you clicked <b>' + state.clicked.length + '</b> messages, of which <b>' + suspicious + '</b> were suspicious. ' +
          (state.safeClicked ? 'You also opened a normal message — good curiosity. ' : '') +
          'In the real world, one click is enough.' +
        '</div>' +
      '</div>';

    document.getElementById('btn-lab').onclick = function () { go('lab'); };
    document.getElementById('btn-retry').onclick = function () { reset(); };
    logEvent('feedback_view', { first: state.firstClickId, clicked: state.clicked });
  }

  /* ============================================================
     MODULE 2 — LAB
     ============================================================ */

  function renderLab() {
    var html = '<div class="card">' +
      '<h2>The trojan lifecycle</h2>' +
      '<p class="muted">Tap each stage to see what the trojan does, the signals you can notice, and a simple analogy.</p>' +
      '<div class="timeline">';

    TIMELINE.forEach(function (item) {
      html +=
        '<div class="tl-item" data-idx="' + item.num + '">' +
          '<div class="tl-head">' +
            '<div class="tl-num">' + item.num + '</div>' +
            '<div class="tl-title">' + esc(item.title) + '</div>' +
            '<div class="tl-arrow">›</div>' +
          '</div>' +
          '<div class="tl-body">' +
            '<p>' + esc(item.desc) + '</p>' +
            '<p class="signal">' + esc(item.signal) + '</p>' +
            '<p class="analogy">' + esc(item.analogy) + '</p>' +
          '</div>' +
        '</div>';
    });

    html += '</div>' +
      '<button class="btn-primary" id="btn-quiz">Take a quick quiz →</button>' +
      '</div>';

    $app.innerHTML = html;

    Array.prototype.forEach.call(document.querySelectorAll('.tl-item'), function (el) {
      el.querySelector('.tl-head').onclick = function () { el.classList.toggle('open'); };
    });
    document.getElementById('btn-quiz').onclick = function () { go('quiz'); };
  }

  /* ============================================================
     MODULE 2 — QUIZ
     ============================================================ */

  function renderQuiz() {
    var html = '<div class="card"><h2>Check your understanding</h2>';

    QUIZ.forEach(function (item, i) {
      html += '<div class="quiz-block" data-qi="' + i + '">' +
        '<div class="quiz-q">' + (i + 1) + '. ' + esc(item.q) + '</div>';

      item.options.forEach(function (opt, j) {
        html += '<button class="btn-option" data-qi="' + i + '" data-oi="' + j + '">' + esc(opt) + '</button>';
      });

      html += '<div class="quiz-feedback" id="qfb-' + i + '"></div></div>';
    });

    html += '<button class="btn-primary" id="btn-quiz-next">Continue to decisions →</button></div>';
    $app.innerHTML = html;

    Array.prototype.forEach.call(document.querySelectorAll('.btn-option'), function (btn) {
      btn.onclick = function () {
        var qi = parseInt(btn.dataset.qi, 10);
        var oi = parseInt(btn.dataset.oi, 10);
        if (state.quizAnswers[qi] !== undefined) return;

        state.quizAnswers[qi] = oi;
        var item = QUIZ[qi];
        var block = document.querySelector('.quiz-block[data-qi="' + qi + '"]');
        var fb = document.getElementById('qfb-' + qi);

        Array.prototype.forEach.call(block.querySelectorAll('.btn-option'), function (b) {
          b.disabled = true;
          var bi = parseInt(b.dataset.oi, 10);
          if (bi === item.answer) b.classList.add('correct');
          else if (bi === oi) b.classList.add('wrong');
        });

        var ok = oi === item.answer;
        fb.className = 'quiz-feedback ' + (ok ? 'ok' : 'no');
        fb.textContent = (ok ? '✅ Correct. ' : '❌ Not quite. ') + item.explain;
      };
    });

    document.getElementById('btn-quiz-next').onclick = function () { go('scenarios'); };
  }

  /* ============================================================
     MODULE 3 — SCENARIOS
     ============================================================ */

  function renderScenarios() {
    var html = '<div class="card"><h2>Practice decisions</h2>' +
      '<p class="muted">Ten real-world situations. Pick what you would actually do.</p>';

    SCENARIOS.forEach(function (sc, i) {
      html += '<div class="scenario-card" data-si="' + i + '">' +
        '<span class="scenario-tag">' + esc(sc.tag) + '</span>' +
        '<div class="scenario-q">' + (i + 1) + '. ' + esc(sc.q) + '</div>';

      sc.options.forEach(function (opt, j) {
        html += '<button class="btn-option" data-si="' + i + '" data-oi="' + j + '">' + esc(opt.text) + '</button>';
      });

      html += '<div class="decision-feedback" id="sfb-' + i + '"></div></div>';
    });

    html += '<button class="btn-primary" id="btn-to-check">Continue to self-check →</button></div>';
    $app.innerHTML = html;

    Array.prototype.forEach.call(document.querySelectorAll('.btn-option'), function (btn) {
      btn.onclick = function () {
        var si = parseInt(btn.dataset.si, 10);
        var oi = parseInt(btn.dataset.oi, 10);
        if (state.scenarioAnswers[si] !== undefined) return;

        state.scenarioAnswers[si] = oi;
        var sc = SCENARIOS[si];
        var card = document.querySelector('.scenario-card[data-si="' + si + '"]');
        var fb = document.getElementById('sfb-' + si);
        var chosen = sc.options[oi];

        Array.prototype.forEach.call(card.querySelectorAll('.btn-option'), function (b) {
          b.disabled = true;
          var bi = parseInt(b.dataset.oi, 10);
          if (sc.options[bi].correct) b.classList.add('correct');
          else if (bi === oi) b.classList.add('wrong');
        });

        fb.className = 'decision-feedback show ' + (chosen.correct ? 'ok' : 'no');
        fb.textContent = (chosen.correct ? '✅ ' : '❌ ') + chosen.feedback;
      };
    });

    document.getElementById('btn-to-check').onclick = function () { go('checklist'); };
  }

  /* ============================================================
     MODULE 4 — CHECKLIST
     ============================================================ */

  function renderChecklist() {
    var html = '<div class="card"><h2>3-minute device self-check</h2>' +
      '<p class="muted">Do this today. Tap an item to check it; tap “How” for steps.</p><ul class="checklist">';

    CHECKLIST.forEach(function (item) {
      html += '<li class="check-item" data-cid="' + item.id + '">' +
        '<input type="checkbox" id="chk-' + item.id + '">' +
        '<label class="check-box" for="chk-' + item.id + '"></label>' +
        '<div class="check-text">' + esc(item.text) +
          '<div class="check-how">' + esc(item.how) + '</div>' +
          '<div class="check-toggle">How?</div>' +
        '</div>' +
      '</li>';
    });

    html += '</ul>' +
      '<button class="btn-primary" id="btn-scan">Run a fast Try Scan →</button></div>';
    $app.innerHTML = html;

    Array.prototype.forEach.call(document.querySelectorAll('.check-item'), function (el) {
      var cid = el.dataset.cid;
      var input = el.querySelector('input');
      var toggle = el.querySelector('.check-toggle');

      input.onchange = function () {
        state.checklist[cid] = input.checked;
        el.classList.toggle('checked', input.checked);
      };
      toggle.onclick = function (e) {
        e.stopPropagation();
        el.classList.toggle('expanded');
      };
    });

    document.getElementById('btn-scan').onclick = function () { go('scan'); };
  }

  /* ============================================================
     TRY SCAN — fast simulated device scan
     ============================================================ */

  function renderScan() {
    $app.innerHTML =
      '<div class="card scan-hero">' +
        '<h2>Try Scan</h2>' +
        '<p class="muted">A fast simulated device check. No real scanning happens — this is a demo.</p>' +
        '<div class="scan-ring" id="scan-ring">' +
          '<div class="scan-pct" id="scan-pct">0%</div>' +
        '</div>' +
        '<div class="scan-status" id="scan-status">Preparing…</div>' +
        '<div class="scan-items" id="scan-items"></div>' +
        '<div class="scan-result" id="scan-result"></div>' +
      '</div>';

    startScan();
  }

  function startScan() {
    var ring = document.getElementById('scan-ring');
    var pct = document.getElementById('scan-pct');
    var status = document.getElementById('scan-status');
    var itemsEl = document.getElementById('scan-items');
    var resultEl = document.getElementById('scan-result');

    if (!ring || !pct || !status || !itemsEl || !resultEl) return;

    var items = SCAN_ITEMS.map(function (it) {
      var roll = Math.random();
      var statusVal = roll > 0.75 ? 'warn' : 'ok';
      return {
        id: it.id,
        label: it.label,
        status: statusVal,
        score: statusVal === 'ok' ? it.weight : Math.floor(it.weight * 0.3)
      };
    });

    state.scanResult = items;

    var total = 0;
    var max = 0;
    items.forEach(function (it) { total += it.score; max += it.weight; });
    var finalPct = Math.round((total / max) * 100);

    var idx = 0;
    var progress = 0;

    var statusTexts = [
      'Checking malware signatures…',
      'Checking permission abuse…',
      'Checking patch level…',
      'Checking network activity…',
      'Checking backup status…'
    ];

    var tick = setInterval(function () {
      progress += 4 + Math.floor(Math.random() * 4);
      if (progress > 100) progress = 100;
      pct.textContent = progress + '%';
      status.textContent = statusTexts[Math.min(Math.floor(progress / 20), statusTexts.length - 1)];

      if (idx < items.length && progress >= (idx + 1) * 18) {
        var it = items[idx];
        var row = document.createElement('div');
        row.className = 'scan-item';
        row.innerHTML =
          '<span class="ico">' + (it.status === 'ok' ? '✅' : '⚠️') + '</span>' +
          '<span class="label">' + esc(it.label) + '</span>' +
          '<span class="val ' + it.status + '">' + (it.status === 'ok' ? 'PASS' : 'WARN') + '</span>';
        itemsEl.appendChild(row);
        requestAnimationFrame(function () { row.classList.add('show'); });
        idx++;
      }

      if (progress >= 100) {
        clearInterval(tick);
        pct.textContent = '100%';
        status.textContent = 'Scan complete.';
        ring.classList.add('done');
        renderScanResult(finalPct, items, resultEl);
      }
    }, 90);

    state.timers.push(tick);
  }

  function renderScanResult(pct, items, resultEl) {
    var grade = pct >= 80 ? 'good' : (pct >= 50 ? 'warn' : 'bad');
    var label = pct >= 80 ? 'Strong' : (pct >= 50 ? 'Needs attention' : 'High risk');
    var warns = items.filter(function (it) { return it.status !== 'ok'; });

    var advice = warns.length
      ? 'Fix these first: ' + warns.map(function (w) { return w.label; }).join(', ') + '. Start with system updates and permission review.'
      : 'Great baseline. Keep auto-update on and re-run this check monthly.';

    resultEl.innerHTML =
      '<div class="scan-score-big ' + grade + '">' + pct + '</div>' +
      '<p class="center muted">' + label + '</p>' +
      '<div class="scan-advice">' + esc(advice) + '</div>' +
      '<button class="btn-primary" id="btn-score">See my full report →</button>';

    document.getElementById('btn-score').onclick = function () { go('score'); };
    logEvent('scan_complete', { pct: pct });
  }

  /* ============================================================
     MODULE 5 — SCORE
     ============================================================ */

  function computeResults() {
    var quizCorrect = 0;
    QUIZ.forEach(function (q, i) {
      if (state.quizAnswers[i] === q.answer) quizCorrect++;
    });

    var scenarioCorrect = 0;
    SCENARIOS.forEach(function (s, i) {
      var pick = state.scenarioAnswers[i];
      if (pick !== undefined && s.options[pick] && s.options[pick].correct) scenarioCorrect++;
    });

    var checkDone = 0;
    CHECKLIST.forEach(function (c) {
      if (state.checklist[c.id]) checkDone++;
    });

    var scanPct = 0;
    if (state.scanResult) {
      var total = 0, max = 0;
      state.scanResult.forEach(function (it) { total += it.score; max += it.weight; });
      scanPct = Math.round((total / max) * 100);
    }

    var quizPct = Math.round((quizCorrect / QUIZ.length) * 100);
    var scenarioPct = Math.round((scenarioCorrect / SCENARIOS.length) * 100);
    var checkPct = Math.round((checkDone / CHECKLIST.length) * 100);

    var overall = Math.round(quizPct * 0.25 + scenarioPct * 0.35 + checkPct * 0.2 + scanPct * 0.2);

    return {
      quizCorrect: quizCorrect, quizPct: quizPct,
      scenarioCorrect: scenarioCorrect, scenarioPct: scenarioPct,
      checkDone: checkDone, checkPct: checkPct,
      scanPct: scanPct, overall: overall
    };
  }

    function renderScore() {
    var r = computeResults();
    var grade = r.overall >= 85 ? 'A' : r.overall >= 70 ? 'B' : r.overall >= 50 ? 'C' : 'D';
    var title = r.overall >= 85 ? 'Trojan-Proof' : r.overall >= 70 ? 'Solid Defender' : r.overall >= 50 ? 'Getting There' : 'Easy Target';

    $app.innerHTML =
      '<div class="card">' +
        '<div class="score-hero">' +
          '<div class="score-grade">' + grade + '</div>' +
          '<div class="score-title">' + esc(title) + '</div>' +
          '<div class="muted">Overall prevention score: ' + r.overall + '/100</div>' +
        '</div>' +
        '<div class="score-rows">' +
          '<div class="score-row"><span>Quiz</span><span class="val ' + (r.quizPct >= 70 ? 'good' : 'bad') + '">' + r.quizCorrect + '/' + QUIZ.length + '</span></div>' +
          '<div class="score-row"><span>Decisions</span><span class="val ' + (r.scenarioPct >= 70 ? 'good' : 'bad') + '">' + r.scenarioCorrect + '/' + SCENARIOS.length + '</span></div>' +
          '<div class="score-row"><span>Self-check</span><span class="val">' + r.checkDone + '/' + CHECKLIST.length + '</span></div>' +
          '<div class="score-row"><span>Try Scan</span><span class="val ' + (r.scanPct >= 70 ? 'good' : 'bad') + '">' + r.scanPct + '/100</span></div>' +
        '</div>' +
        '<div class="share-card">' +
          '<div class="brand">JUSTWANSHOT</div>' +
          '<div class="headline">I scored ' + r.overall + '/100 on trojan prevention</div>' +
          '<div class="sub">Get hit once in simulation. Learn not to fall twice.</div>' +
        '</div>' +
        '<button class="btn-primary" id="btn-restart">Start over</button>' +
        '<a href="justwanshot.html" class="btn-ghost" style="text-align:center;text-decoration:none;display:block;margin-top:10px;">← Back to JustWanShot Hub</a>' +
        '<div class="summary">Your responses are stored only on this device. Nothing is uploaded.</div>' +
      '</div>';

    document.getElementById('btn-restart').onclick = function () { reset(); };
    logEvent('score_view', r);
  }
  $app.innerHTML =
      '<div class="card">' +
        '<div class="score-hero">' +
          '<div class="score-grade">' + grade + '</div>' +
          '<div class="score-title">' + esc(title) + '</div>' +
          '<div class="muted">Overall prevention score: ' + r.overall + '/100</div>' +
        '</div>' +
        '<div class="score-rows">' +
          '<div class="score-row"><span>Quiz</span><span class="val ' + (r.quizPct >= 70 ? 'good' : 'bad') + '">' + r.quizCorrect + '/' + QUIZ.length + '</span></div>' +
          '<div class="score-row"><span>Decisions</span><span class="val ' + (r.scenarioPct >= 70 ? 'good' : 'bad') + '">' + r.scenarioCorrect + '/' + SCENARIOS.length + '</span></div>' +
          '<div class="score-row"><span>Self-check</span><span class="val">' + r.checkDone + '/' + CHECKLIST.length + '</span></div>' +
          '<div class="score-row"><span>Try Scan</span><span class="val ' + (r.scanPct >= 70 ? 'good' : 'bad') + '">' + r.scanPct + '/100</span></div>' +
        '</div>' +
        '<div class="share-card">' +
          '<div class="brand">JUSTWANSHOT</div>' +
          '<div class="headline">I scored ' + r.overall + '/100 on trojan prevention</div>' +
          '<div class="sub">Get hit once in simulation. Learn not to fall twice.</div>' +
        '</div>' +
        '<button class="btn-primary" id="btn-restart">Start over</button>' +
        '<div class="summary">Your responses are stored only on this device. Nothing is uploaded.</div>' +
      '</div>';

    document.getElementById('btn-restart').onclick = function () { reset(); };
    logEvent('score_view', r);
  }

  /* ============================================================
     RESET
     ============================================================ */

  function reset() {
    clearTimers();
    state.clicked = [];
    state.firstClickId = null;
    state.safeClicked = false;
    state.currentMsg = null;
    state.quizAnswers = {};
    state.scenarioAnswers = {};
    state.checklist = {};
    state.scanResult = null;
    state.timers = [];
    go('intro');
  }

  /* ============================================================
     AI ASSISTANT — rule-based, offline
     ============================================================ */

  var AI_KB = [
    {
      keys: ['link', 'url', 'safe', 'phishing', 'domain'],
      reply: 'Quick checks for a link:\n1. Hover or long-press to see the real URL.\n2. Look at the domain right before the first single slash.\n3. Be suspicious of lookalikes (bank-verify.xyz vs bank.com).\n4. Short links hide the destination — expand first.\n5. If it demands urgency, slow down. Urgency is a tool.'
    },
    {
      keys: ['file', 'attachment', 'exe', 'pdf.exe', 'double extension', 'extension'],
      reply: 'Double extensions like .pdf.exe are executables, not documents. Never double-click. Confirm with the sender by a second channel, scan with antivirus, and ask for a real PDF.'
    },
    {
      keys: ['permission', 'permissions', 'access', 'contacts', 'sms', 'accessibility'],
      reply: 'Permissions should match features. A flashlight needs no contacts. Refuse excessive permissions at install time — once granted, data may already be read. Review: iOS Settings → Privacy; Android Settings → Apps → Special access.'
    },
    {
      keys: ['slow', 'hot', 'battery', 'data', 'traffic', 'persistence', 'infected'],
      reply: 'Slow device, heat, and data spikes can be persistence-stage signals. Check apps installed in the last 7 days, review permissions, and look at data usage per app. If unsure, back up and run a reputable antivirus scan.'
    },
    {
      keys: ['c2', 'server', 'command', 'control', 'exfiltration'],
      reply: 'C2 (Command & Control) is the trojan’s remote radio. It receives commands and uploads stolen data. You cannot see C2 directly, but unknown outbound connections and logins from other locations are signals.'
    },
    {
      keys: ['update', 'patch', 'upgrade'],
      reply: 'Updates patch known vulnerabilities. Enable auto-update for OS and apps. Delaying a security update is like leaving the door unlocked.'
    },
    {
      keys: ['2fa', 'two-factor', 'mfa', 'authenticator'],
      reply: 'Enable 2FA on important accounts. Prefer an authenticator app or hardware key over SMS, since SMS can be intercepted.'
    },
    {
      keys: ['backup', 'ransomware', 'encrypt'],
      reply: 'Keep at least one offline or cloud backup. Ransomware encrypts local files; a separate backup is your last safeguard. Test a restore once in a while.'
    },
    {
      keys: ['wifi', 'public', 'cafe', 'hotel'],
      reply: 'Avoid sensitive logins on public Wi-Fi. Use mobile data or wait for a trusted network. A VPN helps but is not a guarantee.'
    },
    {
      keys: ['scan', 'check', 'self-check', 'try scan'],
      reply: 'Use Try Scan for a fast simulated check. For a real check: review recent apps, permissions, data usage, system updates, and backups. Run a reputable antivirus for a deeper scan.'
    },
    {
      keys: ['hello', 'hi', 'hey', 'help'],
      reply: 'Hi! I can help with links, attachments, permissions, updates, 2FA, backups, and suspicious device behavior. Ask me anything like “Is this link safe?” or “What is a C2 server?”'
    }
  ];

  var AI_FALLBACK = 'I am a rule-based assistant focused on trojan prevention. Try asking about: links, attachments, permissions, updates, 2FA, backups, public Wi-Fi, or suspicious device behavior.';

  function aiReply(text) {
    var lower = text.toLowerCase();
    var best = null;
    var bestScore = 0;

    AI_KB.forEach(function (entry) {
      var score = 0;
      entry.keys.forEach(function (k) {
        if (lower.indexOf(k) !== -1) score++;
      });
      if (score > bestScore) { bestScore = score; best = entry; }
    });

    return best ? best.reply : AI_FALLBACK;
  }

  function addAiMessage(text, who) {
    var div = document.createElement('div');
    div.className = 'ai-msg ' + who;
    div.textContent = text;
    $aiMessages.appendChild(div);
    $aiMessages.scrollTop = $aiMessages.scrollHeight;
    return div;
  }

  function sendAi(text) {
    var clean = String(text || '').trim();
    if (!clean) return;
    addAiMessage(clean, 'user');
    var typing = addAiMessage('Thinking…', 'bot typing');
    setTimeout(function () {
      typing.classList.remove('typing');
      typing.textContent = aiReply(clean);
      $aiMessages.scrollTop = $aiMessages.scrollHeight;
    }, 400);
    logEvent('ai_ask', { q: clean });
  }

  function initAI() {
    $aiQuick.innerHTML = '';
    ['Is this link safe?', 'What is a C2 server?', 'A file has .pdf.exe', 'How do I check permissions?', 'Is public Wi-Fi risky?'].forEach(function (t) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ai-chip';
      chip.textContent = t;
      chip.onclick = function () { sendAi(t); };
      $aiQuick.appendChild(chip);
    });

    $aiFab.onclick = function () {
      $aiPanel.hidden = false;
      if ($aiMessages.children.length === 0) {
        addAiMessage('Hi! I am the JustWanShot assistant. Ask me about links, attachments, permissions, updates, 2FA, backups, or suspicious device behavior.', 'bot');
      }
      $aiInput.focus();
    };

    $aiClose.onclick = function () { $aiPanel.hidden = true; };

    $aiForm.onsubmit = function (e) {
      e.preventDefault();
      sendAi($aiInput.value);
      $aiInput.value = '';
    };
  }

 /* ============================================================
     BOOT (支持从 justwanshot.html 带参数直达)
     ============================================================ */
  const params = new URLSearchParams(window.location.search);
  const startStep = params.get('start');

  initAI();
  if (startStep && STEP_LABELS.hasOwnProperty(startStep)) {
    go(startStep);
  } else {
    render();
  }
})();