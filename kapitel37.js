// =========================================================
// KAPITEL 37: Fuchs-Groove-Werkstatt – Achtel-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2)
// =========================================================

function spieleKap37Groove(pattern, tempoBpm = 104) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  const achtelSec = 60 / tempoBpm / 2;

  pattern.forEach((typ, idx) => {
    const t0 = ctx.currentTime + 0.03 + idx * achtelSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (typ === "accent") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, t0);
      osc.frequency.exponentialRampToValueAtTime(160, t0 + 0.11);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.42, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
    } else if (typ === "beat") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, t0);
      osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.09);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.26, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.07, t0 + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.18);
  });
}

// 37.1 Achtel-Bausteine (ohne Tap): 8 Achtel im 4/4-Takt neu gruppieren!
function starteKap37Zaehlen() {
  const fragen = Array.of(
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
      formel: "3 + 3 + 2 = 8 Achtel",
      frage: "Wie viele Achtel ergeben die Gruppe «3 + 3 + 2» zusammen?",
      opt: Array.of("6 Achtel", "8 Achtel (genau ein voller 4/4-Takt!)", "7 Achtel", "9 Achtel"),
      richtig: 1,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
    },
    {
      gruppen: Array.of("1", "1 – 2", "1 – 2", "1 – 2 – 3"),
      formel: "1 + 2 + 2 + 3 = 8 Achtel",
      frage: "Welche Achtel-Aufteilung passt ebenfalls genau in einen 4/4-Takt (8 Achtel)?",
      opt: Array.of("1 + 2 + 2 + 3 (= 8 Achtel)", "3 + 3 + 3 (= 9 Achtel)", "2 + 2 + 3 (= 7 Achtel)", "1 + 2 + 2 + 1 (= 6 Achtel)"),
      richtig: 0,
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1", "1 – 2"),
      formel: "3 + 2 + 1 + 2 = 8 Achtel",
      frage: "Was passiert bei der Aufteilung «3 + 2 + 1 + 2» immer auf der «1» jeder Gruppe?",
      opt: Array.of("Es wird leise pausiert", "Dort sitzt der neue Groove-Akzent (Gruppen-Start)!", "Der Takt ist zu Ende", "Man spielt nur Viertel"),
      richtig: 1,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1 – 2 – 3"),
      formel: "3 + 2 + 3 = 8 Achtel",
      frage: "Wie viele Achtel-Bausteine hörst du beim Groove «3 + 2 + 3»?",
      opt: Array.of("2 Bausteine", "4 Bausteine", "3 Bausteine (lang – kurz – lang)", "5 Bausteine"),
      richtig: 2,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "tick", "tick")
    },
    {
      gruppen: Array.of("1 – 2 – 3", "1 – 2", "1 – 2 – 1"),
      formel: "3 + 2 + 2 + 1 = 8 Achtel",
      frage: "Warum klingen «3 + 3 + 2» oder «1 + 2 + 2 + 3» viel spannender als «2 + 2 + 2 + 2»?",
      opt: Array.of(
        "Weil die Schwerpunkte mal nach 3, mal nach 2 und mal nach 1 Achtel wechseln!",
        "Weil es schneller ist",
        "Weil es nur 3 Schläge sind",
        "Weil keine Achtel vorkommen"
      ),
      richtig: 0,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "tick", "accent")
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap37_1", 140, "Achtel-Baustein-Profi! 🧱🥁", "Du hast verstanden, wie man 8 Achtel in spannende Groove-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2) zerlegt!");
      return;
    }
    const akt = fragen[idx];
    const bloeckeHtml = akt.gruppen.map((g, i) => {
      const farben = Array.of("#f59e0b", "#db2777", "#0d9488", "#4f46e5");
      const col = farben[i % farben.length];
      return `<div style="flex:${g.split("–").length}; background:${col}; color:#fff; padding:10px 4px; border-radius:12px; font-weight:900; font-size:13px;">${g}</div>`;
    }).join("");

    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap37_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.1 Achtel-Bausteine (8 Achtel)</span><span>Baustein ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:15px; font-weight:900; color:#b45309; margin-top:4px;">${akt.formel}</div>
        <div style="display:flex; gap:6px; margin:10px 0;">${bloeckeHtml}</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="hoereKap37_1()">🔊 Achtel-Groove anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Hör genau auf die 1 jeder Gruppe!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap37_1 = () => spieleKap37Groove(fragen[idx].pattern);

  window.checkKap37_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap37Groove(akt.pattern);
      idx++;
      render("Baustein erkannt! 🧱✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Achtel-Zahlen zusammen – ein 4/4-Takt hat immer 8 Achtel! ❌");
    }
  };
  render();
}
// 37.2 Hör-Detektiv (ohne Tap): Welches Achtel-Muster erklingt hier?
function starteKap37Offbeat() {
  const runden = Array.of(
    {
      titel: "Muster 1: Lang – Lang – Kurz",
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick"),
      opt: Array.of("3 + 3 + 2 Achtel", "2 + 2 + 2 + 2 Achtel", "1 + 2 + 2 + 3 Achtel"),
      richtig: 0
    },
    {
      titel: "Muster 2: Kurz – Mittel – Mittel – Lang",
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick"),
      opt: Array.of("3 + 3 + 2 Achtel", "1 + 2 + 2 + 3 Achtel", "4 + 4 Achtel"),
      richtig: 1
    },
    {
      titel: "Muster 3: Lang – Mittel – Kurz – Mittel",
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick"),
      opt: Array.of("2 + 2 + 2 + 2 Achtel", "3 + 3 + 2 Achtel", "3 + 2 + 1 + 2 Achtel"),
      richtig: 2
    },
    {
      titel: "Muster 4: Lang – Kurz – Lang",
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "tick", "tick"),
      opt: Array.of("3 + 2 + 3 Achtel", "1 + 1 + 2 + 4 Achtel", "2 + 2 + 2 + 2 Achtel"),
      richtig: 0
    }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap37Groove(runden[idx].pattern, 102);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap37_2", 150, "Groove-Ohren-Detektiv:in! 👂🥁", "Du hörst sofort heraus, wie die 8 Achtel im Takt aufgeteilt sind!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap37_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.2 Achtel-Hör-Detektiv</span><span>Muster ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">👂🥁</div>
        <h2>Welches Achtel-Muster hörst du hier?</h2>
        <button type="button" class="btn-primary" style="margin:8px 0; background:#d97706;" onclick="hoereKap37_2()">🔊 Muster nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle leise mit: «1-2-3 / 1-2-3 / 1-2» oder «1 / 1-2 / 1-2 / 1-2-3»!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap37_2 = spieleAkt;

  window.checkKap37_2 = (optIdx) => {
    if (optIdx === runden[idx].richtig) {
      idx++;
      render("Muster genau herausgehört! 👂✅");
      if (idx < runden.length) setTimeout(spieleAkt, 450);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal auf die lauten Anfangsschläge jeder Gruppe! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 250);
}
// 37.3 Live-Tap 1: 3 + 3 + 2 Achtel im laufenden Takt mitklatschen!
function starteKap37Synkope() {
  // 8 Achtel aufgeteilt in: [1, 2, 3] + [1, 2, 3] + [1, 2]
  const labels = Array.of("1", "2", "3", "1", "2", "3", "1", "2");
  const ziele = Array.of(0, 3, 6); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const render = (fb = "") => {
    if (treffer >= 6) {
      stopTimer();
      abschliessenSpiel("kap37_3", 160, "3 + 3 + 2 Groove-Profi! 🔥🥁", "Du klatschst den 3 + 3 + 2 Achtel-Groove im laufenden Takt punktgenau!");
      return;
    }

    const leiste = labels.map((s, i) => {
      const istStart = ziele.includes(i);
      const aktiv = i === stepIdx;
      const gruppeFarbe = i < 3 ? "#f59e0b" : i < 6 ? "#db2777" : "#0d9488";
      return `<div style="flex:1; padding:10px 2px; border-radius:10px; font-weight:900; font-size:17px; border:2px solid ${gruppeFarbe}; background:${aktiv ? gruppeFarbe : istStart ? "#fffbeb" : "#f8fafc"}; color:${aktiv ? "#fff" : istStart ? gruppeFarbe : "#64748b"};">
        ${s}<div style="font-size:11px;">${istStart ? "👏" : "·"}</div>
      </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.3 Live-Tap: 3 + 3 + 2 Achtel</span><span>Treffer: ${treffer} / 6</span></div>
        <div style="font-size:36px; margin:2px 0;">🔥🥁</div>
        <h2>Klatsche im Takt immer auf der «1» von 3 + 3 + 2!</h2>
        <div style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#f59e0b;" onpointerdown="tapKap37_3()">👏 3 + 3 + 2 TAPPEN!</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl laut mit: 1-2-3 · 1-2-3 · 1-2 (immer auf der 1 👏)!"}</p>
      </div>`;
  };

  window.tapKap37_3 = () => {
    if (ziele.includes(stepIdx) && !geklatscht.has(`${runde}-${stepIdx}`)) {
      geklatscht.add(`${runde}-${stepIdx}`);
      spieleKap37Groove(Array.of("accent"), 120);
      treffer++;
      render(`Super 3+3+2 Treffer! (${treffer} / 6) 👏✅`);
    } else if (!ziele.includes(stepIdx)) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Das war Achtel 2 oder 3 der Gruppe – warte auf die nächste «1»! ❌");
    }
  };

  render();
  let tick = 0;
  timer = setInterval(() => {
    if (!document.getElementById("main-content") || !document.querySelector("[onpointerdown='tapKap37_3()']")) {
      stopTimer();
      return;
    }
    stepIdx = tick % 8;
    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 120);
    render();
    tick++;
  }, 600);
}
// 37.4 Live-Tap 2: 1 + 2 + 2 + 3 Achtel im laufenden Takt mitklatschen!
function starteKap37Hoeren() {
  // 8 Achtel aufgeteilt in: [1] + [1, 2] + [1, 2] + [1, 2, 3]
  const labels = Array.of("1", "1", "2", "1", "2", "1", "2", "3");
  const ziele = Array.of(0, 1, 3, 5); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const render = (fb = "") => {
    if (treffer >= 8) {
      stopTimer();
      abschliessenSpiel("kap37_4", 170, "1 + 2 + 2 + 3 Groove-Ass! ⚡🥁", "Du hast den 1 + 2 + 2 + 3 Achtel-Rhythmus absolut sicher im Gefühl!");
      return;
    }

    const leiste = labels.map((s, i) => {
      const istStart = ziele.includes(i);
      const aktiv = i === stepIdx;
      const gruppeFarbe = i === 0 ? "#4f46e5" : i < 3 ? "#0d9488" : i < 5 ? "#db2777" : "#f59e0b";
      return `<div style="flex:1; padding:10px 2px; border-radius:10px; font-weight:900; font-size:17px; border:2px solid ${gruppeFarbe}; background:${aktiv ? gruppeFarbe : istStart ? "#fdf2f8" : "#f8fafc"}; color:${aktiv ? "#fff" : istStart ? gruppeFarbe : "#64748b"};">
        ${s}<div style="font-size:11px;">${istStart ? "⚡" : "·"}</div>
      </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.4 Live-Tap: 1 + 2 + 2 + 3 Achtel</span><span>Treffer: ${treffer} / 8</span></div>
        <div style="font-size:36px; margin:2px 0;">⚡🥁</div>
        <h2>Klatsche im Takt immer auf der «1» von 1 + 2 + 2 + 3!</h2>
        <div style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#db2777;" onpointerdown="tapKap37_4()">⚡ 1 + 2 + 2 + 3 TAPPEN!</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl mit: 1 · 1-2 · 1-2 · 1-2-3 (immer auf der 1 ⚡)!"}</p>
      </div>`;
  };

  window.tapKap37_4 = () => {
    if (ziele.includes(stepIdx) && !geklatscht.has(`${runde}-${stepIdx}`)) {
      geklatscht.add(`${runde}-${stepIdx}`);
      spieleKap37Groove(Array.of("accent"), 120);
      treffer++;
      render(`1 + 2 + 2 + 3 sitzt! (${treffer} / 8) ⚡✅`);
    } else if (!ziele.includes(stepIdx)) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Warte auf die nächste «1» (⚡)! ❌");
    }
  };

  render();
  let tick = 0;
  timer = setInterval(() => {
    if (!document.getElementById("main-content") || !document.querySelector("[onpointerdown='tapKap37_4()']")) {
      stopTimer();
      return;
    }
    stepIdx = tick % 8;
    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 120);
    render();
    tick++;
  }, 620);
}
// 37.5 Live-Tap 3: 3 + 2 + 1 + 2 Achtel im Fuchs-Band-Tempo mitklatschen!
function starteKap37Baukasten() {
  // 8 Achtel aufgeteilt in: [1, 2, 3] + [1, 2] + [1] + [1, 2]
  const labels = Array.of("1", "2", "3", "1", "2", "1", "1", "2");
  const ziele = Array.of(0, 3, 5, 6); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const render = (fb = "") => {
    if (treffer >= 8) {
      stopTimer();
      abschliessenSpiel("kap37_5", 180, "Fuchs-Groove-Schlagzeuger:in! 🦊🥁", "Du hast alle 8 Live-Treffer im 3 + 2 + 1 + 2 Achtel-Groove gemeistert!");
      return;
    }

    const leiste = labels.map((s, i) => {
      const istStart = ziele.includes(i);
      const aktiv = i === stepIdx;
      const gruppeFarbe = i < 3 ? "#f59e0b" : i < 5 ? "#0d9488" : i === 5 ? "#db2777" : "#4f46e5";
      return `<div style="flex:1; padding:10px 2px; border-radius:10px; font-weight:900; font-size:17px; border:2px solid ${gruppeFarbe}; background:${aktiv ? gruppeFarbe : istStart ? "#ecfdf5" : "#f8fafc"}; color:${aktiv ? "#fff" : istStart ? gruppeFarbe : "#64748b"};">
        ${s}<div style="font-size:11px;">${istStart ? "🦊" : "·"}</div>
      </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.5 Live-Tap: 3 + 2 + 1 + 2 Achtel</span><span>Treffer: ${treffer} / 8</span></div>
        <div style="font-size:36px; margin:2px 0;">🦊🎸🥁</div>
        <h2>Fuchs-Band-Challenge: Klatsche auf jeder «1» von 3 + 2 + 1 + 2!</h2>
        <div style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#059669;" onpointerdown="tapKap37_5()">🦊 3 + 2 + 1 + 2 TAPPEN!</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl mit: 1-2-3 · 1-2 · 1 · 1-2 (immer auf der 1 🦊)!"}</p>
      </div>`;
  };

  window.tapKap37_5 = () => {
    if (ziele.includes(stepIdx) && !geklatscht.has(`${runde}-${stepIdx}`)) {
      geklatscht.add(`${runde}-${stepIdx}`);
      spieleKap37Groove(Array.of("accent"), 125);
      treffer++;
      render(`3 + 2 + 1 + 2 Volltreffer! (${treffer} / 8) 🦊✅`);
    } else if (!ziele.includes(stepIdx)) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Achte auf die «1» jeder Gruppe (🦊)! ❌");
    }
  };

  render();
  let tick = 0;
  timer = setInterval(() => {
    if (!document.getElementById("main-content") || !document.querySelector("[onpointerdown='tapKap37_5()']")) {
      stopTimer();
      return;
    }
    stepIdx = tick % 8;
    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 125);
    render();
    tick++;
  }, 580);
}

// Leertaste (Space) am Computer für 37.3, 37.4 & 37.5 Live-Tap aktivieren
if (!window._kap37SpaceAktiv) {
  window._kap37SpaceAktiv = true;
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !e.repeat) {
      const b3 = document.querySelector("[onpointerdown='tapKap37_3()']");
      const b4 = document.querySelector("[onpointerdown='tapKap37_4()']");
      const b5 = document.querySelector("[onpointerdown='tapKap37_5()']");
      if (b3) { e.preventDefault(); window.tapKap37_3(); }
      else if (b4) { e.preventDefault(); window.tapKap37_4(); }
      else if (b5) { e.preventDefault(); window.tapKap37_5(); }
    }
  });
}
// 37.6 Groove-Meisterprüfung (3 Herzen!)
function starteKap37Finale() {
  const fragen = Array.of(
    {
      frage: "Prüfung 1: Wie viele Achtel ergeben die Gruppe «3 + 3 + 2» zusammen?",
      opt: Array.of("6 Achtel", "8 Achtel (1 voller 4/4-Takt)", "7 Achtel", "9 Achtel"),
      richtig: 1,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
    },
    {
      frage: "Prüfung 2: Welche Achtel-Aufteilung ergibt ebenfalls genau 8 Achtel für einen 4/4-Takt?",
      opt: Array.of("3 + 2 + 2 (= 7)", "1 + 2 + 2 + 3 (= 8)", "3 + 3 + 3 (= 9)", "2 + 2 + 1 (= 5)"),
      richtig: 1,
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
    },
    {
      frage: "Prüfung 3: Wo sitzt bei «3 + 2 + 1 + 2» jeweils der neue Groove-Akzent?",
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
      frage: "Prüfung 4: Welche Zahl fehlt im 4/4-Achtel-Groove: «3 + 2 + 1 + ? = 8»?",
      opt: Array.of("1", "3", "4", "2"),
      richtig: 3,
      pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick")
    },
    {
      frage: "Prüfung 5: Welche Zahl fehlt im 4/4-Achtel-Groove: «1 + 2 + 2 + ? = 8»?",
      opt: Array.of("2", "3", "4", "1"),
      richtig: 1,
      pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Groove-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap37Finale()">Groove-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap37_6", 220, "Achtel-Groove-Meister:in! 🏆🥁", "Fantastisch! Du beherrschst 3+3+2, 1+2+2+3 und 3+2+1+2 Achtel-Grooves wie ein echter Rhythmus-Profi!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap37_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Groove-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🥁🦊🏆</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Alle Bausteine ergeben zusammen immer 8 Achtel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap37_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap37Groove(akt.pattern);
      idx++;
      render("Groove-Treffer! 🥁✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
