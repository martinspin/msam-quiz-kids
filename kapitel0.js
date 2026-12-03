// kapitel0.js – Gehör & Klang-Entdecker (Stufe 1 – entspanntes Tempo)
function mischeZufallKap0(arr) {
  const kopie = arr.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function spieleTonFolgeLangsam(toene, abstandMs = 620, dauerSek = 0.7) {
  toene.forEach((midi, i) => {
    setTimeout(() => {
      if (typeof klavierAudio !== "undefined") {
        klavierAudio.spieleMidi(midi, dauerSek);
      }
    }, i * abstandMs);
  });
}

function zeigeKap0Intro(nr, startFn) {
  const karten = {
    1: {
      titel: "1.1 Hoch oder tief?",
      badge: "👂 Einführung • Tonhöhe",
      toene: Array.of(52, 72),
      abstand: 650,
      dauer: 0.75,
      hoerText: "🔊 Beispiel hören: Erst tief (🐻), dann hoch (🐦)",
      text: "Töne können ganz weit unten brummen wie ein <strong>großer Bär</strong> oder hoch oben zwitschern wie ein <strong>kleiner Vogel</strong>:",
      punkte: Array.of(
        "<strong>HÖHER:</strong> Der 2. Ton klettert nach oben – er klingt heller und feiner.",
        "<strong>TIEFER:</strong> Der 2. Ton taucht nach unten ab – er klingt dunkler und brummiger.",
        "<strong>Tipp:</strong> Stell dir beim Hören eine Treppe vor: Geht es rauf oder runter?"
      )
    },
    2: {
      titel: "1.2 Gleich oder verschieden?",
      badge: "👂 Einführung • Ton-Zwillinge",
      toene: Array.of(60, 60),
      abstand: 650,
      dauer: 0.75,
      hoerText: "🔊 Beispiel hören: Zwei genau gleiche Ton-Zwillinge",
      text: "Manchmal spielt das Klavier zweimal exakt dieselbe Taste – und manchmal springt es auf einen anderen Ton:",
      punkte: Array.of(
        "<strong>👯 Genau gleich:</strong> Beide Töne bleiben auf derselben Stufe stehen (wie Zwillinge).",
        "<strong>🔀 Verschieden:</strong> Der 2. Ton hüpft höher oder tiefer als der 1. Ton.",
        "<strong>Tipp:</strong> Summe den 1. Ton leise mit – bleibt deine Stimme gleich, sind die Töne gleich!"
      )
    },
    3: {
      titel: "1.3 Steigt oder fällt die Melodie?",
      badge: "👂 Einführung • Melodie-Richtung",
      toene: Array.of(60, 64, 67),
      abstand: 580,
      dauer: 0.65,
      hoerText: "🔊 Beispiel hören: Eine steigende 3-Ton-Melodie",
      text: "Wenn mehrere Töne nacheinander klingen, entsteht eine <strong>Melodie</strong> – wie ein Weg durch die Musik:",
      punkte: Array.of(
        "<strong>📈 Steigt:</strong> Jeder Ton geht ein Stück weiter nach oben (wie eine Treppe rauf).",
        "<strong>📉 Fällt:</strong> Jeder Ton rutscht ein Stück weiter nach unten (wie eine Rutschbahn).",
        "<strong>Tipp:</strong> Achte besonders auf den letzten Ton – ist er der höchste oder der tiefste?"
      )
    },
    4: {
      titel: "1.4 Staccato oder Legato?",
      badge: "👂 Einführung • Spielart",
      toene: Array.of(60, 62, 64, 65),
      abstand: 540,
      dauer: 0.14,
      hoerText: "🔊 Beispiel hören: Kurzes, hüpfendes Staccato",
      text: "Musiker können dieselben Töne ganz unterschiedlich spielen – kurz hüpfend oder weich verbunden:",
      punkte: Array.of(
        "<strong>🐸 Staccato (gestoßen):</strong> Die Töne sind ganz kurz und hüpfen wie ein Frosch – dazwischen hörst du kleine Pausen.",
        "<strong>🦢 Legato (gebunden):</strong> Die Töne fließen weich und ohne Lücke ineinander wie ein Schwan auf dem Wasser.",
        "<strong>Tipp:</strong> Hör auf die Lücken zwischen den Tönen!"
      )
    },
    5: {
      titel: "1.5 Boss-Challenge: Gehör-Entdecker",
      badge: "🏆 Einführung • Abschluss-Check",
      toene: Array.of(60, 64, 67),
      abstand: 580,
      dauer: 0.65,
      hoerText: "🔊 Beispiel-Melodie anhören",
      text: "Jetzt kommt dein großer Gehör-Check! In <strong>10 gemischten Runden</strong> testest du alles aus Kapitel 1:",
      punkte: Array.of(
        "<strong>Hoch oder tief:</strong> Klettert der 2. Ton rauf oder taucht er ab?",
        "<strong>Gleich oder verschieden:</strong> Sind es Ton-Zwillinge oder zwei verschiedene Töne?",
        "<strong>Steigen/Fallen & Staccato/Legato:</strong> Erkenne die Richtung und ob die Töne hüpfen oder fließen!"
      )
    }
  };
  const k = karten[nr];
  window._kap0IntroPlay = () => spieleTonFolgeLangsam(k.toene, k.abstand, k.dauer);
  window._kap0IntroGo = () => startFn();
  const listeHtml = k.punkte.map((p) => `<li style="margin:6px 0;line-height:1.45;">${p}</li>`).join("");
  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:left;border-top:6px solid #f59e0b;">
      <div class="quiz-meta"><span>${k.badge}</span><span>Kapitel 1</span></div>
      <h2 style="text-align:center;margin:8px 0 10px;">${k.titel}</h2>
      <p style="font-size:15px;color:#1e293b;margin:0 0 10px;">${k.text}</p>
      <div style="text-align:center;margin:8px 0 12px;">
        <button type="button" class="answer-btn" style="background:#fef3c7;border-color:#f59e0b;color:#78350f;max-width:340px;" onclick="_kap0IntroPlay()">${k.hoerText}</button>
      </div>
      <ul style="background:#fffbeb;border:1.5px solid #fcd34d;border-radius:14px;padding:12px 16px 12px 32px;margin:0 0 14px;color:#0f172a;font-size:14.5px;">
        ${listeHtml}
      </ul>
      <div style="text-align:center;">
        <button type="button" class="btn-primary" style="background:#d97706;font-size:17px;padding:12px 24px;" onclick="_kap0IntroGo()">Jetzt starten ▶</button>
      </div>
    </div>`;
}

function starteKap0Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap0Intro(1, starteKap0HochTief);
  if (nummer === 2) zeigeKap0Intro(2, starteKap0GleichVerschieden);
  if (nummer === 3) zeigeKap0Intro(3, starteKap0MelodieRichtung);
  if (nummer === 4) zeigeKap0Intro(4, starteKap0StaccatoLegato);
  if (nummer === 5 || nummer === 6) zeigeKap0Intro(5, starteKap0Boss);
}
// 1.1 Hoch oder tief? (10 Runden)
function starteKap0HochTief() {
  const runden = mischeZufallKap0(Array.of(
    { toene: Array.of(52, 72), antwort: "hoch" },
    { toene: Array.of(74, 53), antwort: "tief" },
    { toene: Array.of(48, 67), antwort: "hoch" },
    { toene: Array.of(76, 55), antwort: "tief" },
    { toene: Array.of(55, 76), antwort: "hoch" },
    { toene: Array.of(72, 50), antwort: "tief" },
    { toene: Array.of(50, 71), antwort: "hoch" },
    { toene: Array.of(79, 57), antwort: "tief" },
    { toene: Array.of(53, 74), antwort: "hoch" },
    { toene: Array.of(69, 48), antwort: "tief" }
  ));
  let idx = 0;

  const render = (hinweis = "Höre gut zu: Ist der 2. Ton höher oder tiefer als der 1. Ton?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap0_2", 100, "Ohren-Spitzer!", "Du erkennst sofort, ob ein Ton hoch hinaufklettert oder tief hinuntertaucht!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleTonFolgeLangsam(akt.toene, 650, 0.75);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>1.1 Hoch oder tief?</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:18px 0;">
          <button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:260px;"
                  onclick="replayKap0_1()">🔊 Nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button class="answer-btn" style="background:#fef9c3; border-color:#eab308; color:#713f12;" onclick="checkKap0_1('hoch')">🐦 2. Ton ist HÖHER</button>
          <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e;" onclick="checkKap0_1('tief')">🐻 2. Ton ist TIEFER</button>
        </div>
      </div>`;
  };

  window.replayKap0_1 = () => spieleTonFolgeLangsam(runden.at(idx).toene, 650, 0.75);
  window.checkKap0_1 = (wahl) => {
    if (wahl === runden.at(idx).antwort) {
      idx++;
      render("Super gehört! ✅", true);
    } else {
      klavierAudio.spieleQuietsch();
      render("Hör nochmals genau hin: Geht der 2. Ton nach oben (wie ein Vogel) oder nach unten (wie ein Bär)?", true);
    }
  };
  render();
}

