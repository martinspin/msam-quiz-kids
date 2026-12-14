// =========================================================
// KAPITEL 37: Fuchs-Groove-Werkstatt – Achtel-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2)
// =========================================================

function spieleKap37Groove(pattern, tempoBpm = 76) {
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
const KAP37_INTROS = {
  1: {
    titel: "37.1 Achtel-Bausteine: 8 Achtel im 4/4-Takt neu gruppieren",
    icon: "🧱",
    farbe: "#f59e0b",
    text: "In einen <b>4/4-Takt</b> passen genau <b>8 Achtelnoten</b>. Statt immer nur <i>2 + 2 + 2 + 2</i> zu spielen, kannst du die 8 Achtel zu spannenden <b>Groove-Bausteinen</b> bündeln – wie <b>3 + 3 + 2</b>, <b>1 + 2 + 2 + 3</b> oder <b>3 + 2 + 1 + 2</b>!",
    merksatz: "💡 <b>Goldene Rechen-Regel:</b> Egal wie du die Bausteine sortierst – zusammen ergeben sie im 4/4-Takt immer genau <b>8 Achtel</b>!",
    bausteine: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
    klangText: "🔊 Groove 3 + 3 + 2 anhören",
    pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
  },
  2: {
    titel: "37.2 Achtel-Hör-Detektiv: Welches Muster erklingt?",
    icon: "👂",
    farbe: "#d97706",
    text: "Hör genau auf die <b>lauten Anfangsschläge</b>: Bei <b>3 + 3 + 2</b> hörst du <i>lang – lang – kurz</i> (<b>1</b>-2-3 | <b>1</b>-2-3 | <b>1</b>-2), bei <b>1 + 2 + 2 + 3</b> dagegen <i>kurz – mittel – mittel – lang</i>!",
    merksatz: "💡 <b>Zähl-Hilfe:</b> Zähle bei jedem neuen Gruppen-Start immer wieder laut bei <b>«1»</b> los!",
    bausteine: Array.of("1", "1 – 2", "1 – 2", "1 – 2 – 3"),
    klangText: "🔊 Groove 1 + 2 + 2 + 3 anhören",
    pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
  },
  3: {
    titel: "37.3 Live-Tap 1: 3 + 3 + 2 Achtel im Takt mitklatschen",
    icon: "🔥",
    farbe: "#ea580c",
    text: "Jetzt wird geklatscht! Im laufenden 8er-Raster zählst du <b>1-2-3 · 1-2-3 · 1-2</b> und klatschst (oder drückst die <b>Leertaste</b>) immer genau auf jeder <b>«1»</b> (Schlag 1, 4 und 7)!",
    merksatz: "💡 <b>Sprech-Silben:</b> Sprich mit: <b>«TA-ka-ta | TA-ka-ta | TA-ka»</b> – auf jedem <b>TA</b> wird geklatscht!",
    bausteine: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
    klangText: "🔊 3 + 3 + 2 Vorlage anhören",
    pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
  },
  4: {
    titel: "37.4 Live-Tap 2: 1 + 2 + 2 + 3 Achtel im Takt mitklatschen",
    icon: "⚡",
    farbe: "#db2777",
    text: "Jetzt drehen wir den Groove um: Zähle <b>1 · 1-2 · 1-2 · 1-2-3</b> und klatsche (oder tippe die <b>Leertaste</b>) auf jeder <b>«1»</b>! Achte direkt am Anfang auf den schnellen Doppelschlag <b>1 · 1-2</b>.",
    merksatz: "💡 <b>Treffer-Positionen:</b> Bei <b>1 + 2 + 2 + 3</b> klatschst du auf Achtel Nr. <b>1, 2, 4 und 6</b>!",
    bausteine: Array.of("1", "1 – 2", "1 – 2", "1 – 2 – 3"),
    klangText: "🔊 1 + 2 + 2 + 3 Vorlage anhören",
    pattern: Array.of("accent", "accent", "tick", "accent", "tick", "accent", "tick", "tick")
  },
  5: {
    titel: "37.5 Live-Tap 3: 3 + 2 + 1 + 2 Achtel (Fuchs-Band-Tempo)",
    icon: "🦊",
    farbe: "#059669",
    text: "Die Königs-Challenge der Groove-Werkstatt! Zähle <b>1-2-3 · 1-2 · 1 · 1-2</b> und klatsche genau auf jeder <b>«1»</b> im flotten Fuchs-Band-Tempo.",
    merksatz: "💡 <b>Achtung hinten:</b> Nach der 2er-Gruppe kommt ein einzelnes <b>«1»</b> direkt vor der letzten 2er-Gruppe (<b>1-2 · 1 · 1-2</b>)!",
    bausteine: Array.of("1 – 2 – 3", "1 – 2", "1", "1 – 2"),
    klangText: "🔊 3 + 2 + 1 + 2 Vorlage anhören",
    pattern: Array.of("accent", "tick", "tick", "accent", "tick", "accent", "accent", "tick")
  },
  6: {
    titel: "37.6 Groove-Meisterprüfung (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 5 Prüfungsfragen zu den <b>Achtel-Gruppen (3+3+2, 1+2+2+3 & 3+2+1+2)</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und schalte das grosse Stufe-6-Finale frei!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Im 4/4-Takt ergeben alle Bausteine zusammen immer <b>8 Achtel</b>!",
    bausteine: Array.of("1 – 2 – 3", "1 – 2 – 3", "1 – 2"),
    klangText: "🔊 Meister-Groove anhören",
    pattern: Array.of("accent", "tick", "tick", "accent", "tick", "tick", "accent", "tick")
  }
};

function zeigeKap37Intro(nr, startFn) {
  const info = KAP37_INTROS[nr];
  if (!info) { startFn(); return; }

  const farben = Array.of("#f59e0b", "#db2777", "#0d9488", "#4f46e5");
  const bloeckeHtml = info.bausteine.map((g, i) =>
    `<div style="flex:${g.split("–").length}; background:${farben[i % farben.length]}; color:#fff; padding:10px 4px; border-radius:12px; font-weight:900; font-size:14px;">${g}</div>`
  ).join("");

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(37)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="display:flex; gap:6px; max-width:460px; margin:10px auto;">${bloeckeHtml}</div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap37-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap37-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap37-intro-sound").onclick = () => spieleKap37Groove(info.pattern);
  document.getElementById("btn-kap37-intro-start").onclick = () => startFn();
}

// 37.1 Achtel-Bausteine (ohne Tap): 8 Achtel im 4/4-Takt neu gruppieren!
// 37.1 Achtel-Bausteine:
function starteKap37Zaehlen(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(1, () => starteKap37Zaehlen(true)); return; }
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
// 37.2 Achtel-Hör-Detektiv:
function starteKap37Offbeat(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(2, () => starteKap37Offbeat(true)); return; }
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

  const spieleAkt = () => spieleKap37Groove(runden[idx].pattern, 72);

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
// 37.3 Live-Tap 1 (3 + 3 + 2):
function starteKap37Synkope(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(3, () => starteKap37Synkope(true)); return; }
  // 8 Achtel aufgeteilt in: [1, 2, 3] + [1, 2, 3] + [1, 2]
  const labels = Array.of("1", "2", "3", "1", "2", "3", "1", "2");
  const ziele = Array.of(0, 3, 6); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();
  let lastStepTime = performance.now();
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

    const leisteEl = document.getElementById("kap37-3-leiste");
    if (leisteEl) {
      leisteEl.innerHTML = leiste;
      document.getElementById("kap37-3-score").textContent = `Treffer: ${treffer} / 6`;
      if (fb) document.getElementById("kap37-3-hint").textContent = fb;
      return;
    }

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.3 Live-Tap: 3 + 3 + 2 Achtel</span><span id="kap37-3-score">Treffer: ${treffer} / 6</span></div>
        <div style="font-size:36px; margin:2px 0;">🔥🥁</div>
        <h2>Klatsche im Takt immer auf der «1» von 3 + 3 + 2!</h2>
        <div id="kap37-3-leiste" style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#f59e0b;" onpointerdown="tapKap37_3()">👏 3 + 3 + 2 TAPPEN!</button>
        <p id="kap37-3-hint" class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl laut mit: 1-2-3 · 1-2-3 · 1-2 (immer auf der 1 👏)!"}</p>
      </div>`;
  };


  window.tapKap37_3 = () => {
    const key = window.msamPruefeTapMarge({ stepIdx, totalSteps: 8, runde, ziele, lastStepTime, stepMs: 850 });
    if (key) {
      if (!geklatscht.has(key)) {
        geklatscht.add(key);
        spieleKap37Groove(Array.of("accent"), 85);
        treffer++;
        render(`Super 3+3+2 Treffer! (${treffer} / 6) 👏✅`);
      }
    } else {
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
    lastStepTime = performance.now();
    stepIdx = tick % 8;

    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 120);
    render();
    tick++;
  }, 850);
}
// 37.4 Live-Tap 2: 1 + 2 + 2 + 3 Achtel im laufenden Takt mitklatschen!
// 37.4 Live-Tap 2 (1 + 2 + 2 + 3):
function starteKap37Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(4, () => starteKap37Hoeren(true)); return; }
  // 8 Achtel aufgeteilt in: [1] + [1, 2] + [1, 2] + [1, 2, 3]
  const labels = Array.of("1", "1", "2", "1", "2", "1", "2", "3");
  const ziele = Array.of(0, 1, 3, 5); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();
  let lastStepTime = performance.now();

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

    const leisteEl = document.getElementById("kap37-4-leiste");
    if (leisteEl) {
      leisteEl.innerHTML = leiste;
      document.getElementById("kap37-4-score").textContent = `Treffer: ${treffer} / 8`;
      if (fb) document.getElementById("kap37-4-hint").textContent = fb;
      return;
    }

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.4 Live-Tap: 1 + 2 + 2 + 3 Achtel</span><span id="kap37-4-score">Treffer: ${treffer} / 8</span></div>
        <div style="font-size:36px; margin:2px 0;">⚡🥁</div>
        <h2>Klatsche im Takt immer auf der «1» von 1 + 2 + 2 + 3!</h2>
        <div id="kap37-4-leiste" style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#db2777;" onpointerdown="tapKap37_4()">⚡ 1 + 2 + 2 + 3 TAPPEN!</button>
        <p id="kap37-4-hint" class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl mit: 1 · 1-2 · 1-2 · 1-2-3 (immer auf der 1 ⚡)!"}</p>
      </div>`;
  };


  window.tapKap37_4 = () => {
    const key = window.msamPruefeTapMarge({ stepIdx, totalSteps: 8, runde, ziele, lastStepTime, stepMs: 880 });
    if (key) {
      if (!geklatscht.has(key)) {
        geklatscht.add(key);
        spieleKap37Groove(Array.of("accent"), 85);
        treffer++;
        render(`1 + 2 + 2 + 3 sitzt! (${treffer} / 8) ⚡✅`);
      }
    } else {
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
    lastStepTime = performance.now();
    stepIdx = tick % 8;

    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 120);
    render();
    tick++;
  }, 880);
}
// 37.5 Live-Tap 3: 3 + 2 + 1 + 2 Achtel im Fuchs-Band-Tempo mitklatschen!
// 37.5 Live-Tap 3 (3 + 2 + 1 + 2):
function starteKap37Baukasten(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(5, () => starteKap37Baukasten(true)); return; }
  // 8 Achtel aufgeteilt in: [1, 2, 3] + [1, 2] + [1] + [1, 2]
  const labels = Array.of("1", "2", "3", "1", "2", "1", "1", "2");
  const ziele = Array.of(0, 3, 5, 6); // Immer die "1" jeder Gruppe!
  let stepIdx = 0;
  let runde = 0;
  let treffer = 0;
  let timer = null;
  let geklatscht = new Set();
  let lastStepTime = performance.now();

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

    const leisteEl = document.getElementById("kap37-5-leiste");
    if (leisteEl) {
      leisteEl.innerHTML = leiste;
      document.getElementById("kap37-5-score").textContent = `Treffer: ${treffer} / 8`;
      if (fb) document.getElementById("kap37-5-hint").textContent = fb;
      return;
    }

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>37.5 Live-Tap: 3 + 2 + 1 + 2 Achtel</span><span id="kap37-5-score">Treffer: ${treffer} / 8</span></div>
        <div style="font-size:36px; margin:2px 0;">🦊🎸🥁</div>
        <h2>Fuchs-Band-Challenge: Klatsche auf jeder «1» von 3 + 2 + 1 + 2!</h2>
        <div id="kap37-5-leiste" style="display:flex; gap:4px; margin:12px 0;">${leiste}</div>
        <button type="button" class="btn-primary" style="font-size:20px; padding:16px 32px; background:#059669;" onpointerdown="tapKap37_5()">🦊 3 + 2 + 1 + 2 TAPPEN!</button>
        <p id="kap37-5-hint" class="quiz-hint" style="font-weight:700; min-height:24px; margin-top:10px;">${fb || "Zähl mit: 1-2-3 · 1-2 · 1 · 1-2 (immer auf der 1 🦊)!"}</p>
      </div>`;
  };


  window.tapKap37_5 = () => {
    const key = window.msamPruefeTapMarge({ stepIdx, totalSteps: 8, runde, ziele, lastStepTime, stepMs: 820 });
    if (key) {
      if (!geklatscht.has(key)) {
        geklatscht.add(key);
        spieleKap37Groove(Array.of("accent"), 90);
        treffer++;
        render(`3 + 2 + 1 + 2 Volltreffer! (${treffer} / 8) 🦊✅`);
      }
    } else {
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
    lastStepTime = performance.now();
    stepIdx = tick % 8;

    if (stepIdx === 0) runde++;
    spieleKap37Groove(Array.of(ziele.includes(stepIdx) ? "beat" : "tick"), 125);
    render();
    tick++;
  }, 820);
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
// 37.6 Groove-Meisterprüfung:
function starteKap37Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap37Intro(6, () => starteKap37Finale(true)); return; }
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
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Groove-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap37Finale(true)">Groove-Meisterprüfung neu starten</button></div>`;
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
