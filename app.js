// Time-control length estimator for tournament schedulers. MIT.
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  function lichess(base, inc) {
    var s = base * 60 + 40 * inc;
    var cat = s <= 29 ? "UltraBullet" : s <= 179 ? "Bullet" : s <= 479 ? "Blitz" : s <= 1499 ? "Rapid" : "Classical";
    return { seconds: s, cat: cat };
  }
  function fide(base, inc) {
    var m = base + 60 * inc / 60; // base minutes + 60 moves x increment seconds, in minutes
    var cat = m <= 10 ? "Blitz" : m < 60 ? "Rapid" : "Standard";
    return { minutes: m, cat: cat };
  }
  function fmtMin(min) {
    var h = Math.floor(min / 60), m = Math.round(min - h * 60);
    if (m === 60) { h++; m = 0; }
    return h ? h + " h " + (m < 10 ? "0" : "") + m + " min" : m + " min";
  }
  function fmtClock(totalMin) {
    var d = Math.floor(totalMin / 1440), t = totalMin - d * 1440;
    var h = Math.floor(t / 60), m = Math.round(t % 60);
    if (m === 60) { h++; m = 0; }
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + (d ? " (+" + d + " day" + (d > 1 ? "s" : "") + ")" : "");
  }
  function run() {
    var base = parseFloat($("base").value), inc = parseFloat($("inc").value);
    var moves = parseInt($("moves").value, 10), rounds = parseInt($("rounds").value, 10);
    var gap = parseFloat($("gap").value), start = $("start").value || "10:00";
    var out = $("result");
    if (!(base >= 0) || !(inc >= 0) || base + inc <= 0) { out.innerHTML = '<div class="verdict bad"><strong>Enter a base time and/or an increment</strong></div>'; return; }
    if (!(moves > 0)) moves = 60;
    if (!(rounds > 0)) rounds = 1;
    if (!(gap >= 0)) gap = 0;
    var L = lichess(base, inc), F = fide(base, inc);
    var perPlayer = base + moves * inc / 60;
    var maxGame = 2 * perPlayer;
    var slot = maxGame + gap;
    var hm = start.split(":"), t0 = parseInt(hm[0], 10) * 60 + parseInt(hm[1] || "0", 10);
    var rows = "";
    for (var r = 1; r <= Math.min(rounds, 15); r++) {
      var s = t0 + (r - 1) * slot;
      rows += "<tr><td>" + r + "</td><td>" + fmtClock(s) + "</td><td>" + fmtClock(s + maxGame) + "</td></tr>";
    }
    var end = t0 + rounds * maxGame + (rounds - 1) * gap;
    out.innerHTML =
      '<div class="cards">' +
      '<div class="card"><span>Lichess estimate</span><strong>' + L.cat + "</strong><small>" + base + " min + 40 &times; " + inc + " s = " + L.seconds + " s</small></div>" +
      '<div class="card"><span>FIDE category</span><strong>' + F.cat + "</strong><small>" + base + " min + 60 &times; " + inc + " s = " + (Math.round(F.minutes * 100) / 100) + " min per player</small></div>" +
      '<div class="card"><span>Longest game (' + moves + " moves)</span><strong>" + fmtMin(maxGame) + "</strong><small>both clocks run down: 2 &times; " + (Math.round(perPlayer * 100) / 100) + " min</small></div>" +
      "</div>" +
      "<h3>Schedule for " + rounds + " round" + (rounds > 1 ? "s" : "") + " starting " + start + " with " + gap + " min between rounds</h3>" +
      "<table><thead><tr><th>Round</th><th>Start</th><th>Latest finish</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      (rounds > 15 ? "<p>Showing the first 15 rounds.</p>" : "") +
      "<p><strong>Last round can end at " + fmtClock(end) + ".</strong> Real games usually finish earlier; this is the worst case with no flag falls.</p>";
  }
  ["base", "inc", "moves", "rounds", "gap", "start"].forEach(function (id) { $(id).addEventListener("input", run); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-tc]"), function (b) {
    b.addEventListener("click", function () { var p = b.getAttribute("data-tc").split("+"); $("base").value = p[0]; $("inc").value = p[1]; run(); });
  });
  run();
})();
