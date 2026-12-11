// ============================================================
// KAPITEL 11: Rhythmik - Achtel (lo-li) & Notenwerte
// Pop-Band (Drums, Bass & Gitarre) + Klavier-Beispiele
// ============================================================
(function () {
  var BEAT_MS_11 = 920;
  var SCHLAG_SEK_11 = BEAT_MS_11 / 1000;
  var bandCtx11 = null;

  function holeBandCtx11() {
    if (!bandCtx11) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) bandCtx11 = new AC();
    }
    if (bandCtx11 && bandCtx11.state === "suspended") {
      bandCtx11.resume();
    }
    return bandCtx11;
  }

  function midiZuFreq11(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function spielePopDrum11(typ, delaySek, level) {
    var ctx = holeBandCtx11();
    if (!ctx) return;
    var t0 = ctx.currentTime + (delaySek || 0);
    var vol = level || 1;

    if (typ === "kick") {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165, t0);
      osc.frequency.exponentialRampToValueAtTime(38, t0 + 0.14);
      gain.gain.setValueAtTime(0.42 * vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.23);
    } else if (typ === "snare") {
      var oscS = ctx.createOscillator();
      var gainS = ctx.createGain();
      oscS.type = "triangle";
      oscS.frequency.setValueAtTime(210, t0);
      oscS.frequency.exponentialRampToValueAtTime(95, t0 + 0.09);
      gainS.gain.setValueAtTime(0.24 * vol, t0);
      gainS.gain.exponentialRampToValueAtTime(0.001, t0 + 0.11);
      oscS.connect(gainS);
      gainS.connect(ctx.destination);
      oscS.start(t0);
      oscS.stop(t0 + 0.12);

      var len = Math.floor(ctx.sampleRate * 0.19);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      var noise = ctx.createBufferSource();
      noise.buffer = buf;
      var filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(1100, t0);
      var gainN = ctx.createGain();
      gainN.gain.setValueAtTime(0.26 * vol, t0);
      gainN.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
      noise.connect(filter);
      filter.connect(gainN);
      gainN.connect(ctx.destination);
      noise.start(t0);
    } else {
      var lenH = Math.floor(ctx.sampleRate * (typ === "openhat" ? 0.14 : 0.04));
      var bufH = ctx.createBuffer(1, lenH, ctx.sampleRate);
      var dataH = bufH.getChannelData(0);
      for (var j = 0; j < lenH; j++) dataH[j] = Math.random() * 2 - 1;
      var noiseH = ctx.createBufferSource();
      noiseH.buffer = bufH;
      var filterH = ctx.createBiquadFilter();
      filterH.type = "highpass";
      filterH.frequency.setValueAtTime(8200, t0);
      var gainH = ctx.createGain();
      gainH.gain.setValueAtTime((typ === "openhat" ? 0.11 : 0.085) * vol, t0);
      gainH.gain.exponentialRampToValueAtTime(0.001, t0 + (typ === "openhat" ? 0.13 : 0.038));
      noiseH.connect(filterH);
      filterH.connect(gainH);
      gainH.connect(ctx.destination);
      noiseH.start(t0);
    }
  }

  function spielePopBass11(midi, dauerSek, delaySek) {
    var ctx = holeBandCtx11();
    if (!ctx) return;
    var t0 = ctx.currentTime + (delaySek || 0);
    var osc = ctx.createOscillator();
    var sub = ctx.createOscillator();
    var filter = ctx.createBiquadFilter();
    var gain = ctx.createGain();

    osc.type = "sawtooth";
    sub.type = "sine";
    osc.frequency.setValueAtTime(midiZuFreq11(midi), t0);
    sub.frequency.setValueAtTime(midiZuFreq11(midi), t0);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(780, t0);
    filter.frequency.exponentialRampToValueAtTime(220, t0 + dauerSek);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.28, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dauerSek);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    sub.start(t0);
    osc.stop(t0 + dauerSek + 0.02);
    sub.stop(t0 + dauerSek + 0.02);
  }

  function spielePopGitarre11(midi, dauerSek, delaySek) {
    var ctx = holeBandCtx11();
    if (!ctx) return;
    var t0 = ctx.currentTime + (delaySek || 0);
    var osc = ctx.createOscillator();
    var filter = ctx.createBiquadFilter();
    var gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(midiZuFreq11(midi), t0);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1650, t0);
    filter.Q.setValueAtTime(1.4, t0);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.095, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dauerSek);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dauerSek + 0.02);
  }

  function spieleBandSchlag11(schlagNr) {
    var stufen = Array.of(
      { bass: 36, okt: 48, dreiklang: Array.of(60, 64, 67) },
      { bass: 43, okt: 55, dreiklang: Array.of(59, 62, 67) },
      { bass: 45, okt: 57, dreiklang: Array.of(60, 64, 69) },
      { bass: 41, okt: 53, dreiklang: Array.of(60, 65, 69) }
    );
    var s = stufen.at(schlagNr % 4);
    var halb = SCHLAG_SEK_11 * 0.5;
    var viertel = SCHLAG_SEK_11 * 0.25;

    if (schlagNr % 2 === 0) {
      spielePopDrum11("kick", 0, 1.0);
    } else {
      spielePopDrum11("snare", 0, 1.0);
      spielePopDrum11("kick", halb, 0.85);
    }
    spielePopDrum11("hihat", 0, 0.9);
    spielePopDrum11("hihat", viertel, 0.55);
    spielePopDrum11(schlagNr % 4 === 3 ? "openhat" : "hihat", halb, 0.95);
    spielePopDrum11("hihat", halb + viertel, 0.55);

    spielePopBass11(s.bass, halb * 0.88, 0);
    spielePopBass11(s.okt, halb * 0.78, halb);

    s.dreiklang.forEach(function (m, i) {
      spielePopGitarre11(m, halb * 0.65, halb + i * 0.018);
    });
  }
  function dauerInSchlaegen11(typ) {
    if (typ === "bonbon") return 2;
    if (typ === "kaugummi") return 3;
    if (typ === "gummibaerchen") return 4;
    return 1;
  }

  function spieleKlavierTon11(midi, dauer, vol) {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
      klavierAudio.spieleMidi(midi, dauer || SCHLAG_SEK_11 * 0.96, vol || 0.95);
    }
  }

  function spieleFehler11() {
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) {
      klavierAudio.spieleQuietsch();
    }
  }

  function spieleFanfare11() {
    Array.of(60, 64, 67, 72).forEach(function (m, i) {
      setTimeout(function () { spieleKlavierTon11(m, 0.25, 0.78); }, i * 115);
    });
  }

  function mischen11(liste) {
    var kopie = Array.from(liste);
    var erg = Array.of();
    while (kopie.length > 0) {
      var r = Math.floor(Math.random() * kopie.length);
      erg.push(kopie.splice(r, 1).at(0));
    }
    return erg;
  }

  function zieheZehn11(pool) {
    var erg = Array.of();
    while (erg.length < 10) {
      var block = mischen11(pool);
      if (erg.length > 0 && block.at(0) === erg.at(erg.length - 1)) block.push(block.shift());
      block.forEach(function (item) { if (erg.length < 10) erg.push(item); });
    }
    return erg;
  }

  function schlaegeFuerMuster11(muster) {
    var sum = 0;
    muster.forEach(function (t) { sum += dauerInSchlaegen11(t); });
    return sum;
  }

  function baueRhythmusSvg11(muster, aktivIdx, breite, mitSilben) {
    var w = breite || 560, h = mitSilben ? 136 : 108;
    var gesamt = schlaegeFuerMuster11(muster);
    var padX = 24, schritt = (w - padX * 2) / Math.max(gesamt, 1), onsetOffset = 26, pos = 0;

    var svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;max-width:' + w + 'px;height:auto;background:#fff;border-radius:16px;border:2px solid #fed7aa;display:block;margin:0 auto;">';
    for (var s = 0; s < gesamt; s++) {
      var bx = padX + s * schritt;
      svg += '<rect x="' + (bx + 2) + '" y="8" width="' + (schritt - 4) + '" height="' + (h - 16) + '" rx="10" fill="#fff7ed" stroke="#fed7aa" stroke-width="1.5"/>';
    }
    svg += '<line x1="' + padX + '" y1="68" x2="' + (w - padX) + '" y2="68" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>';

    muster.forEach(function (typ, i) {
      var dauer = dauerInSchlaegen11(typ);
      var nx = padX + pos * schritt + onsetOffset;
      var balkenEndeX = padX + (pos + dauer) * schritt - 8;
      var col = i === aktivIdx ? "#ea580c" : "#1e293b";
      var wort = typ === "loli" ? "lo-li" : (typ === "da" ? "da" : (typ === "bonbon" ? "bon-bon" : (typ === "kaugummi" ? "kau-gum-mi" : (typ === "gummibaerchen" ? "gum-mi-bär-chen" : "sch"))));

      if (typ === "loli") {
        var b1Start = nx;
        var b1Breite = Math.max(16, schritt * 0.5 - 6);
        var b2Start = nx + schritt * 0.5;
        var b2Breite = Math.max(16, balkenEndeX - b2Start);
        svg += '<rect x="' + b1Start + '" y="61" width="' + b1Breite + '" height="14" rx="7" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>';
        svg += '<rect id="k11-holdbar-' + i + '-0" x="' + b1Start + '" y="61" width="0" height="14" rx="7" fill="#22c55e" data-maxw="' + b1Breite + '"/>';
        svg += '<rect x="' + b2Start + '" y="61" width="' + b2Breite + '" height="14" rx="7" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>';
        svg += '<rect id="k11-holdbar-' + i + '-1" x="' + b2Start + '" y="61" width="0" height="14" rx="7" fill="#22c55e" data-maxw="' + b2Breite + '"/>';
      } else if (typ !== "sch") {
        var bStart = nx;
        var bBreite = Math.max(20, balkenEndeX - bStart);
        svg += '<rect x="' + bStart + '" y="61" width="' + bBreite + '" height="14" rx="7" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5"/>';
        svg += '<rect id="k11-holdbar-' + i + '-0" x="' + bStart + '" y="61" width="0" height="14" rx="7" fill="#22c55e" data-maxw="' + bBreite + '"/>';
      }

      if (typ === "da") {
        svg += '<ellipse cx="' + nx + '" cy="68" rx="12" ry="9" transform="rotate(-15 ' + nx + ' 68)" fill="' + col + '"/>';
        svg += '<line x1="' + (nx + 10.5) + '" y1="68" x2="' + (nx + 10.5) + '" y2="22" stroke="' + col + '" stroke-width="3.2"/>';
      } else if (typ === "bonbon" || typ === "kaugummi") {
        svg += '<ellipse cx="' + nx + '" cy="68" rx="12" ry="9" transform="rotate(-15 ' + nx + ' 68)" fill="#fff" stroke="' + col + '" stroke-width="3.2"/>';
        svg += '<line x1="' + (nx + 10.5) + '" y1="68" x2="' + (nx + 10.5) + '" y2="22" stroke="' + col + '" stroke-width="3.2"/>';
        if (typ === "kaugummi") svg += '<circle cx="' + (nx + 19) + '" cy="68" r="3.5" fill="' + col + '"/>';
      } else if (typ === "gummibaerchen") {
        svg += '<ellipse cx="' + nx + '" cy="68" rx="14" ry="9" fill="#fff" stroke="' + col + '" stroke-width="3.4"/>';
      } else if (typ === "loli") {
        var x1 = nx, x2 = nx + schritt * 0.5;
        svg += '<ellipse cx="' + x1 + '" cy="68" rx="11" ry="8.5" transform="rotate(-15 ' + x1 + ' 68)" fill="' + col + '"/>';
        svg += '<ellipse cx="' + x2 + '" cy="68" rx="11" ry="8.5" transform="rotate(-15 ' + x2 + ' 68)" fill="' + col + '"/>';
        svg += '<line x1="' + (x1 + 9.5) + '" y1="68" x2="' + (x1 + 9.5) + '" y2="22" stroke="' + col + '" stroke-width="3"/>';
        svg += '<line x1="' + (x2 + 9.5) + '" y1="68" x2="' + (x2 + 9.5) + '" y2="22" stroke="' + col + '" stroke-width="3"/>';
        svg += '<rect x="' + (x1 + 8) + '" y="20" width="' + (x2 - x1 + 3) + '" height="7" rx="2" fill="' + col + '"/>';
      } else {
        svg += '<path d="M' + (nx - 4) + ' 34 L' + (nx + 5) + ' 46 L' + (nx - 5) + ' 58 L' + (nx + 5) + ' 70 L' + (nx - 2) + ' 84" fill="none" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
      }
      if (mitSilben) {
        if (typ === "loli") {
          svg += '<text x="' + (nx - 10) + '" y="118" text-anchor="start" font-size="14" font-weight="800" fill="' + col + '">lo-</text>';
          svg += '<text x="' + (nx + schritt * 0.5 - 6) + '" y="118" text-anchor="start" font-size="14" font-weight="800" fill="' + col + '">li</text>';
        } else {
          var silbenMap = {
            da: Array.of("da"),
            sch: Array.of("sch"),
            bonbon: Array.of("bon-", "bon"),
            kaugummi: Array.of("kau-", "gum-", "mi"),
            gummibaerchen: Array.of("gum-", "mi-", "bär-", "chen")
          };
          var silben = silbenMap[typ] || Array.of(wort);
          silben.forEach(function (silbe, sIdx) {
            var sx = padX + (pos + sIdx) * schritt + onsetOffset - 10;
            svg += '<text x="' + sx + '" y="118" text-anchor="start" font-size="14" font-weight="800" fill="' + col + '">' + silbe + '</text>';
          });
        }
      }


      pos += dauer;
    });
    svg += '<line id="k11-playhead" x1="' + (padX + onsetOffset) + '" y1="12" x2="' + (padX + onsetOffset) + '" y2="' + (h - 12) + '" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round" style="display:none;"/>';
    return svg + '</svg>';
  }

  function spieleMuster11(muster, onStep, onDone, mitBand) {
    var zeit = 0, gesamtSchlaege = schlaegeFuerMuster11(muster);
    if (mitBand !== false) {
      for (var s = 0; s < gesamtSchlaege; s++) {
        (function (schlag) { setTimeout(function () { spieleBandSchlag11(schlag); }, schlag * BEAT_MS_11); })(s);
      }
    }
    muster.forEach(function (typ, idx) {
      var schlaege = dauerInSchlaegen11(typ);
      setTimeout(function () {
        if (onStep) onStep(idx);
        if (typ === "loli") spieleKlavierTon11(72, SCHLAG_SEK_11 * 0.5 - 0.02, 0.95);
        else if (typ !== "sch") spieleKlavierTon11(typ === "da" ? 67 : 64, schlaege * SCHLAG_SEK_11 - 0.03, 0.95);
      }, zeit);
      if (typ === "loli") setTimeout(function () { spieleKlavierTon11(72, SCHLAG_SEK_11 * 0.5 - 0.02, 0.9); }, zeit + BEAT_MS_11 * 0.5);
      zeit += schlaege * BEAT_MS_11;
    });
    setTimeout(function () { if (onStep) onStep(-1); if (onDone) onDone(); }, zeit + 80);
  }
    const KAP11_INTROS = {
    1: {
      titel: "11.1 Süssigkeiten-Notenwerte: lo-li & da",
      icon: "🍭",
      farbe: "#f97316",
      text: "Zwei <b>Achtelnoten</b> sind oben mit einem Querbalken verbunden und heissen <b>«lo-li»</b>. Sie teilen sich gemeinsam <b>genau 1 Schlag</b> – sind also doppelt so schnell wie ein <b>«da»</b>!",
      merksatz: "💡 <b>Profi-Tipp:</b> Hör dir das Beispiel unten an – auf jeden Schlag der Pop-Band passen zwei schnelle Silben: <b>lo-li</b>!",
      muster: Array.of("da", "loli", "da", "loli")
    },
    2: {
      titel: "11.2 Schläge zusammenzählen",
      icon: "🧮",
      farbe: "#ea580c",
      text: "Beim Zusammenzählen gilt: Ein Paar Achtel (<b>lo-li</b>) zählt zusammen <b>1 Schlag</b> – genau wie <b>da</b> (1) oder <b>sch</b> (1). <b>bon-bon</b> zählt 2 und <b>kau-gum-mi</b> 3 Schläge.",
      merksatz: "💡 <b>Beispiel unten:</b> <b>lo-li</b> (1) + <b>bon-bon</b> (2) + <b>da</b> (1) = <b>4 Schläge</b>!",
      muster: Array.of("loli", "bonbon", "da")
    },
    3: {
      titel: "11.3 Live-Tap-Groove: da & lo-li",
      icon: "🥁",
      farbe: "#d97706",
      text: "Jetzt spielst du selbst zur Pop-Band! Bei <b>da</b> drückst du einmal pro Schlag – bei <b>lo-li</b> tippst du zweimal schnell hintereinander (<b>lo</b> auf den Schlag, <b>li</b> genau dazwischen).",
      merksatz: "💡 <b>Profi-Tipp:</b> Lass dir jeden Groove vorher einmal mit dem Button <i>«Klavier &amp; Pop-Band anhören»</i> vorspielen!",
      muster: Array.of("da", "da", "loli", "da")
    },
    4: {
      titel: "11.4 Live-Tap-Groove: Lange Noten & sch",
      icon: "🎸",
      farbe: "#0284c7",
      text: "Hier kommen ausgehaltene Noten und Pausen dazu: Halte <b>bon-bon</b> (2) und <b>kau-gum-mi</b> (3) gedrückt, bis der grüne Balken voll ist – und lass bei der Pause <b>sch</b> den Finger oben!",
      merksatz: "💡 <b>Achtung:</b> Nicht zu früh loslassen! Erst wenn der grüne Balken ganz am Ende ankommt, den Finger heben.",
      muster: Array.of("loli", "bonbon", "sch")
    },
    5: {
      titel: "11.5 Rhythmus-Entdecker (Hör-Quiz)",
      icon: "👂",
      farbe: "#8b5cf6",
      text: "Das Klavier spielt dir einen Rhythmus vor – und du erkennst ihn im Notenbild wieder! Achte darauf, wo zwei schnelle Achtel (<b>lo-li</b>) stehen und wo ein Ton lange ausgehalten wird.",
      merksatz: "💡 <b>Profi-Tipp:</b> Sprich die Silben beim Zuhören leise mit (z. B. <i>lo-li – kau-gum-mi</i>)!",
      muster: Array.of("loli", "kaugummi")
    },
    6: {
      titel: "11.6 Boss-Challenge: Trommel-Meister",
      icon: "👑",
      farbe: "#e11d48",
      text: "Im grossen Kapitel-Finale wartet ein <b>10-Grooves-Mix</b> zur Pop-Band auf dich: schnelle <b>lo-li</b>-Achtel, ausgehaltene <b>bon-bon</b>-, <b>kau-gum-mi</b>- und <b>gum-mi-bär-chen</b>-Noten sowie <b>sch</b>-Pausen!",
      merksatz: "💡 <b>Boss-Tipp:</b> Zähle die 4 Vorzähl-Klicks ruhig mit – dann startest du exakt auf die 1!",
      muster: Array.of("da", "loli", "sch", "loli")
    }
  };


  function holeStyles11() {
    return "<style>.k11-wrap{max-width:760px;margin:0 auto;padding:14px;text-align:center}.k11-head{display:flex;justify-content:space-between;align-items:center;background:#fff7ed;border:2px solid #f97316;border-radius:16px;padding:10px 16px;margin-bottom:12px}.k11-badge{background:#f97316;color:#fff;font-weight:800;padding:5px 12px;border-radius:999px}.k11-card{background:#fff;border:3px solid #fed7aa;border-radius:22px;padding:20px;box-shadow:0 8px 22px rgba(0,0,0,0.07)}.k11-btn{background:#f97316;color:#fff;border:none;border-radius:14px;padding:11px 20px;font-size:1.05rem;font-weight:700;cursor:pointer;box-shadow:0 4px 0 #c2410c}.k11-btn-sec{background:#ffedd5;color:#9a3412;box-shadow:0 4px 0 #fdba74}.k11-btn:disabled{opacity:0.45;cursor:not-allowed}.k11-tap{background:#ea580c;color:#fff;border:none;border-radius:999px;padding:18px 40px;font-size:1.25rem;font-weight:800;cursor:pointer;box-shadow:0 6px 0 #9a3412;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;}.k11-tap.held{background:#16a34a;transform:translateY(3px);box-shadow:0 3px 0 #15803d}.k11-fb{min-height:28px;font-weight:700;font-size:1.1rem;margin-top:10px}.k11-ok{color:#059669}.k11-err{color:#dc2626}</style>";
  }

  // 11.1 Süssigkeiten-Notenwerte: lo-li & da (4 Lernkarten)
  function starteKap11Spiel1() {
    var karten = Array.of(
      { titel: "Neu: Zwei Achtel = lo-li (1 Schlag)", text: "Zwei schnelle Achtelnoten halten sich oben am Balken fest. Zusammen dauern sie genau 1 Schlag: lo-li!", muster: Array.of("loli", "loli", "loli", "loli") },
      { titel: "lo-li und da im Wechsel", text: "Viertel (da) klingt auf dem Klavier genau 1 vollen Schlag, lo-li teilt sich diesen 1 Schlag in zwei Hälften!", muster: Array.of("da", "loli", "da", "loli") },
      { titel: "lo-li trifft auf bon-bon (2 Schläge)", text: "Erst zweimal schnelles lo-li, dann zeigt der helle Balken auf Höhe der Note, wie bon-bon volle 2 Schläge ausklingt!", muster: Array.of("loli", "loli", "bonbon") },
      { titel: "lo-li und kau-gum-mi (3 Schläge)", text: "Erst lo-li (1 Schlag), dann hält kau-gum-mi den ganzen 3-Schläge-Balken lang durch!", muster: Array.of("loli", "kaugummi") }
    );
    var idx = 0, aktivIdx = -1, gehoert = Array.of(false, false, false, false);

    function render() {
      var k = karten.at(idx), alle = gehoert.every(function (v) { return v; });
      document.getElementById("main-content").innerHTML = holeStyles11() +
        '<div class="k11-wrap"><div class="k11-head"><span class="k11-badge">11.1 Süssigkeiten-Notenwerte: lo-li</span><span>Karte ' + (idx + 1) + ' von 4</span></div>' +
        '<div class="k11-card"><h2 style="color:#9a3412;margin:0 0 8px 0;">' + k.titel + '</h2><p style="color:#4b5563;">' + k.text + '</p>' +
        '<div style="margin:14px 0;">' + baueRhythmusSvg11(k.muster, aktivIdx, 560, true) + '</div>' +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
        '<button id="k11-prev" class="k11-btn k11-btn-sec"' + (idx === 0 ? " disabled" : "") + '>Zurück</button>' +
        '<button id="k11-play" class="k11-btn">Klavier &amp; Pop-Band anhören</button>' +
        (idx < 3 ? '<button id="k11-next" class="k11-btn"' + (!gehoert.at(idx) ? " disabled" : "") + '>Weiter</button>'
                 : '<button id="k11-fin" class="k11-btn"' + (!alle ? " disabled" : "") + '>Fertig!</button>') +
        '</div></div></div>';

      document.getElementById("k11-play").onclick = function () {
        gehoert.splice(idx, 1, true);
        spieleMuster11(k.muster, function (step) { aktivIdx = step; render(); }, null, true);
      };
      if (document.getElementById("k11-prev")) document.getElementById("k11-prev").onclick = function () { idx--; render(); };
      if (document.getElementById("k11-next")) document.getElementById("k11-next").onclick = function () { idx++; render(); };
      if (document.getElementById("k11-fin")) document.getElementById("k11-fin").onclick = function () {
        spieleFanfare11();
        abschliessenSpiel("kap11_1", 100, "11.1 lo-li entdeckt!", "Du kennst jetzt zwei Achtel als lo-li (1 Schlag)!");
      };
    }
    render();
  }

  // 11.2 Schläge zusammenzählen (10 Fragen)
  function starteKap11Spiel2() {
    var pool2 = Array.of(
      Array.of("loli", "da"), Array.of("loli", "loli", "da"), Array.of("loli", "bonbon"), Array.of("da", "loli", "da", "loli"),
      Array.of("loli", "kaugummi"), Array.of("loli", "loli", "sch", "da"), Array.of("bonbon", "loli", "loli", "da"), Array.of("loli", "da", "loli", "bonbon")
    );
    var aufgaben = zieheZehn11(pool2), runde = 0, fb = "", fbOk = true, sperre = false;

    function render() {
      var ziel = aufgaben.at(runde), richtig = schlaegeFuerMuster11(ziel);
      document.getElementById("main-content").innerHTML = holeStyles11() +
        '<div class="k11-wrap"><div class="k11-head"><span class="k11-badge">11.2 Schläge zusammenzählen</span><span>Frage ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k11-card"><h2 style="color:#9a3412;margin:0 0 8px 0;">Wie viele Schläge dauert dieser Rhythmus?</h2>' +
        '<p style="color:#4b5563;">Merke: <strong>lo-li = 1</strong>, <strong>da = 1</strong>, <strong>sch = 1</strong>, <strong>bon-bon = 2</strong>, <strong>kau-gum-mi = 3</strong></p>' +
        '<div style="margin:14px 0;">' + baueRhythmusSvg11(ziel, -1, 560, false) + '</div>' +
        '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
        Array.of(2, 3, 4, 5).map(function (z) { return '<button class="k11-btn k11-ans" data-val="' + z + '">' + z + ' Schläge</button>'; }).join("") +
        '</div><div class="k11-fb ' + (fbOk ? "k11-ok" : "k11-err") + '">' + fb + '</div></div></div>';

      document.querySelectorAll(".k11-ans").forEach(function (btn) {
        btn.onclick = function () {
          if (sperre) return;
          if (parseInt(btn.getAttribute("data-val"), 10) === richtig) {
            sperre = true; fb = "Genau! Das sind " + richtig + " Schläge!"; fbOk = true; render();
            spieleMuster11(ziel, null, function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare11();
                abschliessenSpiel("kap11_2", 120, "11.2 Schlag-Rechner!", "10 von 10! Du rechnest alle Süssigkeiten-Notenwerte blitzschnell zusammen!");
              } else render();
            }, true);
          } else {
            spieleFehler11(); fbOk = false; fb = "Nicht ganz! Ein Paar Achtel (lo-li) zählt zusammen 1 Schlag!"; render();
          }
        };
      });
    }
    render();
  }
  function baueTapZiele11(muster) {
    var t = 0, ziele = Array.of();
    muster.forEach(function (typ, boxIdx) {
      var schlaege = dauerInSchlaegen11(typ);
      if (typ === "loli") {
        ziele.push({ zeit: t, dauerMs: BEAT_MS_11 * 0.5, schlaege: 0.5, barId: boxIdx + "-0", wort: "lo", midi: 72, klangSek: SCHLAG_SEK_11 * 0.5 - 0.02 });
        ziele.push({ zeit: t + BEAT_MS_11 * 0.5, dauerMs: BEAT_MS_11 * 0.5, schlaege: 0.5, barId: boxIdx + "-1", wort: "li", midi: 72, klangSek: SCHLAG_SEK_11 * 0.5 - 0.02 });
      } else if (typ !== "sch") {
        var name = typ === "da" ? "da" : (typ === "bonbon" ? "bon-bon" : (typ === "kaugummi" ? "kau-gum-mi" : "gum-mi-bär-chen"));
        ziele.push({ zeit: t, dauerMs: schlaege * BEAT_MS_11, schlaege: schlaege, barId: boxIdx + "-0", wort: name, midi: typ === "da" ? 67 : 64, klangSek: schlaege * SCHLAG_SEK_11 - 0.03 });
      }
      t += schlaege * BEAT_MS_11;
    });
    return { ziele: ziele, gesamtMs: t };
  }

  function starteLiveTapRunde11(config) {
    var aufgaben = zieheZehn11(config.pool);
    var runde = 0, laeuft = false, zaehlerText = "Bereit?", fb = "", fbOk = true;
    var startZeit = 0, treffer = Array.of(), falschTaps = 0, timers = Array.of();
    var animId = null, aktivesHalten = null, halteStart = 0, zuKurzMsg = "";

    function stopTimers() {
      timers.forEach(function (id) { clearTimeout(id); });
      timers = Array.of();
      if (animId) { cancelAnimationFrame(animId); animId = null; }
    }

    function setzeStatus(msg, ok) {
      fb = msg; fbOk = ok;
      var el = document.getElementById("k11-fb");
      if (el) { el.textContent = msg; el.className = "k11-fb " + (ok ? "k11-ok" : "k11-err"); }
    }

    function fuelleNotenBalken(barId, anteil) {
      var bar = document.getElementById("k11-holdbar-" + barId);
      if (bar) {
        var maxW = parseFloat(bar.getAttribute("data-maxw") || "0");
        bar.setAttribute("width", Math.max(0, Math.min(1, anteil)) * maxW);
      }
    }

    function drueckeDown() {
      var pad = document.getElementById("k11-tappad");
      if (pad) pad.classList.add("held");
      if (!laeuft || startZeit === 0) { spieleKlavierTon11(67, SCHLAG_SEK_11 * 0.96, 0.85); return; }

      var diff = Date.now() - startZeit;
      var plan = baueTapZiele11(aufgaben.at(runde));
      var besterIdx = -1, minAbstand = 9999;
      plan.ziele.forEach(function (z, idx) {
        if (treffer.indexOf(idx) === -1) {
          var d = Math.abs(diff - z.zeit);
          var toleranz = z.zeit === 0 ? 380 : 320;
          if (d <= toleranz && d < minAbstand) { minAbstand = d; besterIdx = idx; }
        }
      });

      if (besterIdx !== -1) {

        var tz = plan.ziele.at(besterIdx);
        spieleKlavierTon11(tz.midi, tz.klangSek, 0.96);
        aktivesHalten = { idx: besterIdx, ziel: tz };
        halteStart = Date.now();
        if (tz.schlaege > 1) {
          setzeStatus("Halt " + tz.wort + " gedrückt – der grüne Balken läuft mit!", true);
        } else {
          treffer.push(besterIdx);
          setzeStatus("Treffer (" + tz.wort + ")!", true);
        }
      } else {
        falschTaps++; spieleFehler11();
        setzeStatus("Daneben – achte auf die grüne Linie und die Pausen!", false);
      }
    }

    function lasseLos() {
      var pad = document.getElementById("k11-tappad");
      if (pad) pad.classList.remove("held");
      if (!aktivesHalten) return;

      var anteil = (Date.now() - halteStart) / aktivesHalten.ziel.dauerMs;
      fuelleNotenBalken(aktivesHalten.ziel.barId, Math.min(1, anteil));

      if (aktivesHalten.ziel.schlaege > 1) {
        if (anteil >= 0.68) {
          treffer.push(aktivesHalten.idx);
          fuelleNotenBalken(aktivesHalten.ziel.barId, 1);
          setzeStatus("Super ausgehalten (" + aktivesHalten.ziel.wort + ")!", true);
        } else {
          falschTaps++; spieleFehler11();
          zuKurzMsg = aktivesHalten.ziel.wort + " zu früh losgelassen – lass den grünen Balken bis ans Ende laufen!";
          setzeStatus(zuKurzMsg, false);
        }
      }
      aktivesHalten = null;
    }
    function render() {
      var muster = aufgaben.at(runde);
      document.getElementById("main-content").innerHTML = holeStyles11() +
        '<div class="k11-wrap"><div class="k11-head"><span class="k11-badge">' + config.badge + '</span><span>Groove ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k11-card"><h2 style="color:#9a3412;margin:0 0 8px 0;">' + config.titel + '</h2>' +
        '<div style="background:#fff7ed;border:1.5px solid #fdba74;border-radius:14px;padding:10px 14px;margin:0 auto 10px auto;max-width:580px;text-align:left;font-size:0.95rem;color:#7c2d12;line-height:1.45;">' +
        '<strong>So geht’s:</strong><br>1. Klicke auf <strong>Groove starten!</strong> – nach 4 Vorzähl-Klicks groovt die <strong>Pop-Band</strong> und die <strong>grüne Linie</strong> läuft über die Noten.<br>' +
        '2. Spiele dazu das <strong>Klavier</strong> mit der <strong>Leertaste</strong> (oder dem <strong>TAP!</strong>-Knopf).<br>' +
        '3. <strong>Heller Dauer-Balken:</strong> Solange du gedrückt hältst, läuft der <strong>grüne Teil</strong> im hellen Balken mit – halte ihn bei langen Noten bis ganz ans Ende!</div>' +
        '<div id="k11-count" style="font-size:1.3rem;font-weight:900;color:#ea580c;min-height:30px;margin:6px 0;">' + zaehlerText + '</div>' +
        '<div style="margin:10px auto;">' + baueRhythmusSvg11(muster, -1, 560, true) + '</div>' +
        '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:14px;">' +
        '<button id="k11-demo" type="button" class="k11-btn k11-btn-sec"' + (laeuft ? " disabled" : "") + '>Klavier &amp; Pop-Band anhören</button>' +
        '<button id="k11-go" type="button" class="k11-btn"' + (laeuft ? " disabled" : "") + '>Groove starten!</button></div>' +
        '<div style="margin-top:14px;"><div id="k11-tappad" role="button" tabindex="0" class="k11-tap" style="display:inline-block;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;">KLAVIER TAP &amp; HALTEN! (Leertaste)</div></div>' +
        '<div id="k11-fb" class="k11-fb ' + (fbOk ? "k11-ok" : "k11-err") + '">' + fb + '</div></div></div>';

      document.getElementById("k11-demo").onclick = function () { this.blur(); if (!laeuft) spieleMuster11(muster, null, null, true); };
      document.getElementById("k11-go").onclick = function () { this.blur(); if (!laeuft) starteGroove(muster); };

      var pad = document.getElementById("k11-tappad");
      var padIstUnten = false;
      var padDown = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (padIstUnten) return;
        padIstUnten = true;
        drueckeDown();
      };
      var padUp = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (!padIstUnten) return;
        padIstUnten = false;
        lasseLos();
      };

      pad.addEventListener("touchstart", padDown, { passive: false });
      pad.addEventListener("touchend", padUp, { passive: false });
      pad.addEventListener("touchcancel", padUp, { passive: false });
      pad.addEventListener("pointerdown", padDown);
      pad.addEventListener("pointerup", padUp);
      pad.addEventListener("pointercancel", padUp);
      pad.addEventListener("pointerleave", padUp);
    }



    window.onkeydown = function (e) {
      if ((e.code === "Space" || e.key === " ") && document.getElementById("k11-tappad")) { e.preventDefault(); if (!e.repeat) drueckeDown(); }
    };
    window.onkeyup = function (e) {
      if ((e.code === "Space" || e.key === " ") && document.getElementById("k11-tappad")) { e.preventDefault(); lasseLos(); }
    };

    function starteGroove(muster) {
      stopTimers(); laeuft = true; treffer = Array.of(); falschTaps = 0; startZeit = 0; fb = ""; aktivesHalten = null; zuKurzMsg = "";
      var plan = baueTapZiele11(muster), gesamtSchlaege = schlaegeFuerMuster11(muster);

      Array.of(1, 2, 3, 4).forEach(function (nr, i) {
        timers.push(setTimeout(function () {
          zaehlerText = "Vorzählen: " + nr + " ..."; spielePopDrum11("hihat", 0, 1); spieleKlavierTon11(nr === 1 ? 79 : 74, 0.12, 0.55);
          var cEl = document.getElementById("k11-count"); if (cEl) cEl.textContent = zaehlerText;
        }, i * BEAT_MS_11));
      });

      var losMs = 4 * BEAT_MS_11;
      startZeit = Date.now() + losMs;
      timers.push(setTimeout(function () {
        startZeit = Math.min(startZeit, Date.now()); zaehlerText = "JETZT SPIELEN & AUSHALTEN!";

        var cEl = document.getElementById("k11-count"); if (cEl) cEl.textContent = zaehlerText;
        for (var s = 0; s < gesamtSchlaege; s++) {
          (function (schlag) { timers.push(setTimeout(function () { spieleBandSchlag11(schlag); }, schlag * BEAT_MS_11)); })(s);
        }
        var playhead = document.getElementById("k11-playhead");
        if (playhead) playhead.style.display = "block";
        function tickPlayhead() {
          if (!laeuft || startZeit === 0) return;
          var p = Math.min(1, (Date.now() - startZeit) / plan.gesamtMs);
          var x = 50 + p * 478;
          if (playhead) { playhead.setAttribute("x1", x.toFixed(1)); playhead.setAttribute("x2", x.toFixed(1)); }
          if (aktivesHalten) {
            fuelleNotenBalken(aktivesHalten.ziel.barId, (Date.now() - halteStart) / aktivesHalten.ziel.dauerMs);
          }
          if (p < 1) animId = requestAnimationFrame(tickPlayhead);
        }
        animId = requestAnimationFrame(tickPlayhead);
      }, losMs));

      timers.push(setTimeout(function () {
        if (aktivesHalten) lasseLos();
        laeuft = false; startZeit = 0; zaehlerText = "Fertig!";
        if (treffer.length === plan.ziele.length && falschTaps === 0) {
          fb = "Perfekter Pop-Groove! Alle " + plan.ziele.length + " Töne im Takt ausgehalten!"; fbOk = true; render();
          timers.push(setTimeout(function () {
            runde++; fb = ""; zaehlerText = "Bereit?";
            if (runde >= 10) {
              window.onkeydown = null; window.onkeyup = null; spieleFanfare11();
              abschliessenSpiel(config.id, config.punkte, config.winTitel, config.winText);
            } else render();
          }, 1100));
        } else {
          spieleFehler11(); fbOk = false;
          fb = zuKurzMsg || ("Getroffen: " + treffer.length + " von " + plan.ziele.length + " (Fehler: " + falschTaps + "). Gleich nochmal!");
          render();
        }
      }, losMs + plan.gesamtMs + 340));
    }
    render();
  }

  function starteKap11Spiel3() {
    starteLiveTapRunde11({
      id: "kap11_3", badge: "11.3 Live-Tap-Groove: da & lo-li",
      titel: "Spiele da und die schnellen lo-li-Achtel auf dem Klavier zur Pop-Band!",
      punkte: 130, winTitel: "11.3 Pop-Groove-Meister!", winText: "10 von 10 Pop-Grooves mit da und lo-li perfekt gespielt!",
      pool: Array.of(Array.of("da", "da", "loli", "da"), Array.of("loli", "da", "loli", "da"), Array.of("da", "loli", "loli", "da"), Array.of("loli", "loli", "da", "da"), Array.of("da", "da", "loli", "loli"))
    });
  }
  // 11.4 Live-Tap-Groove: lo-li, bon-bon, kau-gum-mi & sch (10 Grooves)
  function starteKap11Spiel4() {
    starteLiveTapRunde11({
      id: "kap11_4", badge: "11.4 Live-Tap-Groove: Lange Noten & sch",
      titel: "Halte bon-bon & kau-gum-mi auf dem Klavier aus und bleib bei sch still!",
      punkte: 150, winTitel: "11.4 Pop-Takt-Profi!", winText: "10 von 10 Pop-Grooves mit lo-li, ausgehaltenen Noten und sch gemeistert!",
      pool: Array.of(Array.of("loli", "da", "bonbon"), Array.of("bonbon", "loli", "da"), Array.of("loli", "kaugummi"), Array.of("da", "loli", "sch", "da"), Array.of("gummibaerchen"))
    });
  }

  // 11.5 Rhythmus-Entdecker: Höraufgaben (10 gemischte Höraufgaben – Klavier solo)
  function starteKap11Spiel5() {
    var musterPool = Array.of(
      Array.of("loli", "da", "loli", "da"),
      Array.of("da", "loli", "bonbon"),
      Array.of("loli", "kaugummi"),
      Array.of("bonbon", "loli", "loli"),
      Array.of("loli", "sch", "da", "loli")
    );
    var aufgaben = zieheZehn11(musterPool), runde = 0, fb = "", fbOk = true, sperre = false;

   var letztePos = -1;
    function baueOptionen(ziel) {
      var andere = mischen11(musterPool.filter(function (m) { return m.join("") !== ziel.join(""); })).slice(0, 2);
      var gemischt = mischen11(Array.of(ziel).concat(andere));
      var pos = gemischt.findIndex(function (m) { return m.join("") === ziel.join(""); });
      if (pos === letztePos) {
        var neuPos = (pos + 1) % 3;
        var tmp = gemischt[neuPos];
        gemischt[neuPos] = gemischt[pos];
        gemischt[pos] = tmp;
        pos = neuPos;
      }
      letztePos = pos;
      return gemischt;
    }
    var optionen = baueOptionen(aufgaben.at(0));

    function render() {
      var ziel = aufgaben.at(runde);
      document.getElementById("main-content").innerHTML = holeStyles11() +
        '<div class="k11-wrap"><div class="k11-head"><span class="k11-badge">11.5 Rhythmus-Entdecker</span><span>Hör-Frage ' + (runde + 1) + ' von 10</span></div>' +
        '<div class="k11-card"><h2 style="color:#9a3412;margin:0 0 8px 0;">Höre genau hin: Welches Süssigkeiten-Muster spielt das Klavier?</h2>' +
        '<button id="k11-boss-play" class="k11-btn" style="margin-bottom:14px;">Klavier-Rhythmus anhören</button>' +
        '<div style="display:grid;gap:10px;">' +
        optionen.map(function (opt, idx) {
          return '<div class="k11-boss-opt" data-idx="' + idx + '" style="cursor:pointer;">' + baueRhythmusSvg11(opt, -1, 520, false) + '</div>';
        }).join("") +
        '</div><div class="k11-fb ' + (fbOk ? "k11-ok" : "k11-err") + '">' + fb + '</div></div></div>';

      document.getElementById("k11-boss-play").onclick = function () { spieleMuster11(ziel, null, null, false); };
      document.querySelectorAll(".k11-boss-opt").forEach(function (el) {
        el.onclick = function () {
          if (sperre) return;
          var wahl = optionen.at(parseInt(el.getAttribute("data-idx"), 10));
          if (wahl.join("") === ziel.join("")) {
            sperre = true; fb = "Volltreffer! Perfekt rausgehört!"; fbOk = true; render();
            setTimeout(function () {
              runde++; sperre = false; fb = "";
              if (runde >= 10) {
                spieleFanfare11();
                abschliessenSpiel("kap11_5", 150, "11.5 Rhythmus-Entdecker!", "10 von 10! Du hörst jedes Süssigkeiten-Muster sofort heraus!");
              } else { optionen = baueOptionen(aufgaben.at(runde)); render(); spieleMuster11(aufgaben.at(runde), null, null, false); }
            }, 900);
          } else {
            spieleFehler11(); fbOk = false;
            fb = "Fast! Achte genau auf das schnelle lo-li, die ausgehaltenen Klavier-Noten und ob eine sch-Pause dabei ist."; render();
          }
        };
      });
    }
    render();
    setTimeout(function () { spieleMuster11(aufgaben.at(0), null, null, false); }, 300);
  }

  // 11.6 Trommel-Meister: Boss-Challenge zur Pop-Band (10 gemischte Live-Tap-Grooves)
  function starteKap11Spiel6() {
    starteLiveTapRunde11({
      id: "kap11_6", badge: "11.6 Trommel-Meister (Boss-Challenge)",
      titel: "Meistere alle Süssigkeiten-Rhythmen live zur Pop-Band!",
      punkte: 200, winTitel: "11.6 Trommel-Meister!", winText: "10 von 10 Boss-Grooves gemeistert! Du bist ein echter Pop-Rhythmus-Profi!",
      pool: Array.of(
        Array.of("loli", "da", "loli", "da"),
        Array.of("loli", "loli", "bonbon"),
        Array.of("loli", "kaugummi"),
        Array.of("bonbon", "loli", "sch"),
        Array.of("da", "loli", "sch", "loli"),
        Array.of("gummibaerchen")
      )
    });
  }

  function zeigeKap11Intro(nr, startFn) {
    var info = KAP11_INTROS[nr];
    if (!info) { startFn(); return; }

    document.getElementById("main-content").innerHTML = holeStyles11() +
      '<div style="max-width:760px; margin:0 auto; padding:14px 14px 0;">' +
        '<button type="button" class="btn-ghost" onclick="zeigeKapitel(11)">← Zurück zum Kapitel</button>' +
      '</div>' +
      '<div class="k11-wrap">' +
        '<div class="k11-card" style="border-top:6px solid ' + info.farbe + '; border-color:#e2e8f0; padding:26px 22px;">' +
          '<div style="font-size:46px; margin-bottom:6px;">' + info.icon + '</div>' +
          '<h2 style="margin-bottom:10px; color:#0f172a;">' + info.titel + '</h2>' +
          '<p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">' + info.text + '</p>' +
          '<div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">' + info.merksatz + '</div>' +
          '<div style="margin:10px auto 12px;">' + baueRhythmusSvg11(info.muster, -1, 520, true) + '</div>' +
          '<div style="margin-bottom:16px;">' +
            '<button type="button" class="btn-ghost" id="btn-kap11-intro-hear">🔊 Beispiel mit Pop-Band anhören</button>' +
          '</div>' +
          '<button type="button" class="btn-primary" style="background:' + info.farbe + '; font-size:17px; padding:12px 28px;" id="btn-kap11-intro-start">Alles klar, los geht’s! ▶</button>' +
        '</div>' +
      '</div>';

    document.getElementById("btn-kap11-intro-hear").onclick = function () { spieleMuster11(info.muster, null, null, true); };
    document.getElementById("btn-kap11-intro-start").onclick = function () { startFn(); };
  }

  window.starteKap11Spiel = function (nr) {
    if (typeof appMusik !== "undefined" && appMusik.stop) appMusik.stop();
    window.onkeydown = null;
    window.onkeyup = null;
    if (nr === 1) zeigeKap11Intro(1, starteKap11Spiel1);
    else if (nr === 2) zeigeKap11Intro(2, starteKap11Spiel2);
    else if (nr === 3) zeigeKap11Intro(3, starteKap11Spiel3);
    else if (nr === 4) zeigeKap11Intro(4, starteKap11Spiel4);
    else if (nr === 5) zeigeKap11Intro(5, starteKap11Spiel5);
    else if (nr === 6) zeigeKap11Intro(6, starteKap11Spiel6);
  };

})();
