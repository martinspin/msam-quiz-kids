// =========================================================
// KAPITEL 50: Rhythmus-Meisterklasse (Off-Beats, Synkopen & Triolen)
// =========================================================

window._kap50Timer = [];
window._kap50AudioCtx = null;

function stoppeKap50Klang() {
  if (Array.isArray(window._kap50Timer)) {
    window._kap50Timer.forEach((id) => clearTimeout(id));
  }
  window._kap50Timer = [];
}

function spieleKap50Schlag(typ = "klick", betonung = false) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!window._kap50AudioCtx) window._kap50AudioCtx = new AudioCtx();
  const ctx = window._kap50AudioCtx;
  if (ctx.state === "suspended") ctx.resume();

  const jetzt = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (typ === "metronom") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betonung ? 1050 : 760, jetzt);
    gain.gain.setValueAtTime(betonung ? 0.16 : 0.09, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + 0.06);
  } else {
    osc.type = betonung ? "sine" : "triangle";
    osc.frequency.setValueAtTime(betonung ? 520 : 390, jetzt);
    osc.frequency.exponentialRampToValueAtTime(betonung ? 180 : 150, jetzt + 0.11);
    gain.gain.setValueAtTime(betonung ? 0.34 : 0.22, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + 0.13);
  }
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(jetzt);
  osc.stop(jetzt + 0.14);
}

function spieleKap50Pattern(pattern, bpm = 90, mitMetronom = true) {
  stoppeKap50Klang();
  const vSek = 60 / bpm;
  if (mitMetronom) {
    for (let b = 0; b < 4; b++) {
      window._kap50Timer.push(setTimeout(() => spieleKap50Schlag("metronom", b === 0), b * vSek * 1000));
    }
  }
  pattern.forEach((ev) => {
    window._kap50Timer.push(setTimeout(() => spieleKap50Schlag("note", Boolean(ev.akzent)), ev.beat * vSek * 1000));
  });
}

function zeichneKap50Noten(typ) {
  const b = 640, h = 165, y = 92;
  const kopf = (x, gef = true) => gef
    ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7.2" transform="rotate(-14 ${x} ${y})" fill="#0f172a"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="10" ry="7.2" transform="rotate(-14 ${x} ${y})" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>`;
  const hals = (x) => `<line x1="${x + 9}" y1="${y}" x2="${x + 9}" y2="${y - 38}" stroke="#0f172a" stroke-width="2.2"/>`;
  const akz = (x, c = "#dc2626") => `<polyline points="${x - 8},36 ${x + 8},42 ${x - 8},48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pause8 = (x) => `<circle cx="${x - 3}" cy="${y - 10}" r="3.2" fill="#334155"/><path d="M ${x - 2} ${y - 9} Q ${x + 4} ${y - 6} ${x + 5} ${y - 12} L ${x - 2} ${y + 12}" fill="none" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>`;
  const achtel = (x, a = false) => `${kopf(x)}${hals(x)}<path d="M ${x + 9} ${y - 38} Q ${x + 21} ${y - 29} ${x + 17} ${y - 17}" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>${a ? akz(x) : ""}`;
  const paar8 = (x1, x2, a2 = false) => `${kopf(x1)}${hals(x1)}${kopf(x2)}${hals(x2)}<line x1="${x1 + 9}" y1="${y - 38}" x2="${x2 + 9}" y2="${y - 38}" stroke="#0f172a" stroke-width="4.5"/>${a2 ? akz(x2) : ""}`;
  const triole = (x1, x2, x3) => `${kopf(x1)}${hals(x1)}${kopf(x2)}${hals(x2)}${kopf(x3)}${hals(x3)}<line x1="${x1 + 9}" y1="${y - 38}" x2="${x3 + 9}" y2="${y - 38}" stroke="#0f172a" stroke-width="4.5"/><text x="${x2}" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#7c3aed">3</text>`;
  const txt = (l) => l.map((z) => `<text x="${z.x}" y="142" text-anchor="middle" font-size="13" font-weight="${z.f ? "900" : "700"}" fill="${z.f ? "#dc2626" : "#475569"}">${z.t}</text>`).join("");

  let g = "";
  if (typ === "GERADE") g = `${kopf(165)}${hals(165)}${akz(165, "#15803d")}${kopf(270)}${hals(270)}${kopf(375)}${hals(375)}${akz(375, "#15803d")}${kopf(480)}${hals(480)}${txt([{ x: 165, t: "1", f: 1 }, { x: 270, t: "2" }, { x: 375, t: "3", f: 1 }, { x: 480, t: "4" }])}`;
  else if (typ === "OFFBEAT") g = `${pause8(150)}${achtel(198, true)}${pause8(260)}${achtel(308, true)}${pause8(370)}${achtel(418, true)}${pause8(480)}${achtel(528, true)}${txt([{ x: 150, t: "(1)" }, { x: 198, t: "und", f: 1 }, { x: 260, t: "(2)" }, { x: 308, t: "und", f: 1 }, { x: 370, t: "(3)" }, { x: 418, t: "und", f: 1 }, { x: 480, t: "(4)" }, { x: 528, t: "und", f: 1 }])}`;
  else if (typ === "SYNKOPE_HALBE") g = `${achtel(152)}${kopf(212)}${hals(212)}${akz(212)}${achtel(296)}${kopf(392, false)}${hals(392)}${txt([{ x: 152, t: "1" }, { x: 212, t: "und", f: 1 }, { x: 256, t: "(2)" }, { x: 296, t: "und" }, { x: 392, t: "3 – 4" }])}`;
  else if (typ === "SYNKOPE_BOGEN") g = `${paar8(152, 206, true)}${paar8(282, 336)}<path d="M 208 103 Q 244 124 280 103" fill="none" stroke="#dc2626" stroke-width="2.6"/>${kopf(435, false)}${hals(435)}${txt([{ x: 152, t: "1" }, { x: 206, t: "und", f: 1 }, { x: 282, t: "(2)" }, { x: 336, t: "und" }, { x: 435, t: "3 – 4" }])}`;
  else if (typ === "TRIOLE_OFFBEAT") g = `${triole(145, 185, 225)}${kopf(295)}${hals(295)}${pause8(365)}${achtel(412, true)}${pause8(475)}${achtel(522, true)}${txt([{ x: 185, t: "Tri-o-le (1)", f: 1 }, { x: 295, t: "2" }, { x: 365, t: "(3)" }, { x: 412, t: "und", f: 1 }, { x: 475, t: "(4)" }, { x: 522, t: "und", f: 1 }])}`;
  else if (typ === "SYNKOPE_TRIOLE4") g = `${achtel(140)}${kopf(192)}${hals(192)}${akz(192)}${achtel(268)}${kopf(332)}${hals(332)}${triole(420, 462, 504)}${txt([{ x: 140, t: "1" }, { x: 192, t: "und", f: 1 }, { x: 268, t: "2-und" }, { x: 332, t: "3" }, { x: 462, t: "Tri-o-le (4)", f: 1 }])}`;
  else if (typ === "TRIOLE_SYNKOPE") g = `${triole(140, 180, 220)}${achtel(285)}${kopf(345)}${hals(345)}${akz(345)}${achtel(425)}${kopf(495)}${hals(495)}${txt([{ x: 180, t: "Tri-o-le (1)", f: 1 }, { x: 285, t: "2" }, { x: 345, t: "2-und", f: 1 }, { x: 425, t: "3-und" }, { x: 495, t: "4" }])}`;
  else g = `${triole(152, 196, 240)}${kopf(322)}${hals(322)}${kopf(416)}${hals(416)}${kopf(510)}${hals(510)}${txt([{ x: 196, t: "Tri-o-le (1)", f: 1 }, { x: 322, t: "2" }, { x: 416, t: "3" }, { x: 510, t: "4" }])}`;

  return `<div style="background:#fff;border:1.5px solid #e2e8f0;border-radius:16px;padding:6px;margin:8px auto;max-width:560px;"><svg viewBox="0 0 ${b} ${h}" style="width:100%;height:auto;display:block;"><line x1="24" y1="${y}" x2="${b - 24}" y2="${y}" stroke="#334155" stroke-width="2.2"/><image href="4_4.svg" x="52" y="${y - 22}" width="32" height="44" preserveAspectRatio="xMidYMid meet"/>${g}<line x1="${b - 34}" y1="${y - 22}" x2="${b - 34}" y2="${y + 22}" stroke="#0f172a" stroke-width="2"/><rect x="${b - 29}" y="${y - 22}" width="5.5" height="44" fill="#0f172a"/></svg></div>`;
}
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 50: Rhythmus-Meisterklasse
// =========================================================

