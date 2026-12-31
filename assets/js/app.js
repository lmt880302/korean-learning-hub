/* Korean Learning Hub — app logic. Data lives in data-*.js files. */
(function () {
  "use strict";
  var LS_KEY = "klh-v1";
  var GRAMMAR = window.KLH_GRAMMAR || [];
  var VOCAB = window.KLH_VOCAB || [];
  var LISTENING = window.KLH_LISTENING || [];
  var SPEAKING = window.KLH_SPEAKING || [];
  var YUJU = window.KLH_YUJU || [];

  var CAT_ZH = {
    "particles": "助詞", "endings": "句尾語氣", "tense": "時制", "honorific": "敬語與半말",
    "connectives": "連接語尾", "negation": "否定", "questions": "疑問與回答",
    "time-numbers": "時間與數字", "adjectives": "形容詞變化", "desire-ability": "想做／能做",
    "nuance": "語感辨析",
    "vocabulary": "單字", "listening": "聽力理解", "speaking": "口說表達", "yuju": "聽懂 YUJU"
  };
  var SECTIONS = [
    { id: "grammar", name: "문형 文型訓練", sub: "選擇題 · 依弱點動態出題", min: 8 },
    { id: "vocab", name: "단어 每日單字", sub: "今日 10 個實用單字與片語", min: 7 },
    { id: "listening", name: "듣기 聽力練習", sub: "先聽再答 · 訪談與直播語感", min: 7 },
    { id: "speaking", name: "말하기 口說跟讀", sub: "選最佳回應，再開口跟讀", min: 5 },
    { id: "review", name: "복습 錯題複習", sub: "間隔複習到期的錯題", min: 3 }
  ];

  /* ---------- state ---------- */
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function defaultState() {
    return {
      version: 1, createdAt: todayKey(),
      grammarLevel: 3, grammarStreak: 0, grammarMissStreak: 0,
      grammarStats: { total: 0, correct: 0, byCat: {} },
      qStats: {}, // qid -> {seen, correct}
      vocabFam: {}, // vid -> 0..3
      listeningDone: {}, speakingDone: {}, yujuDone: {},
      showRom: true, diagnosticDone: false,
      errors: [], // {id,date,due,stage,category,source,q,options,answer,chosen,explain}
      days: {}, // date -> {minutes, sections:{}, answers, correct}
      history: [], // {date, section, detail, correct, total}
      totalMinutes: 0
    };
  }
  var state = load();
  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return defaultState();
      var s = JSON.parse(raw);
      var d = defaultState();
      for (var k in d) if (s[k] === undefined) s[k] = d[k];
      return s;
    } catch (e) { return defaultState(); }
  }
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }
  function day() {
    var k = todayKey();
    if (!state.days[k]) state.days[k] = { minutes: 0, sections: {}, answers: 0, correct: 0 };
    return state.days[k];
  }
  function recordAnswer(section, correct) {
    var d = day(); d.answers++; if (correct) d.correct++;
    /* each answered question ≈ 30s of study; credit it immediately so
       short sessions still register minutes/history progress */
    d.minutes += 0.5; state.totalMinutes += 0.5;
    save();
  }
  function creditMinutes(min) {
    var d = day(); d.minutes += min; state.totalMinutes += min; save();
  }
  function completeSection(id, detail, correct, total) {
    var d = day();
    var first = !d.sections[id];
    d.sections[id] = true;
    state.history.unshift({ date: todayKey(), section: id, detail: detail || "", correct: correct == null ? null : correct, total: total == null ? null : total });
    state.history = state.history.slice(0, 60);
    save(); renderHeader();
    if (first) toast("完成今日「" + sectionName(id) + "」✓");
  }
  function sectionName(id) {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return SECTIONS[i].name;
    if (id === "diagnostic") return "聽力診斷";
    if (id === "yuju") return "聽懂 YUJU";
    return id;
  }
  /* active-time tracking: +0.5 min every 30s while tab visible */
  setInterval(function () {
    if (document.hidden) return;
    state.totalMinutes += 0.5; day().minutes += 0.5; save();
  }, 30000);

  /* ---------- helpers ---------- */
  var app = document.getElementById("app");
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function rom(t) { return state.showRom && t ? ' <span class="rom">' + esc(t) + "</span>" : ""; }
  function romBlock(t) { return state.showRom && t ? '<span class="rom-block">' + esc(t) + "</span>" : ""; }
  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function speak(text, rate) {
    if (!("speechSynthesis" in window)) { toast("此瀏覽器不支援語音播放"); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ko-KR"; u.rate = rate || 0.92;
    var voices = speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (/ko[-_]KR/i.test(voices[i].lang)) { u.voice = voices[i]; break; }
    }
    speechSynthesis.speak(u);
  }
  function addError(category, source, q, options, answer, chosen, explain) {
    var now = new Date();
    var due = new Date(now.getTime() + 86400000);
    state.errors.push({
      id: "e" + now.getTime() + Math.floor(Math.random() * 9999),
      date: todayKey(now), due: todayKey(due), stage: 0,
      category: category, source: source, q: q, options: options,
      answer: answer, chosen: chosen, explain: explain || ""
    });
    save(); renderHeader();
  }
  function dueErrors() {
    var t = todayKey();
    return state.errors.filter(function (e) { return e.due <= t; });
  }
  function weakCategories() {
    var rows = [];
    var byCat = state.grammarStats.byCat;
    for (var c in byCat) {
      var s = byCat[c];
      if (s.total >= 2) rows.push({ cat: c, total: s.total, correct: s.correct, acc: pct(s.correct, s.total) });
    }
    rows.sort(function (a, b) { return a.acc - b.acc; });
    return rows;
  }
  function streakDays() {
    var n = 0, d = new Date();
    if (!state.days[todayKey(d)] || !Object.keys(state.days[todayKey(d)].sections).length) d.setDate(d.getDate() - 1);
    while (true) {
      var rec = state.days[todayKey(d)];
      if (rec && Object.keys(rec.sections).length) { n++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return n;
  }
  function studyDays() {
    return Object.keys(state.days).filter(function (k) { return Object.keys(state.days[k].sections).length; }).length;
  }
  function vocabMastery() {
    if (!VOCAB.length) return 0;
    var sum = 0;
    VOCAB.forEach(function (v) { sum += (state.vocabFam[v.id] || 0) / 3; });
    return Math.round(sum / VOCAB.length * 100);
  }

  /* ---------- navigation ---------- */
  var current = "dashboard";
  function scrollTop() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "instant" }); }
    catch (e) { window.scrollTo(0, 0); }
  }
  function nav(view) {
    current = view;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.querySelectorAll("#mainNav button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-nav") === view);
    });
    var views = {
      dashboard: viewDashboard, plan: viewPlan, grammar: viewGrammar, vocab: viewVocab,
      listening: viewListening, speaking: viewSpeaking, yuju: viewYuju, diagnostic: viewDiagnostic,
      errors: viewErrors, settings: viewSettings
    };
    (views[view] || viewDashboard)();
    scrollTop();
    renderHeader();
  }
  document.querySelectorAll("[data-nav]").forEach(function (b) {
    b.addEventListener("click", function () { nav(b.getAttribute("data-nav")); });
  });
  function renderHeader() {
    var el = document.getElementById("headerStats");
    if (el) el.innerHTML =
      "<span><b>" + streakDays() + "</b>連續天數</span>" +
      "<span><b>Lv." + state.grammarLevel + "</b>文型難度</span>" +
      "<span><b>" + Math.round(state.totalMinutes) + "</b>累積分鐘</span>";
    var badge = document.getElementById("dueBadge");
    var n = dueErrors().length;
    if (badge) { badge.hidden = !n; badge.textContent = n; }
  }

  /* ---------- dashboard & plan ---------- */
  function planHTML() {
    var d = day();
    return SECTIONS.map(function (s) {
      var done = !!d.sections[s.id];
      var target = s.id === "review" ? "errors" : s.id;
      return '<button class="plan-item' + (done ? " done" : "") + '" data-go="' + target + '">' +
        '<span class="check">' + (done ? "✓" : "") + "</span>" +
        '<span><span class="plan-title">' + esc(s.name) + '</span><br><span class="plan-sub">' + esc(s.sub) + "</span></span>" +
        '<span class="plan-min">' + s.min + '′</span></button>';
    }).join("");
  }
  function bindPlan() {
    app.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () { nav(b.getAttribute("data-go")); });
    });
  }
  function last7Days() {
    var out = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = todayKey(d), rec = state.days[k];
      out.push({ key: k, label: (d.getMonth() + 1) + "/" + d.getDate(), minutes: rec ? Math.round(rec.minutes) : 0, acc: rec && rec.answers ? pct(rec.correct, rec.answers) : null });
    }
    return out;
  }
  function viewDashboard() {
    var d = day();
    var doneCount = SECTIONS.filter(function (s) { return d.sections[s.id]; }).length;
    var gAcc = pct(state.grammarStats.correct, state.grammarStats.total);
    var weak = weakCategories().slice(0, 3);
    var days7 = last7Days();
    var maxMin = Math.max(10, Math.max.apply(null, days7.map(function (x) { return x.minutes; })));
    var hist = state.history.slice(0, 8);
    var now = new Date();
    var dateLine = now.getFullYear() + " 年 " + (now.getMonth() + 1) + " 月 " + now.getDate() + " 日 · " +
      ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][now.getDay()];
    app.innerHTML =
      '<section class="hero"><p class="hero-date">' + dateLine + '</p>' +
      '<p class="eyebrow">Dashboard</p><h1>今天，也更聽懂<br>YUJU 一點<span class="punct">。</span></h1>' +
      '<p class="lede">目標：聽懂 YUJU 的歌、訪談與直播在說什麼。每天 30 分鐘，先聽、再選、再開口跟讀，把聽到的韓文變成自己的語感。</p></section>' +
      (state.diagnosticDone ? "" : '<div class="card"><h3 style="margin-top:0">先做 8 題聽力診斷</h3><p class="muted small">不用打字，聽句子選意思就好。完成後會依你的程度設定起始難度，之後也能在設定裡重測。</p><button class="btn" id="diagBtn">開始聽力診斷</button></div>') +
      '<div class="grid grid-4">' +
        stat(doneCount + " / 5", "今日完成項目") +
        stat(streakDays() + " 天", "連續學習（累積 " + studyDays() + " 天）") +
        stat(Math.round(state.totalMinutes) + " 分", "累積學習時間") +
        stat(gAcc + "%", "文型正確率（Lv." + state.grammarLevel + "）") +
      "</div>" +
      '<div class="card"><div class="session-bar"><strong>今日 30 分鐘進度</strong><span>' + Math.round(d.minutes) + " / 30 分鐘</span></div>" +
      '<div class="progress"><i style="width:' + Math.min(100, d.minutes / 30 * 100) + '%"></i></div>' +
      '<div class="session-bar"><span>單字掌握度</span><span>' + vocabMastery() + "%</span></div>" +
      '<div class="progress"><i style="width:' + vocabMastery() + '%"></i></div>' +
      (weak.length ? '<p class="small">目前弱點：' + weak.map(function (w) {
        return '<span class="chip gold">' + esc(CAT_ZH[w.cat] || w.cat) + " " + w.acc + "%</span>";
      }).join("") + "</p>" : '<p class="small muted">完成幾回文型訓練後，這裡會顯示你的弱點分析。</p>') +
      "</div>" +
      "<h2>今日計畫</h2>" + planHTML() +
      '<div class="grid grid-2"><div class="card"><h3 style="margin-top:0">最近 7 天學習時間</h3><div class="bars">' +
      days7.map(function (x) {
        return '<div class="bar-col"><span class="bar-val">' + (x.minutes || "") + '</span><div class="bar' + (x.minutes ? "" : " empty") + '" style="height:' + Math.max(3, x.minutes / maxMin * 70) + 'px"></div><span class="bar-label">' + x.label + "</span></div>";
      }).join("") + "</div>" +
      (days7.some(function (x) { return x.minutes > 0; }) ? "" : '<p class="chart-empty">尚無資料 — 完成第一次練習後，這裡會記錄你的學習時間。</p>') +
      "</div>" +
      '<div class="card"><h3 style="margin-top:0">歷史學習紀錄</h3>' +
      (hist.length ? '<div class="table-scroll"><table class="history-table">' + hist.map(function (h) {
        return "<tr><td>" + esc(h.date) + "</td><td>" + esc(sectionName(h.section) === h.section ? h.section : sectionName(h.section)) + "</td><td>" + esc(h.detail) + "</td><td>" + (h.total ? h.correct + "/" + h.total : "") + "</td></tr>";
      }).join("") + "</table></div>" : '<p class="muted">還沒有紀錄，從今日計畫的第一項開始吧。</p>') +
      "</div></div>";
    bindPlan();
    var db = document.getElementById("diagBtn");
    if (db) db.addEventListener("click", function () { nav("diagnostic"); });
  }
  function stat(num, label) {
    return '<div class="stat-card"><div class="num">' + esc(num) + '</div><div class="label">' + esc(label) + "</div></div>";
  }
  function viewPlan() {
    var d = day();
    var doneCount = SECTIONS.filter(function (s) { return d.sections[s.id]; }).length;
    app.innerHTML =
      '<p class="eyebrow">Daily Plan</p><h1>今日 30 分鐘計畫</h1>' +
      '<p class="lede">文型 8 分鐘、單字 7 分鐘、聽力 7 分鐘、口說 5 分鐘、複習 3 分鐘。點任一項直接開始，完成後會自動打勾。</p>' +
      '<div class="progress"><i style="width:' + doneCount / 5 * 100 + '%"></i></div>' +
      "<p class='muted small'>已完成 " + doneCount + " / 5 項 · 今日已學習約 " + Math.round(d.minutes) + " 分鐘</p>" +
      planHTML() +
      (doneCount === 5 ? '<div class="card center-card"><p class="eyebrow" style="justify-content:center">Complete</p><h2>今日計畫全部完成</h2><p class="muted">保持節奏，明天見。想多練一點也可以從上方選單自由練習。</p></div>' : "");
    bindPlan();
  }

  /* ---------- generic quiz renderer ---------- */
  function quizHTML(item, meta) {
    return '<div class="q-meta">' + meta + "</div>" +
      '<p class="q-text">' + esc(item.q).replace(/___/g, '<span class="blank">______</span>') + "</p>" +
      '<div class="options">' + item.options.map(function (o, i) {
        return '<button class="option" data-opt="' + i + '"><span class="key">' + "ABCD"[i] + "</span><span>" + esc(o) + "</span></button>";
      }).join("") + "</div><div class='quiz-feedback'></div>";
  }
  function bindQuiz(container, item, onAnswer) {
    var answered = false;
    container.querySelectorAll("[data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return; answered = true;
        var chosen = parseInt(btn.getAttribute("data-opt"), 10);
        var correct = chosen === item.answer;
        container.querySelectorAll("[data-opt]").forEach(function (b, i) {
          b.disabled = true;
          if (i === item.answer) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });
        var fb = container.querySelector(".quiz-feedback");
        fb.innerHTML = '<div class="feedback ' + (correct ? "ok" : "no") + '"><h4>' +
          (correct ? "✓ 答對了" : "✗ 正確答案是 " + "ABCD"[item.answer] + "：" + esc(item.options[item.answer])) +
          "</h4><p style='margin:0'>" + esc(item.explain || "") + "</p></div>";
        onAnswer(correct, chosen);
      });
    });
  }

  /* ---------- grammar ---------- */
  var grammarSession = null;
  function pickGrammarQuestions(n) {
    var weak = {};
    weakCategories().forEach(function (w, i) { weak[w.cat] = 3 - Math.min(i, 2); });
    var pool = GRAMMAR.filter(function (q) {
      var s = state.qStats[q.id];
      var mastered = s && s.correct >= 2 && s.correct === s.seen;
      return !mastered;
    });
    if (pool.length < n) pool = GRAMMAR.slice();
    var scored = pool.map(function (q) {
      var score = Math.random() * 2;
      score -= Math.abs(q.level - state.grammarLevel) * 1.2;
      score += (weak[q.cat] || 0) * 0.9;
      var s = state.qStats[q.id];
      if (s && s.seen > s.correct) score += 1.2; // previously missed
      if (s) score -= s.seen * 0.25; // avoid repeats
      return { q: q, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var picked = [], catCount = {};
    for (var i = 0; i < scored.length && picked.length < n; i++) {
      var c = scored[i].q.cat;
      if ((catCount[c] || 0) >= 3) continue;
      catCount[c] = (catCount[c] || 0) + 1;
      picked.push(scored[i].q);
    }
    return shuffle(picked);
  }
  function viewGrammar() {
    grammarSession = { queue: pickGrammarQuestions(10), idx: 0, correct: 0 };
    app.innerHTML =
      '<p class="eyebrow">Pattern Training</p><h1>文型訓練</h1>' +
      '<p class="lede">目前難度 Lv.' + state.grammarLevel + '（1–5）。連續答對會升級，連續答錯會降級並加強弱點類型；已熟悉的題目不會重複出現。</p>' +
      '<div class="card" id="grammarCard"></div>';
    renderGrammarQ();
  }
  function renderGrammarQ() {
    var card = document.getElementById("grammarCard");
    if (!card) return;
    var s = grammarSession;
    if (s.idx >= s.queue.length) {
      var acc = pct(s.correct, s.queue.length);
      completeSection("grammar", "文型 10 題 · Lv." + state.grammarLevel, s.correct, s.queue.length);
      card.innerHTML = '<div class="complete-box"><p class="eyebrow">Session Complete</p>' +
        '<h2 style="margin:8px 0">' + s.correct + " / " + s.queue.length + " 答對（" + acc + "%）</h2>" +
        '<p class="muted">目前難度 Lv.' + state.grammarLevel + "。答錯的題目已排入間隔複習。</p>" +
        '<button class="btn" id="againBtn">再練一回</button> <button class="btn ghost" id="planBtn">回今日計畫</button></div>';
      document.getElementById("againBtn").addEventListener("click", viewGrammar);
      document.getElementById("planBtn").addEventListener("click", function () { nav("plan"); });
      return;
    }
    var item = s.queue[s.idx];
    card.innerHTML =
      '<div class="session-bar"><span>第 ' + (s.idx + 1) + " / " + s.queue.length + ' 題</span><span id="grammarScore">答對 ' + s.correct + " · Lv." + state.grammarLevel + "</span></div>" +
      '<div class="progress"><i style="width:' + s.idx / s.queue.length * 100 + '%"></i></div>' +
      quizHTML(item, '<span class="chip gold">' + esc(CAT_ZH[item.cat] || item.cat) + '</span><span class="chip">難度 Lv.' + item.level + "</span>") +
      '<div style="margin-top:18px;text-align:right"><button class="btn" id="nextBtn" disabled>下一題 →</button></div>';
    bindQuiz(card, item, function (correct, chosen) {
      recordAnswer("grammar", correct);
      state.grammarStats.total++;
      if (!state.grammarStats.byCat[item.cat]) state.grammarStats.byCat[item.cat] = { total: 0, correct: 0 };
      state.grammarStats.byCat[item.cat].total++;
      if (!state.qStats[item.id]) state.qStats[item.id] = { seen: 0, correct: 0 };
      state.qStats[item.id].seen++;
      if (correct) {
        s.correct++; state.grammarStats.correct++;
        state.grammarStats.byCat[item.cat].correct++;
        state.qStats[item.id].correct++;
        state.grammarStreak++; state.grammarMissStreak = 0;
        if (state.grammarStreak >= 3 && state.grammarLevel < 5) {
          state.grammarLevel++; state.grammarStreak = 0;
          toast("連續答對，難度提升到 Lv." + state.grammarLevel);
        }
      } else {
        state.grammarMissStreak++; state.grammarStreak = 0;
        addError(item.cat, "grammar", item.q, item.options, item.answer, chosen, item.explain);
        if (state.grammarMissStreak >= 2 && state.grammarLevel > 1) {
          state.grammarLevel--; state.grammarMissStreak = 0;
          toast("先降到 Lv." + state.grammarLevel + " 把基礎打穩");
        }
      }
      save(); renderHeader();
      var gs = document.getElementById("grammarScore");
      if (gs) gs.textContent = "答對 " + s.correct + " · Lv." + state.grammarLevel;
      var nb = document.getElementById("nextBtn");
      nb.disabled = false;
      nb.addEventListener("click", function () { s.idx++; renderGrammarQ(); });
    });
  }

  /* ---------- vocabulary ---------- */
  function dailyVocab() {
    if (!VOCAB.length) return [];
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    var offset = (doy * 10) % VOCAB.length;
    var out = [];
    for (var i = 0; i < Math.min(10, VOCAB.length); i++) out.push(VOCAB[(offset + i) % VOCAB.length]);
    return out;
  }
  var vocabSession = null;
  function viewVocab() {
    var today10 = dailyVocab();
    var low = VOCAB.filter(function (v) { return (state.vocabFam[v.id] || 0) <= 1 && state.vocabFam[v.id] !== undefined; });
    app.innerHTML =
      '<p class="eyebrow">Vocabulary</p><h1>每日單字</h1>' +
      '<p class="lede">今日 10 個實用單字。先看單字想意思，再翻開確認，最後標記熟悉度；不熟的單字會優先出現在複習測驗。</p>' +
      '<div class="card" id="vocabCard"></div>' +
      '<div class="card"><h3 style="margin-top:0">今日單字一覽</h3><div class="vocab-list">' +
      today10.map(function (v) {
        var fam = state.vocabFam[v.id] || 0;
        return '<div class="vocab-row"><span><span class="w ko">' + esc(v.word) + '</span>' + rom(v.rom) + ' <span class="muted small">' + esc(v.pos) + " · " + esc(v.zh) + '</span></span><span class="dots">' + "●".repeat(fam) + "○".repeat(3 - fam) + "</span></div>";
      }).join("") + "</div>" +
      '<p style="margin-top:18px"><button class="btn" id="vocabQuizBtn">開始單字測驗（10 題）</button> ' +
      (low.length ? '<span class="muted small">有 ' + low.length + " 個不熟單字會優先出現</span>" : "") + "</p></div>";
    vocabSession = { list: today10, idx: 0, flipped: false };
    renderVocabCard();
    document.getElementById("vocabQuizBtn").addEventListener("click", startVocabQuiz);
  }
  function renderVocabCard() {
    var card = document.getElementById("vocabCard");
    if (!card) return;
    var s = vocabSession, v = s.list[s.idx];
    var fam = state.vocabFam[v.id] || 0;
    card.innerHTML =
      '<div class="session-bar"><span>今日單字 ' + (s.idx + 1) + " / " + s.list.length + '</span><span class="dots">' + "●".repeat(fam) + "○".repeat(3 - fam) + "</span></div>" +
      '<div class="word-card"><p class="pos">' + esc(v.pos) + '</p><p class="word ko">' + esc(v.word) + "</p>" + (state.showRom ? '<p class="rom-line">' + esc(v.rom) + "</p>" : "") +
      '<button class="btn ghost small" id="pronBtn">播放發音</button>' +
      (s.flipped
        ? '<p style="margin-top:22px"><strong>' + esc(v.zh) + '</strong></p>' +
          '<p class="example ko">“' + esc(v.example) + '”</p>' + (state.showRom ? '<p class="rom-line">' + esc(v.exampleRom) + "</p>" : "") +
          '<p class="muted small">' + esc(v.exampleZh) + "</p>" +
          '<p><span class="chip gold">' + esc(v.phrase) + '</span> <span class="muted small">' + esc(v.phraseZh) + "</span></p>"
        : '<p style="margin-top:22px"><button class="btn" id="flipBtn">翻開看意思</button></p>') +
      "</div>" +
      (s.flipped
        ? '<div class="fam-row"><span class="muted small" style="align-self:center">熟悉度：</span>' +
          [1, 2, 3].map(function (n) {
            return '<button data-fam="' + n + '"' + (fam === n ? ' class="sel"' : "") + ">" + ["", "不熟", "普通", "熟悉"][n] + "</button>";
          }).join("") + "</div>"
        : "") +
      '<div class="session-bar" style="margin-top:20px"><button class="btn ghost small" id="prevWord" ' + (s.idx === 0 ? "disabled" : "") + '>← 上一個</button>' +
      '<button class="btn small" id="nextWord">' + (s.idx === s.list.length - 1 ? "完成今日單字 ✓" : "下一個 →") + "</button></div>";
    document.getElementById("pronBtn").addEventListener("click", function () { speak(v.word + ". " + v.example, 0.88); });
    var flip = document.getElementById("flipBtn");
    if (flip) flip.addEventListener("click", function () { s.flipped = true; renderVocabCard(); });
    card.querySelectorAll("[data-fam]").forEach(function (b) {
      b.addEventListener("click", function () {
        var firstMark = state.vocabFam[v.id] === undefined;
        state.vocabFam[v.id] = parseInt(b.getAttribute("data-fam"), 10);
        if (firstMark) creditMinutes(0.5);
        save();
        if (s.list.every(function (w) { return state.vocabFam[w.id] !== undefined; }) &&
            !day().sections.vocab) {
          completeSection("vocab", "今日 10 個單字", null, null);
        }
        renderVocabCard();
      });
    });
    document.getElementById("prevWord").addEventListener("click", function () { s.idx--; s.flipped = false; renderVocabCard(); });
    document.getElementById("nextWord").addEventListener("click", function () {
      if (state.vocabFam[v.id] === undefined) state.vocabFam[v.id] = 1;
      save();
      if (s.idx === s.list.length - 1) {
        completeSection("vocab", "今日 10 個單字", null, null);
        toast("今日單字完成，接著做測驗鞏固記憶");
        startVocabQuiz();
      } else { s.idx++; s.flipped = false; renderVocabCard(); }
    });
  }
  function startVocabQuiz() {
    scrollTop();
    var low = VOCAB.filter(function (v) { return state.vocabFam[v.id] !== undefined && state.vocabFam[v.id] <= 1; });
    var pool = shuffle(low).concat(shuffle(dailyVocab())).concat(shuffle(VOCAB));
    var seen = {}, list = [];
    pool.forEach(function (v) { if (!seen[v.id] && list.length < 10) { seen[v.id] = 1; list.push(v); } });
    var session = { list: list, idx: 0, correct: 0 };
    app.innerHTML = '<p class="eyebrow">Vocabulary Quiz</p><h1>單字測驗</h1><div class="card" id="vqCard"></div>';
    renderVocabQuiz(session);
  }
  function renderVocabQuiz(session) {
    var card = document.getElementById("vqCard");
    if (!card) return;
    if (session.idx >= session.list.length) {
      completeSection("vocab", "單字測驗 10 題", session.correct, session.list.length);
      card.innerHTML = '<div class="complete-box"><p class="eyebrow">Session Complete</p><h2>' + session.correct + " / " + session.list.length + ' 答對</h2>' +
        '<p class="muted">答錯的單字已降低熟悉度，之後會優先複習。</p>' +
        '<button class="btn" id="vqAgain">再測一回</button> <button class="btn ghost" id="vqBack">回單字頁</button></div>';
      document.getElementById("vqAgain").addEventListener("click", startVocabQuiz);
      document.getElementById("vqBack").addEventListener("click", viewVocab);
      return;
    }
    var v = session.list[session.idx];
    var typeWord = session.idx % 2 === 1;
    var distractors = shuffle(VOCAB.filter(function (x) { return x.id !== v.id; })).slice(0, 3);
    var opts, qText;
    if (typeWord) {
      qText = "「" + v.zh + "」的韓文是？";
      opts = shuffle([v].concat(distractors)).map(function (x) { return x.word + (state.showRom ? " (" + x.rom + ")" : ""); });
    } else {
      qText = "「" + v.word + "」的意思是？";
      opts = shuffle([v].concat(distractors)).map(function (x) { return x.zh; });
    }
    var item = {
      q: qText, options: opts,
      answer: opts.indexOf(typeWord ? v.word + (state.showRom ? " (" + v.rom + ")" : "") : v.zh),
      explain: v.word + " (" + v.rom + "， " + v.pos + ") " + v.zh + "。例：" + v.example + "（" + v.exampleZh + "）片語：" + v.phrase + "（" + v.phraseZh + "）"
    };
    card.innerHTML =
      '<div class="session-bar"><span>第 ' + (session.idx + 1) + " / " + session.list.length + ' 題</span><span>答對 ' + session.correct + "</span></div>" +
      '<div class="progress"><i style="width:' + session.idx / session.list.length * 100 + '%"></i></div>' +
      quizHTML(item, '<span class="chip gold">單字</span>') +
      '<div style="margin-top:18px;text-align:right"><button class="btn" id="vqNext" disabled>下一題 →</button></div>';
    bindQuiz(card, item, function (correct, chosen) {
      recordAnswer("vocab", correct);
      var fam = state.vocabFam[v.id] || 0;
      if (correct) { session.correct++; state.vocabFam[v.id] = Math.min(3, fam + 1); }
      else {
        state.vocabFam[v.id] = Math.max(0, fam - 1);
        addError("vocabulary", "vocab", item.q, item.options, item.answer, chosen, item.explain);
      }
      save();
      var nb = document.getElementById("vqNext");
      nb.disabled = false;
      nb.addEventListener("click", function () { session.idx++; renderVocabQuiz(session); });
    });
  }

  /* ---------- listening ---------- */
  function viewListening() {
    app.innerHTML =
      '<p class="eyebrow">Listening</p><h1>聽力練習</h1>' +
      '<p class="lede">先聽完整段再回答問題，逐字稿（含羅馬拼音與翻譯）在作答後開啟。訪談、直播、日常與旅遊情境，訓練即時聽懂。</p>' +
      '<div class="lesson-grid">' + LISTENING.map(function (p) {
        return '<button class="lesson-card" data-listen="' + p.id + '"><div class="topic">' + esc(p.title) + '</div>' +
          '<p class="muted small">難度 Lv.' + p.level + " · " + p.questions.length + " 題" +
          (state.listeningDone[p.id] ? ' · <span class="done-tag">✓ 已完成</span>' : "") + "</p></button>";
      }).join("") + "</div>";
    app.querySelectorAll("[data-listen]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = LISTENING.filter(function (x) { return x.id === b.getAttribute("data-listen"); })[0];
        renderListeningPassage(p);
      });
    });
  }
  function renderListeningPassage(p) {
    scrollTop();
    var answered = 0, correctCount = 0;
    app.innerHTML =
      '<button class="btn ghost small" id="backBtn">← 回聽力列表</button>' +
      '<p class="eyebrow" style="margin-top:28px">Listening · Lv.' + p.level + '</p><h1>' + esc(p.title) + "</h1>" +
      '<div class="card"><div class="session-bar"><span><button class="btn" id="playBtn">▶ 播放</button> <button class="btn ghost" id="slowBtn">慢速播放</button></span>' +
      '<label class="small">語速 <input type="range" id="rateRange" min="0.7" max="1.25" step="0.05" value="0.95"> <span id="rateVal">0.95x</span></label></div>' +
      '<p class="muted small">建議先完整聽一次再作答；聽不懂的地方可以重播。</p>' +
      '<button class="btn ghost small" id="transcriptBtn">顯示逐字稿（作答後建議）</button>' +
      '<div id="transcript" hidden style="margin-top:16px">' +
      p.script.map(function (l) { return '<div class="script-line"><span class="sp">' + esc(l.speaker) + '</span><span class="line-body"><span class="ko">' + esc(l.text) + "</span>" + romBlock(l.rom) + '<span class="line-zh">' + esc(l.zh) + '</span></span><span class="line-actions"><button class="btn ghost small" data-shadow="' + esc(l.text) + '">跟讀</button></span></div>'; }).join("") +
      "<h3>重點片語</h3>" + p.phrases.map(function (ph) {
        return '<div class="phrase-row line-row"><span class="line-body"><span class="en ko">' + esc(ph.ko) + "</span>" + romBlock(ph.rom) + '<span class="line-zh">' + esc(ph.zh) + '</span></span><span class="line-actions"><button class="btn ghost small" data-shadow="' + esc(ph.ko) + '">播放</button></span></div>';
      }).join("") + "</div></div>" +
      p.questions.map(function (q, i) {
        return '<div class="card" id="lq' + i + '">' + quizHTML(q, '<span class="chip gold">聽力理解 ' + (i + 1) + "</span>") + "</div>";
      }).join("") +
      '<div id="listenDone"></div>';
    document.getElementById("backBtn").addEventListener("click", viewListening);
    var rate = document.getElementById("rateRange");
    rate.addEventListener("input", function () { document.getElementById("rateVal").textContent = Number(rate.value).toFixed(2) + "x"; });
    document.getElementById("slowBtn").addEventListener("click", function () {
      rate.value = "0.7"; document.getElementById("rateVal").textContent = "0.70x";
      document.getElementById("playBtn").click();
    });
    document.getElementById("playBtn").addEventListener("click", function () {
      if (!("speechSynthesis" in window)) { toast("此瀏覽器不支援語音播放，請改看逐字稿"); return; }
      speechSynthesis.cancel();
      p.script.forEach(function (l) {
        var u = new SpeechSynthesisUtterance(l.text);
        u.lang = "ko-KR"; u.rate = parseFloat(rate.value);
        var voices = speechSynthesis.getVoices();
        for (var i = 0; i < voices.length; i++) if (/ko[-_]KR/i.test(voices[i].lang)) { u.voice = voices[i]; break; }
        speechSynthesis.speak(u);
      });
    });
    app.querySelectorAll("[data-shadow]").forEach(function (btn) {
      btn.addEventListener("click", function () { speak(btn.getAttribute("data-shadow"), 0.8); });
    });
    document.getElementById("transcriptBtn").addEventListener("click", function () {
      var t = document.getElementById("transcript");
      t.hidden = !t.hidden;
      this.textContent = t.hidden ? "顯示逐字稿（作答後建議）" : "隱藏逐字稿";
    });
    p.questions.forEach(function (q, i) {
      bindQuiz(document.getElementById("lq" + i), q, function (correct, chosen) {
        recordAnswer("listening", correct);
        answered++; if (correct) correctCount++;
        else addError("listening", "listening", q.q, q.options, q.answer, chosen, q.explain);
        save();
        if (answered === p.questions.length) {
          state.listeningDone[p.id] = true;
          completeSection("listening", p.title, correctCount, p.questions.length);
          document.getElementById("transcript").hidden = false;
          document.getElementById("listenDone").innerHTML =
            '<div class="card center-card"><h2>' + correctCount + " / " + p.questions.length + ' 答對</h2>' +
            '<p class="muted">逐字稿已開啟，建議對照重點片語再聽一次。</p>' +
            '<button class="btn" id="listenBack">回聽力列表</button></div>';
          document.getElementById("listenBack").addEventListener("click", viewListening);
        }
      });
    });
  }

  /* ---------- speaking ---------- */
  function viewSpeaking() {
    var cats = [["fan", "粉絲互動"], ["daily", "日常情境"], ["travel", "旅遊情境"], ["reaction", "聽歌／直播反應"]];
    app.innerHTML =
      '<p class="eyebrow">Speaking</p><h1>口說情境練習</h1>' +
      '<p class="lede">先選出最自然的回應，再看參考答案、句型框架與常見錯誤，最後開口跟讀。每天完成 2 個情境即可。</p>' +
      cats.map(function (c) {
        var items = SPEAKING.filter(function (s) { return s.category === c[0]; });
        return "<h2>" + c[1] + '</h2><div class="lesson-grid">' + items.map(function (s) {
          return '<button class="lesson-card" data-speak="' + s.id + '"><div class="topic">' + esc(s.title) + "</div>" +
            '<p class="muted small">' + esc(s.prompt.slice(0, 60)) + "…" +
            (state.speakingDone[s.id] ? ' · <span class="done-tag">✓ 已練習</span>' : "") + "</p></button>";
        }).join("") + "</div>";
      }).join("");
    app.querySelectorAll("[data-speak]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = SPEAKING.filter(function (x) { return x.id === b.getAttribute("data-speak"); })[0];
        renderSpeakingScenario(s);
      });
    });
  }
  function renderSpeakingScenario(s) {
    scrollTop();
    var item = { q: s.prompt, options: s.choices, answer: s.answer, explain: s.choiceExplain };
    app.innerHTML =
      '<button class="btn ghost small" id="backBtn">← 回口說列表</button>' +
      '<p class="eyebrow" style="margin-top:28px">Speaking</p><h1>' + esc(s.title) + "</h1>" +
      '<div class="card"><p class="muted small">情境問題（先選最自然的回應）· ' + esc(s.promptZh || "") + '</p><p><button class="btn ghost small" id="promptPlay">播放問題</button></p>' +
      quizHTML(item, '<span class="chip gold">口說 · 選最佳回應</span>') + "</div>" +
      '<div class="card" id="refCard" hidden><h3 style="margin-top:0">參考答案（開口跟讀）</h3>' +
      '<p class="reference-answer ko">“' + esc(s.reference) + '”</p>' + (state.showRom ? '<p class="rom-line">' + esc(s.referenceRom) + "</p>" : "") + '<p class="muted small">' + esc(s.referenceZh) + "</p>" +
      '<button class="btn small" id="refPlay">播放參考答案</button> ' +
      '<button class="btn ghost small" id="micBtn">語音辨識練習</button>' +
      '<p class="muted small" id="micResult"></p>' +
      "<h3>句型框架</h3>" + s.frames.map(function (f) { return '<span class="chip">' + esc(f) + "</span>"; }).join("") +
      "<h3>常見文法／用詞錯誤</h3>" + s.pitfalls.map(function (p) {
        return '<div class="phrase-row"><span style="color:var(--red)">✗ ' + esc(p.wrong) + '</span><br><span style="color:var(--green)">✓ ' + esc(p.right) + '</span><br><span class="muted small">' + esc(p.note) + "</span></div>";
      }).join("") +
      '<p style="margin-top:20px"><button class="btn" id="practicedBtn">我已開口練習 ✓</button></p></div>';
    document.getElementById("backBtn").addEventListener("click", viewSpeaking);
    bindQuiz(app.querySelector(".card"), item, function (correct, chosen) {
      recordAnswer("speaking", correct);
      if (!correct) addError("speaking", "speaking", s.prompt, s.choices, s.answer, chosen, s.choiceExplain);
      save();
      document.getElementById("refCard").hidden = false;
      document.getElementById("refCard").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("promptPlay").addEventListener("click", function () { speak(s.prompt, 0.88); });
    document.getElementById("refPlay").addEventListener("click", function () { speak(s.reference, 0.92); });
    document.getElementById("micBtn").addEventListener("click", function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      var out = document.getElementById("micResult");
      if (!SR) { out.textContent = "此瀏覽器不支援語音辨識，請直接大聲跟讀即可（不影響進度）。"; return; }
      var rec = new SR(); rec.lang = "ko-KR"; rec.interimResults = false;
      out.textContent = "聆聽中，請說出你的回答…";
      rec.onresult = function (e) {
        out.textContent = "辨識結果：" + e.results[0][0].transcript;
      };
      rec.onerror = function () { out.textContent = "辨識失敗，請再試一次，或直接跟讀即可。"; };
      try { rec.start(); } catch (e) { out.textContent = "無法啟動語音辨識，請直接跟讀即可。"; }
    });
    document.getElementById("practicedBtn").addEventListener("click", function () {
      state.speakingDone[s.id] = true; creditMinutes(1); save();
      var todayCount = state.history.filter(function (h) { return h.date === todayKey() && h.section === "speaking"; }).length;
      completeSection("speaking", s.title, null, null);
      toast(todayCount >= 1 ? "今日口說完成 ✓" : "完成 1 個情境，再練 1 個就達標");
      viewSpeaking();
    });
  }

  /* ---------- yuju lab ---------- */
  function viewYuju() {
    app.innerHTML =
      '<p class="eyebrow">YUJU Listening Lab</p><h1>聽懂 YUJU 專區</h1>' +
      '<p class="lede">十課拆解訪談、直播與日常口語：關鍵片語、情境範例與小測驗，聽懂她話裡的語氣與心情。</p>' +
      '<div class="lesson-grid">' + YUJU.map(function (b) {
        return '<button class="lesson-card" data-yuju="' + b.id + '"><div class="topic">' + esc(b.topic) + "</div>" +
          '<p class="muted small">' + esc(b.title) +
          (state.yujuDone[b.id] ? ' · <span class="done-tag">✓ 已完成</span>' : "") + "</p></button>";
      }).join("") + "</div>";
    app.querySelectorAll("[data-yuju]").forEach(function (b) {
      b.addEventListener("click", function () {
        var lesson = YUJU.filter(function (x) { return x.id === b.getAttribute("data-yuju"); })[0];
        renderYujuLesson(lesson);
      });
    });
  }
  function renderYujuLesson(b) {
    scrollTop();
    var answered = 0, correctCount = 0;
    app.innerHTML =
      '<button class="btn ghost small" id="backBtn">← 回專區列表</button>' +
      '<p class="eyebrow" style="margin-top:28px">YUJU Listening Lab</p><h1>' + esc(b.topic) + "</h1>" +
      '<p class="lede">' + esc(b.intro) + "</p>" +
      '<div class="card"><h3 style="margin-top:0">關鍵片語</h3>' +
      b.phrases.map(function (p) {
        return '<div class="phrase-row line-row"><span class="line-body"><span class="en ko">' + esc(p.ko) + "</span>" + romBlock(p.rom) + '<span class="line-zh">' + esc(p.zh) + '</span><span class="line-example ko">“' + esc(p.example) + '”</span>' + romBlock(p.exampleRom) + '<span class="line-zh">' + esc(p.exampleZh) + "</span></span>" +
          '<span class="line-actions"><button class="btn ghost small" data-say="' + esc(p.example) + '">播放</button></span></div>';
      }).join("") + "</div>" +
      '<div class="card"><h3 style="margin-top:0">情境範例：' + esc(String(b.excerpt.title).replace(/^範例[:：]\s*/,'')) + '</h3><p><button class="btn ghost small" id="excerptPlay">播放範例</button></p>' +
      '<div class="excerpt ko">' + esc(b.excerpt.body) + '</div><div class="excerpt muted">' + esc(b.excerpt.bodyZh) + "</div></div>" +
      "<h2>小測驗</h2>" +
      b.quiz.map(function (q, i) {
        return '<div class="card" id="bq' + i + '">' + quizHTML(q, '<span class="chip gold">' + esc(b.topic) + " " + (i + 1) + "</span>") + "</div>";
      }).join("") + '<div id="yujuDoneBox"></div>';
    document.getElementById("backBtn").addEventListener("click", viewYuju);
    document.getElementById("excerptPlay").addEventListener("click", function () { speak(b.excerpt.body.replace(/^[A-Za-z\uAC00-\uD7A3 ]+:/gm, ""), 0.88); });
    app.querySelectorAll("[data-say]").forEach(function (btn) {
      btn.addEventListener("click", function () { speak(btn.getAttribute("data-say"), 0.92); });
    });
    b.quiz.forEach(function (q, i) {
      bindQuiz(document.getElementById("bq" + i), q, function (correct, chosen) {
        recordAnswer("yuju", correct);
        answered++; if (correct) correctCount++;
        else addError("yuju", "yuju", q.q, q.options, q.answer, chosen, q.explain);
        save();
        if (answered === b.quiz.length) {
          state.yujuDone[b.id] = true;
          save();
          completeSection("listening", "聽懂 YUJU · " + b.topic, correctCount, b.quiz.length);
          document.getElementById("yujuDoneBox").innerHTML =
            '<div class="card center-card"><h2>' + correctCount + " / " + b.quiz.length + ' 答對 · 本課完成 ✓</h2>' +
            '<button class="btn" id="yujuBack">回專區列表</button></div>';
          document.getElementById("yujuBack").addEventListener("click", viewYuju);
        }
      });
    });
  }

  /* ---------- errors & review ---------- */
  function viewErrors() {
    var due = dueErrors();
    var byCat = {};
    state.errors.forEach(function (e) { byCat[e.category] = (byCat[e.category] || 0) + 1; });
    var catRows = Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; });
    var days7 = last7Days();
    var maxAcc = 100;
    app.innerHTML =
      '<p class="eyebrow">Error Tracking</p><h1>錯題追蹤與間隔複習</h1>' +
      '<p class="lede">答錯的題目會依 1、3、7、14 天間隔排入複習；複習答對會往下一階段，答錯則重新開始。</p>' +
      '<div class="grid grid-4">' +
        stat(due.length, "今日到期複習") +
        stat(state.errors.length, "錯題庫總數") +
        stat(pct(state.grammarStats.correct, state.grammarStats.total) + "%", "文型正確率") +
        stat("Lv." + state.grammarLevel, "目前文型難度") +
      "</div>" +
      '<div class="card"><h3 style="margin-top:0">今日複習</h3>' +
      (due.length
        ? '<p>有 ' + due.length + ' 題到期，現在複習效果最好。</p><button class="btn" id="startReview">開始複習（' + Math.min(due.length, 10) + " 題）</button>"
        : '<p class="muted">目前沒有到期的錯題。</p><button class="btn ghost" id="markReview">標記今日複習完成</button>') +
      "</div>" +
      '<div class="grid grid-2"><div class="card"><h3 style="margin-top:0">常犯錯誤分類</h3>' +
      (catRows.length ? "<table><tr><th>類型</th><th>題數</th></tr>" + catRows.map(function (c) {
        return "<tr><td>" + esc(CAT_ZH[c] || c) + "</td><td>" + byCat[c] + "</td></tr>";
      }).join("") + "</table>" : '<p class="muted">尚無錯題紀錄。</p>') + "</div>" +
      '<div class="card"><h3 style="margin-top:0">最近 7 天答題正確率</h3><div class="bars">' +
      days7.map(function (x) {
        var v = x.acc === null ? 0 : x.acc;
        return '<div class="bar-col"><span class="bar-val">' + (x.acc === null ? "" : x.acc + "%") + '</span><div class="bar' + (x.acc === null ? " empty" : "") + '" style="height:' + Math.max(3, v / maxAcc * 70) + 'px"></div><span class="bar-label">' + x.label + "</span></div>";
      }).join("") + "</div>" +
      (days7.some(function (x) { return x.acc !== null; }) ? "" : '<p class="chart-empty">尚無資料 — 答題後這裡會顯示每日正確率。</p>') +
      "</div></div>" +
      (state.errors.length ? '<div class="card"><h3 style="margin-top:0">錯題清單（最近 15 題）</h3><div class="table-scroll"><table class="error-table"><tr><th>日期</th><th>類型</th><th>題目</th><th>下次複習</th></tr>' +
        state.errors.slice(-15).reverse().map(function (e) {
          return '<tr><td data-label="日期" class="nowrap">' + esc(e.date) + '</td><td data-label="類型">' + esc(CAT_ZH[e.category] || e.category) + '</td><td data-label="題目">' + esc(e.q.slice(0, 70)) + (e.q.length > 70 ? "…" : "") + '</td><td data-label="下次複習" class="nowrap">' + esc(e.due) + "</td></tr>";
        }).join("") + "</table></div></div>" : "");
    var sr = document.getElementById("startReview");
    if (sr) sr.addEventListener("click", function () { startReview(due.slice(0, 10)); });
    var mr = document.getElementById("markReview");
    if (mr) mr.addEventListener("click", function () {
      completeSection("review", "無到期錯題", null, null);
      toast("今日複習已標記完成 ✓");
      nav("plan");
    });
  }
  function startReview(list) {
    scrollTop();
    var session = { list: list, idx: 0, correct: 0 };
    app.innerHTML = '<p class="eyebrow">Spaced Review</p><h1>錯題複習</h1><div class="card" id="revCard"></div>';
    renderReviewQ(session);
  }
  function renderReviewQ(session) {
    var card = document.getElementById("revCard");
    if (!card) return;
    if (session.idx >= session.list.length) {
      completeSection("review", "複習 " + session.list.length + " 題", session.correct, session.list.length);
      card.innerHTML = '<div class="complete-box"><p class="eyebrow">Session Complete</p><h2>' + session.correct + " / " + session.list.length + ' 答對</h2>' +
        '<p class="muted">答對的題目已排到下一個間隔（3／7／14 天），完成最後階段會移出錯題庫。</p>' +
        '<button class="btn" id="revBack">回錯題頁</button></div>';
      document.getElementById("revBack").addEventListener("click", viewErrors);
      return;
    }
    var e = session.list[session.idx];
    var order = shuffle(e.options.map(function (o, i) { return i; }));
    var item = {
      q: e.q,
      options: order.map(function (i) { return e.options[i]; }),
      answer: order.indexOf(e.answer),
      explain: e.explain
    };
    card.innerHTML =
      '<div class="session-bar"><span>第 ' + (session.idx + 1) + " / " + session.list.length + ' 題</span><span>答對 ' + session.correct + "</span></div>" +
      '<div class="progress"><i style="width:' + session.idx / session.list.length * 100 + '%"></i></div>' +
      quizHTML(item, '<span class="chip gold">' + esc(CAT_ZH[e.category] || e.category) + '</span><span class="chip">原答錯日期 ' + esc(e.date) + "</span>") +
      '<div style="margin-top:18px;text-align:right"><button class="btn" id="revNext" disabled>下一題 →</button></div>';
    bindQuiz(card, item, function (correct) {
      recordAnswer("review", correct);
      var intervals = [1, 3, 7, 14];
      var idx = state.errors.findIndex(function (x) { return x.id === e.id; });
      if (idx >= 0) {
        if (correct) {
          session.correct++;
          var stage = (state.errors[idx].stage || 0) + 1;
          if (stage >= intervals.length) state.errors.splice(idx, 1);
          else {
            state.errors[idx].stage = stage;
            state.errors[idx].due = todayKey(new Date(Date.now() + intervals[stage] * 86400000));
          }
        } else {
          state.errors[idx].stage = 0;
          state.errors[idx].due = todayKey(new Date(Date.now() + 86400000));
        }
      }
      save(); renderHeader();
      var nb = document.getElementById("revNext");
      nb.disabled = false;
      nb.addEventListener("click", function () { session.idx++; renderReviewQ(session); });
    });
  }

  /* ---------- listening diagnostic ---------- */
  var DIAGNOSTIC = [
    { ko: "안녕하세요, 오늘 날씨가 정말 좋네요.", options: ["你好，今天天氣真好。", "你好，今天很忙。", "謝謝你的禮物。", "明天見。"], answer: 0 },
    { ko: "이 노래를 들으면 마음이 편해져요.", options: ["這首歌很難唱。", "聽這首歌心情會變平靜。", "我想買這張專輯。", "這首歌是昨天錄的。"], answer: 1 },
    { ko: "여러분, 오늘도 와 주셔서 감사해요.", options: ["大家，今天也謝謝你們來。", "大家，請安靜一點。", "今天的直播結束了。", "請大家明天再來。"], answer: 0 },
    { ko: "요즘 새로운 곡을 준비하고 있어요.", options: ["最近在休息。", "最近在準備新歌。", "新歌已經發行了。", "最近去旅行了。"], answer: 1 },
    { ko: "팬 여러분 덕분에 힘이 나요.", options: ["因為粉絲們，我充滿力量。", "粉絲們請給我力量吧。", "我今天沒有力氣。", "謝謝粉絲送的禮物。"], answer: 0 },
    { ko: "이 가사는 제 진심을 담은 이야기예요.", options: ["這段歌詞很難背。", "這段歌詞是別人的故事。", "這段歌詞承載了我的真心。", "我忘記歌詞了。"], answer: 2 },
    { ko: "내일은 비가 올 것 같으니까 우산 챙기세요.", options: ["明天會下雪，記得穿暖一點。", "明天好像會下雨，記得帶傘。", "今天下雨了，所以沒出門。", "雨停了，可以出門了。"], answer: 1 },
    { ko: "여러분과 함께한 시간은 저에게 큰 선물이었어요.", options: ["和大家共度的時光對我來說是很大的禮物。", "我準備了禮物要送給大家。", "大家送的禮物我都收到了。", "下次見面時再送禮物。"], answer: 0 }
  ];
  function viewDiagnostic() {
    var session = { idx: 0, correct: 0 };
    app.innerHTML = '<p class="eyebrow">Listening Diagnostic</p><h1>聽力診斷</h1>' +
      '<p class="lede">共 8 題：先按播放聽韓文句子，再選出正確意思。不用打字，憑直覺作答即可。</p>' +
      '<div class="card" id="diagCard"></div>';
    renderDiagQ(session);
  }
  function renderDiagQ(session) {
    var card = document.getElementById("diagCard");
    if (!card) return;
    if (session.idx >= DIAGNOSTIC.length) {
      var level = session.correct <= 2 ? 1 : session.correct <= 4 ? 2 : session.correct <= 6 ? 3 : session.correct === 7 ? 4 : 5;
      state.grammarLevel = level;
      state.diagnosticDone = true;
      state.history.unshift({ date: todayKey(), section: "diagnostic", detail: "聽力診斷 · 起始難度 Lv." + level, correct: session.correct, total: DIAGNOSTIC.length });
      state.history = state.history.slice(0, 60);
      save(); renderHeader();
      card.innerHTML = '<div class="complete-box"><p class="eyebrow">Diagnostic Complete</p>' +
        '<h2>' + session.correct + " / " + DIAGNOSTIC.length + ' 答對</h2>' +
        '<p class="muted">你的起始難度設定為 Lv.' + level + '（1–5）。之後會依作答表現自動升降，弱點類型也會加強出題。</p>' +
        '<button class="btn" id="diagPlan">開始今日計畫</button> <button class="btn ghost" id="diagHome">回總覽</button></div>';
      document.getElementById("diagPlan").addEventListener("click", function () { nav("plan"); });
      document.getElementById("diagHome").addEventListener("click", function () { nav("dashboard"); });
      return;
    }
    var item = DIAGNOSTIC[session.idx];
    var quizItem = { q: "聽聽看，這句話是什麼意思？", options: item.options, answer: item.answer, explain: "原句：" + item.ko };
    card.innerHTML =
      '<div class="session-bar"><span>第 ' + (session.idx + 1) + " / " + DIAGNOSTIC.length + ' 題</span><span>答對 ' + session.correct + "</span></div>" +
      '<div class="progress"><i style="width:' + session.idx / DIAGNOSTIC.length * 100 + '%"></i></div>' +
      '<p><button class="btn" id="diagPlay">▶ 播放句子</button> <button class="btn ghost" id="diagSlow">慢速</button></p>' +
      quizHTML(quizItem, '<span class="chip gold">聽力診斷</span>') +
      '<div style="margin-top:18px;text-align:right"><button class="btn" id="diagNext" disabled>下一題 →</button></div>';
    document.getElementById("diagPlay").addEventListener("click", function () { speak(item.ko, 0.92); });
    document.getElementById("diagSlow").addEventListener("click", function () { speak(item.ko, 0.7); });
    speak(item.ko, 0.92);
    bindQuiz(card, quizItem, function (correct) {
      recordAnswer("diagnostic", correct);
      if (correct) session.correct++;
      var nb = document.getElementById("diagNext");
      nb.disabled = false;
      nb.addEventListener("click", function () { session.idx++; renderDiagQ(session); });
    });
  }

  /* ---------- settings ---------- */
  function viewSettings() {
    app.innerHTML =
      '<p class="eyebrow">Settings</p><h1>設定與學習資料</h1>' +
      '<p class="lede">學習紀錄保存在此瀏覽器的 localStorage，不會上傳到任何伺服器。換裝置前請先匯出備份。</p>' +
      '<div class="card"><h3 style="margin-top:0">羅馬拼音</h3><p class="muted small">目前' + (state.showRom ? "顯示" : "隱藏") + '羅馬拼音。熟悉韓文字母後可以關掉，訓練直接讀韓文。</p>' +
      '<button class="btn" id="romBtn">' + (state.showRom ? "隱藏羅馬拼音" : "顯示羅馬拼音") + '</button></div>' +
      '<div class="card"><h3 style="margin-top:0">聽力診斷</h3><p class="muted small">8 題聽力選擇題，重新測量目前程度並調整起始難度（目前 Lv.' + state.grammarLevel + '）。</p>' +
      '<button class="btn" id="diagBtn2">重新做聽力診斷</button></div>' +
      '<div class="card"><h3 style="margin-top:0">匯出進度</h3><p class="muted small">下載 JSON 備份檔，包含答題紀錄、錯題庫、單字熟悉度與學習天數。</p>' +
      '<button class="btn" id="exportBtn">匯出進度 JSON</button></div>' +
      '<div class="card"><h3 style="margin-top:0">匯入進度</h3><p class="muted small">選擇先前匯出的 JSON 檔，將覆蓋目前的學習紀錄。</p>' +
      '<input type="file" id="importFile" accept="application/json,.json"></div>' +
      '<div class="card"><h3 style="margin-top:0">重置進度</h3><p class="muted small">清除所有學習紀錄，回到初始狀態（文型難度 Lv.3）。此動作無法復原。</p>' +
      '<button class="btn ghost" id="resetBtn" style="color:var(--red);border-color:var(--red)">重置所有進度</button></div>' +
      '<div class="card"><h3 style="margin-top:0">關於本平台</h3><p class="small muted">Korean Learning Hub · 題庫：文型 ' + GRAMMAR.length + " 題、單字 " + VOCAB.length + " 個、聽力 " + LISTENING.length + " 篇、口說情境 " + SPEAKING.length + " 個、聽懂 YUJU 專區 " + YUJU.length + ' 課。聽力與跟讀使用瀏覽器內建韓語語音（speechSynthesis ko-KR），聲音品質依裝置而異。</p></div>';
    document.getElementById("romBtn").addEventListener("click", function () { state.showRom = !state.showRom; save(); viewSettings(); });
    document.getElementById("diagBtn2").addEventListener("click", function () { nav("diagnostic"); });
    document.getElementById("exportBtn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "korean-learning-hub-progress-" + todayKey() + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("進度已匯出");
    });
    document.getElementById("importFile").addEventListener("change", function (ev) {
      var file = ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object" || !parsed.days) throw new Error("bad format");
          state = parsed;
          var d = defaultState();
          for (var k in d) if (state[k] === undefined) state[k] = d[k];
          save(); renderHeader();
          toast("進度匯入成功 ✓");
          nav("dashboard");
        } catch (e) { toast("匯入失敗：檔案格式不正確"); }
      };
      reader.readAsText(file);
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
      if (confirm("確定要清除所有學習紀錄嗎？此動作無法復原。")) {
        state = defaultState(); save(); renderHeader();
        toast("進度已重置");
        nav("dashboard");
      }
    });
  }

  /* ---------- init ---------- */
  day(); save();
  nav("dashboard");
})();
