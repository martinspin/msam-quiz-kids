// ============================================================
// KAPITEL 7: Hoerbildung Stufe 2 (Einzelton, Halbton/Ganzton, Richtung)
// ============================================================
(function () {
  function mische7(liste) {
    var kopie = Array.from(liste);
    for (var i = kopie.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = kopie[i]; kopie[i] = kopie[j]; kopie[j] = t;
    }
    return kopie;
  }

  function spieleKlang7(toene, gleichzeitig, abstandMs) {
    if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
    if (gleichzeitig) {
      toene.forEach(function (m) { klavierAudio.spieleMidi(m, 0.9, 0.7); });
    } else {
      toene.forEach(function (m, idx) {
        setTimeout(function () { klavierAudio.spieleMidi(m, 0.65, 0.8); }, idx * (abstandMs || 520));
      });
    }
  }

  function fehler7() {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
  }

  function fanfare7() {
    spieleKlang7(Array.of(60, 64, 67, 72), false, 120);
  }

  function styles7() {
    return (
      "<style>" +
      ".k7-wrap { max-width: 740px; margin: 0 auto; padding: 14px; text-align: center; }" +
      ".k7-head { display: flex; justify-content: space-between; align-items: center; background: #ecfeff; border: 2px solid #06b6d4; border-radius: 16px; padding: 10px 16px; margin-bottom: 12px; }" +
      ".k7-badge { background: #06b6d4; color: #fff; font-weight: 800; padding: 5px 12px; border-radius: 999px; }" +
      ".k7-card { background: #fff; border: 3px solid #cffafe; border-radius: 22px; padding: 20px; box-shadow: 0 8px 22px rgba(0,0,0,0.07); }" +
      ".k7-btn { background: #06b6d4; color: #fff; border: none; border-radius: 14px; padding: 12px 20px; font-size: 1.05rem; font-weight: 700; cursor: pointer; box-shadow: 0 4px 0 #0e7490; }" +
      ".k7-btn-hear { background: #fef3c7; color: #92400e; box-shadow: 0 4px 0 #f59e0b; }" +
      ".k7-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; max-width: 460px; margin: 16px auto; }" +
      ".k7-opt { padding: 16px; font-size: 1.25rem; font-weight: 800; border-radius: 16px; border: 3px solid #e2e8f0; background: #fff; cursor: pointer; box-shadow: 0 4px 0 #cbd5e1; }" +
      ".k7-fb { min-height: 28px; font-weight: 700; font-size: 1.1rem; margin-top: 10px; }" +
      ".k7-ok { color: #059669; } .k7-err { color: #dc2626; }" +
      "</style>"
    );
  }

   // 7.1 Die Klang-Lupe: Halbton vs. Ganzton entdecken
  function spiel7_1() {
    var karten = Array.of(
      { titel: "Start bei C", stamm: "C", halb: "Cis", ganz: "D", m0: 60, mHalb: 61, mGanz: 62 },
      { titel: "Start bei D", stamm: "D", halb: "Dis", ganz: "E", m0: 62, mHalb: 63, mGanz: 64 },
      { titel: "Start bei F", stamm: "F", halb: "Fis", ganz: "G", m0: 65, mHalb: 66, mGanz: 67 },
      { titel: "Start bei G", stamm: "G", halb: "Gis", ganz: "A", m0: 67, mHalb: 68, mGanz: 69 },
      { titel: "Start bei A", stamm: "A", halb: "Ais", ganz: "H", m0: 69, mHalb: 70, mGanz: 71 }
    );
    var idx = 0, gehoertHalb = false, gehoertGanz = false;

    function render() {
      var k = karten[idx];
      var fertigeKarte = gehoertHalb && gehoertGanz;
      document.getElementById("main-content").innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.1 Die Klang-Lupe</span><span>Beispiel ' + (idx + 1) + ' von 5</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">' + k.titel + ': Vergleiche den kleinen & großen Schritt!</h2>' +
            '<p style="color:#4b5563;">Höre dir beide Schritte an und achte auf den Unterschied:</p>' +
            '<div class="k7-grid">' +
              '<button id="k7-btn-halb" class="k7-opt" style="background:#fef3c7;border-color:#f59e0b;">🐭 Halbton<br><span style="font-size:1rem;">' + k.stamm + ' → ' + k.halb + '</span></button>' +
              '<button id="k7-btn-ganz" class="k7-opt" style="background:#e0f2fe;border-color:#0284c7;">🐘 Ganzton<br><span style="font-size:1rem;">' + k.stamm + ' → ' + k.ganz + '</span></button>' +
            '</div>' +
            '<div style="margin-top:16px;">' +
              (idx < 4
                ? '<button id="k7-next" class="k7-btn"' + (!fertigeKarte ? " disabled" : "") + '>Nächstes Beispiel ➡</button>'
                : '<button id="k7-fin" class="k7-btn"' + (!fertigeKarte ? " disabled" : "") + '>Fertig! ⭐</button>') +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById("k7-btn-halb").onclick = function () {
        gehoertHalb = true;
        spieleKlang7(Array.of(k.m0, k.mHalb), false, 480);
        setTimeout(render, 600);
      };
      document.getElementById("k7-btn-ganz").onclick = function () {
        gehoertGanz = true;
        spieleKlang7(Array.of(k.m0, k.mGanz), false, 480);
        setTimeout(render, 600);
      };
      if (document.getElementById("k7-next")) {
        document.getElementById("k7-next").onclick = function () { idx++; gehoertHalb = false; gehoertGanz = false; render(); };
      }
      if (document.getElementById("k7-fin")) {
        document.getElementById("k7-fin").onclick = function () {
          fanfare7();
          abschliessenSpiel("kap7_1", 100, "7.1 Klang-Lupe gemeistert!", "Du hast den Unterschied zwischen Halbton und Ganzton genau im Ohr!");
        };
      }
    }
    render();
  }
 // 7.2 Kleiner Schritt (Halbton) oder großer Schritt (Ganzton)?
  function spiel7_2() {
    var runden = mische7(Array.of(
      { toene: Array.of(60, 61), typ: "halb" },
      { toene: Array.of(60, 62), typ: "ganz" },
      { toene: Array.of(64, 65), typ: "halb" },
      { toene: Array.of(65, 67), typ: "ganz" },
      { toene: Array.of(67, 68), typ: "halb" },
      { toene: Array.of(67, 69), typ: "ganz" },
      { toene: Array.of(71, 72), typ: "halb" },
      { toene: Array.of(62, 64), typ: "ganz" }
    ));
    var idx = 0, sperre = false;

    function render() {
      var akt = runden[idx];
      var container = document.getElementById("main-content");
      container.innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.2 Halbton oder Ganzton?</span><span>Runde ' + (idx + 1) + ' von 8</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">Ist der Tonschritt winzig (Halbton) oder größer (Ganzton)?</h2>' +
            '<button id="k7-play" class="k7-btn k7-btn-hear" style="margin:14px 0;">🔊 Tonschritt hören</button>' +
            '<div class="k7-grid">' +
              '<button class="k7-opt" data-val="halb">🐭 Kleiner Halbton</button>' +
              '<button class="k7-opt" data-val="ganz">🐘 Großer Ganzton</button>' +
            '</div>' +
            '<div class="k7-fb"></div>' +
          '</div>' +
        '</div>';

      spieleKlang7(akt.toene, false, 520);
      document.getElementById("k7-play").onclick = function () { spieleKlang7(akt.toene, false, 520); };

      container.querySelectorAll(".k7-opt").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var fb = container.querySelector(".k7-fb");
          if (btn.getAttribute("data-val") === akt.typ) {
            sperre = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            fb.className = "k7-fb k7-ok"; fb.textContent = "Volltreffer! ✅";
            setTimeout(function () {
              idx++; sperre = false;
              if (idx >= runden.length) {
                fanfare7();
                abschliessenSpiel("kap7_2", 120, "7.2 Schritt-Profi!", "Du hörst Halbtöne und Ganztöne genau heraus!");
              } else { render(); }
            }, 900);
          } else {
            fehler7(); btn.style.background = "#fee2e2";
            fb.className = "k7-fb k7-err"; fb.textContent = "Nicht ganz – hör nochmals genau hin!";
          }
        };
      });
    }
    render();
  }

  // 7.3 Geht der Halbton nach oben oder nach unten?
  function spiel7_3() {
    var runden = mische7(Array.of(
      { toene: Array.of(60, 61), dir: "hoch" },
      { toene: Array.of(61, 60), dir: "tief" },
      { toene: Array.of(65, 66), dir: "hoch" },
      { toene: Array.of(66, 65), dir: "tief" },
      { toene: Array.of(67, 68), dir: "hoch" },
      { toene: Array.of(68, 67), dir: "tief" }
    ));
    var idx = 0, sperre = false;

    function render() {
      var akt = runden[idx];
      var container = document.getElementById("main-content");
      container.innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.3 Nach oben oder unten?</span><span>Runde ' + (idx + 1) + ' von 6</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">Rutscht der zweite Ton nach oben oder nach unten?</h2>' +
            '<button id="k7-play" class="k7-btn k7-btn-hear" style="margin:14px 0;">🔊 Nochmals hören</button>' +
            '<div class="k7-grid">' +
              '<button class="k7-opt" data-val="hoch">⬆ Nach oben (höher)</button>' +
              '<button class="k7-opt" data-val="tief">⬇ Nach unten (tiefer)</button>' +
            '</div>' +
            '<div class="k7-fb"></div>' +
          '</div>' +
        '</div>';

      spieleKlang7(akt.toene, false, 520);
      document.getElementById("k7-play").onclick = function () { spieleKlang7(akt.toene, false, 520); };

      container.querySelectorAll(".k7-opt").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var fb = container.querySelector(".k7-fb");
          if (btn.getAttribute("data-val") === akt.dir) {
            sperre = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            fb.className = "k7-fb k7-ok"; fb.textContent = "Genau richtig! ✅";
            setTimeout(function () {
              idx++; sperre = false;
              if (idx >= runden.length) {
                fanfare7();
                abschliessenSpiel("kap7_3", 130, "7.3 Richtungs-Spürnase!", "Du erkennst sofort, ob ein Halbton steigt oder fällt!");
              } else { render(); }
            }, 900);
          } else {
            fehler7(); btn.style.background = "#fee2e2";
            fb.className = "k7-fb k7-err"; fb.textContent = "Hör nochmals auf den zweiten Ton!";
          }
        };
      });
    }
    render();
  }
  // 7.4 Melodie-Treppe erkennen (3 Töne)
  function spiel7_4() {
    var runden = mische7(Array.of(
      { toene: Array.of(60, 62, 64), form: "rauf" },
      { toene: Array.of(67, 65, 64), form: "runter" },
      { toene: Array.of(60, 64, 60), form: "berg" },
      { toene: Array.of(65, 67, 69), form: "rauf" },
      { toene: Array.of(69, 67, 65), form: "runter" },
      { toene: Array.of(64, 67, 64), form: "berg" }
    ));
    var idx = 0, sperre = false;

    function render() {
      var akt = runden[idx];
      var container = document.getElementById("main-content");
      container.innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.4 Melodie-Treppe</span><span>Runde ' + (idx + 1) + ' von 6</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">Wie bewegt sich die 3-Ton-Melodie?</h2>' +
            '<button id="k7-play" class="k7-btn k7-btn-hear" style="margin:14px 0;">🔊 Melodie hören</button>' +
            '<div class="k7-grid" style="grid-template-columns:repeat(3,1fr);max-width:540px;">' +
              '<button class="k7-opt" data-val="rauf">📈 Treppe rauf</button>' +
              '<button class="k7-opt" data-val="runter">📉 Treppe runter</button>' +
              '<button class="k7-opt" data-val="berg">⛰️ Hoch & zurück</button>' +
            '</div>' +
            '<div class="k7-fb"></div>' +
          '</div>' +
        '</div>';

      spieleKlang7(akt.toene, false, 450);
      document.getElementById("k7-play").onclick = function () { spieleKlang7(akt.toene, false, 450); };

      container.querySelectorAll(".k7-opt").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var fb = container.querySelector(".k7-fb");
          if (btn.getAttribute("data-val") === akt.form) {
            sperre = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            fb.className = "k7-fb k7-ok"; fb.textContent = "Klasse! ✅";
            setTimeout(function () {
              idx++; sperre = false;
              if (idx >= runden.length) {
                fanfare7();
                abschliessenSpiel("kap7_4", 150, "7.4 Melodie-Maler!", "Du hörst jede Ton-Bewegung genau mit!");
              } else { render(); }
            }, 900);
          } else {
            fehler7(); btn.style.background = "#fee2e2";
            fb.className = "k7-fb k7-err"; fb.textContent = "Hör nochmals genau auf Anfang und Ende!";
          }
        };
      });
    }
    render();
  }

    // 7.5 Wo versteckt sich der enge Halbton-Schritt? (Anfang oder Ende?)
  function spiel7_5() {
    var runden = mische7(Array.of(
      { toene: Array.of(60, 61, 63), ort: "anfang" },
      { toene: Array.of(60, 62, 63), ort: "ende" },
      { toene: Array.of(65, 66, 68), ort: "anfang" },
      { toene: Array.of(65, 67, 68), ort: "ende" },
      { toene: Array.of(67, 68, 70), ort: "anfang" },
      { toene: Array.of(67, 69, 70), ort: "ende" }
    ));
    var idx = 0, sperre = false;

    function render() {
      var akt = runden[idx];
      var container = document.getElementById("main-content");
      container.innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.5 Halbton-Versteck</span><span>Runde ' + (idx + 1) + ' von 6</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">3 Töne nacheinander: Wo liegt der winzige Halbton-Schritt?</h2>' +
            '<button id="k7-play" class="k7-btn k7-btn-hear" style="margin:14px 0;">🔊 3 Töne hören</button>' +
            '<div class="k7-grid">' +
              '<button class="k7-opt" data-val="anfang">1️⃣ Gleich am Anfang<br><span style="font-size:0.95rem;">(Ton 1 → Ton 2)</span></button>' +
              '<button class="k7-opt" data-val="ende">2️⃣ Erst am Ende<br><span style="font-size:0.95rem;">(Ton 2 → Ton 3)</span></button>' +
            '</div>' +
            '<div class="k7-fb"></div>' +
          '</div>' +
        '</div>';

      spieleKlang7(akt.toene, false, 520);
      document.getElementById("k7-play").onclick = function () { spieleKlang7(akt.toene, false, 520); };

      container.querySelectorAll(".k7-opt").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var fb = container.querySelector(".k7-fb");
          if (btn.getAttribute("data-val") === akt.ort) {
            sperre = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            fb.className = "k7-fb k7-ok"; fb.textContent = "Adler-Ohren! ✅";
            setTimeout(function () {
              idx++; sperre = false;
              if (idx >= runden.length) {
                fanfare7();
                abschliessenSpiel("kap7_5", 170, "7.5 Halbton-Spürhund!", "Du hörst sogar in einer 3er-Folge genau, wo der Halbton sitzt!");
              } else { render(); }
            }, 900);
          } else {
            fehler7(); btn.style.background = "#fee2e2";
            fb.className = "k7-fb k7-err"; fb.textContent = "Hör nochmals genau auf die Abstände!";
          }
        };
      });
    }
    render();
  }
  // 7.6 Boss-Challenge: Ohren-Profi (Reine Halbton- & Ganzton-Prüfung)
  function spiel7_6() {
    var runden = mische7(Array.of(
      { frage: "Kleiner Halbton oder großer Ganzton?", toene: Array.of(65, 66), antwort: "Halbton", opt: Array.of("Halbton", "Ganzton") },
      { frage: "Kleiner Halbton oder großer Ganzton?", toene: Array.of(60, 62), antwort: "Ganzton", opt: Array.of("Halbton", "Ganzton") },
      { frage: "Geht der Halbton nach oben oder unten?", toene: Array.of(68, 67), antwort: "Nach unten", opt: Array.of("Nach oben", "Nach unten") },
      { frage: "Geht der Halbton nach oben oder unten?", toene: Array.of(60, 61), antwort: "Nach oben", opt: Array.of("Nach oben", "Nach unten") },
      { frage: "Wo versteckt sich der Halbton-Schritt?", toene: Array.of(65, 66, 68), antwort: "Am Anfang", opt: Array.of("Am Anfang", "Am Ende") },
      { frage: "Wo versteckt sich der Halbton-Schritt?", toene: Array.of(60, 62, 63), antwort: "Am Ende", opt: Array.of("Am Anfang", "Am Ende") }
    ));
    var idx = 0, sperre = false;

    function render() {
      var akt = runden[idx];
      var container = document.getElementById("main-content");
      var btns = akt.opt.map(function (o) {
        return '<button class="k7-opt" data-val="' + o + '">' + o + '</button>';
      }).join("");

      container.innerHTML =
        styles7() +
        '<div class="k7-wrap">' +
          '<div class="k7-head"><span class="k7-badge">7.6 Boss-Challenge: Ohren-Profi</span><span>Frage ' + (idx + 1) + ' von 6</span></div>' +
          '<div class="k7-card">' +
            '<h2 style="color:#0e7490;">' + akt.frage + '</h2>' +
            '<button id="k7-play" class="k7-btn k7-btn-hear" style="margin:14px 0;">🔊 Nochmals hören</button>' +
            '<div class="k7-grid">' + btns + '</div>' +
            '<div class="k7-fb"></div>' +
          '</div>' +
        '</div>';

      spieleKlang7(akt.toene, false, 520);
      document.getElementById("k7-play").onclick = function () { spieleKlang7(akt.toene, false, 520); };

      container.querySelectorAll(".k7-opt").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var fb = container.querySelector(".k7-fb");
          if (btn.getAttribute("data-val") === akt.antwort) {
            sperre = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            fb.className = "k7-fb k7-ok"; fb.textContent = "Boss-Punkt geholt! ✅";
            setTimeout(function () {
              idx++; sperre = false;
              if (idx >= runden.length) {
                fanfare7();
                abschliessenSpiel("kap7_6", 200, "7.6 Kapitel 7 gemeistert!", "Fantastisch! Du hast ein echtes Halbton- & Ganzton-Profi-Gehör!");
              } else { render(); }
            }, 900);
          } else {
            fehler7(); btn.style.background = "#fee2e2";
            fb.className = "k7-fb k7-err"; fb.textContent = "Hör dir die Töne nochmals in Ruhe an!";
          }
        };
      });
    }
    render();
  }

  window.starteKap7Spiel = function (nr) {
    if (typeof appMusik !== "undefined" && appMusik.stop) appMusik.stop();
    if (nr === 1) spiel7_1();
    else if (nr === 2) spiel7_2();
    else if (nr === 3) spiel7_3();
    else if (nr === 4) spiel7_4();
    else if (nr === 5) spiel7_5();
    else if (nr === 6) spiel7_6();
  };
})();
