// =========================================================
// KAPITEL 38: Die grosse Fuchs-Fährtenjagd – Stufe-6-Finale
// =========================================================

function spieleKap38Ton(midis, alsAkkord = false) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  midis.forEach((midi, idx) => {
    const t0 = ctx.currentTime + 0.02 + (alsAkkord ? 0 : idx * 0.24);
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.48);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.5);
  });
}
const KAP38_INTROS = {
  1: {
    titel: "38.1 Etappe 1: Leitton- & Gleitton-Radar (♯ & ♭)",
    icon: "🎯",
    farbe: "#ea580c",
    text: "Auftakt zur grossen Fuchs-Fährtenjagd! Bei <b>Kreuz-Tonarten (♯)</b> ist jedes neu dazukommende Kreuz der <b>Leitton (7. Ton)</b>, der einen Halbton nach oben zieht – bei <b>Be-Tonarten (♭)</b> ist jedes neue Be der <b>Gleitton (4. Ton)</b>, der weich nach unten gleitet.",
    merksatz: "💡 <b>Radar-Formel:</b> <b>♯</b> = Leitton (7. Ton, führt hoch) • <b>♭</b> = Gleitton (4. Ton, gleitet runter)!",
    klangText: "🔊 Leitton-Schritt (cis’ → d’) anhören",
    midis: Array.of(61, 62),
    alsAkkord: false
  },
  2: {
    titel: "38.2 Etappe 2: Kreuz- & Be-Spuren (Vorzeichen-Merksätze)",
    icon: "♯",
    farbe: "#0284c7",
    text: "Jetzt prüfst du beide Merksprüche der Stufe 6: Mit <b>«Geh Du Alter Esel Hole Fische»</b> zählst du die <b>Kreuze (♯)</b> ab – mit <b>«Frida, Berta, Esther assen Dessert gestern»</b> zählst du die <b>Bes (♭)</b> ab!",
    merksatz: "💡 <b>Blitz-Check:</b> <b>D-Dur</b> = 2♯ (fis, cis) · <b>A-Dur</b> = 3♯ (fis, cis, gis) · <b>B-Dur</b> = 2♭ (b, es) · <b>Es-Dur</b> = 3♭ (b, es, as)!",
    klangText: "🔊 A-Dur-Dreiklang (3 Kreuze) anhören",
    midis: Array.of(69, 73, 76),
    alsAkkord: true
  },
  3: {
    titel: "38.3 Etappe 3: Quintenzirkel-Kompass-Sprint",
    icon: "🧭",
    farbe: "#2563eb",
    text: "Navigiere sicher über den <b>Quintenzirkel</b>: Ganz oben auf <b>12 Uhr</b> steht <b>C-Dur (0 Vorzeichen)</b>, rechts im Uhrzeigersinn wachsen die <b>Kreuze (♯)</b>, links gegen den Uhrzeigersinn die <b>Bes (♭)</b> – jeweils im Abstand einer <b>Quinte (5 Stammtöne)</b>!",
    merksatz: "💡 <b>Kompass-Merkhilfe:</b> 12 Uhr = C-Dur (0) · Rechts ↻ = ♯ · Links ↺ = ♭!",
    klangText: "🔊 Quintensprung (c’ → g’) anhören",
    midis: Array.of(60, 67),
    alsAkkord: false
  },
  4: {
    titel: "38.4 Etappe 4: Dur- & Moll-Parallelen-Check",
    icon: "🎭",
    farbe: "#7c3aed",
    text: "Jede Dur-Tonart hat eine <b>Moll-Schwester (Parallele)</b> mit <b>genau denselben Vorzeichen</b>! Geh vom Dur-Grundton immer <b>3 Halbtonschritte abwärts</b>, um sofort den Grundton der parallelen Moll-Tonart zu finden.",
    merksatz: "💡 <b>Wichtigste Paare:</b> <b>C-Dur ↔ a-Moll</b> (0) • <b>G-Dur ↔ e-Moll</b> (1♯) • <b>F-Dur ↔ d-Moll</b> (1♭)!",
    klangText: "🔊 e-Moll-Dreiklang (Parallele zu G-Dur) anhören",
    midis: Array.of(64, 67, 71),
    alsAkkord: true
  },
  5: {
    titel: "38.5 Etappe 5: Achtel-Gruppen-Challenge (8 Achtel im 4/4-Takt)",
    icon: "🥁",
    farbe: "#db2777",
    text: "Im <b>4/4-Takt</b> passen genau <b>8 Achtelnoten</b>, die sich zu spannenden Grooves wie <b>3 + 3 + 2</b>, <b>1 + 2 + 2 + 3</b> oder <b>3 + 2 + 1 + 2</b> bündeln lassen – betont wird dabei immer die <b>«1» jeder Gruppe</b>!",
    merksatz: "💡 <b>Summen-Check:</b> Egal wie die Gruppen geschnitten sind – zusammen ergeben sie im 4/4-Takt immer <b>8 Achtel</b>!",
    klangText: "🔊 C-Dur-Oktave (c’ – c’’) anhören",
    midis: Array.of(60, 72),
    alsAkkord: false
  },
  6: {
    titel: "38.6 Fuchs-Meisterprüfung: Stufe-6-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Das grosse Finale der gesamten <b>Stufe 6</b>! Bestehe alle <b>6 Meisterfragen</b> quer durch Vorzeichen, Leitton/Gleitton, Moll-Parallelen und Achtel-Gruppen mit deinen <b>3 Herzen ❤️❤️❤️</b> und hol dir die goldene Fuchs-Krone! 🦊👑",
    merksatz: "💡 <b>Fuchs-Motto:</b> Ruhig lesen, Merksprüche im Kopf durchgehen und sicher einloggen!",
    klangText: "🔊 Sieger-Akkord (C-Dur) anhören",
    midis: Array.of(60, 64, 67, 72),
    alsAkkord: true
  }
};

