// ============================================================
// KAPITEL 10: Kreuz im Violinschluessel (Tonraum c' bis a')
// Töne: cis', dis', fis', gis', ais' | 10 Fragen pro Spiel
// ============================================================
(function () {
  var kreuzSymbol = "\u266f";

  var kap10Noten = Array.of(
    { name: "c'", kreuzName: "cis'", stufe: -2, midiStamm: 60, midiKreuz: 61 },
    { name: "d'", kreuzName: "dis'", stufe: -1, midiStamm: 62, midiKreuz: 63 },
    { name: "f'", kreuzName: "fis'", stufe: 1, midiStamm: 65, midiKreuz: 66 },
    { name: "g'", kreuzName: "gis'", stufe: 2, midiStamm: 67, midiKreuz: 68 },
    { name: "a'", kreuzName: "ais'", stufe: 3, midiStamm: 69, midiKreuz: 70 }
  );

  function spieleTon10(midi, dauer, vol) {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
      klavierAudio.spieleMidi(midi, dauer || 0.45, vol || 0.75);
    }
  }

  function spieleFehler10() {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) {
      klavierAudio.spieleQuietsch();
    }
  }

  function spieleFanfare10() {
    Array.of(60, 64, 67, 72).forEach(function (m, i) {
      setTimeout(function () { spieleTon10(m, 0.25, 0.6); }, i * 120);
    });
  }
  const KAP10_INTROS = {
    1: {
      titel: "10.1 Das Kreuz (♯) vor der Note",
      icon: "🛡️",
      farbe: "#8b5cf6",
      text: "Im Notensystem steht das <b>Kreuz (♯)</b> immer <b>direkt links vor dem Notenkopf</b> – und zwar auf exakt derselben Linie oder im selben Zwischenraum wie die Note selbst!",
      merksatz: "💡 <b>Profi-Tipp:</b> Schau auf das Beispiel unten: Das ♯ sitzt genau auf der ersten Lücke bei <b>f'</b> und macht daraus ein <b>fis'</b>!",
      noten: Array.of(
        { stufe: 1, farbe: "#1e293b", label: "f'", kreuz: false, mitHals: true },
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: true, mitHals: true }
      )
    },
    2: {
      titel: "10.2 Der Kreuz-Platzierer",
      icon: "🎯",
      farbe: "#7c3aed",
      text: "Damit jeder sofort erkennt, welche Note erhöht wird, muss das Kästchen in der Mitte des <b>♯</b> genau dieselbe Linie oder Lücke treffen wie der Notenkopf.",
      merksatz: "💡 <b>Merkhilfe:</b> Liegt die Note auf der <b>Hilfslinie (c')</b>, gehört auch das ♯ auf die Hilfslinie!",
      noten: Array.of(
        { stufe: -2, farbe: "#7c3aed", label: "cis'", kreuz: true, mitHals: true },
        { stufe: 2, farbe: "#7c3aed", label: "gis'", kreuz: true, mitHals: true }
      )
    },
    3: {
      titel: "10.3 Die Taktstrich-Mauer",
      icon: "🧱",
      farbe: "#0284c7",
      text: "Ein Kreuz gilt wie ein Schutzschild für alle gleichen Noten <b>bis zum nächsten Taktstrich</b>. Sobald der Taktstrich kommt, wirkt er wie eine Mauer und löscht das Kreuz wieder!",
      merksatz: "💡 <b>Beispiel unten:</b> Im ersten Takt bleiben beide Noten <b>fis'</b> – hinter dem Taktstrich wird daraus wieder normales <b>f'</b>!",
      noten: Array.of(
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: true, mitHals: true },
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: false, mitHals: true },
        { stufe: 1, farbe: "#059669", label: "f'", kreuz: false, mitHals: true }
      ),
      taktstrichNach: 1
    },
    4: {
      titel: "10.4 Takt-Detektiv",
      icon: "🕵️",
      farbe: "#10b981",
      text: "Jetzt bist du als Takt-Detektiv gefragt: Markiere alle Noten, die wegen eines Kreuzes im <b>selben Takt</b> noch erhöht bleiben – und stoppe rechtzeitig am Taktstrich!",
      merksatz: "💡 <b>Profi-Tipp:</b> Das Kreuz wirkt nur auf <b>genau dieselbe Tonhöhe</b> (z. B. gilt ein ♯ bei f' nicht für ein g').",
      noten: Array.of(
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: true, mitHals: true },
        { stufe: 2, farbe: "#1e293b", label: "g'", kreuz: false, mitHals: true },
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: false, mitHals: true }
      )
    },
    5: {
      titel: "10.5 Noten & Tasten verbinden",
      icon: "🎹",
      farbe: "#f59e0b",
      text: "Lies zuerst den Stammton der Note im Violinschlüssel (c', d', f', g' oder a') und drücke dann die <b>schwarze Taste direkt rechts daneben</b> auf der Klaviatur!",
      merksatz: "💡 <b>Profi-Tipp:</b> Zwillinge = <b>cis', dis'</b> • Drillinge = <b>fis', gis', ais'</b>!",
      noten: Array.of(
        { stufe: -1, farbe: "#7c3aed", label: "dis'", kreuz: true, mitHals: true },
        { stufe: 3, farbe: "#7c3aed", label: "ais'", kreuz: true, mitHals: true }
      )
    },
    6: {
      titel: "10.6 Boss-Challenge: Meister-Melodien",
      icon: "👑",
      farbe: "#e11d48",
      text: "Im grossen Kapitel-Finale spielst du <b>10 komplette Melodien</b> auf der Klaviatur nach – inklusive Taktstrich-Regel!",
      merksatz: "💡 <b>Boss-Tipp:</b> Schau vor jedem Ton kurz, ob im aktuellen Takt schon ein <b>♯</b> auf dieser Höhe stand!",
      noten: Array.of(
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: true, mitHals: true },
        { stufe: 2, farbe: "#1e293b", label: "g'", kreuz: false, mitHals: true },
        { stufe: 1, farbe: "#7c3aed", label: "fis'", kreuz: false, mitHals: true },
        { stufe: 1, farbe: "#059669", label: "f'", kreuz: false, mitHals: true }
      ),
      taktstrichNach: 2
    }
  };

  function mischen10(liste) {
    var kopie = Array.from(liste);
    var erg = Array.of();
    while (kopie.length > 0) {
      var r = Math.floor(Math.random() * kopie.length);
      erg.push(kopie.splice(r, 1).at(0));
    }
    return erg;
  }

  function zieheZehn10(pool) {
    var erg = Array.of();
    while (erg.length < 10) {
      var block = mischen10(pool);
      if (erg.length > 0 && block.at(0) === erg.at(erg.length - 1)) {
        block.push(block.shift());
      }
      block.forEach(function (item) {
        if (erg.length < 10) erg.push(item);
      });
    }
    return erg;
  }

  function holeStyles10() {
    return (
      "<style>" +
      ".k10-wrap { max-width: 760px; margin: 0 auto; padding: 14px; text-align: center; }" +
      ".k10-head { display: flex; justify-content: space-between; align-items: center; background: #f5f3ff; border: 2px solid #8b5cf6; border-radius: 16px; padding: 10px 16px; margin-bottom: 12px; }" +
      ".k10-badge { background: #8b5cf6; color: #fff; font-weight: 800; padding: 5px 12px; border-radius: 999px; }" +
      ".k10-card { background: #fff; border: 3px solid #ddd6fe; border-radius: 22px; padding: 20px; box-shadow: 0 8px 22px rgba(0,0,0,0.07); }" +
      ".k10-btn { background: #8b5cf6; color: #fff; border: none; border-radius: 14px; padding: 11px 20px; font-size: 1.05rem; font-weight: 700; cursor: pointer; box-shadow: 0 4px 0 #5b21b6; }" +
      ".k10-btn-sec { background: #ede9fe; color: #5b21b6; box-shadow: 0 4px 0 #c4b5fd; }" +
      ".k10-btn:disabled { opacity: 0.45; cursor: not-allowed; }" +
      ".k10-fb { min-height: 28px; font-weight: 700; font-size: 1.1rem; margin-top: 10px; }" +
      ".k10-ok { color: #059669; } .k10-err { color: #dc2626; }" +
      "</style>"
    );
  }
    function zeichneNoten10(boxId, opts) {
    var kopie = Object.assign({}, opts);
    if (Array.isArray(opts.noten)) {
      kopie.noten = opts.noten.map(function (n) {
        var neu = Object.assign({}, n);
        if (neu.kreuz) {
          neu.vorzeichen = kreuzSymbol;
          if (neu.kreuzStufe !== undefined) {
            neu.vorzeichenStufe = neu.kreuzStufe;
          }
        }
        return neu;
      });
    }
    if (typeof renderNotenSystem === "function") {
      renderNotenSystem(boxId, kopie);
    }
  }

  // 10.1 Das Kreuz vor der Note (5 Lernkarten: cis', dis', fis', gis', ais')
  function starteKap10Spiel1() {
    var idx = 0, aktiv = false;
    var gesehen = Array.of(false, false, false, false, false);

    function render() {
      var n = kap10Noten.at(idx);
      var alle = gesehen.every(function (v) { return v; });

      document.getElementById("main-content").innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.1 Das ' + kreuzSymbol + ' vor der Note</span><span>Karte ' + (idx + 1) + ' von 5</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 8px 0;">Im Notenbild steht das ' + kreuzSymbol + ' direkt VOR der Note!</h2>' +
            '<p style="color:#4b5563;">Es steht genau auf derselben Linie (oder Hilfslinie) oder im selben Zwischenraum wie der Notenkopf.</p>' +
            '<div id="k10-notenbox" style="margin:14px auto;max-width:540px;"></div>' +
            '<p style="font-size:1.2rem;font-weight:800;color:#6d28d9;">' +
              (aktiv ? "Aus " + n.name + " wird " + n.kreuzName + "!" : "Tippe unten auf „" + kreuzSymbol + " davor setzen“!") +
            '</p>' +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
              '<button id="k10-prev" class="k10-btn k10-btn-sec"' + (idx === 0 ? " disabled" : "") + '>Zurück</button>' +
              '<button id="k10-toggle" class="k10-btn">' + kreuzSymbol + ' davor setzen & hören</button>' +
              (idx < 4
                ? '<button id="k10-next" class="k10-btn"' + (!aktiv ? " disabled" : "") + '>Weiter</button>'
                : '<button id="k10-fin" class="k10-btn"' + (!alle ? " disabled" : "") + '>Fertig!</button>') +
            '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", {
        schluessel: "violin",
        noten: Array.of({ stufe: n.stufe, farbe: aktiv ? "#7c3aed" : "#1e293b", label: aktiv ? n.kreuzName : n.name, kreuz: aktiv, mitHals: true })
      });

      document.getElementById("k10-toggle").onclick = function () {
        aktiv = true; gesehen.splice(idx, 1, true);
        spieleTon10(n.midiStamm, 0.35, 0.6);
        setTimeout(function () { spieleTon10(n.midiKreuz, 0.55, 0.85); }, 380);
        render();
      };
      if (document.getElementById("k10-prev")) document.getElementById("k10-prev").onclick = function () { idx--; aktiv = gesehen.at(idx); render(); };
      if (document.getElementById("k10-next")) document.getElementById("k10-next").onclick = function () { idx++; aktiv = gesehen.at(idx); render(); };
      if (document.getElementById("k10-fin")) document.getElementById("k10-fin").onclick = function () {
        spieleFanfare10();
        abschliessenSpiel("kap10_1", 100, "10.1 Schutzschild entdeckt!", "Du kennst jetzt cis', dis', fis', gis' und ais' im Notenbild!");
      };
    }
    render();
  }

  // 10.2 Kreuz-Platzierer (10 Fragen im Bereich Stufen -2 bis 4)
  function starteKap10Spiel2() {
    var aufgaben = zieheZehn10(kap10Noten);
    var runde = 0, kreuzStufe = 4, fb = "", fbOk = true, sperre = false;

    function render() {
      var ziel = aufgaben.at(runde);

      document.getElementById("main-content").innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.2 Kreuz-Platzierer</span><span>Frage ' + (runde + 1) + ' von 10</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 8px 0;">Schiebe das ' + kreuzSymbol + ' auf die exakte Höhe der Note (<span style="color:#7c3aed;">' + ziel.kreuzName + '</span>)!</h2>' +
            '<div id="k10-notenbox" style="margin:12px auto;max-width:540px;"></div>' +
            '<div style="display:flex;justify-content:center;gap:12px;margin:10px 0;">' +
              '<button id="k10-up" class="k10-btn k10-btn-sec">Höher</button>' +
              '<button id="k10-down" class="k10-btn k10-btn-sec">Tiefer</button>' +
              '<button id="k10-check" class="k10-btn">Prüfen</button>' +
            '</div>' +
            '<div class="k10-fb ' + (fbOk ? "k10-ok" : "k10-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", {
        schluessel: "violin",
        noten: Array.of({ stufe: ziel.stufe, farbe: "#1e293b", kreuz: true, kreuzStufe: kreuzStufe, mitHals: true })
      });

      document.getElementById("k10-up").onclick = function () { if (!sperre && kreuzStufe < 5) { kreuzStufe++; fb = ""; render(); } };
      document.getElementById("k10-down").onclick = function () { if (!sperre && kreuzStufe > -2) { kreuzStufe--; fb = ""; render(); } };
      document.getElementById("k10-check").onclick = function () {
        if (sperre) return;
        if (kreuzStufe === ziel.stufe) {
          sperre = true; fb = "Perfekt! Das " + kreuzSymbol + " sitzt genau vor " + ziel.kreuzName + "!"; fbOk = true;
          spieleTon10(ziel.midiKreuz, 0.55, 0.85); render();
          setTimeout(function () {
            runde++; sperre = false; fb = ""; kreuzStufe = runde % 2 === 0 ? 4 : -2;
            if (runde >= 10) {
              spieleFanfare10();
              abschliessenSpiel("kap10_2", 150, "10.2 Kreuz-Platzierer!", "10 von 10! Du setzt jedes Kreuz zielsicher auf dieselbe Linie oder Lücke!");
            } else { render(); }
          }, 950);
        } else {
          spieleFehler10(); fbOk = false;
          fb = kreuzStufe < ziel.stufe ? "Das Kreuz steht noch zu tief – schiebe es höher!" : "Das Kreuz steht noch zu hoch – schiebe es tiefer!";
          render();
        }
      };
    }
    render();
  }
  // 10.3 Die Taktstrich-Mauer (3 Experimente im Bereich c'-a')
  function starteKap10Spiel3() {
    var experimente = Array.of(
      {
        titel: "Experiment 1: Im SELBEN Takt (ohne Taktstrich)",
        text: "Das " + kreuzSymbol + " vor dem ersten f' gilt für den ganzen Takt! Auch das zweite f' bleibt ein fis'!",
        noten: Array.of(
          { stufe: 1, kreuz: true, farbe: "#7c3aed", label: "fis'", mitHals: true, midi: 66 },
          { stufe: 1, kreuz: false, farbe: "#7c3aed", label: "fis'", mitHals: true, midi: 66 }
        ),
        taktstrichNach: null
      },
      {
        titel: "Experiment 2: HINTER der Taktstrich-Mauer",
        text: "Der rote Taktstrich löscht das " + kreuzSymbol + "! Hinter dem Taktstrich wird aus fis' wieder ein normales f'!",
        noten: Array.of(
          { stufe: 1, kreuz: true, farbe: "#7c3aed", label: "fis'", mitHals: true, midi: 66 },
          { stufe: 1, kreuz: false, farbe: "#059669", label: "f'", mitHals: true, midi: 65 }
        ),
        taktstrichNach: 0
      },
      {
        titel: "Experiment 3: Auch bei c' und cis' gilt die Mauer!",
        text: "Vor dem Taktstrich wirkt das " + kreuzSymbol + " auf beide c' (beide werden cis'). Nach dem Taktstrich klingt wieder normales c'!",
        noten: Array.of(
          { stufe: -2, kreuz: true, farbe: "#7c3aed", label: "cis'", mitHals: true, midi: 61 },
          { stufe: -2, kreuz: false, farbe: "#7c3aed", label: "cis'", mitHals: true, midi: 61 },
          { stufe: -2, kreuz: false, farbe: "#059669", label: "c'", mitHals: true, midi: 60 }
        ),
        taktstrichNach: 1
      }
    );
    var idx = 0, gehoert = Array.of(false, false, false);

    function render() {
      var exp = experimente.at(idx);
      var alle = gehoert.every(function (v) { return v; });

      document.getElementById("main-content").innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.3 Die Taktstrich-Mauer</span><span>Beispiel ' + (idx + 1) + ' von 3</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 8px 0;">' + exp.titel + '</h2>' +
            '<p style="color:#4b5563;">' + exp.text + '</p>' +
            '<div id="k10-notenbox" style="margin:14px auto;max-width:560px;"></div>' +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
              '<button id="k10-prev" class="k10-btn k10-btn-sec"' + (idx === 0 ? " disabled" : "") + '>Zurück</button>' +
              '<button id="k10-hear" class="k10-btn">Takt anhören</button>' +
              (idx < 2
                ? '<button id="k10-next" class="k10-btn"' + (!gehoert.at(idx) ? " disabled" : "") + '>Weiter</button>'
                : '<button id="k10-fin" class="k10-btn"' + (!alle ? " disabled" : "") + '>Verstanden!</button>') +
            '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", { schluessel: "violin", noten: exp.noten, taktstrichNach: exp.taktstrichNach });

      document.getElementById("k10-hear").onclick = function () {
        gehoert.splice(idx, 1, true);
        exp.noten.forEach(function (n, i) { setTimeout(function () { spieleTon10(n.midi, 0.45, 0.8); }, i * 520); });
        setTimeout(render, exp.noten.length * 520);
      };
      if (document.getElementById("k10-prev")) document.getElementById("k10-prev").onclick = function () { idx--; render(); };
      if (document.getElementById("k10-next")) document.getElementById("k10-next").onclick = function () { idx++; render(); };
      if (document.getElementById("k10-fin")) document.getElementById("k10-fin").onclick = function () {
        spieleFanfare10();
        abschliessenSpiel("kap10_3", 130, "10.3 Takt-Regel gemeistert!", "Du weißt jetzt: Das Kreuz gilt bis zum nächsten Taktstrich!");
      };
    }
    render();
  }

  // 10.4 Takt-Detektiv (10 Fragen im Bereich cis' bis ais')
  function starteKap10Spiel4() {
    var pool4 = Array.of(
      { frage: "Tippe ALLE Noten an, die hier als fis' gespielt werden!", taktstrichNach: 2, noten: Array.of({ stufe: 1, kreuz: true, istKreuzTon: true, midi: 66 }, { stufe: 2, kreuz: false, istKreuzTon: false, midi: 67 }, { stufe: 1, kreuz: false, istKreuzTon: true, midi: 66 }, { stufe: 1, kreuz: false, istKreuzTon: false, midi: 65 }) },
      { frage: "Tippe ALLE Noten an, die hier als cis' gespielt werden!", taktstrichNach: 1, noten: Array.of({ stufe: -2, kreuz: true, istKreuzTon: true, midi: 61 }, { stufe: -2, kreuz: false, istKreuzTon: true, midi: 61 }, { stufe: -2, kreuz: false, istKreuzTon: false, midi: 60 }, { stufe: -1, kreuz: false, istKreuzTon: false, midi: 62 }) },
      { frage: "Tippe ALLE Noten an, die hier als gis' gespielt werden!", taktstrichNach: 2, noten: Array.of({ stufe: 1, kreuz: false, istKreuzTon: false, midi: 65 }, { stufe: 2, kreuz: true, istKreuzTon: true, midi: 68 }, { stufe: 2, kreuz: false, istKreuzTon: true, midi: 68 }, { stufe: 2, kreuz: false, istKreuzTon: false, midi: 67 }) },
      { frage: "Tippe ALLE Noten an, die hier als dis' gespielt werden!", taktstrichNach: 1, noten: Array.of({ stufe: -1, kreuz: true, istKreuzTon: true, midi: 63 }, { stufe: 0, kreuz: false, istKreuzTon: false, midi: 64 }, { stufe: -1, kreuz: false, istKreuzTon: false, midi: 62 }, { stufe: -2, kreuz: false, istKreuzTon: false, midi: 60 }) },
      { frage: "Tippe ALLE Noten an, die hier als ais' gespielt werden!", taktstrichNach: 2, noten: Array.of({ stufe: 3, kreuz: true, istKreuzTon: true, midi: 70 }, { stufe: 3, kreuz: false, istKreuzTon: true, midi: 70 }, { stufe: 3, kreuz: false, istKreuzTon: true, midi: 70 }, { stufe: 3, kreuz: false, istKreuzTon: false, midi: 69 }) }
    );
    var runden = zieheZehn10(pool4);
    var runde = 0, gewaehlt = Array.of(), fb = "", fbOk = true, sperre = false;

    function render() {
      var akt = runden.at(runde);
      var anzeigeNoten = akt.noten.map(function (n, idx) {
        var aktiv = gewaehlt.indexOf(idx) !== -1;
        return { stufe: n.stufe, kreuz: n.kreuz, farbe: aktiv ? "#7c3aed" : "#1e293b", label: aktiv ? kreuzSymbol : "", mitHals: true };
      });
      var container = document.getElementById("main-content");

      container.innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.4 Takt-Detektiv</span><span>Frage ' + (runde + 1) + ' von 10</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 6px 0;">' + akt.frage + '</h2>' +
            '<p style="color:#4b5563;">Klicke direkt auf die Notenköpfe (lila = ausgewählt) und prüfe danach!</p>' +
            '<div id="k10-notenbox" style="margin:12px auto;max-width:600px;"></div>' +
            '<button id="k10-check4" class="k10-btn">Auswahl prüfen</button>' +
            '<div class="k10-fb ' + (fbOk ? "k10-ok" : "k10-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", { schluessel: "violin", noten: anzeigeNoten, taktstrichNach: akt.taktstrichNach });

      container.querySelectorAll(".nr-note-item").forEach(function (el) {
        el.onclick = function () {
          if (sperre) return;
          var idx = parseInt(el.getAttribute("data-idx"), 10);
          spieleTon10(akt.noten.at(idx).midi, 0.35, 0.7);
          var posInList = gewaehlt.indexOf(idx);
          if (posInList === -1) gewaehlt.push(idx); else gewaehlt.splice(posInList, 1);
          fb = ""; render();
        };
      });

      document.getElementById("k10-check4").onclick = function () {
        if (sperre) return;
        var richtig = akt.noten.every(function (n, idx) { return n.istKreuzTon === (gewaehlt.indexOf(idx) !== -1); });
        if (richtig) {
          sperre = true; fb = "Adlerauge! Die Taktstrich-Regel sitzt perfekt!"; fbOk = true; render();
          setTimeout(function () {
            runde++; sperre = false; gewaehlt = Array.of(); fb = "";
            if (runde >= 10) {
              spieleFanfare10();
              abschliessenSpiel("kap10_4", 180, "10.4 Takt-Detektiv!", "10 von 10! Du erkennst sofort, welche Noten im Takt erhöht bleiben!");
            } else { render(); }
          }, 950);
        } else {
          spieleFehler10(); fbOk = false;
          fb = "Nicht ganz! Denke daran: Das " + kreuzSymbol + " gilt nur bis zum roten Taktstrich."; render();
        }
      };
    }
    render();
  }
  // Mini-Klaviatur Helfer für 10.5 & 10.6 (passend zum Tonraum c' bis h')
  function baueMiniKlaviatur10() {
    var weisse = Array.of(
      { name: "c'", midi: 60 }, { name: "d'", midi: 62 }, { name: "e'", midi: 64 },
      { name: "f'", midi: 65 }, { name: "g'", midi: 67 }, { name: "a'", midi: 69 }, { name: "h'", midi: 71 }
    );
    var schwarze = Array.of(
      { name: "cis'", midi: 61, left: 42 }, { name: "dis'", midi: 63, left: 102 },
      { name: "fis'", midi: 66, left: 222 }, { name: "gis'", midi: 68, left: 282 }, { name: "ais'", midi: 70, left: 342 }
    );
    var html = '<div style="position:relative;width:420px;height:150px;margin:14px auto;user-select:none;">';
    weisse.forEach(function (w, i) {
      html += '<button class="k10-key" data-midi="' + w.midi + '" data-name="' + w.name + '" ' +
        'style="position:absolute;left:' + (i * 60) + 'px;top:0;width:58px;height:145px;background:#fff;border:2px solid #94a3b8;border-radius:0 0 10px 10px;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;font-weight:700;color:#475569;">' +
        w.name + '</button>';
    });
    schwarze.forEach(function (s) {
      html += '<button class="k10-key" data-midi="' + s.midi + '" data-name="' + s.name + '" ' +
        'style="position:absolute;left:' + s.left + 'px;top:0;width:36px;height:92px;background:#1e293b;border:2px solid #0f172a;border-radius:0 0 8px 8px;cursor:pointer;z-index:2;"></button>';
    });
    html += '</div>';
    return html;
  }

  // 10.5 Noten & Tasten verbinden (10 Fragen: cis', dis', fis', gis', ais')
  function starteKap10Spiel5() {
    var aufgaben = zieheZehn10(kap10Noten);
    var runde = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var ziel = aufgaben.at(runde);
      var container = document.getElementById("main-content");

      container.innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.5 Noten & Tasten verbinden</span><span>Frage ' + (runde + 1) + ' von 10</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 6px 0;">Welche Taste gehört zu dieser Note?</h2>' +
            '<div id="k10-notenbox" style="margin:8px auto;max-width:480px;"></div>' +
            baueMiniKlaviatur10() +
            '<div class="k10-fb ' + (fbOk ? "k10-ok" : "k10-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", { schluessel: "violin", noten: Array.of({ stufe: ziel.stufe, kreuz: true, farbe: "#7c3aed", mitHals: true }) });

      container.querySelectorAll(".k10-key").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var m = parseInt(btn.getAttribute("data-midi"), 10);
          spieleTon10(m, 0.45, 0.8);
          if (m === ziel.midiKreuz) {
            sperre = true; btn.style.background = "#10b981";
            fb = "Genau! Das ist " + ziel.kreuzName + "!"; fbOk = true; render();
            setTimeout(function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare10();
                abschliessenSpiel("kap10_5", 180, "10.5 Noten-Klavier-Profi!", "10 von 10! Du übersetzt cis', dis', fis', gis' und ais' sofort auf die richtige Taste!");
              } else { render(); }
            }, 850);
          } else {
            spieleFehler10(); fbOk = false;
            fb = "Nicht ganz – schau auf den Notennamen und suche die schwarze Taste rechts davon!"; render();
          }
        };
      });
    }
    render();
  }

  // 10.6 Meister-Melodien (10 Melodien im Tonraum c' bis a' inkl. Taktstrich-Regel!)
  function starteKap10Spiel6() {
    var pool6 = Array.of(
      { titel: "Melodie: fis' bleibt im Takt", taktstrichNach: 2, noten: Array.of({ stufe: 1, kreuz: true, midi: 66 }, { stufe: 2, kreuz: false, midi: 67 }, { stufe: 1, kreuz: false, midi: 66 }, { stufe: 1, kreuz: false, midi: 65 }) },
      { titel: "Melodie: Unten bei cis' und c'", taktstrichNach: 2, noten: Array.of({ stufe: -2, kreuz: true, midi: 61 }, { stufe: -1, kreuz: false, midi: 62 }, { stufe: -2, kreuz: false, midi: 61 }, { stufe: -2, kreuz: false, midi: 60 }) },
      { titel: "Melodie: Geheimagenten-gis'", taktstrichNach: 1, noten: Array.of({ stufe: 2, kreuz: true, midi: 68 }, { stufe: 3, kreuz: false, midi: 69 }, { stufe: 2, kreuz: false, midi: 67 }, { stufe: 1, kreuz: false, midi: 65 }) },
      { titel: "Melodie: dis' über der Mauer", taktstrichNach: 1, noten: Array.of({ stufe: -1, kreuz: true, midi: 63 }, { stufe: 0, kreuz: false, midi: 64 }, { stufe: -1, kreuz: false, midi: 62 }, { stufe: -2, kreuz: false, midi: 60 }) },
      { titel: "Melodie: ais' und a' im Wechsel", taktstrichNach: 2, noten: Array.of({ stufe: 3, kreuz: true, midi: 70 }, { stufe: 2, kreuz: false, midi: 67 }, { stufe: 3, kreuz: false, midi: 70 }, { stufe: 3, kreuz: false, midi: 69 }) }
    );
    var melodien = zieheZehn10(pool6);
    var mIdx = 0, schritt = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var mel = melodien.at(mIdx);
      var anzeige = mel.noten.map(function (n, i) {
        var col = i < schritt ? "#10b981" : (i === schritt ? "#7c3aed" : "#1e293b");
        return { stufe: n.stufe, kreuz: n.kreuz, farbe: col, mitHals: true };
      });
      var container = document.getElementById("main-content");

      container.innerHTML =
        holeStyles10() +
        '<div class="k10-wrap">' +
          '<div class="k10-head"><span class="k10-badge">10.6 Meister-Melodien</span><span>Aufgabe ' + (mIdx + 1) + ' von 10</span></div>' +
          '<div class="k10-card">' +
            '<h2 style="color:#5b21b6;margin:0 0 6px 0;">' + mel.titel + '</h2>' +
            '<p style="color:#4b5563;">Spiele die lila markierte Note auf der Klaviatur (achte auf den Taktstrich!):</p>' +
            '<div id="k10-notenbox" style="margin:8px auto;max-width:600px;"></div>' +
            baueMiniKlaviatur10() +
            '<div class="k10-fb ' + (fbOk ? "k10-ok" : "k10-err") + '">' + fb + '</div>' +
          '</div>' +
        '</div>';

      zeichneNoten10("k10-notenbox", { schluessel: "violin", noten: anzeige, taktstrichNach: mel.taktstrichNach });

      container.querySelectorAll(".k10-key").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var m = parseInt(btn.getAttribute("data-midi"), 10);
          var zielMidi = mel.noten.at(schritt).midi;
          spieleTon10(m, 0.4, 0.8);
          if (m === zielMidi) {
            schritt++; fb = "Super!"; fbOk = true;
            if (schritt >= mel.noten.length) {
              sperre = true; fb = "Ganze Melodie fehlerfrei gespielt!"; render();
              setTimeout(function () {
                mIdx++; schritt = 0; sperre = false; fb = "";
                if (mIdx >= 10) {
                  spieleFanfare10();
                  abschliessenSpiel("kap10_6", 250, "10.6 Kapitel 10 gemeistert!", "10 von 10 Melodien! Du liest und spielst cis', dis', fis', gis' und ais' wie ein Profi!");
                } else { render(); }
              }, 950);
            } else { render(); }
          } else {
            spieleFehler10(); fbOk = false;
            fb = "Ups, falscher Ton! Achte darauf, ob das " + kreuzSymbol + " noch gilt oder der Taktstrich es gelöscht hat."; render();
          }
        };
      });
    }
    render();
  }

  function zeigeKap10Intro(nr, startFn) {
    var info = KAP10_INTROS[nr];
    if (!info) { startFn(); return; }

    document.getElementById("main-content").innerHTML =
      holeStyles10() +
      '<div style="max-width:760px; margin:0 auto; padding:14px 14px 0;">' +
        '<button type="button" class="btn-ghost" onclick="zeigeKapitel(10)">← Zurück zum Kapitel</button>' +
      '</div>' +
      '<div class="k10-wrap">' +
        '<div class="k10-card" style="border-top:6px solid ' + info.farbe + '; border-color:#e2e8f0; padding:26px 22px;">' +
          '<div style="font-size:46px; margin-bottom:6px;">' + info.icon + '</div>' +
          '<h2 style="margin-bottom:10px; color:#0f172a;">' + info.titel + '</h2>' +
          '<p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">' + info.text + '</p>' +
          '<div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">' + info.merksatz + '</div>' +
          '<div id="k10-intro-notenbox" style="margin:10px auto 18px; max-width:540px;"></div>' +
          '<button type="button" class="btn-primary" style="background:' + info.farbe + '; font-size:17px; padding:12px 28px;" id="btn-kap10-intro-start">Alles klar, los geht’s! ▶</button>' +
        '</div>' +
      '</div>';

    if (typeof renderNotenSystem === "function") {
      zeichneNoten10("k10-intro-notenbox", {
        schluessel: "violin",
        noten: info.noten,
        taktstrichNach: info.taktstrichNach !== undefined ? info.taktstrichNach : null
      });
    }

    document.getElementById("btn-kap10-intro-start").onclick = function () { startFn(); };
  }

  window.starteKap10Spiel = function (nr) {
    if (typeof appMusik !== "undefined" && appMusik.stop) appMusik.stop();
    if (nr === 1) zeigeKap10Intro(1, starteKap10Spiel1);
    else if (nr === 2) zeigeKap10Intro(2, starteKap10Spiel2);
    else if (nr === 3) zeigeKap10Intro(3, starteKap10Spiel3);
    else if (nr === 4) zeigeKap10Intro(4, starteKap10Spiel4);
    else if (nr === 5) zeigeKap10Intro(5, starteKap10Spiel5);
    else if (nr === 6) zeigeKap10Intro(6, starteKap10Spiel6);
  };

})();
