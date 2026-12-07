// =========================================================
// KAPITEL 42: Der ganze Quintenzirkel (bis 6 ♯ & 6 ♭)
// =========================================================

function spieleKap42Ton(midis, alsAkkord = false) {
  const fn = typeof spieleMidi === "function"
    ? spieleMidi
    : (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi ? klavierAudio.spieleMidi : null);
  if (!fn) return;

  midis.forEach((m, idx) => {
    setTimeout(() => fn(m, alsAkkord ? 1.4 : 0.85, 0.85), alsAkkord ? 0 : idx * 240);
  });
}
const KAP42_INTROS = {
  1: {
    titel: "42.1 Kreis schliessen: E, H, Fis (4–6 ♯) & As, Des, Ges (4–6 ♭)",
    icon: "🧭",
    farbe: "#2563eb",
    text: "Jetzt schliesst du den <b>gesamten Quintenzirkel</b> bis ganz nach unten zu <b>6 Uhr</b>! Auf der Kreuz-Seite folgen <b>E-Dur (4♯)</b>, <b>H-Dur (5♯)</b> und <b>Fis-Dur (6♯)</b> – auf der Be-Seite <b>As-Dur (4♭)</b>, <b>Des-Dur (5♭)</b> und <b>Ges-Dur (6♭)</b>.",
    merksatz: "💡 <b>Alle 6 Wörter:</b> Rechts = <b>G</b>eh <b>D</b>u <b>A</b>lter <b>E</b>sel <b>H</b>ole <b>F</b>ische • Links = <b>F</b>rida, <b>B</b>erta, <b>Es</b>ther <b>as</strong>sen <b>Des</strong>sert <b>ges</strong>tern!",
    aktiv: "E",
    klangText: "🔊 E-Dur-Akkord (4 Uhr = 4♯) anhören",
    midis: Array.of(64, 68, 71, 76)
  },
  2: {
    titel: "42.2 Vorzeichen-Setzer: Alle 4, 5 & 6 Kreuze und Bes lesen",
    icon: "♯",
    farbe: "#ea580c",
    text: "Je weiter du nach unten wanderst, desto mehr Vorzeichen stehen direkt nach dem Violinschlüssel! Die Reihenfolge der Kreuze lautet <b>fis – cis – gis – dis – ais – eis</b>, die der Bes genau rückwärts <b>b – es – as – des – ges – ces</b>.",
    merksatz: "💡 <b>Spiegel-Trick:</b> Die 6 Kreuze (<b>fis–cis–gis–dis–ais–eis</b>) sind genau rückwärts gelesen die 6 Bes (<b>b–es–as–des–ges–ces</b>)!",
    aktiv: "H",
    klangText: "🔊 H-Dur-Akkord (5 Uhr = 5♯) anhören",
    midis: Array.of(59, 63, 66, 71)
  },
  3: {
    titel: "42.3 Moll-Partner-Check: cis-, gis-, dis-Moll & f-, b-, es-Moll",
    icon: "🎭",
    farbe: "#7c3aed",
    text: "Auch die grossen Tonarten bis 6 Vorzeichen haben ihre <b>Moll-Schwestern</b>! Geh wie immer vom Dur-Grundton <b>3 Halbtonschritte abwärts</b>: So gehören <b>E-Dur & cis-Moll (4♯)</b>, <b>H-Dur & gis-Moll (5♯)</b> sowie <b>As-Dur & f-Moll (4♭)</b>, <b>Des-Dur & b-Moll (5♭)</b> zusammen.",
    merksatz: "💡 <b>6-Uhr-Moll-Paar:</b> Unten auf 6 Uhr treffen sich auch die beiden Moll-Parallelen <b>dis-Moll (6♯)</b> und <b>es-Moll (6♭)</b>!",
    aktiv: "As",
    klangText: "🔊 f-Moll-Dreiklang (Parallele zu As-Dur) anhören",
    midis: Array.of(65, 68, 72)
  },
  4: {
    titel: "42.4 Enharmonisches Geheimnis auf 6 Uhr: Fis-Dur = Ges-Dur",
    icon: "🕕",
    farbe: "#0d9488",
    text: "Ganz unten auf <b>6 Uhr</b> berühren sich beide Seiten des Kompasses! <b>Fis-Dur (6♯)</b> und <b>Ges-Dur (6♭)</b> werden unterschiedlich notiert, benutzen auf dem Klavier aber <b>genau dieselben Tasten</b> (<b>enharmonische Verwechslung</b>).",
    merksatz: "💡 <b>Weisse-Tasten-Überraschung:</b> In Fis-Dur heisst das 6. Kreuz <b>eis</b> (= Taste F) – in Ges-Dur heisst das 6. Be <b>ces</b> (= Taste H)!",
    aktiv: "Fis/Ges",
    klangText: "🔊 Fis-Dur / Ges-Dur (6 Uhr) anhören",
    midis: Array.of(66, 70, 73, 78)
  },
  5: {
    titel: "42.5 Drachen-Kompass-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 8 Prüfungsfragen rund um den <b>gesamten Quintenzirkel bis 6 ♯ und 6 ♭</b> mit deinen <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> 4 Vorzeichen = E / As · 5 Vorzeichen = H / Des · 6 Vorzeichen (6 Uhr) = Fis / Ges!",
    aktiv: "C",
    klangText: "🔊 C-Dur-Akkord (12 Uhr) anhören",
    midis: Array.of(60, 64, 67, 72)
  }
};

