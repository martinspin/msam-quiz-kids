// =========================================================
// KAPITEL 30: Gipfel-Party & Reggae-Rakete (Off- & Back-Beats)
// =========================================================

function spieleKap30Drum(typ) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();
  const t0 = ctx.currentTime + 0.01;

  if (typ === "kick") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, t0);
    osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.16);
    gain.gain.setValueAtTime(0.65, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.24);
  } else if (typ === "snare") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, t0);
    osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.11);
    gain.gain.setValueAtTime(0.5, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.18);
  } else {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(typ === "reggae" ? 587.33 : 880, t0);
    gain.gain.setValueAtTime(typ === "reggae" ? 0.26 : 0.14, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + (typ === "reggae" ? 0.18 : 0.06));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.2);
  }
}

// 30.1 Zähl-Akademie: 1 + 2 + 3 + 4 + (Zahlen = Beat, + = Off-Beat dazwischen)
function starteKap30ZaehlAkademie() {
  const silben = Array.of("1", "+", "2", "+", "3", "+", "4", "+");
  const fragen = Array.of(
    { frage: "Wie zählt man 8 Achtel im 4/4-Takt?", opt: Array.of("1 2 3 4 5 6 7 8", "1 + 2 + 3 + 4 +", "1 + 2 + 3", "1 2 + 3 4"), richtig: 1 },
    { frage: "Was bedeutet das «+» (und) beim Zählen?", opt: Array.of("Eine ganze Pause", "Dass man schneller wird", "Den Off-Beat genau zwischen zwei Schlägen", "Den Schlussstrich"), richtig: 2 },
    { frage: "Welche Silbe kommt direkt nach der «2»?", opt: Array.of("3", "4", "1", "+"), richtig: 3 },
    { frage: "Welche Zählzeiten sind die grossen Hauptschläge (Beats)?", opt: Array.of("1, 2, 3, 4", "Nur die +", "Nur 1 und +", "2 + 4 +"), richtig: 0 },
    { frage: "Welche Silbe kommt ganz am Schluss vor der nächsten «1»?", opt: Array.of("3", "+ (nach der 4)", "2", "1"), richtig: 1 }
  );

  let idx = 0;

  const render = (fb = "", aktivIdx = -1) => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap30_1", 130, "Zähl-Profi! 🔢🎶", "Du zählst «1 + 2 + 3 + 4 +» wie ein echter Bandleader!");
      return;
    }
    const akt = fragen[idx];
    const leiste = silben.map((s, i) => {
      const istPlus = s === "+";
      const leuchtet = i === aktivIdx;
      return `<span style="display:inline-block; min-width:34px; padding:8px 6px; margin:2px; border-radius:10px; font-weight:900; font-size:${istPlus ? "16px" : "20px"}; background:${leuchtet ? "#db2777" : istPlus ? "#fce7f3" : "#e0e7ff"}; color:${leuchtet ? "#fff" : istPlus ? "#be185d" : "#3730a3"};">${s}</span>`;
    }).join("");

    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap30_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>30.1 Zähl-Akademie</span><span>Frage ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🔢🥁</div>
        <div style="margin:8px 0;">${leiste}</div>
        <button type="button" class="btn-ghost" style="margin-bottom:8px;" onclick="hoereKap30Zaehlen()">🔊 Takt vorzählen lassen</button>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Hör dir den Takt an: Zahlen = grosse Beats, + = Off-Beats dazwischen!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;
  };

   // 1. In 30.1 (starteKap30ZaehlAkademie):
  window.hoereKap30Zaehlen = () => {
    silben.forEach((s, i) => {
      setTimeout(() => {
        spieleKap30Drum(s === "+" ? "hat" : i === 0 ? "kick" : "snare");
        render("Zähl leise mit: 1 + 2 + 3 + 4 + 🎶", i);
      }, i * 440);
    });
    setTimeout(() => render(), silben.length * 440 + 150);
  };


  window.checkKap30_1 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      spieleKap30Drum("kick");
      idx++;
      render("Genau richtig gezählt! 🔢✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Tippe oben auf «Takt vorzählen lassen» und zähl mit: 1 + 2 + 3 + 4 +! ❌");
    }
  };
  render();
}

