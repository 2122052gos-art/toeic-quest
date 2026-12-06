/* TOEIC Quest — 第1段階：単語学習 + ゲーム要素の基本
 *
 * 全体の流れ
 *  1. 単語データ(words-toeic.js)を読み込む
 *  2. 学習の記録を端末の中(localStorage)に保存・読み込みする
 *  3. 画面(ホーム/単語/設定/学習中)を作って表示する
 *
 * 復習のしくみ：単語ごとに「箱(1〜6)」を持つ。
 *  正解すると箱が上がり、次に出るまでの日数がのびる(1→3→7→14→30日)。
 *  間違えると箱1に戻り、すぐ復習に出る。箱4以上を「覚えた」と数える。
 */
(function () {
  'use strict';

  // ---------- 設定値（変えたいときはここだけ直す） ----------
  const DECK = window.DECKS.toeic;
  const KEY = 'toeicQuest.v1';           // 保存の名前
  const INTERVALS = [0, 0, 1, 3, 7, 14, 30]; // 箱ごとの「次に出るまでの日数」
  const MASTER_BOX = 4;                  // この箱以上を「覚えた」とする
  const NEW_PER_SESSION = 5;             // 1回に学ぶ新しい単語の数
  const REVIEW_PER_SESSION = 10;         // 1回の復習の数
  const XP_OK = 10;                      // 正解1問の経験値
  const XP_DONE = 20;                    // 1回やりきったボーナス
  const GOAL_END = '2027-12-31';         // 目標の期限(2027年末)
  const APP_VERSION = '1.10';             // アプリの版（更新のたびに上げる。設定画面に表示）
  const GR = window.GRAMMAR;             // 文法データ(grammar-toeic.js)
  const LS = window.LISTENING;           // リスニングデータ(listening-toeic.js)
  const LEVELS = GR.levels;              // 4段階のレベル(基礎・標準・応用・上級)
  // 単語データは旧来の点数(400〜800)で作ってあるので、4段階のレベルに対応づける
  const LV_OF_TIER = { 400: 1, 500: 2, 600: 3, 700: 4, 800: 4 };
  const GRAMMAR_PER_SESSION = 10;        // 文法は1回10問
  const LISTEN_PER_SESSION = 10;         // リスニングは1回10問
  const TEST_SECONDS = 30;               // ミニテスト: 1問の制限時間(秒)
  const ADD_THRESHOLD = 0.8;             // 「覚えた」がこの割合に達したら問題追加をお知らせ

  // ---------- 単語データを使いやすい形に ----------
  const WORDS = DECK.words.map(function (a) {
    return { id: DECK.id + ':' + a[1], tier: a[0], lv: LV_OF_TIER[a[0]], en: a[1], pos: a[2], ja: a[3], ex: a[4], exJa: a[5] };
  });

  // 文法の問題(idは問題ごとに決まっていて、並び順には関係しない)
  const GQS = GR.questions.map(function (q) {
    return { id: q.id, cat: q.topic, level: q.lv, s: q.s, ans: q.ans, wrong: q.wrong, why: q.why, point: q.point, ja: q.ja };
  });
  // リスニングの問題(文法と同じく、idで記録する)
  const LQS = LS.questions.map(function (q) {
    return { id: q.id, type: q.type, level: q.lv, s: q.s, turns: q.turns, q: q.q, ans: q.ans, wrong: q.wrong, why: q.why, ja: q.ja };
  });
  const LTYPE = {};
  LS.types.forEach(function (t) { LTYPE[t.id] = t; });
  const CAT_NAME = {};
  GR.topics.forEach(function (c) { CAT_NAME[c.id] = c.name; });
  function lvTitle(L) { return 'LEVEL ' + L.lv + ' ' + L.name + '（' + L.range + '）'; }
  function lvInfo(n) { return LEVELS.filter(function (L) { return L.lv === n; })[0] || LEVELS[0]; }

  // ---------- 小さな道具 ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return ymd(new Date()); }
  function toDate(s) { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(s, n) { const d = toDate(s); d.setDate(d.getDate() + n); return ymd(d); }
  function daysBetween(a, b) { return Math.round((toDate(b) - toDate(a)) / 86400000); }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; }

  // ---------- 記録の保存・読み込み ----------
  function defaults() {
    return { v: 1, xp: 0, streak: 0, lastGoalDate: null, goal: 20, voice: true, lslow: false, lonce: false,
             totalN: 0, totalC: 0, cards: {}, days: {}, notified: {}, level: 1, tests: [], badges: {} };
  }
  // 旧版(挑戦レベルが400〜800の点数)の保存データを、1〜4のレベルに直す
  function normalize(st) {
    if (st.level >= 100) st.level = LV_OF_TIER[st.level] || 1;
    if (!(st.level >= 1 && st.level <= LEVELS.length)) st.level = 1;
    st.lonce = !!st.lonce;
    if (!Array.isArray(st.tests)) st.tests = [];
    if (!st.badges || typeof st.badges !== 'object') st.badges = {};
    return st;
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return normalize(Object.assign(defaults(), JSON.parse(raw)));
    } catch (e) { /* 読めないときは初期状態で始める */ }
    return defaults();
  }
  function save() {
    try {
      const keys = Object.keys(state.days).sort();
      while (keys.length > 400) delete state.days[keys.shift()]; // 古い日別記録を整理
      checkBadges();
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      toast('保存できませんでした。設定のバックアップをお試しください');
    }
  }
  let state = load();

  // ---------- 画面の状態（保存はしない） ----------
  const ui = { tab: 'home', homeTab: 'today', session: null, openWord: null, timer: null };
  const $app = document.getElementById('app');

  // ---------- ゲーム要素の計算 ----------
  function levelOf(xp) { return Math.floor(Math.sqrt(xp / 50)) + 1; }
  function levelStart(l) { return 50 * (l - 1) * (l - 1); }
  function streakNow() {
    const t = today();
    return (state.lastGoalDate === t || state.lastGoalDate === addDays(t, -1)) ? state.streak : 0;
  }
  function todayStat() { return state.days[today()] || { n: 0, c: 0, xp: 0 }; }

  // ---------- 単語の状態 ----------
  function isMastered(id) { const c = state.cards[id]; return !!c && c.box >= MASTER_BOX; }
  // いま挑戦しているレベル(1〜4)。単語も文法もこのレベルから出題する
  function curLevel() { return lvInfo(state.level).lv; }
  // 復習待ちの単語。level を渡すとそのレベルだけ、null なら全レベル
  function dueWords(level) {
    const t = today();
    return WORDS.filter(function (w) { const c = state.cards[w.id]; return c && c.due <= t && (level == null || w.lv === level); })
      .sort(function (a, b) {
        const ca = state.cards[a.id], cb = state.cards[b.id];
        return ca.due === cb.due ? ca.box - cb.box : (ca.due < cb.due ? -1 : 1);
      });
  }
  function newWords(n, level) { return WORDS.filter(function (w) { return !state.cards[w.id] && w.lv === level; }).slice(0, n); }
  // 問題のまとまり(単語のレベル別、文法の分野別など)の集計
  function statsOf(list) {
    let seen = 0, master = 0, ok = 0, ng = 0;
    list.forEach(function (x) {
      const c = state.cards[x.id];
      if (c) { seen++; ok += c.ok; ng += c.ng; if (c.box >= MASTER_BOX) master++; }
    });
    return { total: list.length, seen: seen, master: master, acc: (ok + ng) ? pct(ok, ok + ng) : null };
  }
  function tierStats(lv) { return statsOf(WORDS.filter(function (w) { return w.lv === lv; })); }
  function levelStats(level) { return statsOf(GQS.filter(function (q) { return q.level === level; })); }

  // ---------- 文法の出題選び ----------
  // 復習待ちの文法。cat は分野('all'で全分野)、level は挑戦レベル(nullで全レベル)
  function dueGrammar(cat, level) {
    const t = today();
    return GQS.filter(function (q) {
      const c = state.cards[q.id];
      return c && c.due <= t && (!cat || cat === 'all' || q.cat === cat) && (level == null || q.level === level);
    }).sort(function (a, b) {
      const ca = state.cards[a.id], cb = state.cards[b.id];
      return ca.due === cb.due ? ca.box - cb.box : (ca.due < cb.due ? -1 : 1);
    });
  }
  function newGrammar(cat, n, level) {
    const unseen = GQS.filter(function (q) { return !state.cards[q.id] && q.level === level && (cat === 'all' || q.cat === cat); });
    if (cat !== 'all') return unseen.slice(0, n);
    // 全分野のときは、分野ごとに1問ずつ順番に取る(かたよりを防ぐ)
    const lists = GR.topics.map(function (c) { return unseen.filter(function (q) { return q.cat === c.id; }); });
    const out = [];
    for (let i = 0; out.length < n && lists.some(function (l) { return l.length > i; }); i++) {
      lists.forEach(function (l) { if (l[i] && out.length < n) out.push(l[i]); });
    }
    return out;
  }

  // ---------- リスニングの出題選び ----------
  function dueListening(level) {
    const t = today();
    return LQS.filter(function (q) {
      const c = state.cards[q.id];
      return c && c.due <= t && (level == null || q.level === level);
    }).sort(function (a, b) {
      const ca = state.cards[a.id], cb = state.cards[b.id];
      return ca.due === cb.due ? ca.box - cb.box : (ca.due < cb.due ? -1 : 1);
    });
  }
  function newListening(n, level) {
    const unseen = LQS.filter(function (q) { return !state.cards[q.id] && q.level === level; });
    // 2つの種類(ディクテーションと応答選び)を、交互に出す
    const lists = LS.types.map(function (t) { return unseen.filter(function (q) { return q.type === t.id; }); });
    const out = [];
    for (let i = 0; out.length < n && lists.some(function (l) { return l.length > i; }); i++) {
      lists.forEach(function (l) { if (l[i] && out.length < n) out.push(l[i]); });
    }
    return out;
  }
  function listenStats(level) { return statsOf(LQS.filter(function (q) { return q.level === level; })); }

  // ---------- 挑戦レベルの選択 ----------
  function levelChips() {
    const cur = curLevel();
    let h = '<div class="lv-row"><div class="chips">';
    LEVELS.forEach(function (L) {
      const t = L.lv;
      // ほかのレベルに復習待ちがあれば、数字で知らせる
      const n = dueWords(t).length + dueGrammar('all', t).length + dueListening(t).length;
      h += '<button class="chip ' + (t === cur ? 'on' : '') + '" data-a="level" data-l="' + t + '">LV' + t +
           (n && t !== cur ? '<i class="badge">' + n + '</i>' : '') + '</button>';
    });
    h += '</div>';
    const v = tierStats(cur), g = levelStats(cur);
    const ready = cur < LEVELS.length &&
      v.total && v.master / v.total >= ADD_THRESHOLD && (!g.total || g.master / g.total >= ADD_THRESHOLD);
    h += '<p class="lv-sum">' + lvTitle(lvInfo(cur)) + '｜覚えた 単語 ' + v.master + '/' + v.total + '・文法 ' + g.master + '/' + g.total +
         (ready ? '<b class="next-lv">　→ 次のレベルへ</b>' : '') + '</p></div>';
    return h;
  }

  // ---------- 「問題を追加するタイミング」のお知らせ ----------
  function pendingNotice() {
    const decks = [
      { key: 'vocab', name: '単語', st: statsOf(WORDS) },
      { key: 'grammar', name: '文法', st: statsOf(GQS) }
    ];
    for (let i = 0; i < decks.length; i++) {
      const d = decks[i];
      // 覚えた割合が基準に達し、まだその問題数でお知らせしていないとき
      if (d.st.total && d.st.master / d.st.total >= ADD_THRESHOLD && (state.notified || {})[d.key] !== d.st.total) return d;
    }
    return null;
  }
  function noticeHtml() {
    const n = pendingNotice();
    if (!n) return '';
    return '<div class="modal-back"><div class="modal"><div class="modal-ic">🎯</div><h3>問題を追加するタイミングです</h3>' +
      '<p>' + n.name + 'の「覚えた」が ' + pct(n.st.master, n.st.total) + '%（' + n.st.master + ' / ' + n.st.total + '）になりました。</p>' +
      '<p class="note" style="margin-top:8px">新しい問題を足すと、さらに力がつきます。Claudeに「' + n.name + 'の問題を追加して」と伝えてください。</p>' +
      '<button class="btn dark center" style="margin:18px 0 0" data-a="ack" data-k="' + n.key + '" data-n="' + n.st.total + '">わかりました</button></div></div>';
  }

  // ---------- 音声（端末の読み上げ機能を使う） ----------
  // cb(省略可)：{start, end, err} 読み上げの開始・終了・失敗を知らせる(1回だけ再生モードで使う)。読み上げを始められたら true を返す
  function hookUtter(u, cb, isLast) {
    if (!cb) return;
    u.onstart = function () { if (cb.start) cb.start(); };
    u.onerror = function (ev) { if (cb.err) cb.err(ev); };
    if (isLast) u.onend = function () { if (cb.end) cb.end(); };
  }
  function speak(text, rate, cb) {
    try {
      if (!('speechSynthesis' in window)) return false;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = DECK.lang; u.rate = rate || 0.9;
      hookUtter(u, cb, true);
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; /* 読み上げできなくても学習は続けられる */ }
  }

  // 会話の読み上げ：男性・女性で声を切りかえる(端末に声が複数あるとき)。1つしかないときは、声の高さで区別する
  function pickVoices() {
    let list = [];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    const en = list.filter(function (v) { return /^en/i.test(v.lang); });
    function find(names) {
      for (let i = 0; i < names.length; i++) {
        const v = en.filter(function (x) { return x.name.indexOf(names[i]) === 0; })[0];
        if (v) return v;
      }
      return null;
    }
    return { F: find(['Samantha', 'Ava', 'Allison', 'Susan', 'Karen', 'Moira', 'Tessa', 'Victoria', 'Zoe']),
             M: find(['Daniel', 'Alex', 'Aaron', 'Fred', 'Tom', 'Oliver', 'Arthur', 'Gordon', 'Rishi']) };
  }
  function speakConv(turns, rate, cb) {
    try {
      if (!('speechSynthesis' in window)) return false;
      window.speechSynthesis.cancel();
      const V = pickVoices();
      const two = V.F && V.M && V.F !== V.M;
      turns.forEach(function (t, ti) {
        const u = new SpeechSynthesisUtterance(t[1]);
        u.lang = DECK.lang; u.rate = rate || 0.9;
        hookUtter(u, cb, ti === turns.length - 1);
        const v = t[0] === 'M' ? V.M : V.F;
        if (v) u.voice = v;
        if (!two) u.pitch = t[0] === 'M' ? 0.75 : 1.2;     // 声が1つのときは高さで区別する
        window.speechSynthesis.speak(u);
      });
      return true;
    } catch (e) { return false; /* 読み上げできなくても学習は続けられる */ }
  }

  function stopSpeech() { try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* 何もしない */ } }

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2400);
  }

  // =====================================================================
  //  画面を作る部分
  // =====================================================================
  function render(keepScroll) {
    const y = window.scrollY;
    if (ui.session) {
      document.body.classList.add('in-session');
      $app.innerHTML = renderSession();
    } else {
      document.body.classList.remove('in-session');
      stopSpeech();
      $app.innerHTML = ui.tab === 'home' ? renderHome() : ui.tab === 'words' ? renderWords() : ui.tab === 'grammar' ? renderGrammar() : renderSettings();
    }
    document.querySelectorAll('#tabs button').forEach(function (b) {
      b.classList.toggle('on', !ui.session && b.dataset.t === ui.tab);
    });
    window.scrollTo(0, keepScroll ? y : 0);
    // ミニテストの問題を解いている間だけ、制限時間のタイマーを動かす
    const s = ui.session;
    if (s && s.type === 'test' && s.phase === 'test') { if (!ui.timer) ui.timer = setInterval(tickTest, 200); }
    else stopTimer();
  }

  // ----- ホーム -----
  function ringHtml(n, goal) {
    const r = 52, c = 2 * Math.PI * r, p = Math.min(1, n / goal);
    return '<div class="ring-wrap"><svg class="ring" viewBox="0 0 120 120">' +
      '<circle class="ring-bg" cx="60" cy="60" r="' + r + '"/>' +
      '<circle class="ring-fg' + (n >= goal ? ' done' : '') + '" cx="60" cy="60" r="' + r + '" transform="rotate(-90 60 60)" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - p)).toFixed(1) + '"/></svg>' +
      '<div class="ring-text"><b>' + n + '<small>/ ' + goal + '</small></b><span>今日の解答</span></div></div>';
  }

  function renderHome() {
    const t = today(), d = todayStat(), goal = state.goal;
    const left = Math.max(0, goal - d.n);
    const cl = curLevel();
    const dueAll = dueWords(null).length + dueGrammar('all', null).length + dueListening(null).length;   // 全レベルの復習待ち
    const due = dueWords(cl).length;                                         // 選んだレベルの復習待ち
    const dueG = dueGrammar('all', cl).length;
    const unseenG = GQS.filter(function (q) { return !state.cards[q.id] && q.level === cl; }).length;
    const unseen = WORDS.filter(function (w) { return !state.cards[w.id] && w.lv === cl; }).length;
    const dueL = dueListening(cl).length;
    const unseenL = LQS.filter(function (q) { return !state.cards[q.id] && q.level === cl; }).length;
    const lv = levelOf(state.xp), a = levelStart(lv), b = levelStart(lv + 1);
    const xpPct = Math.round(((state.xp - a) / (b - a)) * 100);
    const dt = new Date();
    const dateLabel = (dt.getMonth() + 1) + '月' + dt.getDate() + '日(' + '日月火水木金土'[dt.getDay()] + ')';
    const daysLeft = Math.max(0, daysBetween(t, GOAL_END));

    let h = '<div class="home-head"><h1 class="home-title">TOEIC Quest</h1><span class="date">' + dateLabel + '</span></div>';
    h += '<div class="hero">' + ringHtml(d.n, goal) + '<div class="hero-msg">' +
      (left > 0 ? '<h2>今日はあと ' + left + ' 問</h2><p>単語・文法・リスニング、どれを解いても数えられます</p>'
                : '<h2>今日のミッション達成！</h2><p>よくがんばりました。続けて学ぶこともできます</p>') +
      '</div></div>';
    h += '<div class="meta"><div>継続<b>' + streakNow() + ' 日</b></div><div>レベル<b>Lv.' + lv + '</b></div>' +
         '<div>復習待ち<b>' + dueAll + ' 問</b></div><div>目標(2027年末)まで<b>' + daysLeft + ' 日</b></div></div>';
    h += '<div class="xp-line"><div class="row"><span>経験値 <b>' + state.xp + ' XP</b></span><span>次のレベルまで ' + (b - state.xp) + ' XP</span></div>' +
         '<div class="bar a"><i style="width:' + xpPct + '%"></i></div></div>';
    h += '<div class="seg"><button data-a="htab" data-h="today" class="' + (ui.homeTab === 'today' ? 'on' : '') + '">今日の学習</button>' +
         '<button data-a="htab" data-h="progress" class="' + (ui.homeTab === 'progress' ? 'on' : '') + '">進捗</button></div>';

    if (ui.homeTab === 'today') {
      // 挑戦レベルと、小さな4つのカード(2×2)
      function mcard(cls, action, mode, title, sub, off) {
        return '<button class="mcard ' + cls + (off ? ' off' : '') + '" data-a="' + action + '"' + (mode ? ' data-m="' + mode + '"' : '') +
               '><b>' + title + '</b><small>' + sub + '</small></button>';
      }
      h += levelChips();
      h += '<div class="grid2">' +
        mcard('dark', 'learn', '', '新しい単語', unseen ? NEW_PER_SESSION + '語ずつ・残り' + unseen + '語' : 'このレベルは学習済み', !unseen) +
        mcard('dark', 'gstart', 'all', '文法を解く', (dueG || unseenG) ? GRAMMAR_PER_SESSION + '問・残り' + unseenG + '問' : 'このレベルは解き終えた', !(dueG || unseenG)) +
        mcard('acc', 'review', '', '単語を復習', due ? due + '語 待ち' : '待ちなし', !due) +
        mcard('acc', 'gstart', 'review', '文法を復習', dueG ? dueG + '問 待ち' : '待ちなし', !dueG) +
        '</div>';
      h += '<button class="mcard dark wide listen' + ((dueL || unseenL) ? '' : ' off') + '" data-a="lstart" data-m="all"><b>🎧 リスニング</b><small>' +
           ((dueL || unseenL) ? (dueL ? '復習 ' + dueL + '問・' : '') + LISTEN_PER_SESSION + '問・残り' + unseenL + '問' + (state.lonce ? '・1回だけ' : '') : 'このレベルは解き終えた') + '</small></button>';
    } else {
      h += renderProgress();
    }
    return h + noticeHtml();
  }


  // ---------- バッジ ----------
  // 条件を満たした日が state.badges に残る(あとで記録が減っても、取ったバッジは消えない)
  function cntMastered(list) { return list.filter(function (x) { const c = state.cards[x.id]; return c && c.box >= MASTER_BOX; }).length; }
  function cntSeen(list) { return list.filter(function (x) { return state.cards[x.id]; }).length; }
  const BADGES = [
    { id: 's3',  icon: '🔥', name: '3日連続',        desc: '目標を3日続けて達成',        ok: function () { return streakNow() >= 3; } },
    { id: 's7',  icon: '🔥', name: '7日連続',        desc: '目標を7日続けて達成',        ok: function () { return streakNow() >= 7; } },
    { id: 's30', icon: '🏆', name: '30日連続',       desc: '目標を30日続けて達成',       ok: function () { return streakNow() >= 30; } },
    { id: 'n100', icon: '✏️', name: '100問',         desc: '累計100問を解いた',          ok: function () { return state.totalN >= 100; } },
    { id: 'n500', icon: '📘', name: '500問',         desc: '累計500問を解いた',          ok: function () { return state.totalN >= 500; } },
    { id: 'n1000', icon: '🎓', name: '1000問',       desc: '累計1000問を解いた',         ok: function () { return state.totalN >= 1000; } },
    { id: 'w30', icon: '🔤', name: '単語30語',       desc: '単語を30語覚えた',           ok: function () { return cntMastered(WORDS) >= 30; } },
    { id: 'w100', icon: '🔤', name: '単語100語',     desc: '単語を100語覚えた',          ok: function () { return cntMastered(WORDS) >= 100; } },
    { id: 'g30', icon: '📝', name: '文法30問',       desc: '文法を30問覚えた',           ok: function () { return cntMastered(GQS) >= 30; } },
    { id: 'g100', icon: '📝', name: '文法100問',     desc: '文法を100問覚えた',          ok: function () { return cntMastered(GQS) >= 100; } },
    { id: 'l30', icon: '🎧', name: 'リスニング30問', desc: 'リスニングを30問解いた',     ok: function () { return cntSeen(LQS) >= 30; } },
    { id: 'l70', icon: '🎧', name: 'リスニング制覇', desc: 'リスニングの全問を解いた',   ok: function () { return LQS.length > 0 && cntSeen(LQS) >= LQS.length; } },
    { id: 'test', icon: '⏱️', name: 'ミニテスト',    desc: 'ミニテストを1回やりきった',  ok: function () { return (state.tests || []).length >= 1; } },
    { id: 'lv5', icon: '⭐', name: 'Lv.5',            desc: 'レベル5に到達',              ok: function () { return levelOf(state.xp) >= 5; } },
    { id: 'lv10', icon: '🌟', name: 'Lv.10',          desc: 'レベル10に到達',             ok: function () { return levelOf(state.xp) >= 10; } }
  ];
  function checkBadges() {
    const got = [];
    BADGES.forEach(function (b) {
      if (!state.badges[b.id] && b.ok()) { state.badges[b.id] = today(); got.push(b); }
    });
    if (got.length) toast('🏅 バッジ獲得：' + got.map(function (b) { return b.name; }).join('、'));
  }
  function badgesHtml() {
    const n = BADGES.filter(function (b) { return state.badges[b.id]; }).length;
    let h = '<div class="tier-title">バッジ（' + n + ' / ' + BADGES.length + '）</div><div class="bdgs">';
    BADGES.forEach(function (b) {
      const d = state.badges[b.id];
      h += '<div class="bdg' + (d ? ' on' : '') + '"><span class="ic">' + (d ? b.icon : '🔒') + '</span><b>' + b.name + '</b><small>' + (d ? d.replace(/-/g, '/') : b.desc) + '</small></div>';
    });
    return h + '</div>';
  }

  // ---------- 記録のグラフ(直近14日) ----------
  function chartHtml() {
    const t = today(), days = [];
    for (let i = 13; i >= 0; i--) { const k = addDays(t, -i); days.push({ k: k, d: state.days[k] || { n: 0, c: 0 } }); }
    const max = Math.max(state.goal, Math.max.apply(null, days.map(function (x) { return x.d.n; })));
    const sum = days.reduce(function (a, x) { return a + x.d.n; }, 0);
    const act = days.filter(function (x) { return x.d.n > 0; }).length;
    function lab(k) { return Number(k.slice(8)); }
    let h = '<div class="card"><h3>解いた問題数</h3><p class="sub">直近14日（点線は1日の目標 ' + state.goal + '問）</p><div class="chart">';
    h += '<i class="goalline" style="bottom:calc(16px + (100% - 30px) * ' + (state.goal / max).toFixed(3) + ')"></i>';
    days.forEach(function (x) {
      const hit = x.d.n >= state.goal;
      h += '<div class="col"><span class="v">' + (x.d.n || '') + '</span><div class="barv"><i class="' + (hit ? 'hit' : '') + '" style="height:' + Math.round(x.d.n / max * 100) + '%"></i></div><span class="d">' + lab(x.k) + '</span></div>';
    });
    h += '</div><p class="legend">濃い色：目標を達成した日　／　合計 ' + sum + ' 問・学習した日 ' + act + ' 日</p></div>';
    h += '<div class="card"><h3>正答率の推移</h3><p class="sub">直近14日（解いた日だけ表示）</p><div class="chart acc">';
    days.forEach(function (x) {
      const r = x.d.n ? pct(x.d.c, x.d.n) : null;
      h += '<div class="col"><span class="v">' + (r === null ? '' : r) + '</span><div class="barv"><i class="g" style="height:' + (r === null ? 0 : r) + '%"></i></div><span class="d">' + lab(x.k) + '</span></div>';
    });
    return h + '</div><p class="legend">数字は正答率（%）です。</p></div>';
  }

  function renderProgress() {
    let h = '<div class="tiles">' +
      '<div class="tile"><b>' + state.totalN + '</b><span>累計解答数</span></div>' +
      '<div class="tile"><b>' + (state.totalN ? pct(state.totalC, state.totalN) + '%' : '—') + '</b><span>全体の正答率</span></div>' +
      '<div class="tile"><b>' + streakNow() + '日</b><span>継続日数</span></div></div>';
    h += chartHtml() + badgesHtml();
    h += '<div class="tier-title" style="margin-top:6px">単語</div>';
    LEVELS.forEach(function (L) {
      const s = tierStats(L.lv);
      h += '<div class="card"><div class="tier-head"><h3>' + lvTitle(L) + '</h3><span class="sub">単語 ' + s.total + ' 語</span></div>' +
        '<div class="stats2"><div><small>正答率</small><b>' + (s.acc === null ? '—' : s.acc + '%') + '</b></div>' +
        '<div><small>覚えた単語</small><b>' + s.master + '<small style="display:inline"> / ' + s.total + '</small></b></div></div>' +
        '<div class="bars"><div class="bar"><i style="width:' + pct(s.seen, s.total) + '%"></i></div>' +
        '<div class="bar g"><i style="width:' + pct(s.master, s.total) + '%"></i></div></div>' +
        '<p class="legend">上のバー：学習した単語（' + s.seen + '語）／下のバー：覚えた単語（' + s.master + '語）</p></div>';
    });
    h += '<div class="tier-title">文法</div>';
    LEVELS.forEach(function (L) {
      const s = levelStats(L.lv);
      h += '<div class="card"><div class="tier-head"><h3>' + lvTitle(L) + '</h3><span class="sub">問題 ' + s.total + ' 問</span></div>' +
        '<div class="stats2"><div><small>正答率</small><b>' + (s.acc === null ? '—' : s.acc + '%') + '</b></div>' +
        '<div><small>覚えた問題</small><b>' + s.master + '<small style="display:inline"> / ' + s.total + '</small></b></div></div>' +
        '<div class="bars"><div class="bar"><i style="width:' + pct(s.seen, s.total) + '%"></i></div>' +
        '<div class="bar g"><i style="width:' + pct(s.master, s.total) + '%"></i></div></div>' +
        '<p class="legend">上のバー：解いた問題（' + s.seen + '問）／下のバー：覚えた問題（' + s.master + '問）</p></div>';
    });
    h += '<div class="tier-title">リスニング</div>';
    LEVELS.forEach(function (L) {
      const s = listenStats(L.lv);
      h += '<div class="card"><div class="tier-head"><h3>' + lvTitle(L) + '</h3><span class="sub">問題 ' + s.total + ' 問</span></div>' +
        '<div class="stats2"><div><small>正答率</small><b>' + (s.acc === null ? '—' : s.acc + '%') + '</b></div>' +
        '<div><small>覚えた問題</small><b>' + s.master + '<small style="display:inline"> / ' + s.total + '</small></b></div></div>' +
        '<div class="bars"><div class="bar"><i style="width:' + pct(s.seen, s.total) + '%"></i></div>' +
        '<div class="bar g"><i style="width:' + pct(s.master, s.total) + '%"></i></div></div>' +
        '<p class="legend">上のバー：解いた問題（' + s.seen + '問）／下のバー：覚えた問題（' + s.master + '問）</p></div>';
    });
    return h;
  }

  // ----- 単語一覧 -----
  function renderWords() {
    const seen = Object.keys(state.cards).length;
    const mastered = WORDS.filter(function (w) { return isMastered(w.id); }).length;
    let h = '<h1 class="page-title">単語</h1>';
    h += '<div class="card"><p class="sub">学習した単語</p><h3 style="font-size:30px">' + seen + ' <small style="font-size:16px;color:var(--sub)">/ ' + WORDS.length + ' 語</small></h3>' +
         '<p class="sub" style="margin-top:6px">そのうち覚えた単語：' + mastered + ' 語</p></div>';
    h += '<p class="note" style="margin-bottom:6px">単語をタップすると、例文と読み上げが見られます。</p>';
    LEVELS.forEach(function (L) {
      h += '<div class="tier-title">' + lvTitle(L) + '</div>';
      WORDS.filter(function (w) { return w.lv === L.lv; }).forEach(function (w) {
        const c = state.cards[w.id];
        const cls = !c ? '' : (c.box >= MASTER_BOX ? 's2' : 's1');
        const open = ui.openWord === w.id;
        h += '<button class="wrow" data-a="wd" data-id="' + esc(w.id) + '"><div class="l1"><span class="dot ' + cls + '"></span>' +
             '<span class="en">' + esc(w.en) + '</span><span class="ja">' + esc(w.ja) + '</span></div>' +
             (open ? '<div class="detail"><div>' + esc(w.ex) + '</div><div class="exja">' + esc(w.exJa) + '</div>' +
                     '<span class="mini" data-a="speak" data-t="' + esc(w.en) + '" style="margin-top:10px">🔊 読み上げ</span></div>' : '') +
             '</button>';
      });
    });
    h += '<p class="legend" style="margin-top:14px">● 灰色：未学習　● 赤：学習中　● 緑：覚えた</p>';
    return h;
  }

  // ----- 設定 -----
  function renderSettings() {
    let h = '<h1 class="page-title">設定</h1>';
    h += '<div class="card"><div class="set-row"><div><b>1日の目標</b><div class="sub">解答する問題数</div></div></div><div class="chips">';
    [10, 20, 30, 50].forEach(function (n) {
      h += '<button class="chip ' + (state.goal === n ? 'on' : '') + '" data-a="goal" data-n="' + n + '">' + n + '問</button>';
    });
    h += '</div></div>';
    h += '<div class="card"><div class="set-row"><div><b>答えたときの読み上げ</b><div class="sub">回答すると英単語を読み上げます</div></div>' +
         '<button class="chip ' + (state.voice ? 'on' : '') + '" data-a="voice">' + (state.voice ? 'オン' : 'オフ') + '</button></div></div>';
    h += '<div class="card"><div class="set-row"><div><b>リスニングの再生</b><div class="sub">本番モードは、音声が1回だけ流れます(答えたあとは聞き直せます)</div></div></div><div class="chips">' +
         '<button class="chip ' + (state.lonce ? '' : 'on') + '" data-a="lmode" data-v="0">何度でも</button>' +
         '<button class="chip ' + (state.lonce ? 'on' : '') + '" data-a="lmode" data-v="1">1回だけ(本番モード)</button></div></div>';
    h += '<div class="card"><h3>記録の引き継ぎ・バックアップ</h3><p class="note" style="margin:6px 0">学習の記録は、この端末の中だけに保存されます。iPhoneとiPadで同じ記録を使うときや、端末の変更・Safariのデータ削除に備えるときに使います。</p>' +
         '<ol class="steps"><li>元の端末で「コピー」を押す</li><li>メモ・メッセージなどに貼り付けて、もう一方の端末へ送る</li><li>もう一方の端末で、この下の枠に貼り付けて「読み込む」を押す</li></ol>' +
         '<p class="note" style="margin:6px 0">※読み込むと、その端末の記録は置き換わります。2台を行き来するときは、使い終えた端末から新しい端末へ引き継いでください。</p>' +
         '<div class="btn-row"><button class="mini" data-a="export">バックアップを表示</button><button class="mini" data-a="copy">コピー</button></div>' +
         '<textarea id="backup" placeholder="ここにバックアップの文字が表示されます。復元するときは、ここに貼り付けて「読み込む」を押します。"></textarea>' +
         '<div class="btn-row"><button class="mini" data-a="import">読み込む</button></div></div>';
    h += '<div class="card"><h3>記録のリセット</h3><p class="note" style="margin:6px 0 12px">学習記録をすべて消して、最初からやり直します。</p>' +
         '<button class="mini danger" data-a="reset">すべて消す</button></div>';
    h += '<p class="note" style="text-align:center;margin-top:6px">TOEIC Quest　バージョン ' + APP_VERSION + '</p>' +
         '<p class="note" style="text-align:center">表示が古いときは、アプリを一度完全に閉じて開き直してください。</p>';
    return h;
  }

  // ----- 学習中 -----
  function sessionTop(label) {
    return '<div class="top"><button class="quit" data-a="quit">✕ やめる</button><span class="count">' + label + '</span></div>';
  }

  function renderSession() {
    const s = ui.session;
    if (s.type === 'listen') return s.phase === 'quiz' ? renderLQuiz(s) : renderResult(s);
    if (s.type === 'test') return s.phase === 'intro' ? renderTestIntro(s) : s.phase === 'test' ? renderTest(s) : renderTestResult(s);
    if (s.phase === 'cards') return renderCard(s);
    if (s.phase === 'quiz') return renderQuiz(s);
    return renderResult(s);
  }

  function renderCard(s) {
    const w = s.words[s.idx], last = s.idx === s.words.length - 1;
    let h = sessionTop('新しい単語 ' + (s.idx + 1) + ' / ' + s.words.length);
    h += '<div class="bar a"><i style="width:' + Math.round((s.idx / s.words.length) * 100) + '%"></i></div>';
    h += '<button class="flash" data-a="reveal"><div class="en">' + esc(w.en) + '</div><div class="pos">' + esc(w.pos) + '詞' + '</div>' +
         '<span class="say" data-a="speak" data-t="' + esc(w.en) + '">🔊</span>';
    h += s.revealed
      ? '<div class="ja">' + esc(w.ja) + '</div><div class="ex">' + esc(w.ex) + '</div><div class="exja">' + esc(w.exJa) + '</div>'
      : '<div class="tap">タップして意味を見る</div>';
    h += '</button>';
    h += '<button class="btn dark center" data-a="nextcard">' + (last ? 'クイズに進む' : '次へ') + '</button>';
    return h;
  }

  function renderQuiz(s) {
    if (s.qs[s.qi].g) return renderGQuiz(s);
    const q = s.qs[s.qi], answered = s.picked !== null;
    const en2ja = q.dir === 'en2ja';
    let h = sessionTop('問題 ' + (s.qi + 1) + ' / ' + s.qs.length);
    h += '<div class="bar a"><i style="width:' + Math.round((s.qi / s.qs.length) * 100) + '%"></i></div>';
    h += '<div class="q"><div class="label">' + (en2ja ? 'この英単語の意味は？' : 'この意味の英単語は？') + '</div>' +
         '<div class="word-row"><span class="word ' + (en2ja ? '' : 'ja') + '">' + esc(en2ja ? q.w.en : q.w.ja) + '</span>' +
         (en2ja ? '<span class="say sm" data-a="speak" data-t="' + esc(q.w.en) + '">🔊</span>' : '') + '</div></div>';
    h += '<div class="choices">';
    q.choices.forEach(function (c, i) {
      let cls = '';
      if (answered) cls = c.id === q.w.id ? 'ok' : (i === s.picked ? 'ng' : 'dim');
      h += '<button class="choice ' + cls + '" data-a="pick" data-i="' + i + '">' + esc(en2ja ? c.ja : c.en) + '</button>';
    });
    h += '</div>';
    if (answered) {
      h += '<div class="fb"><div class="v ' + (s.lastOk ? 'ok' : 'ng') + '">' + (s.lastOk ? '正解！ +' + XP_OK + ' XP' : '不正解') +
           (s.missionNow ? '<span class="mission">🎉 今日のミッション達成！</span>' : '') + '</div>' +
           '<div class="fb-w"><b>' + esc(q.w.en) + '</b> = ' + esc(q.w.ja) + '</div><div class="fb-ex">' + esc(q.w.ex) + '</div>' +
           '<div class="exja">' + esc(q.w.exJa) + '</div></div>';
      // 次へのボタンは画面の下に固定し、スクロールしなくても押せるようにする
      h += '<div class="next-bar"><button class="btn dark center" data-a="nextq">' + (s.qi === s.qs.length - 1 ? '結果を見る' : '次の問題へ') + '</button></div>';
    }
    return h;
  }

  // 「くわしい解説」：まちがいの選択肢それぞれの理由と、文法のポイント
  function explainHtml(it, mine) {
    let h = '<div class="more-box"><div class="mb-title">ほかの選択肢が正解でない理由</div>';
    // 自分が選んだ間違いの理由を先頭に出す
    it.wrong.slice().sort(function (a, b) { return (b[0] === mine) - (a[0] === mine); }).forEach(function (w) {
      h += '<div class="wx' + (w[0] === mine ? ' mine' : '') + '"><b>' + esc(w[0]) + (w[0] === mine ? '<i>あなたの答え</i>' : '') + '</b>' + esc(w[1]) + '</div>';
    });
    return h + '<div class="mb-title">文法のポイント</div><div class="pt">' + esc(it.point) + '</div></div>';
  }

  function renderGQuiz(s) {
    const q = s.qs[s.qi], it = q.item, answered = s.picked !== null;
    // 空欄(____)を、答える前は下線、答えたあとは正解の言葉に置きかえる
    const blank = answered ? '<span class="fill">' + esc(it.ans) + '</span>' : '<span class="blank">______</span>';
    const sentence = esc(it.s).replace('____', blank);
    let h = sessionTop('問題 ' + (s.qi + 1) + ' / ' + s.qs.length);
    h += '<div class="bar a"><i style="width:' + Math.round((s.qi / s.qs.length) * 100) + '%"></i></div>';
    h += '<div class="gq"><div class="label">' + esc(CAT_NAME[it.cat]) + '｜空欄に入る最も適切なものは？</div><div class="gsent">' + sentence + (answered ? '<div class="gja">' + esc(it.ja) + '</div>' : '') + '</div></div>';
    h += '<div class="choices">';
    q.choices.forEach(function (c, i) {
      let cls = '';
      if (answered) cls = c === it.ans ? 'ok' : (i === s.picked ? 'ng' : 'dim');
      h += '<button class="choice ' + cls + '" data-a="pick" data-i="' + i + '">' + esc(c) + '</button>';
    });
    h += '</div>';
    if (answered) {
      h += '<div class="fb"><div class="v ' + (s.lastOk ? 'ok' : 'ng') + '">' + (s.lastOk ? '正解！ +' + XP_OK + ' XP' : '不正解　正解は ' + esc(it.ans)) +
           (s.missionNow ? '<span class="mission">🎉 今日のミッション達成！</span>' : '') + '</div>' +
           '<div class="fb-ex">' + esc(it.why) +
           ' <button class="more" data-a="exp">' + (s.openExp ? 'とじる ▲' : 'くわしく ▼') + '</button></div>' +
           (s.openExp ? explainHtml(it, q.choices[s.picked]) : '') + '</div>';
      h += '<div class="next-bar"><button class="btn dark center" data-a="nextq">' + (s.qi === s.qs.length - 1 ? '結果を見る' : '次の問題へ') + '</button></div>';
    }
    return h;
  }

  // ----- リスニング -----
  function lText(it) {
    if (it.type === 'conv') return it.turns.map(function (t) { return t[1]; }).join(' ');
    return it.type === 'dict' ? it.s.replace('____', it.ans) : it.q;
  }   // 読み上げる文
  function lExplainHtml(it, mine) {
    let h = '<div class="more-box"><div class="mb-title">ほかの選択肢が正解でない理由</div>';
    it.wrong.slice().sort(function (a, b) { return (b[0] === mine) - (a[0] === mine); }).forEach(function (w) {
      h += '<div class="wx' + (w[0] === mine ? ' mine' : '') + '"><b>' + esc(w[0]) + (w[0] === mine ? '<i>あなたの答え</i>' : '') + '</b>' + esc(w[1]) + '</div>';
    });
    return h + '</div>';
  }
  function renderLQuiz(s) {
    const q = s.qs[s.qi], it = q.item, answered = s.picked !== null, T = LTYPE[it.type];
    let h = sessionTop('リスニング ' + (s.qi + 1) + ' / ' + s.qs.length);
    h += '<div class="bar a"><i style="width:' + Math.round((s.qi / s.qs.length) * 100) + '%"></i></div>';
    h += '<div class="gq"><div class="label">' + esc(T.name) + '｜' + esc(T.guide) + '</div>';
    let playBtn = '<button class="play" data-a="lplay"><span>▶</span> ' + (state.lonce ? 'もう一度聞く' : '再生') + '</button>';
    if (onceNow(s)) {
      const lp = s.lps[s.qi] || { st: 'idle', rescue: false };
      if (lp.st === 'done') playBtn = '<button class="play off" disabled>✓ 再生ずみ</button>';
      else if (lp.st === 'fail') playBtn = lp.rescue ? '<button class="play off" disabled>再生できませんでした</button>' : '<button class="play" data-a="lplay"><span>▶</span> もう一度だけ再生する</button>';
      else playBtn = '<button class="play off" disabled>🎧 再生中…</button>';
    }
    h += '<div class="lctl">' + playBtn +
         '<button class="chip' + (state.lslow ? '' : ' on') + '" data-a="lspeed" data-v="0">ふつう</button>' +
         '<button class="chip' + (state.lslow ? ' on' : '') + '" data-a="lspeed" data-v="1">ゆっくり</button></div>';
    if (it.type === 'dict') {
      const blank = answered ? '<span class="fill">' + esc(it.ans) + '</span>' : '<span class="blank">______</span>';
      h += '<div class="gsent">' + esc(it.s).replace('____', blank) + (answered ? '<div class="gja">' + esc(it.ja) + '</div>' : '') + '</div>';
    } else if (it.type === 'conv') {
      h += '<div class="gsent conv">';
      if (answered) {
        it.turns.forEach(function (t) { h += '<div class="turn"><i>' + (t[0] === 'M' ? '男' : '女') + '</i>' + esc(t[1]) + '</div>'; });
        h += '<div class="gja">' + esc(it.ja) + '</div>';
      } else {
        h += '<div class="lhide">🎧 会話は音声だけです。聞いてから選びましょう</div>';
      }
      h += '<div class="cq">' + esc(it.q) + '</div></div>';
    } else if (answered) {
      h += '<div class="gsent">' + esc(it.q) + '<div class="gja">' + esc(it.ja) + '</div></div>';
    } else {
      h += '<div class="gsent lhide">🎧 ' + (/\?\s*$/.test(it.q) ? '質問' : '発言') + 'は音声だけです。聞いてから選びましょう</div>';
    }
    h += '</div><div class="choices">';
    q.choices.forEach(function (c, i) {
      let cls = '';
      if (answered) cls = c === it.ans ? 'ok' : (i === s.picked ? 'ng' : 'dim');
      h += '<button class="choice ' + cls + '" data-a="lpick" data-i="' + i + '">' + esc(c) + '</button>';
    });
    h += '</div>';
    if (answered) {
      h += '<div class="fb"><div class="v ' + (s.lastOk ? 'ok' : 'ng') + '">' + (s.lastOk ? '正解！ +' + XP_OK + ' XP' : '不正解　正解は ' + esc(it.ans)) +
           (s.missionNow ? '<span class="mission">🎉 今日のミッション達成！</span>' : '') + '</div>' +
           '<div class="fb-ex">' + esc(it.why) +
           ' <button class="more" data-a="exp">' + (s.openExp ? 'とじる ▲' : 'くわしく ▼') + '</button></div>' +
           (s.openExp ? lExplainHtml(it, q.choices[s.picked]) : '') + '</div>';
      h += '<div class="next-bar"><button class="btn dark center" data-a="nextq">' + (s.qi === s.qs.length - 1 ? '結果を見る' : '次の問題へ') + '</button></div>';
    }
    return h;
  }

  function renderGrammar() {
    const lv = curLevel();
    const inLv = GQS.filter(function (q) { return q.level === lv; });
    const all = statsOf(inLv), dueG = dueGrammar('all', lv).length;
    let h = '<h1 class="page-title">文法</h1>' + levelChips();
    h += '<div class="card"><p class="sub">' + lvTitle(lvInfo(lv)) + ' の文法：解いた問題</p><h3 style="font-size:30px">' + all.seen +
         ' <small style="font-size:16px;color:var(--sub)">/ ' + all.total + ' 問</small></h3>' +
         '<p class="sub" style="margin-top:6px">覚えた問題：' + all.master + ' 問　正答率：' + (all.acc === null ? '—' : all.acc + '%') + '</p></div>';
    h += '<div class="grid2">' +
         '<button class="mcard dark' + ((dueG || all.seen < all.total) ? '' : ' off') + '" data-a="gstart" data-m="all"><b>今日の' + GRAMMAR_PER_SESSION + '問</b><small>復習を優先・全分野から</small></button>' +
         '<button class="mcard acc' + (dueG ? '' : ' off') + '" data-a="gstart" data-m="review"><b>間違えた問題を復習</b><small>' + (dueG ? dueG + '問 待ち' : '待ちなし') + '</small></button></div>';
    h += '<button class="mcard dark wide" data-a="tstart"><b>ミニテスト（制限時間つき）</b><small>LEVEL ' + lv + '・10問か20問・1問' + TEST_SECONDS + '秒・解説は最後にまとめて</small></button>';
    h += '<div class="tier-title">分野を選んで解く</div>';
    GR.topics.forEach(function (c) {
      const st = statsOf(inLv.filter(function (q) { return q.cat === c.id; }));
      if (!st.total) return;   // このレベルに問題がない分野は表示しない
      h += '<button class="wrow' + (st.total ? '' : ' off') + '" data-a="gstart" data-m="' + esc(c.id) + '"><div class="l1"><span class="en">' + esc(c.name) + '</span>' +
           '<span class="ja">' + (st.total ? '覚えた ' + st.master + ' / ' + st.total + '　›' : 'このレベルの問題はありません') + '</span></div>' +
           '<div class="bars" style="margin-top:8px"><div class="bar"><i style="width:' + pct(st.seen, st.total) + '%"></i></div>' +
           '<div class="bar g"><i style="width:' + pct(st.master, st.total) + '%"></i></div></div></button>';
    });
    h += '<p class="legend">上のバー：解いた問題／下のバー：覚えた問題。問題はTOEIC公式ではなくオリジナルで、レベルは目安です。</p>';
    return h;
  }

  // ----- ミニテスト -----
  function testPool() { const lv = curLevel(); return GQS.filter(function (q) { return q.level === lv; }); }

  function renderTestIntro(s) {
    const lv = curLevel(), P = testPool().length;
    const opts = [10, 20].filter(function (n) { return n <= P; });
    if (!opts.length || P < 10) opts.splice(0, opts.length, P);
    let h = sessionTop('ミニテスト');
    h += '<div class="t-intro"><h2>ミニテスト</h2><p class="sub">' + esc(lvTitle(lvInfo(lv))) + ' の文法から出題します</p>' +
         '<ul class="rules"><li>1問 ' + TEST_SECONDS + ' 秒の制限時間があります（時間切れは不正解になります）</li>' +
         '<li>答えると、すぐ次の問題に進みます</li>' +
         '<li>解説は、最後にまとめて見られます</li>' +
         '<li>まちがえた問題は、自動で復習に入ります</li></ul>';
    opts.forEach(function (n) {
      h += '<button class="btn dark center" data-a="tgo" data-n="' + n + '">' + n + '問で始める' + (n === P && P < 10 ? '（このレベルの全問）' : '') + '</button>';
    });
    const last = (state.tests || [])[0];
    if (last) {
      const dp = last.d.split('-');
      h += '<p class="note" style="margin-top:12px">前回：' + Number(dp[1]) + '/' + Number(dp[2]) + '　LEVEL ' + last.lv + '　' + last.c + ' / ' + last.n + '問（' + pct(last.c, last.n) + '%）</p>';
    }
    return h + '</div>';
  }

  function renderTest(s) {
    const q = s.qs[s.qi], it = q.item;
    let h = sessionTop('問題 ' + (s.qi + 1) + ' / ' + s.qs.length);
    h += '<div class="bar a"><i style="width:' + Math.round((s.qi / s.qs.length) * 100) + '%"></i></div>';
    h += '<div class="tmr"><span id="tm-text">あと ' + TEST_SECONDS + ' 秒</span><div class="tbar"><i id="tm-fill" style="width:100%"></i></div></div>';
    h += '<div class="gq"><div class="label">空欄に入る最も適切なものは？</div><div class="gsent">' + esc(it.s).replace('____', '<span class="blank">______</span>') + '</div></div>';
    h += '<div class="choices">';
    q.choices.forEach(function (c, i) { h += '<button class="choice" data-a="tpick" data-i="' + i + '">' + esc(c) + '</button>'; });
    return h + '</div>';
  }

  function renderTestResult(s) {
    const n = s.qs.length, p = pct(s.correct, n), lv = s.level, lv1 = levelOf(state.xp);
    let msg;
    if (p >= 80) msg = lv < LEVELS.length ? 'LEVEL ' + lv + ' は安定しています。LEVEL ' + (lv + 1) + ' に進んでみましょう。' : 'LEVEL ' + lv + ' は安定しています。この調子です。';
    else if (p >= 60) msg = 'あと少しです。まちがえた問題を見直して、もう一度挑戦しましょう。';
    else msg = 'LEVEL ' + lv + ' をもう少し練習しましょう。解説を読んで、復習に取り組みましょう。';
    let h = '<div class="result"><p>ミニテスト 結果</p><div class="big">' + s.correct + '<small> / ' + n + ' 問正解（' + p + '%）</small></div>' +
            '<div class="gain">+' + (s.correct * XP_OK + XP_DONE) + ' XP（やりきりボーナス +' + XP_DONE + '）</div>';
    if (s.mission) h += '<div class="lvup">🎉 今日のミッション達成！</div>';
    if (lv1 > s.lv0) h += '<div class="lvup">🎉 レベルアップ！ Lv.' + lv1 + '</div>';
    h += '<p class="t-msg">' + msg + '<br><span class="note">これは目安で、TOEICの点数の予想ではありません。</span></p></div>';

    // 分野ごとの正解数
    const by = {};
    s.answers.forEach(function (a) { const t = a.item.cat; by[t] = by[t] || { c: 0, n: 0 }; by[t].n++; if (a.ok) by[t].c++; });
    h += '<div class="card"><div class="tier-head"><h3>分野ごとの結果</h3></div>';
    GR.topics.forEach(function (t) {
      const b = by[t.id]; if (!b) return;
      h += '<div class="t-row"><span>' + esc(t.name) + '</span><b class="' + (b.c === b.n ? 'good' : (b.c === 0 ? 'bad' : '')) + '">' + b.c + ' / ' + b.n + '</b></div>';
    });
    h += '</div>';

    // まちがえた問題の見直し
    const wrong = s.answers.filter(function (a) { return !a.ok; });
    if (wrong.length) {
      h += '<div class="tier-title">見直し（まちがえた ' + wrong.length + ' 問・復習に入りました）</div>';
      s.answers.forEach(function (a, i) {
        if (a.ok) return;
        const it = a.item;
        h += '<div class="rv"><div class="gsent">' + esc(it.s).replace('____', '<span class="fill">' + esc(it.ans) + '</span>') + '<div class="gja">' + esc(it.ja) + '</div></div>' +
             '<div class="rv-me">あなたの答え：<b>' + (a.picked === null ? '時間切れ' : esc(a.picked)) + '</b>　正解：<b>' + esc(it.ans) + '</b></div>' +
             '<div class="fb-ex">' + esc(it.why) + ' <button class="more" data-a="tres" data-i="' + i + '">' + (s.openRes === i ? 'とじる ▲' : 'くわしく ▼') + '</button></div>' +
             (s.openRes === i ? explainHtml(it, a.picked) : '') + '</div>';
      });
    }
    h += '<div style="margin-top:18px"><button class="btn primary" data-a="tstart"><span>もう一度ミニテスト</span><span class="go">›</span></button>' +
         '<button class="btn line" data-a="tab" data-tab="grammar"><span>文法の画面に戻る</span><span class="go">›</span></button>' +
         '<button class="btn line" data-a="home"><span>ホームに戻る</span><span class="go">›</span></button></div>';
    return h;
  }

  function renderResult(s) {
    const lv1 = levelOf(state.xp);
    let h = '<div class="result"><p>おつかれさまでした！</p>' +
      '<div class="big">' + s.correct + '<small> / ' + s.qs.length + ' 問正解</small></div>' +
      '<div class="gain">+' + (s.correct * XP_OK + XP_DONE) + ' XP（やりきりボーナス +' + XP_DONE + '）</div>';
    if (lv1 > s.lv0) h += '<div class="lvup">🎉 レベルアップ！ Lv.' + lv1 + '</div>';
    h += '<div style="margin-top:20px">';
    if (s.type === 'listen') {
      h += '<button class="btn primary" data-a="lstart" data-m="all"><span>続けてリスニングを解く</span><span class="go">›</span></button>';
    } else if (s.type === 'grammar') {
      h += '<button class="btn primary" data-a="gstart" data-m="' + esc(s.mode) + '"><span>続けて文法を解く</span><span class="go">›</span></button>' +
           '<button class="btn line" data-a="tab" data-tab="grammar"><span>文法の画面に戻る</span><span class="go">›</span></button>';
    } else {
      if (s.type === 'learn') h += '<button class="btn primary" data-a="learn"><span>続けて新しい単語を学ぶ</span><span class="go">›</span></button>';
      h += '<button class="btn line" data-a="review"><span>復習する</span><span class="go">›</span></button>';
    }
    h += '<button class="btn line" data-a="home"><span>ホームに戻る</span><span class="go">›</span></button></div></div>';
    return h;
  }

  // =====================================================================
  //  学習の進行
  // =====================================================================
  function makeQ(w, dir) {
    const pool = WORDS.filter(function (x) { return x.id !== w.id && x.ja !== w.ja && x.en !== w.en; });
    // まちがいの選択肢は、同じレベル・同じ品詞のものを優先(難しさに差が出ないように)
    function rank(x) { return (x.tier === w.tier ? 0 : 2) + (x.pos === w.pos ? 0 : 1); }
    const wrong = shuffle(pool).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 3);
    return { w: w, dir: dir, choices: shuffle([w].concat(wrong)) };
  }

  function startLearn() {
    const ws = newWords(NEW_PER_SESSION, curLevel());
    if (!ws.length) { toast('このレベルの新しい単語は、すべて学習済みです'); return; }
    ui.session = { type: 'learn', phase: 'cards', words: ws, idx: 0, revealed: false,
                   qs: [], qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false };
    render();
  }

  function startReview() {
    const ws = dueWords(curLevel()).slice(0, REVIEW_PER_SESSION);
    if (!ws.length) { toast('このレベルの復習はありません'); return; }
    const qs = shuffle(ws).map(function (w) {
      const c = state.cards[w.id];
      // 箱3以上の単語は、半分の確率で「意味→英単語」の問題にする
      return makeQ(w, (c.box >= 3 && Math.random() < 0.5) ? 'ja2en' : 'en2ja');
    });
    ui.session = { type: 'review', phase: 'quiz', words: ws, idx: 0, revealed: false,
                   qs: qs, qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false };
    render();
  }

  function makeGQ(it) {
    // 不正解は [選択肢, 理由] の組なので、ボタンには選択肢の文字だけを使う
    return { g: true, item: it, choices: shuffle([it.ans].concat(it.wrong.map(function (w) { return w[0]; }))) };
  }

  function startGrammar(mode) {
    const lv = curLevel();
    let items;
    if (mode === 'review') {
      items = dueGrammar('all', lv).slice(0, GRAMMAR_PER_SESSION);
    } else {
      items = dueGrammar(mode, lv).slice(0, GRAMMAR_PER_SESSION);   // 復習が先
      if (items.length < GRAMMAR_PER_SESSION) items = items.concat(newGrammar(mode, GRAMMAR_PER_SESSION - items.length, lv));
    }
    if (!items.length) { toast(mode === 'review' ? 'このレベルの復習はありません' : 'このレベルの問題は、すべて解きました'); return; }
    ui.session = { type: 'grammar', mode: mode, phase: 'quiz', words: [], idx: 0, revealed: false,
                   qs: shuffle(items).map(makeGQ), qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false };
    render();
  }

  function makeLQ(it) {
    return { l: true, item: it, choices: shuffle([it.ans].concat(it.wrong.map(function (w) { return w[0]; }))) };
  }
  function startListening(mode) {
    const lv = curLevel();
    let items = dueListening(lv).slice(0, LISTEN_PER_SESSION);          // 復習が先
    if (mode !== 'review' && items.length < LISTEN_PER_SESSION) items = items.concat(newListening(LISTEN_PER_SESSION - items.length, lv));
    if (!items.length) { toast('このレベルのリスニングは、すべて解きました'); return; }
    ui.session = { type: 'listen', mode: mode, phase: 'quiz', words: [], idx: 0, revealed: false,
                   qs: shuffle(items).map(makeLQ), qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false, lps: {} };
    render();
    playListen();
  }
  // 読み上げ(端末によっては、自動で再生されないことがあります。そのときは「再生」を押します)
  // 「1回だけ」モード：問題ごとに lps[問題の番号] = { st: 'idle'|'playing'|'done'|'fail', rescue: 救済を使ったか } を持つ
  function onceNow(s) { return !!state.lonce && s.picked === null; }
  function playListen() {
    const s = ui.session;
    if (!s || s.type !== 'listen' || s.phase !== 'quiz') return;
    const it = s.qs[s.qi].item, rate = state.lslow ? 0.65 : 0.9;
    let cb = null, lp = null;
    if (onceNow(s)) {
      const qi = s.qi;
      lp = s.lps[qi] || (s.lps[qi] = { st: 'idle', rescue: false });
      if (lp.st === 'playing' || lp.st === 'done') return;                 // 1回だけ：2回目は流さない
      if (lp.st === 'fail') { if (lp.rescue) return; lp.rescue = true; }  // 失敗したときだけ、もう1回
      lp.st = 'playing'; lp.started = false;
      const alive = function () { return ui.session === s && s.qi === qi && lp.st === 'playing' && s.picked === null; };
      const finish = function (st) { if (!alive()) return; clearTimeout(lp.t1); clearTimeout(lp.t2); lp.st = st; render(true); };
      cb = { start: function () { lp.started = true; clearTimeout(lp.t1); },
             end: function () { finish('done'); },
             err: function (ev) { if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return; finish('fail'); } };
      clearTimeout(lp.t1); clearTimeout(lp.t2);
      lp.t1 = setTimeout(function () { if (alive() && !lp.started) finish('fail'); }, 3000);   // 3秒たっても始まらない＝再生失敗
      const words = lText(it).split(/\s+/).length;
      lp.t2 = setTimeout(function () { finish('done'); }, Math.round((words * 0.55 / (rate / 0.9) + 4) * 1000));   // 終了の知らせが来ないときの保険
    }
    const ok = it.type === 'conv' ? speakConv(it.turns, rate, cb) : speak(lText(it), rate, cb);
    if (lp && !ok) { lp.st = 'fail'; clearTimeout(lp.t1); clearTimeout(lp.t2); }
    if (lp) render(true);   // ボタンの表示(再生中…など)を最新にする
  }
  function lpick(i) {
    const s = ui.session;
    if (!s || s.type !== 'listen' || s.phase !== 'quiz' || s.picked !== null) return;
    const q = s.qs[s.qi];
    const ok = q.choices[i] === q.item.ans;
    s.picked = i; s.lastOk = ok; s.missionNow = false; s.openExp = false;
    record(q.item.id, ok, s);
    render(true);
  }

  // ----- ミニテストの進行 -----
  function stopTimer() { if (ui.timer) { clearInterval(ui.timer); ui.timer = null; } }

  function tickTest() {
    const s = ui.session;
    if (!s || s.type !== 'test' || s.phase !== 'test') { stopTimer(); return; }
    const ms = s.deadline - Date.now(), sec = Math.max(0, Math.ceil(ms / 1000));
    const tx = document.getElementById('tm-text'), fl = document.getElementById('tm-fill');
    if (tx) { tx.textContent = 'あと ' + sec + ' 秒'; tx.classList.toggle('low', sec <= 10); }
    if (fl) { fl.style.width = Math.max(0, ms / (TEST_SECONDS * 1000) * 100) + '%'; fl.classList.toggle('low', sec <= 10); }
    if (ms <= 0) answerTest(null);      // 時間切れ：不正解にして次へ
  }

  function startTestIntro() {
    ui.session = { type: 'test', phase: 'intro', correct: 0, answers: [] };
    render();
  }

  function startTest(n) {
    const items = shuffle(testPool()).slice(0, n);
    if (!items.length) { toast('このレベルの問題がありません'); return; }
    ui.session = { type: 'test', phase: 'test', level: curLevel(), qs: items.map(makeGQ), qi: 0, answers: [], correct: 0,
                   lv0: levelOf(state.xp), missionNow: false, mission: false, openRes: null, deadline: Date.now() + TEST_SECONDS * 1000 };
    render();
  }

  // i は選んだ選択肢の番号。null なら時間切れ
  function answerTest(i) {
    const s = ui.session;
    if (!s || s.type !== 'test' || s.phase !== 'test') return;
    const q = s.qs[s.qi], it = q.item;
    const picked = i === null ? null : q.choices[i];
    const ok = picked === it.ans;
    s.missionNow = false;
    record(it.id, ok, s);
    if (s.missionNow) s.mission = true;
    s.answers.push({ item: it, picked: picked, ok: ok });
    if (s.qi < s.qs.length - 1) { s.qi++; s.deadline = Date.now() + TEST_SECONDS * 1000; render(); }
    else {
      state.xp += XP_DONE;
      state.tests = [{ d: today(), lv: s.level, n: s.qs.length, c: s.correct }].concat(state.tests || []).slice(0, 20);
      save(); s.phase = 'result'; render();
    }
  }

  function nextCard() {
    const s = ui.session;
    if (s.idx < s.words.length - 1) { s.idx++; s.revealed = false; }
    else {
      s.qs = shuffle(s.words).map(function (w) { return makeQ(w, 'en2ja'); });
      s.phase = 'quiz'; s.qi = 0; s.picked = null;
    }
    render();
  }

  // 1問ぶんの結果を記録する(問題ごとの箱・今日の記録・経験値・ミッション判定)
  function record(id, ok, s) {
    // 問題ごとの箱を更新
    const t = today();
    const c = state.cards[id] || { box: 1, due: t, ok: 0, ng: 0 };
    if (ok) { c.ok++; c.box = Math.min(6, c.box + 1); c.due = addDays(t, INTERVALS[c.box]); s.correct++; }
    else { c.ng++; c.box = 1; c.due = t; }
    state.cards[id] = c;

    // 今日の記録・経験値
    const d = state.days[t] || (state.days[t] = { n: 0, c: 0, xp: 0 });
    d.n++; state.totalN++;
    if (ok) { d.c++; state.totalC++; d.xp += XP_OK; state.xp += XP_OK; }

    // 今日のミッション達成の判定（継続日数の更新）
    if (d.n >= state.goal && state.lastGoalDate !== t) {
      state.streak = state.lastGoalDate === addDays(t, -1) ? state.streak + 1 : 1;
      state.lastGoalDate = t;
      s.missionNow = true;
    }
    save();
  }

  function pick(i) {
    const s = ui.session;
    if (!s || s.phase !== 'quiz' || s.picked !== null) return;
    const q = s.qs[s.qi];
    const id = q.g ? q.item.id : q.w.id;      // 文法か単語かで、記録のキーを切りかえる
    const ok = q.g ? q.choices[i] === q.item.ans : q.choices[i].id === q.w.id;
    s.picked = i; s.lastOk = ok; s.missionNow = false; s.openExp = false;

    record(id, ok, s);
    if (state.voice) speak(q.g ? q.item.s.replace('____', q.item.ans) : q.w.en);
    render(true);
  }

  function nextQ() {
    const s = ui.session;
    if (s.picked === null) return;
    if (s.qi < s.qs.length - 1) { s.qi++; s.picked = null; s.missionNow = false; s.openExp = false; }
    else { state.xp += XP_DONE; save(); s.phase = 'result'; }
    render();
    if (s.type === 'listen') playListen();
  }

  // =====================================================================
  //  ボタンを押したときの動き
  // =====================================================================
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-a]');
    if (!t) return;
    const a = t.dataset.a;
    switch (a) {
      case 'tab':
        ui.session = null; ui.tab = t.dataset.tab;
        if (ui.tab === 'home') ui.homeTab = 'today'; // ホームに戻ったときは「今日の学習」から表示
        render(); break;
      case 'htab': ui.homeTab = t.dataset.h; render(); break;
      case 'learn': startLearn(); break;
      case 'review': startReview(); break;
      case 'home': ui.session = null; ui.tab = 'home'; ui.homeTab = 'today'; render(); break;
      case 'quit':
        if (ui.session.phase === 'result' || ui.session.phase === 'intro' || confirm('学習をやめますか？\n（答えた問題の記録は残ります）')) { ui.session = null; render(); }
        break;
      case 'reveal': ui.session.revealed = true; render(true); break;
      case 'speak': e.stopPropagation(); speak(t.dataset.t); break;
      case 'nextcard': nextCard(); break;
      case 'pick': pick(Number(t.dataset.i)); break;
      case 'lstart': startListening(t.dataset.m); break;
      case 'lplay': playListen(); break;
      case 'lspeed': state.lslow = t.dataset.v === '1'; save(); render(true); if (!onceNow(ui.session)) playListen(); break;
      case 'lmode': state.lonce = t.dataset.v === '1'; save(); render(true); break;
      case 'lpick': lpick(Number(t.dataset.i)); break;
      case 'tstart': startTestIntro(); break;
      case 'tgo': startTest(Number(t.dataset.n)); break;
      case 'tpick': answerTest(Number(t.dataset.i)); break;
      case 'tres': ui.session.openRes = ui.session.openRes === Number(t.dataset.i) ? null : Number(t.dataset.i); render(true); break;
      case 'exp':
        ui.session.openExp = !ui.session.openExp; render(true);
        // 開いたときは、解説の内容が見えるところまで自動でスクロールする
        if (ui.session.openExp) window.scrollTo(0, document.documentElement.scrollHeight);
        break;
      case 'nextq': nextQ(); break;
      case 'wd': ui.openWord = ui.openWord === t.dataset.id ? null : t.dataset.id; render(true); break;
      case 'level': state.level = Number(t.dataset.l); save(); render(true); break;
      case 'gstart': startGrammar(t.dataset.m); break;
      case 'ack': state.notified = state.notified || {}; state.notified[t.dataset.k] = Number(t.dataset.n); save(); render(true); break;
      case 'goal': state.goal = Number(t.dataset.n); save(); render(true); break;
      case 'voice': state.voice = !state.voice; save(); render(true); break;
      case 'export': document.getElementById('backup').value = JSON.stringify(state); break;
      case 'copy': {
        const ta = document.getElementById('backup');
        if (!ta.value) ta.value = JSON.stringify(state);
        ta.select();
        try { document.execCommand('copy'); toast('コピーしました'); } catch (err) { toast('文字を長押ししてコピーしてください'); }
        break;
      }
      case 'import': {
        const txt = document.getElementById('backup').value.trim();
        if (!txt) { toast('バックアップの文字を貼り付けてください'); break; }
        try {
          const obj = JSON.parse(txt);
          if (!obj || typeof obj !== 'object' || !obj.cards || !obj.days) throw new Error('形式が違います');
          if (!confirm('いまの記録を、貼り付けた内容で置き換えます。よろしいですか？')) break;
          state = normalize(Object.assign(defaults(), obj)); save(); render(); toast('読み込みました');
        } catch (err) { toast('読み込めませんでした。文字が正しいか確認してください'); }
        break;
      }
      case 'reset':
        if (confirm('学習記録をすべて消します。元に戻せません。よろしいですか？')) {
          state = defaults(); save(); render(); toast('記録を消しました');
        }
        break;
    }
  });

  render();
})();