function zeigeKap42Intro(nr, startFn) {
  const info = KAP42_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(42)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap42-intro-kreis"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap42-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#eff6ff; border:2px solid #bfdbfe; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e3a8a; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap42-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof zeichneQuintenzirkelSVG === "function") {
    zeichneQuintenzirkelSVG("kap42-intro-kreis", info.aktiv);
  }
  document.getElementById("btn-kap42-intro-sound").onclick = () => spieleKap42Ton(info.midis, true);
  document.getElementById("btn-kap42-intro-start").onclick = () => startFn();
}

// 42.1 Kreis schliessen: E, H, Fis (4–6 ♯) & As, Des, Ges (4–6 ♭) – 8 Übungen
function starteKap42Kompass(skipIntro = false) {
  if (!skipIntro) { zeigeKap42Intro(1, () => starteKap42Kompass(true)); return; }
  const fragen = Array.of(
    {
      aktiv: "E",
      frage: "Schritt 1: «Geh Du Alter Esel Hole Fische» – 4. Wort «Esel» = E-Dur. Wie viele Kreuze hat E-Dur?",
      opt: Array.of("3 Kreuze", "4 Kreuze (fis, cis, gis, dis)", "5 Kreuze", "6 Kreuze"),
      richtig: 1,
      midis: Array.of(64, 68, 71, 76)
    },
    {
      aktiv: "H",
      frage: "Schritt 2: 5. Wort «Hole» = H-Dur (5 ♯). Welches neue 5. Kreuz (Leitton = 7. Ton von H) kommt dazu?",
      opt: Array.of("ais (1 Halbton unter h)", "eis", "dis", "gis"),
      richtig: 0,
      midis: Array.of(70, 71)
    },
    {
      aktiv: "Fis",
      frage: "Schritt 3: 6. Wort «Fische» = Fis-Dur (6 ♯, ganz unten auf 6 Uhr!). Welches 6. Kreuz (Leitton von Fis) schliesst die Kreuz-Reihe?",
      opt: Array.of("his", "cis", "eis (1 Halbton unter fis = Taste F!)", "dis"),
      richtig: 2,
      midis: Array.of(65, 66)
    },
    {
      aktiv: "As",
      frage: "Schritt 4: Jetzt die Be-Seite: «Frida, Berta, Esther assen Dessert gestern» – 4. Wort «assen» = As-Dur. Wie viele Bes hat As-Dur?",
      opt: Array.of("3 Bes", "5 Bes", "6 Bes", "4 Bes (b, es, as, des)"),
      richtig: 3,
      midis: Array.of(68, 72, 75, 80)
    },
    {
      aktiv: "Des",
      frage: "Schritt 5: 5. Wort «Dessert» = Des-Dur (5 ♭). Welches neue 5. Be (Gleitton = 4. Ton von Des) kommt dazu?",
      opt: Array.of("ges (4. Ton von Des)", "ces", "as", "des"),
      richtig: 0,
      midis: Array.of(66, 65)
    },
    {
      aktiv: "Ges",
      frage: "Schritt 6: 6. Wort «gestern» = Ges-Dur (6 ♭, ebenfalls unten auf 6 Uhr!). Welches 6. Be (Gleitton von Ges) schliesst die Be-Reihe?",
      opt: Array.of("fes", "ces (4. Ton von Ges = Taste H!)", "ges", "des"),
      richtig: 1,
      midis: Array.of(71, 70)
    },
    {
      aktiv: "Fis",
      frage: "Schritt 7: Unten auf 6 Uhr treffen sich die 6-Kreuze-Tonart und die 6-Bes-Tonart auf genau denselben Tasten! Welche beiden sind das?",
      opt: Array.of("E-Dur und As-Dur", "H-Dur und Des-Dur", "Fis-Dur (6 ♯) und Ges-Dur (6 ♭)", "D-Dur und B-Dur"),
      richtig: 2,
      midis: Array.of(66, 70, 73)
    },
    {
      aktiv: "C",
      frage: "Schritt 8: Wie viele verschiedene Dur-Tonarten gibt es insgesamt auf dem geschlossenen Quintenzirkel?",
      opt: Array.of("6 Tonarten", "8 Tonarten", "10 Tonarten", "12 Tonarten (wie die 12 Stunden einer Uhr!)"),
      richtig: 3,
      midis: Array.of(60, 64, 67, 72)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap42_1", 140, "Quintenzirkel geschlossen! 🧭🐉", "8 von 8! Du kennst jetzt alle Kreuz-Tonarten bis Fis-Dur (6 ♯) und alle Be-Tonarten bis Ges-Dur (6 ♭)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap42_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>42.1 Kreis schliessen (4–6 ♯ &amp; 4–6 ♭)</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div id="kap42-1-kreis"></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap42Ton(Array.of(${akt.midis.join(",")}))">🔊 Klang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "4: E / As · 5: H / Des · 6 (unten auf 6 Uhr!): Fis = Ges"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof zeichneQuintenzirkelSVG === "function") {
      zeichneQuintenzirkelSVG("kap42-1-kreis", akt.aktiv);
    }
  };

  window.checkKap42_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap42Ton(akt.midis);
      idx++;
      render("Kreis-Treffer! 🧭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Wörter im Merkspruch (4, 5, 6)! ❌");
    }
  };
  render();
}
// 42.2 Vorzeichen-Setzer: Alle 4, 5 & 6 Kreuze und Bes lesen – 8 Übungen
function starteKap42Vorzeichen(skipIntro = false) {
  if (!skipIntro) { zeigeKap42Intro(2, () => starteKap42Vorzeichen(true)); return; }
  const aufgaben = Array.of(
    {
      anzeige: "𝄞  ♯ ♯ ♯ ♯",
      liste: "fis – cis – gis – dis",
      frage: "Vorzeichen-Tafel 1: Nach dem Violinschlüssel stehen diese 4 Kreuze. Welche Dur-Tonart ist das?",
      opt: Array.of("A-Dur", "E-Dur", "H-Dur", "As-Dur"),
      richtig: 1,
      midis: Array.of(64, 68, 71, 76)
    },
    {
      anzeige: "𝄞  ♯ ♯ ♯ ♯ ♯",
      liste: "fis – cis – gis – dis – ais",
      frage: "Vorzeichen-Tafel 2: Jetzt stehen diese 5 Kreuze nach dem Violinschlüssel. Welche Dur-Tonart ist das?",
      opt: Array.of("E-Dur", "Fis-Dur", "H-Dur", "Des-Dur"),
      richtig: 2,
      midis: Array.of(59, 63, 66, 71)
    },
    {
      anzeige: "𝄞  ♯ ♯ ♯ ♯ ♯ ♯",
      liste: "fis – cis – gis – dis – ais – eis",
      frage: "Vorzeichen-Tafel 3: Alle 6 Kreuze stehen nach dem Violinschlüssel! Welche Dur-Tonart ist das?",
      opt: Array.of("Fis-Dur", "H-Dur", "Ges-Dur", "E-Dur"),
      richtig: 0,
      midis: Array.of(66, 70, 73, 78)
    },
    {
      anzeige: "𝄞  ♭ ♭ ♭ ♭",
      liste: "b – es – as – des",
      frage: "Vorzeichen-Tafel 4: Nach dem Violinschlüssel stehen diese 4 Bes. Welche Dur-Tonart ist das?",
      opt: Array.of("Es-Dur", "Des-Dur", "E-Dur", "As-Dur"),
      richtig: 3,
      midis: Array.of(68, 72, 75, 80)
    },
    {
      anzeige: "𝄞  ♭ ♭ ♭ ♭ ♭",
      liste: "b – es – as – des – ges",
      frage: "Vorzeichen-Tafel 5: Jetzt stehen diese 5 Bes nach dem Violinschlüssel. Welche Dur-Tonart ist das?",
      opt: Array.of("As-Dur", "Des-Dur", "Ges-Dur", "H-Dur"),
      richtig: 1,
      midis: Array.of(61, 65, 68, 73)
    },
    {
      anzeige: "𝄞  ♭ ♭ ♭ ♭ ♭ ♭",
      liste: "b – es – as – des – ges – ces",
      frage: "Vorzeichen-Tafel 6: Alle 6 Bes stehen nach dem Violinschlüssel! Welche Dur-Tonart ist das?",
      opt: Array.of("Des-Dur", "Fis-Dur", "Ges-Dur", "As-Dur"),
      richtig: 2,
      midis: Array.of(66, 70, 73, 78)
    },
    {
      anzeige: "𝄞  ♯ ♯ ♯ ♯ ♯  →  ?",
      liste: "fis, cis, gis, dis + 5. Kreuz",
      frage: "Vorzeichen-Tafel 7: Welches 5. Kreuz kommt bei H-Dur als Leitton (7. Ton) neu dazu?",
      opt: Array.of("ais", "eis", "his", "ces"),
      richtig: 0,
      midis: Array.of(70, 71)
    },
    {
      anzeige: "𝄞  ♭ ♭ ♭ ♭ ♭  →  ?",
      liste: "b, es, as, des + 5. Be",
      frage: "Vorzeichen-Tafel 8: Welches 5. Be kommt bei Des-Dur als Gleitton (4. Ton) neu dazu?",
      opt: Array.of("ces", "fes", "ges", "des"),
      richtig: 2,
      midis: Array.of(66, 65)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap42_2", 150, "Vorzeichen-Setzer-Ass! ♯♭🐉", "8 von 8! Du liest alle 4, 5 und 6 Kreuze & Bes blitzschnell!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap42_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>42.2 Vorzeichen-Setzer (4–6 ♯ &amp; ♭)</span><span>Tafel ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="background:#fff7ed; border:2.5px solid #ea580c; border-radius:16px; padding:14px; margin:8px auto; max-width:440px;">
          <div style="font-size:28px; font-weight:900; color:#9a3412; letter-spacing:2px;">${akt.anzeige}</div>
          <div style="font-size:13px; font-weight:800; color:#c2410c; margin-top:4px;">${akt.liste}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap42Ton(Array.of(${akt.midis.join(",")}))">🔊 Töne anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle die Vorzeichen oder nutze Leitton (7. Ton) & Gleitton (4. Ton)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap42_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap42Ton(akt.midis);
      idx++;
      render("Vorzeichen-Treffer! ♯♭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Anzahl der Vorzeichen genau! ❌");
    }
  };
  render();
}

