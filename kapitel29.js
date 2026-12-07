// =========================================================
// KAPITEL 29: Abstieg in die Tiefsee-Höhle (Bassschlüssel F bis d')
// =========================================================

function spieleKap29Ton(midi) {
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
  gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.42);
}

// 29.1 Merkspruch-Karte 1: Die 5 Linien im Bassschlüssel ("Gustav Hat Den Frack An")
function starteKap29Tauchgang() {
  const linien = Array.of(
    { stufe: 0, wort: "Gustav", buchstabe: "G", midi: 43, farbe: "#0284c7" },
    { stufe: 2, wort: "Hat", buchstabe: "H", midi: 47, farbe: "#0d9488" },
    { stufe: 4, wort: "Den", buchstabe: "d", midi: 50, farbe: "#16a34a" },
    { stufe: 6, wort: "Frack", buchstabe: "f", midi: 53, farbe: "#f97316" },
    { stufe: 8, wort: "An", buchstabe: "a", midi: 57, farbe: "#7c3aed" }
  );
  const quiz = Array.of(
    { stufe: 6, name: "f (Frack)", midi: 53, opt: Array.of("f (Frack)", "G (Gustav)", "d (Den)", "a (An)") },
    { stufe: 0, name: "G (Gustav)", midi: 43, opt: Array.of("G (Gustav)", "H (Hat)", "f (Frack)", "a (An)") },
    { stufe: 8, name: "a (An)", midi: 57, opt: Array.of("a (An)", "f (Frack)", "d (Den)", "H (Hat)") },
    { stufe: 4, name: "d (Den)", midi: 50, opt: Array.of("d (Den)", "H (Hat)", "f (Frack)", "G (Gustav)") },
    { stufe: 2, name: "H (Hat)", midi: 47, opt: Array.of("H (Hat)", "G (Gustav)", "d (Den)", "a (An)") }
  );
  let phase = "karte";
  let qIdx = 0;

  const render = (fb = "") => {
    if (phase === "karte") {
      const kartenHtml = linien.map((l) => `
        <button type="button" onclick="spieleKap29Ton(${l.midi})" style="background:#f8fafc; border:2px solid ${l.farbe}; border-radius:12px; padding:8px 10px; cursor:pointer; font-weight:800;">
          <span style="color:${l.farbe}; font-size:20px;">${l.buchstabe}</span><span style="color:#1e293b; font-size:15px;">${l.wort.slice(1)}</span>
        </button>`).join("");

      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>29.1 Merkspruch-Karte 1 · Die 5 Linien</span><span>Von unten nach oben ⬆️</span></div>
          <div style="font-size:38px; margin:2px 0;">🎩🐧</div>
          <h2>Die 5 Linien im Bassschlüssel</h2>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:8px 0;">${kartenHtml}</div>
          <div id="kap29-1-noten" style="max-width:480px; margin:8px auto;"></div>
          <p class="quiz-hint" style="font-weight:700;">Tippe auf die Wörter zum Anhören – und merk dir: <strong>G</strong>ustav <strong>H</strong>at <strong>D</strong>en <strong>F</strong>rack <strong>A</strong>n!</p>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="starteKap29_1Quiz()">Merkspruch sitzt – weiter zum Linien-Check! ▶</button>
        </div>`;

      renderNotenSystem("kap29-1-noten", {
        schluessel: "bass",
        noten: linien.map((l) => ({ stufe: l.stufe, farbe: l.farbe, label: l.buchstabe, mitHals: true }))
      });
      return;
    }

    if (qIdx >= quiz.length) {
      abschliessenSpiel("kap29_1", 130, "Linien-Profi! 🎩✨", "«Gustav Hat Den Frack An» sitzt – du erkennst alle 5 Bass-Linien sofort!");
      return;
    }
    const akt = quiz[qIdx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap29_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>29.1 Linien-Check</span><span>Linie ${qIdx + 1} / ${quiz.length}</span></div>
        <h2>Welches Wort aus «Gustav Hat Den Frack An» sitzt auf dieser Linie?</h2>
        <div id="kap29-1-noten" style="max-width:460px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähl die Linien von unten nach oben mit dem Merkspruch!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap29-1-noten", {
      schluessel: "bass",
      noten: Array.of({ stufe: akt.stufe, farbe: "#4f46e5", mitHals: true })
    });
  };

  window.starteKap29_1Quiz = () => {
    phase = "quiz";
    render();
  };
  window.checkKap29_1 = (optIdx) => {
    const akt = quiz[qIdx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap29Ton(akt.midi);
      qIdx++;
      render("Volltreffer! Merkspruch sitzt! 🎩✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Sag den Spruch von der untersten Linie hoch: Gustav – Hat – Den – Frack – An! ❌");
    }
  };
  render();
}

// 29.2 Merkspruch-Karte 2: Die 4 Zwischenräume im Bassschlüssel ("Alle Clowns Essen Gemüse")
function starteKap29Sonar() {
  const luecken = Array.of(
    { stufe: 1, wort: "Alle", buchstabe: "A", midi: 45, farbe: "#0284c7" },
    { stufe: 3, wort: "Clowns", buchstabe: "c", midi: 48, farbe: "#16a34a" },
    { stufe: 5, wort: "Essen", buchstabe: "e", midi: 52, farbe: "#f97316" },
    { stufe: 7, wort: "Gemüse", buchstabe: "g", midi: 55, farbe: "#7c3aed" }
  );
  const quiz = Array.of(
    { stufe: 3, name: "c (Clowns)", midi: 48, opt: Array.of("c (Clowns)", "A (Alle)", "e (Essen)", "g (Gemüse)") },
    { stufe: 7, name: "g (Gemüse)", midi: 55, opt: Array.of("g (Gemüse)", "e (Essen)", "c (Clowns)", "A (Alle)") },
    { stufe: 1, name: "A (Alle)", midi: 45, opt: Array.of("A (Alle)", "c (Clowns)", "e (Essen)", "g (Gemüse)") },
    { stufe: 5, name: "e (Essen)", midi: 52, opt: Array.of("e (Essen)", "g (Gemüse)", "A (Alle)", "c (Clowns)") },
    { stufe: 7, name: "g (Gemüse)", midi: 55, opt: Array.of("g (Gemüse)", "A (Alle)", "c (Clowns)", "e (Essen)") }
  );
  let phase = "karte";
  let qIdx = 0;

  const render = (fb = "") => {
    if (phase === "karte") {
      const kartenHtml = luecken.map((l) => `
        <button type="button" onclick="spieleKap29Ton(${l.midi})" style="background:#f8fafc; border:2px solid ${l.farbe}; border-radius:12px; padding:8px 12px; cursor:pointer; font-weight:800;">
          <span style="color:${l.farbe}; font-size:20px;">${l.buchstabe}</span><span style="color:#1e293b; font-size:15px;">${l.wort.slice(1)}</span>
        </button>`).join("");

      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>29.2 Merkspruch-Karte 2 · Die 4 Zwischenräume</span><span>Von unten nach oben ⬆️</span></div>
          <div style="font-size:38px; margin:2px 0;">🤡🥦</div>
          <h2>Die 4 Zwischenräume im Bassschlüssel</h2>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:8px 0;">${kartenHtml}</div>
          <div id="kap29-2-noten" style="max-width:480px; margin:8px auto;"></div>
          <p class="quiz-hint" style="font-weight:700;">Tippe auf die Wörter zum Anhören – und merk dir: <strong>A</strong>lle <strong>C</strong>lowns <strong>E</strong>ssen <strong>G</strong>emüse!</p>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="starteKap29_2Quiz()">Merkspruch sitzt – weiter zum Lücken-Check! ▶</button>
        </div>`;

      renderNotenSystem("kap29-2-noten", {
        schluessel: "bass",
        noten: luecken.map((l) => ({ stufe: l.stufe, farbe: l.farbe, label: l.buchstabe, mitHals: true }))
      });
      return;
    }

    if (qIdx >= quiz.length) {
      abschliessenSpiel("kap29_2", 140, "Lücken-Detektiv:in! 🤡🥦", "«Alle Clowns Essen Gemüse» sitzt – jetzt kannst du alle Linien und Zwischenräume blitzschnell!");
      return;
    }
    const akt = quiz[qIdx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap29_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>29.2 Zwischenraum-Check</span><span>Lücke ${qIdx + 1} / ${quiz.length}</span></div>
        <h2>Welches Wort aus «Alle Clowns Essen Gemüse» steckt in diesem Zwischenraum?</h2>
        <div id="kap29-2-noten" style="max-width:460px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau in die Zwischenräume von unten nach oben!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap29-2-noten", {
      schluessel: "bass",
      noten: Array.of({ stufe: akt.stufe, farbe: "#16a34a", mitHals: true })
    });
  };

  window.starteKap29_2Quiz = () => {
    phase = "quiz";
    render();
  };
  window.checkKap29_2 = (optIdx) => {
    const akt = quiz[qIdx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap29Ton(akt.midi);
      qIdx++;
      render("Volltreffer! Merkspruch sitzt! 🤡✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Sag den Spruch von der untersten Lücke hoch: Alle – Clowns – Essen – Gemüse! ❌");
    }
  };
  render();
}