// 1.2 Gleich oder verschieden? (10 Runden)
function starteKap0GleichVerschieden() {
  const runden = mischeZufallKap0(Array.of(
    { toene: Array.of(60, 60), antwort: "gleich" },
    { toene: Array.of(60, 67), antwort: "verschieden" },
    { toene: Array.of(64, 64), antwort: "gleich" },
    { toene: Array.of(65, 57), antwort: "verschieden" },
    { toene: Array.of(67, 67), antwort: "gleich" },
    { toene: Array.of(62, 69), antwort: "verschieden" },
    { toene: Array.of(69, 69), antwort: "gleich" },
    { toene: Array.of(72, 64), antwort: "verschieden" },
    { toene: Array.of(62, 62), antwort: "gleich" },
    { toene: Array.of(60, 65), antwort: "verschieden" }
  ));
  let idx = 0;

  const render = (hinweis = "Sind beide Töne genau gleich oder verschieden?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap0_3", 100, "Zwillings-Ohr!", "Du erkennst sofort, ob zwei Töne Zwillinge sind oder verschieden klingen!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleTonFolgeLangsam(akt.toene, 650, 0.75);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>1.2 Gleich oder verschieden?</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:18px 0;">
          <button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:260px;"
                  onclick="replayKap0_2()">🔊 Nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button class="answer-btn" style="background:#dcfce7; border-color:#16a34a; color:#14532d;" onclick="checkKap0_2('gleich')">👯 Genau gleich</button>
          <button class="answer-btn" style="background:#fee2e2; border-color:#ef4444; color:#7f1d1d;" onclick="checkKap0_2('verschieden')">🔀 Verschieden</button>
        </div>
      </div>`;
  };

  window.replayKap0_2 = () => spieleTonFolgeLangsam(runden.at(idx).toene, 650, 0.75);
  window.checkKap0_2 = (wahl) => {
    if (wahl === runden.at(idx).antwort) {
      idx++;
      render("Goldrichtig! ✅", true);
    } else {
      klavierAudio.spieleQuietsch();
      render("Tipp: Wenn beide Töne genau gleich hoch bleiben, sind es Zwillinge!", true);
    }
  };
  render();
}
// 1.3 Steigt oder fällt die Melodie? (10 Runden)
function starteKap0MelodieRichtung() {
  const runden = mischeZufallKap0(Array.of(
    { toene: Array.of(60, 64, 67), antwort: "steigt" },
    { toene: Array.of(67, 64, 60), antwort: "faellt" },
    { toene: Array.of(62, 65, 69), antwort: "steigt" },
    { toene: Array.of(72, 67, 64), antwort: "faellt" },
    { toene: Array.of(60, 62, 64), antwort: "steigt" },
    { toene: Array.of(69, 67, 65), antwort: "faellt" },
    { toene: Array.of(64, 67, 72), antwort: "steigt" },
    { toene: Array.of(67, 65, 62), antwort: "faellt" },
    { toene: Array.of(57, 60, 64), antwort: "steigt" },
    { toene: Array.of(65, 62, 59), antwort: "faellt" }
  ));
  let idx = 0;
  const render = (hinweis = "Klettert die kleine 3-Ton-Melodie nach oben oder rutscht sie nach unten?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap0_4", 120, "Melodie-Kompass!", "Du hörst sofort, in welche Richtung eine Melodie wandert!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleTonFolgeLangsam(akt.toene, 580, 0.65);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>1.3 Steigt oder fällt die Melodie?</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:18px 0;">
          <button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:260px;" onclick="replayKap0_3()">🔊 Nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button class="answer-btn" style="background:#fef9c3; border-color:#eab308; color:#713f12;" onclick="checkKap0_3('steigt')">📈 Steigt (Treppe rauf)</button>
          <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e;" onclick="checkKap0_3('faellt')">📉 Fällt (Rutsche runter)</button>
        </div>
      </div>`;
  };
  window.replayKap0_3 = () => spieleTonFolgeLangsam(runden.at(idx).toene, 580, 0.65);
  window.checkKap0_3 = (wahl) => {
    if (wahl === runden.at(idx).antwort) { idx++; render("Perfekt gehört! ✅", true); }
    else { klavierAudio.spieleQuietsch(); render("Hör auf den letzten Ton: Wird er immer höher oder immer tiefer?", true); }
  };
  render();
}