// 42.3 Moll-Partner-Check: cis-, gis-, dis-Moll & f-, b-, es-Moll – 8 Übungen
function starteKap42Moll(skipIntro = false) {
  if (!skipIntro) { zeigeKap42Intro(3, () => starteKap42Moll(true)); return; }
  const aufgaben = Array.of(
    {
      aktiv: "E",
      frage: "Partner 1: Gehe von E-Dur (4 ♯) genau 3 Halbtonschritte abwärts. Wie heisst die parallele Moll-Tonart?",
      opt: Array.of("cis-Moll", "fis-Moll", "gis-Moll", "f-Moll"),
      richtig: 0,
      midis: Array.of(61, 64, 68)
    },
    {
      aktiv: "H",
      frage: "Partner 2: Gehe von H-Dur (5 ♯) genau 3 Halbtonschritte abwärts. Wie heisst die parallele Moll-Tonart?",
      opt: Array.of("cis-Moll", "gis-Moll", "dis-Moll", "b-Moll"),
      richtig: 1,
      midis: Array.of(68, 71, 75)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Partner 3: Auf der Kreuz-Seite kommst du unten auf 6 Uhr zu Fis-Dur (6 ♯). Gehe 3 Halbtonschritte abwärts!",
      opt: Array.of("gis-Moll", "es-Moll", "dis-Moll", "cis-Moll"),
      richtig: 2,
      midis: Array.of(63, 66, 70)
    },
    {
      aktiv: "As",
      frage: "Partner 4: Jetzt die Be-Seite: Gehe von As-Dur (4 ♭) genau 3 Halbtonschritte abwärts. Wie heisst die parallele Moll-Tonart?",
      opt: Array.of("b-Moll", "c-Moll", "cis-Moll", "f-Moll"),
      richtig: 3,
      midis: Array.of(65, 68, 72)
    },
    {
      aktiv: "Des",
      frage: "Partner 5: Gehe von Des-Dur (5 ♭) genau 3 Halbtonschritte abwärts. Wie heisst die parallele Moll-Tonart?",
      opt: Array.of("b-Moll", "f-Moll", "es-Moll", "gis-Moll"),
      richtig: 0,
      midis: Array.of(58, 61, 65)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Partner 6: Auf der Be-Seite kommst du unten auf 6 Uhr zu Ges-Dur (6 ♭). Gehe 3 Halbtonschritte abwärts!",
      opt: Array.of("b-Moll", "es-Moll", "dis-Moll", "f-Moll"),
      richtig: 1,
      midis: Array.of(63, 66, 70)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Partner 7: Unten auf 6 Uhr sind dis-Moll und es-Moll enharmonisch verwechselt – was bedeutet das?",
      opt: Array.of(
        "Sie klingen vollkommen verschieden",
        "dis-Moll hat 0 Vorzeichen",
        "Sie klingen genau gleich (gleiche Tasten), haben aber je nach ♯- oder ♭-Seite einen anderen Namen",
        "Nur dis-Moll ist richtig"
      ),
      richtig: 2,
      midis: Array.of(63, 66, 70)
    },
    {
      aktiv: "E",
      frage: "Partner 8: Welche parallele Moll-Tonart teilt sich mit E-Dur genau die 4 Kreuze (fis, cis, gis, dis)?",
      opt: Array.of("gis-Moll", "f-Moll", "a-Moll", "cis-Moll"),
      richtig: 3,
      midis: Array.of(61, 64, 68)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap42_3", 160, "Moll-Partner-Profi! 🎭🧭", "8 von 8! Du findest alle parallelen Moll-Tonarten bis 6 ♯ und 6 ♭!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap42_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>42.3 Moll-Partner-Check (4–6 Vorzeichen)</span><span>Partner ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap42-3-kreis"></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap42Ton(Array.of(${akt.midis.join(",")}), true)">🔊 Moll-Dreiklang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: Immer 3 Halbtonschritte vom Dur-Grundton abwärts zählen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof zeichneQuintenzirkelSVG === "function") {
      zeichneQuintenzirkelSVG("kap42-3-kreis", akt.aktiv);
    }
  };

  window.checkKap42_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap42Ton(akt.midis, true);
      idx++;
      render("Moll-Partner gefunden! 🎭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle 3 Halbtonschritte vom Dur-Grundton abwärts! ❌");
    }
  };
  render();
}