// 30.2 Back-Beat-Klatsch: Klatsche genau auf 2 und 4 mit dem Beat mit!
function starteKap30BackBeat() {
  const ziele = Array.of(2, 4);
  const STEP_MS = 850;
  const TOLERANZ_MS = 260;
  let runde = 0;
  let treffer = 0;
  let aktuellBeat = 0;
  let lastBeatTime = Date.now();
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
      abschliessenSpiel("kap30_2", 150, "Back-Beat-Champion! 👏🥁", "Du klatschst die 2 und die 4 wie ein echtes Rock- & Pop-Publikum!");
      return;
    }
    const beatsHtml = Array.of(1, 2, 3, 4).map((b) => {
      const istZiel = ziele.includes(b);
      const aktiv = b === aktuellBeat;
      return `<div style="flex:1; padding:14px 6px; border-radius:14px; font-weight:900; font-size:22px; border:3px solid ${istZiel ? "#db2777" : "#cbd5e1"}; background:${aktiv ? (istZiel ? "#db2777" : "#334155") : (istZiel ? "#fdf2f8" : "#f8fafc")}; color:${aktiv ? "#fff" : (istZiel ? "#be185d" : "#475569")};">
        ${b}${istZiel ? "<div style='font-size:12px;'>👏 KLATSCH!</div>" : "<div style='font-size:12px;'>🦶 Bass</div>"}
      </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>30.2 Back-Beat-Klatsch (2 & 4)</span><span>Treffer: ${treffer} / 6</span></div>
        <div style="font-size:38px; margin:2px 0;">👏🎶</div>
        <h2>Klatsche genau auf der 2 und der 4!</h2>
        <div style="display:flex; gap:8px; margin:12px 0;">${beatsHtml}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#db2777;" onpointerdown="klatscheKap30BackBeat()">👏 JETZT KLATSCHEN! (2 & 4)</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Auf 1 und 3 stampft die Bass-Drum – auf 2 und 4 klatschst DU!"}</p>
      </div>`;
  };

  window.klatscheKap30BackBeat = () => {
    const dt = Date.now() - lastBeatTime;
    let zielBeat = aktuellBeat;
    let zielRunde = runde;
    if (!ziele.includes(zielBeat) && aktuellBeat > 0) {
      const naechster = (aktuellBeat % 4) + 1;
      const vorheriger = ((aktuellBeat + 2) % 4) + 1;
      if (dt >= STEP_MS - TOLERANZ_MS && ziele.includes(naechster)) {
        zielBeat = naechster;
      } else if (dt <= TOLERANZ_MS && ziele.includes(vorheriger)) {
        zielBeat = vorheriger;
        if (aktuellBeat === 1) zielRunde = Math.max(1, runde - 1);
      }
    }

    if (ziele.includes(zielBeat) && !geklatscht.has(`${zielRunde}-${zielBeat}`)) {
      geklatscht.add(`${zielRunde}-${zielBeat}`);
      spieleKap30Drum("snare");
      treffer++;
      render(`Super Back-Beat auf ${zielBeat}! (${treffer} / 6) 👏✅`);
    } else if (!ziele.includes(zielBeat)) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render(`Hoppla, das war Schlag ${aktuellBeat || 1} – warte auf die 2 und die 4! ❌`);
    }
  };

  render();
  let step = 0;
  timer = setInterval(() => {
    if (!document.getElementById("main-content") || !document.querySelector("[onpointerdown='klatscheKap30BackBeat()']")) {
      stopTimer();
      return;
    }
    lastBeatTime = Date.now();
    aktuellBeat = (step % 4) + 1;
    if (aktuellBeat === 1) runde++;
    spieleKap30Drum(ziele.includes(aktuellBeat) ? "hat" : "kick");
    render();
    step++;
  }, STEP_MS);
}

