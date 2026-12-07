// =========================================================
// KAPITEL 34: Die Be-Fährte (♭) – Frida, Berta, Esther assen Dessert gestern & Gleitton
// =========================================================

function spieleKap34Ton(midis, alsAkkord = false) {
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

// Nutzt direkt euer originales renderNotenSystem (violin.svg + flat.svg)!
function zeichneKap34Vorzeichen(containerId, anzahlBes = 2, hinweisText = "", beispielNote = null) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const tonartCode = anzahlBes === 1 ? "F" : anzahlBes === 2 ? "B" : anzahlBes === 3 ? "Es" : "";
  // Stufen in renderNotenSystem: 2 = g' (2. Linie), 3 = a' (2. Lücke), 4 = h' (3. Linie), 7 = e'' (4. Lücke)
  const notenListe = beispielNote
    ? Array.of({ stufe: beispielNote.stufe, farbe: "#0f172a", mitHals: true, label: "?" })
    : Array.of();

  el.innerHTML = `
    <div style="max-width:460px; margin:8px auto;">
      <div id="${containerId}-svg"></div>
      ${hinweisText ? `<div style="font-size:13px; font-weight:800; color:#115e59; margin-top:4px;">${hinweisText}</div>` : ""}
    </div>`;

  renderNotenSystem(`${containerId}-svg`, {
    schluessel: "violin",
    tonart: tonartCode,
    noten: notenListe
  });
}