// 29.3 Perlen-Klaviatur: Bass-Noten von F bis d' direkt auf den Tasten drücken!
function starteKap29PerlenKlavier() {
  const perlen = Array.of(
    { note: { stufe: 6, farbe: "#f97316", mitHals: true }, rest: 5, name: "f" },
    { note: { stufe: 0, farbe: "#0284c7", mitHals: true }, rest: 7, name: "G" },
    { note: { stufe: 10, farbe: "#7c3aed", mitHals: true }, rest: 0, name: "c'" },
    { note: { stufe: -1, farbe: "#0284c7", mitHals: true }, rest: 5, name: "F" },
    { note: { stufe: 11, farbe: "#7c3aed", mitHals: true }, rest: 2, name: "d'" },
    { note: { stufe: 2, farbe: "#0284c7", mitHals: true }, rest: 11, name: "H" },
    { note: { stufe: 9, farbe: "#7c3aed", mitHals: true }, rest: 11, name: "h" },
    { note: { stufe: 4, farbe: "#0d9488", mitHals: true }, rest: 2, name: "d" }
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= perlen.length) {
      abschliessenSpiel("kap29_3", 150, "Perlen-Pianist:in! 🦪🎹", "Du spielst alle Bass-Noten von F bis d' blitzschnell auf der Klaviatur!");
      return;
    }
    const akt = perlen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>29.3 Perlen-Klaviatur (Bassschlüssel)</span><span>Perle ${idx + 1} / ${perlen.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🦪🎹</div>
        <h2>Spiele diese Bass-Note auf der Klaviatur!</h2>
        <div id="kap29-3-noten" style="max-width:460px; margin:6px auto;"></div>
        <div id="kap29-3-klavier" style="max-width:440px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Lies die Bass-Note und drücke die passende Taste!"}</p>
      </div>`;

    renderNotenSystem("kap29-3-noten", {
      schluessel: "bass",
      noten: Array.of(akt.note)
    });

    baueKlaviatur("kap29-3-klavier", {
      startMidi: 41,
      endMidi: 62,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap29Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Perle eingesammelt! 🦪✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Daneben – schau genau, auf welcher Linie oder Lücke die Note sitzt! ❌");
        }
      }
    });
  };
  render();
}
// 29.4 Kraken-Versetzungszeichen: Generalvorzeichen, Geheimagenten & Taktstrich im Bassschlüssel!
function starteKap29Krake() {
  const raetsel = Array.of(
    {
      tonart: "F",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 2, aufloesung: true, farbe: "#0284c7", mitHals: true },
        { stufe: 2, farbe: "#dc2626", mitHals: true }
      ),
      frage: "F-Dur (Generalvorzeichen ♭): Note 1 hat ♮ (H) – wie heisst die rote Note 2 nach dem Taktstrich?",
      name: "B (grosses B)",
      midi: 46,
      opt: Array.of("B (grosses B)", "H (grosses H)", "Ces", "A")
    },
    {
      tonart: "",
      taktstrichNach: null,
      noten: Array.of(
        { stufe: 5, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 5, farbe: "#dc2626", mitHals: true }
      ),
      frage: "Kein Taktstrich dazwischen! Note 1 ist eis – wie heisst die rote Note 2?",
      name: "eis (= f)",
      midi: 53,
      opt: Array.of("eis (= f)", "e", "es", "fis")
    },
    {
      tonart: "G",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 6, aufloesung: true, farbe: "#d97706", mitHals: true },
        { stufe: 6, farbe: "#dc2626", mitHals: true }
      ),
      frage: "G-Dur (Generalvorzeichen ♯): Note 1 hat ♮ (f) – wie heisst die rote Note 2 im neuen Takt?",
      name: "fis",
      midi: 54,
      opt: Array.of("fis", "f", "fes (= e)", "g")
    },
    {
      tonart: "",
      taktstrichNach: 0,
      noten: Array.of(
        { stufe: 10, be: true, farbe: "#7c3aed", mitHals: true },
        { stufe: 10, farbe: "#dc2626", mitHals: true }
      ),
      frage: "Note 1 ist ces' – wie heisst die rote Note 2 hinter dem Taktstrich?",
      name: "c'",
      midi: 60,
      opt: Array.of("c'", "ces' (= h)", "h", "cis'")
    },
    {
      tonart: "",
      taktstrichNach: null,
      noten: Array.of(
        { stufe: 9, kreuz: true, farbe: "#4f46e5", mitHals: true },
        { stufe: 9, farbe: "#dc2626", mitHals: true }
      ),
      frage: "Im selben Takt! Wie heisst die rote Geheimagenten-Note auf der obersten Linie?",
      name: "his (= c')",
      midi: 60,
      opt: Array.of("his (= c')", "h", "b", "cis'")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= raetsel.length) {
      abschliessenSpiel("kap29_4", 160, "Kraken-Bezwinger:in! 🐙✨", "Du beherrschst Vorzeichen, Geheimagenten und Taktstrich-Regel jetzt auch im Bassschlüssel!");
      return;
    }
    const akt = raetsel[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap29_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>29.4 Kraken-Versetzungszeichen (Bassschlüssel)</span><span>Arm ${idx + 1} / ${raetsel.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🐙🔮</div>
        <h2>${akt.frage}</h2>
        <div id="kap29-4-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau vorne auf den Bassschlüssel, auf Generalvorzeichen und den roten Taktstrich!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap29-4-noten", {
      schluessel: "bass",
      tonart: akt.tonart,
      taktstrichNach: akt.taktstrichNach,
      noten: akt.noten
    });
  };

  window.checkKap29_4 = (optIdx) => {
    const akt = raetsel[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap29Ton(akt.midi);
      idx++;
      render("Kraken-Arm gelöst! 🐙✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau auf den roten Taktstrich und das Generalvorzeichen vorne am Bassschlüssel! ❌");
    }
  };
  render();
}
// 29.5 Schlüssel-Wechsel-Alarm: Blitzschnell zwischen Violin- & Bassschlüssel umschalten!
function starteKap29Wechsel() {
  const wechsel = Array.of(
    { schluessel: "bass", tonart: "", note: { stufe: 6, farbe: "#0284c7", mitHals: true }, name: "f (kleines f)", midi: 53, opt: Array.of("f (kleines f)", "d''", "G", "c'") },
    { schluessel: "violin", tonart: "", note: { stufe: 6, farbe: "#4f46e5", mitHals: true }, name: "d''", midi: 74, opt: Array.of("d''", "f (kleines f)", "h'", "g'") },
    { schluessel: "bass", tonart: "", note: { stufe: 0, farbe: "#0284c7", mitHals: true }, name: "G (grosses G)", midi: 43, opt: Array.of("G (grosses G)", "e'", "F", "c'") },
    { schluessel: "violin", tonart: "G", note: { stufe: 1, farbe: "#d97706", mitHals: true }, name: "fis'", midi: 66, opt: Array.of("fis'", "A", "f'", "g'") },
    { schluessel: "bass", tonart: "F", note: { stufe: 9, farbe: "#16a34a", mitHals: true }, name: "b (kleines b)", midi: 58, opt: Array.of("b (kleines b)", "f''", "h", "c'") },
    { schluessel: "bass", tonart: "", note: { stufe: 10, farbe: "#7c3aed", mitHals: true }, name: "c' (Schloss-C)", midi: 60, opt: Array.of("c' (Schloss-C)", "g''", "a", "d'") }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= wechsel.length) {
      abschliessenSpiel("kap29_5", 170, "Schlüssel-Chamäleon! 🦎🎼", "Egal ob Violin- oder Bassschlüssel – du schaltest in Sekundenbruchteilen um!");
      return;
    }
    const akt = wechsel[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap29_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>29.5 Schlüssel-Wechsel-Alarm</span><span>Wechsel ${idx + 1} / ${wechsel.length}</span></div>
        <div style="font-size:40px; margin:2px 0;">🚨🎼</div>
        <h2>Achtung Schlüssel-Wechsel! Welche Note ist das?</h2>
        <div id="kap29-5-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau IMMER zuerst ganz links auf den Notenschlüssel!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap29-5-noten", {
      schluessel: akt.schluessel,
      tonart: akt.tonart,
      noten: Array.of(akt.note)
    });
  };

  window.checkKap29_5 = (optIdx) => {
    const akt = wechsel[idx];
    if (akt.opt[optIdx] === akt.name) {
      spieleKap29Ton(akt.midi);
      idx++;
      render("Schlüssel sofort erkannt! 🚨✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Falscher Schlüssel im Kopf! Prüfe links: Violinschlüssel oder Bassschlüssel? ❌");
    }
  };
  render();
}
// 29.6 Tiefsee-Tempel-Finale: Bassschlüssel F bis d', Vorzeichen & Schlüssel-Mix (3 Herzen!)
function starteKap29Finale() {
  const fragen = Array.of(
    { schluessel: "bass", tonart: "", note: { stufe: -1, farbe: "#0284c7", mitHals: true }, frage: "Finale 1 (Bass): Welche tiefe Note hängt ganz unter der untersten Linie?", opt: Array.of("F (grosses F)", "G (grosses G)", "c'", "f"), richtig: "F (grosses F)", midi: 41 },
    { schluessel: "bass", tonart: "", note: { stufe: 11, farbe: "#7c3aed", mitHals: true }, frage: "Finale 2 (Bass): Welche hohe Note sitzt über der Hilfslinie oben?", opt: Array.of("d'", "c'", "h", "g''"), richtig: "d'", midi: 62 },
    { schluessel: "bass", tonart: "G", note: { stufe: 6, farbe: "#d97706", mitHals: true }, frage: "Finale 3 (Bass · G-Dur): Wie heisst diese Note auf der 4. Linie?", opt: Array.of("fis", "f", "d''", "g"), richtig: "fis", midi: 54 },
    { schluessel: "bass", tonart: "", note: { stufe: 5, kreuz: true, farbe: "#4f46e5", mitHals: true }, frage: "Finale 4 (Bass): Welcher Geheimagent versteckt sich hier?", opt: Array.of("eis (= f)", "es", "e", "fis"), richtig: "eis (= f)", midi: 53 },
    { schluessel: "violin", tonart: "F", note: { stufe: 4, farbe: "#16a34a", mitHals: true }, frage: "Finale 5 (Wechsel zu Violin · F-Dur): Wie heisst diese Note?", opt: Array.of("b'", "h'", "d", "c''"), richtig: "b'", midi: 70 },
    { schluessel: "bass", tonart: "", note: { stufe: 10, be: true, farbe: "#7c3aed", mitHals: true }, frage: "Finale 6 (Bass): Welcher Doppelagent sitzt hier auf der oberen Hilfslinie?", opt: Array.of("ces' (= h)", "c'", "cis'", "b"), richtig: "ces' (= h)", midi: 59 }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Tempel-Tor verschlossen!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Tauchgang!</p><button type="button" class="btn-primary" onclick="starteKap29Finale(true)">Tempel-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap29_6", 220, "Tiefsee-Meister:in! 🏆🌋", "Grossartig! Du beherrschst den Bassschlüssel von F bis d', Generalvorzeichen und Geheimagenten!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap29_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Tempel-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <h2>${akt.frage}</h2>
        <div id="kap29-6-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Schau immer zuerst links auf Schlüssel & Vorzeichen!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap29-6-noten", {
      schluessel: akt.schluessel,
      tonart: akt.tonart,
      noten: Array.of(akt.note)
    });
  };

  window.checkKap29_6 = (optIdx) => {
    const akt = fragen[idx];
    if (akt.opt[optIdx] === akt.richtig) {
      spieleKap29Ton(akt.midi);
      idx++;
      render("Tempel-Kristall aktiviert! 🌋✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
