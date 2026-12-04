// ============================================================
// KAPITEL 12: Stufe-2-Spielewelt
// Memory, Schatzsuche & Rätselspaß zu allem aus Stufe 2
// Tonumfang strikt c' bis ais' (MIDI 60 bis 70)
// ============================================================
(function () {
  var BEAT_MS_12 = 760;
  var SCHLAG_SEK_12 = BEAT_MS_12 / 1000;

  function spieleTon12(midi, dauer, vol) {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
      klavierAudio.spieleMidi(midi, dauer || 0.55, vol || 0.92);
    }
  }

  function spieleFehler12() {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) {
      klavierAudio.spieleQuietsch();
    }
  }

  function spieleFanfare12() {
    Array.of(60, 62, 64, 65, 67, 69).forEach(function (m, i) {
      setTimeout(function () { spieleTon12(m, 0.24, 0.8); }, i * 100);
    });
  }

  function mischen12(liste) {
    var kopie = Array.from(liste);
    var erg = Array.of();
    while (kopie.length > 0) {
      var r = Math.floor(Math.random() * kopie.length);
      erg.push(kopie.splice(r, 1).at(0));
    }
    return erg;
  }

  function zieheZehn12(pool) {
    var erg = Array.of();
    while (erg.length < 10) {
      var block = mischen12(pool);
      if (erg.length > 0 && block.at(0) === erg.at(erg.length - 1)) block.push(block.shift());
      block.forEach(function (item) { if (erg.length < 10) erg.push(item); });
    }
    return erg;
  }

  function dauerInSchlaegen12(typ) {
    if (typ === "bonbon") return 2;
    if (typ === "kaugummi") return 3;
    if (typ === "gummibaerchen") return 4;
    return 1;
  }

  function spieleMuster12(muster, onDone) {
    var zeit = 0;
    muster.forEach(function (typ) {
      var schlaege = dauerInSchlaegen12(typ);
      setTimeout(function () {
        if (typ === "loli") spieleTon12(69, SCHLAG_SEK_12 * 0.48, 0.92);
        else if (typ !== "sch") spieleTon12(typ === "da" ? 67 : 64, schlaege * SCHLAG_SEK_12 - 0.03, 0.92);
      }, zeit);
      if (typ === "loli") setTimeout(function () { spieleTon12(69, SCHLAG_SEK_12 * 0.48, 0.88); }, zeit + BEAT_MS_12 * 0.5);
      zeit += schlaege * BEAT_MS_12;
    });
    if (onDone) setTimeout(onDone, zeit + 80);
  }

  // Exakt wie noten-renderer.js:
  // Stufen im Violinschlüssel: c'=-2, d'=-1, e'=0, f'=1, g'=2, a'=3
  function baueNotenSvg12(noteObj, breite) {
    var w = breite || 180;
    var vbW = 240;
    var vbH = 215;
    var mitteY = 108;
    var linienAbstand = 22;
    var stufe = typeof noteObj.stufe === "number" ? noteObj.stufe : 0;
    var y = mitteY + (4 - stufe) * (linienAbstand / 2);

    var svg = '<svg viewBox="0 0 ' + vbW + ' ' + vbH + '" style="width:100%;max-width:' + w + 'px;height:auto;background:#fff;border-radius:14px;border:1.5px solid #e2e8f0;display:block;margin:0 auto;">';

    // 5 Notenlinien (Stufen 0, 2, 4, 6, 8)
    for (var i = 0; i < 5; i++) {
      var lStufe = i * 2;
      var ly = mitteY + (4 - lStufe) * (linienAbstand / 2);
      svg += '<line x1="16" y1="' + ly + '" x2="' + (vbW - 16) + '" y2="' + ly + '" stroke="#475569" stroke-width="2" />';
    }

    // Echter Violinschlüssel wie in noten-renderer.js
    svg += '<image href="violin.svg" x="14" y="19" width="81" height="180" preserveAspectRatio="xMidYMid meet" />';

    var nx = 162;

    // Hilfslinie für c' (stufe <= -2)
    if (stufe <= -2) {
      svg += '<line x1="' + (nx - 22) + '" y1="' + y + '" x2="' + (nx + 22) + '" y2="' + y + '" stroke="#1e293b" stroke-width="2.5" />';
    }

    // Echtes Kreuz (sharp.svg) wie in noten-renderer.js
    if (noteObj.kreuz) {
      svg += '<image href="sharp.svg" x="' + (nx - 36) + '" y="' + (y - 28.5) + '" width="18" height="57" preserveAspectRatio="xMidYMid meet" />';
    }

    // Notenhals nach oben (alle Stufen c' bis ais' liegen unter h'=4)
    svg += '<line x1="' + (nx + 12.5) + '" y1="' + y + '" x2="' + (nx + 12.5) + '" y2="' + (y - 48) + '" stroke="#1e293b" stroke-width="3" />';
    svg += '<ellipse cx="' + nx + '" cy="' + y + '" rx="14" ry="10.5" transform="rotate(-14 ' + nx + ' ' + y + ')" fill="#1e293b" />';

    return svg + '</svg>';
  }

  function baueKlaviaturSvg12(zielMidi, breite) {
    var w = breite || 210, h = 92;
    var weisse = Array.of(60, 62, 64, 65, 67, 69, 71);
    var schwarze = Array.of({ midi: 61, pos: 0 }, { midi: 63, pos: 1 }, { midi: 66, pos: 3 }, { midi: 68, pos: 4 }, { midi: 70, pos: 5 });
    var kw = (w - 16) / 7;
    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;max-width:' + w + 'px;height:auto;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;display:block;margin:0 auto;">';
    weisse.forEach(function (m, i) {
      var fill = m === zielMidi ? "#ec4899" : "#fff";
      svg += '<rect x="' + (8 + i * kw) + '" y="6" width="' + (kw - 1) + '" height="80" rx="4" fill="' + fill + '" stroke="#334155" stroke-width="1.5"/>';
    });
    schwarze.forEach(function (b) {
      var fill = b.midi === zielMidi ? "#ec4899" : "#1e293b";
      var bx = 8 + (b.pos + 0.68) * kw;
      svg += '<rect x="' + bx + '" y="6" width="' + (kw * 0.64) + '" height="48" rx="3" fill="' + fill + '" stroke="#0f172a" stroke-width="1.2"/>';
    });
    return svg + '</svg>';
  }

  function baueMiniRhythmusSvg12(muster, breite) {
    var w = breite || 240, h = 64, sum = 0;
    muster.forEach(function (t) { sum += dauerInSchlaegen12(t); });
    var padX = 12, schritt = (w - padX * 2) / Math.max(sum, 1), pos = 0;
    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;max-width:' + w + 'px;height:auto;background:#fff;border-radius:12px;border:1.5px solid #fbcfe8;display:block;margin:0 auto;">';
    for (var s = 0; s < sum; s++) {
      svg += '<rect x="' + (padX + s * schritt + 1.5) + '" y="5" width="' + (schritt - 3) + '" height="54" rx="7" fill="#fdf2f8" stroke="#fbcfe8" stroke-width="1.2"/>';
    }
    muster.forEach(function (typ) {
      var d = dauerInSchlaegen12(typ), nx = padX + pos * schritt + 14;
      if (typ === "da") {
        svg += '<ellipse cx="' + nx + '" cy="42" rx="7" ry="5.5" transform="rotate(-15 ' + nx + ' 42)" fill="#1e293b"/><line x1="' + (nx + 6) + '" y1="42" x2="' + (nx + 6) + '" y2="14" stroke="#1e293b" stroke-width="2.2"/>';
      } else if (typ === "bonbon" || typ === "kaugummi") {
        svg += '<ellipse cx="' + nx + '" cy="42" rx="7" ry="5.5" transform="rotate(-15 ' + nx + ' 42)" fill="#fff" stroke="#1e293b" stroke-width="2.2"/><line x1="' + (nx + 6) + '" y1="42" x2="' + (nx + 6) + '" y2="14" stroke="#1e293b" stroke-width="2.2"/>';
        if (typ === "kaugummi") svg += '<circle cx="' + (nx + 12) + '" cy="42" r="2.5" fill="#1e293b"/>';
      } else if (typ === "loli") {
        var x2 = nx + schritt * 0.45;
        svg += '<ellipse cx="' + nx + '" cy="42" rx="6.5" ry="5" transform="rotate(-15 ' + nx + ' 42)" fill="#1e293b"/><ellipse cx="' + x2 + '" cy="42" rx="6.5" ry="5" transform="rotate(-15 ' + x2 + ' 42)" fill="#1e293b"/>';
        svg += '<line x1="' + (nx + 5.5) + '" y1="42" x2="' + (nx + 5.5) + '" y2="14" stroke="#1e293b" stroke-width="2"/><line x1="' + (x2 + 5.5) + '" y1="42" x2="' + (x2 + 5.5) + '" y2="14" stroke="#1e293b" stroke-width="2"/>';
        svg += '<rect x="' + (nx + 4.5) + '" y="13" width="' + (x2 - nx + 2) + '" height="4.5" rx="1.5" fill="#1e293b"/>';
      } else {
        svg += '<path d="M' + (nx - 3) + ' 18 L' + (nx + 3) + ' 26 L' + (nx - 3) + ' 34 L' + (nx + 3) + ' 42 L' + (nx - 1) + ' 50" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>';
      }
      pos += d;
    });
    return svg + '</svg>';
  }
  const KAP12_INTROS = {
    1: {
      titel: "12.1 Klang-Memory (Stufe-2-Klänge)",
      icon: "🎧",
      farbe: "#ec4899",
      text: "In diesem Memory hörst du genau hin: Decke immer zwei Karten auf und finde die <b>6 gleichen Klangpaare</b> – von einzelnen Tönen (wie <b>fis¹</b>) bis zum <b>C-Dur-Dreiklang</b> und <b>lo-li da</b>!",
      merksatz: "💡 <b>Profi-Tipp:</b> Höre dir die Test-Klänge unten kurz an, damit du <b>fis¹</b> und <b>lo-li da</b> sofort wiedererkennst!",
      typ: "klang"
    },
    2: {
      titel: "12.2 Noten- & Tasten-Memory",
      icon: "🎹",
      farbe: "#db2777",
      text: "Hier gehören immer eine <b>Note im Violinschlüssel</b> (c¹ bis ais¹) und die <b>passende rosa markierte Klaviertaste</b> zusammen!",
      merksatz: "💡 <b>Beispiel unten:</b> Die Note <b>fis¹</b> (erste Lücke mit ♯) gehört zur ersten schwarzen Taste der Drillinge!",
      typ: "note",
      note: { stufe: 1, kreuz: true },
      midi: 66
    },
    3: {
      titel: "12.3 Der Kreuz-Schatz (♯)",
      icon: "💎",
      farbe: "#8b5cf6",
      text: "Ein <b>Kreuz (♯)</b> schiebt einen Stammton um einen <b>Halbton nach rechts (höher)</b> auf die schwarze Taste – und hängt ein <b>«-is»</b> an den Namen (z. B. <b>c¹ → cis¹</b>, <b>d¹ → dis¹</b>, <b>g¹ → gis¹</b>).",
      merksatz: "💡 <b>Schatz-Regel:</b> Zwillinge = <b>cis¹, dis¹</b> • Drillinge = <b>fis¹, gis¹, ais¹</b>!",
      typ: "note",
      note: { stufe: 2, kreuz: true },
      midi: 68
    },
    4: {
      titel: "12.4 Rhythmus-Domino",
      icon: "🀄",
      farbe: "#f97316",
      text: "Lege zu jedem Rhythmus-Bild den passenden Süssigkeiten-Namen an! Achte genau auf <b>lo-li</b> (zwei schnelle Achtel = 1 Schlag), <b>bon-bon</b> (2 Schläge), <b>kau-gum-mi</b> (3 Schläge) und <b>sch</b> (Pause).",
      merksatz: "💡 <b>Beispiel unten:</b> Zwei Achtel mit Balken + eine Viertelnote ergeben <b>lo-li da</b>!",
      typ: "rhythmus",
      muster: Array.of("loli", "da")
    },
    5: {
      titel: "12.5 Blitz-Sortierer",
      icon: "⚡",
      farbe: "#0284c7",
      text: "Sortiere alle Begriffe aus Stufe 2 blitzschnell in die drei richtigen Kisten: <b>Weisse Taste</b> (Stammtöne), <b>Schwarze Taste (♯)</b> (Namen auf «-is») oder <b>Rhythmus &amp; Pause</b>!",
      merksatz: "💡 <b>Merkhilfe:</b> Endet ein Tonname auf <b>«-is»</b> (wie <i>ais¹</i>), gehört er immer zu den schwarzen Tasten!",
      typ: "note",
      note: { stufe: 3, kreuz: true },
      midi: 70
    },
    6: {
      titel: "12.6 Großes Stufe-2-Finale",
      icon: "🏆",
      farbe: "#e11d48",
      text: "Im grossen Abschluss-Finale von Stufe 2 wartet ein <b>10-Fragen-Mix</b> aus allem, was du gelernt hast: <b>Noten lesen</b>, <b>Kreuz-Vorzeichen (♯)</b>, <b>schwarze Tasten</b> und <b>lo-li-Rhythmen</b>!",
      merksatz: "💡 <b>Finale-Tipp:</b> Nimm dir bei jeder Frage kurz Zeit für Note, Taste und Schläge – dann holst du dir die Stufe-2-Trophäe!",
      typ: "rhythmus",
      muster: Array.of("da", "loli", "bonbon")
    }
  };

  function holeStyles12() {
    return "<style>.k12-wrap{max-width:780px;margin:0 auto;padding:14px;text-align:center}.k12-head{display:flex;justify-content:space-between;align-items:center;background:#fdf2f8;border:2px solid #ec4899;border-radius:16px;padding:10px 16px;margin-bottom:12px}.k12-badge{background:#ec4899;color:#fff;font-weight:800;padding:5px 12px;border-radius:999px}.k12-card{background:#fff;border:3px solid #fbcfe8;border-radius:22px;padding:20px;box-shadow:0 8px 22px rgba(0,0,0,0.07)}.k12-btn{background:#ec4899;color:#fff;border:none;border-radius:14px;padding:11px 18px;font-size:1.02rem;font-weight:700;cursor:pointer;box-shadow:0 4px 0 #be185d}.k12-btn-sec{background:#fce7f3;color:#9d174d;box-shadow:0 4px 0 #f9a8d4}.k12-btn:disabled{opacity:0.45;cursor:not-allowed}.k12-memgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:650px;margin:14px auto}.k12-mcard{min-height:112px;border-radius:16px;border:2.5px solid #f9a8d4;background:#fdf2f8;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:6px;font-weight:800;font-size:1.05rem;color:#9d174d;transition:transform 0.15s}.k12-mcard.open{background:#fff;border-color:#ec4899}.k12-mcard.done{background:#dcfce7;border-color:#22c55e;color:#166534;cursor:default}.k12-fb{min-height:28px;font-weight:700;font-size:1.08rem;margin-top:10px}.k12-ok{color:#059669}.k12-err{color:#dc2626}</style>";
  }
  // 12.1 Klang-Memory (6 Klangpaare = 12 Karten)
  function starteKap12Spiel1() {
    var paare = Array.of(
      { id: "c", label: "Ton c¹", play: function () { spieleTon12(60, 0.65, 0.95); } },
      { id: "fis", label: "Ton fis¹ (#)", play: function () { spieleTon12(66, 0.65, 0.95); } },
      { id: "g", label: "Ton g¹", play: function () { spieleTon12(67, 0.65, 0.95); } },
      { id: "loli", label: "lo-li da", play: function () { spieleMuster12(Array.of("loli", "da")); } },
      { id: "bonbon", label: "bon-bon", play: function () { spieleMuster12(Array.of("bonbon")); } },
      { id: "dreiklang", label: "C-Dur-Klang", play: function () { Array.of(60, 64, 67).forEach(function (m) { spieleTon12(m, 0.75, 0.72); }); } }
    );
    var karten = mischen12(paare.concat(paare).map(function (p, idx) {
      return { uid: idx, id: p.id, label: p.label, play: p.play, offen: false, gefunden: false };
    }));
    var auswahl = Array.of(), sperre = false, zuege = 0, fb = "Finde alle 6 gleichen Klangpaare!";

    function render() {
      var fertig = karten.every(function (k) { return k.gefunden; });
      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.1 Klang-Memory</span><span>Züge: ' + zuege + '</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 6px 0;">Höre genau hin und finde die 6 gleichen Klang-Paare!</h2>' +
        '<div class="k12-memgrid">' +
        karten.map(function (k, i) {
          var cls = "k12-mcard" + (k.gefunden ? " done" : (k.offen ? " open" : ""));
          var inhalt = (k.offen || k.gefunden) ? ('<div>🔊<div style="font-size:0.9rem;margin-top:4px;">' + k.label + '</div></div>') : '<span style="font-size:1.7rem;">🎵</span>';
          return '<button type="button" class="' + cls + '" data-i="' + i + '">' + inhalt + '</button>';
        }).join("") +
        '</div><div class="k12-fb k12-ok">' + fb + '</div></div></div>';

      if (fertig) {
        setTimeout(function () {
          spieleFanfare12();
          abschliessenSpiel("kap12_1", 100, "12.1 Klang-Memory gelöst!", "Super Ohren! Du hast alle 6 Klangpaare in " + zuege + " Zügen gefunden!");
        }, 700);
        return;
      }

      document.querySelectorAll(".k12-mcard").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var idx = parseInt(btn.getAttribute("data-i"), 10);
          var karte = karten.at(idx);
          if (karte.offen || karte.gefunden) return;
          karte.offen = true;
          karte.play();
          auswahl.push(karte);
          render();

          if (auswahl.length === 2) {
            sperre = true;
            zuege++;
            var k1 = auswahl.at(0), k2 = auswahl.at(1);
            if (k1.id === k2.id) {
              k1.gefunden = true; k2.gefunden = true;
              fb = "Treffer! Paar gefunden: " + k1.label;
              auswahl = Array.of(); sperre = false;
              setTimeout(render, 450);
            } else {
              fb = "Nicht gleich – merke dir die Klänge!";
              setTimeout(function () {
                k1.offen = false; k2.offen = false;
                auswahl = Array.of(); sperre = false; render();
              }, 1050);
            }
          }
        };
      });
    }
    render();
  }
  // 12.2 Noten- & Tasten-Memory (6 Paare = 12 Karten, Bereich c' bis ais')
  function starteKap12Spiel2() {
    var notenPool = Array.of(
      { id: "c1", name: "c¹", midi: 60, stufe: -2, kreuz: false },
      { id: "d1", name: "d¹", midi: 62, stufe: -1, kreuz: false },
      { id: "e1", name: "e¹", midi: 64, stufe: 0, kreuz: false },
      { id: "fis1", name: "fis¹", midi: 66, stufe: 1, kreuz: true },
      { id: "g1", name: "g¹", midi: 67, stufe: 2, kreuz: false },
      { id: "ais1", name: "ais¹", midi: 70, stufe: 3, kreuz: true }
    );
    var rohKarten = Array.of();
    notenPool.forEach(function (n) {
      rohKarten.push({ id: n.id, art: "note", daten: n, offen: false, gefunden: false });
      rohKarten.push({ id: n.id, art: "taste", daten: n, offen: false, gefunden: false });
    });
    var karten = mischen12(rohKarten);
    var auswahl = Array.of(), sperre = false, fb = "Verbinde jede Note im Violinschlüssel mit ihrer Klaviertaste!";

    function render() {
      var fertig = karten.every(function (k) { return k.gefunden; });
      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.2 Noten- &amp; Tasten-Memory</span><span>Paare: ' + (karten.filter(function (k) { return k.gefunden; }).length / 2) + ' / 6</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 6px 0;">Finde zur Note im Violinschlüssel die passende Klaviertaste!</h2>' +
        '<div class="k12-memgrid">' +
        karten.map(function (k, i) {
          var cls = "k12-mcard" + (k.gefunden ? " done" : (k.offen ? " open" : ""));
          var inhalt = '<span style="font-size:1.6rem;">🎹</span>';
          if (k.offen || k.gefunden) {
            inhalt = k.art === "note" ? baueNotenSvg12(k.daten, 145) : ('<div style="width:100%;">' + baueKlaviaturSvg12(k.daten.midi, 145) + '<div style="font-size:0.85rem;margin-top:3px;">' + k.daten.name + '</div></div>');
          }
          return '<button type="button" class="' + cls + '" data-i="' + i + '">' + inhalt + '</button>';
        }).join("") +
        '</div><div class="k12-fb k12-ok">' + fb + '</div></div></div>';

      if (fertig) {
        setTimeout(function () {
          spieleFanfare12();
          abschliessenSpiel("kap12_2", 120, "12.2 Noten- & Tasten-Profi!", "Alle 6 Noten und Klaviertasten (c¹ bis ais¹) perfekt zugeordnet!");
        }, 700);
        return;
      }

      document.querySelectorAll(".k12-mcard").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          var idx = parseInt(btn.getAttribute("data-i"), 10);
          var karte = karten.at(idx);
          if (karte.offen || karte.gefunden) return;
          karte.offen = true;
          spieleTon12(karte.daten.midi, 0.5, 0.9);
          auswahl.push(karte);
          render();

          if (auswahl.length === 2) {
            sperre = true;
            var k1 = auswahl.at(0), k2 = auswahl.at(1);
            if (k1.id === k2.id && k1.art !== k2.art) {
              k1.gefunden = true; k2.gefunden = true;
              fb = "Perfekt! " + k1.daten.name + " passt zusammen!";
              auswahl = Array.of(); sperre = false;
              setTimeout(render, 450);
            } else {
              fb = "Das passt noch nicht – versuch es nochmal!";
              setTimeout(function () {
                k1.offen = false; k2.offen = false;
                auswahl = Array.of(); sperre = false; render();
              }, 1050);
            }
          }
        };
      });
    }
    render();
  }
  // 12.3 Der Kreuz-Schatz (10 Schatzsuche-Fragen zu # und schwarzen Tasten)
  function starteKap12Spiel3() {
    var pool = Array.of(
      { frage: "Welche Note entsteht, wenn vor einem f¹ ein Kreuz (#) steht?", opt: Array.of("fis¹", "gis¹", "e¹"), ok: "fis¹", midi: 66, note: { stufe: 1, kreuz: true } },
      { frage: "In welche Richtung schiebt das Kreuz (#) einen Ton auf dem Klavier?", opt: Array.of("Einen Halbton nach rechts (höher)", "Einen Halbton nach links (tiefer)", "Eine Oktave nach oben"), ok: "Einen Halbton nach rechts (höher)", midi: 61, note: { stufe: -2, kreuz: true } },
      { frage: "Welche schwarze Taste liegt direkt rechts neben dem c¹?", opt: Array.of("cis¹", "dis¹", "ais¹"), ok: "cis¹", midi: 61, note: { stufe: -2, kreuz: true } },
      { frage: "Welche Note siehst du hier im Violinschlüssel?", opt: Array.of("gis¹", "g¹", "ais¹"), ok: "gis¹", midi: 68, note: { stufe: 2, kreuz: true } },
      { frage: "Welche Note liegt direkt rechts neben dem d¹?", opt: Array.of("dis¹", "cis¹", "fis¹"), ok: "dis¹", midi: 63, note: { stufe: -1, kreuz: true } },
      { frage: "Welche Note liegt direkt rechts neben dem a¹?", opt: Array.of("ais¹", "gis¹", "fis¹"), ok: "ais¹", midi: 70, note: { stufe: 3, kreuz: true } }
    );
    var aufgaben = zieheZehn12(pool), runde = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var q = aufgaben.at(runde);
      var gemischteOpt = mischen12(q.opt);
      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.3 Der Kreuz-Schatz 💎</span><span>Schatztruhe ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 10px 0;">' + q.frage + '</h2>' +
        '<div style="display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;margin:12px 0;">' +
        baueNotenSvg12(q.note, 185) + baueKlaviaturSvg12(q.midi, 230) +
        '</div><div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
        gemischteOpt.map(function (o) { return '<button type="button" class="k12-btn k12-schatz" data-v="' + o + '">' + o + '</button>'; }).join("") +
        '</div><div class="k12-fb ' + (fbOk ? "k12-ok" : "k12-err") + '">' + fb + '</div></div></div>';

      document.querySelectorAll(".k12-schatz").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          if (btn.getAttribute("data-v") === q.ok) {
            sperre = true; spieleTon12(q.midi, 0.65, 0.95);
            fb = "Schatztruhe geöffnet! Richtig: " + q.ok + "!"; fbOk = true; render();
            setTimeout(function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare12();
                abschliessenSpiel("kap12_3", 130, "12.3 Kreuz-Schatz gehoben!", "10 von 10 Schatztruhen geknackt! Du bist ein echter #-Experte!");
              } else render();
            }, 900);
          } else {
            spieleFehler12(); fbOk = false; fb = "Noch verschlossen! Schau auf das # und die markierte Taste!"; render();
          }
        };
      });
    }
    render();
  }
  // 12.4 Rhythmus-Domino (10 Runden: Lege den passenden Domino-Stein an)
  function starteKap12Spiel4() {
    var musterPool = Array.of(
      { muster: Array.of("loli", "da"), text: "lo-li  da" },
      { muster: Array.of("da", "loli"), text: "da  lo-li" },
      { muster: Array.of("loli", "loli"), text: "lo-li  lo-li" },
      { muster: Array.of("bonbon"), text: "bon-bon (2 Schläge)" },
      { muster: Array.of("da", "sch"), text: "da  sch" },
      { muster: Array.of("kaugummi"), text: "kau-gum-mi (3 Schläge)" }
    );
    var aufgaben = zieheZehn12(musterPool), runde = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var ziel = aufgaben.at(runde);
      var falsche = mischen12(musterPool.filter(function (m) { return m.text !== ziel.text; })).slice(0, 2);
      var steine = mischen12(Array.of(ziel).concat(falsche));

      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.4 Rhythmus-Domino</span><span>Stein ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 8px 0;">Lege den passenden Domino-Stein an!</h2>' +
        '<div style="background:#fdf2f8;border:2px dashed #ec4899;border-radius:16px;padding:12px;max-width:360px;margin:10px auto;">' +
        '<div style="font-size:0.9rem;color:#9d174d;font-weight:700;margin-bottom:6px;">Gesuchtes Muster:</div>' +
        baueMiniRhythmusSvg12(ziel.muster, 250) + '</div>' +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
        steine.map(function (st) {
          return '<button type="button" class="k12-btn k12-dom" data-t="' + st.text + '">' + st.text + '</button>';
        }).join("") +
        '</div><div class="k12-fb ' + (fbOk ? "k12-ok" : "k12-err") + '">' + fb + '</div></div></div>';

      document.querySelectorAll(".k12-dom").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          if (btn.getAttribute("data-t") === ziel.text) {
            sperre = true; fb = "Domino-Treffer: " + ziel.text + "!"; fbOk = true; render();
            spieleMuster12(ziel.muster, function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare12();
                abschliessenSpiel("kap12_4", 150, "12.4 Rhythmus-Domino-Meister!", "10 von 10 Domino-Steinen perfekt angelegt!");
              } else render();
            });
          } else {
            spieleFehler12(); fbOk = false; fb = "Dieser Stein passt nicht – zähle die Noten und Pausen genau!"; render();
          }
        };
      });
    }
    render();
  }

  // 12.5 Blitz-Sortierer (10 Runden: Bereich c' bis ais')
  function starteKap12Spiel5() {
    var items = Array.of(
      { label: "fis¹ (#)", kat: "Schwarze Taste (#)", midi: 66 },
      { label: "cis¹ (#)", kat: "Schwarze Taste (#)", midi: 61 },
      { label: "gis¹ (#)", kat: "Schwarze Taste (#)", midi: 68 },
      { label: "ais¹ (#)", kat: "Schwarze Taste (#)", midi: 70 },
      { label: "lo-li (2 Achtel)", kat: "Rhythmus & Pause", midi: 69 },
      { label: "bon-bon (Halbe Note)", kat: "Rhythmus & Pause", midi: 64 },
      { label: "sch (Viertelpause)", kat: "Rhythmus & Pause", midi: 60 },
      { label: "kau-gum-mi (3 Schläge)", kat: "Rhythmus & Pause", midi: 67 },
      { label: "c¹ (Stammton)", kat: "Weisse Taste", midi: 60 },
      { label: "g¹ (Stammton)", kat: "Weisse Taste", midi: 67 },
      { label: "e¹ (Stammton)", kat: "Weisse Taste", midi: 64 },
      { label: "f¹ (Stammton)", kat: "Weisse Taste", midi: 65 }
    );
    var aufgaben = zieheZehn12(items), runde = 0, fb = "", fbOk = true, sperre = false;
    var kategorien = Array.of("Weisse Taste", "Schwarze Taste (#)", "Rhythmus & Pause");

    function render() {
      var aktuell = aufgaben.at(runde);
      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.5 Blitz-Sortierer ⚡</span><span>Karte ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 8px 0;">In welche Kiste gehört diese Karte?</h2>' +
        '<div style="background:#fdf2f8;border:3px solid #ec4899;border-radius:18px;padding:18px 28px;display:inline-block;font-size:1.5rem;font-weight:900;color:#831843;margin:12px 0;">' + aktuell.label + '</div>' +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
        kategorien.map(function (kat) {
          return '<button type="button" class="k12-btn k12-sort" data-k="' + kat + '">' + kat + '</button>';
        }).join("") +
        '</div><div class="k12-fb ' + (fbOk ? "k12-ok" : "k12-err") + '">' + fb + '</div></div></div>';

      document.querySelectorAll(".k12-sort").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          if (btn.getAttribute("data-k") === aktuell.kat) {
            sperre = true; spieleTon12(aktuell.midi, 0.4, 0.9);
            fb = "Blitzschnell richtig einsortiert!"; fbOk = true; render();
            setTimeout(function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare12();
                abschliessenSpiel("kap12_5", 150, "12.5 Blitz-Sortierer-Champion!", "10 von 10 Karten fehlerfrei einsortiert!");
              } else render();
            }, 650);
          } else {
            spieleFehler12(); fbOk = false; fb = "Falsche Kiste – schau nochmal genau auf den Begriff!"; render();
          }
        };
      });
    }
    render();
  }
  // 12.6 Großes Stufe-2-Finale (10 gemischte Meister-Fragen aus der ganzen Stufe 2)
  function starteKap12Spiel6() {
    var finalePool = Array.of(
      { typ: "text", frage: "Wie viele Schläge dauern zwei Achtel (lo-li) zusammen?", opt: Array.of("Genau 1 Schlag", "2 Schläge", "Halber Schlag"), ok: "Genau 1 Schlag", midi: 69 },
      { typ: "note", frage: "Wie heisst diese Note mit Kreuz (#)?", opt: Array.of("fis¹", "cis¹", "gis¹"), ok: "fis¹", midi: 66, note: { stufe: 1, kreuz: true } },
      { typ: "rhythmus", frage: "Wie viele Schläge dauert dieser Rhythmus insgesamt?", opt: Array.of("4 Schläge", "3 Schläge", "5 Schläge"), ok: "4 Schläge", muster: Array.of("loli", "da", "bonbon") },
      { typ: "text", frage: "Was bewirkt ein Kreuz (#) vor einer Note?", opt: Array.of("Es erhöht den Ton um einen Halbton", "Es macht den Ton leiser", "Es verdoppelt die Länge"), ok: "Es erhöht den Ton um einen Halbton", midi: 61 },
      { typ: "note", frage: "Welche Note liegt auf der zweiten Linie von unten (Violinschlüssel)?", opt: Array.of("g¹", "e¹", "a¹"), ok: "g¹", midi: 67, note: { stufe: 2, kreuz: false } },
      { typ: "rhythmus", frage: "Welches Süssigkeiten-Muster siehst du hier?", opt: Array.of("da  lo-li  da", "lo-li  lo-li  da", "bon-bon  da"), ok: "da  lo-li  da", muster: Array.of("da", "loli", "da") },
      { typ: "text", frage: "Wie viele Schläge hält ein kau-gum-mi (punktierte Halbe)?", opt: Array.of("3 Schläge", "2 Schläge", "4 Schläge"), ok: "3 Schläge", midi: 64 },
      { typ: "note", frage: "Welche schwarze Taste ist hier rosa markiert?", opt: Array.of("gis¹", "fis¹", "ais¹"), ok: "gis¹", midi: 68, note: { stufe: 2, kreuz: true } }
    );
    var aufgaben = zieheZehn12(finalePool), runde = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var q = aufgaben.at(runde);
      var gemischt = mischen12(q.opt);
      var extra = "";
      if (q.typ === "note") {
        extra = '<div style="display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0;">' + baueNotenSvg12(q.note, 175) + baueKlaviaturSvg12(q.midi, 215) + '</div>';
      } else if (q.typ === "rhythmus") {
        extra = '<div style="margin:10px 0;">' + baueMiniRhythmusSvg12(q.muster, 280) + '</div>';
      }

      document.getElementById("main-content").innerHTML = holeStyles12() +
        '<div class="k12-wrap"><div class="k12-head"><span class="k12-badge">12.6 Großes Stufe-2-Finale 🏆</span><span>Finale ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k12-card"><h2 style="color:#9d174d;margin:0 0 8px 0;">' + q.frage + '</h2>' + extra +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
        gemischt.map(function (o) { return '<button type="button" class="k12-btn k12-finbtn" data-v="' + o + '">' + o + '</button>'; }).join("") +
        '</div><div class="k12-fb ' + (fbOk ? "k12-ok" : "k12-err") + '">' + fb + '</div></div></div>';

      document.querySelectorAll(".k12-finbtn").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          if (btn.getAttribute("data-v") === q.ok) {
            sperre = true;
            if (q.muster) spieleMuster12(q.muster);
            else spieleTon12(q.midi || 69, 0.55, 0.95);
            fb = "Stufe-2-Meister-Punkt! Richtig: " + q.ok + "!"; fbOk = true; render();
            setTimeout(function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare12();
                abschliessenSpiel("kap12_6", 250, "🏆 Stufe-2-Finale geschafft!", "Herzlichen Glückwunsch! Du hast alle 10 Meisterfragen bestanden und Stufe 2 komplett abgeschlossen!");
              } else render();
            }, 900);
          } else {
            spieleFehler12(); fbOk = false; fb = "Fast! Überlege noch einmal genau und versuch es gleich nochmal!"; render();
          }
        };
      });
    }
    render();
  }

  function zeigeKap12Intro(nr, startFn) {
    var info = KAP12_INTROS[nr];
    if (!info) { startFn(); return; }

    var vorschauHTML = "";
    if (info.typ === "note") {
      vorschauHTML = '<div style="display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0 16px;">' +
        baueNotenSvg12(info.note, 175) + baueKlaviaturSvg12(info.midi, 215) + '</div>';
    } else if (info.typ === "rhythmus") {
      vorschauHTML = '<div style="margin:10px 0 16px;">' + baueMiniRhythmusSvg12(info.muster, 280) + '</div>';
    } else {
      vorschauHTML = '<div style="margin:10px 0 16px;">' +
        '<button type="button" class="btn-ghost" style="margin:4px;" onclick="klavierAudio && klavierAudio.spieleMidi(66, 0.55, 0.9)">🔊 Ton fis¹ anhören</button>' +
        '<button type="button" class="btn-ghost" style="margin:4px;" onclick="klavierAudio && [60,64,67].forEach(function(m){klavierAudio.spieleMidi(m, 0.65, 0.7);})">🔊 C-Dur-Klang anhören</button>' +
      '</div>';
    }

    document.getElementById("main-content").innerHTML = holeStyles12() +
      '<div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">' +
        '<button type="button" class="btn-ghost" onclick="zeigeKapitel(12)">← Zurück zum Kapitel</button>' +
      '</div>' +
      '<div class="k12-wrap">' +
        '<div class="k12-card" style="border-top:6px solid ' + info.farbe + '; border-color:#e2e8f0; padding:26px 22px;">' +
          '<div style="font-size:46px; margin-bottom:6px;">' + info.icon + '</div>' +
          '<h2 style="margin-bottom:10px; color:#0f172a;">' + info.titel + '</h2>' +
          '<p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">' + info.text + '</p>' +
          '<div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">' + info.merksatz + '</div>' +
          vorschauHTML +
          '<button type="button" class="btn-primary" style="background:' + info.farbe + '; font-size:17px; padding:12px 28px;" id="btn-kap12-intro-start">Alles klar, los geht’s! ▶</button>' +
        '</div>' +
      '</div>';

    document.getElementById("btn-kap12-intro-start").onclick = function () { startFn(); };
  }

  window.starteKap12Spiel = function (nr) {
    if (typeof appMusik !== "undefined" && appMusik.stop) appMusik.stop();
    if (nr === 1) zeigeKap12Intro(1, starteKap12Spiel1);
    else if (nr === 2) zeigeKap12Intro(2, starteKap12Spiel2);
    else if (nr === 3) zeigeKap12Intro(3, starteKap12Spiel3);
    else if (nr === 4) zeigeKap12Intro(4, starteKap12Spiel4);
    else if (nr === 5) zeigeKap12Intro(5, starteKap12Spiel5);
    else if (nr === 6) zeigeKap12Intro(6, starteKap12Spiel6);
  };

})();
