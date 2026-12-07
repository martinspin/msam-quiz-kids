// =========================================================
// KAPITEL 36: Fröhlich oder traurig? Dur & Moll-Parallelen
// =========================================================

function spieleKap36Klang(midis, alsAkkord = false) {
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
    gain.gain.exponentialRampToValueAtTime(0.26, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.58);
  });
}
const KAP36_INTROS = {
  1: {
    titel: "36.1 Gehör-Labor: Strahlendes Dur (☀️) oder sanftes Moll (🌙)?",
    icon: "🎭",
    farbe: "#7c3aed",
    text: "Hör genau auf die Stimmung eines Dreiklangs: <b>Dur</b> klingt hell, fröhlich und strahlend wie Sonnenschein ☀️ – <b>Moll</b> klingt weich, geheimnisvoll oder nachdenklich wie sanfter Mondschein 🌙.",
    merksatz: "💡 <b>Klang-Geheimnis:</b> Der mittlere Ton (die <b>Terz</b>) liegt in <b>Moll einen Halbton tiefer</b> als in Dur – das verändert sofort die ganze Gefühlswelt!",
    noten: Array.of({ stufe: -2, farbe: "#eab308", mitHals: true }, { stufe: 0, farbe: "#eab308", mitHals: true }, { stufe: 2, farbe: "#eab308", mitHals: true }),
    klangText: "🔊 C-Dur (☀️) vs. a-Moll (🌙) anhören",
    midis: Array.of(60, 64, 67, 57, 60, 64)
  },
  2: {
    titel: "36.2 Der 3-Halbtöne-Abwärts-Trick: Paralleltonarten finden",
    icon: "🪜",
    farbe: "#2563eb",
    text: "Jede Dur-Tonart hat eine <b>Moll-Schwester (Paralleltonart)</b>, die <b>genau dieselben Vorzeichen</b> benutzt! Geh vom Dur-Grundton einfach <b>3 Halbtonschritte abwärts</b> (jede Taste zählt mit!), schon landest du auf dem Grundton der Moll-Parallele.",
    merksatz: "💡 <b>Schreib-Regel:</b> <b>Dur</b> schreibt man immer <b>GROSS</b> (z. B. C-Dur) – <b>Moll</b> schreibt man immer <b>klein</b> (z. B. a-Moll)!",
    noten: Array.of({ stufe: -2, farbe: "#2563eb", mitHals: true }, { stufe: -4, farbe: "#7c3aed", mitHals: true }),
    klangText: "🔊 Sprung c’ → a (3 Halbtöne tiefer) anhören",
    midis: Array.of(60, 57)
  },
  3: {
    titel: "36.3 Moll-Parallelen-Paare: Geschwister-Tonarten zuordnen",
    icon: "🃏",
    farbe: "#0d9488",
    text: "Jetzt verbindest du alle wichtigen Geschwisterpaare miteinander! Weil beide Tonarten dieselben Vorzeichen vorne am Notenschlüssel tragen, teilen sie sich denselben Tonvorrat.",
    merksatz: "💡 <b>Die wichtigsten Paare:</b> <b>C-Dur / a-Moll</b> (0) • <b>G-Dur / e-Moll</b> (1♯) • <b>F-Dur / d-Moll</b> (1♭) • <b>D-Dur / h-Moll</b> (2♯) • <b>B-Dur / g-Moll</b> (2♭)!",
    tonart: "G",
    noten: Array.of({ stufe: 2, farbe: "#0284c7", mitHals: true }, { stufe: 0, farbe: "#7c3aed", mitHals: true }),
    klangText: "🔊 G-Dur & e-Moll (beide 1♯) anhören",
    midis: Array.of(67, 71, 74, 64, 67, 71)
  },
  4: {
    titel: "36.4 Die natürliche a-Moll-Tonleiter auf dem Klavier",
    icon: "🎹",
    farbe: "#d97706",
    text: "Genau wie C-Dur braucht auch ihre Moll-Schwester <b>a-Moll</b> <b>keine einzige schwarze Taste</b>! Sie startet aber nicht auf c’, sondern auf dem tiefen <b>a</b> und wandert über nur weisse Tasten hoch bis zum <b>a’</b>.",
    merksatz: "💡 <b>a-Moll-Leiter:</b> <b>a – h – c’ – d’ – e’ – f’ – g’ – a’</b> (nur weisse Tasten)!",
    noten: Array.of({ stufe: -4, farbe: "#7c3aed", mitHals: true }, { stufe: -2, farbe: "#0f172a", mitHals: true }, { stufe: 0, farbe: "#0f172a", mitHals: true }, { stufe: 3, farbe: "#7c3aed", mitHals: true }),
    klangText: "🔊 a-Moll-Dreiklang (a – c’ – e’ – a’) anhören",
    midis: Array.of(57, 60, 64, 69)
  },
  5: {
    titel: "36.5 Dur- oder Moll-Detektiv im Notenbild",
    icon: "🔍",
    farbe: "#059669",
    text: "Wenn C-Dur und a-Moll beide 0 Vorzeichen haben – wie erkennst du im Notenbild, welche Tonart es ist? Schau auf den <b>Anfangs- und Schlusston</b> (den Grundton) der Melodie!",
    merksatz: "💡 <b>Detektiv-Regel:</b> Vorzeichen zeigen das Geschwisterpaar – der <b>erste und letzte Ton</b> verrät, ob es Dur oder Moll ist!",
    tonart: "F",
    noten: Array.of({ stufe: -1, farbe: "#7c3aed", mitHals: true }, { stufe: 1, farbe: "#0f172a", mitHals: true }, { stufe: 3, farbe: "#0f172a", mitHals: true }, { stufe: -1, farbe: "#7c3aed", mitHals: true }),
    klangText: "🔊 d-Moll-Melodie (1♭, Grundton d’) anhören",
    midis: Array.of(62, 65, 69, 62)
  },
  6: {
    titel: "36.6 Dur- & Moll-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 5 Prüfungsfragen zu <b>Dur, Moll und den Paralleltonarten</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und schalte die Fuchs-Groove-Werkstatt frei!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Gleiche Vorzeichen + 3 Halbtöne tiefer = Moll-Parallele!",
    noten: Array.of({ stufe: -2, farbe: "#2563eb", mitHals: true }, { stufe: 0, farbe: "#2563eb", mitHals: true }, { stufe: 2, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 C-Dur-Akkord anhören",
    midis: Array.of(60, 64, 67)
  }
};

function zeigeKap36Intro(nr, startFn) {
  const info = KAP36_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(36)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap36-intro-noten" style="max-width:460px; margin:6px auto;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap36-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f5f3ff; border:2px solid #ddd6fe; border-radius:14px; padding:12px 16px; font-size:14px; color:#4c1d95; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap36-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  renderNotenSystem("kap36-intro-noten", {
    schluessel: "violin",
    tonart: info.tonart || "",
    noten: info.noten
  });

  document.getElementById("btn-kap36-intro-sound").onclick = () => spieleKap36Klang(info.midis, false);
  document.getElementById("btn-kap36-intro-start").onclick = () => startFn();
}

