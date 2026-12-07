// =========================================================
// KAPITEL 32: Grosse Sprünge im Fuchs-Wald (Sexte, Septime & Oktave)
// =========================================================

function spieleKap32Intervall(midi1, midi2, zusammen = false) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  const ton = (midi, delay) => {
    const t0 = ctx.currentTime + 0.02 + delay;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.32, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.58);
  };

  ton(midi1, 0);
  ton(midi2, zusammen ? 0 : 0.42);
}

const KAP32_INTROS = {
  1: {
    titel: "32.1 Sprung-Radar: Sexte (6), Septime (7) & Oktave (8)",
    icon: "📏",
    farbe: "#ea580c",
    text: "Nach Prime bis Quinte kommen jetzt die <b>grossen Sprünge</b> im Fuchs-Wald! Zähle den Startton immer als <b>1</b> mit: 6 Stammtöne = <b>Sexte</b>, 7 Stammtöne = <b>Septime</b> und 8 Stammtöne = <b>Oktave</b>.",
    merksatz: "💡 <b>Zähl-Tipp:</b> Startton = <b>1</b>, dann jede Linie und jeden Zwischenraum einzeln hochzählen (z. B. c-d-e-f-g-a = 6 → <b>Sexte</b>)!",
    noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 3, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Beispiel-Sexte (c’ – a’) anhören",
    midi1: 60,
    midi2: 69
  },
  2: {
    titel: "32.2 Der Fuchs-Trick: Gleich oder Ungleich?",
    icon: "🦊",
    farbe: "#2563eb",
    text: "Mit dem <b>Fuchs-Trick</b> erkennst du grosse Sprünge auf einen Blick: Bei <b>Sexte (6)</b> und <b>Oktave (8)</b> sitzt eine Note auf einer Linie und die andere in einer Lücke (<b>UNGLEICH</b>). Bei der <b>Septime (7)</b> sitzen beide auf Linien oder beide in Lücken (<b>GLEICH</b>)!",
    merksatz: "💡 <b>Goldene Regel:</b> Ungerade Zahlen (1, 3, 5, <b>7</b>) = immer <b>GLEICH</b> • Gerade Zahlen (2, 4, <b>6</b>, <b>8</b>) = immer <b>UNGLEICH</b>!",
    noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 4, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Beispiel-Septime (c’ – h’) anhören",
    midi1: 60,
    midi2: 71
  },
  3: {
    titel: "32.3 Gehör-Sprung: Sexte, Septime & Oktave hören",
    icon: "👂",
    farbe: "#0284c7",
    text: "Jeder grosse Sprung hat seinen eigenen Klang-Charakter: Die <b>Sexte</b> klingt warm und weich (wie <i>«My Bonnie»</i>), die <b>Septime</b> klingt gespannt kurz vor dem Ziel und die <b>Oktave</b> landet genau auf demselben Tonnamen eine Etage höher!",
    merksatz: "💡 <b>Hör-Hilfe:</b> Verschmelzen beide Töne wie Zwillinge? Dann ist es die <b>Oktave (8)</b>!",
    noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 5, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Beispiel-Oktave (c’ – c’’) anhören",
    midi1: 60,
    midi2: 72
  },
  4: {
    titel: "32.4 Grosse Sprünge auf der Klaviatur spielen",
    icon: "🎹",
    farbe: "#7c3aed",
    text: "Übertrage die grossen Sprünge jetzt auf die weissen Tasten! Starte auf dem markierten Grundton und greife <b>6 (Sexte)</b>, <b>7 (Septime)</b> oder <b>8 (Oktave)</b> weisse Tasten nach oben.",
    merksatz: "💡 <b>Oktav-Abkürzung:</b> Für eine <b>Oktave (8)</b> musst du gar nicht abzählen – suche einfach rechts die nächste Taste mit <b>genau demselben Namen</b>!",
    noten: Array.of({ stufe: -1, farbe: "#ea580c", mitHals: true }, { stufe: 6, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Oktave d’ – d’’ anhören",
    midi1: 62,
    midi2: 74
  },
  5: {
    titel: "32.5 Alle 8 Intervalle (Prime bis Oktave) im Mix",
    icon: "🎯",
    farbe: "#059669",
    text: "Jetzt kommen alle <b>8 Stammintervalle</b> von der <b>Prime (1)</b> bis zur <b>Oktave (8)</b> gemischt dran! Nutze den Fuchs-Trick (gleich/ungleich) und zähle die Stammtöne sicher ab.",
    merksatz: "💡 <b>Alle 8 auf einen Blick:</b> 1 Prime · 2 Sekunde · 3 Terz · 4 Quarte · 5 Quinte · 6 Sexte · 7 Septime · 8 Oktave!",
    noten: Array.of({ stufe: 0, farbe: "#ea580c", mitHals: true }, { stufe: 5, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Sexte e’ – c’’ anhören",
    midi1: 64,
    midi2: 72
  },
  6: {
    titel: "32.6 Sprung-Meisterprüfung (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 5 Prüfungsfragen zu <b>Sexte, Septime und Oktave</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und hol dir das Fuchs-Wald-Abzeichen!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Erst schauen (gleich oder ungleich?), dann Startton als 1 mitzählen, dann antworten!",
    noten: Array.of({ stufe: 1, farbe: "#ea580c", mitHals: true }, { stufe: 7, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Septime f’ – e’’ anhören",
    midi1: 65,
    midi2: 76
  }
};

function zeigeKap32Intro(nr, startFn) {
  const info = KAP32_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(32)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap32-intro-noten" style="max-width:460px; margin:6px auto;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" onclick="spieleKap32Intervall(${info.midi1}, ${info.midi2}, false)">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fff7ed; border:2px solid #fed7aa; border-radius:14px; padding:12px 16px; font-size:14px; color:#7c2d12; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap32-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  renderNotenSystem("kap32-intro-noten", {
    schluessel: "violin",
    noten: info.noten
  });

  document.getElementById("btn-kap32-intro-start").onclick = () => startFn();
}
// 32.1 Sprung-Radar: Sexte (6), Septime (7) und Oktave (8) im Notenbild abzählen!
function starteKap32Zaehlen(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(1, () => starteKap32Zaehlen(true)); return; }
  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: -2, farbe: "#ea580c", mitHals: true },
        { stufe: 3, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 60,
      midi2: 69,
      frage: "Zähle von c' (1) bis a' hoch (c-d-e-f-g-a = 6 Töne): Wie heisst dieses Intervall?",
      opt: Array.of("Quinte (5)", "Sexte (6)", "Septime (7)", "Oktave (8)"),
      richtig: 1
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#ea580c", mitHals: true },
        { stufe: 5, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 60,
      midi2: 72,
      frage: "Von c' bis c'' (8 Stammtöne: c-d-e-f-g-a-h-c): Wie heisst dieser grosse Sprung?",
      opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)", "Quarte (4)"),
      richtig: 2
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#ea580c", mitHals: true },
        { stufe: 4, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 60,
      midi2: 71,
      frage: "Zähle von c' (1) bis h' hoch (7 Stammtöne – 1 Ton unter der Oktave):",
      opt: Array.of("Sexte (6)", "Quinte (5)", "Oktave (8)", "Septime (7)"),
      richtig: 3
    },
    {
      noten: Array.of(
        { stufe: 0, farbe: "#ea580c", mitHals: true },
        { stufe: 5, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 64,
      midi2: 72,
      frage: "Zähle von e' (1) bis c'' hoch (e-f-g-a-h-c = 6 Stammtöne):",
      opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)", "Terz (3)"),
      richtig: 0
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#ea580c", mitHals: true },
        { stufe: 7, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 65,
      midi2: 76,
      frage: "Zähle von f' (1) bis e'' hoch (f-g-a-h-c-d-e = 7 Stammtöne):",
      opt: Array.of("Sexte (6)", "Oktave (8)", "Septime (7)", "Quinte (5)"),
      richtig: 2
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap32_1", 130, "Sprung-Radar-Profi! 📏🦊", "Du kannst Sexte (6), Septime (7) und Oktave (8) sicher abzählen!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap32_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>32.1 Sprung-Radar</span><span>Sprung ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">📏🦊</div>
        <h2>${akt.frage}</h2>
        <div id="kap32-1-noten" style="max-width:460px; margin:8px auto;"></div>
        <button type="button" class="btn-ghost" style="margin-bottom:6px;" onclick="hoereKap32_1()">🔊 Sprung anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tipp: Zähle den Startton immer als 1 mit (Linie, Lücke, Linie, Lücke…)!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap32-1-noten", {
      schluessel: "violin",
      noten: akt.noten
    });
  };

  window.hoereKap32_1 = () => {
    const akt = aufgaben[idx];
    spieleKap32Intervall(akt.midi1, akt.midi2);
  };

  window.checkKap32_1 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap32Intervall(akt.midi1, akt.midi2, true);
      idx++;
      render("Perfekt gezählt! 📏✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle Startton (1) und Zielton beide mit – jede Linie und jede Lücke zählt 1! ❌");
    }
  };
  render();
}

// 32.2 Der Fuchs-Trick: Gleich oder Ungleich? (Sexte & Oktave = ungleich, Septime = gleich!)
function starteKap32Trick(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(2, () => starteKap32Trick(true)); return; }
  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: -2, farbe: "#ea580c", mitHals: true },
        { stufe: 3, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 60,
      midi2: 69,
      frage: "Note 1 sitzt auf einer Linie (c'), Note 2 in einer Lücke (a') → UNGLEICH! Welcher grosse Sprung ist das?",
      opt: Array.of("Septime (7)", "Sexte (6)", "Prime (1)", "Terz (3)"),
      richtig: 1
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#ea580c", mitHals: true },
        { stufe: 4, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 60,
      midi2: 71,
      frage: "Beide Noten sitzen auf einer Linie (c' und h') → GLEICH (wie Terz, Quinte, Septime)!",
      opt: Array.of("Sexte (6)", "Oktave (8)", "Septime (7)", "Quarte (4)"),
      richtig: 2
    },
    {
      noten: Array.of(
        { stufe: -1, farbe: "#ea580c", mitHals: true },
        { stufe: 6, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 62,
      midi2: 74,
      frage: "Note 1 in der Lücke unter der 1. Linie (d'), Note 2 auf der 4. Linie (d'') → UNGLEICH & gleicher Tonname!",
      opt: Array.of("Oktave (8)", "Septime (7)", "Quinte (5)", "Sekunde (2)"),
      richtig: 0
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#ea580c", mitHals: true },
        { stufe: 6, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 65,
      midi2: 74,
      frage: "Note 1 sitzt im 1. Zwischenraum (f'), Note 2 auf der 4. Linie (d'') → UNGLEICH!",
      opt: Array.of("Septime (7)", "Oktave (8)", "Quinte (5)", "Sexte (6)"),
      richtig: 3
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#ea580c", mitHals: true },
        { stufe: 7, farbe: "#2563eb", mitHals: true }
      ),
      midi1: 65,
      midi2: 76,
      frage: "Beide Noten sitzen im Zwischenraum (1. Lücke f' und 4. Lücke e'') → GLEICH!",
      opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)", "Quarte (4)"),
      richtig: 1
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap32_2", 140, "Fuchs-Trick-Meister:in! 🦊📏", "Ungerade Intervalle (1, 3, 5, 7) sind immer GLEICH, gerade (2, 4, 6, 8) immer UNGLEICH!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap32_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>32.2 Der Fuchs-Trick</span><span>Rätsel ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🦊🔍</div>
        <h2>${akt.frage}</h2>
        <div id="kap32-2-noten" style="max-width:460px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Merkregel: Sexte (6) & Oktave (8) = Linie + Lücke (UNGLEICH) · Septime (7) = beides Linie oder beides Lücke (GLEICH)!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap32-2-noten", {
      schluessel: "violin",
      noten: akt.noten
    });
  };

  window.checkKap32_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap32Intervall(akt.midi1, akt.midi2, true);
      idx++;
      render("Fuchs-Trick geknackt! 🦊✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau ob beide auf Linien/Lücken sitzen (GLEICH = Septime) oder gemischt (UNGLEICH = Sexte/Oktave)! ❌");
    }
  };
  render();
}
// 32.3 Gehör-Sprung: Sexte (weich & offen), Septime (spannend/scharf) & Oktave (gleicher Ton hoch) hören!
function starteKap32Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(3, () => starteKap32Hoeren(true)); return; }
  const runden = Array.of(
    { titel: "Klang 1: Gleicher Ton – einmal tief, einmal hoch (c' → c'')", midi1: 60, midi2: 72, opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)"), richtig: 2 },
    { titel: "Klang 2: Weicher, warmer Schwung (c' → a', wie «My Bonnie»)", midi1: 60, midi2: 69, opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)"), richtig: 0 },
    { titel: "Klang 3: Spannender Reibungs-Sprung kurz vor der Oktave (c' → h')", midi1: 60, midi2: 71, opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)"), richtig: 1 },
    { titel: "Klang 4: Weicher Melodie-Schwung (d' → h')", midi1: 62, midi2: 71, opt: Array.of("Septime (7)", "Sexte (6)", "Oktave (8)"), richtig: 1 },
    { titel: "Klang 5: Grosser Zwillingssprung (e' → e'')", midi1: 64, midi2: 76, opt: Array.of("Oktave (8)", "Sexte (6)", "Septime (7)"), richtig: 0 }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap32Intervall(runden[idx].midi1, runden[idx].midi2, false);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap32_3", 150, "Gehör-Sprung-Champion! 👂🦊", "Du erkennst Sexte, Septime und Oktave sofort am Klang!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap32_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>32.3 Gehör-Sprung</span><span>Klang ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">👂🎶</div>
        <h2>${akt.titel}</h2>
        <button type="button" class="btn-primary" style="margin:8px 0; background:#ea580c;" onclick="hoereKap32_3()">🔊 Intervall nochmal hören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Hör auf den Charakter: warm = Sexte, spannend = Septime, verschmolzen = Oktave!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap32_3 = spieleAkt;

  window.checkKap32_3 = (optIdx) => {
    const akt = runden[idx];
    if (optIdx === akt.richtig) {
      spieleKap32Intervall(akt.midi1, akt.midi2, true);
      idx++;
      render("Super gehört! 👂✅");
      if (idx < runden.length) setTimeout(spieleAkt, 450);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal genau hin und sing die beiden Töne leise nach! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 250);
}

// 32.4 Grosse Sprünge auf der Klaviatur spielen!
function starteKap32Klavier(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(4, () => starteKap32Klavier(true)); return; }
  const missionen = Array.of(
    { startName: "c'", startMidi: 60, intervall: "Oktave (8)", zielMidi: 72, hinweis: "Gleicher Tonname eine Etage höher!" },
    { startName: "c'", startMidi: 60, intervall: "Sexte (6)", zielMidi: 69, hinweis: "6 weisse Tasten ab c' zählen: c-d-e-f-g-a!" },
    { startName: "c'", startMidi: 60, intervall: "Septime (7)", zielMidi: 71, hinweis: "7 weisse Tasten ab c' zählen (1 unter c'')!" },
    { startName: "d'", startMidi: 62, intervall: "Oktave (8)", zielMidi: 74, hinweis: "Von d' bis zum hohen d''!" },
    { startName: "d'", startMidi: 62, intervall: "Sexte (6)", zielMidi: 71, hinweis: "6 weisse Tasten ab d': d-e-f-g-a-h!" },
    { startName: "e'", startMidi: 64, intervall: "Oktave (8)", zielMidi: 76, hinweis: "Von e' bis zum hohen e''!" }
  );
  let idx = 0;

  const render = (fb = "", extraHighlight = Array.of()) => {
    if (idx >= missionen.length) {
      abschliessenSpiel("kap32_4", 160, "Tasten-Springer:in! 🎹🦊", "Du greifst Sexten, Septimen und Oktaven sicher auf der Klaviatur!");
      return;
    }
    const akt = missionen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>32.4 Grosse Sprünge auf der Klaviatur</span><span>Sprung ${idx + 1} / ${missionen.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🎹📏</div>
        <h2>Startton ist <span style="color:#ea580c;">${akt.startName}</span> (markiert) – spiele eine <span style="color:#2563eb; font-weight:900;">${akt.intervall}</span> nach oben!</h2>
        <div id="kap32-4-klavier" style="max-width:440px; margin:12px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || `Tipp: ${akt.hinweis}`}</p>
      </div>`;

    baueKlaviatur("kap32-4-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: Array.of(akt.startMidi, ...extraHighlight),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        if (midi === akt.zielMidi) {
          spieleKap32Intervall(akt.startMidi, midi, true);
          idx++;
          render("Perfekter Sprung auf dem Klavier! 🎹✅", Array.of(midi));
        } else {
          spieleKap32Intervall(akt.startMidi, midi, false);
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render(`Noch nicht – ${akt.hinweis} ❌`);
        }
      }
    });
  };
  render();
}
// 32.5 Alle 8 Intervalle (Prime bis Oktave) im schnellen Mix!
function starteKap32Alle8(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(5, () => starteKap32Alle8(true)); return; }
  const mix = Array.of(
    { noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 2, farbe: "#2563eb", mitHals: true }), midi1: 60, midi2: 67, frage: "5 Stammtöne (c' bis g'): Welches Intervall ist das?", opt: Array.of("Quarte (4)", "Quinte (5)", "Sexte (6)", "Terz (3)"), richtig: 1 },
    { noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 3, farbe: "#2563eb", mitHals: true }), midi1: 60, midi2: 69, frage: "6 Stammtöne (c' bis a'): Welches Intervall ist das?", opt: Array.of("Septime (7)", "Quinte (5)", "Sexte (6)", "Oktave (8)"), richtig: 2 },
    { noten: Array.of({ stufe: 0, farbe: "#ea580c", mitHals: true }, { stufe: 2, farbe: "#2563eb", mitHals: true }), midi1: 64, midi2: 67, frage: "3 Stammtöne (e' bis g' – Linie zu Linie): Welches Intervall ist das?", opt: Array.of("Terz (3)", "Sekunde (2)", "Quarte (4)", "Sexte (6)"), richtig: 0 },
    { noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 4, farbe: "#2563eb", mitHals: true }), midi1: 60, midi2: 71, frage: "7 Stammtöne (c' bis h'): Welches Intervall ist das?", opt: Array.of("Sexte (6)", "Oktave (8)", "Quinte (5)", "Septime (7)"), richtig: 3 },
    { noten: Array.of({ stufe: 1, farbe: "#ea580c", mitHals: true }, { stufe: 4, farbe: "#2563eb", mitHals: true }), midi1: 65, midi2: 71, frage: "4 Stammtöne (f' bis h'): Welches Intervall ist das?", opt: Array.of("Terz (3)", "Quarte (4)", "Quinte (5)", "Sekunde (2)"), richtig: 1 },
    { noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 5, farbe: "#2563eb", mitHals: true }), midi1: 60, midi2: 72, frage: "8 Stammtöne (c' bis c''): Welches Intervall ist das?", opt: Array.of("Septime (7)", "Sexte (6)", "Oktave (8)", "Prime (1)"), richtig: 2 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= mix.length) {
      abschliessenSpiel("kap32_5", 180, "8er-Intervall-Ass! 🎯🦊", "Du beherrschst jetzt alle 8 Stammintervalle von der Prime bis zur Oktave!");
      return;
    }
    const akt = mix[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:17px; font-weight:800; text-align:center;" onclick="checkKap32_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>32.5 Alle 8 Intervalle im Mix</span><span>Runde ${idx + 1} / ${mix.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">🎯📏</div>
        <h2>${akt.frage}</h2>
        <div id="kap32-5-noten" style="max-width:460px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Von Prime (1) bis Oktave (8) – zähle sicher ab!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap32-5-noten", {
      schluessel: "violin",
      noten: akt.noten
    });
  };

  window.checkKap32_5 = (optIdx) => {
    const akt = mix[idx];
    if (optIdx === akt.richtig) {
      spieleKap32Intervall(akt.midi1, akt.midi2, true);
      idx++;
      render("Treffer! 🎯✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähl nochmal vom tiefen Ton (1) bis zum hohen Ton! ❌");
    }
  };
  render();
}

// 32.6 Sprung-Meisterprüfung (3 Herzen!)
function starteKap32Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap32Intro(6, () => starteKap32Finale(true)); return; }
  const fragen = Array.of(
    {
      noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 3, farbe: "#2563eb", mitHals: true }),
      midi1: 60,
      midi2: 69,
      frage: "Prüfung 1: Wie heisst das Intervall mit 6 Stammtönen (z. B. c' bis a')?",
      opt: Array.of("Septime (7)", "Quinte (5)", "Sexte (6)", "Oktave (8)"),
      richtig: 2
    },
    {
      noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 4, farbe: "#2563eb", mitHals: true }),
      midi1: 60,
      midi2: 71,
      frage: "Prüfung 2: Beide Noten sitzen auf einer Linie (c' und h' = 7 Stammtöne):",
      opt: Array.of("Sexte (6)", "Septime (7)", "Oktave (8)", "Quarte (4)"),
      richtig: 1
    },
    {
      noten: Array.of({ stufe: -2, farbe: "#ea580c", mitHals: true }, { stufe: 5, farbe: "#2563eb", mitHals: true }),
      midi1: 60,
      midi2: 72,
      frage: "Prüfung 3: Wie heisst der 8-Ton-Sprung zum gleichen Tonnamen eine Etage höher?",
      opt: Array.of("Oktave (8)", "Septime (7)", "Sexte (6)", "Quinte (5)"),
      richtig: 0
    },
    {
      noten: null,
      midi1: 62,
      midi2: 71,
      frage: "Prüfung 4 (Fuchs-Trick): Eine Note sitzt auf einer Linie, die andere in einer Lücke – welche Intervalle sind das immer?",
      opt: Array.of("Prime, Terz, Quinte, Septime (ungerade)", "Nur Oktaven", "Sekunde, Quarte, Sexte, Oktave (gerade)", "Immer nur Sekunden"),
      richtig: 2
    },
    {
      noten: Array.of({ stufe: 0, farbe: "#ea580c", mitHals: true }, { stufe: 6, farbe: "#2563eb", mitHals: true }),
      midi1: 64,
      midi2: 74,
      frage: "Prüfung 5: Zähle von e' (1) bis d'' hoch (7 Stammtöne):",
      opt: Array.of("Sexte (6)", "Oktave (8)", "Quinte (5)", "Septime (7)"),
      richtig: 3
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Sprung-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap32Finale(true)">Sprung-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap32_6", 210, "Sprung-Meister:in! 🏆🦊", "Fantastisch! Du beherrschst Sexte, Septime und Oktave wie ein echter Fuchs-Profi!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap32_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Sprung-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🦊📏🏆</div>
        <h2>${akt.frage}</h2>
        ${akt.noten ? `<div id="kap32-6-noten" style="max-width:460px; margin:8px auto;"></div>` : ""}
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Zeig dein Können bei den grossen Intervallen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (akt.noten) {
      renderNotenSystem("kap32-6-noten", {
        schluessel: "violin",
        noten: akt.noten
      });
    }
  };

  window.checkKap32_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap32Intervall(akt.midi1, akt.midi2, true);
      idx++;
      render("Meister-Sprung! 🦊✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
