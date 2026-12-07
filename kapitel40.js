// =========================================================
// KAPITEL 40: Intervall-Feinbestimmung 2 – Reine Intervalle, Sexten & Septimen
// =========================================================

function spieleKap40Intervall(m1, m2) {
  if (typeof spieleMidi === "function") {
    spieleMidi(m1, 1.05, 0.95);
    setTimeout(() => spieleMidi(m2, 1.05, 0.95), 750);
    if (m1 !== m2) {
      setTimeout(() => {
        spieleMidi(m1, 1.45, 0.85);
        spieleMidi(m2, 1.45, 0.85);
      }, 1900);
    }
  } else if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") {
    klavierAudio.spieleMidi(m1, 1.05, 0.95);
    setTimeout(() => klavierAudio.spieleMidi(m2, 1.05, 0.95), 750);
    if (m1 !== m2) {
      setTimeout(() => {
        klavierAudio.spieleMidi(m1, 1.45, 0.85);
        klavierAudio.spieleMidi(m2, 1.45, 0.85);
      }, 1900);
    }
  }
}
const KAP40_INTROS = {
  1: {
    titel: "40.1 Reine Intervalle: Prime (0), Quarte (5), Quinte (7) & Oktave (12 HT)",
    icon: "🏛️",
    farbe: "#e11d48",
    text: "Einige Intervalle heissen <b>REIN</b> (nicht gross und nicht klein), weil ihr Klang besonders klar und stabil verschmilzt: <b>Prime (1)</b>, <b>Quarte (4)</b>, <b>Quinte (5)</b> und <b>Oktave (8)</b>!",
    merksatz: "💡 <b>Drachen-Rechentrick 5 – 7 – 12:</b> <b>r. 4</b> = 5 HT • <b>r. 5</b> = 7 HT • <b>r. 8</b> = 12 HT (und 5 + 7 = 12)!",
    noten: Array.of({ stufe: -2, farbe: "#e11d48", mitHals: true }, { stufe: 2, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Reine Quinte (c’ – g’ = 7 HT) anhören",
    m1: 60,
    m2: 67
  },
  2: {
    titel: "40.2 Grosse & kleine Sexten und Septimen (8 – 9 – 10 – 11 HT)",
    icon: "📐",
    farbe: "#2563eb",
    text: "Genau wie Sekunden und Terzen gibt es auch <b>Sexten (6)</b> und <b>Septimen (7)</b> in einer <b>kleinen</b> und einer <b>grossen</b> Variante – sie schliessen lückenlos zwischen der reinen Quinte (7 HT) und der reinen Oktave (12 HT) an!",
    merksatz: "💡 <b>Zahlenreihe 8 – 9 – 10 – 11:</b> <b>kl. 6</b> = 8 HT • <b>gr. 6</b> = 9 HT • <b>kl. 7</b> = 10 HT • <b>gr. 7</b> = 11 HT!",
    noten: Array.of({ stufe: -2, farbe: "#e11d48", mitHals: true }, { stufe: 3, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Grosse Sexte (c’ – a’ = 9 HT) anhören",
    m1: 60,
    m2: 69
  },
  3: {
    titel: "40.3 Noten-Detektiv: Intervalle mit Vorzeichen im Notenbild",
    icon: "🎼",
    farbe: "#7c3aed",
    text: "Im Notenbild verengen <b>♭</b>-Vorzeichen weite Sprünge um 1 Halbton (z. B. wird aus der grossen Sexte <b>c’–a’</b> die kleine Sexte <b>c’–as’</b>), während <b>♯</b>-Vorzeichen sie um 1 Halbton weiten!",
    merksatz: "💡 <b>Oktav-Rückwärts-Trick:</b> 1 HT unter der Oktave = <b>gr. 7 (11 HT)</b> • 2 HT unter der Oktave = <b>kl. 7 (10 HT)</b>!",
    noten: Array.of({ stufe: -2, farbe: "#e11d48", mitHals: true }, { stufe: 4, be: true, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Kleine Septime (c’ – b’ = 10 HT) anhören",
    m1: 60,
    m2: 70
  },
  4: {
    titel: "40.4 Gehör-Check: Rein, Gross oder Klein heraushören",
    icon: "🎧",
    farbe: "#0284c7",
    text: "Jetzt trainierst du dein Gehör für weite Sprünge: Die <b>reine Quarte</b> klingt wie das Tatütata der Feuerwehr, die <b>grosse Sexte</b> wie «My Bonnie» und die <b>grosse Septime (11 HT)</b> zieht extrem spannungsvoll direkt hinauf in die Oktave!",
    merksatz: "💡 <b>Spannungs-Check:</b> Je näher ein Ton an der Oktave liegt (<b>11 HT</b>), desto stärker will er sich nach oben auflösen!",
    noten: Array.of({ stufe: -2, farbe: "#e11d48", mitHals: true }, { stufe: 4, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Grosse Septime (c’ – h’ = 11 HT) anhören",
    m1: 60,
    m2: 71
  },
  5: {
    titel: "40.5 Drachen-Intervall-Meisterprüfung (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 8 Prüfungsfragen zu den <b>reinen Intervallen, Sexten und Septimen</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und meistere die komplette Intervall-Feinbestimmung!",
    merksatz: "💡 <b>Alle Zahlen im Überblick:</b> r.4 = 5 · r.5 = 7 · kl.6 = 8 · gr.6 = 9 · kl.7 = 10 · gr.7 = 11 · r.8 = 12 HT!",
    noten: Array.of({ stufe: -2, farbe: "#e11d48", mitHals: true }, { stufe: 5, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Reine Oktave (c’ – c’’ = 12 HT) anhören",
    m1: 60,
    m2: 72
  }
};

function zeigeKap40Intro(nr, startFn) {
  const info = KAP40_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(40)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap40-intro-noten" style="max-width:460px; margin:6px auto;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" onclick="spieleKap40Intervall(${info.m1}, ${info.m2})">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fff1f2; border:2px solid #fecdd3; border-radius:14px; padding:12px 16px; font-size:14px; color:#881337; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap40-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof renderNotenSystem === "function") {
    renderNotenSystem("kap40-intro-noten", { schluessel: "violin", noten: info.noten });
  }
  document.getElementById("btn-kap40-intro-start").onclick = () => startFn();
}


// 40.1 Reine Intervalle: Prime (0), Quarte (5 HT), Quinte (7 HT) & Oktave (12 HT)
function starteKap40Rein(skipIntro = false) {
  if (!skipIntro) { zeigeKap40Intro(1, () => starteKap40Rein(true)); return; }
  const fragen = Array.of(
    {
      titel: "Warum heissen Prime, Quarte, Quinte & Oktave «REIN»?",
      beispiel: "Sie sind weder gross noch klein – ihr Klang ist besonders klar & stabil!",
      frage: "Welche 4 Intervalle gehören zur Familie der REINEN Intervalle?",
      opt: Array.of(
        "Prime (1), Quarte (4), Quinte (5) und Oktave (8)",
        "Sekunde (2), Terz (3), Sexte (6) und Septime (7)",
        "Nur Terz und Quinte",
        "Nur Sekunde und Septime"
      ),
      richtig: 0,
      m1: 60,
      m2: 67
    },
    {
      titel: "Reine Quarte (r. 4) = 5 Halbtonschritte",
      beispiel: "z. B. c' → f' (der Tatütata-Sprung der Feuerwehr!)",
      frage: "Wie viele Halbtonschritte hat eine REINE Quarte (z. B. c' → f')?",
      opt: Array.of("4 Halbtonschritte", "5 Halbtonschritte", "6 Halbtonschritte", "7 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 65
    },
    {
      titel: "Reine Quinte (r. 5) = 7 Halbtonschritte",
      beispiel: "z. B. c' → g' (Rahmen jedes Dur- & Moll-Dreiklangs!)",
      frage: "Wie viele Halbtonschritte hat eine REINE Quinte (z. B. c' → g')?",
      opt: Array.of("5 Halbtonschritte", "6 Halbtonschritte", "7 Halbtonschritte", "8 Halbtonschritte"),
      richtig: 2,
      m1: 60,
      m2: 67
    },
    {
      titel: "Reine Oktave (r. 8) = 12 Halbtonschritte",
      beispiel: "z. B. c' → c'' (gleicher Tonname, eine Etage höher!)",
      frage: "Wie viele Halbtonschritte umfasst eine ganze REINE Oktave?",
      opt: Array.of("8 Halbtonschritte", "10 Halbtonschritte", "11 Halbtonschritte", "12 Halbtonschritte"),
      richtig: 3,
      m1: 60,
      m2: 72
    },
    {
      titel: "Drachen-Merktrick: 5 – 7 – 12",
      beispiel: "r. 4 = 5 HT · r. 5 = 7 HT · r. 8 = 12 HT (5 + 7 = 12!)",
      frage: "Was ergibt Quarte (5 HT) + Quinte (7 HT) zusammen?",
      opt: Array.of(
        "Genau eine reine Oktave (12 Halbtonschritte)!",
        "Eine kleine Terz (3 Halbtonschritte)",
        "Eine grosse Sekunde (2 Halbtonschritte)",
        "Eine kleine Sexte (8 Halbtonschritte)"
      ),
      richtig: 0,
      m1: 60,
      m2: 72
    },
    {
      titel: "Reine Quarte ab d'",
      beispiel: "d' → g': d'–e' (2) + e'–f' (1) + f'–g' (2) = 5 HT",
      frage: "Wie viele Halbtonschritte liegen zwischen d' und g'?",
      opt: Array.of("4 HT (grosse Terz)", "5 HT (reine Quarte)", "7 HT (reine Quinte)", "6 HT"),
      richtig: 1,
      m1: 62,
      m2: 67
    },
    {
      titel: "Reine Quinte ab d'",
      beispiel: "d' → a': d'–g' (5 HT) + g'–a' (2 HT) = 7 HT",
      frage: "Welches reine Intervall bilden d' und a' (7 Halbtonschritte)?",
      opt: Array.of("Reine Quarte (5 HT)", "Reine Oktave (12 HT)", "Reine Quinte (7 HT)", "Grosse Terz (4 HT)"),
      richtig: 2,
      m1: 62,
      m2: 69
    },
    {
      titel: "Achtung Ausnahme bei f' → h'!",
      beispiel: "f' → h' hat 6 HT (zu gross für eine reine Quarte!). Mit ♭ vor h wird es f' → b' = 5 HT!",
      frage: "Welcher Ton bildet über f' eine REINE Quarte (genau 5 Halbtonschritte)?",
      opt: Array.of("h' (6 HT)", "b' (5 HT)", "a' (4 HT)", "c'' (7 HT)"),
      richtig: 1,
      m1: 65,
      m2: 70
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap40_1", 140, "Reine-Intervalle-Profi! 🏛️🐉", "8 von 8! Du beherrschst Prime (0), Quarte (5 HT), Quinte (7 HT) und Oktave (12 HT)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap40_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>40.1 Reine Intervalle</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#fff1f2; border:2px solid #e11d48; border-radius:14px; padding:12px; margin:8px 0;">
          <div style="font-size:17px; font-weight:900; color:#be123c;">${akt.titel}</div>
          <div style="font-size:13px; color:#881337; margin-top:4px;">${akt.beispiel}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap40Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Merke: Reine Quarte = 5 HT · Reine Quinte = 7 HT · Reine Oktave = 12 HT"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap40_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap40Intervall(akt.m1, akt.m2);
      idx++;
      render("Reiner Volltreffer! 🏛️✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle nochmal: Quarte = 5 HT, Quinte = 7 HT, Oktave = 12 HT! ❌");
    }
  };
  render();
}
// 40.2 Grosse & kleine Sexte (8 vs. 9 HT) und Septime (10 vs. 11 HT) – 8 Übungen
function starteKap40SextSept(skipIntro = false) {
  if (!skipIntro) { zeigeKap40Intro(2, () => starteKap40SextSept(true)); return; }
  const fragen = Array.of(
    {
      titel: "Kleine Sexte (kl. 6) = 8 Halbtonschritte",
      beispiel: "z. B. e' → c'' oder c' → as' (1 HT über der reinen Quinte!)",
      frage: "Wie viele Halbtonschritte hat eine KLEINE Sexte?",
      opt: Array.of("8 Halbtonschritte", "9 Halbtonschritte", "10 Halbtonschritte", "11 Halbtonschritte"),
      richtig: 0,
      m1: 60,
      m2: 68
    },
    {
      titel: "Grosse Sexte (gr. 6) = 9 Halbtonschritte",
      beispiel: "z. B. c' → a' («My Bonnie lies over the ocean»)",
      frage: "Wie viele Halbtonschritte hat eine GROSSE Sexte (z. B. c' → a')?",
      opt: Array.of("8 Halbtonschritte", "9 Halbtonschritte", "10 Halbtonschritte", "11 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 69
    },
    {
      titel: "Kleine Septime (kl. 7) = 10 Halbtonschritte",
      beispiel: "z. B. c' → b' oder d' → c'' (2 HT unter der Oktave!)",
      frage: "Wie viele Halbtonschritte hat eine KLEINE Septime (z. B. c' → b')?",
      opt: Array.of("8 Halbtonschritte", "9 Halbtonschritte", "10 Halbtonschritte", "11 Halbtonschritte"),
      richtig: 2,
      m1: 60,
      m2: 70
    },
    {
      titel: "Grosse Septime (gr. 7) = 11 Halbtonschritte",
      beispiel: "z. B. c' → h' (nur 1 winziger Halbton unter der Oktave c''!)",
      frage: "Wie viele Halbtonschritte hat eine GROSSE Septime (z. B. c' → h')?",
      opt: Array.of("9 Halbtonschritte", "10 Halbtonschritte", "12 Halbtonschritte", "11 Halbtonschritte"),
      richtig: 3,
      m1: 60,
      m2: 71
    },
    {
      titel: "Drachen-Merkreihe: 8 – 9 – 10 – 11",
      beispiel: "kl. 6 = 8 HT · gr. 6 = 9 HT · kl. 7 = 10 HT · gr. 7 = 11 HT",
      frage: "Wie hängen Quinte (7 HT), Sexten, Septimen und Oktave (12 HT) zusammen?",
      opt: Array.of(
        "Sie gehen lückenlos weiter: 7 (r. 5) → 8 (kl. 6) → 9 (gr. 6) → 10 (kl. 7) → 11 (gr. 7) → 12 (r. 8)!",
        "Alle Sexten haben immer 6 Halbtonschritte",
        "Septimen sind kleiner als Sexten",
        "Zwischen Quinte und Oktave liegt nur 1 Halbton"
      ),
      richtig: 0,
      m1: 60,
      m2: 69
    },
    {
      titel: "Oktav-Rückwärts-Trick für Septimen!",
      beispiel: "Oktave = 12 HT · 1 HT darunter = gr. 7 (11 HT) · 2 HT darunter = kl. 7 (10 HT)",
      frage: "Welches Intervall bilden d' und c'' (genau 2 Halbtonschritte unter der Oktave d'')?",
      opt: Array.of("Grosse Septime (11 HT)", "Kleine Septime (10 HT)", "Grosse Sexte (9 HT)", "Kleine Sexte (8 HT)"),
      richtig: 1,
      m1: 62,
      m2: 72
    },
    {
      titel: "Sexte ab d' bestimmen",
      beispiel: "d' → h': liegt 1 Ganzton über der reinen Quinte a' (7 + 2 = 9 HT)",
      frage: "Welches Intervall bilden d' und h' (9 Halbtonschritte)?",
      opt: Array.of("Kleine Sexte (8 HT)", "Kleine Septime (10 HT)", "Grosse Sexte (9 HT)", "Reine Quinte (7 HT)"),
      richtig: 2,
      m1: 62,
      m2: 71
    },
    {
      titel: "Kleine Sexte ab e' bestimmen",
      beispiel: "e' → c'': liegt nur 1 Halbton über der reinen Quinte h' (7 + 1 = 8 HT)",
      frage: "Welches Intervall bilden e' und c'' (8 Halbtonschritte)?",
      opt: Array.of("Grosse Sexte (9 HT)", "Kleine Sexte (8 HT)", "Kleine Septime (10 HT)", "Grosse Septime (11 HT)"),
      richtig: 1,
      m1: 64,
      m2: 72
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap40_2", 150, "Sexten- & Septimen-Profi! 📐🐉", "8 von 8! Du kennst die Reihe 8 (kl. 6), 9 (gr. 6), 10 (kl. 7) und 11 (gr. 7) auswendig!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap40_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>40.2 Sexten & Septimen</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#fff1f2; border:2px solid #e11d48; border-radius:14px; padding:12px; margin:8px 0;">
          <div style="font-size:17px; font-weight:900; color:#be123c;">${akt.titel}</div>
          <div style="font-size:13px; color:#881337; margin-top:4px;">${akt.beispiel}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap40Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Merke: kl. 6 = 8 · gr. 6 = 9 · kl. 7 = 10 · gr. 7 = 11 HT"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap40_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap40Intervall(akt.m1, akt.m2);
      idx++;
      render("Sexten-/Septimen-Treffer! 📐✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle von der Quinte (7 HT) hoch oder von der Oktave (12 HT) runter! ❌");
    }
  };
  render();
}
// 40.3 Noten-Detektiv: Alle Intervalle mit Vorzeichen im Notenbild lesen (8 Übungen)
function starteKap40Noten(skipIntro = false) {
  if (!skipIntro) { zeigeKap40Intro(3, () => starteKap40Noten(true)); return; }
  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 1, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → f': 4 Stammtöne (c–d–e–f) = 5 Halbtonschritte. Welches Intervall steht hier?",
      opt: Array.of("Reine Quarte (5 HT)", "Reine Quinte (7 HT)", "Grosse Terz (4 HT)", "Kleine Sexte (8 HT)"),
      richtig: 0,
      m1: 60,
      m2: 65
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 2, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → g': Linie zu Linie (5 Stammtöne = 7 Halbtonschritte). Welches Intervall ist das?",
      opt: Array.of("Reine Quarte (5 HT)", "Reine Quinte (7 HT)", "Grosse Sexte (9 HT)", "Kleine Septime (10 HT)"),
      richtig: 1,
      m1: 60,
      m2: 67
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 3, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → a': 6 Stammtöne (9 Halbtonschritte). Welches Intervall erkennst du?",
      opt: Array.of("Kleine Sexte (8 HT)", "Reine Quinte (7 HT)", "Grosse Sexte (9 HT)", "Grosse Septime (11 HT)"),
      richtig: 2,
      m1: 60,
      m2: 69
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 3, be: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → as': Das ♭ macht die Sexte einen Halbton enger (8 Halbtonschritte)!",
      opt: Array.of("Grosse Sexte (9 HT)", "Reine Quinte (7 HT)", "Kleine Septime (10 HT)", "Kleine Sexte (8 HT)"),
      richtig: 3,
      m1: 60,
      m2: 68
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 4, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → h': Fast eine Oktave – nur 1 Halbton unter c'' (11 Halbtonschritte)!",
      opt: Array.of("Grosse Septime (11 HT)", "Kleine Septime (10 HT)", "Reine Oktave (12 HT)", "Grosse Sexte (9 HT)"),
      richtig: 0,
      m1: 60,
      m2: 71
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 4, be: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → b': Das ♭ vor h' macht die Septime 2 Halbtöne unter c'' (10 Halbtonschritte)!",
      opt: Array.of("Grosse Septime (11 HT)", "Kleine Septime (10 HT)", "Grosse Sexte (9 HT)", "Reine Oktave (12 HT)"),
      richtig: 1,
      m1: 60,
      m2: 70
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#e11d48", mitHals: true },
        { stufe: 4, be: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "f' → b': Durch das ♭ wird die Quarte genau 5 Halbtonschritte gross!",
      opt: Array.of("Reine Quinte (7 HT)", "Grosse Terz (4 HT)", "Reine Quarte (5 HT)", "Kleine Sexte (8 HT)"),
      richtig: 2,
      m1: 65,
      m2: 70
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#e11d48", mitHals: true },
        { stufe: 5, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → c'': Vom Schloss-C hoch ins Dachgeschoss (12 Halbtonschritte)!",
      opt: Array.of("Grosse Septime (11 HT)", "Reine Quinte (7 HT)", "Kleine Septime (10 HT)", "Reine Oktave (12 HT)"),
      richtig: 3,
      m1: 60,
      m2: 72
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap40_3", 160, "Noten-Detektiv-Meister:in! 🎼🐉", "8 von 8! Du liest reine, grosse und kleine Intervalle samt Vorzeichen sicher im Notenbild!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap40_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>40.3 Noten-Detektiv</span><span>Note ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="max-width:440px; margin:8px auto;"><div id="kap40-3-svg"></div></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap40Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau genau auf Notenabstand und Vorzeichen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof renderNotenSystem === "function") {
      renderNotenSystem("kap40-3-svg", { schluessel: "violin", noten: akt.noten });
    }
  };

  window.checkKap40_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap40Intervall(akt.m1, akt.m2);
      idx++;
      render("Noten-Volltreffer! 🎼✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Stammtöne und achte auf das Vorzeichen! ❌");
    }
  };
  render();
}
// 40.4 Gehör-Check: Rein, Gross oder Klein? (8 Übungen)
function starteKap40Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap40Intro(4, () => starteKap40Hoeren(true)); return; }
  const runden = Array.of(
    {
      frage: "Hör genau hin (c' → f'): Der typische Feuerwehr-Tatütata-Sprung (5 HT). Welches Intervall hörst du?",
      opt: Array.of("Reine Quarte (5 HT)", "Reine Quinte (7 HT)"),
      richtig: 0,
      m1: 60,
      m2: 65
    },
    {
      frage: "Und wie klingt dieser weite, stabile Rahmen-Sprung (c' → g', 7 HT)?",
      opt: Array.of("Reine Quarte (5 HT)", "Reine Quinte (7 HT)"),
      richtig: 1,
      m1: 60,
      m2: 67
    },
    {
      frage: "Hör auf c' → a' («My Bonnie lies over the ocean», 9 HT): Welche Sexte erklingt?",
      opt: Array.of("Grosse Sexte (9 HT)", "Kleine Sexte (8 HT)"),
      richtig: 0,
      m1: 60,
      m2: 69
    },
    {
      frage: "Jetzt ein Halbton enger (c' → as', 8 HT): Wie klingt diese Sexte?",
      opt: Array.of("Grosse Sexte (9 HT)", "Kleine Sexte (8 HT)"),
      richtig: 1,
      m1: 60,
      m2: 68
    },
    {
      frage: "Hör auf c' → h' (11 HT): Sehr spannungsvoll, zieht direkt nach oben ins c''!",
      opt: Array.of("Grosse Septime (11 HT)", "Kleine Septime (10 HT)"),
      richtig: 0,
      m1: 60,
      m2: 71
    },
    {
      frage: "Jetzt c' → b' (10 HT): Etwas weicher und bluesiger als die grosse Septime!",
      opt: Array.of("Grosse Septime (11 HT)", "Kleine Septime (10 HT)"),
      richtig: 1,
      m1: 60,
      m2: 70
    },
    {
      frage: "Hör auf d' → a' (7 HT): Welches reine Intervall erklingt hier?",
      opt: Array.of("Reine Quinte (7 HT)", "Reine Oktave (12 HT)"),
      richtig: 0,
      m1: 62,
      m2: 69
    },
    {
      frage: "Letzter Hör-Check (c' → c''): Gleicher Tonname eine Etage höher (12 HT)!",
      opt: Array.of("Grosse Septime (11 HT)", "Reine Oktave (12 HT)"),
      richtig: 1,
      m1: 60,
      m2: 72
    }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap40Intervall(runden[idx].m1, runden[idx].m2);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap40_4", 170, "Intervall-Gehör-Champion! 🎧🐉", "8 von 8! Du hörst reine Quarte, Quinte, Oktave sowie grosse & kleine Sexten und Septimen heraus!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap40_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>40.4 Gehör-Check</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:40px; margin:4px 0;">🎧🐉</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#e11d48;" onclick="hoereKap40_4()">🔊 Intervall nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Lausche genau auf den Abstand der beiden Steinway-Töne!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap40_4 = spieleAkt;

  window.checkKap40_4 = (optIdx) => {
    if (optIdx === runden[idx].richtig) {
      idx++;
      render("Goldene Drachen-Ohren! 🎧✅");
      if (idx < runden.length) setTimeout(spieleAkt, 550);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal genau auf die Spannung und Grösse des Sprungs! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 300);
}
// 40.5 Drachen-Intervall-Meisterprüfung (8 Übungen mit 3 Herzen!)
function starteKap40Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap40Intro(5, () => starteKap40Finale(true)); return; }
  const fragen = Array.of(
    {
      frage: "Prüfung 1: Wie viele Halbtonschritte hat eine REINE Quarte (z. B. c' → f')?",
      opt: Array.of("5 Halbtonschritte", "4 Halbtonschritte", "6 Halbtonschritte", "7 Halbtonschritte"),
      richtig: 0,
      m1: 60,
      m2: 65
    },
    {
      frage: "Prüfung 2: Wie viele Halbtonschritte hat eine REINE Quinte (z. B. c' → g')?",
      opt: Array.of("5 Halbtonschritte", "7 Halbtonschritte", "6 Halbtonschritte", "8 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 67
    },
    {
      frage: "Prüfung 3: Wie viele Halbtonschritte hat eine KLEINE Sexte (z. B. c' → as')?",
      opt: Array.of("7 Halbtonschritte", "9 Halbtonschritte", "8 Halbtonschritte", "10 Halbtonschritte"),
      richtig: 2,
      m1: 60,
      m2: 68
    },
    {
      frage: "Prüfung 4: Wie viele Halbtonschritte hat eine GROSSE Sexte (z. B. c' → a')?",
      opt: Array.of("8 Halbtonschritte", "10 Halbtonschritte", "11 Halbtonschritte", "9 Halbtonschritte"),
      richtig: 3,
      m1: 60,
      m2: 69
    },
    {
      frage: "Prüfung 5: Wie viele Halbtonschritte hat eine KLEINE Septime (z. B. c' → b')?",
      opt: Array.of("10 Halbtonschritte", "9 Halbtonschritte", "11 Halbtonschritte", "12 Halbtonschritte"),
      richtig: 0,
      m1: 60,
      m2: 70
    },
    {
      frage: "Prüfung 6: Wie viele Halbtonschritte hat eine GROSSE Septime (z. B. c' → h')?",
      opt: Array.of("10 Halbtonschritte", "11 Halbtonschritte", "9 Halbtonschritte", "12 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 71
    },
    {
      frage: "Prüfung 7: Welches Intervall bilden f' und b' (genau 5 Halbtonschritte)?",
      opt: Array.of("Grosse Terz (4 HT)", "Reine Quinte (7 HT)", "Reine Quarte (5 HT)", "Kleine Sexte (8 HT)"),
      richtig: 2,
      m1: 65,
      m2: 70
    },
    {
      frage: "Prüfung 8: Welche Intervalle nennt man «REIN» (nicht gross und nicht klein)?",
      opt: Array.of(
        "Sekunde, Terz, Sexte & Septime",
        "Nur Terz & Quinte",
        "Nur Sekunde & Septime",
        "Prime (1), Quarte (4), Quinte (5) & Oktave (8)"
      ),
      richtig: 3,
      m1: 60,
      m2: 72
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🐉</div><h2>Drachen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap40Finale(true)">Intervall-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap40_5", 220, "Drachen-Intervall-Meister:in! 🏆🐉", "8 von 8! Du beherrschst jetzt die komplette Intervall-Feinbestimmung von der Prime bis zur Oktave!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap40_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Intervall-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🐉🎯🏆</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "r. 4 = 5 · r. 5 = 7 · kl. 6 = 8 · gr. 6 = 9 · kl. 7 = 10 · gr. 7 = 11 · r. 8 = 12 HT"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap40_5 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap40Intervall(akt.m1, akt.m2);
      idx++;
      render("Meister-Treffer! 🐉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