function spieleKap50GrooveDemo(typ) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  if (typ === "synkope") {
    // 1 (Achtel) -> + (Viertel-Synkope betont) -> + (Achtel) -> 3 (Viertel) -> 4 (Viertel)
    klavierAudio.spieleMidi(60, 0.16, 0.45);
    setTimeout(() => klavierAudio.spieleMidi(76, 0.36, 0.9), 220);
    setTimeout(() => klavierAudio.spieleMidi(64, 0.16, 0.55), 660);
    setTimeout(() => klavierAudio.spieleMidi(67, 0.3, 0.65), 880);
    setTimeout(() => klavierAudio.spieleMidi(72, 0.35, 0.7), 1320);
  } else {
    // Tri-o-le (3 gleichmaessige Toene auf 1 Schlag) + da
    Array.of(67, 69, 71).forEach((m, i) => {
      setTimeout(() => klavierAudio.spieleMidi(m, 0.18, i === 0 ? 0.85 : 0.6), i * 160);
    });
    setTimeout(() => klavierAudio.spieleMidi(72, 0.35, 0.85), 520);
  }
}

const KAP50_INTROS = {
  1: {
    titel: "50.1 Synkopen & Off-Beats im Notenbild verstehen",
    icon: "🧭",
    farbe: "#b91c1c",
    text: "Während der <b>Off-Beat</b> genau auf die unbetonte Zählzeit <b>«+»</b> fällt, verschiebt eine <b>Synkope</b> den Schwerpunkt noch spannender: Ein Ton beginnt auf einer leichten Stelle (z. B. auf «+») und wird über den nächsten schweren Schlag hinweg gehalten oder mit einem Haltebogen verbunden!",
    merksatz: "💡 <b>Synkopen-Erkennungszeichen:</b> Eine lange Note (oder ein Haltebogen) startet auf einer <b>leichten Achtel («+»)</b> – genau dort sitzt der vorgezogene Akzent!",
    klangText: "🔊 Typischen Synkopen-Groove anhören",
    spieleFn: () => spieleKap50GrooveDemo("synkope")
  },
  2: {
    titel: "50.2 Gehör-Radar: Gerader Takt, Off-Beat oder Synkope?",
    icon: "👂",
    farbe: "#b91c1c",
    text: "Höre auf den ruhigen Grundschlag im Bass (1 – 2 – 3 – 4) und vergleiche ihn mit der Melodie oben: Sitzen die Schläge direkt auf 1–2–3–4 (<b>gerader Takt</b>), hüpfen sie dazwischen auf «+» (<b>Off-Beat</b>) oder ziehen sie den Schwerpunkt vor (<b>Synkope</b>)?",
    merksatz: "💡 <b>Hör-Trick:</b> Klopfe den ruhigen Puls <b>1 – 2 – 3 – 4</b> mit dem Fuss mit – so spürst du sofort, ob ein Ton vorgezogen wird!",
    klangText: "🔊 Synkopen-Beispiel vorhören",
    spieleFn: () => spieleKap50GrooveDemo("synkope")
  },
  3: {
    titel: "50.3 Live-Tap 1: Off-Beat- & Synkopen-Groove im Takt tappen",
    icon: "🔥",
    farbe: "#b91c1c",
    text: "Jetzt wird gegroovt! Halte innerlich den gleichmässigen 4/4-Puls fest und tippe (oder drücke die <b>Leertaste</b>) die vorgezogenen Akzente der <b>Synkopen</b> und <b>Off-Beats</b> punktgenau in der Zielzone mit!",
    merksatz: "💡 <b>Groove-Tipp:</b> Nicht schneller werden! Lass den Grundschlag ruhig weiterlaufen, während dein Finger auf «+» vorzieht.",
    klangText: "🔊 Groove-Startsignal anhören",
    spieleFn: () => spieleKap50GrooveDemo("synkope")
  },
  4: {
    titel: "50.4 Live-Tap 2: Königs-Mix (Synkopen, lo-li & Tri-o-le)",
    icon: "🦁",
    farbe: "#b91c1c",
    text: "Die Königsdisziplin der Rhythmik: Hier wechseln sich <b>Synkopen</b>, flinke <b>Achtel (lo-li)</b> und gleichmässige <b>Triolen (Tri-o-le)</b> direkt im Takt ab!",
    merksatz: "💡 <b>Wechsel-Trick:</b> <b>lo-li</b> = 2 Achtel pro Schlag • <b>Tri-o-le</b> (mit der kleinen «3») = 3 gleichmässige Töne pro Schlag!",
    klangText: "🔊 Tri-o-le + da vorhören",
    spieleFn: () => spieleKap50GrooveDemo("triole")
  },
  5: {
    titel: "50.5 Rhythmus-Meisterprüfung (Off-Beats, Synkopen & Triolen)",
    icon: "🏆",
    farbe: "#b91c1c",
    text: "Zeige jetzt dein ganzes Rhythmus-Können über <b>Off-Beats, Synkopen, Haltebögen und Triolen</b> im Notenbild und Gehör!",
    merksatz: "💡 <b>Meister-Motto:</b> Puls im Herzen halten, Synkopen knackig vorziehen und Triolen ganz gleichmässig zählen! 🥁",
    klangText: "🔊 Meister-Fanfare anhören",
    spieleFn: () => spieleKap50GrooveDemo("triole")
  }
};

