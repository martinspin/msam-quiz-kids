// =========================================================
// KAPITEL 33: Die Kreuz-Fährte (♯) – Geh Du Alter Esel Hole Fische & Leitton
// =========================================================

function spieleKap33Ton(midis, alsAkkord = false) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  midis.forEach((midi, idx) => {
    const t0 = ctx.currentTime + 0.02 + (alsAkkord ? 0 : idx * 0.22);
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.48);
  });
}

// Nutzt direkt euer originales renderNotenSystem (violin.svg + sharp.svg)!
function zeichneKap33Vorzeichen(containerId, anzahlKreuze = 2, hinweisText = "", beispielNote = null) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const tonartCode = anzahlKreuze === 1 ? "G" : anzahlKreuze === 2 ? "D" : anzahlKreuze === 3 ? "A" : "";
  // Stufe in renderNotenSystem: 1 = f' (1. Zwischenraum), 2 = g' (2. Linie)
  const notenListe = beispielNote
    ? Array.of({ stufe: beispielNote.stufe, farbe: "#0f172a", mitHals: true, label: "?" })
    : [];

  el.innerHTML = `
    <div style="max-width:460px; margin:8px auto;">
      <div id="${containerId}-svg"></div>
      ${hinweisText ? `<div style="font-size:13px; font-weight:800; color:#92400e; margin-top:4px;">${hinweisText}</div>` : ""}
    </div>`;

  renderNotenSystem(`${containerId}-svg`, {
    schluessel: "violin",
    tonart: tonartCode,
    noten: notenListe
  });
}