// 36.1 Gehör-Labor: Strahlendes Dur (fröhlich/hell) oder sanftes Moll (traurig/weich)?
// 36.1 Gehör-Labor:
function starteKap36Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(1, () => starteKap36Hoeren(true)); return; }
  const runden = Array.of(
    { titel: "Klang 1: C-Dur (c' – e' – g')", midis: Array.of(60, 64, 67), opt: Array.of("☀️ Strahlendes DUR (fröhlich)", "🌙 Sanftes MOLL (nachdenklich/weich)"), richtig: 0 },
    { titel: "Klang 2: a-Moll (a – c' – e')", midis: Array.of(57, 60, 64), opt: Array.of("☀️ Strahlendes DUR (fröhlich)", "🌙 Sanftes MOLL (nachdenklich/weich)"), richtig: 1 },
    { titel: "Klang 3: d-Moll (d' – f' – a')", midis: Array.of(62, 65, 69), opt: Array.of("🌙 Sanftes MOLL (nachdenklich/weich)", "☀️ Strahlendes DUR (fröhlich)"), richtig: 0 },
    { titel: "Klang 4: G-Dur (g' – h' – d'')", midis: Array.of(67, 71, 74), opt: Array.of("🌙 Sanftes MOLL (nachdenklich/weich)", "☀️ Strahlendes DUR (fröhlich)"), richtig: 1 },
    { titel: "Klang 5: e-Moll (e' – g' – h')", midis: Array.of(64, 67, 71), opt: Array.of("🌙 Sanftes MOLL (nachdenklich/weich)", "☀️ Strahlendes DUR (fröhlich)"), richtig: 0 },
    { titel: "Klang 6: F-Dur (f' – a' – c'')", midis: Array.of(65, 69, 72), opt: Array.of("☀️ Strahlendes DUR (fröhlich)", "🌙 Sanftes MOLL (nachdenklich/weich)"), richtig: 0 }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap36Klang(runden[idx].midis, false);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap36_1", 140, "Dur- & Moll-Ohren-Ass! 👂🎭", "Du hörst sofort, ob eine Musik hell in Dur oder weich in Moll klingt!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap36_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>36.1 Gehör-Labor: Dur oder Moll?</span><span>Klang ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">☀️🎭🌙</div>
        <h2>Hör genau hin: Klingt das nach hellem DUR oder weichem MOLL?</h2>
        <button type="button" class="btn-primary" style="margin:8px 0; background:#7c3aed;" onclick="hoereKap36_1()">🔊 Klang nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: Dur klingt wie Sonnenschein, Moll wie sanfter Mondschein!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap36_1 = spieleAkt;

  window.checkKap36_1 = (optIdx) => {
    const akt = runden[idx];
    if (optIdx === akt.richtig) {
      spieleKap36Klang(akt.midis, true);
      idx++;
      render("Super gehört! 🎭✅");
      if (idx < runden.length) setTimeout(spieleAkt, 480);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal auf den 2. Ton (die Terz): hell & hoch = Dur, weich & tief = Moll! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 250);
}
// 36.2 Der 3-Halbtöne-Abwärts-Trick: Jede Dur-Tonart hat eine Moll-Schwester mit denselben Vorzeichen!
// 36.2 Der 3-Halbtöne-Abwärts-Trick:
function starteKap36Trick(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(2, () => starteKap36Trick(true)); return; }
  const aufgaben = Array.of(
    {
      frage: "Gehe von C-Dur 3 Halbtonschritte abwärts (c → h → b → a): Wie heisst die parallele Moll-Tonart von C-Dur?",
      opt: Array.of("g-Moll", "a-Moll", "e-Moll", "d-Moll"),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    },
    {
      frage: "Warum sind C-Dur und a-Moll Geschwister (Paralleltonarten)?",
      opt: Array.of(
        "Sie starten auf demselben Ton",
        "Sie haben beide 2 Kreuze",
        "Sie benutzen genau dieselben Töne & Vorzeichen (0 Vorzeichen!)",
        "Sie klingen genau gleich fröhlich"
      ),
      richtig: 2,
      midis: Array.of(60, 64, 67)
    },
    {
      frage: "Gehe von G-Dur 3 Halbtonschritte abwärts (g → fis → f → e): Wie heisst die Moll-Parallele von G-Dur (1 ♯)?",
      opt: Array.of("d-Moll", "h-Moll", "a-Moll", "e-Moll"),
      richtig: 3,
      midis: Array.of(64, 67, 71)
    },
    {
      frage: "Gehe von F-Dur 3 Halbtonschritte abwärts (f → e → es → d): Wie heisst die Moll-Parallele von F-Dur (1 ♭)?",
      opt: Array.of("d-Moll", "g-Moll", "c-Moll", "a-Moll"),
      richtig: 0,
      midis: Array.of(62, 65, 69)
    },
    {
      frage: "Wie schreibt man Dur- und Moll-Tonarten in der Musik richtig auf?",
      opt: Array.of(
        "Beide immer klein (c-dur, a-moll)",
        "Dur GROSS (z. B. C-Dur), Moll klein (z. B. a-Moll)",
        "Dur klein, Moll GROSS",
        "Beide immer mit Kreuz"
      ),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap36_2", 150, "3-Halbtöne-Trick-Profi! 🪜🎭", "3 Halbtonschritte abwärts (oder 6. Stufe der Dur-Tonleiter) – du findest jede Moll-Parallele!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap36_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>36.2 Der 3-Halbtöne-Abwärts-Trick</span><span>Rätsel ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="background:linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border:2px solid #7c3aed; border-radius:16px; padding:12px; margin:8px 0;">
          <div style="font-size:13px; font-weight:800; color:#5b21b6;">🪜 FUCHS-TRICK FÜR MOLL-PARALLELEN</div>
          <div style="font-size:15px; font-weight:900; color:#0f172a; margin-top:4px;">
            Vom Dur-Grundton <strong>3 Halbtonschritte nach unten</strong> gehen → gleiche Vorzeichen!
          </div>
        </div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle auf den Klaviertasten gedanklich 3 Halbtonschritte abwärts!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap36_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap36Klang(akt.midis, true);
      idx++;
      render("Trick sitzt! 🪜✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle vom Dur-Ton 3 Tasten (inkl. schwarze Tasten) nach links! ❌");
    }
  };
  render();
}
// 36.3 Moll-Parallelen-Paare: Ordne alle Geschwister-Tonarten einander zu!
// 36.3 Moll-Parallelen-Paare:
function starteKap36Memory(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(3, () => starteKap36Memory(true)); return; }
  const paare = Array.of(
    { dur: "C-Dur (0 Vorzeichen)", frage: "Welche Moll-Tonart hat genau wie C-Dur 0 Vorzeichen?", opt: Array.of("e-Moll", "a-Moll", "d-Moll", "g-Moll"), richtig: 1, midis: Array.of(57, 60, 64) },
    { dur: "G-Dur (1 ♯: fis)", frage: "Welche Moll-Tonart hat genau wie G-Dur 1 Kreuz (fis)?", opt: Array.of("h-Moll", "a-Moll", "e-Moll", "d-Moll"), richtig: 2, midis: Array.of(64, 67, 71) },
    { dur: "F-Dur (1 ♭: b)", frage: "Welche Moll-Tonart hat genau wie F-Dur 1 Be (b)?", opt: Array.of("d-Moll", "g-Moll", "c-Moll", "e-Moll"), richtig: 0, midis: Array.of(62, 65, 69) },
    { dur: "D-Dur (2 ♯: fis, cis)", frage: "Gehe von D-Dur 3 Halbtöne abwärts (d → cis → c → h): Wie heisst die Parallele von D-Dur?", opt: Array.of("fis-Moll", "e-Moll", "a-Moll", "h-Moll"), richtig: 3, midis: Array.of(59, 62, 66) },
    { dur: "B-Dur (2 ♭: b, es)", frage: "Gehe von B-Dur 3 Halbtöne abwärts (b → a → as → g): Wie heisst die Parallele von B-Dur?", opt: Array.of("g-Moll", "d-Moll", "c-Moll", "f-Moll"), richtig: 0, midis: Array.of(67, 70, 74) },
    { dur: "A-Dur (3 ♯) & Es-Dur (3 ♭)", frage: "Welches Paar gehört zu A-Dur (3 ♯) und Es-Dur (3 ♭)?", opt: Array.of("e-Moll & d-Moll", "fis-Moll & c-Moll", "h-Moll & g-Moll", "a-Moll & f-Moll"), richtig: 1, midis: Array.of(60, 63, 67) }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= paare.length) {
      abschliessenSpiel("kap36_3", 160, "Parallelen-Partner-Ass! 🃏🎭", "C/a, G/e, F/d, D/h, B/g, A/fis, Es/c – du kennst alle Dur- & Moll-Geschwister!");
      return;
    }
    const akt = paare[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap36_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>36.3 Moll-Parallelen-Paare</span><span>Paar ${idx + 1} / ${paare.length}</span></div>
        <div style="display:inline-block; background:#ede9fe; border:2px solid #7c3aed; border-radius:14px; padding:8px 22px; font-size:21px; font-weight:900; color:#5b21b6; margin:6px 0;">
          ☀️ ${akt.dur}
        </div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: 3 Halbtonschritte unter dem Dur-Grundton liegt die Moll-Partnerin!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap36_3 = (optIdx) => {
    const akt = paare[idx];
    if (optIdx === akt.richtig) {
      spieleKap36Klang(akt.midis, true);
      idx++;
      render("Geschwisterpaar gefunden! 🃏✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle 3 Halbtöne vom Dur-Grundton abwärts! ❌");
    }
  };
  render();
}
// 36.4 Die natürliche Moll-Tonleiter auf dem Klavier (a-Moll: nur weisse Tasten von a bis a'!)
// 36.4 Natürliche a-Moll-Tonleiter:
function starteKap36Klavier(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(4, () => starteKap36Klavier(true)); return; }
  if (!skipIntro) { zeigeKap36Intro(4, () => starteKap36Klavier(true)); return; }
  const toene = Array.of(
    { name: "a (1. Stufe)", midi: 57 },
    { name: "h (2. Stufe)", midi: 59 },
    { name: "c' (3. Stufe – kleine Terz!)", midi: 60 },
    { name: "d' (4. Stufe)", midi: 62 },
    { name: "e' (5. Stufe)", midi: 64 },
    { name: "f' (6. Stufe)", midi: 65 },
    { name: "g' (7. Stufe)", midi: 67 },
    { name: "a' (8. Stufe – Oktave!)", midi: 69 }
  );
  let schritt = 0;

  const render = (fb = "") => {
    if (schritt >= toene.length) {
      spieleKap36Klang(Array.of(57, 60, 64, 69), false);
      abschliessenSpiel("kap36_4", 170, "a-Moll-Tonleiter-Profi! 🎹🌙", "Du hast die natürliche a-Moll-Tonleiter (a – h – c' – d' – e' – f' – g' – a') komplett gespielt!");
      return;
    }
    const akt = toene[schritt];
    const gespielte = toene.slice(0, schritt).map((t) => t.midi);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>36.4 Natürliche a-Moll-Tonleiter</span><span>Ton ${schritt + 1} / ${toene.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🎹🌙</div>
        <h2>Spiele die a-Moll-Tonleiter hoch! Nächster Ton: <span style="color:#7c3aed; font-weight:900;">${akt.name}</span></h2>
        <div id="kap36-4-klavier" style="max-width:440px; margin:12px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: Wie C-Dur nutzt a-Moll nur weisse Tasten – startet aber auf dem tiefen a!"}</p>
      </div>`;

    baueKlaviatur("kap36-4-klavier", {
      startMidi: 57,
      endMidi: 72,
      highlightMidis: gespielte,
      zeigeNotennamen: true,
      onKeyClick: (midi) => {
        spieleKap36Klang(Array.of(midi), true);
        if (midi === akt.midi) {
          schritt++;
          render("Super! Weiter zum nächsten Ton der a-Moll-Leiter! 🎹✅");
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render(`Das war nicht ${akt.name} – schau auf den Tastennamen! ❌`);
        }
      }
    });
  };
  render();
}
// 36.5 Dur- oder Moll-Detektiv im Notenbild: Schau auf Vorzeichen UND Anfangs-/Schlusston!
// 36.5 Dur- oder Moll-Detektiv:
function starteKap36Detektiv(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(5, () => starteKap36Detektiv(true)); return; }

  const faelle = Array.of(
    {
      tonartProp: "C",
      noten: Array.of(
        { stufe: -4, farbe: "#7c3aed", mitHals: true },
        { stufe: -2, farbe: "#0f172a", mitHals: true },
        { stufe: 0, farbe: "#0f172a", mitHals: true },
        { stufe: -4, farbe: "#7c3aed", mitHals: true }
      ),
      frage: "0 Vorzeichen, aber die Melodie startet und endet auf dem tiefen a (a – c' – e' – a): Welche Tonart ist das?",
      opt: Array.of("C-Dur", "a-Moll", "G-Dur", "d-Moll"),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    },
    {
      tonartProp: "G",
      noten: Array.of(
        { stufe: 0, farbe: "#7c3aed", mitHals: true },
        { stufe: 2, farbe: "#0f172a", mitHals: true },
        { stufe: 4, farbe: "#0f172a", mitHals: true },
        { stufe: 0, farbe: "#7c3aed", mitHals: true }
      ),
      frage: "1 Kreuz (fis) vorne, aber die Melodie kreist um e' (e' – g' – h' – e'): Welche Tonart ist das?",
      opt: Array.of("G-Dur", "a-Moll", "e-Moll", "F-Dur"),
      richtig: 2,
      midis: Array.of(64, 67, 71)
    },
    {
      tonartProp: "F",
      noten: Array.of(
        { stufe: -1, farbe: "#7c3aed", mitHals: true },
        { stufe: 1, farbe: "#0f172a", mitHals: true },
        { stufe: 3, farbe: "#0f172a", mitHals: true },
        { stufe: -1, farbe: "#7c3aed", mitHals: true }
      ),
      frage: "1 Be (b) vorne, und die Melodie startet und landet auf d' (d' – f' – a' – d'): Welche Tonart ist das?",
      opt: Array.of("d-Moll", "F-Dur", "B-Dur", "g-Moll"),
      richtig: 0,
      midis: Array.of(62, 65, 69)
    },
    {
      tonartProp: "G",
      noten: Array.of(
        { stufe: 2, farbe: "#2563eb", mitHals: true },
        { stufe: 4, farbe: "#0f172a", mitHals: true },
        { stufe: 6, farbe: "#0f172a", mitHals: true },
        { stufe: 2, farbe: "#2563eb", mitHals: true }
      ),
      frage: "1 Kreuz (fis) vorne, und die Melodie startet und endet strahlend auf g' (g' – h' – d'' – g'):",
      opt: Array.of("e-Moll", "C-Dur", "D-Dur", "G-Dur"),
      richtig: 3,
      midis: Array.of(67, 71, 74)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= faelle.length) {
      abschliessenSpiel("kap36_5", 180, "Dur- & Moll-Detektiv:in! 🔍🎭", "Du weisst jetzt: Vorzeichen + Grundton am Anfang/Ende verraten sofort, ob es Dur oder Moll ist!");
      return;
    }
    const akt = faelle[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap36_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>36.5 Dur- oder Moll-Detektiv</span><span>Fall ${idx + 1} / ${faelle.length}</span></div>
        <div style="font-size:36px; margin:2px 0;">🔍🎭</div>
        <h2>${akt.frage}</h2>
        <div id="kap36-5-noten" style="max-width:480px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Detektiv-Regel: Vorzeichen zeigen das Geschwisterpaar – der Grundton (erste/letzte Note) entscheidet!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap36-5-noten", {
      schluessel: "violin",
      tonart: akt.tonartProp,
      noten: akt.noten
    });
  };

  window.checkKap36_5 = (optIdx) => {
    const akt = faelle[idx];
    if (optIdx === akt.richtig) {
      spieleKap36Klang(akt.midis, true);
      idx++;
      render("Fall gelöst! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau auf den farbigen Start- und Schlusston! ❌");
    }
  };
  render();
}
// 36.6 Dur- & Moll-Finale (3 Herzen!)
function starteKap36Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap36Intro(6, () => starteKap36Finale(true)); return; }
  const fragen = Array.of(
    {
      frage: "Prüfung 1: Wie heisst die parallele Moll-Tonart von C-Dur (beide haben 0 Vorzeichen)?",
      opt: Array.of("e-Moll", "a-Moll", "d-Moll", "g-Moll"),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    },
    {
      frage: "Prüfung 2: Wie viele Halbtonschritte gehst du vom Dur-Grundton abwärts zur Moll-Parallele?",
      opt: Array.of("2 Halbtonschritte", "4 Halbtonschritte", "3 Halbtonschritte", "5 Halbtonschritte"),
      richtig: 2,
      midis: Array.of(60, 64, 67)
    },
    {
      frage: "Prüfung 3: Welche Moll-Tonart hat wie G-Dur genau 1 Kreuz (fis)?",
      opt: Array.of("e-Moll", "h-Moll", "a-Moll", "d-Moll"),
      richtig: 0,
      midis: Array.of(64, 67, 71)
    },
    {
      frage: "Prüfung 4: Welche Moll-Tonart hat wie F-Dur genau 1 Be (b)?",
      opt: Array.of("g-Moll", "c-Moll", "a-Moll", "d-Moll"),
      richtig: 3,
      midis: Array.of(62, 65, 69)
    },
    {
      frage: "Prüfung 5: Woran erkennst du im Notenbild, ob ein Stück mit 0 Vorzeichen in C-Dur oder in a-Moll steht?",
      opt: Array.of(
        "Gar nicht – beide sind identisch",
        "Am Anfangs- und Schlusston (c = C-Dur, a = a-Moll)",
        "Am Violinschlüssel",
        "An der Taktart"
      ),
      richtig: 1,
      midis: Array.of(57, 60, 64)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Dur- & Moll-Finale gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap36Finale(true)">Dur- & Moll-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap36_6", 220, "Dur- & Moll-Meister:in! 🏆🎭", "Fantastisch! Du hörst Dur & Moll und findest jede Paralleltonart im Handumdrehen!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap36_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Dur- & Moll-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🎭🦊🏆</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "C/a (0) · G/e (1♯) · F/d (1♭) · D/h (2♯) · B/g (2♭)"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap36_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap36Klang(akt.midis, true);
      idx++;
      render("Meister-Treffer! 🎭✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