// 30.3 Off-Beat-Reggae-Rakete: Zünde die Rakete genau auf jedem «+» (1 + 2 + 3 + 4 +)!
function starteKap30OffBeat() {
  const silben = Array.of("1", "+", "2", "+", "3", "+", "4", "+");
  const STEP_MS = 620;
  const TOLERANZ_MS = 240;
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let lastStepTime = Date.now();
  let timer = null;
  let gezuendet = new Set();

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const render = (fb = "") => {
    if (treffer >= 6) {
      stopTimer();
      abschliessenSpiel("kap30_3", 160, "Reggae-Raketen-Pilot:in! 🚀🌴", "Du triffst die Off-Beats auf jedem «+» wie eine echte Reggae-Gitarre!");
      return;
    }
    const leiste = silben.map((s, i) => {
      const istPlus = s === "+";
      const aktiv = i === stepIdx;
      return `<div style="flex:1; padding:10px 2px; border-radius:10px; font-weight:900; font-size:${istPlus ? "18px" : "16px"}; border:2px solid ${istPlus ? "#059669" : "#cbd5e1"}; background:${aktiv ? (istPlus ? "#059669" : "#334155") : (istPlus ? "#ecfdf5" : "#f8fafc")}; color:${aktiv ? "#fff" : (istPlus ? "#047857" : "#64748b")};">
        ${s}${istPlus ? "<div style='font-size:10px;'>🚀</div>" : ""}
      </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>30.3 Off-Beat-Reggae-Rakete (+)</span><span>Raketen-Schübe: ${treffer} / 6</span></div>
        <div style="font-size:38px; margin:2px 0;">🚀🌴</div>
        <h2>Zünde die Reggae-Rakete genau auf jedem «+»!</h2>
        <div style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#059669;" onpointerdown="zuendeKap30OffBeat()">🚀 OFF-BEAT ZÜNDEN! (+)</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Auf 1, 2, 3, 4 stampft der Bass – dazwischen auf «+» schwingt der Off-Beat!"}</p>
      </div>`;
  };

  window.zuendeKap30OffBeat = () => {
    const dt = Date.now() - lastStepTime;
    let zielIdx = stepIdx;
    let zielRunde = runde;
    if (silben[zielIdx] !== "+") {
      const naechster = (stepIdx + 1) % 8;
      const vorheriger = (stepIdx + 7) % 8;
      if (dt >= STEP_MS - TOLERANZ_MS && silben[naechster] === "+") {
        zielIdx = naechster;
      } else if (dt <= TOLERANZ_MS && silben[vorheriger] === "+") {
        zielIdx = vorheriger;
        if (stepIdx === 0) zielRunde = Math.max(1, runde - 1);
      }
    }

    const zielSilbe = silben[zielIdx];
    if (zielSilbe === "+" && !gezuendet.has(`${zielRunde}-${zielIdx}`)) {
      gezuendet.add(`${zielRunde}-${zielIdx}`);
      spieleKap30Drum("reggae");
      treffer++;
      render(`Reggae-Schub auf «+» gezündet! (${treffer} / 6) 🚀✅`);
    } else if (zielSilbe !== "+") {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render(`Das war Hauptschlag «${zielSilbe}» – warte auf das «+» dazwischen! ❌`);
    }
  };

  render();
  let tick = 0;
  timer = setInterval(() => {
    if (!document.getElementById("main-content") || !document.querySelector("[onpointerdown='zuendeKap30OffBeat()']")) {
      stopTimer();
      return;
    }
    lastStepTime = Date.now();
    stepIdx = tick % 8;
    if (stepIdx === 0) runde++;
    spieleKap30Drum(silben[stepIdx] === "+" ? "hat" : "kick");
    render();
    tick++;
  }, STEP_MS);
}

// 30.4 Groove-Detektiv: Alle 8 Achtel (1 + 2 + 3 + 4 +) laufen durch – nur die gesuchten Schläge sind laut betont!
function starteKap30Detektiv() {
  const muster = Array.of(
    {
      titel: "Groove 1: Marsch-Stampfer",
      typ: "onbeat",
      richtig: 0,
      opt: Array.of("On-Beat (Schläge 1 & 3)", "Back-Beat (Schläge 2 & 4)", "Off-Beat (immer auf +)")
    },
    {
      titel: "Groove 2: Pop- & Rock-Klatsch",
      typ: "backbeat",
      richtig: 1,
      opt: Array.of("On-Beat (Schläge 1 & 3)", "Back-Beat (Schläge 2 & 4)", "Off-Beat (immer auf +)")
    },
    {
      titel: "Groove 3: Jamaika-Reggae-Hüpfer",
      typ: "offbeat",
      richtig: 2,
      opt: Array.of("On-Beat (Schläge 1 & 3)", "Back-Beat (Schläge 2 & 4)", "Off-Beat (immer auf +)")
    },
    {
      titel: "Groove 4: Stadion-Klatsch-Beat",
      typ: "backbeat",
      richtig: 1,
      opt: Array.of("On-Beat (Schläge 1 & 3)", "Back-Beat (Schläge 2 & 4)", "Off-Beat (immer auf +)")
    },
    {
      titel: "Groove 5: Schaukel-Off-Beat",
      typ: "offbeat",
      richtig: 2,
      opt: Array.of("On-Beat (Schläge 1 & 3)", "Back-Beat (Schläge 2 & 4)", "Off-Beat (immer auf +)")
    }
  );
  let idx = 0;

  const spieleGroove = (typ) => {
    const silben = Array.of("1", "+", "2", "+", "3", "+", "4", "+");
    silben.forEach((s, i) => {
      setTimeout(() => {
        const istBetont =
          (typ === "onbeat" && (s === "1" || s === "3")) ||
          (typ === "backbeat" && (s === "2" || s === "4")) ||
          (typ === "offbeat" && s === "+");

        // Immer ein leises Achtel-HiHat als Puls + lauter Akzent auf den gesuchten Zählzeiten!
        spieleKap30Drum("hat");
        if (istBetont) {
          spieleKap30Drum(typ === "offbeat" ? "reggae" : typ === "backbeat" ? "snare" : "kick");
        }
        render("Zähl leise mit: 1 + 2 + 3 + 4 + 🎶", i);
      }, i * 420);
    });
    setTimeout(() => render(), silben.length * 420 + 120);
  };

  const render = (fb = "", aktivIdx = -1) => {
    if (idx >= muster.length) {
      abschliessenSpiel("kap30_4", 170, "Groove-Detektiv:in! 🎧🕵️", "Dein Rhythmus-Gehör unterscheidet On-Beat, Back-Beat und Off-Beat sofort!");
      return;
    }
    const akt = muster[idx];
    const silben = Array.of("1", "+", "2", "+", "3", "+", "4", "+");
    const leiste = silben.map((s, i) => {
      const leuchtet = i === aktivIdx;
      return `<span style="display:inline-block; min-width:30px; padding:6px 4px; margin:2px; border-radius:8px; font-weight:900; font-size:15px; background:${leuchtet ? "#2563eb" : "#f1f5f9"}; color:${leuchtet ? "#fff" : "#475569"};">${s}</span>`;
    }).join("");

    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap30_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>30.4 Groove-Detektiv</span><span>Groove ${idx + 1} / ${muster.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🎧🕵️</div>
        <h2>${akt.titel} – Welcher Groove läuft hier?</h2>
        <div style="margin:6px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#2563eb;" onclick="hoereKap30Groove()">🔊 Groove anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Alle 8 Achtel laufen durch – wo sitzt die laute Betonung?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap30Groove = () => spieleGroove(muster[idx].typ);

  window.checkKap30_4 = (optIdx) => {
    if (optIdx === muster[idx].richtig) {
      spieleKap30Drum("snare");
      idx++;
      render("Groove enttarnt! 🎧✅");
      if (idx < muster.length) setTimeout(() => spieleGroove(muster[idx].typ), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal rein und schau oben auf die Zähl-Leiste: 1 + 2 + 3 + 4 +! ❌");
    }
  };
  render();
  setTimeout(() => spieleGroove(muster[0].typ), 250);
}


// 30.5 Live-Band-Schlagzeuger:in: Baue 3 Band-Grooves aus Bass (1&3), Back-Beat (2&4) & Off-Beat (+) zusammen!
function starteKap30Band() {
  const silben = Array.of("1", "+", "2", "+", "3", "+", "4", "+");
  const missionen = Array.of(
    {
      titel: "Song 1: Rock-Stadion-Beat",
      auftrag: "Setze die Snare (👏) genau auf den Back-Beat (2 und 4)!",
      gesucht: "snare",
      ziel: Array.of(false, false, true, false, false, false, true, false)
    },
    {
      titel: "Song 2: Sonnen-Reggae",
      auftrag: "Setze die Reggae-Gitarre (🎸) auf alle vier Off-Beats (+)!",
      gesucht: "reggae",
      ziel: Array.of(false, true, false, true, false, true, false, true)
    },
    {
      titel: "Song 3: Marsch-Fundament",
      auftrag: "Setze die Bass-Drum (🦶) auf die starken On-Beats (1 und 3)!",
      gesucht: "kick",
      ziel: Array.of(true, false, false, false, true, false, false, false)
    }
  );
  let idx = 0;
  let auswahl = Array.of(false, false, false, false, false, false, false, false);

  const render = (fb = "", aktivStep = -1) => {
    if (idx >= missionen.length) {
      abschliessenSpiel("kap30_5", 180, "Live-Band-Profi! 🥁🎸", "Du hast Rock-Back-Beat, Reggae-Off-Beat und Bass-Fundament wie ein Studio-Drummer programmiert!");
      return;
    }
    const akt = missionen[idx];
    const icon = akt.gesucht === "snare" ? "👏" : akt.gesucht === "reggae" ? "🎸" : "🦶";
    const farbe = akt.gesucht === "snare" ? "#db2777" : akt.gesucht === "reggae" ? "#059669" : "#2563eb";

    const pads = silben.map((s, i) => {
      const an = auswahl[i];
      const leuchtet = i === aktivStep;
      return `<button type="button" onclick="toggleKap30Pad(${i})" style="flex:1; padding:12px 2px; border-radius:12px; border:3px solid ${an ? farbe : "#cbd5e1"}; background:${leuchtet ? "#f59e0b" : an ? farbe : "#f8fafc"}; color:${an || leuchtet ? "#fff" : "#334155"}; font-weight:900; font-size:17px; cursor:pointer;">
        ${s}<div style="font-size:15px; margin-top:4px;">${an ? icon : "·"}</div>
      </button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>30.5 Live-Band-Schlagzeuger:in</span><span>Song ${idx + 1} / ${missionen.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🥁🎸</div>
        <h2>${akt.titel}</h2>
        <p style="font-weight:800; color:${farbe}; margin:4px 0 10px;">${akt.auftrag}</p>
        <div style="display:flex; gap:4px; margin:10px 0;">${pads}</div>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <button type="button" class="btn-ghost" onclick="testKap30Band()">🔊 Groove testen</button>
          <button type="button" class="btn-primary" style="background:${farbe};" onclick="pruefeKap30Band()">✅ Groove einloggen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Tippe auf die Kästchen oben, um Schläge ein- oder auszuschalten!"}</p>
      </div>`;
  };

  window.toggleKap30Pad = (i) => {
    auswahl[i] = !auswahl[i];
    if (auswahl[i]) spieleKap30Drum(missionen[idx].gesucht);
    render();
  };

  window.testKap30Band = () => {
    const akt = missionen[idx];
    silben.forEach((s, i) => {
      setTimeout(() => {
        if (auswahl[i]) spieleKap30Drum(akt.gesucht);
        else spieleKap30Drum("hat");
        render("Hör dir deinen programmierten Groove an! 🎶", i);
      }, i * 420);
    });
    setTimeout(() => render(), silben.length * 420 + 120);
  };


  window.pruefeKap30Band = () => {
    const akt = missionen[idx];
    const stimmt = akt.ziel.every((z, i) => z === auswahl[i]);
    if (stimmt) {
      spieleKap30Drum("snare");
      idx++;
      auswahl = Array.of(false, false, false, false, false, false, false, false);
      render("Perfekter Studio-Take! 🥁✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Noch nicht ganz – schau genau auf die Zählzeiten «1 + 2 + 3 + 4 +»! ❌");
    }
  };
  render();
}

// 30.6 Gipfel-Party-Finale: Zählzeiten, Back-Beat & Off-Beat im grossen Quiz-Mix (3 Herzen!)
function starteKap30Finale() {
  const fragen = Array.of(
    { frage: "Finale 1: Auf welchen Zählzeiten klatscht man den typischen Pop- & Rock-Back-Beat?", opt: Array.of("Auf 1 und 3", "Nur auf +", "Auf 2 und 4", "Auf 1, 2, 3, 4"), richtig: 2, sound: "snare" },
    { frage: "Finale 2: Wo liegt der Reggae-Off-Beat beim Zählen «1 + 2 + 3 + 4 +»?", opt: Array.of("Immer auf der 1", "Immer auf dem «+» zwischen den Schlägen", "Auf 1 und 2", "Nur am Taktende"), richtig: 1, sound: "reggae" },
    { frage: "Finale 3: Wie viele Achtel-Silben hat ein voller 4/4-Takt beim Zählen?", opt: Array.of("4 Silben (1 2 3 4)", "6 Silben (1 + 2 + 3 +)", "3 Silben (1 2 3)", "8 Silben (1 + 2 + 3 + 4 +)"), richtig: 3, sound: "kick" },
    { frage: "Finale 4: Welcher Groove hat seine starken Schläge auf 1 und 3 (wie ein Marsch)?", opt: Array.of("On-Beat", "Off-Beat", "Back-Beat", "Auftakt"), richtig: 0, sound: "kick" },
    { frage: "Finale 5: Welche Silbe kommt beim Zählen direkt nach «3 +»?", opt: Array.of("+", "2", "4", "1"), richtig: 2, sound: "snare" },
    { frage: "Finale 6: Was ergibt zusammen den typischen Band-Groove?", opt: Array.of("Alle spielen nur auf 1", "Bass auf 1 & 3, Snare auf 2 & 4, Reggae-Gitarre auf +", "Niemand zählt mit", "Nur Pausen im Takt"), richtig: 1, sound: "reggae" }
  );

  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Party-Bühne gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich die nächste Zugabe!</p><button type="button" class="btn-primary" onclick="starteKap30Finale(true)">Gipfel-Party-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap30_6", 220, "Gipfel-Party-Groove-Star! 🏆🥁", "Fantastisch! Du beherrschst Zählzeiten, Back-Beat und Reggae-Off-Beat in Perfektion!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap30_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Gipfel-Party-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🎉🥁🚀</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Denk an unser Zähl-Raster: 1 + 2 + 3 + 4 +!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">${btns}</div>
      </div>`;
  };

  window.checkKap30_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap30Drum(akt.sound);
      idx++;
      render("Groove-Volltreffer! 🎉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
// Leertaste (Space) am Computer für 30.2 (Back-Beat) & 30.3 (Off-Beat) aktivieren
if (!window._kap30SpaceAktiv) {
  window._kap30SpaceAktiv = true;
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !e.repeat) {
      const backBtn = document.querySelector("[onpointerdown='klatscheKap30BackBeat()']");
      const offBtn = document.querySelector("[onpointerdown='zuendeKap30OffBeat()']");
      if (backBtn) {
        e.preventDefault();
        window.klatscheKap30BackBeat();
      } else if (offBtn) {
        e.preventDefault();
        window.zuendeKap30OffBeat();
      }
    }
  });
}