// 33.1 Merkspruch-Karte: Geh Du Alter Esel Hole Fische!
function starteKap33Merkspruch() {
  const fragen = Array.of(
    {
      kreuze: 1,
      hinweis: "1. Wort: GEH → G-Dur hat 1 Vorzeichen (fis)!",
      frage: "Wie lautet unser Merkspruch für die Kreuz-Tonarten (1 ♯, 2 ♯, 3 ♯, 4 ♯, 5 ♯, 6 ♯)?",
      opt: Array.of(
        "Geh Du Alter Esel Hole Fische",
        "Frische Brötchen Essen Asse Des Gesangs",
        "Gustav Hat Den Frack An",
        "Alle Clowns Essen Gemüse"
      ),
      richtig: 0,
      midis: Array.of(67, 71, 74)
    },
    {
      kreuze: 2,
      hinweis: "1. Geh (1 ♯) · 2. DU (2 ♯) → D-Dur!",
      frage: "«Geh (1) – Du (2)»: Wie viele Vorzeichen (♯) stehen bei D-Dur vorne im System?",
      opt: Array.of("1 Kreuz", "3 Kreuze", "2 Kreuze", "0 Kreuze"),
      richtig: 2,
      midis: Array.of(62, 66, 69)
    },
    {
      kreuze: 3,
      hinweis: "1. Geh (1 ♯) · 2. Du (2 ♯) · 3. ALTER (3 ♯) → A-Dur!",
      frage: "«Geh (1) – Du (2) – Alter (3)»: Welche Tonart hat 3 Kreuze vorne im System?",
      opt: Array.of("G-Dur", "D-Dur", "E-Dur", "A-Dur"),
      richtig: 3,
      midis: Array.of(69, 73, 76)
    },
    {
      kreuze: 2,
      hinweis: "Leitton-Regel: Direkt 1 Halbton unter dem Grundton liegt das neue Kreuz!",
      frage: "Welcher Ton ist in jeder Kreuz-Tonart das neue Kreuz?",
      opt: Array.of(
        "Der tiefste Ton",
        "Der Leitton (7. Stufe = 1 Halbton unter dem Grundton)",
        "Immer das C",
        "Der 3. Ton"
      ),
      richtig: 1,
      midis: Array.of(61, 62)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap33_1", 130, "Merkspruch-Ass! 📜♯", "Geh (G=1♯) · Du (D=2♯) · Alter (A=3♯) · Esel · Hole · Fische – und jedes neue ♯ ist der Leitton!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap33_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>33.1 Merkspruch-Karte (♯)</span><span>Karte ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#fef3c7; border:2px solid #f59e0b; border-radius:14px; padding:8px 12px; font-size:14px; font-weight:900; color:#92400e; margin:6px 0;">
          🦊 Merkspruch: <strong>G</strong>eh (1♯) · <strong>D</strong>u (2♯) · <strong>A</strong>lter (3♯) · <strong>E</strong>sel (4♯) · <strong>H</strong>ole (5♯) · <strong>F</strong>ische (6♯)
        </div>
        <div id="kap33-1-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf die Vorzeichen direkt nach dem Violinschlüssel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap33Vorzeichen("kap33-1-vz", akt.kreuze, akt.hinweis);
  };

  window.checkKap33_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap33Ton(akt.midis, true);
      idx++;
      render("Volltreffer! 📜✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Wörter: Geh (1) – Du (2) – Alter (3)! ❌");
    }
  };
  render();
}
// 33.2 D-Dur Spur: 2 Vorzeichen (fis von G-Dur + Leitton cis von D-Dur!)
function starteKap33DDur() {
  const aufgaben = Array.of(
    {
      frage: "«Geh (1) – Du (2)»: Wie viele Vorzeichen stehen bei D-Dur vorne im System?",
      opt: Array.of("1 Kreuz", "2 Kreuze", "3 Kreuze", "0 Kreuze"),
      richtig: 1,
      midis: Array.of(62, 66, 69)
    },
    {
      frage: "D-Dur übernimmt «fis» von G-Dur. Welcher Ton ist der Leitton von D (1 Halbton unter d)?",
      opt: Array.of("gis", "dis", "cis", "ais"),
      richtig: 2,
      midis: Array.of(61, 62)
    },
    {
      frage: "Welche beiden Vorzeichen stehen bei D-Dur direkt nach dem Violinschlüssel?",
      opt: Array.of("fis und cis", "cis und gis", "fis und gis", "b und es"),
      richtig: 0,
      midis: Array.of(62, 66, 69, 74)
    },
    {
      frage: "Wie lange gelten die Vorzeichen (fis und cis) vorne am Zeilenanfang?",
      opt: Array.of(
        "Nur für die allererste Note",
        "Für das ganze Stück in jedem Takt – bis ein Auflösungszeichen (♮) kommt",
        "Nur im 1. Takt",
        "Gar nicht"
      ),
      richtig: 1,
      midis: Array.of(62, 66, 69)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap33_2", 140, "D-Dur-Spurenleser:in! 🦊♯♯", "D-Dur («Du» = 2 ♯): fis + Leitton cis als Vorzeichen!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap33_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>33.2 D-Dur Spur (2 Vorzeichen)</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap33-2-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Leitton-Trick: 1 Halbton unter D liegt das cis!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap33Vorzeichen("kap33-2-vz", 2, "D-Dur Vorzeichen: fis (5. Linie) & cis (3. Zwischenraum)");
  };

  window.checkKap33_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap33Ton(akt.midis, false);
      idx++;
      render("D-Dur-Spur geknackt! 🦊✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau auf die beiden Vorzeichen oben im Notensystem: fis und cis! ❌");
    }
  };
  render();
}
// 33.3 A-Dur Gipfel: 3 Vorzeichen (fis, cis + Leitton gis von A-Dur!)
function starteKap33ADur() {
  const aufgaben = Array.of(
    {
      frage: "«Geh (1) – Du (2) – Alter (3)»: Wie viele Vorzeichen stehen bei A-Dur vorne im System?",
      opt: Array.of("2 Kreuze", "1 Kreuz", "3 Kreuze", "4 Kreuze"),
      richtig: 2,
      midis: Array.of(69, 73, 76)
    },
    {
      frage: "A-Dur übernimmt fis und cis von D-Dur. Welcher Ton ist der Leitton von A (1 Halbton unter a)?",
      opt: Array.of("gis", "dis", "ais", "es"),
      richtig: 0,
      midis: Array.of(68, 69)
    },
    {
      frage: "Welche 3 Vorzeichen stehen bei A-Dur direkt nach dem Violinschlüssel?",
      opt: Array.of("cis, gis, dis", "fis, gis, ais", "b, es, as", "fis, cis, gis"),
      richtig: 3,
      midis: Array.of(69, 73, 76, 81)
    },
    {
      frage: "Du siehst 3 Kreuze vorne (das letzte ist gis). Wie findest du mit dem Leitton-Trick sofort die Dur-Tonart?",
      opt: Array.of(
        "Man geht vom letzten Kreuz (gis) 1 Halbton nach OBEN → A-Dur!",
        "Man geht 3 Halbtöne nach unten",
        "Man zählt alle Linien",
        "Es ist immer C-Dur"
      ),
      richtig: 0,
      midis: Array.of(68, 69)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap33_3", 150, "A-Dur-Gipfelstürmer:in! 🏔️♯♯♯", "A-Dur («Alter» = 3 ♯): fis, cis + Leitton gis sitzt!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap33_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>33.3 A-Dur Gipfel (3 Vorzeichen)</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap33-3-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Leitton-Trick: 1 Halbton unter A liegt das gis!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap33Vorzeichen("kap33-3-vz", 3, "A-Dur Vorzeichen: fis, cis & gis (über der 5. Linie)");
  };

  window.checkKap33_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap33Ton(akt.midis, false);
      idx++;
      render("Gipfel erreicht! 🏔️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau auf die 3 Vorzeichen im Bild: fis, cis und gis! ❌");
    }
  };
  render();
}
// 33.4 Kreuz-Vorzeichen-Scanner: Vorzeichen + Note im Takt erkennen!
// Nutzt direkt euer originales renderNotenSystem (violin.svg + sharp.svg)!
function zeichneKap33Vorzeichen(containerId, anzahlKreuze = 2, hinweisText = "", beispielNote = null) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const tonartCode = anzahlKreuze === 1 ? "G" : anzahlKreuze === 2 ? "D" : anzahlKreuze === 3 ? "A" : "";
  const notenListe = beispielNote
    ? Array.of({ stufe: beispielNote.stufe, farbe: "#0f172a", mitHals: true, label: "?" })
    : Array.of();

  el.innerHTML = `
    <div style="max-width:460px; margin:8px auto;">
      <div id="${containerId}-svg"></div>
      ${hinweisText ? `<div style="font-size:13px; font-weight:800; color:#92400e; margin-top:4px;">${hinweisText}</div>` : ""}
    </div>`;

  renderNotenSystem(`${containerId}-svg`, {
    schluessel: "violin",
    tonart: tonartCode,
    noten: notenListe
  });
}