// 34.1 Merkspruch-Karte: Frida, Berta, Esther assen Dessert gestern!
function starteKap34Merkspruch() {
  const fragen = Array.of(
    {
      bes: 1,
      hinweis: "1. Wort: FRIDA → F-Dur hat 1 Vorzeichen (b)!",
      frage: "Wie lautet unser Merkspruch für die Be-Tonarten (1 ♭, 2 ♭, 3 ♭, 4 ♭, 5 ♭, 6 ♭)?",
      opt: Array.of(
        "Geh Du Alter Esel Hole Fische",
        "Frida, Berta, Esther assen Dessert gestern",
        "Gustav Hat Den Frack An",
        "Alle Clowns Essen Gemüse"
      ),
      richtig: 1,
      midis: Array.of(65, 69, 72)
    },
    {
      bes: 2,
      hinweis: "1. Frida (1 ♭) · 2. BERTA (2 ♭) → B-Dur!",
      frage: "«Frida (1) – Berta (2)»: Wie viele Vorzeichen (♭) stehen bei B-Dur nach dem Violinschlüssel?",
      opt: Array.of("1 Be", "3 Bes", "2 Bes", "0 Bes"),
      richtig: 2,
      midis: Array.of(58, 62, 65)
    },
    {
      bes: 3,
      hinweis: "1. Frida (1 ♭) · 2. Berta (2 ♭) · 3. ESTHER (3 ♭) → Es-Dur!",
      frage: "«Frida (1) – Berta (2) – Esther (3)»: Welche Tonart hat 3 Bes nach dem Violinschlüssel?",
      opt: Array.of("Es-Dur", "B-Dur", "F-Dur", "As-Dur"),
      richtig: 0,
      midis: Array.of(63, 67, 70)
    },
    {
      bes: 2,
      hinweis: "Gleitton-Regel: Der 4. Ton der Tonleiter ist jeweils das neue Be!",
      frage: "Welcher Ton der Tonleiter ist in jeder Be-Tonart das neue Be?",
      opt: Array.of(
        "Der 1. Ton (Grundton)",
        "Der Gleitton (4. Ton der Tonleiter)",
        "Der 7. Ton (Leitton)",
        "Immer das C"
      ),
      richtig: 1,
      midis: Array.of(58, 60, 62, 63)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap34_1", 130, "Be-Merkspruch-Ass! 📜♭", "Frida (F=1♭) · Berta (B=2♭) · Esther (Es=3♭) assen Dessert gestern – und der Gleitton (4. Ton) ist das neue Be!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap34_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>34.1 Merkspruch-Karte (♭)</span><span>Karte ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#ccfbf1; border:2px solid #0d9488; border-radius:14px; padding:8px 12px; font-size:14px; font-weight:900; color:#115e59; margin:6px 0;">
          🦊 Merkspruch: <strong>F</strong>rida (1♭), <strong>B</strong>erta (2♭), <strong>Es</strong>ther (3♭) <strong>as</strong>sen <strong>Des</strong>sert <strong>ges</strong>tern
        </div>
        <div id="kap34-1-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf die Vorzeichen direkt nach dem Violinschlüssel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap34Vorzeichen("kap34-1-vz", akt.bes, akt.hinweis);
  };

  window.checkKap34_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap34Ton(akt.midis, true);
      idx++;
      render("Volltreffer! 📜✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Wörter: Frida (1) – Berta (2) – Esther (3)! ❌");
    }
  };
  render();
}
// 34.2 B-Dur Pfad: 2 Vorzeichen (b von F-Dur + Gleitton es als 4. Ton von B-Dur!)
function starteKap34BDur() {
  const aufgaben = Array.of(
    {
      frage: "«Frida (1) – Berta (2)»: Wie viele Vorzeichen (♭) stehen bei B-Dur nach dem Violinschlüssel?",
      opt: Array.of("1 Be", "2 Bes", "3 Bes", "0 Bes"),
      richtig: 1,
      midis: Array.of(58, 62, 65)
    },
    {
      frage: "B-Dur übernimmt das «b» von F-Dur. Welcher Ton ist der Gleitton (4. Ton: B – C – D – ?)?",
      opt: Array.of("as", "des", "es", "ges"),
      richtig: 2,
      midis: Array.of(58, 60, 62, 63)
    },
    {
      frage: "Welche beiden Vorzeichen stehen bei B-Dur direkt nach dem Violinschlüssel?",
      opt: Array.of("b und es", "es und as", "fis und cis", "b und as"),
      richtig: 0,
      midis: Array.of(58, 62, 65, 70)
    },
    {
      frage: "Wie lange gelten die Vorzeichen (b und es) nach dem Violinschlüssel?",
      opt: Array.of(
        "Nur für die allererste Note",
        "Für das ganze Stück in jedem Takt – bis ein Auflösungszeichen (♮) kommt",
        "Nur im 1. Takt",
        "Gar nicht"
      ),
      richtig: 1,
      midis: Array.of(58, 62, 65)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap34_2", 140, "B-Dur-Pfadfinder:in! 🌲♭♭", "B-Dur («Berta» = 2 ♭): b + Gleitton es (4. Ton) als Vorzeichen sitzt!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap34_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>34.2 B-Dur Pfad (2 Vorzeichen)</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap34-2-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Gleitton-Trick: B (1) – C (2) – D (3) – Es (4 = neues Be)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap34Vorzeichen("kap34-2-vz", 2, "B-Dur Vorzeichen nach dem Violinschlüssel: b & es");
  };

  window.checkKap34_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap34Ton(akt.midis, false);
      idx++;
      render("B-Dur-Pfad gemeistert! 🌲✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle 4 Schritte ab B hoch: B (1) – C (2) – D (3) – Es (4)! ❌");
    }
  };
  render();
}
// 34.3 Es-Dur Höhle: 3 Vorzeichen (b, es + Gleitton as als 4. Ton von Es-Dur!)
function starteKap34EsDur() {
  const aufgaben = Array.of(
    {
      frage: "«Frida (1) – Berta (2) – Esther (3)»: Wie viele Vorzeichen (♭) stehen bei Es-Dur nach dem Violinschlüssel?",
      opt: Array.of("2 Bes", "1 Be", "3 Bes", "4 Bes"),
      richtig: 2,
      midis: Array.of(63, 67, 70)
    },
    {
      frage: "Es-Dur übernimmt b und es von B-Dur. Welcher Ton ist der Gleitton (4. Ton: Es – F – G – ?)?",
      opt: Array.of("as", "des", "ges", "ces"),
      richtig: 0,
      midis: Array.of(63, 65, 67, 68)
    },
    {
      frage: "Welche 3 Vorzeichen stehen bei Es-Dur direkt nach dem Violinschlüssel?",
      opt: Array.of("es, as, des", "fis, cis, gis", "b, as, ges", "b, es, as"),
      richtig: 3,
      midis: Array.of(63, 67, 70, 75)
    },
    {
      frage: "Du siehst 3 Bes nach dem Violinschlüssel (b, es, as). Welches Be steht an vorletzter Stelle und verrät sofort die Tonart?",
      opt: Array.of(
        "es → also Es-Dur!",
        "b → also B-Dur",
        "as → also As-Dur",
        "F → also F-Dur"
      ),
      richtig: 0,
      midis: Array.of(63, 67, 70)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap34_3", 150, "Es-Dur-Schatzjäger:in! 💎♭♭♭", "Es-Dur («Esther» = 3 ♭): b, es + Gleitton as (4. Ton) gemeistert!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap34_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>34.3 Es-Dur Höhle (3 Vorzeichen)</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap34-3-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Gleitton-Trick: Es (1) – F (2) – G (3) – As (4 = neues Be)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap34Vorzeichen("kap34-3-vz", 3, "Es-Dur Vorzeichen nach dem Violinschlüssel: b, es & as");
  };

  window.checkKap34_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap34Ton(akt.midis, false);
      idx++;
      render("Schatz gefunden! 💎✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle 4 Schritte ab Es hoch: Es (1) – F (2) – G (3) – As (4)! ❌");
    }
  };
  render();
}
// 34.4 Be-Vorzeichen-Scanner: Vorzeichen + Note im Takt erkennen!
function starteKap34Scanner() {
  const scans = Array.of(
    {
      bes: 1,
      note: null,
      hinweis: "1 Vorzeichen (b) → 1. Wort: FRIDA = ?",
      frage: "Scanner-Bild 1: 1 Be nach dem Violinschlüssel (b). Welche Dur-Tonart ist das?",
      opt: Array.of("B-Dur", "F-Dur", "Es-Dur", "C-Dur"),
      richtig: 1,
      midis: Array.of(65, 69, 72)
    },
    {
      bes: 2,
      note: null,
      hinweis: "2 Vorzeichen (b, es) → 2. Wort: BERTA = ?",
      frage: "Scanner-Bild 2: 2 Bes nach dem Violinschlüssel (b, es). Welche Dur-Tonart ist das?",
      opt: Array.of("B-Dur", "F-Dur", "Es-Dur", "G-Dur"),
      richtig: 0,
      midis: Array.of(58, 62, 65)
    },
    {
      bes: 3,
      note: null,
      hinweis: "3 Vorzeichen (b, es, as) → 3. Wort: ESTHER = ?",
      frage: "Scanner-Bild 3: 3 Bes nach dem Violinschlüssel (b, es, as). Welche Dur-Tonart ist das?",
      opt: Array.of("B-Dur", "F-Dur", "As-Dur", "Es-Dur"),
      richtig: 3,
      midis: Array.of(63, 67, 70)
    },
    {
      bes: 2,
      note: { stufe: 7 },
      hinweis: "B-Dur (b & es vorne) · Im Takt steht ein e'' (4. Zwischenraum)!",
      frage: "Nach dem Violinschlüssel stehen b & es (B-Dur). Im Takt steht ein e'' ohne eigenes Versetzungszeichen. Wie spielst du es?",
      opt: Array.of("Als weisses e''", "Als fis''", "Als es'' (wegen dem Vorzeichen vorne!)", "Als d''"),
      richtig: 2,
      midis: Array.of(63)
    },
    {
      bes: 3,
      note: { stufe: 3 },
      hinweis: "Es-Dur (b, es & as vorne) · Im Takt steht ein a' (2. Zwischenraum)!",
      frage: "Nach dem Violinschlüssel stehen b, es & as (Es-Dur). Im Takt steht ein a' ohne eigenes Versetzungszeichen. Wie spielst du es?",
      opt: Array.of("Als as' (weil as vorne als Vorzeichen steht!)", "Als weisses a'", "Als b'", "Als g'"),
      richtig: 0,
      midis: Array.of(68)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= scans.length) {
      abschliessenSpiel("kap34_4", 160, "Be-Scanner-Profi! 🔍♭", "Du liest Be-Vorzeichen nach dem Violinschlüssel wie ein echter Noten-Detektiv!");
      return;
    }
    const akt = scans[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap34_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>34.4 Be-Vorzeichen-Scanner</span><span>Scan ${idx + 1} / ${scans.length}</span></div>
        <div id="kap34-4-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Frida (1♭), Berta (2♭), Esther (3♭) · Der Gleitton (4. Ton) ist das neue Be!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap34Vorzeichen("kap34-4-vz", akt.bes, akt.hinweis, akt.note);
  };

  window.checkKap34_4 = (optIdx) => {
    const akt = scans[idx];
    if (optIdx === akt.richtig) {
      spieleKap34Ton(akt.midis, true);
      idx++;
      render("Scan erfolgreich! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau oben auf die Vorzeichen nach dem Violinschlüssel! ❌");
    }
  };
  render();
}
// 34.5 B-Dur & Es-Dur auf dem Klavier spielen
function starteKap34Klavier() {
  const missionen = Array.of(
    { titel: "Spiele den B-Dur-Dreiklang (b – d' – f')! Vergiss das Vorzeichen b nicht!", ziel: Array.of(58, 62, 65) },
    { titel: "Spiele die 3 Vorzeichen von Es-Dur: b – es' – as'!", ziel: Array.of(58, 63, 68) },
    { titel: "Spiele den Es-Dur-Dreiklang (es' – g' – b')!", ziel: Array.of(63, 67, 70) }
  );
  let idx = 0;
  let schritt = 0;

  const render = (fb = "") => {
    if (idx >= missionen.length) {
      abschliessenSpiel("kap34_5", 180, "Be-Klaviatur-Ass! 🎹♭", "B-Dur und Es-Dur liegen dir jetzt perfekt in den Fingern!");
      return;
    }
    const akt = missionen[idx];
    const gespielte = akt.ziel.slice(0, schritt);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>34.5 B-Dur & Es-Dur auf dem Klavier</span><span>Mission ${idx + 1} / ${missionen.length}</span></div>
        <div style="font-size:36px; margin:2px 0;">🎹♭</div>
        <h2>${akt.titel}</h2>
        <div style="font-size:15px; font-weight:800; color:#0d9488; margin:4px 0;">Fortschritt: ${schritt} / ${akt.ziel.length} Töne</div>
        <div id="kap34-5-klavier" style="max-width:440px; margin:12px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Be (♭) = immer die schwarze Taste direkt links daneben!"}</p>
      </div>`;

    baueKlaviatur("kap34-5-klavier", {
      startMidi: 57,
      endMidi: 74,
      highlightMidis: gespielte,
      zeigeNotennamen: true,
      onKeyClick: (midi) => {
        spieleKap34Ton(Array.of(midi), true);
        if (midi === akt.ziel[schritt]) {
          schritt++;
          if (schritt >= akt.ziel.length) {
            setTimeout(() => spieleKap34Ton(akt.ziel, true), 260);
            idx++;
            schritt = 0;
            render("Akkord erklingt! Weiter zur nächsten Mission! 🎹✅");
          } else {
            render("Richtiger Ton! Weiter zum nächsten! ✅");
          }
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Fast! Denk an das Be (♭ = halbton tiefer / links)! ❌");
        }
      }
    });
  };
  render();
}
// 34.6 Be-Fährten-Finale (3 Herzen!)
function starteKap34Finale() {
  const fragen = Array.of(
    {
      bes: 1,
      frage: "Prüfung 1: «Frida, Berta, Esther assen Dessert gestern» – welche Tonart hat 1 Vorzeichen (b)?",
      opt: Array.of("B-Dur", "F-Dur", "Es-Dur", "G-Dur"),
      richtig: 1,
      midis: Array.of(65, 69, 72)
    },
    {
      bes: 2,
      frage: "Prüfung 2: Welche 2 Vorzeichen stehen bei B-Dur («Berta» = 2 ♭) nach dem Violinschlüssel?",
      opt: Array.of("b und es", "es und as", "fis und cis", "b und as"),
      richtig: 0,
      midis: Array.of(58, 62, 65)
    },
    {
      bes: 3,
      frage: "Prüfung 3: Welcher Gleitton (4. Ton: Es – F – G – ?) kommt bei Es-Dur («Esther» = 3 ♭) neu dazu?",
      opt: Array.of("des", "ges", "as", "ces"),
      richtig: 2,
      midis: Array.of(63, 65, 67, 68)
    },
    {
      bes: 3,
      frage: "Prüfung 4: Vorletztes-Be-Trick – nach dem Violinschlüssel stehen «b, es, as». Das vorletzte Be zeigt die Tonart:",
      opt: Array.of("B-Dur", "F-Dur", "As-Dur", "Es-Dur"),
      richtig: 3,
      midis: Array.of(63, 67, 70)
    },
    {
      bes: 2,
      frage: "Prüfung 5: Wo stehen die Vorzeichen einer Tonart im Notensystem?",
      opt: Array.of(
        "Ganz am Ende des Stücks",
        "Direkt nach dem Notenschlüssel am Anfang jeder Zeile",
        "Nur im 1. Takt",
        "Nur über den Noten"
      ),
      richtig: 1,
      midis: Array.of(58, 62, 65)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔♭</div><h2>Be-Finale gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap34Finale(true)">Be-Fährten-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap34_6", 210, "Be-Fährten-Meister:in! 🏆♭", "Frida (1♭) · Berta (2♭) · Esther (3♭) assen Dessert gestern + Gleitton-Regel gemeistert!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap34_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Be-Fährten-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div id="kap34-6-vz"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Frida, Berta, Esther assen Dessert gestern · Der Gleitton (4. Ton) ist das neue Be!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneKap34Vorzeichen("kap34-6-vz", akt.bes);
  };

  window.checkKap34_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap34Ton(akt.midis, true);
      idx++;
      render("Meister-Treffer! ♭✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
