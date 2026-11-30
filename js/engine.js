/* ==========================================================================
   HARD TIMES, 1873–1877 — ENGINE
   Reads window.STORY (js/story.js). No libraries, no build step.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.STORY;
  var app = document.getElementById("app");
  var IMG_DIR = "images/";
  var CHAPTERS = 5;

  var state = null;

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // **bold** and *italic*
  function fmt(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }
  function money(n) { return "$" + Math.max(0, Math.round(n)); }
  function yearOf(when) { var m = String(when || "").match(/18\d\d/); return m ? m[0] : ""; }

  function loadPlayed() {
    try { return JSON.parse(localStorage.getItem("hardtimes.played") || "{}"); } catch (e) { return {}; }
  }
  function markPlayed(id) {
    try { var p = loadPlayed(); p[id] = true; localStorage.setItem("hardtimes.played", JSON.stringify(p)); } catch (e) { /* ignore */ }
  }

  function mount(html, cls) {
    app.className = cls || "";
    app.innerHTML = html;
    window.scrollTo(0, 0);
    var panel = app.querySelector(".panel");
    if (panel) panel.scrollTop = 0;
    wireImages();
    var h = app.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* Images: show the picture if it exists, otherwise a styled placeholder
     that tells you which file to add. */
  function imageSlot(file, label, year, kind) {
    return '<div class="img-slot ' + (kind || "") + '" data-file="' + esc(file) + '">' +
      '<img src="' + esc(IMG_DIR + file) + '" alt="' + esc(label || "") + '">' +
      '<div class="ph" aria-hidden="true"><span class="ph-year">' + esc(year || "") + '</span>' +
      '<span class="ph-file">Add image: ' + esc(IMG_DIR + file) + '</span></div></div>';
  }
  function wireImages() {
    Array.prototype.forEach.call(app.querySelectorAll(".img-slot img"), function (img) {
      var slot = img.parentNode;
      function ok() { slot.classList.add("loaded"); }
      function bad() { slot.classList.add("missing"); }
      if (img.complete) { (img.naturalWidth > 0 ? ok : bad)(); }
      img.addEventListener("load", ok);
      img.addEventListener("error", bad);
    });
  }

  /* ======================================================================
     TITLE
     ====================================================================== */
  function renderTitle() {
    var played = loadPlayed();
    var cards = Object.keys(S.characters).map(function (id) {
      var c = S.characters[id];
      return '<button class="char-card theme-' + c.theme + '" data-char="' + id + '">' +
        imageSlot(c.portrait, c.name, c.name.split(" ").map(function (w) { return w[0]; }).join(""), "portrait") +
        '<span class="char-info">' +
        '<span class="char-role">' + esc(c.role) + '</span>' +
        '<span class="char-name">' + esc(c.name) + (played[id] ? ' <span class="badge">Played</span>' : '') + '</span>' +
        '<span class="char-blurb">' + fmt(c.blurb) + '</span>' +
        '<span class="char-go">Play as ' + esc(c.name.split(" ")[0]) + ' →</span>' +
        '</span></button>';
    }).join("");

    mount(
      '<main class="title-screen">' +
      '<div class="title-bg">' + imageSlot(S.cover || "cover.jpg", "", "", "cover") + '</div>' +
      '<div class="title-inner">' +
      '<p class="eyebrow">' + esc(S.years) + '</p>' +
      '<h1 class="game-title">' + esc(S.title) + '</h1>' +
      '<p class="game-sub">' + fmt(S.subtitle) + '</p>' +
      '<p class="game-intro">' + fmt(S.intro) + '</p>' +
      '<div class="char-grid">' + cards + '</div>' +
      '<p class="fineprint">' + fmt(S.disclaimer) + ' · <button class="linkish" id="to-big">Skip to the big picture</button></p>' +
      '</div></main>', "on-title");

    Array.prototype.forEach.call(app.querySelectorAll(".char-card"), function (b) {
      b.onclick = function () { start(b.getAttribute("data-char")); };
    });
    document.getElementById("to-big").onclick = function () { renderBigPicture(); };
  }

  /* ======================================================================
     PLAY
     ====================================================================== */
  function start(charId) {
    var c = S.characters[charId];
    state = { charId: charId, res: Object.assign({ bank: 0, mule: 0 }, c.resources) };
    go(c.start, [], null);
  }

  function meets(needs) {
    if (!needs) return true;
    return Object.keys(needs).every(function (k) { return (state.res[k] || 0) >= needs[k]; });
  }
  function needsLabel(needs) {
    return Object.keys(needs).map(function (k) {
      if (k === "money") return "costs " + money(needs[k]) + " · you have " + money(state.res.money);
      if (k === "health") return "needs " + needs[k] + " health · you have " + Math.round(state.res.health);
      return "needs " + k;
    }).join(" · ");
  }

  function applyEffects(effects, deltas) {
    if (!effects) return;
    Object.keys(effects).forEach(function (k) {
      state.res[k] = (state.res[k] || 0) + effects[k];
      if (k === "health") state.res.health = Math.max(0, Math.min(100, state.res.health));
      if (k === "money") state.res.money = Math.max(0, state.res.money);
      if (k === "money" || k === "health") deltas[k] = (deltas[k] || 0) + effects[k];
    });
  }

  function choose(choice) {
    if (!meets(choice.needs)) return;
    var deltas = {};
    var result = choice;
    if (choice.random) {
      var roll = Math.random(), acc = 0;
      result = choice.random[choice.random.length - 1];
      for (var i = 0; i < choice.random.length; i++) {
        acc += choice.random[i].chance;
        if (roll < acc) { result = choice.random[i]; break; }
      }
      applyEffects(choice.effects, deltas);
    }
    applyEffects(result.effects, deltas);
    var msgs = result.outcome ? [result.outcome] : [];
    var next = result.to || choice.to;
    if (state.res.health <= 0) next = S.characters[state.charId].collapse;
    go(next, msgs, deltas);
  }

  function go(sceneId, msgs, deltas) {
    var scene = S.scenes[sceneId];
    if (!scene) { console.error("Missing scene: " + sceneId); return; }
    state.scene = sceneId;
    deltas = deltas || {};
    if (typeof scene.enter === "function") {
      var before = { money: state.res.money, health: state.res.health };
      var m = scene.enter(state);
      if (m) msgs = msgs.concat([m]);
      ["money", "health"].forEach(function (k) {
        var d = state.res[k] - before[k];
        if (d) deltas[k] = (deltas[k] || 0) + d;
      });
    }
    if (scene.end) markPlayed(state.charId);
    renderScene(scene, msgs, deltas);
  }

  function statusBar(deltas) {
    var r = state.res;
    var d = deltas || {};
    function chip(k) {
      if (!d[k]) return "";
      var v = d[k];
      var txt = k === "money" ? (v > 0 ? "+" : "−") + "$" + Math.abs(v) : (v > 0 ? "+" : "−") + Math.abs(v);
      return '<span class="delta ' + (v > 0 ? "up" : "down") + '">' + txt + '</span>';
    }
    var hp = Math.round(r.health);
    return '<div class="status">' +
      '<div class="stat"><span class="stat-label">Money</span><span class="stat-val">' + money(r.money) + chip("money") + '</span></div>' +
      '<div class="stat stat-health"><span class="stat-label">Health</span>' +
      '<span class="stat-val">' + hp + chip("health") + '</span>' +
      '<span class="hbar" role="meter" aria-label="Health" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + hp + '">' +
      '<span style="width:' + hp + '%" class="' + (hp < 35 ? "low" : "") + '"></span></span></div>' +
      '</div>';
  }

  function progress(ch) {
    var out = "";
    for (var i = 1; i <= CHAPTERS; i++) out += '<span class="seg ' + (i < ch ? "done" : i === ch ? "now" : "") + '"></span>';
    return '<div class="progress" aria-label="Chapter ' + ch + ' of ' + CHAPTERS + '">' + out + '</div>';
  }

  function renderScene(scene, msgs, deltas) {
    var c = S.characters[state.charId];
    var choicesHtml;

    if (scene.end) {
      var other = Object.keys(S.characters).filter(function (k) { return k !== state.charId; })[0];
      choicesHtml = '<div class="choices">' +
        '<button class="choice primary" id="big"><span class="num">→</span><span class="ctext">See the big picture</span></button>' +
        '<button class="choice" id="other"><span class="num">↺</span><span class="ctext">Play as ' + esc(S.characters[other].name) + '</span></button>' +
        '</div>';
    } else {
      choicesHtml = '<p class="choices-label">What do you do?</p><div class="choices">' +
        scene.choices.map(function (ch, i) {
          var ok = meets(ch.needs);
          return '<button class="choice' + (ok ? "" : " locked") + '" data-i="' + i + '"' + (ok ? "" : ' aria-disabled="true"') + '>' +
            '<span class="num">' + (i + 1) + '</span><span class="ctext">' + fmt(ch.text) +
            (ch.needs ? '<span class="req">' + esc(needsLabel(ch.needs)) + '</span>' : '') +
            (ch.random ? '<span class="req">outcome uncertain</span>' : '') +
            '</span></button>';
        }).join("") + '</div>';
    }

    var html =
      '<div class="stage theme-' + c.theme + '">' +
      '<figure class="plate">' + imageSlot(scene.img, scene.caption || scene.title, yearOf(scene.when)) +
      (scene.caption ? '<figcaption>' + fmt(scene.caption) + '</figcaption>' : '') + '</figure>' +
      '<section class="panel">' +
      '<header class="topbar"><div class="who"><span class="who-name">' + esc(c.name) + '</span><span class="who-role">' + esc(c.role) + '</span></div>' +
      '<button class="icon-btn" id="home" title="Back to start" aria-label="Back to start">⌂</button></header>' +
      statusBar(deltas) + progress(scene.chapter || 1) +
      (msgs.length ? '<div class="outcome" role="status">' + msgs.map(function (m) { return '<p>' + fmt(m) + '</p>'; }).join("") + '</div>' : '') +
      '<p class="when">' + esc(scene.when) + ' · ' + esc(scene.place) + '</p>' +
      '<h1 class="scene-title">' + fmt(scene.title) + '</h1>' +
      '<div class="scene-text">' + scene.text.map(function (p) { return '<p>' + fmt(p) + '</p>'; }).join("") + '</div>' +
      (scene.fact ? '<aside class="fact"><span>Real history</span>' + fmt(scene.fact) + '</aside>' : '') +
      choicesHtml +
      '</section></div>';

    mount(html, "on-scene");

    document.getElementById("home").onclick = renderTitle;
    if (scene.end) {
      document.getElementById("big").onclick = renderBigPicture;
      document.getElementById("other").onclick = function () {
        start(Object.keys(S.characters).filter(function (k) { return k !== state.charId; })[0]);
      };
    } else {
      Array.prototype.forEach.call(app.querySelectorAll(".choice"), function (b) {
        b.onclick = function () { choose(scene.choices[+b.getAttribute("data-i")]); };
      });
    }
  }

  /* ======================================================================
     THE BIG PICTURE
     ====================================================================== */
  function renderBigPicture() {
    var B = S.bigPicture;
    var played = loadPlayed();
    var unplayed = Object.keys(S.characters).filter(function (k) { return !played[k]; });
    var list = function (a) { return '<ul>' + a.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join("") + '</ul>'; };

    mount(
      '<main class="big">' +
      '<p class="eyebrow">The big picture</p>' +
      '<h1 class="big-title">' + fmt(B.title) + '</h1>' +
      '<p class="big-lede">' + fmt(B.lede) + '</p>' +
      '<section class="thesis"><span class="label">Thesis</span><p>' + fmt(B.thesis) + '</p></section>' +
      '<div class="two">' +
      '<section class="card"><h2>Causation</h2><p class="hint">How the Panic pulled the North away</p>' + list(B.causation) + '</section>' +
      '<section class="card"><h2>Complexity</h2><p class="hint">Why the Panic isn’t the whole story</p>' + list(B.complexity) + '</section>' +
      '</div>' +
      '<section><h2 class="h-rule">Perspectives</h2><div class="persp-grid">' +
      B.perspectives.map(function (p) { return '<div class="persp"><h3>' + esc(p.who) + '</h3><p>' + fmt(p.text) + '</p></div>'; }).join("") +
      '</div></section>' +
      '<div class="two">' +
      '<section class="card could"><h2>Your choices changed…</h2><p>' + fmt(B.couldChange) + '</p></section>' +
      '<section class="card couldnt"><h2>…but not this</h2><p>' + fmt(B.couldNotChange) + '</p></section>' +
      '</div>' +
      '<section class="sources"><h2 class="h-rule">Sources</h2><ol>' +
      B.sources.map(function (s) { return '<li>' + fmt(s.text) + (s.url ? ' <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url.replace(/^https?:\/\/(www\.)?/, "")) + '</a>' : '') + '</li>'; }).join("") +
      '</ol></section>' +
      '<div class="big-actions">' +
      (unplayed.length ? '<button class="btn primary" id="play-other">Play as ' + esc(S.characters[unplayed[0]].name) + '</button>' : '') +
      '<button class="btn" id="restart">Back to start</button></div>' +
      '</main>', "on-big");

    var po = document.getElementById("play-other");
    if (po) po.onclick = function () { start(unplayed[0]); };
    document.getElementById("restart").onclick = renderTitle;
  }

  /* ---------- keyboard: 1–9 picks a choice ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var n = parseInt(e.key, 10);
    if (!n) return;
    var btn = app.querySelectorAll(".choices .choice")[n - 1];
    if (btn && !btn.classList.contains("locked")) btn.click();
  });

  renderTitle();
})();
