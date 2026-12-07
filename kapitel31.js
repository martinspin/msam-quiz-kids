// =========================================================
// KAPITEL 31: Der grosse Adler-Gipfelflug (Stufe-5-Abenteuer)
// =========================================================

function spieleKap31Ton(midi, akzent = false) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();
  const t0 = ctx.currentTime + 0.01;
  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(akzent ? 0.55 : 0.16, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.36);
}

// 31.1 Donner-Radar: Akzent (>) hören & im Notenbild erkennen!
function starteKap31Donner() {
    const runden = Array.of(
    {
      noten: Array.of(
        { stufe: 2, farbe: "#334155", mitHals: true },
        { stufe: 4, akzent: true, farbe: "#ea580c", mitHals: true },
        { stufe: 2, farbe: "#334155", mitHals: true },
        { stufe: 0, farbe: "#334155", mitHals: true }
      ),
      midis: Array.of(67, 71, 67, 64),
      akzente: Array.of(false, true, false, false),
      frage: "Auf welcher Note sitzt der Donner-Akzent (>)?",
      opt: Array.of("Auf der 1. Note (g')", "Auf der 2. Note (h')", "Auf der 3. Note (g')", "Auf der 4. Note (e')"),
      richtig: 1
    },
    {
      noten: Array.of(
        { stufe: 0, farbe: "#334155", mitHals: true },
        { stufe: 2, farbe: "#334155", mitHals: true },
        { stufe: 4, farbe: "#334155", mitHals: true },
        { stufe: 7, akzent: true, farbe: "#ea580c", mitHals: true }
      ),
      midis: Array.of(64, 67, 71, 76),
      akzente: Array.of(false, false, false, true),
      frage: "Hör genau hin: Welche Note wird mit Akzent (>) besonders kräftig betont?",
      opt: Array.of("Die 1. Note (e')", "Die 2. Note (g')", "Die 3. Note (h')", "Die 4. Note (e'')"),
      richtig: 3
    },
    {
      noten: Array.of(
        { stufe: 5, akzent: true, farbe: "#ea580c", mitHals: true },
        { stufe: 4, farbe: "#334155", mitHals: true },
        { stufe: 2, farbe: "#334155", mitHals: true },
        { stufe: 0, farbe: "#334155", mitHals: true }
      ),
      midis: Array.of(72, 71, 67, 64),
      akzente: Array.of(true, false, false, false),
      frage: "Was bedeutet das Zeichen > über oder unter dieser Note?",
      opt: Array.of("Viel leiser werden (diminuendo)", "Den Ton eine Oktave tiefer spielen", "Akzent: Diesen einen Ton kräftig hervorheben!", "Eine Pause einlegen"),
      richtig: 2
    },
    {
      noten: Array.of(
        { stufe: 0, farbe: "#334155", mitHals: true },
        { stufe: 2, farbe: "#334155", mitHals: true },
        { stufe: 5, akzent: true, farbe: "#ea580c", mitHals: true },
        { stufe: 4, farbe: "#334155", mitHals: true }
      ),
      midis: Array.of(64, 67, 72, 71),
      akzente: Array.of(false, false, true, false),
      frage: "Welche Note trägt hier den Akzent (>)?",
      opt: Array.of("Die 3. Note (c'')", "Die 1. Note (e')", "Die 2. Note (g')", "Die 4. Note (h')"),
      richtig: 0
    }
  );

  let idx = 0;

  const spieleMuster = () => {
    const akt = runden[idx];
    akt.midis.forEach((m, i) => {
      setTimeout(() => spieleKap31Ton(m, akt.akzente[i]), i * 420);
    });
  };

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap31_1", 150, "Donner-Radar-Profi! ⚡🦅", "Du hörst und erkennst jeden Akzent (>) sofort!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap31_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>31.1 Gipfelflug · Donner-Radar</span><span>Etappe ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">⚡🦅</div>
        <h2>${akt.frage}</h2>
        <div id="kap31-1-noten" style="max-width:480px; margin:8px auto;"></div>
        <button type="button" class="btn-ghost" style="margin-bottom:6px;" onclick="hoereKap31_1()">🔊 Melodie mit Akzent anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Achte auf den Blitz-Keil (>) und den kräftigen Ton!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap31-1-noten", {
      schluessel: "violin",
      noten: akt.noten
    });
  };

  window.hoereKap31_1 = spieleMuster;

  window.checkKap31_1 = (optIdx) => {
    if (optIdx === runden[idx].richtig) {
      spieleKap31Ton(76, true);
      idx++;
      render("Donner-Treffer! ⚡✅");
      if (idx < runden.length) setTimeout(spieleMuster, 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau genau, über oder unter welcher Note das > steht! ❌");
    }
  };
  render();
  setTimeout(spieleMuster, 250);
}
// 31.2 Agenten-Scanner: Enttarne eis, his, ces und fes im Violin- & Bassschlüssel!
function starteKap31Agenten() {
  const missionen = Array.of(
    { schluessel: "violin", note: { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true }, frage: "Violinschlüssel: Welcher Geheimagent steht hier?", name: "eis' (= f')", midi: 65, opt: Array.of("es'", "eis' (= f')", "e'", "fis'") },
    { schluessel: "violin", note: { stufe: 4, kreuz: true, farbe: "#4f46e5", mitHals: true }, frage: "Violinschlüssel: Welcher Doppelagent sitzt auf der mittleren Linie?", name: "his' (= c'')", midi: 72, opt: Array.of("h'", "b'", "his' (= c'')", "cis''") },
    { schluessel: "bass", note: { stufe: 10, be: true, farbe: "#7c3aed", mitHals: true }, frage: "Bassschlüssel: Welcher Doppelagent sitzt auf der oberen Hilfslinie?", name: "ces' (= h)", midi: 59, opt: Array.of("c'", "cis'", "b", "ces' (= h)") },
    { schluessel: "violin", note: { stufe: 1, be: true, farbe: "#7c3aed", mitHals: true }, frage: "Violinschlüssel: Welcher Geheimagent sitzt im 1. Zwischenraum?", name: "fes' (= e')", midi: 64, opt: Array.of("fes' (= e')", "f'", "fis'", "es'") },
    { schluessel: "bass", note: { stufe: 5, kreuz: true, farbe: "#4f46e5", mitHals: true }, frage: "Bassschlüssel: Welcher Geheimagent versteckt sich im 3. Zwischenraum?", name: "eis (= f)", midi: 53, opt: Array.of("e", "es", "eis (= f)", "fis") }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= missionen.length) {
      abschliessenSpiel("kap31_2", 150, "Agenten-Scanner-Ass! 🕵️‍♂️🦅", "Kein Doppelagent in Violin- oder Bassschlüssel kann sich vor dir verstecken!");
      return;
    }
    const akt = missionen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap31_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>31.2 Gipfelflug · Agenten-Scanner</span><span>Code ${idx + 1} / ${missionen.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🕵️‍♂️🔍</div>
        <h2>${akt.frage}</h2>
        <div id="kap31-2-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf den Notenschlüssel links und geh 1 Halbton hoch (#) oder runter (b)!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap31-2-noten", {
      schluessel: akt.schluessel,
      noten: Array.of(akt.note)
    });
  };

  window.checkKap31_2 = (optIdx) => {
    const akt = missionen[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap31Ton(akt.midi, true);
      idx++;
      render("Geheimagent enttarnt! 🕵️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Denk dran: E/F und H/C haben keine schwarze Taste dazwischen! ❌");
    }
  };
  render();
}

