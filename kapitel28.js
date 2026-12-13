// =========================================================
// KAPITEL 28: Die drei Schatzkarten (C-, F- & G-Dur)
// =========================================================

function spieleKap28Ton(midi) {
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
  gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.38);
}

// 28.1 Schatzkarte C-Insel: C-Dur (0 Generalvorzeichen) + neue Versetzungszeichen & Taktstrich!
function starteKap28CInsel() {
  const funde = Array.of(
    {
      noten: Array.of(
        { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 0, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Note 1 ist eis' – wie heisst die rote Note 2 nach dem Taktstrich?",
      name: "e'",
      midi: 64,
      opt: Array.of("e'", "eis' (= f')", "es'", "f'")
    },
    {
      noten: Array.of(
        { stufe: 4, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Beide Noten stehen im gleichen Takt! Wie heisst die rote Note 2?",
      name: "his' (= c'')",
      midi: 72,
      opt: Array.of("his' (= c'')", "h'", "b'", "cis''")
    },
    {
      noten: Array.of(
        { stufe: 5, be: true, farbe: "#7c3aed", mitHals: true },
        { stufe: 5, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Note 1 ist ces'' – wie heisst die rote Note 2 hinter dem Taktstrich?",
      name: "c''",
      midi: 72,
      opt: Array.of("c''", "ces'' (= h')", "cis''", "h'")
    },
    {
      noten: Array.of(
        { stufe: 1, be: true, farbe: "#7c3aed", mitHals: true },
        { stufe: 1, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Kein Taktstrich dazwischen! Wie heisst die rote Note 2?",
      name: "fes' (= e')",
      midi: 64,
      opt: Array.of("fes' (= e')", "f'", "fis'", "es'")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= funde.length) {
      abschliessenSpiel("kap28_1", 130, "C-Insel-Entdecker:in! 🏝️🗺️", "Stark! Du hast die neuen Versetzungszeichen und die Taktstrich-Mauer gemeistert!");
      return;
    }
    const akt = funde[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap28_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>28.1 Schatzkarte C-Insel (C-Dur · 0 Generalvorzeichen)</span><span>Wegpunkt ${idx + 1} / ${funde.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🏝️🧭</div>
        <h2>${akt.frage}</h2>
        <div id="kap28-1-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau genau: Trennt ein roter Taktstrich die beiden Takte?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap28-1-noten", {
      schluessel: "violin",
      tonart: "",
      taktstrichNach: akt.taktstrichNach,
      noten: akt.noten
    });
  };

  window.checkKap28_1 = (optIdx) => {
    const akt = funde[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap28Ton(akt.midi);
      idx++;
      render("Volltreffer! Taktregel sitzt! 🏝️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Prüf den roten Taktstrich: Versetzungszeichen gelten nur innerhalb eines Taktes! ❌");
    }
  };
  render();
}

// 28.2 Schatzkarte F-Wald: F-Dur (Generalvorzeichen ♭) + Versetzungszeichen & Taktstrich!
function starteKap28FWald() {
  const funde = Array.of(
    {
      noten: Array.of(
        { stufe: 4, aufloesung: true, farbe: "#16a34a", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Takt 1 hat ♮ (h') – wie heisst die rote Note im 2. Takt?",
      name: "b'",
      midi: 70,
      opt: Array.of("b'", "h'", "ces'' (= h')", "a'")
    },
    {
      noten: Array.of(
        { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 0, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Beide Noten sind im selben Takt! Wie heisst die rote Note 2?",
      name: "eis' (= f')",
      midi: 65,
      opt: Array.of("eis' (= f')", "e'", "es'", "fis'")
    },
    {
      noten: Array.of(
        { stufe: 5, be: true, farbe: "#7c3aed", mitHals: true },
        { stufe: 5, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Note 1 ist ces'' – wie heisst die rote Note 2 nach dem Taktstrich?",
      name: "c''",
      midi: 72,
      opt: Array.of("c''", "ces'' (= h')", "b'", "cis''")
    },
    {
      noten: Array.of(
        { stufe: 4, aufloesung: true, farbe: "#16a34a", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Kein Taktstrich dazwischen! Wie heisst die rote Note 2?",
      name: "h'",
      midi: 71,
      opt: Array.of("h'", "b'", "ces'' (= h')", "c''")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= funde.length) {
      abschliessenSpiel("kap28_2", 140, "F-Wald-Waldläufer:in! 🌲🗺️", "Generalvorzeichen ♭, Versetzungszeichen und Taktstrich – alles durchschaut!");
      return;
    }
    const akt = funde[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap28_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>28.2 Schatzkarte F-Wald (F-Dur · Generalvorzeichen ♭)</span><span>Spur ${idx + 1} / ${funde.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🌲🦌</div>
        <h2>${akt.frage}</h2>
        <div id="kap28-2-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Denk an das Generalvorzeichen ♭ vorne UND den roten Taktstrich!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap28-2-noten", {
      schluessel: "violin",
      tonart: "F",
      taktstrichNach: akt.taktstrichNach,
      noten: akt.noten
    });
  };

  window.checkKap28_2 = (optIdx) => {
    const akt = funde[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap28Ton(akt.midi);
      idx++;
      render("Wald-Spur geknackt! 🌲✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Nach dem Taktstrich gilt wieder das Generalvorzeichen ♭ (aus h wird b)! ❌");
    }
  };
  render();
}

// 28.3 Schatzkarte G-Gipfel: G-Dur (Generalvorzeichen ♯) + Versetzungszeichen & Taktstrich!
function starteKap28GGipfel() {
  const funde = Array.of(
    {
      noten: Array.of(
        { stufe: 1, aufloesung: true, farbe: "#d97706", mitHals: true },
        { stufe: 1, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Takt 1 hat ♮ (f') – wie heisst die rote Note im 2. Takt?",
      name: "fis'",
      midi: 66,
      opt: Array.of("fis'", "f'", "fes' (= e')", "g'")
    },
    {
      noten: Array.of(
        { stufe: 4, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 4, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: 0,
      frage: "Note 1 ist his' – wie heisst die rote Note 2 hinter dem Taktstrich?",
      name: "h'",
      midi: 71,
      opt: Array.of("h'", "his' (= c'')", "b'", "c''")
    },
    {
      noten: Array.of(
        { stufe: 1, aufloesung: true, farbe: "#d97706", mitHals: true },
        { stufe: 1, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Kein Taktstrich dazwischen! Wie heisst die rote Note 2?",
      name: "f'",
      midi: 65,
      opt: Array.of("f'", "fis'", "eis' (= f')", "e'")
    },
    {
      noten: Array.of(
        { stufe: 5, be: true, farbe: "#7c3aed", mitHals: true },
        { stufe: 5, farbe: "#dc2626", mitHals: true }
      ),
      taktstrichNach: null,
      frage: "Beide Noten stehen im selben Takt! Wie heisst die rote Note 2?",
      name: "ces'' (= h')",
      midi: 71,
      opt: Array.of("ces'' (= h')", "c''", "cis''", "h'")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= funde.length) {
      abschliessenSpiel("kap28_3", 140, "G-Gipfel-Stürmer:in! 🏔️🗺️", "Generalvorzeichen ♯, Versetzungszeichen und Taktstrich – du bist bereit für den Kompass!");
      return;
    }
    const akt = funde[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap28_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>28.3 Schatzkarte G-Gipfel (G-Dur · Generalvorzeichen ♯)</span><span>Fels ${idx + 1} / ${funde.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🏔️🦅</div>
        <h2>${akt.frage}</h2>
        <div id="kap28-3-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Denk an das Generalvorzeichen ♯ vorne UND den roten Taktstrich!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap28-3-noten", {
      schluessel: "violin",
      tonart: "G",
      taktstrichNach: akt.taktstrichNach,
      noten: akt.noten
    });
  };

  window.checkKap28_3 = (optIdx) => {
    const akt = funde[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap28Ton(akt.midi);
      idx++;
      render("Gipfel-Kristall gefunden! 🏔️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Nach dem Taktstrich gilt wieder das Generalvorzeichen ♯ (aus f wird fis)! ❌");
    }
  };
  render();
}

// 28.4 Vorzeichen-Kompass: Note in C-, F- oder G-Dur lesen & auf der Klaviatur drücken!
function starteKap28Kompass() {
  const aufgaben = Array.of(
    { tonart: "F", titel: "F-Dur (1 ♭)", note: { stufe: 4, farbe: "#0d9488", mitHals: true }, rest: 10, hint: "F-Dur hat ein ♭ – aus h' wird die schwarze Taste b!" },
    { tonart: "G", titel: "G-Dur (1 ♯)", note: { stufe: 1, farbe: "#0d9488", mitHals: true }, rest: 6, hint: "G-Dur hat ein ♯ – aus f' wird die schwarze Taste fis!" },
    { tonart: "", titel: "C-Dur (kein Vorzeichen)", note: { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true }, rest: 5, hint: "Da steht ein ♯ vor dem e' -> eis' = weisse Taste f!" },
    { tonart: "F", titel: "F-Dur (1 ♭)", note: { stufe: 4, aufloesung: true, farbe: "#ea580c", mitHals: true }, rest: 11, hint: "Das ♮ hebt das ♭ auf -> spiele die weisse Taste h!" },
    { tonart: "G", titel: "G-Dur (1 ♯)", note: { stufe: 1, farbe: "#0d9488", mitHals: true }, rest: 6, hint: "G-Dur hat oben ein ♯ auf der f-Linie – aus f' wird fis'!" },
    { tonart: "", titel: "C-Dur (kein Vorzeichen)", note: { stufe: 5, be: true, farbe: "#7c3aed", mitHals: true }, rest: 11, hint: "Da steht ein ♭ vor dem c'' -> ces'' = weisse Taste h!" }
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap28_4", 160, "Kompass-Navigator:in! 🧭🎹", "Du liest Generalvorzeichen, Auflösungszeichen und Geheimagenten direkt aufs Klavier!");
      return;
    }
    const akt = aufgaben[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>28.4 Vorzeichen-Kompass · ${akt.titel}</span><span>Kurs ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🧭🎹</div>
        <h2>Spiele diese Note auf der Klaviatur!</h2>
        <div id="kap28-4-noten" style="max-width:460px; margin:6px auto;"></div>
        <div id="kap28-4-klavier" style="max-width:440px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau immer zuerst auf den Notenschlüssel & die Generalvorzeichen!"}</p>
      </div>`;

    renderNotenSystem("kap28-4-noten", {
      schluessel: "violin",
      tonart: akt.tonart,
      noten: Array.of(akt.note)
    });

    baueKlaviatur("kap28-4-klavier", {
      startMidi: 60,
      endMidi: 72,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap28Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Kurs stimmt! Perfekt getroffen! 🧭✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render(`Falscher Ton! Tipp: ${akt.hint} ❌`);
        }
      }
    });
  };
  render();
}
// 28.5 Tresor-Code knacken: Spiele die 3-Noten-Melodie der Schatzkarte hintereinander!
function starteKap28Tresor() {
  const tresore = Array.of(
    {
      titel: "Tresor 1 · C-Insel (C-Dur)",
      tonart: "",
      noten: Array.of(
        { stufe: -2, farbe: "#0d9488", mitHals: true },
        { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 2, farbe: "#0d9488", mitHals: true }
      ),
      reste: Array.of(0, 5, 7),
      namen: "c' – eis' (= f') – g'"
    },
    {
      titel: "Tresor 2 · F-Wald (F-Dur · 1 ♭)",
      tonart: "F",
      noten: Array.of(
        { stufe: 1, farbe: "#16a34a", mitHals: true },
        { stufe: 3, farbe: "#16a34a", mitHals: true },
        { stufe: 4, farbe: "#ea580c", mitHals: true }
      ),
      reste: Array.of(5, 9, 10),
      namen: "f' – a' – b' (wegen Generalvorzeichen ♭!)"
    },
    {
      titel: "Tresor 3 · G-Gipfel (G-Dur · 1 ♯)",
      tonart: "G",
      noten: Array.of(
        { stufe: 2, farbe: "#d97706", mitHals: true },
        { stufe: 1, farbe: "#ea580c", mitHals: true },
        { stufe: 0, farbe: "#d97706", mitHals: true }
      ),
      reste: Array.of(7, 6, 4),
      namen: "g' – fis' (wegen Generalvorzeichen ♯!) – e'"
    },
    {
      titel: "Tresor 4 · Geheimkammer (Taktstrich & ♮)",
      tonart: "F",
      taktstrichNach: 1,
      noten: Array.of(
        { stufe: 4, aufloesung: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 5, farbe: "#16a34a", mitHals: true },
        { stufe: 4, farbe: "#ea580c", mitHals: true }
      ),
      reste: Array.of(11, 0, 10),
      namen: "h' (♮) – c'' | b' (nach dem Taktstrich gilt wieder F-Dur ♭!)"
    }
  );
  let idx = 0;
  let schritt = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= tresore.length) {
      abschliessenSpiel("kap28_5", 170, "Tresor-Knacker:in! 🔐💎", "Alle 4 Schatz-Tresore in C-, F- und G-Dur fehlerfrei geöffnet!");
      return;
    }
    const akt = tresore[idx];
    const notenMitHighlight = akt.noten.map((n, i) => ({
      ...n,
      farbe: i < schritt ? "#16a34a" : i === schritt ? "#dc2626" : n.farbe
    }));

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>28.5 Tresor-Code knacken</span><span>Tresor ${idx + 1} / ${tresore.length} · Ton ${schritt + 1} / 3</span></div>
        <div style="font-size:40px; margin:2px 0;">🔐💎</div>
        <h2>${akt.titel}</h2>
        <div id="kap28-5-noten" style="max-width:480px; margin:6px auto;"></div>
        <div id="kap28-5-klavier" style="max-width:440px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Spiele die 3 Noten der Reihe nach (die rote Note ist gerade dran)!"}</p>
      </div>`;

    renderNotenSystem("kap28-5-noten", {
      schluessel: "violin",
      tonart: akt.tonart,
      taktstrichNach: typeof akt.taktstrichNach === "number" ? akt.taktstrichNach : null,
      noten: notenMitHighlight
    });

    baueKlaviatur("kap28-5-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap28Ton(midi);
        if (midi % 12 === akt.reste[schritt]) {
          schritt++;
          if (schritt >= akt.reste.length) {
            const loesung = akt.namen;
            idx++;
            schritt = 0;
            render(`Tresor offen! (${loesung}) 💎✅`, midi);
          } else {
            render(`Ton ${schritt} von 3 stimmt! Weiter zum nächsten! ✅`, midi);
          }
        } else {
          schritt = 0;
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Code unterbrochen – wir starten wieder bei Note 1 dieses Tresors! ❌");
        }
      }
    });
  };
  render();
}
// 28.6 Das grosse Schatz-Finale: Generalvorzeichen & Versetzungszeichen im Mix (3 Herzen!)
function starteKap28Finale() {
  const fragen = Array.of(
    { tonart: "F", note: { stufe: 4, farbe: "#0d9488", mitHals: true }, frage: "Finale 1 (F-Dur · Generalvorzeichen ♭): Welche Note steht hier?", opt: Array.of("b'", "h'", "a'", "c''"), richtig: "b'", midi: 70 },
    { tonart: "G", note: { stufe: 8, farbe: "#d97706", mitHals: true }, frage: "Finale 2 (G-Dur · Generalvorzeichen ♯): Wie heisst diese Note?", opt: Array.of("fis''", "f''", "g''", "e''"), richtig: "fis''", midi: 78 },
    { tonart: "", note: { stufe: 0, kreuz: true, farbe: "#4f46e5", mitHals: true }, frage: "Finale 3 (C-Dur + Versetzungszeichen ♯): Welcher Ton klingt hier?", opt: Array.of("eis' (= f')", "es'", "e'", "fis'"), richtig: "eis' (= f')", midi: 65 },
    { tonart: "F", note: { stufe: 4, aufloesung: true, farbe: "#ea580c", mitHals: true }, frage: "Finale 4 (F-Dur + Versetzungszeichen ♮): Wie heisst die Note im Takt?", opt: Array.of("h'", "b'", "ces''", "c''"), richtig: "h'", midi: 71 },
    { tonart: "G", note: { stufe: 1, farbe: "#d97706", mitHals: true }, frage: "Finale 5 (G-Dur · Generalvorzeichen ♯): Wie heisst diese Note?", opt: Array.of("fis'", "f'", "g'", "e'"), richtig: "fis'", midi: 66 },
    { tonart: "", note: { stufe: 5, be: true, farbe: "#7c3aed", mitHals: true }, frage: "Finale 6 (C-Dur + Versetzungszeichen ♭): Welcher Geheimagent steht hier?", opt: Array.of("ces'' (= h')", "cis''", "c''", "b'"), richtig: "ces'' (= h')", midi: 71 }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Schatztruhe zugeschnappt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap28Finale(true)">Schatz-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap28_6", 210, "Schatzkarten-Legende! 🏆🗺️", "Gold gefunden! Du beherrschst Generalvorzeichen und Versetzungszeichen im Takt!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:18px; font-weight:800; text-align:center;" onclick="checkKap28_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Schatz-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <h2>${akt.frage}</h2>
        <div id="kap28-6-noten" style="max-width:460px; margin:8px auto;"></div>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Prüfe immer Generalvorzeichen vorne und Versetzungszeichen im Takt!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap28-6-noten", {
      schluessel: "violin",
      tonart: akt.tonart,
      noten: Array.of(akt.note)
    });
  };

  window.checkKap28_6 = (optIdx) => {
    const akt = fragen[idx];
    if (akt.opt[optIdx] === akt.richtig) {
      spieleKap28Ton(akt.midi);
      idx++;
      render("Volltreffer! Schatz-Schloss geknackt! 💎✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}