// 33.4 Kreuz-Vorzeichen-Scanner: Vorzeichen + Note im Takt erkennen!
function starteKap33Scanner() {
  const scans = Array.of(
    {
      kreuze: 1,
      note: null,
      hinweis: "1 Vorzeichen (fis) → 1 Halbton höher als fis = ?",
      frage: "Scanner-Bild 1: 1 Kreuz vorne (fis). Welche Dur-Tonart ist das?",
      opt: Array.of("D-Dur", "G-Dur", "A-Dur", "C-Dur"),
      richtig: 1,
      midis: Array.of(67, 71, 74)
    },
    {
      kreuze: 2,
      note: null,
      hinweis: "2 Vorzeichen (fis, cis) → 1 Halbton höher als cis = ?",
      frage: "Scanner-Bild 2: 2 Kreuze vorne (fis, cis). Welche Dur-Tonart ist das?",
      opt: Array.of("D-Dur", "G-Dur", "A-Dur", "F-Dur"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      kreuze: 3,
      note: null,
      hinweis: "3 Vorzeichen (fis, cis, gis) → 1 Halbton höher als gis = ?",
      frage: "Scanner-Bild 3: 3 Kreuze vorne (fis, cis, gis). Welche Dur-Tonart ist das?",
      opt: Array.of("G-Dur", "D-Dur", "E-Dur", "A-Dur"),
      richtig: 3,
      midis: Array.of(69, 73, 76)
    },
    {
      kreuze: 2,
      note: { stufe: 1 },
      hinweis: "D-Dur (fis & cis vorne) · Im Takt steht ein f' (1. Zwischenraum)!",
      frage: "Vorne stehen fis & cis (D-Dur). Im Takt steht ein f' ohne eigenes Kreuz. Wie spielst du diese Note?",
      opt: Array.of("Als weisses f'", "Als ges'", "Als fis' (wegen dem Vorzeichen vorne!)", "Als e'"),
      richtig: 2,
      midis: Array.of(66)
    },
    {
      kreuze: 3,
      note: { stufe: 2 },
      hinweis: "A-Dur (fis, cis & gis vorne) · Im Takt steht ein g' (2. Linie)!",
      frage: "Vorne stehen fis, cis & gis (A-Dur). Im Takt steht ein g' ohne eigenes Kreuz. Wie spielst du es?",
      opt: Array.of("Als gis' (weil gis vorne als Vorzeichen steht!)", "Als weisses g'", "Als as'", "Als fis'"),
      richtig: 0,
      midis: Array.of(68)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= scans.length) {
      abschliessenSpiel("kap33_4", 160, "Vorzeichen-Scanner-Profi! 🔍♯", "Du liest Vorzeichen am Zeilenanfang wie ein echter Noten-Detektiv!");
      return;
    }
    const akt = scans[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap33_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>33.4 Kreuz-Vorzeichen-Scanner</span><span>Scan ${idx + 1} / ${scans.length}</span></div>
        <div id="kap33-4-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Leitton-Trick: Vom letzten Kreuz 1 Halbton hoch = Grundton!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap33Vorzeichen("kap33-4-vz", akt.kreuze, akt.hinweis, akt.note);
  };

  window.checkKap33_4 = (optIdx) => {
    const akt = scans[idx];
    if (optIdx === akt.richtig) {
      spieleKap33Ton(akt.midis, true);
      idx++;
      render("Scan erfolgreich! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau oben auf die Vorzeichen nach dem Violinschlüssel! ❌");
    }
  };
  render();
}

// 33.5 D-Dur & A-Dur auf dem Klavier spielen
function starteKap33Klavier() {
  const missionen = Array.of(
    { titel: "Spiele den D-Dur-Dreiklang (d' – fis' – a')! Vergiss das Vorzeichen fis' nicht!", ziel: Array.of(62, 66, 69) },
    { titel: "Spiele die 3 Vorzeichen von A-Dur: fis' – cis' – gis'!", ziel: Array.of(66, 61, 68) },
    { titel: "Spiele den A-Dur-Dreiklang (a – cis' – e')! Vergiss das Vorzeichen cis' nicht!", ziel: Array.of(57, 61, 64) }
  );
  let idx = 0;
  let schritt = 0;

  const render = (fb = "") => {
    if (idx >= missionen.length) {
      abschliessenSpiel("kap33_5", 180, "Kreuz-Klaviatur-Ass! 🎹♯", "D-Dur und A-Dur sitzen auf den weissen und schwarzen Tasten!");
      return;
    }
    const akt = missionen[idx];
    const gespielte = akt.ziel.slice(0, schritt);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>33.5 D-Dur & A-Dur auf dem Klavier</span><span>Mission ${idx + 1} / ${missionen.length}</span></div>
        <div style="font-size:36px; margin:2px 0;">🎹♯</div>
        <h2>${akt.titel}</h2>
        <div style="font-size:15px; font-weight:800; color:#d97706; margin:4px 0;">Fortschritt: ${schritt} / ${akt.ziel.length} Töne</div>
        <div id="kap33-5-klavier" style="max-width:440px; margin:12px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Kreuz (♯) = immer die schwarze Taste direkt rechts daneben!"}</p>
      </div>`;

    baueKlaviatur("kap33-5-klavier", {
      startMidi: 57,
      endMidi: 74,
      highlightMidis: gespielte,
      zeigeNotennamen: true,
      onKeyClick: (midi) => {
        spieleKap33Ton(Array.of(midi), true);
        if (midi === akt.ziel[schritt]) {
          schritt++;
          if (schritt >= akt.ziel.length) {
            setTimeout(() => spieleKap33Ton(akt.ziel, true), 260);
            idx++;
            schritt = 0;
            render("Akkord erklingt! Weiter zur nächsten Mission! 🎹✅");
          } else {
            render("Richtiger Ton! Weiter zum nächsten! ✅");
          }
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Fast! Denk an das Kreuz (♯ = halbton höher / rechts)! ❌");
        }
      }
    });
  };
  render();
}
// 33.6 Kreuz-Fährten-Finale (3 Herzen!)
function starteKap33Finale() {
  const fragen = Array.of(
    {
      kreuze: 1,
      frage: "Prüfung 1: «Geh Du Alter Esel Hole Fische» – welche Tonart hat 1 Vorzeichen (fis)?",
      opt: Array.of("D-Dur", "G-Dur", "A-Dur", "F-Dur"),
      richtig: 1,
      midis: Array.of(67, 71, 74)
    },
    {
      kreuze: 2,
      frage: "Prüfung 2: Welche 2 Vorzeichen stehen vorne bei D-Dur («Du» = 2 ♯)?",
      opt: Array.of("fis und cis", "cis und gis", "fis und gis", "b und es"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      kreuze: 3,
      frage: "Prüfung 3: Welcher Leitton kommt bei A-Dur («Alter» = 3 ♯) neu dazu?",
      opt: Array.of("dis", "ais", "gis", "es"),
      richtig: 2,
      midis: Array.of(68, 69)
    },
    {
      kreuze: 3,
      frage: "Prüfung 4: Leitton-Trick – das letzte Kreuz vorne ist «gis». 1 Halbton darüber liegt:",
      opt: Array.of("G-Dur", "D-Dur", "E-Dur", "A-Dur"),
      richtig: 3,
      midis: Array.of(69, 73, 76)
    },
    {
      kreuze: 2,
      frage: "Prüfung 5: Wo stehen Vorzeichen im Notensystem?",
      opt: Array.of(
        "Ganz am Schluss",
        "Direkt nach dem Notenschlüssel am Anfang jeder Zeile",
        "Nur unter den Noten",
        "Nur im 1. Takt"
      ),
      richtig: 1,
      midis: Array.of(62, 66, 69)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔♯</div><h2>Kreuz-Finale gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap33Finale()">Kreuz-Fährten-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap33_6", 210, "Kreuz-Fährten-Meister:in! 🏆♯", "Geh (1♯) · Du (2♯) · Alter (3♯) · Esel · Hole · Fische + Leitton-Regel gemeistert!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap33_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Kreuz-Fährten-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div id="kap33-6-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Geh Du Alter Esel Hole Fische · Jedes neue ♯ ist der Leitton!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap33Vorzeichen("kap33-6-vz", akt.kreuze);
  };

  window.checkKap33_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap33Ton(akt.midis, true);
      idx++;
      render("Meister-Treffer! ♯✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