// 31.3 Tasten-Labyrinth: Drücke die gesuchte Taste (inkl. fis, b, eis, his, ces, fes) auf der Klaviatur!
function starteKap31Tasten() {
  const ziele = Array.of(
    { name: "eis (= f)", rest: 5, hinweis: "1 Halbton über e!" },
    { name: "b", rest: 10, hinweis: "1 Halbton unter h!" },
    { name: "ces (= h)", rest: 11, hinweis: "1 Halbton unter c!" },
    { name: "fis", rest: 6, hinweis: "1 Halbton über f!" },
    { name: "his (= c)", rest: 0, hinweis: "1 Halbton über h!" },
    { name: "fes (= e)", rest: 4, hinweis: "1 Halbton unter f!" },
    { name: "es", rest: 3, hinweis: "1 Halbton unter e!" }
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= ziele.length) {
      abschliessenSpiel("kap31_3", 160, "Tasten-Labyrinth-Champion! 🎹🦅", "Du findest jede normale und geheime Taste blitzschnell!");
      return;
    }
    const akt = ziele[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>31.3 Gipfelflug · Tasten-Labyrinth</span><span>Taste ${idx + 1} / ${ziele.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🎹🧭</div>
        <h2>Drücke die Taste: <span style="color:#6d28d9; font-weight:900;">${akt.name}</span></h2>
        <div id="kap31-3-klavier" style="max-width:440px; margin:12px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || `Tipp: ${akt.hinweis}`}</p>
      </div>`;

    baueKlaviatur("kap31-3-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap31Ton(midi, true);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Volltreffer auf der Klaviatur! 🎹✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render(`Daneben – ${akt.hinweis} ❌`);
        }
      }
    });
  };
  render();
}
// 31.4 Schatzkarten-Code: C-Dur, F-Dur (♭) & G-Dur (♯) mit Taktstrich-Regel im Mix!
function starteKap31Schatz() {
  const codes = Array.of(
    {
      tonart: "F",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 4, aufloesung: true, farbe: "#16a34a", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      frage: "F-Dur (Generalvorzeichen ♭): Takt 1 hat ♮ (h') – wie heisst die rote Note im 2. Takt?",
      name: "b'",
      midi: 70,
      opt: Array.of("b'", "h'", "ces'' (= h')", "a'")
    },
    {
      tonart: "G",
      taktstrichNach: null,
      noten: Array.of(
        { stufe: 1, aufloesung: true, farbe: "#d97706", mitHals: true },
        { stufe: 1, farbe: "#dc2626", mitHals: true }
      ),
      frage: "G-Dur (Generalvorzeichen ♯): Kein Taktstrich dazwischen! Wie heisst die rote Note 2?",
      name: "f'",
      midi: 65,
      opt: Array.of("f'", "fis'", "eis' (= f')", "e'")
    },
    {
      tonart: "",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 4, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      frage: "C-Dur: Note 1 ist his' – wie heisst die rote Note 2 hinter dem Taktstrich?",
      name: "h'",
      midi: 71,
      opt: Array.of("h'", "his' (= c'')", "b'", "c''")
    },
    {
      tonart: "G",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 8, aufloesung: true, farbe: "#d97706", mitHals: true },
        { stufe: 8, farbe: "#dc2626", mitHals: true }
      ),
      frage: "G-Dur: Note 1 hat ♮ (f'') – wie heisst die rote Note 2 im nächsten Takt?",
      name: "fis''",
      midi: 78,
      opt: Array.of("fis''", "f''", "g''", "e''")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= codes.length) {
      abschliessenSpiel("kap31_4", 160, "Schatzkarten-Code-Meister:in! 🗺️🦅", "Generalvorzeichen und Taktstrich-Regel sitzen bombenfest!");
      return;
    }
    const akt = codes[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap31_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>31.4 Gipfelflug · Schatzkarten-Code</span><span>Code ${idx + 1} / ${codes.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🗺️🔐</div>
        <h2>${akt.frage}</h2>
        <div id="kap31-4-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau immer vorne auf die Tonart und auf den roten Taktstrich!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap31-4-noten", {
      schluessel: "violin",
      tonart: akt.tonart,
      taktstrichNach: akt.taktstrichNach,
      noten: akt.noten
    });
  };

  window.checkKap31_4 = (optIdx) => {
    const akt = codes[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap31Ton(akt.midi, true);
      idx++;
      render("Schatz-Schloss geöffnet! 🗺️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Nach dem roten Taktstrich gilt wieder das Generalvorzeichen vorne! ❌");
    }
  };
  render();
}
// 31.5 Tiefsee- & Groove-Check: Bassschlüssel (F bis d') + Back-Beat & Off-Beat im Wechsel!
function starteKap31TiefseeGroove() {
  const aufgaben = Array.of(
    {
      typ: "bass",
      note: { stufe: 6, farbe: "#f97316", mitHals: true },
      frage: "Bassschlüssel («Gustav Hat Den Frack An»): Welche Note sitzt auf der 4. Linie?",
      name: "f (kleines f)",
      midi: 53,
      opt: Array.of("d''", "G (grosses G)", "f (kleines f)", "a")
    },
    {
      typ: "groove",
      frage: "Groove-Check: Auf welchen Zählzeiten klatscht man den Pop- & Rock-Back-Beat?",
      name: "Auf 2 und 4",
      midi: 67,
      opt: Array.of("Auf 1 und 3", "Auf 2 und 4", "Immer auf +", "Nur auf 1")
    },
    {
      typ: "bass",
      note: { stufe: 3, farbe: "#16a34a", mitHals: true },
      frage: "Bassschlüssel («Alle Clowns Essen Gemüse»): Welche Note sitzt im 2. Zwischenraum?",
      name: "c (kleines c)",
      midi: 48,
      opt: Array.of("a'", "A (grosses A)", "e", "c (kleines c)")
    },
    {
      typ: "groove",
      frage: "Reggae-Rakete: Wo liegt der typische Off-Beat beim Zählen «1 + 2 + 3 + 4 +»?",
      name: "Immer auf dem «+» dazwischen",
      midi: 72,
      opt: Array.of("Immer auf dem «+» dazwischen", "Immer auf der 1", "Auf 1 und 3", "Nur auf der 4")
    },
    {
      typ: "bass",
      note: { stufe: -1, farbe: "#0284c7", mitHals: true },
      frage: "Tiefsee-Check: Welche tiefe Bass-Note hängt ganz unter der untersten Linie?",
      name: "F (grosses F)",
      midi: 41,
      opt: Array.of("G (grosses G)", "F (grosses F)", "d'", "c'")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap31_5", 180, "Tiefsee- & Groove-Ass! 🚀🌊", "Du wechselst mühelos zwischen Bassschlüssel und Band-Grooves!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap31_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>31.5 Gipfelflug · Tiefsee & Groove</span><span>Check ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">${akt.typ === "bass" ? "🌊𝄢" : "🚀🥁"}</div>
        <h2>${akt.frage}</h2>
        ${akt.typ === "bass" ? `<div id="kap31-5-noten" style="max-width:460px; margin:8px auto;"></div>` : ""}
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Nutze die Bass-Merksprüche und dein Zähl-Raster 1 + 2 + 3 + 4 +!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    if (akt.typ === "bass") {
      renderNotenSystem("kap31-5-noten", {
        schluessel: "bass",
        noten: Array.of(akt.note)
      });
    }
  };

  window.checkKap31_5 = (optIdx) => {
    const akt = aufgaben[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap31Ton(akt.midi, true);
      idx++;
      render("Check bestanden! 🚀✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Denk an «Gustav Hat Den Frack An» / «Alle Clowns Essen Gemüse» und 1 + 2 + 3 + 4 +! ❌");
    }
  };
  render();
}

// 31.6 Adler-Meisterprüfung: Das grosse Stufe-5-Finale (3 Herzen!)
function starteKap31Finale() {
  const fragen = Array.of(
    {
      schluessel: "violin",
      tonart: "",
      note: { stufe: 2, akzent: true, farbe: "#ea580c", mitHals: true },
      frage: "Prüfung 1 (Akzent): Was verlangt das Zeichen > bei dieser Note?",
      opt: Array.of("Diesen Ton kräftig betonen (Akzent)", "Den Ton ganz leise flüstern", "Einen Halbton tiefer spielen", "Eine Pause machen"),
      richtig: 0,
      midi: 67
    },
    {
      schluessel: "violin",
      tonart: "",
      note: { stufe: 4, kreuz: true, farbe: "#4f46e5", mitHals: true },
      frage: "Prüfung 2 (Geheimagenten): Welcher Doppelagent sitzt hier auf der mittleren Linie?",
      opt: Array.of("his' (= c'')", "h'", "b'", "cis''"),
      richtig: 0,
      midi: 72
    },
    {
      schluessel: "violin",
      tonart: "F",
      note: { stufe: 4, farbe: "#16a34a", mitHals: true },
      frage: "Prüfung 3 (Schatzkarten): F-Dur hat vorne 1 ♭ – wie heisst diese Note?",
      opt: Array.of("b'", "h'", "ces'' (= h')", "a'"),
      richtig: 0,
      midi: 70
    },
    {
      schluessel: "bass",
      tonart: "",
      note: { stufe: 0, farbe: "#0284c7", mitHals: true },
      frage: "Prüfung 4 (Bassschlüssel): «Gustav Hat Den Frack An» – welche Note sitzt auf der untersten Linie?",
      opt: Array.of("G (grosses G)", "F (grosses F)", "e'", "H (grosses H)"),
      richtig: 0,
      midi: 43
    },
    {
      schluessel: "bass",
      tonart: "",
      note: { stufe: 10, be: true, farbe: "#7c3aed", mitHals: true },
      frage: "Prüfung 5 (Bass & Agenten): Welcher Doppelagent sitzt auf der oberen Hilfslinie im Bass?",
      opt: Array.of("ces' (= h)", "c'", "cis'", "b"),
      richtig: 0,
      midi: 59
    },
    {
      schluessel: "violin",
      tonart: "",
      note: null,
      frage: "Prüfung 6 (Groove-Finale): Wo sitzen Back-Beat und Off-Beat im 4/4-Takt?",
      opt: Array.of("Back-Beat auf 2 & 4 · Off-Beat auf dem «+»", "Back-Beat auf 1 & 3 · Off-Beat auf 4", "Beide immer auf 1", "Nur im 3/8-Takt"),
      richtig: 0,
      midi: 76
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Gipfelsturm gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Gipfelflug!</p><button type="button" class="btn-primary" onclick="starteKap31Finale(true)">Adler-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap31_6", 250, "Adler-Gipfel-Meister:in! 🏆🦅", "Herzlichen Glückwunsch! Du hast die gesamte Stufe 5 (Kapitel 25–31) gemeistert und dein Stufe-5-Diplom freigeschaltet!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap31_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Adler-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🦅👑</div>
        <h2>${akt.frage}</h2>
        ${akt.note ? `<div id="kap31-6-noten" style="max-width:480px; margin:8px auto;"></div>` : ""}
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Zeig dein ganzes Wissen aus Stufe 5!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (akt.note) {
      renderNotenSystem("kap31-6-noten", {
        schluessel: akt.schluessel,
        tonart: akt.tonart,
        noten: Array.of(akt.note)
      });
    }
  };

  window.checkKap31_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap31Ton(akt.midi, true);
      idx++;
      render("Meister-Etappe geschafft! 🦅✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