function zeigeKap50Intro(nr, startFn) {
  const info = KAP50_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(50)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap50-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fef2f2; border:2px solid #fecaca; border-radius:14px; padding:12px 16px; font-size:14px; color:#7f1d1d; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap50-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap50-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap50-intro-start").onclick = () => startFn();
}

// 50.1 Synkopen & Off-Beats im Notenbild verstehen (+170 ⭐)
function starteKap50Notenbild(skipIntro = false) { if (!skipIntro) { zeigeKap50Intro(1, () => starteKap50Notenbild(true)); return; }
  const muster = {
    GERADE: Array.of({ beat: 0, akzent: true }, { beat: 1 }, { beat: 2, akzent: true }, { beat: 3 }),
    OFFBEAT: Array.of({ beat: 0.5, akzent: true }, { beat: 1.5, akzent: true }, { beat: 2.5, akzent: true }, { beat: 3.5, akzent: true }),
    SYNKOPE_HALBE: Array.of({ beat: 0 }, { beat: 0.5, akzent: true }, { beat: 1.5 }, { beat: 2 }),
    SYNKOPE_BOGEN: Array.of({ beat: 0 }, { beat: 0.5, akzent: true }, { beat: 1.5 }, { beat: 2 }),
    TRIOLE: Array.of({ beat: 0, akzent: true }, { beat: 1 / 3 }, { beat: 2 / 3 }, { beat: 1 }, { beat: 2 }, { beat: 3 })
  };

  const fragen = Array.of(
    { bild: "OFFBEAT", key: "OFFBEAT", frage: "1/8: Auf welchen Zählzeiten liegen die betonten Achtel beim Off-Beat?", opt: Array.of("Auf den «und»-Zeiten (1-und, 2-und, 3-und, 4-und)", "Nur auf Schlag 1", "Nur auf 1 und 3", "Auf gar keiner"), richtig: 0 },
    { bild: "SYNKOPE_HALBE", key: "SYNKOPE_HALBE", frage: "2/8: Warum ist die Viertelnote auf «1-und» eine Synkope?", opt: Array.of("Weil sie leise ist", "Weil der Schwerpunkt auf das unbetonte «und» vorgezogen wird und über Schlag 2 hält", "Weil sie eine Ganze ist", "Weil der Takt zu kurz ist"), richtig: 1 },
    { bild: "SYNKOPE_BOGEN", key: "SYNKOPE_BOGEN", frage: "3/8: Was bewirkt der rote Haltebogen vor Schlag 2?", opt: Array.of("Beide Noten werden zweimal angeschlagen", "Die Note auf 2 wird lauter", "Der Ton auf «1-und» klingt über den betonten Schlag 2 hinweg weiter", "Es entsteht eine Pause"), richtig: 2 },
    { bild: "TRIOLE", key: "TRIOLE", frage: "4/8: Wie viele gleichmäßige Noten passen bei der Triole (3) in eine Viertelzeit?", opt: Array.of("2 Noten", "4 Noten", "6 Noten", "3 gleichmäßige Noten («Tri-o-le»)"), richtig: 3 },
    { bild: "GERADE", key: "GERADE", frage: "5/8: Wo liegen im klassischen 4/4-Takt normalerweise die Schwerpunkte?", opt: Array.of("Auf Schlag 1 (Hauptbetonung) und Schlag 3 (Nebenbetonung)", "Auf 2-und und 4-und", "Nur auf Schlag 4", "Überall gleich"), richtig: 0 },
    { bild: "OFFBEAT", key: "OFFBEAT", frage: "6/8: Welches Zeichen steht beim Off-Beat auf 1, 2, 3 und 4?", opt: Array.of("Eine Ganze Note", "Eine Achtelpause", "Ein Violinschlüssel", "Eine Fermate"), richtig: 1 },
    { bild: "SYNKOPE_HALBE", key: "SYNKOPE_HALBE", frage: "7/8: Wie viele Viertel ergeben 1/8 + 1/4 + 1/8 + 1/2 zusammen?", opt: Array.of("3 Viertel", "5 Viertel", "Genau 4 Viertel (ein voller 4/4-Takt)", "2 Viertel"), richtig: 2 },
    { bild: "TRIOLE", key: "TRIOLE", frage: "8/8: Welche Sprechsilben passen zur Triole auf Schlag 1?", opt: Array.of("«Ta – a»", "«Ap-fel-ku-chen»", "«Lo – li»", "«Tri – o – le»"), richtig: 3 }
  );

  let idx = 0;
  window.spieleKap50_1Muster = (k) => spieleKap50Pattern(muster[k], 88, true);

  const zeigeMerkkarte = () => {
    stoppeKap50Klang();
    document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:left;border-top:6px solid #0f766e;"><div class="quiz-meta"><span>50.1 Merk-Kärtchen</span><span>Off-Beat, Synkope & Triole</span></div><h2 style="text-align:center;margin:8px 0;">🧭 Rhythmus-Geheimnisse im Notenbild</h2><div style="background:#f0fdfa;border:1px solid #5eead4;border-radius:12px;padding:10px;margin-bottom:8px;"><strong>1. Off-Beat (betontes «und»):</strong>${zeichneKap50Noten("OFFBEAT")}<button type="button" class="btn-ghost" onclick="spieleKap50_1Muster('OFFBEAT')">🥁 Off-Beat hören</button></div><div style="background:#fef2f2;border:1px solid #fca5a5;border-radius:12px;padding:10px;margin-bottom:8px;"><strong>2. Synkope (Variante A mit Viertel / Variante B mit Haltebogen vor Schlag 2):</strong>${zeichneKap50Noten("SYNKOPE_HALBE")}${zeichneKap50Noten("SYNKOPE_BOGEN")}<button type="button" class="btn-ghost" onclick="spieleKap50_1Muster('SYNKOPE_BOGEN')">🥁 Synkope hören</button></div><div style="background:#f5f3ff;border:1px solid #c4b5fd;border-radius:12px;padding:10px;margin-bottom:12px;"><strong>3. Triole («Tri-o-le» = 3 gleichmäßige Noten pro Viertel):</strong>${zeichneKap50Noten("TRIOLE")}<button type="button" class="btn-ghost" onclick="spieleKap50_1Muster('TRIOLE')">🥁 Triole hören</button></div><div style="text-align:center;"><button type="button" class="btn-primary" style="background:#0f766e;" onclick="starteKap50_1Quiz()">Notenbild-Quiz starten ▶</button></div></div>`;
  };

  const render = (fb = "") => {
    stoppeKap50Klang();
    if (idx >= fragen.length) { abschliessenSpiel("kap50_1", 170, "Rhythmus-Detektiv:in! 🧭🥁", "8 von 8! Off-Beats, Synkopen und Triolen erkennst du jetzt sofort!"); return; }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px;font-weight:800;text-align:center;" onclick="checkKap50_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center;"><div class="quiz-meta"><span>50.1 Synkopen & Off-Beats</span><span>Frage ${idx + 1} / ${fragen.length}</span></div><h2>${akt.frage}</h2>${zeichneKap50Noten(akt.bild)}<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:6px 0;"><button type="button" class="btn-ghost" onclick="spieleKap50_1Muster('${akt.key}')">🥁 Anhören</button><button type="button" class="btn-ghost" onclick="zeigeKap50_1Karte()">📖 Merk-Kärtchen</button></div><p class="quiz-hint" style="font-weight:700;min-height:24px;">${fb || "Schau aufs Notenbild und hör auf den Metronom-Klick!"}</p><div class="answer-grid" style="grid-template-columns:1fr;margin-top:8px;">${btns}</div></div>`;
  };

  window.zeigeKap50_1Karte = zeigeMerkkarte;
  window.starteKap50_1Quiz = () => { render(); setTimeout(() => spieleKap50Pattern(muster[fragen[idx].key], 88, true), 250); };
  window.checkKap50_1 = (i) => {
    stoppeKap50Klang();
    if (i === fragen[idx].richtig) { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8); idx++; render("Volltreffer! 🥁✅"); if (idx < fragen.length) setTimeout(() => spieleKap50Pattern(muster[fragen[idx].key], 88, true), 350); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Schau kurz ins Merk-Kärtchen! ❌"); }
  };
  zeigeMerkkarte();
}
// 50.2 Gehör-Radar: Gerader Takt, Off-Beat, Synkope oder Triole? (+180 ⭐)
function starteKap50Gehoer() {
  const muster = {
    GERADE: Array.of({ beat: 0, akzent: true }, { beat: 1 }, { beat: 2, akzent: true }, { beat: 3 }),
    OFFBEAT: Array.of({ beat: 0.5, akzent: true }, { beat: 1.5, akzent: true }, { beat: 2.5, akzent: true }, { beat: 3.5, akzent: true }),
    SYNKOPE: Array.of({ beat: 0 }, { beat: 0.5, akzent: true }, { beat: 1.5 }, { beat: 2 }),
    TRIOLE: Array.of({ beat: 0, akzent: true }, { beat: 1 / 3 }, { beat: 2 / 3 }, { beat: 1 }, { beat: 2 }, { beat: 3 })
  };

  const aufgaben = Array.of(
    { key: "GERADE", titel: "Hör-Runde 1/8: Welches Groove-Gefühl hörst du zum Metronom-Klick?", richtig: 0 },
    { key: "OFFBEAT", titel: "Hör-Runde 2/8: Der Schlag hüpft immer genau zwischen die Klicks!", richtig: 1 },
    { key: "SYNKOPE", titel: "Hör-Runde 3/8: Der Schwerpunkt wird auf «1-und» vorgezogen!", richtig: 2 },
    { key: "TRIOLE", titel: "Hör-Runde 4/8: Drei schnelle, gleichmäßige Schläge auf Schlag 1!", richtig: 3 },
    { key: "OFFBEAT", titel: "Hör-Runde 5/8: Reggae-Feeling – alle Schläge sitzen auf dem «und»!", richtig: 1 },
    { key: "SYNKOPE", titel: "Hör-Runde 6/8: Vorgezogene Betonung über Schlag 2 hinweg!", richtig: 2 },
    { key: "GERADE", titel: "Hör-Runde 7/8: Jeder Schlag landet exakt zusammen mit dem Metronom!", richtig: 0 },
    { key: "TRIOLE", titel: "Hör-Runde 8/8: «Tri-o-le» gefolgt von drei geraden Vierteln!", richtig: 3 }
  );

  const optionen = Array.of("Gerader 4/4-Takt (auf 1, 2, 3, 4)", "Off-Beat (immer auf «und»)", "Synkope (vorgezogener Schwerpunkt)", "Triole («Tri-o-le» auf Schlag 1)");
  let idx = 0;
  window.spieleKap50_2Hoeren = () => spieleKap50Pattern(muster[aufgaben[idx].key], 86, true);

  const render = (fb = "") => {
    stoppeKap50Klang();
    if (idx >= aufgaben.length) { abschliessenSpiel("kap50_2", 180, "Rhythmus-Ohr! 👂🥁", "8 von 8! Dein Gehör unterscheidet Off-Beats, Synkopen und Triolen blitzschnell!"); return; }
    const akt = aufgaben[idx];
    const btns = optionen.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px;font-weight:800;text-align:center;" onclick="checkKap50_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center;"><div class="quiz-meta"><span>50.2 Gehör-Radar</span><span>Runde ${idx + 1} / ${aufgaben.length}</span></div><div style="font-size:40px;margin:6px 0;">👂🥁</div><h2>${akt.titel}</h2><div style="display:flex;justify-content:center;gap:8px;margin:8px 0;"><button type="button" class="btn-primary" style="background:#0f766e;" onclick="spieleKap50_2Hoeren()">🔊 Groove + Klick anhören</button><button type="button" class="btn-ghost" onclick="stoppeKap50Klang()">⏹️ Stopp</button></div><p class="quiz-hint" style="font-weight:700;min-height:24px;">${fb || "Der hohe Klick zählt 1 – 2 – 3 – 4. Wo sitzt der Trommel-Groove?"}</p><div class="answer-grid" style="grid-template-columns:1fr;margin-top:8px;">${btns}</div></div>`;
  };

  window.checkKap50_2 = (i) => {
    stoppeKap50Klang();
    if (i === aufgaben[idx].richtig) { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8); idx++; render("Genau hingehört! 👂✅"); if (idx < aufgaben.length) setTimeout(() => spieleKap50_2Hoeren(), 350); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Hör noch einmal auf das Verhältnis zum Metronom-Klick! ❌"); }
  };

  render();
  setTimeout(() => spieleKap50_2Hoeren(), 300);
}
// Gemeinsame Live-Tap-Engine für 50.3 & 50.4
function starteKap50LiveTapRunden(config) {
  let idx = 0, istAktiv = false, startZeitMs = 0, erwarteteZeitenMs = [], getroffeneIndizes = new Set(), treffer = 0, daneben = 0, endTimer = null;

  const keyHandler = (e) => {
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat && typeof window.kap50TapDruecken === "function") window.kap50TapDruecken();
    }
  };

  const aufraeumen = () => {
    stoppeKap50Klang();
    if (endTimer) clearTimeout(endTimer);
    endTimer = null;
    istAktiv = false;
    document.removeEventListener("keydown", keyHandler, true);
  };

  const render = (fb = "") => {
    aufraeumen();
    if (idx >= config.runden.length) {
      abschliessenSpiel(config.id, config.punkte, config.titelEnde, config.textEnde);
      return;
    }
    const runde = config.runden[idx];
    const zaehlLeiste = Array.of("1", "und", "2", "und", "3", "und", "4", "und").map((z, i) => {
      const istTap = runde.beats.some((b) => Math.abs(b - i * 0.5) < 0.08);
      return `<div id="kap50_raster_${i}" style="flex:1;min-width:34px;padding:6px 2px;border-radius:8px;border:2px solid ${istTap ? "#0f766e" : "#e2e8f0"};background:${istTap ? "#ccfbf1" : "#f8fafc"};color:${istTap ? "#0f766e" : "#94a3b8"};font-size:12px;font-weight:900;"><div>${z}</div><div style="font-size:10px;margin-top:2px;">${istTap ? "🥁 TAP" : "·"}</div></div>`;
    }).join("");
    const badges = runde.silben.map((s, i) =>
      `<span id="kap50_silbe_${i}" style="display:inline-block;padding:8px 14px;margin:4px;border-radius:12px;background:#f0fdfa;border:2px solid #0f766e;color:#0f766e;font-weight:900;font-size:16px;">🥁 ${s}</span>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${config.kapitelLabel}</span><span>Runde ${idx + 1} / ${config.runden.length}</span></div>
        <h2>${runde.titel}</h2>
        <div style="background:#fef3c7;border:1.5px solid #f59e0b;border-radius:12px;padding:9px 12px;margin:6px auto;max-width:540px;font-size:14px;font-weight:800;color:#92400e;">🎯 ${runde.anleitung}</div>
        ${zeichneKap50Noten(runde.bild)}
        <div style="max-width:540px;margin:8px auto;"><div style="display:flex;gap:4px;justify-content:space-between;">${zaehlLeiste}</div></div>
        <div style="margin:6px 0;">${badges}</div>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:8px 0;">
          <button type="button" class="btn-ghost" onclick="kap50Vorhoeren()">🔊 Erst anhören (1–4 Vorzähler)</button>
          <button type="button" class="btn-primary" style="background:#0f766e;" onclick="kap50TapStarten()">▶ Einzählen & Live tappen!</button>
        </div>
        <button type="button" id="kap50_tap_pad" onpointerdown="kap50TapDruecken(event)" style="width:100%;max-width:420px;height:94px;margin:8px auto;border-radius:18px;border:3px solid #0f766e;background:#f0fdfa;color:#0f766e;font-size:21px;font-weight:900;cursor:pointer;touch-action:manipulation;">🥁 HIER TAPPEN (oder Leertaste)</button>
        <p id="kap50_tap_fb" class="quiz-hint" style="font-weight:800;min-height:26px;">${fb || "Tappe nur auf den grünen 🥁 TAP-Feldern!"}</p>
      </div>`;

    document.addEventListener("keydown", keyHandler, true);
  };

  const starteLauflicht = (vSek) => {
    for (let r = 0; r < 8; r++) {
      window._kap50Timer.push(setTimeout(() => {
        for (let k = 0; k < 8; k++) {
          const el = document.getElementById(`kap50_raster_${k}`);
          if (el) el.style.boxShadow = k === r ? "0 0 0 3px #f59e0b" : "none";
        }
      }, (4 + r * 0.5) * vSek * 1000));
    }
  };

  window.kap50Vorhoeren = () => {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    aufraeumen(); document.addEventListener("keydown", keyHandler, true);
    const runde = config.runden[idx], vSek = 60 / runde.bpm, fbEl = document.getElementById("kap50_tap_fb");
    for (let b = 0; b < 8; b++) {
      window._kap50Timer.push(setTimeout(() => {
        spieleKap50Schlag("metronom", b % 4 === 0);
        if (b < 4 && fbEl) fbEl.textContent = `Vorzähler: ${b + 1} ...`;
        if (b === 4 && fbEl) fbEl.textContent = "👂 Hör zu – so klingen die grünen 🥁 TAP-Schläge!";
      }, b * vSek * 1000));
    }
    starteLauflicht(vSek);
    runde.beats.forEach((beat, i) => {
      window._kap50Timer.push(setTimeout(() => {
        spieleKap50Schlag("note", i === 0);
        const el = document.getElementById(`kap50_silbe_${i}`);
        if (el) { el.style.background = "#fef08a"; el.style.borderColor = "#eab308"; }
      }, (4 + beat) * vSek * 1000));
    });
  };

  window.kap50TapStarten = () => {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    aufraeumen(); document.addEventListener("keydown", keyHandler, true);
    const runde = config.runden[idx], vSek = 60 / runde.bpm, fbEl = document.getElementById("kap50_tap_fb");
    startZeitMs = performance.now() + 4 * vSek * 1000;
    erwarteteZeitenMs = runde.beats.map((b) => startZeitMs + b * vSek * 1000);
    getroffeneIndizes = new Set(); treffer = 0; daneben = 0; istAktiv = true;
    for (let b = 0; b < 8; b++) {
      window._kap50Timer.push(setTimeout(() => {
        spieleKap50Schlag("metronom", b % 4 === 0);
        if (b < 4 && fbEl) fbEl.textContent = `Vorzähler: ${b + 1} ...`;
        if (b === 4 && fbEl) fbEl.textContent = "🔥 JETZT DIE GRÜNEN 🥁 TAP-FELDER TAPPEN!";
      }, b * vSek * 1000));
    }
    starteLauflicht(vSek);
    endTimer = setTimeout(() => {
      istAktiv = false;
      if (treffer >= Math.max(2, runde.beats.length - 1) && daneben <= 2) {
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
        idx++; render(`Super Groove! (${treffer}/${runde.beats.length} im Takt) 🎉`);
      } else {
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
        render(`Knapp (${treffer}/${runde.beats.length}) – versuch es gleich nochmal! 🥁`);
      }
    }, 8.3 * vSek * 1000);
  };

  window.kap50TapDruecken = (ev) => {
    if (ev && ev.preventDefault) ev.preventDefault();
    spieleKap50Schlag("note", true);
    const pad = document.getElementById("kap50_tap_pad");
    if (pad) { pad.style.background = "#99f6e4"; setTimeout(() => { if (pad) pad.style.background = "#f0fdfa"; }, 90); }
    if (!istAktiv) return;
    const jetzt = performance.now(); let besterIdx = -1, besteDiff = Infinity;
    erwarteteZeitenMs.forEach((ziel, i) => {
      if (!getroffeneIndizes.has(i)) {
        const diff = Math.abs(jetzt - ziel);
        if (diff <= 220 && diff < besteDiff) { besteDiff = diff; besterIdx = i; }
      }
    });
    if (besterIdx !== -1) {
      getroffeneIndizes.add(besterIdx); treffer++;
      const el = document.getElementById(`kap50_silbe_${besterIdx}`);
      if (el) { el.style.background = "#bbf7d0"; el.style.borderColor = "#16a34a"; el.style.color = "#14532d"; }
    } else if (jetzt >= startZeitMs - 250) {
      daneben++;
    }
  };
  render();
}
function starteKap50LiveTap1(skipIntro = false) { if (!skipIntro) { zeigeKap50Intro(3, () => starteKap50LiveTap1(true)); return; }
  starteKap50LiveTapRunden({
    id: "kap50_3", kapitelLabel: "50.3 Live-Tap 1: Off-Beat & Synkope", punkte: 190, titelEnde: "Groove-Maschine! 🔥🥁", textEnde: "Alle 5 Grooves exakt auf den Punkt getappt!",
    runden: Array.of(
      { titel: "Groove 1: Gerader Warm-up (4 Taps)", anleitung: "Tappe 4-mal zusammen mit dem Metronom auf 1, 2, 3 und 4!", bild: "GERADE", bpm: 82, beats: Array.of(0, 1, 2, 3), silben: Array.of("1", "2", "3", "4") },
      { titel: "Groove 2: Off-Beat (4 Taps auf «und»)", anleitung: "Lass 1, 2, 3, 4 frei – tappe 4-mal genau dazwischen auf jedes «und»!", bild: "OFFBEAT", bpm: 78, beats: Array.of(0.5, 1.5, 2.5, 3.5), silben: Array.of("1-und", "2-und", "3-und", "4-und") },
      { titel: "Groove 3: Synkope (4 Taps)", anleitung: "Tappe «1», dann «1-und» (hält über 2!), «2-und» und «3»!", bild: "SYNKOPE_HALBE", bpm: 78, beats: Array.of(0, 0.5, 1.5, 2), silben: Array.of("1", "1-und (lang)", "2-und", "3 (–4)") },
      { titel: "Groove 4: Haltebogen-Synkope vor Schlag 2 (4 Taps)", anleitung: "Tappe «1» und «1-und» (Bogen hält über 2!), danach «2-und» und «3»!", bild: "SYNKOPE_BOGEN", bpm: 76, beats: Array.of(0, 0.5, 1.5, 2), silben: Array.of("1", "1-und ⌒ (2)", "2-und", "3 (–4)") },
      { titel: "Groove 5: Off-Beat-Finale (4 Taps)", anleitung: "Noch einmal alle 4 Off-Beats auf «1-und», «2-und», «3-und» und «4-und»!", bild: "OFFBEAT", bpm: 86, beats: Array.of(0.5, 1.5, 2.5, 3.5), silben: Array.of("1-und", "2-und", "3-und", "4-und") }
    )
  });
}

