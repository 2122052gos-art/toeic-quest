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

  // ---------- 単語データを使いやすい形に ----------
  const WORDS = DECK.words.map(function (a) {
    return { id: DECK.id + ':' + a[1], tier: a[0], en: a[1], pos: a[2], ja: a[3], ex: a[4], exJa: a[5] };
  });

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
    return { v: 1, xp: 0, streak: 0, lastGoalDate: null, goal: 20, voice: true,
             totalN: 0, totalC: 0, cards: {}, days: {} };
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(defaults(), JSON.parse(raw));
    } catch (e) { /* 読めないときは初期状態で始める */ }
    return defaults();
  }
  function save() {
    try {
      const keys = Object.keys(state.days).sort();
      while (keys.length > 400) delete state.days[keys.shift()]; // 古い日別記録を整理
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      toast('保存できませんでした。設定のバックアップをお試しください');
    }
  }
  let state = load();

  // ---------- 画面の状態（保存はしない） ----------
  const ui = { tab: 'home', homeTab: 'today', session: null, openWord: null };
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
  function dueWords() {
    const t = today();
    return WORDS.filter(function (w) { const c = state.cards[w.id]; return c && c.due <= t; })
      .sort(function (a, b) {
        const ca = state.cards[a.id], cb = state.cards[b.id];
        return ca.due === cb.due ? ca.box - cb.box : (ca.due < cb.due ? -1 : 1);
      });
  }
  function newWords(n) { return WORDS.filter(function (w) { return !state.cards[w.id]; }).slice(0, n); }
  function tierStats(tier) {
    const ws = WORDS.filter(function (w) { return w.tier === tier; });
    let seen = 0, master = 0, ok = 0, ng = 0;
    ws.forEach(function (w) {
      const c = state.cards[w.id];
      if (c) { seen++; ok += c.ok; ng += c.ng; if (c.box >= MASTER_BOX) master++; }
    });
    return { total: ws.length, seen: seen, master: master, acc: (ok + ng) ? pct(ok, ok + ng) : null };
  }

  // ---------- 音声（端末の読み上げ機能を使う） ----------
  function speak(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = DECK.lang; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) { /* 読み上げできなくても学習は続けられる */ }
  }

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
      $app.innerHTML = ui.tab === 'home' ? renderHome() : ui.tab === 'words' ? renderWords() : renderSettings();
    }
    document.querySelectorAll('#tabs button').forEach(function (b) {
      b.classList.toggle('on', !ui.session && b.dataset.t === ui.tab);
    });
    window.scrollTo(0, keepScroll ? y : 0);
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
    const due = dueWords().length;
    const unseen = WORDS.filter(function (w) { return !state.cards[w.id]; }).length;
    const lv = levelOf(state.xp), a = levelStart(lv), b = levelStart(lv + 1);
    const xpPct = Math.round(((state.xp - a) / (b - a)) * 100);
    const dt = new Date();
    const dateLabel = (dt.getMonth() + 1) + '月' + dt.getDate() + '日(' + '日月火水木金土'[dt.getDay()] + ')';
    const daysLeft = Math.max(0, daysBetween(t, GOAL_END));

    let h = '<div class="date">' + dateLabel + '</div><h1 class="page-title">TOEIC Quest</h1>';
    h += '<div class="hero">' + ringHtml(d.n, goal) + '<div class="hero-msg">' +
      (left > 0 ? '<h2>今日はあと ' + left + ' 問</h2><p>新しい単語を覚えて、忘れかけた頃に復習します</p>'
                : '<h2>今日のミッション達成！</h2><p>よくがんばりました。続けて学ぶこともできます</p>') +
      '</div></div>';
    h += '<div class="meta"><div>継続<b>' + streakNow() + ' 日</b></div><div>レベル<b>Lv.' + lv + '</b></div>' +
         '<div>復習待ち<b>' + due + ' 語</b></div><div>目標(2027年末)まで<b>' + daysLeft + ' 日</b></div></div>';
    h += '<div class="xp-line"><div class="row"><span>経験値 <b>' + state.xp + ' XP</b></span><span>次のレベルまで ' + (b - state.xp) + ' XP</span></div>' +
         '<div class="bar a"><i style="width:' + xpPct + '%"></i></div></div>';
    h += '<div class="seg"><button data-a="htab" data-h="today" class="' + (ui.homeTab === 'today' ? 'on' : '') + '">今日の学習</button>' +
         '<button data-a="htab" data-h="progress" class="' + (ui.homeTab === 'progress' ? 'on' : '') + '">進捗</button></div>';

    if (ui.homeTab === 'today') {
      h += '<button class="btn primary ' + (due ? '' : 'off') + '" data-a="review"><span>復習する<small>' +
           (due ? '忘れかけた単語 ' + due + ' 語（1回' + REVIEW_PER_SESSION + '問まで）' : '今日の復習はありません') + '</small></span><span class="go">›</span></button>';
      h += '<button class="btn dark ' + (unseen ? '' : 'off') + '" data-a="learn"><span>新しい単語を学ぶ<small>' +
           (unseen ? NEW_PER_SESSION + '語ずつ、カードで見てからクイズ（残り ' + unseen + ' 語）' : 'すべての単語に取り組みました') + '</small></span><span class="go">›</span></button>';
      h += '<p class="note">今後追加予定：文法・問題集・リスニング</p>';
    } else {
      h += renderProgress();
    }
    return h;
  }

  function renderProgress() {
    let h = '<div class="tiles">' +
      '<div class="tile"><b>' + state.totalN + '</b><span>累計解答数</span></div>' +
      '<div class="tile"><b>' + (state.totalN ? pct(state.totalC, state.totalN) + '%' : '—') + '</b><span>全体の正答率</span></div>' +
      '<div class="tile"><b>' + streakNow() + '日</b><span>継続日数</span></div></div>';
    DECK.tiers.forEach(function (tier) {
      const s = tierStats(tier);
      h += '<div class="card"><div class="tier-head"><h3>' + tier + '点レベル</h3><span class="sub">単語 ' + s.total + ' 語</span></div>' +
        '<div class="stats2"><div><small>正答率</small><b>' + (s.acc === null ? '—' : s.acc + '%') + '</b></div>' +
        '<div><small>覚えた単語</small><b>' + s.master + '<small style="display:inline"> / ' + s.total + '</small></b></div></div>' +
        '<div class="bars"><div class="bar"><i style="width:' + pct(s.seen, s.total) + '%"></i></div>' +
        '<div class="bar g"><i style="width:' + pct(s.master, s.total) + '%"></i></div></div>' +
        '<p class="legend">上のバー：学習した単語（' + s.seen + '語）／下のバー：覚えた単語（' + s.master + '語）</p></div>';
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
    DECK.tiers.forEach(function (tier) {
      h += '<div class="tier-title">' + tier + '点レベル</div>';
      WORDS.filter(function (w) { return w.tier === tier; }).forEach(function (w) {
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
    h += '<div class="card"><h3>バックアップ</h3><p class="note" style="margin:6px 0">学習の記録は、この端末の中だけに保存されています。iPhoneとiPadで記録は共有されません。' +
         '端末の変更やSafariのデータ削除に備えて、ときどきバックアップを取ってください。</p>' +
         '<div class="btn-row"><button class="mini" data-a="export">バックアップを表示</button><button class="mini" data-a="copy">コピー</button></div>' +
         '<textarea id="backup" placeholder="ここにバックアップの文字が表示されます。復元するときは、ここに貼り付けて「読み込む」を押します。"></textarea>' +
         '<div class="btn-row"><button class="mini" data-a="import">読み込む</button></div></div>';
    h += '<div class="card"><h3>記録のリセット</h3><p class="note" style="margin:6px 0 12px">学習記録をすべて消して、最初からやり直します。</p>' +
         '<button class="mini danger" data-a="reset">すべて消す</button></div>';
    return h;
  }

  // ----- 学習中 -----
  function sessionTop(label) {
    return '<div class="top"><button class="quit" data-a="quit">✕ やめる</button><span class="count">' + label + '</span></div>';
  }

  function renderSession() {
    const s = ui.session;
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

  function renderResult(s) {
    const lv1 = levelOf(state.xp);
    let h = '<div class="result"><p>おつかれさまでした！</p>' +
      '<div class="big">' + s.correct + '<small> / ' + s.qs.length + ' 問正解</small></div>' +
      '<div class="gain">+' + (s.correct * XP_OK + XP_DONE) + ' XP（やりきりボーナス +' + XP_DONE + '）</div>';
    if (lv1 > s.lv0) h += '<div class="lvup">🎉 レベルアップ！ Lv.' + lv1 + '</div>';
    h += '<div style="margin-top:20px">';
    if (s.type === 'learn') h += '<button class="btn primary" data-a="learn"><span>続けて新しい単語を学ぶ</span><span class="go">›</span></button>';
    h += '<button class="btn line" data-a="review"><span>復習する</span><span class="go">›</span></button>' +
         '<button class="btn line" data-a="home"><span>ホームに戻る</span><span class="go">›</span></button></div></div>';
    return h;
  }

  // =====================================================================
  //  学習の進行
  // =====================================================================
  function makeQ(w, dir) {
    const pool = WORDS.filter(function (x) { return x.id !== w.id && x.ja !== w.ja && x.en !== w.en; });
    const same = shuffle(pool.filter(function (x) { return x.pos === w.pos; }));
    const other = shuffle(pool.filter(function (x) { return x.pos !== w.pos; }));
    const wrong = same.concat(other).slice(0, 3);
    return { w: w, dir: dir, choices: shuffle([w].concat(wrong)) };
  }

  function startLearn() {
    const ws = newWords(NEW_PER_SESSION);
    if (!ws.length) { toast('新しい単語はすべて学習済みです'); return; }
    ui.session = { type: 'learn', phase: 'cards', words: ws, idx: 0, revealed: false,
                   qs: [], qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false };
    render();
  }

  function startReview() {
    const ws = dueWords().slice(0, REVIEW_PER_SESSION);
    if (!ws.length) { toast('今日の復習はありません'); return; }
    const qs = shuffle(ws).map(function (w) {
      const c = state.cards[w.id];
      // 箱3以上の単語は、半分の確率で「意味→英単語」の問題にする
      return makeQ(w, (c.box >= 3 && Math.random() < 0.5) ? 'ja2en' : 'en2ja');
    });
    ui.session = { type: 'review', phase: 'quiz', words: ws, idx: 0, revealed: false,
                   qs: qs, qi: 0, picked: null, lastOk: false, correct: 0, lv0: levelOf(state.xp), missionNow: false };
    render();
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

  function pick(i) {
    const s = ui.session;
    if (!s || s.phase !== 'quiz' || s.picked !== null) return;
    const q = s.qs[s.qi];
    const ok = q.choices[i].id === q.w.id;
    s.picked = i; s.lastOk = ok; s.missionNow = false;

    // 単語の箱を更新
    const t = today();
    const c = state.cards[q.w.id] || { box: 1, due: t, ok: 0, ng: 0 };
    if (ok) { c.ok++; c.box = Math.min(6, c.box + 1); c.due = addDays(t, INTERVALS[c.box]); s.correct++; }
    else { c.ng++; c.box = 1; c.due = t; }
    state.cards[q.w.id] = c;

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
    if (state.voice) speak(q.w.en);
    render(true);
  }

  function nextQ() {
    const s = ui.session;
    if (s.picked === null) return;
    if (s.qi < s.qs.length - 1) { s.qi++; s.picked = null; s.missionNow = false; }
    else { state.xp += XP_DONE; save(); s.phase = 'result'; }
    render();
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
        if (ui.session.phase === 'result' || confirm('学習をやめますか？\n（答えた問題の記録は残ります）')) { ui.session = null; render(); }
        break;
      case 'reveal': ui.session.revealed = true; render(true); break;
      case 'speak': e.stopPropagation(); speak(t.dataset.t); break;
      case 'nextcard': nextCard(); break;
      case 'pick': pick(Number(t.dataset.i)); break;
      case 'nextq': nextQ(); break;
      case 'wd': ui.openWord = ui.openWord === t.dataset.id ? null : t.dataset.id; render(true); break;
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
          state = Object.assign(defaults(), obj); save(); render(); toast('読み込みました');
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
