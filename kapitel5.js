// kapitel5.js – Stufe 1, Kapitel 5: Rhythmus & Notenwerte (inkl. Erklär-Kärtchen & Boss-Challenge)

function mischeZufallKap5(arr) {
  const kopie = arr.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

const KAP5_INTROS = {
  1: {
    titel: "5.1 Süssigkeiten-Notenwerte",
    icon: "🍬",
    farbe: "#16a34a",
    text: "Jeder Notenwert hat bei uns ein passendes <b>Süssigkeiten-Wort</b>, dessen Silben genau die Schläge zählen. Tippe auf eine Karte, um den Notenwert anzuhören:",
    merksatz: "💡 <b>Profi-Tipp:</b> Sprich die Silben laut mit – so spürst du sofort, wie lange eine Note klingt!",
    karten: Array.of(
      { typ: "v", dauer: 1, name: "da", schlaege: "1 Schlag" },
      { typ: "h", dauer: 2, name: "bon-bon", schlaege: "2 Schläge" },
      { typ: "ph", dauer: 3, name: "kau-gum-mi", schlaege: "3 Schläge" },
      { typ: "g", dauer: 4, name: "gum-mi-bärch-en", schlaege: "4 Schläge" },
      { typ: "vp", dauer: 1, name: "sch", schlaege: "1 Schlag Pause" }
    )
  },
  2: {
    titel: "5.2 Schläge zusammenzählen",
    icon: "🧮",
    farbe: "#0284c7",
    text: "Ein Takt ist wie eine kleine Box, in der immer eine feste Anzahl Schläge Platz hat – zum Beispiel <b>2 Schläge (2/4)</b>, <b>3 Schläge (3/4)</b> oder <b>4 Schläge (4/4)</b>.",
    merksatz: "💡 <b>Profi-Tipp:</b> Zähle einfach die Silben unter allen Noten und Pausen zusammen: z. B. <b>bon-bon</b> (2) + <b>da</b> (1) = <b>3 Schläge</b>!",
     bild: Array.of(
      { typ: "h", dauer: 2, wort: "bon-bon (2)", plus: true },
      { typ: "v", dauer: 1, wort: "da (1) = 3" }
    ),
    takt: "3/4"
  },
  3: {
    titel: "5.3 Live-Tap-Groove: da & sch",
    icon: "🥁",
    farbe: "#f59e0b",
    text: "Jetzt wird es praktisch! Zuerst zählt die Band laut ein (<b>1, 2, 3, 4</b>). Sobald eine Note in die Ziel-Zone läuft, drückst du den Button (oder die <b>Leertaste</b>) und hältst ihn für die Dauer des Balkens.",
    merksatz: "💡 <b>Achtung Pause:</b> Beim Blitz <b>«sch»</b> bleibt der Finger oben – hier herrscht Stille!",
    bild: Array.of(
      { typ: "v", dauer: 1, wort: "da" },
      { typ: "v", dauer: 1, wort: "da" },
      { typ: "vp", dauer: 1, wort: "sch" },
      { typ: "v", dauer: 1, wort: "da" }
    ),
    takt: "4/4"
  },
  4: {
    titel: "5.4 Live-Tap-Groove: Lange Noten",
    icon: "🎸",
    farbe: "#0ea5e9",
    text: "Hier kommen die langen Süssigkeiten dazu: Halte den Button bei <b>bon-bon</b> (2 Schläge), <b>kau-gum-mi</b> (3 Schläge) und <b>gum-mi-bärch-en</b> (4 Schläge) so lange gedrückt, bis der grüne Balken komplett gefüllt ist!",
    merksatz: "💡 <b>Profi-Tipp:</b> Nicht zu früh loslassen! Erst wenn der Balken am Ende ist, den Finger heben.",
    bild: Array.of(
      { typ: "h", dauer: 2, wort: "bon-bon" },
      { typ: "ph", dauer: 3, wort: "kau-gum-mi" }
    ),
    takt: "4/4"
  },
  5: {
    titel: "5.5 Boss-Challenge: Rhythmus-Entdecker",
    icon: "👑",
    farbe: "#e11d48",
    text: "Im grossen Kapitel-Finale trittst du zuerst gegen <b>8 knifflige Rhythmus-Fragen</b> (mit <b>3 Herzen</b>) an und spielst danach als Krönung den <b>Boss-Song</b> live im Takt!",
    merksatz: "💡 <b>Boss-Tipp:</b> Silben zählen hilft bei jeder Frage – und beim Boss-Song schön ruhig einzählen lassen!",
    bild: Array.of(
      { typ: "v", dauer: 1, wort: "da" },
      { typ: "h", dauer: 2, wort: "bon-bon" },
      { typ: "vp", dauer: 1, wort: "sch" }
    ),
    takt: "4/4"
  }
};
function spieleKap5HiHat(betont = false) {
  try {
    const ctx = (typeof klavierAudio !== "undefined" && (klavierAudio.ctx || klavierAudio.audioCtx))
      || (window._kap5HiHatCtx = window._kap5HiHatCtx || new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === "suspended") ctx.resume();

    const dauer = betont ? 0.11 : 0.07;
    const bufferSize = Math.floor(ctx.sampleRate * dauer);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = betont ? 5000 : 6500;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 3800;
    bandpass.Q.value = 1.2;

    const gain = ctx.createGain();
    const jetzt = ctx.currentTime;
    gain.gain.setValueAtTime(betont ? 0.65 : 0.45, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.001, jetzt + dauer);

    noise.connect(highpass);
    noise.connect(bandpass);
    highpass.connect(gain);
    bandpass.connect(gain);
    gain.connect(ctx.destination);
    noise.start(jetzt);
  } catch (e) {
    if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(betont ? 96 : 91, 0.06, 0.55);
  }
}


function spieleKap5KarteMitPuls(typ, dauer) {
  const beatMs = 520;
  for (let i = 0; i < dauer; i++) {
    setTimeout(() => spieleKap5HiHat(i === 0), i * beatMs);
  }
  if (typ !== "vp" && typeof klavierAudio !== "undefined") {
    klavierAudio.spieleMidi(72, (dauer * beatMs) / 1000 * 0.88);
  }
}

function spieleKap5HiHat(betont = false) {
  try {
    const ctx = (typeof klavierAudio !== "undefined" && (klavierAudio.ctx || klavierAudio.audioCtx))
      || (window._kap5HiHatCtx = window._kap5HiHatCtx || new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === "suspended") ctx.resume();

    const dauer = betont ? 0.09 : 0.055;
    const bufferSize = Math.floor(ctx.sampleRate * dauer);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = betont ? 6500 : 8000;

    const gain = ctx.createGain();
    const jetzt = ctx.currentTime;
    gain.gain.setValueAtTime(betont ? 0.28 : 0.18, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.001, jetzt + dauer);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(jetzt);
  } catch (e) {
    if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(betont ? 96 : 91, 0.05, 0.25);
  }
}

function spieleKap5KarteMitPuls(typ, dauer) {
  const beatMs = 520;
  // Dauer + 1 Schläge, damit der Schluss-Schlag (z.B. Schlag 5 bei der Ganzen Note) das Ende markiert
  for (let i = 0; i <= dauer; i++) {
    setTimeout(() => spieleKap5HiHat(i === 0 || i === dauer), i * beatMs);
  }
  if (typ !== "vp" && typeof klavierAudio !== "undefined") {
    klavierAudio.spieleMidi(72, (dauer * beatMs) / 1000);
  }
}

function baueKap5EinzelNoteSVG(typ) {
  const f = "#1e293b";
  let symbol = "";
  if (typ === "v") {
    symbol = `<ellipse cx="38" cy="54" rx="10" ry="7.2" transform="rotate(-15 38 54)" fill="${f}"/><line x1="46.5" y1="54" x2="46.5" y2="14" stroke="${f}" stroke-width="3"/>`;
  } else if (typ === "h" || typ === "ph") {
    symbol = `<ellipse cx="38" cy="54" rx="10" ry="7.2" transform="rotate(-15 38 54)" fill="none" stroke="${f}" stroke-width="3"/><line x1="46.5" y1="54" x2="46.5" y2="14" stroke="${f}" stroke-width="3"/>`;
    if (typ === "ph") symbol += `<circle cx="56" cy="52" r="3.8" fill="${f}"/>`;
  } else if (typ === "g") {
    symbol = `<ellipse cx="40" cy="54" rx="12.5" ry="8" fill="none" stroke="${f}" stroke-width="3.2"/>`;
  } else if (typ === "vp") {
    symbol = `<path d="M 36 30 L 45 42 L 36 52 L 44 63 C 37 67 37 74 43 77" fill="none" stroke="#64748b" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 80 82" style="width:68px; height:68px; display:block; margin:0 auto;">
    <line x1="12" y1="54" x2="68" y2="54" stroke="#cbd5e1" stroke-width="2" />
    ${symbol}
  </svg>`;
}

function baueKap5RhythmusSVG(bausteine, takt = "4/4") {
  const breite = 560, hoehe = 135;
  let svg = `<svg viewBox="0 0 ${breite} ${hoehe}" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;">`;
  svg += `<line x1="20" y1="66" x2="${breite - 20}" y2="66" stroke="#94a3b8" stroke-width="2" />`;

  if (takt) {
    const [z, n] = takt.split("/");
    svg += `<text x="44" y="56" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle">${z}</text>`;
    svg += `<text x="44" y="82" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle">${n}</text>`;
  }

  const anzahl = bausteine.length;
  const startX = takt ? 110 : 75;
  const endX = breite - 135;
  const schrittX = anzahl <= 1 ? 0 : (endX - startX) / (anzahl - 1);

  bausteine.forEach((b, idx) => {
    const x = anzahl === 1 ? Math.round((startX + endX) / 2) : Math.round(startX + idx * schrittX);
    const f = "#1e293b";
    if (b.typ === "v") {
      svg += `<ellipse cx="${x}" cy="66" rx="10.5" ry="7.8" transform="rotate(-15 ${x} 66)" fill="${f}"/><line x1="${x + 9}" y1="66" x2="${x + 9}" y2="22" stroke="${f}" stroke-width="3"/>`;
    } else if (b.typ === "h" || b.typ === "ph") {
      svg += `<ellipse cx="${x}" cy="66" rx="10.5" ry="7.8" transform="rotate(-15 ${x} 66)" fill="none" stroke="${f}" stroke-width="3"/><line x1="${x + 9}" y1="66" x2="${x + 9}" y2="22" stroke="${f}" stroke-width="3"/>`;
      if (b.typ === "ph") svg += `<circle cx="${x + 19}" cy="64" r="4" fill="${f}"/>`;
    } else if (b.typ === "g") {
      svg += `<ellipse cx="${x}" cy="66" rx="13" ry="8.5" fill="none" stroke="${f}" stroke-width="3.2"/>`;
    } else if (b.typ === "vp") {
      svg += `<path d="M ${x - 4} 44 L ${x + 6} 56 L ${x - 4} 66 L ${x + 5} 77 C ${x - 3} 81 ${x - 3} 89 ${x + 4} 92" fill="none" stroke="#64748b" stroke-width="3.2" stroke-linecap="round"/>`;
    }
    if (b.wort) svg += `<text x="${x - 6}" y="116" font-size="14" font-weight="700" fill="${f}" text-anchor="start">${b.wort}</text>`;
    if (b.plus && idx < anzahl - 1) {
      const mitteX = Math.round(x + schrittX / 2);
      svg += `<text x="${mitteX}" y="116" font-size="16" font-weight="900" fill="#0284c7" text-anchor="middle">+</text>`;
    }
  });
  return `${svg}</svg>`;
}



function zeigeKap5Intro(nr, startFn) {
  const info = KAP5_INTROS[nr];
  if (!info) {
    startFn();
    return;
  }

  let vorschauHTML = "";
  if (info.karten) {
    const kartenHTML = info.karten.map((k) => `
      <button type="button" onclick="spieleKap5KarteMitPuls('${k.typ}', ${k.dauer})"
              style="background:#fff; border:2px solid #cbd5e1; border-radius:14px; padding:10px 8px; cursor:pointer; text-align:center;">
        ${baueKap5EinzelNoteSVG(k.typ)}
        <div style="font-size:15px; font-weight:900; color:#0f172a; margin-top:2px;">${k.name}</div>
        <div style="font-size:12px; font-weight:700; color:#64748b;">${k.schlaege} 🔊</div>
      </button>`).join("");
    vorschauHTML = `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(115px, 1fr)); gap:10px; max-width:580px; margin:0 auto 18px;">${kartenHTML}</div>`;
  } else {
    vorschauHTML = `
      ${baueKap5RhythmusSVG(info.bild, info.takt)}
      <div style="margin:10px 0 18px;">
        <button type="button" class="btn-ghost" id="btn-kap5-intro-hoeren">🔊 Beispiel mit Hi-Hat-Puls anhören</button>
      </div>`;
  }

  document.getElementById("main-content").innerHTML = `
    <div style="margin-bottom:14px;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(5)">← Zurück zum Kapitel</button>
    </div>
    <div class="card" style="border-top:6px solid ${info.farbe}; text-align:center; padding:26px 22px;">
      <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
      <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
      <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
      <div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">
        ${info.merksatz}
      </div>
      ${vorschauHTML}
      <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap5-intro-start">
        Alles klar, los geht’s! ▶
      </button>
    </div>`;

    const hoerenBtn = document.getElementById("btn-kap5-intro-hoeren");
  if (hoerenBtn && info.bild) {
    hoerenBtn.onclick = () => {
      const beatMs = 520;
      const taktSchlaege = info.takt ? parseInt(info.takt.split("/")[0], 10) : 4;
      const gesamtSchlaege = info.bild.reduce((sum, b) => sum + b.dauer, 0);
      const gesamtTicks = taktSchlaege + gesamtSchlaege;

      for (let s = 0; s <= gesamtTicks; s++) {
        const istEins = s % taktSchlaege === 0;
        setTimeout(() => spieleKap5HiHat(istEins), s * beatMs);
      }

      let verzoegerung = taktSchlaege * beatMs;
      info.bild.forEach((b) => {
        const dauerSek = (b.dauer * beatMs) / 1000;
        if (b.typ !== "vp" && typeof klavierAudio !== "undefined") {
          setTimeout(() => klavierAudio.spieleMidi(72, dauerSek), verzoegerung);
        }
        verzoegerung += b.dauer * beatMs;
      });
    };
  }

  document.getElementById("btn-kap5-intro-start").onclick = () => startFn();
}

function starteKap5Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap5Intro(1, starteKap5Notenwerte);
  if (nummer === 2) zeigeKap5Intro(2, starteKap5Zaehlen);
  if (nummer === 3) zeigeKap5Intro(3, starteKap5SongTrackViertel);
  if (nummer === 4) zeigeKap5Intro(4, starteKap5SongTrackLangeNoten);
  if (nummer === 5 || nummer === 6) zeigeKap5Intro(5, starteKap5Boss);
}

// 5.1 Süssigkeiten-Notenwerte kennenlernen
function starteKap5Notenwerte() {
  const fragen = mischeZufallKap5(Array.of(
    { bild: Array.of({ typ: "v", dauer: 1, wort: "" }), frage: "Wie heisst diese Note (1 Schlag)?", antwort: "da", opt: Array.of("da|1️⃣ da", "bon-bon|2️⃣ bon-bon") },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "" }), frage: "Wie heisst diese weisse Note mit Hals (2 Schläge)?", antwort: "bon-bon", opt: Array.of("bon-bon|2️⃣ bon-bon", "da|1️⃣ da") },
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "" }), frage: "Weisse Note mit Hals UND Punkt (3 Schläge) – wie heisst sie?", antwort: "kau-gum-mi", opt: Array.of("kau-gum-mi|3️⃣ kau-gum-mi", "gum-mi-bärch-en|4️⃣ gum-mi-bärch-en") },
    { bild: Array.of({ typ: "g", dauer: 4, wort: "" }), frage: "Grosser Kreis ohne Hals (4 Schläge) – wie heisst sie?", antwort: "gum-mi-bärch-en", opt: Array.of("gum-mi-bärch-en|4️⃣ gum-mi-bärch-en", "bon-bon|2️⃣ bon-bon") },
    { bild: Array.of({ typ: "vp", dauer: 1, wort: "" }), frage: "Der Blitz ist eine Pause (1 Schlag). Was sagen wir?", antwort: "sch", opt: Array.of("sch|🤫 sch (1 Schlag Pause)", "da|1️⃣ da") },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "" }), frage: "Wie viele Schläge dauert «bon-bon»?", antwort: "2", opt: Array.of("2|2️⃣ 2 Schläge", "4|4️⃣ 4 Schläge") },
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "" }), frage: "Wie viele Schläge dauert «kau-gum-mi»?", antwort: "3", opt: Array.of("3|3️⃣ 3 Schläge", "2|2️⃣ 2 Schläge") },
    { bild: Array.of({ typ: "g", dauer: 4, wort: "" }), frage: "Wie viele Schläge dauert «gum-mi-bärch-en»?", antwort: "4", opt: Array.of("4|4️⃣ 4 Schläge", "3|3️⃣ 3 Schläge") },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "" }), frage: "Wie viele Schläge dauert «da»?", antwort: "1", opt: Array.of("1|1️⃣ 1 Schlag", "2|2️⃣ 2 Schläge") },
    { bild: Array.of({ typ: "vp", dauer: 1, wort: "" }), frage: "Wie lange dauert die «sch»-Pause?", antwort: "1", opt: Array.of("1|1️⃣ 1 Schlag leise sein", "3|3️⃣ 3 Schläge") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap5_1", 100, "Süssigkeiten-Profi! 🍬", "da, bon-bon, kau-gum-mi, gum-mi-bärch-en und sch sitzen perfekt!");
      return;
    }
    const akt = fragen.at(idx);
    const btns = akt.opt.map((e) => {
      const [v, l] = e.split("|");
      return `<button class="answer-btn" style="background:#dcfce7; border-color:#16a34a; color:#14532d;" onclick="checkKap5_1('${v}')">${l}</button>`;
    }).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>5.1 Süssigkeiten-Notenwerte</span><span>${idx + 1} / ${fragen.length}</span></div>
        ${baueKap5RhythmusSVG(akt.bild, "")}
        <p class="quiz-hint">${hinweis || akt.frage}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">${btns}</div>
      </div>`;
  };

  window.checkKap5_1 = (wahl) => {
    if (wahl === fragen.at(idx).antwort) { klavierAudio.spieleMidi(67, 0.35); idx++; render("Super! ✅"); }
    else { klavierAudio.spieleQuietsch(); render("Merkhilfe: da (1), bon-bon (2), kau-gum-mi (3), gum-mi-bärch-en (4), sch (Pause)!"); }
  };
  render();
}

// 5.2 Schläge zusammenzählen
function starteKap5Zaehlen() {
  const runden = mischeZufallKap5(Array.of(
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "v", dauer: 1, wort: "da" }), antwort: "2" },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "bon-bon" }, { typ: "v", dauer: 1, wort: "da" }), antwort: "3" },
    { bild: Array.of({ typ: "g", dauer: 4, wort: "gum-mi-bärch-en" }), antwort: "4" },
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "kau-gum-mi" }), antwort: "3" },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "bon-bon" }, { typ: "h", dauer: 2, wort: "bon-bon" }), antwort: "4" },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "vp", dauer: 1, wort: "sch" }), antwort: "2" },
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "kau-gum-mi" }, { typ: "v", dauer: 1, wort: "da" }), antwort: "4" },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "h", dauer: 2, wort: "bon-bon" }), antwort: "3" },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "vp", dauer: 1, wort: "sch" }, { typ: "h", dauer: 2, wort: "bon-bon" }), antwort: "4" },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "bon-bon" }), antwort: "2" }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap5_2", 120, "Takt-Meister!", "Du zählst 2er-, 3er- und 4er-Takte im Schlaf zusammen!");
      return;
    }
    const akt = runden.at(idx);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>5.2 Schläge zusammenzählen</span><span>${idx + 1} / ${runden.length}</span></div>
        ${baueKap5RhythmusSVG(akt.bild, "")}
        <p class="quiz-hint">${hinweis || "Wie viele Schläge hat dieser Takt insgesamt?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:16px;">
          <button class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f;" onclick="checkKap5_2('2')">2️⃣ 2 Schläge (2/4)</button>
          <button class="answer-btn" style="background:#dcfce7; border-color:#16a34a; color:#14532d;" onclick="checkKap5_2('3')">3️⃣ 3 Schläge (3/4)</button>
          <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e;" onclick="checkKap5_2('4')">4️⃣ 4 Schläge (4/4)</button>
        </div>
      </div>`;
  };

  window.checkKap5_2 = (wahl) => {
    if (wahl === runden.at(idx).antwort) { klavierAudio.spieleMidi(69, 0.35); idx++; render("Perfekt gezählt! ✅"); }
    else { klavierAudio.spieleQuietsch(); render("Tipp: Zähle einfach alle Silben unter den Noten zusammen!"); }
  };
  render();
}
// Gemeinsame Song-Track-Engine (nutzt klavierAudio.ladeSongMp3 & stopSongMp3 aus audio.js)
function starteKap5SongTrackEngine(cfg) {
  let songIdx = 0, animId = null, aktiv = false, startZeit = 0, notenListe = Array.of();
  let gedrueckt = false, aktiveNote = null, aktAudio = null;
  const pxProBeat = 95, zielX = 85;

  const stopTon = () => {
    gedrueckt = false;
    aktiveNote = null;
    if (typeof klavierAudio !== "undefined" && klavierAudio.stopAlle) klavierAudio.stopAlle();
  };
  const stopSong = () => {
    aktiv = false;
    stopTon();
    if (typeof klavierAudio !== "undefined" && klavierAudio.stopSongMp3) klavierAudio.stopSongMp3();
    aktAudio = null;
    if (animId) cancelAnimationFrame(animId);
  };

  const starteSong = () => {
    stopSong();
    const song = cfg.songs.at(songIdx);
    const beatMs = song.bpm ? 60000 / song.bpm : (cfg.beatMs || 880);
    const vorlauf = song.vorlauf ?? song.takt;
    let beat = vorlauf;
    notenListe = song.seq.map((n, i) => {
      const o = { id: i, t: n.t, d: n.d, w: n.w, beat, status: "offen", gehalten: 0 };
      beat += n.d;
      return o;
    });
    const gesamtBeats = beat + 1;

    if (song.mp3) {
      aktAudio = klavierAudio.ladeSongMp3(song.mp3, song.volume);
      const offsetMs = song.offsetMs || 0;
      for (let b = 0; b < vorlauf; b++) {
        setTimeout(() => {
          if (!aktiv || !document.getElementById(cfg.svgId)) return;
          if (!song.hatIntro) klavierAudio.spieleMidi(b === 0 ? 84 : 79, 0.12, 0.45);
          const msgEl = document.getElementById(cfg.msgId);
          if (msgEl) msgEl.textContent = `🎧 Einzählen (${song.takt}/4-Takt – ${vorlauf} Schläge): ${b + 1} ...`;
        }, b * beatMs);
      }
      const startVerzoegerung = Math.max(0, vorlauf * beatMs - offsetMs);
      setTimeout(() => {
        if (!aktiv || !document.getElementById(cfg.svgId) || !aktAudio) return;
        aktAudio.play().catch((err) => console.warn("Audio-Start:", err));
        const msgEl = document.getElementById(cfg.msgId);
        if (msgEl && !gedrueckt) msgEl.textContent = "🔥 Jetzt im Takt tippen & Noten-Balken halten!";
      }, startVerzoegerung);
    } else {
      const akkorde = Array.of(
        { bass: 48, quint: 55, tri: Array.of(60, 64, 67, 72) },
        { bass: 43, quint: 50, tri: Array.of(59, 62, 67, 71) },
        { bass: 45, quint: 52, tri: Array.of(60, 64, 69, 72) },
        { bass: 41, quint: 48, tri: Array.of(60, 65, 69, 72) }
      );
      const melodie4 = Array.of(76, 74, 72, 67, 74, 72, 71, 67, 72, 71, 69, 64, 69, 67, 65, 67);
      const melodie3 = Array.of(76, 72, 67, 74, 71, 67, 72, 69, 64, 74, 72, 67);
      for (let b = 0; b < gesamtBeats; b++) {
        setTimeout(() => {
          if (!aktiv || !document.getElementById(cfg.svgId)) return;
          const vor = b < vorlauf;
          if (vor) {
            klavierAudio.spieleMidi(b === 0 ? 84 : 79, 0.14, 0.42);
          } else {
            const sb = b - vorlauf;
            const akk = akkorde.at(Math.floor(sb / song.takt) % 4);
            const schlag = sb % song.takt;
            if (song.takt === 3) {
              if (schlag === 0) {
                klavierAudio.spieleMidi(akk.bass, 0.85, 0.48);
                klavierAudio.spieleMidi(akk.quint, 0.55, 0.26);
              } else {
                akk.tri.slice(0, 3).forEach((t, i) => setTimeout(() => klavierAudio.spieleMidi(t, 0.35, 0.24), i * 35));
              }
              klavierAudio.spieleMidi(melodie3.at(sb % melodie3.length), 0.5, 0.34);
            } else {
              if (schlag === 0) {
                klavierAudio.spieleMidi(akk.bass, 0.85, 0.48);
                akk.tri.forEach((t, i) => setTimeout(() => klavierAudio.spieleMidi(t, 0.45, 0.25), i * 30));
              } else if (schlag === 2) {
                klavierAudio.spieleMidi(akk.quint, 0.65, 0.36);
                akk.tri.slice(0, 3).forEach((t, i) => setTimeout(() => klavierAudio.spieleMidi(t, 0.4, 0.24), i * 30));
              } else {
                klavierAudio.spieleMidi(akk.tri.at(1), 0.28, 0.22);
                klavierAudio.spieleMidi(akk.tri.at(2), 0.28, 0.22);
              }
              klavierAudio.spieleMidi(melodie4.at(sb % melodie4.length), 0.5, 0.35);
            }
          }
          const msgEl = document.getElementById(cfg.msgId);
          if (msgEl && !gedrueckt) msgEl.textContent = vor ? `🥁 Einzählen (${song.takt}/4-Takt – ${vorlauf} Schläge): ${b + 1} ...` : "🔥 Drücken & den Balken bis zum Ende halten!";
        }, b * beatMs);
      }
    }
    startZeit = performance.now();
    aktiv = true;

    const loop = (jetzt) => {
      if (!aktiv || !document.getElementById(cfg.svgId)) { stopSong(); return; }
      const aktBeat = (jetzt - startZeit) / beatMs;
      const msgEl = document.getElementById(cfg.msgId);

      if (gedrueckt) {
        const pauseJetzt = notenListe.find((n) => n.t === "vp" && aktBeat >= n.beat + 0.12 && aktBeat <= n.beat + n.d - 0.12);
        if (pauseJetzt && pauseJetzt.status !== "verpasst") {
          pauseJetzt.status = "verpasst";
          klavierAudio.spieleQuietsch();
          if (msgEl) msgEl.textContent = "🤫 Bei «sch» den Finger wegnehmen!";
        }
      }
      if (gedrueckt && aktiveNote && aktiveNote.status === "halten") {
        aktiveNote.gehalten = Math.max(0, Math.min(aktiveNote.d, aktBeat - aktiveNote.beat));
        const zielHalten = aktiveNote.d === 1 ? 0.62 : aktiveNote.d - 0.32;
        if (aktiveNote.gehalten >= zielHalten) {
          aktiveNote.gehalten = aktiveNote.d;
          aktiveNote.status = "ok";
          if (msgEl) msgEl.textContent = `🔥 SUPER GEHALTEN! (${aktiveNote.w})`;
        }
      }

      let svg = `<line x1="20" y1="68" x2="540" y2="68" stroke="#cbd5e1" stroke-width="3"/>`;
      svg += `<rect x="${zielX - 28}" y="16" width="56" height="104" rx="14" fill="${gedrueckt ? "#bbf7d0" : cfg.zoneFill}" stroke="${cfg.zoneStroke}" stroke-width="3.2"/>`;
      notenListe.forEach((n) => {
        const x = zielX + (n.beat - aktBeat) * pxProBeat;
        const balkenBreite = Math.max(24, n.d * pxProBeat - 22);
        if (n.status === "offen" && aktBeat - n.beat > 0.58) n.status = n.t === "vp" ? "ok" : "verpasst";
        if (n.status === "halten" && !gedrueckt) {
          const minHalten = n.d === 1 ? 0.42 : n.d - 0.35;
          if (n.gehalten >= minHalten) { n.gehalten = n.d; n.status = "ok"; }
          else { n.status = "verpasst"; if (msgEl) msgEl.textContent = `✋ «${n.w}» noch etwas länger gedrückt halten!`; }
        }
        if (n.status === "halten" && aktBeat > n.beat + n.d + 0.25) { n.gehalten = n.d; n.status = "ok"; }
        if (x + balkenBreite < -40 || x > 580) return;

        const f = n.status === "ok" ? "#16a34a" : n.status === "verpasst" ? "#ef4444" : n.status === "halten" ? "#0284c7" : "#1e293b";
        if (n.t !== "vp") {
          const fuellBreite = Math.min(balkenBreite, (n.gehalten / n.d) * balkenBreite);
          svg += `<rect x="${x + 12}" y="58" width="${balkenBreite}" height="20" rx="10" fill="#e2e8f0" stroke="${f}" stroke-width="2"/>`;
          if (fuellBreite > 2) svg += `<rect x="${x + 12}" y="58" width="${fuellBreite}" height="20" rx="10" fill="#22c55e"/>`;
        }
        if (n.t === "v") svg += `<ellipse cx="${x}" cy="68" rx="11" ry="8" transform="rotate(-15 ${x} 68)" fill="${f}"/><line x1="${x + 9}" y1="68" x2="${x + 9}" y2="24" stroke="${f}" stroke-width="3"/>`;
        else if (n.t === "h" || n.t === "ph") {
          svg += `<ellipse cx="${x}" cy="68" rx="11" ry="8" transform="rotate(-15 ${x} 68)" fill="#fff" stroke="${f}" stroke-width="3"/><line x1="${x + 9}" y1="68" x2="${x + 9}" y2="24" stroke="${f}" stroke-width="3"/>`;
          if (n.t === "ph") svg += `<circle cx="${x + 19}" cy="66" r="4" fill="${f}"/>`;
        } else if (n.t === "g") svg += `<ellipse cx="${x}" cy="68" rx="13" ry="8.5" fill="#fff" stroke="${f}" stroke-width="3.2"/>`;
        else svg += `<path d="M ${x - 4} 46 L ${x + 6} 58 L ${x - 4} 68 L ${x + 5} 79" fill="none" stroke="${f}" stroke-width="3.2" stroke-linecap="round"/>`;
        const textX = n.t !== "vp" ? x + 12 + balkenBreite / 2 : x + 5;
        svg += `<text x="${textX}" y="114" font-size="13" font-weight="800" fill="${f}" text-anchor="middle">${n.w}</text>`;
      });
      const el = document.getElementById(cfg.svgId);
      if (el) el.innerHTML = svg;
      if (aktBeat >= gesamtBeats) {
        stopSong();
        const verpasst = notenListe.filter((n) => n.status === "verpasst").length;
        if (verpasst <= 1) {
          songIdx++;
          if (songIdx >= cfg.songs.length) { window.onkeydown = null; window.onkeyup = null; cfg.onFertig(); }
          else renderUI(`Super! Song ${songIdx}/${cfg.songs.length} geschafft – nächster Song startet! ✅`);
        } else renderUI("Fast! Halte die Balken schön bis zum Ende gedrückt.");
        return;
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
  };

  const renderUI = (msg = "") => {
    const song = cfg.songs.at(songIdx);
    const vorlauf = song.vorlauf ?? song.takt;
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${song.titel}</span><span>${song.takt}/4-Takt (${vorlauf} Schläge) | ${songIdx + 1}/${cfg.songs.length}</span></div>
        <svg id="${cfg.svgId}" viewBox="0 0 560 132" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;"></svg>
        <p id="${cfg.msgId}" class="quiz-hint" style="font-weight:700;">${msg || `🎵 Einzählen (${song.takt}/4-Takt – ${vorlauf} Schläge): 1 ...`}</p>
        <button id="${cfg.padId}"
          onpointerdown="${cfg.tapFnName}Down()" onpointerup="${cfg.tapFnName}Up()"
          onpointerleave="${cfg.tapFnName}Up()" onpointercancel="${cfg.tapFnName}Up()"
          style="width:100%; max-width:350px; height:120px; margin-top:8px; border-radius:22px; border:3px solid ${cfg.btnBorder}; background:${cfg.btnBg}; color:#fff; font-size:23px; font-weight:900; box-shadow:0 6px 0 ${cfg.btnShadow}; cursor:pointer; touch-action:none; user-select:none;">
          ${cfg.btnLabel || "🎹 DRÜCKEN & HALTEN!"}
        </button>
        <div style="margin-top:12px; font-size:13px; font-weight:700; color:#475569; background:#f1f5f9; border:1px solid #cbd5e1; border-radius:10px; padding:7px 12px; display:inline-block;">
          💻 Tipp am Computer: Du kannst auch die <strong>Leertaste (SPACE)</strong> drücken &amp; halten!
        </div>
      </div>`;
    starteSong();
  };

  window[cfg.tapFnName + "Down"] = () => {
    if (gedrueckt) return;
    gedrueckt = true;
    const pad = document.getElementById(cfg.padId);
    if (pad) pad.style.transform = "translateY(4px)";
    klavierAudio.spieleMidi(72, 3.6, 1.0);
    if (!aktiv) return;
        const songAkt = cfg.songs.at(songIdx);
    const beatMs = songAkt.bpm ? 60000 / songAkt.bpm : (cfg.beatMs || 880);
    const vorlauf = songAkt.vorlauf ?? songAkt.takt;
    const aktBeat = (performance.now() - startZeit) / beatMs;
    const k = notenListe.find((n) => {
      if (n.status !== "offen") return false;
      const toleranz = n.beat === vorlauf ? 0.80 : 0.58;
      return Math.abs(aktBeat - n.beat) <= toleranz;
    });

    const msgEl = document.getElementById(cfg.msgId);
    if (!k) return;
    if (k.t === "vp") { k.status = "verpasst"; klavierAudio.spieleQuietsch(); if (msgEl) msgEl.textContent = "🤫 Bei «sch» ist Pause – nicht drücken!"; }
    else {
      k.status = "halten";
      k.gehalten = Math.max(0.15, aktBeat - k.beat);
      aktiveNote = k;
      if (msgEl) msgEl.textContent = k.d === 1 ? "✋ Halten für «da» (1 Schlag)..." : `✋ Halten für «${k.w}» (${k.d} Schläge)...`;
    }
  };
  window[cfg.tapFnName + "Up"] = () => {
    if (!gedrueckt) return;
    const pad = document.getElementById(cfg.padId);
    if (pad) pad.style.transform = "translateY(0)";
    stopTon();
  };
  window.onkeydown = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) { e.preventDefault(); if (!e.repeat) window[cfg.tapFnName + "Down"](); } };
  window.onkeyup = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) { e.preventDefault(); window[cfg.tapFnName + "Up"](); } };
  renderUI();
}
// 5.3 Viertel & Pause (da & sch)
function starteKap5SongTrackViertel() {
  starteKap5SongTrackEngine({
    svgId: "kap5-svg-3", msgId: "kap5-msg-3", padId: "kap5-pad-3", tapFnName: "tapKap5Viertel",
    zoneFill: "#fef3c7", zoneStroke: "#f59e0b", btnBorder: "#16a34a", btnBg: "linear-gradient(135deg,#22c55e,#15803d)", btnShadow: "#14532d",
    btnLabel: "🎹 DRÜCKEN & HALTEN!",
    songs: Array.of(
      { titel: "5.3 Song 1: Gemütlicher Start", takt: 4, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }) },
      { titel: "5.3 Song 2: Erste Pause", takt: 4, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }) },
      { titel: "5.3 Song 3: Walzer-Schritt", takt: 3, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }) },
      { titel: "5.3 Song 4: Echo-Hüpfer", takt: 4, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }) },
      { titel: "5.3 Song 5: Viertel-Finale", takt: 3, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" }) }
    ),
    onFertig: () => abschliessenSpiel("kap5_3", 140, "5-Song-Champion! 🥁", "Alle 5 Songs im 3/4- und 4/4-Takt gemeistert!")
  });
}

// 5.4 Lange Noten (mit eingebautem Pop-Piano-Groove in JS)
function starteKap5SongTrackLangeNoten() {
  starteKap5SongTrackEngine({
    svgId: "kap5-svg-4", msgId: "kap5-msg-4", padId: "kap5-pad-4", tapFnName: "tapKap5LangeNoten",
    zoneFill: "#e0f2fe", zoneStroke: "#0284c7", btnBorder: "#0284c7", btnBg: "linear-gradient(135deg,#0ea5e9,#0369a1)", btnShadow: "#0c4a6e",
    btnLabel: "🎹 DRÜCKEN & HALTEN!",
    songs: Array.of(
      { titel: "5.4 Song 1: Pop-Piano Einstieg", takt: 4, seq: Array.of({ t: "h", d: 2, w: "bon-bon" }, { t: "h", d: 2, w: "bon-bon" }, { t: "h", d: 2, w: "bon-bon" }, { t: "v", d: 1, w: "da" }, { t: "v", d: 1, w: "da" }) },
      { titel: "5.4 Song 2: Kaugummi-Walzer", takt: 3, seq: Array.of({ t: "ph", d: 3, w: "kau-gum-mi" }, { t: "h", d: 2, w: "bon-bon" }, { t: "v", d: 1, w: "da" }, { t: "ph", d: 3, w: "kau-gum-mi" }) },
      { titel: "5.4 Song 3: Gummibärchen-Riese", takt: 4, seq: Array.of({ t: "g", d: 4, w: "gum-mi-bärch-en" }, { t: "h", d: 2, w: "bon-bon" }, { t: "h", d: 2, w: "bon-bon" }, { t: "g", d: 4, w: "gum-mi-bärch-en" }) },
      { titel: "5.4 Song 4: Süssigkeiten-Mix", takt: 3, seq: Array.of({ t: "ph", d: 3, w: "kau-gum-mi" }, { t: "h", d: 2, w: "bon-bon" }, { t: "vp", d: 1, w: "sch" }, { t: "ph", d: 3, w: "kau-gum-mi" }) },
      { titel: "5.4 Song 5: Lange-Noten-Finale", takt: 4, seq: Array.of({ t: "v", d: 1, w: "da" }, { t: "h", d: 2, w: "bon-bon" }, { t: "v", d: 1, w: "da" }, { t: "g", d: 4, w: "gum-mi-bärch-en" }, { t: "ph", d: 3, w: "kau-gum-mi" }, { t: "vp", d: 1, w: "sch" }) }
    ),
    onFertig: () => abschliessenSpiel("kap5_4", 160, "Lange-Noten-Champion! 🎸", "bon-bon, kau-gum-mi und gum-mi-bärch-en im 3/4- und 4/4-Takt gemeistert!")
  });
}

// 5.5 Boss-Challenge: Rhythmus-Entdecker (8 Fragen mit nur einem Herz + finaler Boss-Song!)
function starteKap5Boss() {
  const fragen = mischeZufallKap5(Array.of(
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "" }), frage: "Welches Süssigkeiten-Wort hat 3 Schläge?", antwort: "kau-gum-mi", opt: Array.of("kau-gum-mi|3️⃣ kau-gum-mi", "bon-bon|2️⃣ bon-bon", "gum-mi-bärch-en|4️⃣ gum-mi-bärch-en") },
    { bild: Array.of({ typ: "g", dauer: 4, wort: "" }), frage: "Wie viele Schläge dauert diese Ganze Note?", antwort: "4", opt: Array.of("2|2️⃣ 2 Schläge", "3|3️⃣ 3 Schläge", "4|4️⃣ 4 Schläge") },
    { bild: Array.of({ typ: "vp", dauer: 1, wort: "" }), frage: "Was bedeutet dieses Zeichen im Takt?", antwort: "sch", opt: Array.of("da|1️⃣ da spielen", "sch|🤫 sch (1 Schlag Pause)", "bon-bon|2️⃣ bon-bon") },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "bon-bon" }, { typ: "v", dauer: 1, wort: "da" }), frage: "Wie viele Schläge hat dieser Takt insgesamt?", antwort: "3", opt: Array.of("2|2️⃣ 2 Schläge", "3|3️⃣ 3 Schläge", "4|4️⃣ 4 Schläge") },
    { bild: Array.of({ typ: "ph", dauer: 3, wort: "kau-gum-mi" }, { typ: "vp", dauer: 1, wort: "sch" }), frage: "Zähle alle Schläge zusammen:", antwort: "4", opt: Array.of("2|2️⃣ 2 Schläge", "3|3️⃣ 3 Schläge", "4|4️⃣ 4 Schläge") },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "vp", dauer: 1, wort: "sch" }), frage: "Wie viele Schläge ergibt «da» + «sch»?", antwort: "2", opt: Array.of("2|2️⃣ 2 Schläge", "3|3️⃣ 3 Schläge", "4|4️⃣ 4 Schläge") },
    { bild: Array.of({ typ: "h", dauer: 2, wort: "" }), frage: "Wie heisst diese Note (2 Schläge)?", antwort: "bon-bon", opt: Array.of("da|1️⃣ da", "bon-bon|2️⃣ bon-bon", "kau-gum-mi|3️⃣ kau-gum-mi") },
    { bild: Array.of({ typ: "v", dauer: 1, wort: "da" }, { typ: "h", dauer: 2, wort: "bon-bon" }, { typ: "v", dauer: 1, wort: "da" }), frage: "Wie viele Schläge sind das zusammen?", antwort: "4", opt: Array.of("2|2️⃣ 2 Schläge", "3|3️⃣ 3 Schläge", "4|4️⃣ 4 Schläge") }
  ));
  let idx = 0, leben = 3;

  const starteBossSong = () => {
    starteKap5SongTrackEngine({
      svgId: "kap5-svg-boss", msgId: "kap5-msg-boss", padId: "kap5-pad-boss", tapFnName: "tapKap5Boss",
      zoneFill: "#ffe4e6", zoneStroke: "#e11d48", btnBorder: "#e11d48", btnBg: "linear-gradient(135deg,#f43f5e,#be123c)", btnShadow: "#881337",
      btnLabel: "👑 BOSS-GROOVE HALTEN!",
      songs: Array.of({
        titel: "5.5 Finale: Der Süssigkeiten-Boss-Song",
        takt: 4,
        seq: Array.of(
          { t: "h", d: 2, w: "bon-bon" }, { t: "v", d: 1, w: "da" }, { t: "vp", d: 1, w: "sch" },
          { t: "ph", d: 3, w: "kau-gum-mi" }, { t: "v", d: 1, w: "da" },
          { t: "g", d: 4, w: "gum-mi-bärch-en" }
        )
      }),
      onFertig: () => {
        if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti(true);
        abschliessenSpiel("kap5_5", 200, "🎉 RHYTHMUS-ENTDECKER-BOSS! 🎉", "Alle Fragen UND den Boss-Groove mit Bravour gemeistert!");
      }
    });
  };

  const render = (hinweis = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:32px;">
          <div style="font-size:52px;">💔</div>
          <h2>Fast geschafft!</h2>
          <p class="quiz-hint" style="margin:10px 0 20px;">Alle 3 Herzen aufgebraucht – versuche es gleich noch einmal!</p>
          <button class="btn-primary" onclick="starteKap5Boss(true)">Boss-Challenge neu starten</button>
        </div>`;
      return;
    }
    if (idx >= fragen.length) {
      starteBossSong();
      return;
    }
    const akt = fragen.at(idx);
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((e) => {
      const [v, l] = e.split("|");
      return `<button class="answer-btn" style="background:#ffe4e6; border-color:#e11d48; color:#881337;" onclick="checkKap5Boss('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>👑 Boss-Challenge ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${baueKap5RhythmusSVG(akt.bild, "")}
        <p class="quiz-hint">${hinweis || akt.frage}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:14px;">${btns}</div>
      </div>`;
  };

  window.checkKap5Boss = (wahl) => {
    if (wahl === fragen.at(idx).antwort) { klavierAudio.spieleMidi(72, 0.35); idx++; render("Volltreffer! ✅"); }
    else { leben--; klavierAudio.spieleQuietsch(); render("Daneben – 1 Herz verloren! Zähle die Silben genau!"); }
  };
  render();
}