function starteKap50LiveTap2(skipIntro = false) { if (!skipIntro) { zeigeKap50Intro(4, () => starteKap50LiveTap2(true)); return; }
  starteKap50LiveTapRunden({
    id: "kap50_4", kapitelLabel: "50.4 Live-Tap 2: Königs-Mix", punkte: 200, titelEnde: "Rhythmus-König:in! 👑🦁", textEnde: "Triolen, Achtel und Synkopen fehlerfrei kombiniert!",
    runden: Array.of(
      { titel: "Mix 1: Triole auf Schlag 1 (6 Taps)", anleitung: "Tappe 3 schnelle Schläge «Tri-o-le» auf 1, danach 2, 3 und 4!", bild: "TRIOLE", bpm: 76, beats: Array.of(0, 1 / 3, 2 / 3, 1, 2, 3), silben: Array.of("Tri-", "o-", "le", "2", "3", "4") },
      { titel: "Mix 2: Achtel «lo-li» + Synkope (4 Taps)", anleitung: "Tappe «lo-» (1), «li» (1-und, hält über 2!), «2-und» und «3»!", bild: "SYNKOPE_HALBE", bpm: 78, beats: Array.of(0, 0.5, 1.5, 2), silben: Array.of("lo-", "li (lang)", "2-und", "3 (–4)") },
      { titel: "Mix 3: Triole + Off-Beat (6 Taps)", anleitung: "«Tri-o-le» auf 1, «2» auf Schlag 2, danach «3-und» und «4-und»!", bild: "TRIOLE_OFFBEAT", bpm: 76, beats: Array.of(0, 1 / 3, 2 / 3, 1, 2.5, 3.5), silben: Array.of("Tri-", "o-", "le", "2", "3-und", "4-und") },
      { titel: "Mix 4: Synkope + Triole auf Schlag 4 (7 Taps)", anleitung: "Erst «1», «1-und», «2-und», «3» und auf Schlag 4 «Tri-o-le»!", bild: "SYNKOPE_TRIOLE4", bpm: 74, beats: Array.of(0, 0.5, 1.5, 2, 3, 3 + 1 / 3, 3 + 2 / 3), silben: Array.of("1", "1-und", "2-und", "3", "Tri-", "o-", "le") },
      { titel: "Mix 5: Königs-Finale (7 Taps)", anleitung: "«Tri-o-le» auf 1, dann «2», «2-und» (Synkope), «3-und» und «4»!", bild: "TRIOLE_SYNKOPE", bpm: 78, beats: Array.of(0, 1 / 3, 2 / 3, 1, 1.5, 2.5, 3), silben: Array.of("Tri-", "o-", "le", "2", "2-und", "3-und", "4") }
    )
  });
}

