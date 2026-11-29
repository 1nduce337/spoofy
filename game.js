/* ==========================================================================
   FRONT PAGE, 1873–1877 — GAME LOGIC
   All historical text lives in data.js. This file only handles screens,
   choices, and meters.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.GAME_DATA;
  var app = document.getElementById("app");

  /* ---------- Tunable rules ---------- */
  var RULES = {
    start: { circulation: 45, awareness: 40, fatigue: 25 },
    leadMultiplier: 1.5,            // first story chosen counts extra
    reconstructionKinds: ["south", "courts"],
    fatigueDampens: 120,            // Southern awareness gain x (1 - fatigue/120)...
    fatigueFloor: 0.15,             // ...but never less than 15% of the gain
    circulationCeiling: 120,        // circulation gains shrink as the paper nears saturation
    fatigueCirculationStep: 25,     // -1 circulation per 25 fatigue, per Southern story
    restRecovery: 4                 // fatigue drop if no Southern story is printed
  };

  var KIND_LABELS = {
    south: "The South",
    courts: "The Courts",
    economy: "Finance",
    labor: "Labor",
    politics: "Washington",
    press: "Books & Press",
    nation: "The Nation"
  };

  var METER_NAMES = {
    circulation: "Circulation",
    awareness: "Awareness of the South",
    fatigue: "Reader Fatigue"
  };

  /* ---------- State ---------- */
  var state;
  function newState() {
    return {
      round: 0,
      meters: copy(RULES.start),
      picks: [],          // card ids, in order (first = lead)
      history: []         // one entry per round
    };
  }

  /* ---------- Helpers ---------- */
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // Escape, then turn *text* into italics.
  function fmt(s) { return esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>"); }
  function paras(arr) { return (arr || []).map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join(""); }
  function isReconstruction(card) { return RULES.reconstructionKinds.indexOf(card.kind) !== -1; }
  function cardById(round, id) {
    for (var i = 0; i < round.cards.length; i++) if (round.cards[i].id === id) return round.cards[i];
    return null;
  }
  function signed(n) { return (n > 0 ? "+" : n < 0 ? "−" : "±") + Math.abs(n); }

  function show(html, focusSel) {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    var f = app.querySelector(focusSel || "h1, h2");
    if (f) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
  }

  /* ---------- Shared pieces ---------- */
  function masthead(dateline) {
    return '<header class="masthead">' +
      '<div class="masthead-top"><span>Est. 1858</span><span>' + esc(D.paperMotto) + '</span><span>Fictional Edition</span></div>' +
      '<div class="paper-name">' + esc(D.paperName) + '</div>' +
      '<div class="masthead-rule"><span>' + esc(dateline || "1873 – 1877") + '</span></div>' +
      '</header>';
  }

  function meterBlock(m, deltas) {
    var keys = ["circulation", "awareness", "fatigue"];
    return '<div class="meters" aria-label="Your meters">' + keys.map(function (k) {
      var d = deltas ? deltas[k] : null;
      var delta = (d === null || d === undefined) ? "" :
        '<span class="delta ' + (d > 0 ? "up" : d < 0 ? "down" : "") + '">' + signed(d) + '</span>';
      return '<div class="meter meter-' + k + '">' +
        '<div class="meter-label"><span>' + METER_NAMES[k] + '</span><span class="meter-val">' + m[k] + delta + '</span></div>' +
        '<div class="meter-bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + m[k] + '" aria-label="' + METER_NAMES[k] + '">' +
        '<div class="meter-fill" style="width:' + m[k] + '%"></div></div></div>';
    }).join("") + '</div>';
  }

  function progress() {
    var n = D.rounds.length;
    var dots = "";
    for (var i = 0; i < n; i++) {
      dots += '<span class="dot ' + (i < state.round ? "done" : i === state.round ? "now" : "") + '"></span>';
    }
    return '<div class="progress" aria-label="Edition ' + (state.round + 1) + ' of ' + n + '">' +
      '<span>Edition ' + (state.round + 1) + ' of ' + n + '</span>' + dots + '</div>';
  }

  /* ======================================================================
     SCREEN: TITLE
     ====================================================================== */
  function renderTitle() {
    var I = D.intro;
    var html = '<article class="page">' + masthead("Spring 1873 – Summer 1877") +
      '<section class="title-screen">' +
      '<h1 class="big-head">' + fmt(I.title) + '</h1>' +
      '<p class="subhead">' + fmt(I.subtitle) + '</p>' +
      '<div class="columns two">' + paras(I.paragraphs) + '</div>' +
      '<div class="boxed"><h3>Your Ledger</h3><dl class="meter-help">' +
      I.meterHelp.map(function (m) { return '<dt>' + esc(m.name) + '</dt><dd>' + fmt(m.text) + '</dd>'; }).join("") +
      '</dl></div>' +
      '<details class="glossary"><summary>Key terms (open before you play)</summary><dl>' +
      I.glossary.map(function (g) { return '<dt>' + esc(g.term) + '</dt><dd>' + fmt(g.text) + '</dd>'; }).join("") +
      '</dl></details>' +
      '<p class="disclaimer">' + fmt(I.disclaimer) + ' <a href="citations.html">See the full list of sources.</a></p>' +
      '<div class="actions"><button class="btn primary" id="start">Take the Editor’s Chair</button></div>' +
      '</section></article>';
    show(html);
    document.getElementById("start").onclick = function () { state = newState(); renderBriefing(); };
  }

  /* ======================================================================
     SCREEN: BRIEFING
     ====================================================================== */
  function renderBriefing() {
    var R = D.rounds[state.round];
    var html = '<article class="page">' + masthead(R.dates) + progress() +
      '<section class="briefing">' +
      '<p class="kicker">Editor’s Briefing · ' + esc(R.dates) + '</p>' +
      '<h1 class="big-head">' + fmt(R.title) + '</h1>' +
      '<div class="lede">' + paras(R.briefing) + '</div>' +
      (R.slotNote ? '<div class="notice">' + fmt(R.slotNote) + '</div>' : '') +
      meterBlock(state.meters) +
      '<div class="actions"><button class="btn primary" id="go">To the Story Desk →</button></div>' +
      '</section></article>';
    show(html);
    document.getElementById("go").onclick = function () { state.picks = []; renderDesk(); };
  }

  /* ======================================================================
     SCREEN: STORY DESK
     ====================================================================== */
  function renderDesk() {
    var R = D.rounds[state.round];
    var full = state.picks.length >= R.slots;

    var cards = R.cards.map(function (c) {
      var pos = state.picks.indexOf(c.id);
      var chosen = pos !== -1;
      var disabled = !chosen && full;
      return '<button class="card kind-' + c.kind + (chosen ? " chosen" : "") + '" data-id="' + c.id + '"' +
        ' aria-pressed="' + chosen + '"' + (disabled ? ' aria-disabled="true"' : '') + '>' +
        '<span class="stamp">' + esc(KIND_LABELS[c.kind] || c.kind) + '</span>' +
        (chosen ? '<span class="slot-tag">' + (pos === 0 ? "LEAD" : "Col. " + (pos + 1)) + '</span>' : '') +
        '<span class="card-head">' + fmt(c.headline) + '</span>' +
        '<span class="card-body">' + fmt(c.body) + '</span>' +
        '</button>';
    }).join("");

    var slotsHtml = "";
    for (var i = 0; i < R.slots; i++) {
      var id = state.picks[i];
      var c = id ? cardById(R, id) : null;
      slotsHtml += '<div class="fp-slot ' + (i === 0 ? "lead" : "") + (c ? " filled" : "") + '">' +
        (c ? '<div class="fp-head">' + fmt(c.headline) + '</div><div class="fp-body">' + fmt(c.body) + '</div>'
           : '<div class="fp-empty">' + (i === 0 ? "Lead story" : "Column " + (i + 1)) + ' — choose a story</div>') +
        '</div>';
    }

    var html = '<article class="page">' + masthead(R.dates) + progress() +
      '<section class="desk">' +
      '<div class="desk-head"><h2>The Story Desk</h2><p class="desk-note">' + fmt(R.deskNote) +
      ' <strong>' + state.picks.length + ' / ' + R.slots + ' chosen.</strong></p></div>' +
      '<div class="desk-layout">' +
      '<div class="card-grid">' + cards + '</div>' +
      '<aside class="proof">' +
      '<h3>Tomorrow’s Front Page</h3>' +
      '<div class="frontpage slots-' + R.slots + '">' +
      '<div class="fp-mast">' + esc(D.paperName) + '</div>' + slotsHtml + '</div>' +
      meterBlock(state.meters) +
      '<p class="hint">Click a story to set it in type; click again to pull it. The first story you choose is the lead.</p>' +
      '<button class="btn primary" id="press" data-press' + (full ? "" : " disabled") + '>Go to Press</button>' +
      '</aside></div></section>' +
      '<div class="mobile-bar"><span>' + state.picks.length + ' / ' + R.slots + ' stories chosen</span>' +
      '<button class="btn primary" data-press' + (full ? "" : " disabled") + '>Go to Press</button></div>' +
      '</article>';
    show(html, ".desk-head h2");

    Array.prototype.forEach.call(app.querySelectorAll(".card"), function (el) {
      el.onclick = function () {
        var id = el.getAttribute("data-id");
        var pos = state.picks.indexOf(id);
        if (pos !== -1) state.picks.splice(pos, 1);
        else if (state.picks.length < R.slots) state.picks.push(id);
        else return;
        var y = window.scrollY;
        renderDesk();
        window.scrollTo(0, y);
        var again = app.querySelector('.card[data-id="' + id + '"]');
        if (again) again.focus({ preventScroll: true });
      };
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-press]"), function (b) {
      b.onclick = function () { if (state.picks.length >= R.slots) goToPress(); };
    });
  }

  /* ======================================================================
     METER MATH
     ====================================================================== */
  function goToPress() {
    var R = D.rounds[state.round];
    var before = copy(state.meters);
    var m = state.meters;
    var d = { circulation: 0, awareness: 0, fatigue: 0 };
    var ranSouth = false;

    state.picks.forEach(function (id, i) {
      var c = cardById(R, id);
      var mult = i === 0 ? RULES.leadMultiplier : 1;
      var e = c.effects || {};
      var circ = e.circulation || 0, aw = e.awareness || 0, fat = e.fatigue || 0;
      if (isReconstruction(c)) {
        ranSouth = true;
        if (aw > 0) aw = aw * Math.max(RULES.fatigueFloor, 1 - m.fatigue / RULES.fatigueDampens);
        circ = circ - Math.floor(m.fatigue / RULES.fatigueCirculationStep);
      }
      d.circulation += circ * mult;
      d.awareness += aw * mult;
      d.fatigue += fat * mult;
    });
    if (!ranSouth) d.fatigue -= RULES.restRecovery;
    if (d.circulation > 0) d.circulation *= Math.max(0.2, 1 - m.circulation / RULES.circulationCeiling);

    var choice = { circulation: Math.round(d.circulation), awareness: Math.round(d.awareness), fatigue: Math.round(d.fatigue) };
    var drift = R.drift || { circulation: 0, awareness: 0, fatigue: 0 };

    ["circulation", "awareness", "fatigue"].forEach(function (k) {
      m[k] = clamp(m[k] + choice[k] + (drift[k] || 0));
    });

    var total = {
      circulation: m.circulation - before.circulation,
      awareness: m.awareness - before.awareness,
      fatigue: m.fatigue - before.fatigue
    };

    state.history.push({
      roundId: R.id, title: R.title, dates: R.dates,
      picks: state.picks.slice(),
      before: before, after: copy(m), choice: choice, drift: drift, total: total
    });
    renderHappened();
  }

  function readerReport(h) {
    var lines = [];
    var c = h.choice;
    if (c.circulation >= 10) lines.push("Your front page flew off the newsstands. In hard times, readers wanted news that touched their own pockets.");
    else if (c.circulation > 0) lines.push("Sales held up reasonably well.");
    else lines.push("Sales sagged. Some readers told your newsboys they had heard enough about the South.");
    if (c.awareness >= 12) lines.push("Your readers learned what was happening to Reconstruction, and some wrote to their congressmen.");
    else if (c.awareness > 0) lines.push("A few readers were reminded of the South, but it was not the story of the day.");
    else if (c.awareness < 0) lines.push("Your coverage left readers more convinced that Reconstruction had failed, or less aware of it than before.");
    else lines.push("The South did not appear on your front page. For most of your readers, it simply faded from view.");
    if (c.fatigue >= 10) lines.push("Reader fatigue rose sharply: “Southern outrages” were starting to sound like old news.");
    return lines;
  }

  /* ======================================================================
     SCREEN: WHAT ACTUALLY HAPPENED
     ====================================================================== */
  function renderHappened() {
    var R = D.rounds[state.round];
    var H = R.happened;
    var h = state.history[state.history.length - 1];
    var printed = h.picks.map(function (id) { return cardById(R, id); });
    var spiked = R.cards.filter(function (c) { return h.picks.indexOf(c.id) === -1; });

    var srcs = (H.sources || []).map(function (s) {
      return '<blockquote class="source"><p>“' + fmt(s.quote) + '”</p><footer>— ' + fmt(s.cite) + '</footer>' +
        (s.context ? '<p class="src-context">' + fmt(s.context) + '</p>' : '') + '</blockquote>';
    }).join("");

    var html = '<article class="page">' + masthead(R.dates) + progress() +
      '<section class="results">' +
      '<div class="results-top">' +
      '<div class="your-edition"><h3>Your Edition</h3>' +
      '<ol class="printed">' + printed.map(function (c, i) {
        return '<li><span class="mini-stamp">' + (i === 0 ? "Lead" : "Col. " + (i + 1)) + '</span> ' + fmt(c.headline) + '</li>';
      }).join("") + '</ol>' +
      '<p class="spiked-label">Left off the front page:</p><ul class="spiked">' +
      spiked.map(function (c) { return '<li>' + fmt(c.headline) + '</li>'; }).join("") + '</ul>' +
      '<div class="report">' + readerReport(h).map(function (l) { return '<p>' + fmt(l) + '</p>'; }).join("") + '</div>' +
      '<p class="forces"><strong>Forces beyond your desk:</strong> ' + fmt(h.drift.note || "") +
      ' <span class="drift-nums">(' + ["circulation", "awareness", "fatigue"].map(function (k) {
        return METER_NAMES[k] + " " + signed(h.drift[k] || 0);
      }).join(" · ") + ')</span></p>' +
      meterBlock(state.meters, h.total) +
      '</div></div>' +

      '<div class="happened">' +
      '<p class="kicker">What Actually Happened · ' + esc(R.dates) + '</p>' +
      '<h1 class="big-head">' + fmt(R.title) + '</h1>' +
      '<div class="columns two">' + paras(H.paragraphs) + '</div>' +

      '<div class="response-grid">' + (H.response || []).map(function (r) {
        return '<div class="response"><h4>' + esc(r.label) + '</h4><p>' + fmt(r.text) + '</p></div>';
      }).join("") + '</div>' +

      '<h3 class="section-rule">Perspectives</h3>' +
      '<div class="perspectives">' + (H.perspectives || []).map(function (p) {
        return '<div class="persp"><h4>' + esc(p.who) + '</h4><p>' + fmt(p.text) + '</p></div>';
      }).join("") + '</div>' +

      (H.argument ? '<div class="argument"><span class="arg-tag">' + esc(H.argument.type) + '</span><p>' + fmt(H.argument.text) + '</p></div>' : '') +

      '<h3 class="section-rule">From the Record</h3>' + srcs +
      '</div>' +

      '<div class="actions"><button class="btn primary" id="next">' +
      (state.round < D.rounds.length - 1 ? "Next Edition →" : "July 1877 →") + '</button></div>' +
      '</section></article>';
    show(html, ".your-edition h3");

    document.getElementById("next").onclick = function () {
      state.round++;
      if (state.round < D.rounds.length) renderBriefing();
      else renderEpilogue();
    };
  }

  /* ======================================================================
     SCREEN: EPILOGUE (Great Railroad Strike)
     ====================================================================== */
  function renderEpilogue() {
    var E = D.epilogue;
    var html = '<article class="page extra-page">' + masthead(E.dates) +
      '<section class="epilogue">' +
      '<div class="extra">' + esc(E.extra) + '</div>' +
      '<h1 class="big-head">' + fmt(E.headline) + '</h1>' +
      '<p class="kicker">No choice this time. Some stories make the front page on their own.</p>' +
      '<div class="columns two">' + paras(E.paragraphs) + '</div>' +
      '<blockquote class="source"><p>“' + fmt(E.source.quote) + '”</p><footer>— ' + fmt(E.source.cite) + '</footer>' +
      '<p class="src-context">' + fmt(E.source.context) + '</p></blockquote>' +
      '<div class="argument"><span class="arg-tag">Think About It</span><p>' + fmt(E.question) + '</p></div>' +
      '<div class="actions"><button class="btn primary" id="verdict">The Verdict of History →</button></div>' +
      '</section></article>';
    show(html);
    document.getElementById("verdict").onclick = renderDebrief;
  }

  /* ======================================================================
     SCREEN: DEBRIEF
     ====================================================================== */
  function tally() {
    var t = { reconstruction: 0, other: 0, total: 0 };
    state.history.forEach(function (h, ri) {
      var R = D.rounds[ri];
      h.picks.forEach(function (id) {
        var c = cardById(R, id);
        t.total++;
        if (isReconstruction(c)) t.reconstruction++; else t.other++;
      });
    });
    return t;
  }

  function profile(t) {
    var share = t.total ? t.reconstruction / t.total : 0;
    if (share >= 0.5) return D.profiles.crusader;
    if (share <= 0.25) return D.profiles.business;
    return D.profiles.balanced;
  }

  function renderDebrief() {
    var X = D.ending;
    var t = tally();
    var p = profile(t);
    var m = state.meters;
    var pct = t.total ? Math.round(100 * t.reconstruction / t.total) : 0;

    var ledgerRows = state.history.map(function (h, ri) {
      var R = D.rounds[ri];
      var heads = h.picks.map(function (id, i) {
        var c = cardById(R, id);
        return '<span class="' + (isReconstruction(c) ? "tag-south" : "") + '">' + (i === 0 ? "<strong>" : "") + fmt(c.headline) + (i === 0 ? "</strong>" : "") + '</span>';
      }).join("<br>");
      return '<tr><th scope="row">' + esc(h.dates) + '</th><td>' + heads + '</td>' +
        '<td class="num">' + h.after.circulation + '</td><td class="num">' + h.after.awareness + '</td><td class="num">' + h.after.fatigue + '</td></tr>';
    }).join("");

    var list = function (arr) { return '<ul>' + arr.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join("") + '</ul>'; };

    var html = '<article class="page">' + masthead("The Verdict of History") +
      '<section class="debrief">' +
      '<p class="kicker">Final Edition</p>' +
      '<h1 class="big-head">' + fmt(X.title) + '</h1>' +

      '<div class="profile boxed">' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<p>' + fmt(p.text) + '</p>' +
      '<p class="stats"><strong>' + t.reconstruction + '</strong> of your <strong>' + t.total + '</strong> front-page stories (' + pct + '%) covered the South or the courts’ rulings on Reconstruction. ' +
      'Final circulation <strong>' + m.circulation + '</strong> · awareness <strong>' + m.awareness + '</strong> · fatigue <strong>' + m.fatigue + '</strong>.</p>' +
      '</div>' +

      '<div class="same-ending"><p>' + fmt(X.sameEnding) + '</p></div>' +

      '<h3 class="section-rule">Thesis</h3>' +
      '<p class="thesis">' + fmt(X.thesis) + '</p>' +

      '<div class="two-up">' +
      '<div><h3 class="section-rule">Causation</h3><p class="mini">How the panic redirected Northern attention</p>' + list(X.causation) + '</div>' +
      '<div><h3 class="section-rule">Complexity</h3><p class="mini">Why the panic was not the whole story</p>' + list(X.complexity) + '</div>' +
      '</div>' +

      '<h3 class="section-rule">Perspectives</h3>' +
      '<div class="perspectives">' + X.perspectives.map(function (q) {
        return '<div class="persp"><h4>' + esc(q.who) + '</h4><p>' + fmt(q.text) + '</p></div>';
      }).join("") + '</div>' +

      '<h3 class="section-rule">What One Editor Could — and Couldn’t — Change</h3>' +
      '<div class="two-up">' +
      '<div class="could"><h4>Your choices could affect…</h4>' + list(X.couldChange) + '</div>' +
      '<div class="couldnt"><h4>Your choices could not change…</h4>' + list(X.couldNotChange) + '</div>' +
      '</div>' +
      '<p class="structural">' + fmt(X.structuralPoint) + '</p>' +

      '<h3 class="section-rule">What Really Happened, 1873–1877</h3>' +
      '<ol class="timeline">' + X.timeline.map(function (e) {
        return '<li><span class="t-date">' + esc(e.date) + '</span><span>' + fmt(e.text) + '</span></li>';
      }).join("") + '</ol>' +

      '<h3 class="section-rule">Your Front Pages</h3>' +
      '<div class="table-wrap"><table class="ledger"><thead><tr><th>Edition</th><th>Stories printed (lead in bold; Southern news underlined)</th><th>Circ.</th><th>Aware.</th><th>Fatigue</th></tr></thead>' +
      '<tbody>' + ledgerRows + '</tbody></table></div>' +

      '<blockquote class="source"><p>“' + fmt(X.closingSource.quote) + '”</p><footer>— ' + fmt(X.closingSource.cite) + '</footer>' +
      '<p class="src-context">' + fmt(X.closingSource.context) + '</p></blockquote>' +

      '<h3 class="section-rule">Questions for Discussion</h3>' +
      '<ol class="reflect">' + X.reflection.map(function (q) { return '<li>' + fmt(q) + '</li>'; }).join("") + '</ol>' +

      '<h3 class="section-rule">Sources</h3>' +
      '<div class="two-up sources-list">' +
      D.citations.sections.filter(function (sec) { return sec.onFinalScreen; }).map(function (sec) {
        return '<div><h4>' + esc(sec.heading) + '</h4>' + list(sec.items.map(function (it) { return it.cite; })) + '</div>';
      }).join("") +
      '</div>' +
      '<p class="center"><a href="citations.html">Full citations page, with notes on where each source is used →</a></p>' +

      '<div class="actions"><button class="btn" id="print">Print / Save as PDF</button> <button class="btn primary" id="again">Edit the Paper Again</button></div>' +
      '</section></article>';
    show(html);
    document.getElementById("again").onclick = renderTitle;
    document.getElementById("print").onclick = function () { window.print(); };
  }

  /* ======================================================================
     SCREEN: CITATIONS (citations.html)
     ====================================================================== */
  function renderCitations() {
    var C = D.citations;
    var n = 0;
    var html = '<article class="page">' + masthead("Sources & Citations") +
      '<section class="citations">' +
      '<p class="kicker">' + fmt(D.intro.title) + '</p>' +
      '<h1 class="big-head">' + fmt(C.title) + '</h1>' +
      '<p class="cite-intro">' + fmt(C.intro) + '</p>' +
      C.sections.map(function (sec) {
        return '<h3 class="section-rule">' + esc(sec.heading) + '</h3><ol class="cite-list" start="' + (n + 1) + '">' +
          sec.items.map(function (it) {
            n++;
            return '<li><p class="cite">' + fmt(it.cite) +
              (it.url ? ' <a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.url.replace(/^https?:\/\//, "").replace(/\/$/, "")) + '</a>' : '') +
              '</p>' + (it.use ? '<p class="cite-use"><span>Used in:</span> ' + fmt(it.use) + '</p>' : '') + '</li>';
          }).join("") + '</ol>';
      }).join("") +
      '<div class="actions"><button class="btn" id="print">Print / Save as PDF</button> <a class="btn primary" href="index.html">← Play the Game</a></div>' +
      '</section></article>';
    show(html);
    document.title = C.title + " — " + D.intro.title;
    document.getElementById("print").onclick = function () { window.print(); };
  }

  /* ---------- Boot ---------- */
  state = newState();
  if (document.body.getAttribute("data-start") === "citations") renderCitations();
  else renderTitle();
})();