// 1.4 Staccato (hüpfend) oder Legato (gebunden)? (10 Runden)
function starteKap0StaccatoLegato() {
  const runden = mischeZufallKap0(Array.of(
    { toene: Array.of(60, 62, 64, 65), art: "staccato" },
    { toene: Array.of(60, 62, 64, 65), art: "legato" },
    { toene: Array.of(67, 65, 64, 62), art: "staccato" },
    { toene: Array.of(67, 65, 64, 62), art: "legato" },
    { toene: Array.of(60, 64, 67, 64), art: "staccato" },
    { toene: Array.of(60, 64, 67, 64), art: "legato" },
    { toene: Array.of(65, 64, 62, 60), art: "staccato" },
    { toene: Array.of(65, 64, 62, 60), art: "legato" },
    { toene: Array.of(62, 64, 65, 67), art: "staccato" },
    { toene: Array.of(62, 64, 65, 67), art: "legato" }
  ));
  let idx = 0;
  const spieleArt = (akt) => spieleTonFolgeLangsam(akt.toene, akt.art === "staccato" ? 540 : 580, akt.art === "staccato" ? 0.14 : 0.85);
  const render = (hinweis = "Hüpfen die Töne kurz wie ein Frosch (Staccato) oder fliessen sie weich zusammen (Legato)?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap0_5", 140, "Klang-Experte!", "Staccato und Legato unterscheidest du jetzt im Schlaf!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleArt(akt);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>1.4 Staccato oder Legato?</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:18px 0;">
          <button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:260px;" onclick="replayKap0_4()">🔊 Nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button class="answer-btn" style="background:#dcfce7; border-color:#16a34a; color:#14532d;" onclick="checkKap0_4('staccato')">🐸 Staccato (kurz & hüpfend)</button>
          <button class="answer-btn" style="background:#ede9fe; border-color:#7c3aed; color:#4c1d95;" onclick="checkKap0_4('legato')">🦢 Legato (weich & gebunden)</button>
        </div>
      </div>`;
  };
  window.replayKap0_4 = () => spieleArt(runden.at(idx));
  window.checkKap0_4 = (wahl) => {
    if (wahl === runden.at(idx).art) { idx++; render("Super erkannt! ✅", true); }
    else { klavierAudio.spieleQuietsch(); render("Tipp: Bei Staccato sind Pausen zwischen den kurzen Tönen, bei Legato klingen sie lang!", true); }
  };
  render();
}

// 1.5 Boss-Challenge: Gehör-Entdecker (10 gemischte Runden)
function starteKap0Boss() {
  const aufgaben = mischeZufallKap0(Array.of(
    { frage: "Ist der 2. Ton höher oder tiefer?", toene: Array.of(52, 74), dauer: 0.75, antwort: "hoch", opt: Array.of("hoch|🐦 Höher", "tief|🐻 Tiefer") },
    { frage: "Ist der 2. Ton höher oder tiefer?", toene: Array.of(72, 50), dauer: 0.75, antwort: "tief", opt: Array.of("hoch|🐦 Höher", "tief|🐻 Tiefer") },
    { frage: "Sind diese 2 Töne gleich oder verschieden?", toene: Array.of(64, 64), dauer: 0.75, antwort: "gleich", opt: Array.of("gleich|👯 Gleich", "verschieden|🔀 Verschieden") },
    { frage: "Sind diese 2 Töne gleich oder verschieden?", toene: Array.of(60, 67), dauer: 0.75, antwort: "verschieden", opt: Array.of("gleich|👯 Gleich", "verschieden|🔀 Verschieden") },
    { frage: "Steigt oder fällt diese Melodie?", toene: Array.of(60, 64, 67), dauer: 0.65, antwort: "steigt", opt: Array.of("steigt|📈 Steigt", "faellt|📉 Fällt") },
    { frage: "Steigt oder fällt diese Melodie?", toene: Array.of(69, 65, 62), dauer: 0.65, antwort: "faellt", opt: Array.of("steigt|📈 Steigt", "faellt|📉 Fällt") },
    { frage: "Klingt das Staccato oder Legato?", toene: Array.of(60, 62, 64, 65), dauer: 0.14, antwort: "staccato", opt: Array.of("staccato|🐸 Staccato", "legato|🦢 Legato") },
    { frage: "Klingt das Staccato oder Legato?", toene: Array.of(67, 65, 64, 62), dauer: 0.85, antwort: "legato", opt: Array.of("staccato|🐸 Staccato", "legato|🦢 Legato") },
    { frage: "Ist der 2. Ton höher oder tiefer?", toene: Array.of(55, 76), dauer: 0.75, antwort: "hoch", opt: Array.of("hoch|🐦 Höher", "tief|🐻 Tiefer") },
    { frage: "Steigt oder fällt diese Melodie?", toene: Array.of(72, 67, 60), dauer: 0.65, antwort: "faellt", opt: Array.of("steigt|📈 Steigt", "faellt|📉 Fällt") }
  ));
  let idx = 0;
  const render = (hinweis = "", autoPlay = true) => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap0_boss", 220, "Gehör-Entdecker Boss! 🏆", "Du hast alle 10 Gehör-Prüfungen souverän gemeistert!");
      return;
    }
    const akt = aufgaben.at(idx);
    if (autoPlay) spieleTonFolgeLangsam(akt.toene, 580, akt.dauer);
    const btns = akt.opt.map((entry) => {
      const [val, label] = entry.split("|");
      return `<button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f;" onclick="checkKap0Boss('${val}')">${label}</button>`;
    }).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>1.5 Boss-Challenge: Gehör</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div style="margin:18px 0;">
          <button class="answer-btn" style="background:#fef9c3; border-color:#eab308; color:#713f12; max-width:260px;" onclick="replayKap0Boss()">🔊 Nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis || akt.frage}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">${btns}</div>
      </div>`;
  };
  window.replayKap0Boss = () => { const akt = aufgaben.at(idx); spieleTonFolgeLangsam(akt.toene, 580, akt.dauer); };
  window.checkKap0Boss = (wahl) => {
    if (wahl === aufgaben.at(idx).antwort) { idx++; render("Boss-Punkt geholt! ✅", true); }
    else { klavierAudio.spieleQuietsch(); render("Hör dir die Töne nochmals in Ruhe an!", true); }
  };
  render();
}