// 42.4 Enharmonisches Geheimnis auf 6 Uhr: Fis-Dur = Ges-Dur – 8 Übungen
function starteKap42Mix(skipIntro = false) {
  if (!skipIntro) { zeigeKap42Intro(4, () => starteKap42Mix(true)); return; }
  const aufgaben = Array.of(
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 1: Was bedeutet «enharmonische Verwechslung» unten auf 6 Uhr im Quintenzirkel?",
      opt: Array.of(
        "Derselbe Klang und dieselben Klaviertasten haben zwei verschiedene Namen",
        "Fis-Dur ist eine Oktave höher als Ges-Dur",
        "Nur Fis-Dur existiert auf dem Klavier",
        "Beide Tonarten haben 0 Vorzeichen"
      ),
      richtig: 0,
      midis: Array.of(66, 70, 73)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 2: Wenn du über die KREUZ-Seite (♯) bis 6 Vorzeichen wanderst («Geh Du Alter Esel Hole Fische»), landest du bei ...",
      opt: Array.of("Ges-Dur", "Fis-Dur", "E-Dur", "Des-Dur"),
      richtig: 1,
      midis: Array.of(66, 70, 73, 78)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 3: Wenn du über die BE-Seite (♭) bis 6 Vorzeichen wanderst («Frida, Berta, Esther assen Dessert gestern»), landest du bei ...",
      opt: Array.of("Fis-Dur", "H-Dur", "Ges-Dur", "As-Dur"),
      richtig: 2,
      midis: Array.of(66, 70, 73, 78)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 4: Auf welcher Taste spielst du den Leitton «eis» (6. Kreuz in Fis-Dur)?",
      opt: Array.of("Auf der Taste E", "Auf der Taste Fis", "Auf der Taste G", "Auf der weissen Taste F"),
      richtig: 3,
      midis: Array.of(65, 66)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 5: Auf welcher Taste spielst du den Gleitton «ces» (6. Be in Ges-Dur)?",
      opt: Array.of("Auf der weissen Taste H", "Auf der Taste C", "Auf der Taste B", "Auf der Taste Des"),
      richtig: 0,
      midis: Array.of(71, 70)
    },
    {
      aktiv: "H",
      frage: "Geheimnis 6: Welche Kreuz-Tonart steht rechts neben 6 Uhr auf 5 Uhr (5 ♯)?",
      opt: Array.of("E-Dur", "H-Dur", "Des-Dur", "A-Dur"),
      richtig: 1,
      midis: Array.of(59, 63, 66, 71)
    },
    {
      aktiv: "Des",
      frage: "Geheimnis 7: Welche Be-Tonart steht links neben 6 Uhr auf 7 Uhr (5 ♭)?",
      opt: Array.of("As-Dur", "H-Dur", "Des-Dur", "Es-Dur"),
      richtig: 2,
      midis: Array.of(61, 65, 68, 73)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Geheimnis 8: Welche Aussage über Fis-Dur und Ges-Dur stimmt?",
      opt: Array.of(
        "Nur Ges-Dur darf gespielt werden",
        "Nur Fis-Dur ist korrekt",
        "Sie stehen ganz oben auf 12 Uhr",
        "Beide sind völlig korrekt – sie schliessen den Quintenzirkel unten auf 6 Uhr zusammen"
      ),
      richtig: 3,
      midis: Array.of(66, 70, 73, 78)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap42_4", 170, "Enharmonik-Detektiv:in! 🔍🧭", "8 von 8! Du hast das Geheimnis auf 6 Uhr (Fis-Dur = Ges-Dur) komplett geknackt!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap42_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>42.4 Enharmonisches Geheimnis (6 Uhr)</span><span>Rätsel ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap42-4-kreis"></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap42Ton(Array.of(${akt.midis.join(",")}))">🔊 Klang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "6 Uhr: Kreuz-Seite → Fis-Dur · Be-Seite → Ges-Dur"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof zeichneQuintenzirkelSVG === "function") {
      zeichneQuintenzirkelSVG("kap42-4-kreis", akt.aktiv);
    }
  };

  window.checkKap42_4 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap42Ton(akt.midis);
      idx++;
      render("Geheimnis gelüftet! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Denk an die beiden Wege über ♯ (Fis) und ♭ (Ges) bis 6 Uhr! ❌");
    }
  };
  render();
}

