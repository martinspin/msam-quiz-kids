// ============================================================
// KAPITEL 8: Theorie - Stammton wird zum Kreuzton (F -> Fis)
// ============================================================
(function () {
  var kap8Toene = Array.of(
    { stamm: "C", kreuz: "Cis", midiStamm: 60, midiKreuz: 61, merksatz: "Aus C und ♯ wird Cis!" },
    { stamm: "D", kreuz: "Dis", midiStamm: 62, midiKreuz: 63, merksatz: "Aus D und ♯ wird Dis!" },
    { stamm: "F", kreuz: "Fis", midiStamm: 65, midiKreuz: 66, merksatz: "Aus F und ♯ wird Fis!" },
    { stamm: "G", kreuz: "Gis", midiStamm: 67, midiKreuz: 68, merksatz: "Aus G und ♯ wird Gis!" },
    { stamm: "A", kreuz: "Ais", midiStamm: 69, midiKreuz: 70, merksatz: "Aus A und ♯ wird Ais!" }
  );

  function spieleTonSicher(midi, dauer, lautstaerke) {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
      klavierAudio.spieleMidi(midi, dauer || 0.45, lautstaerke || 0.75);
    }
  }

  function spieleFehlerSicher() {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
  }

  function spieleFanfare() {
    Array.of(60, 64, 67, 72).forEach(function (midi, idx) {
      setTimeout(function () { spieleTonSicher(midi, 0.25, 0.6); }, idx * 120);
    });
  }
  const KAP8_INTROS = {
    1: {
      titel: "8.1 Die Zauber-Endung „-is“",
      icon: "✨",
      farbe: "#f59e0b",
      text: "Steht ein <b>Kreuz-Vorzeichen (♯)</b> vor einem Stammton, wird der Ton um einen Halbton höher – und an seinen Namen hängen wir einfach die Silbe <b>«-is»</b> an!",
      merksatz: "💡 <b>Profi-Tipp:</b> Tippe auf die 5 Karten unten und höre, wie der Ton mit <b>«-is»</b> einen Schritt höher steigt!",
      karten: kap8Toene
    },
    2: {
      titel: "8.2 Die „-is“ Wort-Fabrik",
      icon: "🏭",
      farbe: "#d97706",
      text: "Jeder Kreuzton besteht aus genau zwei Bausteinen: dem <b>Stammton-Buchstaben</b> (C, D, F, G oder A) und dem <b>Kreuz ♯</b> (= Endung «-is»).",
      merksatz: "💡 <b>Beispiel:</b> Suchst du <b>Fis</b>, kombiniere <b>F</b> + <b>♯</b>!",
      karten: kap8Toene
    },
    3: {
      titel: "8.3 Sortier-Maschine: Stammton vs. Kreuzton",
      icon: "🧰",
      farbe: "#0284c7",
      text: "Jetzt trennen wir die beiden Familien sauber: <b>Stammtöne</b> haben nur einen einzelnen Buchstaben (C, D, F, G, A). <b>Kreuztöne</b> erkennst du sofort an der Endung <b>«-is»</b>!",
      merksatz: "💡 <b>Profi-Tipp:</b> Endet der Name auf <b>«-is»</b>, gehört er immer in die grüne Kreuzton-Truhe!",
      karten: kap8Toene
    },
    4: {
      titel: "8.4 Paare-Memory (Stammton & Kreuzton)",
      icon: "🃏",
      farbe: "#10b981",
      text: "Finde die 5 zusammengehörigen Paare! Zu jedem Stammton gehört sein erhöhter Partner mit <b>«-is»</b> (z. B. <b>F &amp; Fis</b> oder <b>G &amp; Gis</b>).",
      merksatz: "💡 <b>Merkhilfe:</b> Achte auf den Anfangsbuchstaben – <b>C</b> gehört zu <b>Cis</b>, <b>D</b> zu <b>Dis</b>!",
      karten: kap8Toene
    },
    5: {
      titel: "8.5 Kreuz-Detektiv: Wahr oder Quatsch?",
      icon: "🕵️",
      farbe: "#8b5cf6",
      text: "Achtung, hier haben sich falsche Tonnamen eingeschlichen (wie «Ges» oder «Fas»)! Prüfe bei jeder Aussage genau, ob wirklich die Endung <b>«-is»</b> verwendet wurde.",
      merksatz: "💡 <b>Detektiv-Regel:</b> Mit einem Kreuz <b>♯</b> heisst die Endung <b>immer «-is»</b> – niemals «-es» oder «-as»!",
      karten: kap8Toene
    },
    6: {
      titel: "8.6 Boss-Challenge: Meister-Übersetzer",
      icon: "👑",
      farbe: "#e11d48",
      text: "Im grossen Kapitel-Finale übersetzt du in beide Richtungen: vom <b>Stammton + ♯ zum Kreuzton</b> (z. B. G + ♯ → Gis) und vom <b>Kreuzton zurück zum Stammton</b> (Ais → A)!",
      merksatz: "💡 <b>Boss-Tipp:</b> Streichst du beim Kreuzton das <b>«-is»</b> weg, bleibt sofort der Stammton übrig!",
      karten: kap8Toene
    }
  };


  function mischen(liste) {
    var kopie = Array.from(liste);
    var erg = Array.of();
    while (kopie.length > 0) {
      var r = Math.floor(Math.random() * kopie.length);
      erg.push(kopie.splice(r, 1).at(0));
    }
    return erg;
  }

  function holeStyles() {
    return (
      "<style>" +
      ".k8-wrap { max-width: 760px; margin: 0 auto; padding: 14px; text-align: center; }" +
      ".k8-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; background: #fff8e7; padding: 10px 16px; border-radius: 16px; border: 2px solid #f59e0b; }" +
      ".k8-badge { background: #f59e0b; color: #fff; font-weight: 800; padding: 5px 12px; border-radius: 999px; }" +
      ".k8-card { background: #fff; border-radius: 22px; padding: 20px; box-shadow: 0 8px 22px rgba(0,0,0,0.08); border: 3px solid #fde68a; }" +
      ".k8-tile { width: 84px; height: 84px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 2.1rem; font-weight: 800; box-shadow: 0 4px 0 rgba(0,0,0,0.12); }" +
      ".k8-btn { background: #f59e0b; color: #fff; border: none; border-radius: 14px; padding: 11px 20px; font-size: 1.05rem; font-weight: 700; cursor: pointer; box-shadow: 0 4px 0 #b45309; }" +
      ".k8-btn-sec { background: #e0f2fe; color: #0369a1; box-shadow: 0 4px 0 #7dd3fc; }" +
      ".k8-btn:disabled { opacity: 0.45; cursor: not-allowed; }" +
      ".k8-slot { width: 105px; height: 80px; border-radius: 16px; border: 3px dashed #9ca3af; background: #f9fafb; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800; }" +
      ".k8-slot.filled { border-style: solid; border-color: #f59e0b; background: #fffbeb; }" +
      ".k8-chip { padding: 11px 18px; border-radius: 14px; background: #fff; border: 3px solid #cbd5e1; font-size: 1.4rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 0 #cbd5e1; }" +
      ".k8-bucket { min-height: 140px; border-radius: 18px; padding: 12px; border: 3px dashed #94a3b8; display: flex; flex-direction: column; align-items: center; gap: 8px; }" +
      ".k8-choice-btn { padding: 14px; font-size: 1.4rem; font-weight: 800; border-radius: 16px; border: 3px solid #e2e8f0; background: #fff; cursor: pointer; box-shadow: 0 4px 0 #cbd5e1; }" +
      ".k8-feedback { min-height: 28px; font-size: 1.1rem; font-weight: 700; margin-top: 10px; }" +
      ".k8-ok { color: #059669; } .k8-err { color: #dc2626; }" +
      "</style>"
    );
  }

  function starteSpiel1() {
    var index = 0, verzaubert = false;
    var gesehen = Array.of(false, false, false, false, false);

    function render() {
      var ton = kap8Toene.at(index);
      var alle = gesehen.every(function (v) { return v; });
      document.getElementById("main-content").innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.1 Die Zauber-Endung „-is“</span><span>Karte ' + (index + 1) + ' von 5</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">Das Kreuz ♯ hängt ein „-is“ an!</h2>' +
            '<div style="display:flex;justify-content:center;align-items:center;gap:12px;margin:18px 0;">' +
              '<div class="k8-tile" style="background:#eff6ff;border:3px solid #3b82f6;color:#1d4ed8;">' + ton.stamm + '</div>' +
              '<div style="font-size:2rem;font-weight:bold;">+</div>' +
              '<div id="k8-sharp" class="k8-tile" style="background:#fef3c7;border:3px dashed #f59e0b;color:#b45309;cursor:pointer;">♯</div>' +
              '<div style="font-size:2rem;font-weight:bold;">=</div>' +
              '<div class="k8-tile" style="width:110px;background:#ecfdf5;border:3px solid #10b981;color:#047857;">' + (verzaubert ? ton.kreuz : "?") + '</div>' +
            '</div>' +
            '<p style="font-weight:700;color:#b45309;">' + (verzaubert ? "✨ " + ton.merksatz : "Tippe auf das gelbe ♯!") + '</p>' +
            '<div style="display:flex;justify-content:center;gap:10px;margin-top:14px;">' +
              '<button id="k8-prev" class="k8-btn k8-btn-sec"' + (index === 0 ? " disabled" : "") + '>⬅ Zurück</button>' +
              (index < 4
                ? '<button id="k8-next" class="k8-btn"' + (!verzaubert ? " disabled" : "") + '>Weiter ➡</button>'
                : '<button id="k8-fin" class="k8-btn"' + (!alle ? " disabled" : "") + '>Fertig! ⭐</button>') +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById("k8-sharp").onclick = function () {
        verzaubert = true; gesehen.splice(index, 1, true);
        spieleTonSicher(ton.midiStamm, 0.35, 0.6);
        setTimeout(function () { spieleTonSicher(ton.midiKreuz, 0.55, 0.85); }, 380);
        render();
      };
      if (document.getElementById("k8-prev")) document.getElementById("k8-prev").onclick = function () { index--; verzaubert = gesehen.at(index); render(); };
      if (document.getElementById("k8-next")) document.getElementById("k8-next").onclick = function () { index++; verzaubert = gesehen.at(index); render(); };
      if (document.getElementById("k8-fin")) document.getElementById("k8-fin").onclick = function () {
        spieleFanfare();
        abschliessenSpiel("kap8_1", 100, "8.1 Zauber-Endung entdeckt!", "Super! Du kennst jetzt alle 5 Kreuz-Namen!");
      };
    }
    render();
  }
    function starteSpiel2() {
    var kreuzZeichen = "\u266f";
    var aufgaben = mischen(kap8Toene);
    var runde = 0, slot1 = "", slot2 = "", fb = "", fbOk = true;
    var bausteine = Array.of("C", "D", "F", "G", "A", kreuzZeichen);

    function pruefe() {
      var ziel = aufgaben.at(runde);
      if (slot1 === ziel.stamm && slot2 === kreuzZeichen) {
        fb = "Richtig! " + ziel.stamm + " + " + kreuzZeichen + " ergibt " + ziel.kreuz + "!";
        fbOk = true;
        spieleTonSicher(ziel.midiKreuz, 0.6, 0.85);
        render();
        setTimeout(function () {
          runde++;
          if (runde >= aufgaben.length) {
            spieleFanfare();
            abschliessenSpiel("kap8_2", 120, "8.2 Wort-Fabrik gemeistert!", "Klasse! Du kannst jeden Kreuzton bauen!");
          } else {
            slot1 = "";
            slot2 = "";
            fb = "";
            render();
          }
        }, 1100);
      } else {
        fb = "Ups! Für „" + ziel.kreuz + "“ brauchst du " + ziel.stamm + " und " + kreuzZeichen + ".";
        fbOk = false;
        spieleFehlerSicher();
        render();
      }
    }

    function render() {
      var ziel = aufgaben.at(runde);
      var container = document.getElementById("main-content");
      var chips = bausteine.map(function (b) {
        return '<div class="k8-chip" data-val="' + b + '">' + b + '</div>';
      }).join("");

      container.innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.2 Die „-is“ Wort-Fabrik</span><span>Runde ' + (runde + 1) + ' von 5</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">Baue den Ton: <span style="color:#047857;font-size:1.8rem;">' + ziel.kreuz + '</span></h2>' +
            '<p>Tippe den richtigen Buchstaben und das <strong>' + kreuzZeichen + '</strong> an!</p>' +
            '<div style="display:flex;justify-content:center;gap:12px;margin:16px 0;">' +
              '<div class="k8-slot ' + (slot1 ? "filled" : "") + '">' + (slot1 || "Buchstabe") + '</div>' +
              '<div style="display:flex;align-items:center;font-size:2rem;font-weight:bold;">+</div>' +
              '<div class="k8-slot ' + (slot2 ? "filled" : "") + '">' + (slot2 || "?") + '</div>' +
            '</div>' +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:14px 0;">' + chips + '</div>' +
            '<button id="k8-clear" class="k8-btn k8-btn-sec" style="padding:8px 14px;font-size:0.95rem;">Felder leeren</button>' +
            '<div class="k8-feedback ' + (fbOk ? "k8-ok" : "k8-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".k8-chip").forEach(function (el) {
        el.onclick = function () {
          var w = el.getAttribute("data-val");
          if (w === kreuzZeichen) slot2 = w; else slot1 = w;
          fb = "";
          render();
          if (slot1 !== "" && slot2 !== "") pruefe();
        };
      });
      document.getElementById("k8-clear").onclick = function () {
        slot1 = "";
        slot2 = "";
        fb = "";
        render();
      };
    }
    render();
  }

  function starteSpiel3() {
    var pool = mischen(Array.of(
      { name: "C", typ: "stamm", midi: 60 }, { name: "Cis", typ: "kreuz", midi: 61 },
      { name: "D", typ: "stamm", midi: 62 }, { name: "Dis", typ: "kreuz", midi: 63 },
      { name: "F", typ: "stamm", midi: 65 }, { name: "Fis", typ: "kreuz", midi: 66 },
      { name: "G", typ: "stamm", midi: 67 }, { name: "Gis", typ: "kreuz", midi: 68 },
      { name: "A", typ: "stamm", midi: 69 }, { name: "Ais", typ: "kreuz", midi: 70 }
    ));
    var stammL = Array.of(), kreuzL = Array.of(), wahl = null, fb = "", fbOk = true;

    function sortiere(zielTyp) {
      if (!wahl) return;
      var idx = pool.findIndex(function (k) { return k.name === wahl; });
      var karte = pool.at(idx);
      if (karte.typ === zielTyp) {
        pool.splice(idx, 1);
        if (zielTyp === "stamm") stammL.push(karte.name); else kreuzL.push(karte.name);
        wahl = null; fb = "✅ Genau! „" + karte.name + "“ passt!"; fbOk = true;
        spieleTonSicher(karte.midi, 0.4, 0.75); render();
        if (pool.length === 0) {
          setTimeout(function () { spieleFanfare(); abschliessenSpiel("kap8_3", 130, "8.3 Sortier-Profi!", "Alle 10 Tonnamen perfekt sortiert!"); }, 800);
        }
      } else {
        spieleFehlerSicher(); fbOk = false;
        fb = "❌ „" + karte.name + "“ gehört in die andere Truhe!"; render();
      }
    }

    function render() {
      var container = document.getElementById("main-content");
      var kartenHtml = pool.map(function (k) {
        var st = wahl === k.name ? "border-color:#f59e0b;background:#fef3c7;" : "";
        return '<div class="k8-chip" style="' + st + '" data-name="' + k.name + '">' + k.name + '</div>';
      }).join("");
      var sTags = stammL.map(function (n) { return '<span style="background:#fff;padding:5px 12px;border-radius:8px;font-weight:800;">' + n + '</span>'; }).join("");
      var kTags = kreuzL.map(function (n) { return '<span style="background:#fff;padding:5px 12px;border-radius:8px;font-weight:800;">' + n + '</span>'; }).join("");

      container.innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.3 Sortier-Maschine</span><span>Noch ' + pool.length + ' Kärtchen</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">Tippe ein Kärtchen an und danach die passende Truhe!</h2>' +
            '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;min-height:56px;margin:12px 0;">' + kartenHtml + '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
              '<div id="k8-bs" class="k8-bucket" style="border-color:#60a5fa;background:#eff6ff;cursor:pointer;"><strong style="color:#1d4ed8;">📘 Stammtöne</strong><div style="display:flex;flex-wrap:wrap;gap:6px;">' + sTags + '</div></div>' +
              '<div id="k8-bk" class="k8-bucket" style="border-color:#34d399;background:#ecfdf5;cursor:pointer;"><strong style="color:#047857;">✨ Kreuztöne (-is)</strong><div style="display:flex;flex-wrap:wrap;gap:6px;">' + kTags + '</div></div>' +
            '</div>' +
            '<div class="k8-feedback ' + (fbOk ? "k8-ok" : "k8-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".k8-chip").forEach(function (el) {
        el.onclick = function () { wahl = el.getAttribute("data-name"); fb = "„" + wahl + "“ gewählt – tippe auf eine Truhe!"; fbOk = true; render(); };
      });
      document.getElementById("k8-bs").onclick = function () { sortiere("stamm"); };
      document.getElementById("k8-bk").onclick = function () { sortiere("kreuz"); };
    }
    render();
  }
  function starteSpiel4() {
    var karten = mischen(Array.of(
      { id: "c", text: "C", midi: 60 }, { id: "c", text: "Cis", midi: 61 },
      { id: "d", text: "D", midi: 62 }, { id: "d", text: "Dis", midi: 63 },
      { id: "f", text: "F", midi: 65 }, { id: "f", text: "Fis", midi: 66 },
      { id: "g", text: "G", midi: 67 }, { id: "g", text: "Gis", midi: 68 },
      { id: "a", text: "A", midi: 69 }, { id: "a", text: "Ais", midi: 70 }
    ));
    var offen = Array.of(), geloest = Array.of(), sperre = false;

    function render() {
      var container = document.getElementById("main-content");
      var grid = karten.map(function (k, idx) {
        var istOffen = offen.indexOf(idx) !== -1 || geloest.indexOf(k.id) !== -1;
        var bg = geloest.indexOf(k.id) !== -1 ? "background:#d1fae5;border-color:#10b981;" : (istOffen ? "background:#fef3c7;border-color:#f59e0b;" : "background:#f1f5f9;");
        return '<button class="k8-choice-btn" style="height:72px;' + bg + '" data-idx="' + idx + '">' + (istOffen ? k.text : "🎵") + '</button>';
      }).join("");

      container.innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.4 Paare-Memory</span><span>' + geloest.length + ' von 5 Paaren</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">Finde die 5 Ton-Paare (z. B. F & Fis)!</h2>' +
            '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:14px;">' + grid + '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".k8-choice-btn").forEach(function (btn) {
        btn.onclick = function () {
          var idx = parseInt(btn.getAttribute("data-idx"), 10);
          if (sperre || offen.indexOf(idx) !== -1 || geloest.indexOf(karten.at(idx).id) !== -1) return;
          offen.push(idx);
          spieleTonSicher(karten.at(idx).midi, 0.35, 0.7);
          render();
          if (offen.length === 2) {
            sperre = true;
            var k1 = karten.at(offen.at(0)), k2 = karten.at(offen.at(1));
            setTimeout(function () {
              if (k1.id === k2.id) {
                geloest.push(k1.id);
                if (geloest.length === 5) {
                  spieleFanfare();
                  abschliessenSpiel("kap8_4", 150, "8.4 Memory-Champion!", "Alle 5 Stammton-Kreuzton-Paare gefunden!");
                  return;
                }
              } else { spieleFehlerSicher(); }
              offen = Array.of(); sperre = false; render();
            }, 850);
          }
        };
      });
    }
    render();
  }

  function starteSpiel5() {
    var aussagen = mischen(Array.of(
      { satz: "Aus F mit einem ♯ wird „Fis“.", richtig: true, info: "Genau! F + -is = Fis.", midi: 66 },
      { satz: "Aus G mit einem ♯ wird „Ges“.", richtig: false, info: "Falsch! Das Kreuz hängt „-is“ an → Gis.", midi: 68 },
      { satz: "Aus C mit einem ♯ wird „Cis“.", richtig: true, info: "Stimmt! C + -is = Cis.", midi: 61 },
      { satz: "Aus D mit einem ♯ wird „Das“.", richtig: false, info: "Falsch! Aus D wird Dis (mit „-is“).", midi: 63 },
      { satz: "Aus A mit einem ♯ wird „Ais“.", richtig: true, info: "Richtig! A + -is = Ais.", midi: 70 },
      { satz: "„Gis“ ist der Kreuzton von F.", richtig: false, info: "Falsch! Gis kommt von G.", midi: 68 }
    ));
    var runde = 0, sperre = false, fb = "", fbOk = true;

    function render() {
      var akt = aussagen.at(runde);
      document.getElementById("main-content").innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.5 Kreuz-Detektiv</span><span>Karte ' + (runde + 1) + ' von 6</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">Stimmt diese Aussage?</h2>' +
            '<div style="font-size:1.45rem;font-weight:800;background:#fffbeb;border:3px solid #f59e0b;border-radius:16px;padding:16px;margin:14px 0;">„' + akt.satz + '“</div>' +
            '<div style="display:flex;justify-content:center;gap:14px;">' +
              '<button id="k8-yes" class="k8-btn" style="background:#10b981;box-shadow:0 4px 0 #047857;">👍 Stimmt!</button>' +
              '<button id="k8-no" class="k8-btn" style="background:#ef4444;box-shadow:0 4px 0 #b91c1c;">👎 Quatsch!</button>' +
            '</div>' +
            '<div class="k8-feedback ' + (fbOk ? "k8-ok" : "k8-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      function pruefe(wahl) {
        if (sperre) return;
        if (wahl === akt.richtig) {
          sperre = true; fb = "✅ " + akt.info; fbOk = true;
          spieleTonSicher(akt.midi, 0.45, 0.8); render();
          setTimeout(function () {
            runde++; sperre = false; fb = "";
            if (runde >= aussagen.length) {
              spieleFanfare();
              abschliessenSpiel("kap8_5", 150, "8.5 Detektiv-Orden!", "Du lässt dich von keinem falschen Tonnamen reinlegen!");
            } else { render(); }
          }, 1100);
        } else { spieleFehlerSicher(); fb = "❌ Schau nochmal genau hin!"; fbOk = false; render(); }
      }
      document.getElementById("k8-yes").onclick = function () { pruefe(true); };
      document.getElementById("k8-no").onclick = function () { pruefe(false); };
    }
    render();
  }
  function starteSpiel6() {
    var fragen = mischen(Array.of(
      { frage: "Wie heißt F mit einem ♯?", antwort: "Fis", optionen: Array.of("Fis", "Fas", "Fes", "Gis"), midi: 66 },
      { frage: "Wie heißt G mit einem ♯?", antwort: "Gis", optionen: Array.of("Gis", "Ges", "Fis", "Ais"), midi: 68 },
      { frage: "Wie heißt C mit einem ♯?", antwort: "Cis", optionen: Array.of("Cis", "Ces", "Dis", "Fis"), midi: 61 },
      { frage: "Wie heißt D mit einem ♯?", antwort: "Dis", optionen: Array.of("Dis", "Des", "Cis", "Gis"), midi: 63 },
      { frage: "Wie heißt A mit einem ♯?", antwort: "Ais", optionen: Array.of("Ais", "As", "Gis", "Cis"), midi: 70 },
      { frage: "Von welchem Stammton kommt „Fis“?", antwort: "F", optionen: Array.of("F", "G", "C", "D"), midi: 65 },
      { frage: "Von welchem Stammton kommt „Cis“?", antwort: "C", optionen: Array.of("C", "D", "G", "A"), midi: 60 },
      { frage: "Von welchem Stammton kommt „Ais“?", antwort: "A", optionen: Array.of("A", "G", "F", "D"), midi: 69 }
    ));
    var runde = 0, gesperrt = false;

    function render() {
      var akt = fragen.at(runde);
      var container = document.getElementById("main-content");
      var btns = mischen(akt.optionen).map(function (opt) {
        return '<button class="k8-choice-btn" data-opt="' + opt + '">' + opt + '</button>';
      }).join("");

      container.innerHTML =
        holeStyles() +
        '<div class="k8-wrap">' +
          '<div class="k8-header"><span class="k8-badge">8.6 Meister-Übersetzer</span><span>Frage ' + (runde + 1) + ' von 8</span></div>' +
          '<div class="k8-card">' +
            '<h2 style="color:#92400e;">' + akt.frage + '</h2>' +
            '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;margin:16px auto;">' + btns + '</div>' +
            '<div class="k8-feedback"></div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".k8-choice-btn").forEach(function (btn) {
        btn.onclick = function () {
          if (gesperrt) return;
          var fb = container.querySelector(".k8-feedback");
          if (btn.getAttribute("data-opt") === akt.antwort) {
            gesperrt = true; btn.style.background = "#d1fae5"; btn.style.borderColor = "#10b981";
            spieleTonSicher(akt.midi, 0.5, 0.8);
            fb.className = "k8-feedback k8-ok"; fb.textContent = "🌟 Volltreffer! „" + akt.antwort + "“ stimmt!";
            setTimeout(function () {
              runde++; gesperrt = false;
              if (runde >= fragen.length) {
                spieleFanfare();
                abschliessenSpiel("kap8_6", 200, "8.6 Kapitel 8 gemeistert!", "Fantastisch! Alle 6 Spiele von Kapitel 8 geschafft!");
              } else { render(); }
            }, 950);
          } else {
            spieleFehlerSicher(); btn.style.background = "#fee2e2";
            fb.className = "k8-feedback k8-err"; fb.textContent = "Nicht ganz – achte auf Buchstabe und „-is“!";
          }
        };
      });
    }
    render();
  }

  function zeigeKap8Intro(nr, startFn) {
    var info = KAP8_INTROS[nr];
    if (!info) { startFn(); return; }

    var kartenHTML = info.karten.map(function (t) {
      return '<button type="button" class="k8-chip" style="font-size:15px; padding:10px 12px; border-color:#fde68a; background:#fffbeb;" ' +
             'onclick="klavierAudio && klavierAudio.spieleMidi(' + t.midiStamm + ', 0.3, 0.6); setTimeout(function(){ klavierAudio && klavierAudio.spieleMidi(' + t.midiKreuz + ', 0.5, 0.85); }, 340);">' +
             '<b>' + t.stamm + '</b> + ♯ = <span style="color:#047857;">' + t.kreuz + '</span> 🔊</button>';
    }).join("");

    document.getElementById("main-content").innerHTML =
      holeStyles() +
      '<div style="max-width:760px; margin:0 auto; padding:14px 14px 0;">' +
        '<button type="button" class="btn-ghost" onclick="zeigeKapitel(8)">← Zurück zum Kapitel</button>' +
      '</div>' +
      '<div class="k8-wrap">' +
        '<div class="k8-card" style="border-top:6px solid ' + info.farbe + '; border-color:#e2e8f0; padding:26px 22px;">' +
          '<div style="font-size:46px; margin-bottom:6px;">' + info.icon + '</div>' +
          '<h2 style="margin-bottom:10px; color:#0f172a;">' + info.titel + '</h2>' +
          '<p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">' + info.text + '</p>' +
          '<div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 16px;">' + info.merksatz + '</div>' +
          '<div style="display:flex; justify-content:center; flex-wrap:wrap; gap:8px; margin-bottom:18px;">' + kartenHTML + '</div>' +
          '<button type="button" class="btn-primary" style="background:' + info.farbe + '; font-size:17px; padding:12px 28px;" id="btn-kap8-intro-start">Alles klar, los geht’s! ▶</button>' +
        '</div>' +
      '</div>';

    document.getElementById("btn-kap8-intro-start").onclick = function () { startFn(); };
  }

  window.starteKap8Spiel = function (nr) {
    if (typeof appMusik !== "undefined" && appMusik.stop) appMusik.stop();
    if (nr === 1) zeigeKap8Intro(1, starteSpiel1);
    else if (nr === 2) zeigeKap8Intro(2, starteSpiel2);
    else if (nr === 3) zeigeKap8Intro(3, starteSpiel3);
    else if (nr === 4) zeigeKap8Intro(4, starteSpiel4);
    else if (nr === 5) zeigeKap8Intro(5, starteSpiel5);
    else if (nr === 6) zeigeKap8Intro(6, starteSpiel6);
  };

})();