// 50.5 Rhythmus-Meisterprüfung – 10 Fragen (+240 ⭐)
function starteKap50Pruefung(skipIntro = false) { if (!skipIntro) { zeigeKap50Intro(5, () => starteKap50Pruefung(true)); return; } 
  const muster = {
    GERADE: Array.of({ beat: 0, akzent: true }, { beat: 1 }, { beat: 2, akzent: true }, { beat: 3 }),
    OFFBEAT: Array.of({ beat: 0.5, akzent: true }, { beat: 1.5, akzent: true }, { beat: 2.5, akzent: true }, { beat: 3.5, akzent: true }),
    SYNKOPE_HALBE: Array.of({ beat: 0 }, { beat: 0.5, akzent: true }, { beat: 1.5 }, { beat: 2 }),
    SYNKOPE_BOGEN: Array.of({ beat: 0 }, { beat: 0.5, akzent: true }, { beat: 1.5 }, { beat: 2 }),
    TRIOLE: Array.of({ beat: 0, akzent: true }, { beat: 1 / 3 }, { beat: 2 / 3 }, { beat: 1 }, { beat: 2 }, { beat: 3 })
  };

  const fragen = Array.of(
    { bild: "OFFBEAT", key: "OFFBEAT", frage: "1/10: Wo sitzen bei einem Off-Beat die betonten Schläge?", opt: Array.of("Auf den unbetonten «und»-Zeiten zwischen den Grundschlägen", "Immer auf Schlag 1", "Nur am Taktende", "Gar nicht"), richtig: 0 },
    { bild: "SYNKOPE_HALBE", key: "SYNKOPE_HALBE", frage: "2/10: Was ist das Merkmal einer Synkope?", opt: Array.of("Eine lange Generalpause", "Ein vorgezogener Schwerpunkt auf unbetonter Zählzeit, der über den nächsten Schlag hält", "Doppeltes Tempo", "Ein 3/4-Takt"), richtig: 1 },
    { bild: "TRIOLE", key: "TRIOLE", frage: "3/10: Woran erkennst du eine Triole im Notenbild?", opt: Array.of("An einem Punkt hinter der Note", "An einem Doppelstrich", "An der kleinen Ziffer «3» über oder unter drei verbundenen Noten", "An einem Kreuz"), richtig: 2 },
    { bild: "TRIOLE", key: "TRIOLE", frage: "4/10: Wie lange dauern drei Achtel-Triolen zusammen?", opt: Array.of("Drei Viertel", "Eine Ganze", "Zwei Viertel", "Genau eine Viertelnote"), richtig: 3 },
    { bild: "SYNKOPE_BOGEN", key: "SYNKOPE_BOGEN", frage: "5/10: Wie entsteht im Notenbild oben die Synkope vor Schlag 2?", opt: Array.of("Durch einen Haltebogen von «1-und» auf Schlag 2", "Durch eine Fermate", "Durch drei Pausen", "Durch ein Ritardando"), richtig: 0 },
    { bild: "OFFBEAT", key: "OFFBEAT", frage: "6/10: Welche Musikrichtung lebt besonders stark vom Off-Beat?", opt: Array.of("Ein langsamer Choral", "Reggae & Ska", "Ein Wiegenlied", "Ein Trauermarsch"), richtig: 1 },
    { bild: "GERADE", key: "GERADE", frage: "7/10: Welche Zählzeit trägt im 4/4-Takt ohne Synkope den stärksten Schwerpunkt?", opt: Array.of("Schlag 2", "Schlag 4", "Schlag 1", "2-und"), richtig: 2 },
    { bild: "SYNKOPE_HALBE", key: "SYNKOPE_HALBE", frage: "8/10: Wie zählt man 1/8 + 1/4 + 1/8 + 1/2 im 4/4-Takt?", opt: Array.of("1 – 2 – 3 – 4", "Tri-o-le – 2 – 3 – 4", "1 – 2 – 3-und – 4", "1 – 1-und (2) – 2-und – 3 – 4"), richtig: 3 },
    { bild: "TRIOLE", key: "TRIOLE", frage: "9/10: Wie unterscheidet sich «Tri-o-le» von zwei normalen Achteln («lo-li»)?", opt: Array.of("Drei gleichmäßige Schläge statt zwei gleichmäßiger Schläge pro Viertel", "Die Triole ist dreimal so langsam", "Bei «lo-li» gibt es drei Töne", "Kein Unterschied"), richtig: 0 },
    { bild: "SYNKOPE_BOGEN", key: "SYNKOPE_BOGEN", frage: "10/10: Wird die zweite Note unter einem Haltebogen neu angeschlagen?", opt: Array.of("Ja, besonders laut", "Nein – ihre Dauer wird einfach an die erste Note angehängt", "Ja, als Triole", "Nur beim Klavier"), richtig: 1 }
  );

  let idx = 0, fehler = 0;
  window.spieleKap50_5Muster = (k) => spieleKap50Pattern(muster[k], 86, true);

  const render = (fb = "") => {
    stoppeKap50Klang();
    if (idx >= fragen.length) { abschliessenSpiel("kap50_5", 240, "Rhythmus-Meister:in! 🏆🥁", `10 von 10 geschafft (${fehler === 0 ? "völlig fehlerfrei!" : `${fehler} kleine Ausrutscher`})!`); return; }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px;font-weight:800;text-align:center;" onclick="checkKap50_5(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center;border-top:6px solid #0f766e;"><div class="quiz-meta"><span>50.5 Rhythmus-Meisterprüfung</span><span>Aufgabe ${idx + 1} / ${fragen.length}</span></div><h2>${akt.frage}</h2>${zeichneKap50Noten(akt.bild)}<div style="display:flex;justify-content:center;gap:8px;margin:6px 0;"><button type="button" class="btn-ghost" onclick="spieleKap50_5Muster('${akt.key}')">🥁 Hörbeispiel + Metronom</button><button type="button" class="btn-ghost" onclick="stoppeKap50Klang()">⏹️ Stopp</button></div><p class="quiz-hint" style="font-weight:700;min-height:24px;">${fb || "Schau genau hin und hör auf den Puls!"}</p><div class="answer-grid" style="grid-template-columns:1fr;margin-top:8px;">${btns}</div></div>`;
  };

  window.checkKap50_5 = (i) => {
    stoppeKap50Klang();
    if (i === fragen[idx].richtig) { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8); idx++; render("Meisterhaft gelöst! 🏆✅"); if (idx < fragen.length) setTimeout(() => spieleKap50Pattern(muster[fragen[idx].key], 86, true), 350); }
    else { fehler++; if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Noch nicht ganz – überleg noch einmal genau! ❌"); }
  };
  render();
  setTimeout(() => spieleKap50Pattern(muster[fragen[idx].key], 86, true), 300);
}

window.starteKap50Theorie = starteKap50Notenbild;
window.starteKap50Hoeren = starteKap50Gehoer;
window.starteKap50Tap1 = starteKap50LiveTap1;
window.starteKap50Tap2 = starteKap50LiveTap2;
window.starteKap50Finale = starteKap50Pruefung;