function zeigeKap38Intro(nr, startFn) {
  const info = KAP38_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(38)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap38-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fff7ed; border:2px solid #fed7aa; border-radius:14px; padding:12px 16px; font-size:14px; color:#7c2d12; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap38-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap38-intro-sound").onclick = () => spieleKap38Ton(info.midis, info.alsAkkord);
  document.getElementById("btn-kap38-intro-start").onclick = () => startFn();
}

// 38.1 Leitton- & Gleitton-Radar (ohne Intervalle!)
function starteKap38Sprung(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(1, () => starteKap38Sprung(true)); return; }
  const aufgaben = Array.of(
    {
      tonartCode: "D",
      frage: "Radar 1: Bei Kreuz-Tonarten ist das neue ♯ immer der Leitton (7. Ton). Welches neue Kreuz kommt bei D-Dur dazu?",
      opt: Array.of("gis", "cis (1 Halbton unter d)", "fis", "dis"),
      richtig: 1,
      midis: Array.of(61, 62)
    },
    {
      tonartCode: "A",
      frage: "Radar 2: Welches neue Kreuz (7. Ton) kommt bei A-Dur als 3. Vorzeichen dazu?",
      opt: Array.of("gis (1 Halbton unter a)", "cis", "dis", "ais"),
      richtig: 0,
      midis: Array.of(68, 69)
    },
    {
      tonartCode: "B",
      frage: "Radar 3: Bei Be-Tonarten ist das neue ♭ immer der Gleitton (4. Ton). Welches neue Be kommt bei B-Dur dazu?",
      opt: Array.of("b", "as", "es (4. Ton von B)", "des"),
      richtig: 2,
      midis: Array.of(65, 63)
    },
    {
      tonartCode: "Es",
      frage: "Radar 4: Welches neue Be (4. Ton) kommt bei Es-Dur als 3. Vorzeichen nach dem Violinschlüssel dazu?",
      opt: Array.of("es", "b", "des", "as (4. Ton von Es)"),
      richtig: 3,
      midis: Array.of(70, 68)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_1", 150, "Leitton- & Gleitton-Radar gemeistert! 🎯🦊", "Du findest jedes neue Kreuz (7. Ton) und jedes neue Be (4. Ton) sofort!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.1 Leitton- &amp; Gleitton-Radar</span><span>Etappe ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="max-width:440px; margin:8px auto;"><div id="kap38-1-svg"></div></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap38Ton(Array.of(${akt.midis.join(",")}))">🔊 Leitton / Gleitton anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "♯ = Leitton (7. Ton, führt hoch) · ♭ = Gleitton (4. Ton, gleitet runter)"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof renderNotenSystem === "function") {
      renderNotenSystem("kap38-1-svg", { schluessel: "violin", tonart: akt.tonartCode, noten: Array.of() });
    }
  };

  window.checkKap38_1 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap38Ton(akt.midis);
      idx++;
      render("Radar-Treffer! 🎯✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Denk an 7. Ton (Leitton bei ♯) und 4. Ton (Gleitton bei ♭)! ❌");
    }
  };
  render();
}
// 38.2 Kreuz- & Be-Spuren (Geh Du Alter... & Frida, Berta, Esther...)
function starteKap38Vorzeichen(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(2, () => starteKap38Vorzeichen(true)); return; }
  const aufgaben = Array.of(
    {
      tonartCode: "D",
      frage: "Spur 1: «Geh Du Alter Esel Hole Fische» – welche 2 Vorzeichen stehen bei D-Dur nach dem Violinschlüssel?",
      opt: Array.of("fis und cis (Leitton cis = 7. Ton)", "b und es", "cis und gis", "fis und gis"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      tonartCode: "A",
      frage: "Spur 2: Welche Dur-Tonart hat 3 Kreuze («Geh Du Alter» = fis, cis, gis) nach dem Violinschlüssel?",
      opt: Array.of("D-Dur", "G-Dur", "A-Dur", "Es-Dur"),
      richtig: 2,
      midis: Array.of(69, 73, 76)
    },
    {
      tonartCode: "B",
      frage: "Spur 3: «Frida, Berta, Esther assen Dessert gestern» – welche 2 Vorzeichen stehen bei B-Dur nach dem Violinschlüssel?",
      opt: Array.of("fis und cis", "b und es (Gleitton es = 4. Ton)", "es und as", "b und as"),
      richtig: 1,
      midis: Array.of(58, 62, 65)
    },
    {
      tonartCode: "Es",
      frage: "Spur 4: Welche Dur-Tonart hat 3 Bes («Frida, Berta, Esther» = b, es, as) nach dem Violinschlüssel?",
      opt: Array.of("B-Dur", "F-Dur", "A-Dur", "Es-Dur"),
      richtig: 3,
      midis: Array.of(63, 67, 70)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_2", 160, "Spurenleser:in der Vorzeichen! ♯♭🦊", "Du beherrschst beide Merksätze sowie Leitton- und Gleitton-Regel!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.2 Kreuz- &amp; Be-Spuren</span><span>Spur ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="max-width:440px; margin:8px auto;"><div id="kap38-2-svg"></div></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "♯ = Leitton (7. Ton) · ♭ = Gleitton (4. Ton)"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof renderNotenSystem === "function") {
      renderNotenSystem("kap38-2-svg", { schluessel: "violin", tonart: akt.tonartCode, noten: Array.of() });
    }
  };

  window.checkKap38_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap38Ton(akt.midis, true);
      idx++;
      render("Spur geknackt! ♯♭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Wörter im passenden Merkspruch! ❌");
    }
  };
  render();
}
// 38.3 Quintenzirkel-Kompass-Sprint (mit rundem Quintenzirkel!)
function starteKap38Kompass(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(3, () => starteKap38Kompass(true)); return; }
  const aufgaben = Array.of(
    {
      aktiv: "C",
      frage: "Kompass 1: Welche Tonart steht ganz oben auf 12 Uhr mit 0 Vorzeichen?",
      opt: Array.of("G-Dur", "C-Dur", "F-Dur", "D-Dur"),
      richtig: 1,
      midis: Array.of(60, 64, 67)
    },
    {
      aktiv: "D",
      frage: "Kompass 2: Auf welcher Seite des Quintenzirkels liegen die Kreuz-Tonarten (G, D, A...)?",
      opt: Array.of("Rechts (im Uhrzeigersinn)", "Links (gegen den Uhrzeigersinn)", "Nur unten auf 6 Uhr", "Gar nicht"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      aktiv: "B",
      frage: "Kompass 3: Auf welcher Seite des Quintenzirkels liegen die Be-Tonarten (F, B, Es...)?",
      opt: Array.of("Rechts (im Uhrzeigersinn)", "Links (gegen den Uhrzeigersinn)", "Oben auf 12 Uhr", "Diagonal"),
      richtig: 1,
      midis: Array.of(58, 62, 65)
    },
    {
      aktiv: "A",
      frage: "Kompass 4: Wie gross ist der Abstand von einem Feld zum nächsten auf dem Quintenzirkel?",
      opt: Array.of("1 Sekunde (2 Stammtöne)", "1 Terz (3 Stammtöne)", "1 Quinte (5 Stammtöne)", "1 Oktave (8 Stammtöne)"),
      richtig: 2,
      midis: Array.of(60, 67)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_3", 160, "Kompass-Navigator:in! 🧭🦊", "Du findest dich auf dem Quintenzirkel blind zurecht!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.3 Quintenzirkel-Kompass</span><span>Check ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap38-3-kreis"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "12 Uhr C-Dur · Rechts ♯ · Links ♭"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof zeichneQuintenzirkelSVG === "function") {
      zeichneQuintenzirkelSVG("kap38-3-kreis", akt.aktiv);
    }
  };

  window.checkKap38_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap38Ton(akt.midis, true);
      idx++;
      render("Kompass-Treffer! 🧭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau noch einmal auf den Quintenzirkel oben! ❌");
    }
  };
  render();
}
// 38.4 Dur- & Moll-Parallelen-Check
function starteKap38Moll(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(4, () => starteKap38Moll(true)); return; }
  const aufgaben = Array.of(
    {
      frage: "Parallele 1: Wie viele Halbtonschritte gehst du vom Dur-Grundton abwärts zur parallelen Moll-Tonart?",
      opt: Array.of("3 Halbtonschritte (gleiche Vorzeichen!)", "2 Halbtonschritte", "4 Halbtonschritte", "5 Halbtonschritte"),
      richtig: 0,
      midis: Array.of(60, 57)
    },
    {
      frage: "Parallele 2: Wie heisst die parallele Moll-Tonart von C-Dur (beide haben 0 Vorzeichen)?",
      opt: Array.of("e-Moll", "a-Moll", "d-Moll", "g-Moll"),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    },
    {
      frage: "Parallele 3: Welche Moll-Tonart hat wie G-Dur genau 1 Kreuz (fis)?",
      opt: Array.of("e-Moll", "d-Moll", "h-Moll", "a-Moll"),
      richtig: 0,
      midis: Array.of(64, 67, 71)
    },
    {
      frage: "Parallele 4: Welche Moll-Tonart hat wie F-Dur genau 1 Be (b)?",
      opt: Array.of("g-Moll", "a-Moll", "d-Moll", "e-Moll"),
      richtig: 2,
      midis: Array.of(62, 65, 69)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_4", 170, "Dur- & Moll-Kenner:in! 🎭🦊", "Alle Paralleltonarten und den 3-Halbtöne-Trick gemeistert!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.4 Dur- &amp; Moll-Parallelen</span><span>Check ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:40px; margin:4px 0;">🎭🎹</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: 3 Halbtonschritte vom Dur-Grundton abwärts zählen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap38_4 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap38Ton(akt.midis, true);
      idx++;
      render("Parallele gefunden! 🎭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle 3 Halbtonschritte abwärts! ❌");
    }
  };
  render();
}
// 38.5 Achtel-Gruppen-Challenge (3+3+2, 1+2+2+3, 3+2+1+2)
function starteKap38Groove(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(5, () => starteKap38Groove(true)); return; }
  const aufgaben = Array.of(
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
      frage: "Groove 1: Wie viele Achtel ergeben die Gruppe «3 + 3 + 2» zusammen?",
      opt: Array.of("6 Achtel", "8 Achtel (1 voller 4/4-Takt)", "7 Achtel", "9 Achtel"),
      richtig: 1,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
    },
    {
      gruppen: Array.of("1", "1 – 2", "1 – 2", "1 – 2 – 3"),
      frage: "Groove 2: Welche Achtel-Aufteilung passt ebenfalls genau in einen 4/4-Takt (8 Achtel)?",
      opt: Array.of("3 + 2 + 2 (= 7)", "1 + 2 + 2 + 3 (= 8)", "3 + 3 + 3 (= 9)", "2 + 2 + 1 (= 5)"),
      richtig: 1,
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1", "1 – 2"),
      frage: "Groove 3: Wo sitzt bei «3 + 2 + 1 + 2» jeweils der neue Groove-Akzent?",
      opt: Array.of(
        "Immer auf der «1» jeder Gruppe (1-2-3 · 1-2 · 1 · 1-2)",
        "Nur am Schluss des Stücks",
        "Auf keinem Schlag",
        "Nur auf dem letzten Achtel"
      ),
      richtig: 0,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1 – 2 – 3"),
      frage: "Groove 4: Welche Zahl fehlt im 4/4-Achtel-Groove «3 + 2 + ? = 8»?",
      opt: Array.of("1", "2", "3", "4"),
      richtig: 2,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "tick", "tick")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_5", 180, "Achtel-Groove-Star! 🥁🦊", "Du beherrschst alle 8-Achtel-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2)!");
      return;
    }
    const akt = aufgaben[idx];
    const farben = Array.of("#f59e0b", "#db2777", "#0d9488", "#4f46e5");
    const bloeckeHtml = akt.gruppen.map((g, i) =>
      `<div style="flex:${g.split("–").length}; background:${farben[i % farben.length]}; color:#fff; padding:10px 4px; border-radius:12px; font-weight:900; font-size:13px;">${g}</div>`
    ).join("");

    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.5 Achtel-Gruppen-Challenge</span><span>Groove ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="display:flex; gap:6px; margin:10px 0;">${bloeckeHtml}</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Im 4/4-Takt ergeben alle Bausteine zusammen immer 8 Achtel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap38_5 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      if (typeof spieleKap37Groove === "function") spieleKap37Groove(akt.pattern);
      else spieleKap38Ton(Array.of(60, 67), true);
      idx++;
      render("Groove-Treffer! 🥁✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Achtel-Zahlen zusammen (= 8)! ❌");
    }
  };
  render();
}
// 38.5 Achtel-Gruppen-Challenge (3+3+2, 1+2+2+3, 3+2+1+2)
function starteKap38Groove() {
  const aufgaben = Array.of(
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
      frage: "Groove 1: Wie viele Achtel ergeben die Gruppe «3 + 3 + 2» zusammen?",
      opt: Array.of("6 Achtel", "8 Achtel (1 voller 4/4-Takt)", "7 Achtel", "9 Achtel"),
      richtig: 1,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
    },
    {
      gruppen: Array.of("1", "1 – 2", "1 – 2", "1 – 2 – 3"),
      frage: "Groove 2: Welche Achtel-Aufteilung passt ebenfalls genau in einen 4/4-Takt (8 Achtel)?",
      opt: Array.of("3 + 2 + 2 (= 7)", "1 + 2 + 2 + 3 (= 8)", "3 + 3 + 3 (= 9)", "2 + 2 + 1 (= 5)"),
      richtig: 1,
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1", "1 – 2"),
      frage: "Groove 3: Wo sitzt bei «3 + 2 + 1 + 2» jeweils der neue Groove-Akzent?",
      opt: Array.of(
        "Immer auf der «1» jeder Gruppe (1-2-3 · 1-2 · 1 · 1-2)",
        "Nur am Schluss des Stücks",
        "Auf keinem Schlag",
        "Nur auf dem letzten Achtel"
      ),
      richtig: 0,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1 – 2 – 3"),
      frage: "Groove 4: Welche Zahl fehlt im 4/4-Achtel-Groove «3 + 2 + ? = 8»?",
      opt: Array.of("1", "2", "3", "4"),
      richtig: 2,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "tick", "tick")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap38_5", 180, "Achtel-Groove-Star! 🥁🦊", "Du beherrschst alle 8-Achtel-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2)!");
      return;
    }
    const akt = aufgaben[idx];
    const farben = Array.of("#f59e0b", "#db2777", "#0d9488", "#4f46e5");
    const bloeckeHtml = akt.gruppen.map((g, i) =>
      `<div style="flex:${g.split("–").length}; background:${farben[i % farben.length]}; color:#fff; padding:10px 4px; border-radius:12px; font-weight:900; font-size:13px;">${g}</div>`
    ).join("");

    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>38.5 Achtel-Gruppen-Challenge</span><span>Groove ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="display:flex; gap:6px; margin:10px 0;">${bloeckeHtml}</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Im 4/4-Takt ergeben alle Bausteine zusammen immer 8 Achtel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap38_5 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      if (typeof spieleKap37Groove === "function") spieleKap37Groove(akt.pattern);
      else spieleKap38Ton(Array.of(60, 67), true);
      idx++;
      render("Groove-Treffer! 🥁✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Achtel-Zahlen zusammen (= 8)! ❌");
    }
  };
  render();
}
// 38.6 Fuchs-Meisterprüfung (Stufe-6-Gesamtprüfung mit 3 Herzen!)
function starteKap38Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap38Intro(6, () => starteKap38Finale(true)); return; }
  const fragen = Array.of(
    {
      frage: "Meisterfrage 1: Wie lautet der Merkspruch für die Kreuz-Tonarten (1 ♯ bis 6 ♯)?",
      opt: Array.of(
        "Frida, Berta, Esther assen Dessert gestern",
        "Geh Du Alter Esel Hole Fische",
        "Alle Clowns Essen Gemüse",
        "Gustav Hat Den Frack An"
      ),
      richtig: 1,
      midis: Array.of(67, 62, 69, 64)
    },
    {
      frage: "Meisterfrage 2: Welche 3 Vorzeichen stehen bei A-Dur («Geh Du Alter» = 3 ♯) nach dem Violinschlüssel?",
      opt: Array.of("cis, gis, dis", "b, es, as", "fis, cis, gis", "fis und cis"),
      richtig: 2,
      midis: Array.of(69, 73, 76)
    },
    {
      frage: "Meisterfrage 3: Welche Dur-Tonart hat 3 Bes («Frida, Berta, Esther» = b, es, as)?",
      opt: Array.of("B-Dur", "F-Dur", "A-Dur", "Es-Dur"),
      richtig: 3,
      midis: Array.of(63, 67, 70)
    },
    {
      frage: "Meisterfrage 4: Bei Kreuz-Tonarten ist das neue ♯ der Leitton (7. Ton). Bei Be-Tonarten ist das neue ♭ der ...",
      opt: Array.of("Gleitton (4. Ton)", "Grundton (1. Ton)", "Quinte (5. Ton)", "Oktave (8. Ton)"),
      richtig: 0,
      midis: Array.of(63, 65, 67, 68)
    },
    {
      frage: "Meisterfrage 5: Wie heisst die parallele Moll-Tonart von G-Dur (beide haben 1 Kreuz: fis)?",
      opt: Array.of("a-Moll", "e-Moll", "d-Moll", "h-Moll"),
      richtig: 1,
      midis: Array.of(64, 67, 71)
    },
    {
      frage: "Meisterfrage 6: Welche Achtel-Aufteilung ergibt genau einen vollen 4/4-Takt (8 Achtel)?",
      opt: Array.of("3 + 2 + 2 (= 7)", "3 + 3 + 3 (= 9)", "1 + 2 + 2 + 3 (= 8)", "2 + 2 + 1 (= 5)"),
      richtig: 2,
      midis: Array.of(60, 64, 67, 72)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🦊</div><h2>Fuchs-Meisterprüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap38Finale(true)">Fuchs-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap38_6", 250, "Stufe-6-Fuchs-Meister:in! 🏆🦊🎉", "Herzlichen Glückwunsch! Du hast die gesamte Stufe 6 erfolgreich gemeistert!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap38_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Fuchs-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:42px; margin:4px 0;">🦊🏆✨</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Zeige dein gesamtes Wissen aus Stufe 6!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap38_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap38Ton(akt.midis, true);
      idx++;
      render("Meister-Treffer! 🦊✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