// 42.5 Drachen-Kompass-Finale (Alle 12 Tonarten, 8 Übungen & 3 Herzen!)
function starteKap42Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap42Intro(5, () => starteKap42Finale(true)); return; }
  const fragen = Array.of(
    {
      aktiv: "E",
      frage: "Prüfung 1: Welche 4 Kreuze hat E-Dur («Geh Du Alter Esel ...»)?",
      opt: Array.of("fis, cis, gis, dis", "fis, cis, gis, ais", "b, es, as, des", "cis, gis, dis, eis"),
      richtig: 0,
      midis: Array.of(64, 68, 71, 76)
    },
    {
      aktiv: "As",
      frage: "Prüfung 2: Welche 4 Bes hat As-Dur («Frida, Berta, Esther assen ...»)?",
      opt: Array.of("b, es, as, ges", "b, es, as, des", "fis, cis, gis, dis", "es, as, des, ces"),
      richtig: 1,
      midis: Array.of(68, 72, 75, 80)
    },
    {
      aktiv: "H",
      frage: "Prüfung 3: Wie viele Kreuze hat H-Dur («Geh Du Alter Esel Hole ...»)?",
      opt: Array.of("4 Kreuze", "6 Kreuze", "5 Kreuze", "5 Bes"),
      richtig: 2,
      midis: Array.of(59, 63, 66, 71)
    },
    {
      aktiv: "Des",
      frage: "Prüfung 4: Wie viele Bes hat Des-Dur («Frida, Berta, Esther assen Dessert ...»)?",
      opt: Array.of("4 Bes", "6 Bes", "5 Kreuze", "5 Bes"),
      richtig: 3,
      midis: Array.of(61, 65, 68, 73)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Prüfung 5: Welche beiden Tonarten schliessen den Quintenzirkel unten auf 6 Uhr enharmonisch zusammen?",
      opt: Array.of("Fis-Dur und Ges-Dur", "E-Dur und As-Dur", "H-Dur und Des-Dur", "C-Dur und G-Dur"),
      richtig: 0,
      midis: Array.of(66, 70, 73, 78)
    },
    {
      aktiv: "E",
      frage: "Prüfung 6: Wie heisst die parallele Moll-Tonart von E-Dur (3 Halbtonschritte abwärts)?",
      opt: Array.of("gis-Moll", "cis-Moll", "f-Moll", "dis-Moll"),
      richtig: 1,
      midis: Array.of(61, 64, 68)
    },
    {
      aktiv: "As",
      frage: "Prüfung 7: Wie heisst die parallele Moll-Tonart von As-Dur (3 Halbtonschritte abwärts)?",
      opt: Array.of("b-Moll", "es-Moll", "f-Moll", "cis-Moll"),
      richtig: 2,
      midis: Array.of(65, 68, 72)
    },
    {
      aktiv: "Fis/Ges",
      frage: "Prüfung 8: Welche beiden parallelen Moll-Tonarten liegen ebenfalls enharmonisch auf 6 Uhr?",
      opt: Array.of("cis-Moll und f-Moll", "gis-Moll und b-Moll", "a-Moll und e-Moll", "dis-Moll und es-Moll"),
      richtig: 3,
      midis: Array.of(63, 66, 70)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🧭</div><h2>Drachen-Kompass-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap42Finale(true)">Drachen-Kompass-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap42_5", 220, "Quintenzirkel-Grossmeister:in! 🏆🧭🐉", "8 von 8! Du beherrschst alle 12 Dur- und Moll-Tonarten des gesamten Quintenzirkels!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap42_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Drachen-Kompass-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div id="kap42-5-kreis"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Schau auf den leuchtenden Kreis im Quintenzirkel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof zeichneQuintenzirkelSVG === "function") {
      zeichneQuintenzirkelSVG("kap42-5-kreis", akt.aktiv);
    }
  };

  window.checkKap42_5 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap42Ton(akt.midis, true);
      idx++;
      render("Kompass-Volltreffer! 🐉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
