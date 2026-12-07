// =========================================================
// KAPITEL 49: Tempo-, Vortrags- & Spielanweisungen
// =========================================================

window._kap49Timer = [];

function stoppeKap49Klang() {
  if (Array.isArray(window._kap49Timer)) {
    window._kap49Timer.forEach((id) => clearTimeout(id));
  }
  window._kap49Timer = [];
}

function spieleKap49Klang(sequenzOderKey) {
  stoppeKap49Klang();
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  const sequenz = typeof sequenzOderKey === "string" ? MELODIE49[sequenzOderKey] : sequenzOderKey;
  if (!Array.isArray(sequenz)) return;

  let zeit = 0;
  sequenz.forEach((schritt) => {
    const toene = Array.isArray(schritt) ? schritt : schritt.n;
    const dauer = Array.isArray(schritt) ? 0.40 : (schritt.d || 0.42);
    const pause = Array.isArray(schritt) ? 0.36 : (schritt.p || dauer);
    const timerId = setTimeout(() => {
      toene.forEach((m, stimmeIdx) => {
        const lautstaerke = stimmeIdx === 0 ? 0.66 : 0.52;
        klavierAudio.spieleMidi(m, dauer, lautstaerke);
      });
    }, zeit * 1000);
    window._kap49Timer.push(timerId);
    zeit += pause;
  });
}

const MELODIE49 = {
  ADAGIO: Array.of(
    { n: Array.of(48, 60), d: 0.72, p: 0.78 },
    { n: Array.of(64),     d: 0.72, p: 0.78 },
    { n: Array.of(67),     d: 0.72, p: 0.78 },
    { n: Array.of(64),     d: 0.72, p: 0.78 },
    { n: Array.of(48, 60), d: 1.15, p: 1.25 }
  ),
  ANDANTE: Array.of(
    { n: Array.of(48, 60), d: 0.44, p: 0.48 },
    { n: Array.of(62),     d: 0.44, p: 0.48 },
    { n: Array.of(64),     d: 0.44, p: 0.48 },
    { n: Array.of(65),     d: 0.44, p: 0.48 },
    { n: Array.of(48, 67), d: 0.85, p: 0.95 }
  ),
  ALLEGRO: Array.of(
    { n: Array.of(48, 60), d: 0.22, p: 0.24 },
    { n: Array.of(64),     d: 0.22, p: 0.24 },
    { n: Array.of(67),     d: 0.22, p: 0.24 },
    { n: Array.of(72),     d: 0.22, p: 0.24 },
    { n: Array.of(67),     d: 0.22, p: 0.24 },
    { n: Array.of(64),     d: 0.22, p: 0.24 },
    { n: Array.of(48, 60), d: 0.65, p: 0.75 }
  ),
  PRESTO: Array.of(
    { n: Array.of(48, 60), d: 0.13, p: 0.14 },
    { n: Array.of(62),     d: 0.13, p: 0.14 },
    { n: Array.of(64),     d: 0.13, p: 0.14 },
    { n: Array.of(65),     d: 0.13, p: 0.14 },
    { n: Array.of(67),     d: 0.13, p: 0.14 },
    { n: Array.of(69),     d: 0.13, p: 0.14 },
    { n: Array.of(71),     d: 0.13, p: 0.14 },
    { n: Array.of(48, 72), d: 0.55, p: 0.65 }
  ),
  RITARDANDO: Array.of(
    { n: Array.of(67),     d: 0.20, p: 0.22 },
    { n: Array.of(65),     d: 0.26, p: 0.28 },
    { n: Array.of(64),     d: 0.36, p: 0.40 },
    { n: Array.of(62),     d: 0.52, p: 0.58 },
    { n: Array.of(48, 60), d: 1.15, p: 1.25 }
  ),
  ACCELERANDO: Array.of(
    { n: Array.of(60),     d: 0.55, p: 0.60 },
    { n: Array.of(62),     d: 0.42, p: 0.45 },
    { n: Array.of(64),     d: 0.30, p: 0.32 },
    { n: Array.of(65),     d: 0.20, p: 0.22 },
    { n: Array.of(48, 67), d: 0.75, p: 0.85 }
  ),
  FERMATE: Array.of(
    { n: Array.of(48, 60), d: 0.30, p: 0.32 },
    { n: Array.of(64),     d: 0.30, p: 0.32 },
    { n: Array.of(55, 67), d: 1.55, p: 1.70 },
    { n: Array.of(64),     d: 0.30, p: 0.32 },
    { n: Array.of(48, 60), d: 0.80, p: 0.90 }
  ),
  WIEDERHOLUNG: Array.of(
    // Takt 1 (1. Mal): c' - e' - g' - e'
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.58 },
    // Takt 1 (Wiederholung wegen :||): c' - e' - g' - e'
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.58 },
    // Takt 2 (danach weiter bis zum Schluss): f' - d' - c' (Halbe)
    { n: Array.of(65), d: 0.48, p: 0.52 },
    { n: Array.of(62), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 1.05, p: 1.15 }
  ),
  KLAMMERN: Array.of(
    // 1. Durchgang: c' - e' - g' - e' | Klammer 1: f' - e' - d' - d'
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(65), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(62), d: 0.48, p: 0.52 },
    { n: Array.of(62), d: 0.48, p: 0.62 },
    // 2. Durchgang: c' - e' - g' - e' | Klammer 2: f' - d' - c' (Halbe)
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(65), d: 0.48, p: 0.52 },
    { n: Array.of(62), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 1.05, p: 1.15 }
  ),
  DC_FINE: Array.of(
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 0.52, p: 0.62 },
    { n: Array.of(65), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(69), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.52, p: 0.68 },
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 1.05, p: 1.15 }
  ),
  SEGNO_CODA: Array.of(
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 0.52, p: 0.62 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(69), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.52, p: 0.68 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(69), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.52, p: 0.62 },
    { n: Array.of(65), d: 0.48, p: 0.52 },
    { n: Array.of(62), d: 0.48, p: 0.52 },
    { n: Array.of(60), d: 1.05, p: 1.15 }
  )
};



function zeichneKap49Noten(typ) {
  const breite = 640;
  const zweizeilig = typ === "SEGNO" || typ === "CODA";
  const hoehe = zweizeilig ? 330 : 182;
  const linienAbstand = 18;
  const yFuerStufe = (stufe, mitteY = 98) => mitteY + (4 - stufe) * (linienAbstand / 2);

  const zeileLinien = (mitteY) => Array.of(0, 2, 4, 6, 8).map((stufe) => {
    const y = yFuerStufe(stufe, mitteY);
    return `<line x1="18" y1="${y}" x2="${breite - 18}" y2="${y}" stroke="#475569" stroke-width="1.8" />`;
  }).join("");

  const note = (x, stufe, halb = false, mitteY = 98) => {
    const y = yFuerStufe(stufe, mitteY);
    const hilfslinie = stufe <= -2
      ? `<line x1="${x - 15}" y1="${yFuerStufe(-2, mitteY)}" x2="${x + 15}" y2="${yFuerStufe(-2, mitteY)}" stroke="#1e293b" stroke-width="2" />`
      : "";
    const kopf = halb
      ? `<ellipse cx="${x}" cy="${y}" rx="10" ry="7.4" transform="rotate(-14 ${x} ${y})" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />`
      : `<ellipse cx="${x}" cy="${y}" rx="10" ry="7.4" transform="rotate(-14 ${x} ${y})" fill="#0f172a" />`;
    const hals = stufe <= 4
      ? `<line x1="${x + 9}" y1="${y}" x2="${x + 9}" y2="${y - 36}" stroke="#0f172a" stroke-width="2.2" />`
      : `<line x1="${x - 9}" y1="${y}" x2="${x - 9}" y2="${y + 36}" stroke="#0f172a" stroke-width="2.2" />`;
    return `${hilfslinie}${kopf}${hals}`;
  };

  const taktstrich = (x, mitteY = 98) =>
    `<line x1="${x}" y1="${yFuerStufe(8, mitteY)}" x2="${x}" y2="${yFuerStufe(0, mitteY)}" stroke="#334155" stroke-width="2" />`;

  const wdhLinks = (x) => `
    <rect x="${x}" y="${yFuerStufe(8)}" width="5" height="${linienAbstand * 4}" fill="#0f172a" />
    <line x1="${x + 9}" y1="${yFuerStufe(8)}" x2="${x + 9}" y2="${yFuerStufe(0)}" stroke="#0f172a" stroke-width="2" />
    <circle cx="${x + 16}" cy="${yFuerStufe(5)}" r="3" fill="#0f172a" />
    <circle cx="${x + 16}" cy="${yFuerStufe(3)}" r="3" fill="#0f172a" />
  `;

  const wdhRechts = (x) => `
    <circle cx="${x}" cy="${yFuerStufe(5)}" r="3" fill="#0f172a" />
    <circle cx="${x}" cy="${yFuerStufe(3)}" r="3" fill="#0f172a" />
    <line x1="${x + 7}" y1="${yFuerStufe(8)}" x2="${x + 7}" y2="${yFuerStufe(0)}" stroke="#0f172a" stroke-width="2" />
    <rect x="${x + 11}" y="${yFuerStufe(8)}" width="5" height="${linienAbstand * 4}" fill="#0f172a" />
  `;

  const schlussStrich = (x, mitteY = 98) => `
    <line x1="${x}" y1="${yFuerStufe(8, mitteY)}" x2="${x}" y2="${yFuerStufe(0, mitteY)}" stroke="#0f172a" stroke-width="2" />
    <rect x="${x + 5}" y="${yFuerStufe(8, mitteY)}" width="5.5" height="${linienAbstand * 4}" fill="#0f172a" />
  `;

  const codaSvg = (x, y) => `
    <g transform="translate(${x}, ${y})">
      <circle cx="0" cy="0" r="10" fill="none" stroke="#0d9488" stroke-width="2.4" />
      <line x1="0" y1="-14" x2="0" y2="14" stroke="#0d9488" stroke-width="2.4" />
      <line x1="-14" y1="0" x2="14" y2="0" stroke="#0d9488" stroke-width="2.4" />
    </g>
  `;

  const vierViertel = (mitteY = 98) => `
    <image href="4_4.svg" x="80" y="${yFuerStufe(6, mitteY)}" width="30" height="${linienAbstand * 2}" preserveAspectRatio="xMidYMid meet" />
  `;

  let inhalt = "";
  if (typ === "KLAMMERN") {
    inhalt = `
      ${vierViertel()} ${wdhLinks(120)}
      ${note(154, -2)} ${note(188, 0)} ${note(222, 2)} ${note(256, 0)} ${taktstrich(280)}
      <polyline points="284,36 284,18 448,18 448,36" fill="none" stroke="#b45309" stroke-width="2.5" />
      <text x="292" y="34" font-size="15" font-weight="900" fill="#b45309">1.</text>
      ${note(308, 1)} ${note(342, 0)} ${note(376, -1)} ${note(410, -1)} ${wdhRechts(432)}
      <polyline points="454,36 454,18 612,18 612,36" fill="none" stroke="#15803d" stroke-width="2.5" />
      <text x="462" y="34" font-size="15" font-weight="900" fill="#15803d">2.</text>
      ${note(486, 1)} ${note(524, -1)} ${note(570, -2, true)} ${schlussStrich(610)}
    `;
  } else if (typ === "WDH") {
    inhalt = `
      ${vierViertel()} ${wdhLinks(120)}
      ${note(168, -2)} ${note(222, 0)} ${note(276, 2)} ${note(330, 0)} ${wdhRechts(374)}
      ${note(434, 1)} ${note(490, -1)} ${note(552, -2, true)} ${schlussStrich(610)}
    `;
  } else if (typ === "DC_FINE") {
    inhalt = `
      ${vierViertel()}
      ${note(140, -2)} ${note(190, 0)} ${note(240, 2)} ${note(290, -2)}
      <line x1="320" y1="${yFuerStufe(8)}" x2="320" y2="${yFuerStufe(0)}" stroke="#0f172a" stroke-width="2.2" />
      <line x1="326" y1="${yFuerStufe(8)}" x2="326" y2="${yFuerStufe(0)}" stroke="#0f172a" stroke-width="2.2" />
      <text x="323" y="32" text-anchor="middle" font-size="15" font-weight="900" fill="#b91c1c">Fine</text>
      ${note(366, 1)} ${note(422, 2)} ${note(478, 3)} ${note(534, 2)}
      <text x="608" y="32" text-anchor="end" font-size="15" font-weight="900" fill="#1d4ed8">D.C. al Fine</text>
      ${schlussStrich(610)}
    `;
  } else if (zweizeilig) {
    const z2 = 248;
    const takt2StartX = 338;
    inhalt = `
      ${vierViertel(98)}
      ${note(142, -2, false, 98)} ${note(192, 0, false, 98)} ${note(242, 2, false, 98)} ${note(292, -2, false, 98)}
      ${taktstrich(takt2StartX, 98)}
      <image href="segno.svg" x="${takt2StartX - 14}" y="12" width="28" height="36" preserveAspectRatio="xMidYMid meet" />
      ${note(372, 0, false, 98)} ${note(424, 2, false, 98)} ${note(476, 3, false, 98)} ${note(528, 2, false, 98)}
      <text x="612" y="32" text-anchor="end" font-size="15" font-weight="900" fill="#7c3aed">D.S. al Coda</text>
      ${taktstrich(614, 98)}

      ${zeileLinien(z2)}
      <image href="violin.svg" x="20" y="${z2 - 73}" width="66" height="148" preserveAspectRatio="xMidYMid meet" />
      ${codaSvg(114, z2 - 68)}
      <text x="134" y="${z2 - 62}" font-size="17" font-weight="900" fill="#0d9488">Coda</text>
      ${note(152, 1, false, z2)} ${note(226, -1, false, z2)} ${note(320, -2, true, z2)}
      ${schlussStrich(610, z2)}
    `;
  } else {
    inhalt = `
      ${vierViertel()} ${note(155, -2)} ${note(235, 0)} ${note(315, 2)} ${note(395, 1)}
      ${note(495, -2, true)} ${schlussStrich(606)}
    `;
  }

  return `
    <div style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:16px; padding:6px; margin:8px auto; max-width:560px;">
      <svg viewBox="0 0 ${breite} ${hoehe}" style="width:100%; height:auto; display:block;">
        ${zeileLinien(98)}
        <image href="violin.svg" x="20" y="25" width="66" height="148" preserveAspectRatio="xMidYMid meet" />
        ${inhalt}
      </svg>
    </div>`;
}
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 49: Tempo-, Vortrags- & Spielanweisungen
// =========================================================

function spieleKap49TempoDemo(abstandMs) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  const toene = Array.of(60, 62, 64, 65, 67);
  toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.25, 0.72), i * abstandMs));
}

const KAP49_INTROS = {
  1: {
    titel: "49.1 Tempo-Tacho: Adagio, Andante, Moderato, Allegro & Presto",
    icon: "🏎️",
    farbe: "#92400e",
    text: "Italienische Tempo-Wörter ganz links über den Noten zeigen dir, wie schnell ein Stück gespielt wird – von ganz ruhig bis blitzschnell! Dazu kommen <b>accelerando</b> (schneller werden) und <b>ritardando</b> (langsamer werden).",
    merksatz: "💡 <b>Tempo-Reihenfolge (langsam → schnell):</b> <b>Adagio</b> (ruhig) → <b>Andante</b> (gehend) → <b>Moderato</b> (mässig) → <b>Allegro</b> (schnell) → <b>Presto</b> (sehr schnell)!",
    klangText: "🔊 Allegro-Tonleiter (schnell) anhören",
    spieleFn: () => spieleKap49TempoDemo(140)
  },
  2: {
    titel: "49.2 Wegweiser im Notenblatt: Wiederholung, Klammer 1/2, D.C. & Fine",
    icon: "🧭",
    farbe: "#92400e",
    text: "Spezielle Wegweiser sparen Platz im Notenblatt: <b>Da Capo (D.C.)</b> schickt dich ganz zurück zum Anfang, <b>Dal Segno (D.S.)</b> zurück zum Zeichen (𝄋), und bei <b>Fine</b> ist endgültig Schluss! Bei <b>Klammer 1 und 2</b> spielst du beim 1. Mal Klammer 1 und springst beim 2. Mal direkt in Klammer 2.",
    merksatz: "💡 <b>Wegweiser-Spickzettel:</b> <b>D.C. al Fine</b> = zurück zum Anfang bis <i>Fine</i> • <b>D.S. al Fine</b> = zurück zum Segno-Zeichen (𝄋) bis <i>Fine</i>!",
    klangText: "🔊 Schluss-Signal (Fine) anhören",
    spieleFn: () => spieleKap49TempoDemo(260)
  },
  3: {
    titel: "49.3 Ausdrucks-Lexikon: dolce, cantabile, espressivo & Fermate",
    icon: "🎭",
    farbe: "#92400e",
    text: "Vortragszeichen verraten dir die Stimmung der Musik: <b>dolce</b> = süss & sanft, <b>cantabile</b> = gesanglich, <b>espressivo</b> = ausdrucksvoll und <b>energico</b> = kraftvoll. Ein Bogen mit Punkt darüber heisst <b>Fermate</b> (𝄐) und hält den Ton genüsslich länger aus!",
    merksatz: "💡 <b>Ausdrucks-Check:</b> <b>dolce</b> = sanft • <b>cantabile</b> = gesanglich • <b>Fermate (𝄐)</b> = Ruhepunkt (Ton länger halten)!",
    klangText: "🔊 Sanftes dolce-Motiv anhören",
    spieleFn: () => spieleKap49TempoDemo(340)
  },
  4: {
    titel: "49.4 Vortragszeichen-Meisterprüfung (Tempo, Wegweiser & Ausdruck)",
    icon: "🏆",
    farbe: "#92400e",
    text: "Beweise jetzt dein Wissen über alle <b>Tempo-Stufen (Adagio bis Presto)</b>, <b>Noten-Wegweiser (D.C., D.S., Fine, Klammer 1/2)</b> sowie <b>Ausdruckszeichen und Fermate</b>!",
    merksatz: "💡 <b>Dirigenten-Motto:</b> Tempo checken, Wegweiser lesen und mit vollem Ausdruck spielen! 🎼",
    klangText: "🔊 Presto-Fanfare (sehr schnell) anhören",
    spieleFn: () => spieleKap49TempoDemo(110)
  }
};

function zeigeKap49Intro(nr, startFn) {
  const info = KAP49_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(49)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap49-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap49-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap49-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap49-intro-start").onclick = () => startFn();
}

// 49.1 Tempo-Tacho: Adagio, Andante, Moderato, Allegro & Presto – Merk-Kärtchen + 8 Übungen
function starteKap49Tempo(skipIntro = false) { if (!skipIntro) { zeigeKap49Intro(1, () => starteKap49Tempo(true)); return; }
  const fragen = Array.of(
    { toene: MELODIE49.ADAGIO, frage: "Tempo 1: Welches italienische Tempo-Wort bedeutet «langsam, ruhig»?", opt: Array.of("Adagio", "Allegro", "Presto", "Vivace"), richtig: 0 },
    { toene: MELODIE49.ANDANTE, frage: "Tempo 2: Welches Tempo bedeutet «gehend, im ruhigen Schritt-Tempo»?", opt: Array.of("Presto", "Andante", "Largo", "Prestissimo"), richtig: 1 },
    { toene: MELODIE49.ALLEGRO, frage: "Tempo 3: Welches Tempo bedeutet «schnell, fröhlich, munter»?", opt: Array.of("Largo", "Adagio", "Allegro", "Lento"), richtig: 2 },
    { toene: MELODIE49.PRESTO, frage: "Tempo 4: Welches Tempo ist das rasanteste und bedeutet «sehr schnell, eilig»?", opt: Array.of("Andante", "Moderato", "Adagio", "Presto"), richtig: 3 },
    { toene: MELODIE49.ANDANTE, frage: "Tempo 5: Welches Wort steht genau in der Mitte und bedeutet «mässig, mittel-schnell»?", opt: Array.of("Moderato", "Largo", "Presto", "Vivace"), richtig: 0 },
    { toene: MELODIE49.RITARDANDO, frage: "Tempo 6: Was bedeutet «ritardando» (Abkürzung: rit.) am Ende einer Phrase?", opt: Array.of("Immer schneller werden", "Allmählich langsamer werden", "Sofort aufhören", "Doppelt so laut spielen"), richtig: 1 },
    { toene: MELODIE49.ACCELERANDO, frage: "Tempo 7: Was bedeutet «accelerando» (Abkürzung: accel.)?", opt: Array.of("Allmählich langsamer werden", "Ganz leise flüstern", "Allmählich schneller werden", "Im alten Tempo bleiben"), richtig: 2 },
    { toene: MELODIE49.ALLEGRO, frage: "Tempo 8: Was bedeutet die Anweisung «a tempo» nach einem ritardando?", opt: Array.of("Noch langsamer werden", "Den letzten Ton halten", "Von vorn beginnen", "Wieder im ursprünglichen Tempo spielen"), richtig: 3 }
  );
  let idx = 0;

  const zeigeMerkkarte = () => {
    stoppeKap49Klang();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #92400e;">
        <div class="quiz-meta"><span>49.1 Merk-Kärtchen</span><span>Italienische Tempo-Wörter</span></div>
        <h2 style="text-align:center; margin:8px 0 14px;">🏎️ Der Musik-Tempo-Tacho</h2>
        <div style="display:grid; gap:8px; margin-bottom:14px;">
          <div style="background:#fef3c7; border:1px solid #fcd34d; border-radius:12px; padding:10px;">
            <strong>🐢 Langsam:</strong> <strong>Largo</strong> (sehr breit & langsam) · <strong>Adagio</strong> (langsam, ruhig)
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('ADAGIO')">🔊 Adagio anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:10px;">
            <strong>🚶 Mittel:</strong> <strong>Andante</strong> (gehend, im Schritt-Tempo) · <strong>Moderato</strong> (mässig, mittel-schnell)
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('ANDANTE')">🔊 Andante anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#ffedd5; border:1px solid #fdba74; border-radius:12px; padding:10px;">
            <strong>🏎️ Schnell:</strong> <strong>Allegro</strong> (schnell, munter) · <strong>Presto</strong> (sehr schnell, rasant)
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('ALLEGRO')">🔊 Allegro</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('PRESTO')">🔊 Presto</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:10px;">
            <strong>🎛️ Tempo-Wechsel:</strong> <strong>ritardando (rit.)</strong> = langsamer werden · <strong>accelerando (accel.)</strong> = schneller werden · <strong>a tempo</strong> = wieder im alten Tempo!
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('RITARDANDO')">🔊 ritardando</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49Klang('ACCELERANDO')">🔊 accelerando</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#92400e;" onclick="starteKap49_1Quiz()">Verstanden! Tempo-Quiz starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap49Klang();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap49_1", 160, "Tempo-Champion! 🏎️🦁", "8 von 8! Von Adagio bis Presto beherrschst du jedes Tempo!");
      return;
    }
    const akt = fragen[idx];
    window._aktKap49Toene = akt.toene;
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap49_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>49.1 Tempo-Tacho</span><span>Tempo ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏎️⏱️</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap49Klang(window._aktKap49Toene)">🔊 Beispiel anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          <button type="button" class="btn-ghost" onclick="zeigeKap49_1Karte()">📖 Merk-Kärtchen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Largo · Adagio · Andante · Moderato · Allegro · Presto!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.zeigeKap49_1Karte = zeigeMerkkarte;
  window.starteKap49_1Quiz = () => { render(); setTimeout(() => spieleKap49Klang(fragen[idx].toene), 250); };
  window.checkKap49_1 = (optIdx) => {
    stoppeKap49Klang();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Tempo-Treffer! 🏎️✅");
      if (idx < fragen.length) setTimeout(() => spieleKap49Klang(fragen[idx].toene), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau kurz ins Merk-Kärtchen! ❌");
    }
  };
  zeigeMerkkarte();
}

// 49.2 Wegweiser im Notenblatt: Wiederholung, Klammer 1/2, D.C. & Fine – 3 Merk-Kärtchen + 8 Übungen
function starteKap49Wegweiser(skipIntro = false) { if (!skipIntro) { zeigeKap49Intro(2, () => starteKap49Wegweiser(true)); return; }
  const schlussToene = Array.of(
    { n: Array.of(60), d: 0.48, p: 0.52 },
    { n: Array.of(64), d: 0.48, p: 0.52 },
    { n: Array.of(67), d: 0.48, p: 0.52 },
    { n: Array.of(65), d: 0.48, p: 0.56 },
    { n: Array.of(60), d: 1.85, p: 1.95 }
  );

  const fragen = Array.of(
    { bild: "WDH", toene: MELODIE49.WIEDERHOLUNG, frage: "Wegweiser 1: Was bedeuten die zwei Punkte vor dem doppelten Taktstrich ( :|| ) im Notenbild?", opt: Array.of("Diesen Abschnitt wiederholen", "Das Stück sofort beenden", "Eine Oktave höher spielen", "Ganz leise werden"), richtig: 0 },
    { bild: "KLAMMERN", toene: MELODIE49.KLAMMERN, frage: "Wegweiser 2: Wie spielt man Klammer 1 (1.) und Klammer 2 (2.) im Notenbild oben?", opt: Array.of("Beide Klammern beim 1. Mal", "1. Mal in Klammer 1 → Wiederholung → Klammer 1 überspringen in Klammer 2", "Klammer 1 komplett weglassen", "Nur Klammer 2 zweimal spielen"), richtig: 1 },
    { bild: "DC_FINE", toene: MELODIE49.DC_FINE, frage: "Wegweiser 3: Was bedeutet «Da Capo» (Abkürzung: D.C.) rechts oberhalb im Notenbild?", opt: Array.of("Weiter zum nächsten Takt", "Nur den letzten Takt spielen", "Ganz zurück an den Anfang («vom Kopf»)", "Langsamer werden"), richtig: 2 },
    { bild: "DC_FINE", toene: MELODIE49.DC_FINE, frage: "Wegweiser 4: Was bedeutet das rot markierte Wort «Fine» mitten im Stück?", opt: Array.of("Schnell", "Sehr laut", "Wiederholen", "Ende / Schluss des Stücks (nach dem D.C.-Sprung wiederholen und bis zum Fine spielen)"), richtig: 3 },
    { bild: "DC_FINE", toene: MELODIE49.DC_FINE, frage: "Wegweiser 5: Wie verläuft «D.C. al Fine» im Notenbild?", opt: Array.of("Bis zum Ende spielen → zurück zum Anfang → spielen bis «Fine»", "Nur bis zur Mitte spielen", "Dreimal wiederholen", "Ohne Pause durchspielen"), richtig: 0 },
    { bild: "SEGNO", toene: MELODIE49.SEGNO_CODA, frage: "Wegweiser 6: Wohin springst du bei «D.S. al Coda» (Dal Segno)?", opt: Array.of("Immer ganz an den Anfang", "Zurück zum Segno-Zeichen (𝄋)", "Direkt zum Schlussakkord", "Eine Seite weiter"), richtig: 1 },
    { bild: "SCHLUSS", toene: schlussToene, frage: "Wegweiser 7: Woran erkennst du ganz rechts im Notenbild das endgültige Ende?", opt: Array.of("An einem normalen dünnen Taktstrich", "An einem Violinschlüssel", "An einem dünnen + dicken Schlussstrich ( || )", "An einer Viertelpause"), richtig: 2 },
    { bild: "CODA", toene: MELODIE49.SEGNO_CODA, frage: "Wegweiser 8: Wie funktioniert «D.S. al Coda» mit dem Zeichen ⊕ im Notenbild?", opt: Array.of("Vom Anfang bis zur Mitte", "Den Anfang weglassen", "Zweimal das Ende spielen", "Zurück zum Segno (𝄋) und dann zur Coda (⊕)"), richtig: 3 }
  );
  let idx = 0;

  const zeigeMerkkarte = () => {
    stoppeKap49Klang();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #92400e;">
        <div class="quiz-meta"><span>49.2 Merk-Kärtchen</span><span>Noten-Navigation</span></div>
        <h2 style="text-align:center; margin:8px 0 12px;">🧭 3 Wegweiser im Notenblatt</h2>

        <div style="background:#fef3c7; border:1px solid #fcd34d; border-radius:12px; padding:11px; margin-bottom:10px;">
          <strong>1. Wiederholung ( ||: ... :|| ) & Klammer 1 / Klammer 2:</strong>
          ${zeichneKap49Noten("KLAMMERN")}
          <div style="font-size:13.5px; margin-top:4px;">
            1. Durchgang: spielen bis <strong>Klammer 1 (1.)</strong> und beim <strong>:||</strong> zurück. 2. Durchgang: Klammer 1 überspringen und direkt in <strong>Klammer 2 (2.)</strong>!
          </div>
          <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-ghost" onclick="spieleKap49Klang('KLAMMERN')">🔊 Klammer 1 → 2 anhören</button>
            <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          </div>
        </div>

        <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:11px; margin-bottom:10px;">
          <strong>2. Da Capo (D.C.) & Fine:</strong>
          ${zeichneKap49Noten("DC_FINE")}
          <div style="font-size:13.5px; margin-top:4px;">
            <strong>Da Capo (D.C.)</strong> = «vom Kopf» = <strong>zurück an den Anfang</strong>! <strong>Fine</strong> = <strong>Ende</strong>. Bei <em>D.C. al Fine</em> spielst du bis zum Ende, springst an den Anfang zurück und hörst bei <strong>Fine</strong> auf.
          </div>
          <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-ghost" onclick="spieleKap49Klang('DC_FINE')">🔊 D.C. al Fine anhören</button>
            <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          </div>
        </div>

        <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:12px; padding:11px; margin-bottom:14px;">
          <strong>3. Dal Segno (D.S. 𝄋) & Coda (⊕):</strong>
          ${zeichneKap49Noten("SEGNO")}
          <div style="font-size:13.5px; margin-top:4px;">
            <strong>Dal Segno (D.S.)</strong> = springe zurück zum Zeichen <strong>𝄋</strong> (nicht ganz an den Anfang!). Steht dort <strong>al Coda</strong>, springst du nach der Wiederholung direkt in den angehängten Schlussteil (<strong>⊕ Coda</strong>).
          </div>
          <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-ghost" onclick="spieleKap49Klang('SEGNO_CODA')">🔊 D.S. & Coda anhören</button>
            <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          </div>
        </div>

        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#92400e;" onclick="starteKap49_2Quiz()">Verstanden! Wegweiser-Quiz starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap49Klang();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap49_2", 170, "Noten-Navigator:in! 🧭🦁", "8 von 8! Wiederholungen, Klammern, D.C. und Dal Segno meisterst du blind!");
      return;
    }
    const akt = fragen[idx];
    window._aktKap49Toene = akt.toene;
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap49_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>49.2 Wegweiser im Notenblatt</span><span>Wegweiser ${idx + 1} / ${fragen.length}</span></div>
        <h2>${akt.frage}</h2>
        ${zeichneKap49Noten(akt.bild)}
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap49Klang(window._aktKap49Toene)">🔊 Beispiel anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          <button type="button" class="btn-ghost" onclick="zeigeKap49_2Karte()">📖 Merk-Kärtchen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau genau auf die Zeichen im Notenbild!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.zeigeKap49_2Karte = zeigeMerkkarte;
  window.starteKap49_2Quiz = () => { render(); };
  window.checkKap49_2 = (optIdx) => {
    stoppeKap49Klang();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Wegweiser-Treffer! 🧭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau kurz ins Merk-Kärtchen! ❌");
    }
  };
  zeigeMerkkarte();
}

// 49.3 Ausdrucks-Lexikon: dolce, cantabile, espressivo & Fermate – Merk-Kärtchen + 8 Übungen
function starteKap49Ausdruck(skipIntro = false) { if (!skipIntro) { zeigeKap49Intro(3, () => starteKap49Ausdruck(true)); return; }
  const spieleStreicher = (seq) => {
    stoppeKap49Klang();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window._kap49AudioCtx) window._kap49AudioCtx = new AudioCtx();
    const ctx = window._kap49AudioCtx;
    if (ctx.state === "suspended") ctx.resume();

    let zeit = 0;
    seq.forEach((t) => {
      const id = setTimeout(() => {
        t.n.forEach((midi) => {
          const jetzt = ctx.currentTime;
          const freq = 440 * Math.pow(2, (midi - 69) / 12);
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(
            t.s === "dolce" ? 950 : t.s === "marcato" ? 2800 : t.s === "giocoso" ? 2200 : 1450,
            jetzt
          );
          const gain = ctx.createGain();
          const maxPegel = t.s === "dolce" ? 0.13 : t.s === "marcato" ? 0.26 : t.s === "subito_p" ? 0.06 : 0.19;
          const attack = t.s === "dolce" ? 0.24 : t.s === "cantabile" ? 0.18 : t.s === "espressivo" ? 0.22 : 0.025;
          const release = t.s === "giocoso" ? 0.08 : 0.25;

          gain.gain.setValueAtTime(0.0001, jetzt);
          gain.gain.linearRampToValueAtTime(maxPegel, jetzt + Math.min(attack, t.d * 0.55));
          gain.gain.setValueAtTime(maxPegel * (t.s === "marcato" ? 0.55 : 0.92), jetzt + t.d);
          gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + t.d + release);

          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = t.s === "espressivo" ? 5.6 : 4.8;
          lfoGain.gain.value = t.s === "espressivo" ? 7.5 : t.s === "cantabile" ? 4.5 : t.s === "dolce" ? 2.5 : 0;
          lfo.connect(lfoGain);
          lfo.start(jetzt);
          lfo.stop(jetzt + t.d + release + 0.05);

          Array.of(-5, 5).forEach((cent) => {
            const osc = ctx.createOscillator();
            osc.type = t.s === "dolce" ? "triangle" : "sawtooth";
            osc.frequency.setValueAtTime(freq, jetzt);
            osc.detune.setValueAtTime(cent, jetzt);
            lfoGain.connect(osc.frequency);
            osc.connect(filter);
            osc.start(jetzt);
            osc.stop(jetzt + t.d + release + 0.05);
          });

          filter.connect(gain);
          gain.connect(ctx.destination);
        });
      }, zeit * 1000);
      window._kap49Timer.push(id);
      zeit += t.p;
    });
  };

  const klaenge = {
    FERMATE: Array.of(
      { n: Array.of(60), d: 0.42, p: 0.44, s: "cantabile" },
      { n: Array.of(64), d: 0.42, p: 0.44, s: "cantabile" },
      { n: Array.of(67), d: 1.75, p: 1.90, s: "espressivo" },
      { n: Array.of(64), d: 0.42, p: 0.44, s: "cantabile" },
      { n: Array.of(60), d: 0.90, p: 1.00, s: "dolce" }
    ),
    DOLCE: Array.of(
      { n: Array.of(64), d: 0.72, p: 0.70, s: "dolce" },
      { n: Array.of(67), d: 0.72, p: 0.70, s: "dolce" },
      { n: Array.of(69), d: 0.72, p: 0.70, s: "dolce" },
      { n: Array.of(67), d: 1.15, p: 1.25, s: "dolce" }
    ),
    CANTABILE: Array.of(
      { n: Array.of(60), d: 0.68, p: 0.65, s: "cantabile" },
      { n: Array.of(64), d: 0.68, p: 0.65, s: "cantabile" },
      { n: Array.of(67), d: 0.85, p: 0.82, s: "cantabile" },
      { n: Array.of(72), d: 1.25, p: 1.35, s: "cantabile" }
    ),
    ESPRESSIVO: Array.of(
      { n: Array.of(64), d: 0.65, p: 0.62, s: "espressivo" },
      { n: Array.of(65), d: 0.65, p: 0.62, s: "espressivo" },
      { n: Array.of(69), d: 0.95, p: 0.92, s: "espressivo" },
      { n: Array.of(67), d: 1.30, p: 1.40, s: "espressivo" }
    ),
    GIOCOSO: Array.of(
      { n: Array.of(60), d: 0.16, p: 0.24, s: "giocoso" },
      { n: Array.of(64), d: 0.16, p: 0.24, s: "giocoso" },
      { n: Array.of(67), d: 0.16, p: 0.24, s: "giocoso" },
      { n: Array.of(72), d: 0.16, p: 0.24, s: "giocoso" },
      { n: Array.of(67), d: 0.16, p: 0.24, s: "giocoso" },
      { n: Array.of(72), d: 0.42, p: 0.50, s: "giocoso" }
    ),
    MARCATO: Array.of(
      { n: Array.of(48, 60), d: 0.34, p: 0.44, s: "marcato" },
      { n: Array.of(48, 60), d: 0.34, p: 0.44, s: "marcato" },
      { n: Array.of(55, 67), d: 0.34, p: 0.44, s: "marcato" },
      { n: Array.of(48, 60), d: 0.75, p: 0.85, s: "marcato" }
    ),
    SUBITO_PIANO: Array.of(
      { n: Array.of(48, 60), d: 0.34, p: 0.40, s: "marcato" },
      { n: Array.of(55, 67), d: 0.34, p: 0.48, s: "marcato" },
      { n: Array.of(64),     d: 0.65, p: 0.65, s: "subito_p" },
      { n: Array.of(60),     d: 1.00, p: 1.10, s: "subito_p" }
    )
  };

  const fragen = Array.of(
    { key: "FERMATE", frage: "Ausdruck 1: Was bewirkt eine Fermate ( 𝄐 ) über einer Note oder Pause?", opt: Array.of("Man hält den Ton nach Gefühl länger aus", "Man spielt den Ton doppelt so schnell", "Man lässt den Ton weg", "Man spielt ihn eine Oktave tiefer"), richtig: 0 },
    { key: "DOLCE", frage: "Ausdruck 2: Was bedeutet die Spielanweisung «dolce»?", opt: Array.of("Wild und wütend", "Süss, sanft, lieblich", "Trocken und abgehackt", "Sehr laut und hart"), richtig: 1 },
    { key: "CANTABILE", frage: "Ausdruck 3: Was bedeutet «cantabile»?", opt: Array.of("Gehämmert", "Geflüstert", "Gesanglich, wie gesungen", "Gehetzt"), richtig: 2 },
    { key: "ESPRESSIVO", frage: "Ausdruck 4: Was bedeutet «espressivo» (Abkürzung: espr.)?", opt: Array.of("Ohne Gefühl", "Sehr schnell", "Ganz trocken", "Ausdrucksvoll, mit viel Gefühl"), richtig: 3 },
    { key: "GIOCOSO", frage: "Ausdruck 5: Was bedeutet «giocoso» oder «scherzando»?", opt: Array.of("Fröhlich, spielerisch, scherzend", "Traurig und klagend", "Feierlich wie ein Trauermarsch", "Müde und schleppend"), richtig: 0 },
    { key: "MARCATO", frage: "Ausdruck 6: Was bedeutet «marcato» (oft mit Dach-Akzent ^)?", opt: Array.of("Kaum hörbar", "Markiert, kräftig betont", "Verschwommen", "Immer leiser"), richtig: 1 },
    { key: "GIOCOSO", frage: "Ausdruck 7: Was bedeutet «sempre» vor einer Anweisung (z. B. «sempre giocoso»)?", opt: Array.of("Nur einmal", "Am Schluss", "Immer, fortwährend", "Niemals"), richtig: 2 },
    { key: "SUBITO_PIANO", frage: "Ausdruck 8: Was bedeutet «subito» (z. B. «subito piano»)?", opt: Array.of("Ganz langsam", "Allmählich", "Nach Belieben", "Plötzlich, sofort"), richtig: 3 }
  );
  let idx = 0;

  window.spieleKap49_3Streicher = (key) => spieleStreicher(klaenge[key]);
  const zeigeMerkkarte = () => {
    stoppeKap49Klang();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #92400e;">
        <div class="quiz-meta"><span>49.3 Merk-Kärtchen</span><span>Gefühl & Zeichen</span></div>
        <h2 style="text-align:center; margin:8px 0 14px;">🎻 Ausdrucks-Lexikon & Fermate</h2>
        <div style="display:grid; gap:9px; margin-bottom:14px;">
          <div style="background:#fef3c7; border:1px solid #fcd34d; border-radius:12px; padding:11px;">
            <strong>1. Die Fermate ( 𝄐 – Punkt unter einem Bogen):</strong> Ein Ruhepunkt! Du hältst die Note (oder Pause) nach Gefühl länger aus, als sie eigentlich dauert.
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('FERMATE')">🎻 Fermate anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:12px; padding:11px;">
            <strong>2. Streicher-Ausdruck (sanft & singend):</strong> <strong>dolce</strong> = süss, sanft · <strong>cantabile</strong> = gesanglich (mit Vibrato) · <strong>espressivo</strong> = sehr ausdrucksvoll
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('DOLCE')">🎻 dolce</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('CANTABILE')">🎻 cantabile</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('ESPRESSIVO')">🎻 espressivo</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:12px; padding:11px;">
            <strong>3. Lebhaft & Kontraste:</strong> <strong>giocoso</strong> = spielerisch · <strong>marcato</strong> = kräftig betont · <strong>sempre</strong> = immer · <strong>subito piano</strong> = plötzlich leise!
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('GIOCOSO')">🎻 giocoso</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('MARCATO')">🎻 marcato</button>
              <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('SUBITO_PIANO')">🎻 subito piano</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#92400e;" onclick="starteKap49_3Quiz()">Verstanden! Ausdrucks-Quiz starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap49Klang();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap49_3", 180, "Ausdrucks-Künstler:in! 🎭🦁", "8 von 8! Mit dolce, cantabile und der Fermate bringst du jede Note zum Sprechen!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap49_3(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>49.3 Ausdrucks-Lexikon</span><span>Ausdruck ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🎻𝄐</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap49_3Streicher('${akt.key}')">🎻 Streicher-Beispiel anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap49Klang()">⏹️ Stopp</button>
          <button type="button" class="btn-ghost" onclick="zeigeKap49_3Karte()">📖 Merk-Kärtchen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "dolce · cantabile · espressivo · Fermate (𝄐)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.zeigeKap49_3Karte = zeigeMerkkarte;
  window.starteKap49_3Quiz = () => { render(); setTimeout(() => spieleStreicher(klaenge[fragen[idx].key]), 250); };
  window.checkKap49_3 = (optIdx) => {
    stoppeKap49Klang();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Ausdrucks-Treffer! 🎭✅");
      if (idx < fragen.length) setTimeout(() => spieleStreicher(klaenge[fragen[idx].key]), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau kurz ins Merk-Kärtchen! ❌");
    }
  };
  zeigeMerkkarte();
}

// 49.4 Vortragszeichen-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap49Finale(skipIntro = false) { if (!skipIntro) { zeigeKap49Intro(4, () => starteKap49Finale(true)); return; }
  stoppeKap49Klang();
  const fragen = Array.of(
    { frage: "Prüfung 1: Welches Tempo-Wort bedeutet «gehend, im ruhigen Schritt-Tempo»?", opt: Array.of("Andante", "Presto", "Largo", "Allegro"), richtig: 0 },
    { frage: "Prüfung 2: Was bedeutet «ritardando» (rit.)?", opt: Array.of("Schneller werden", "Allmählich langsamer werden", "Plötzlich sehr laut", "Von vorn beginnen"), richtig: 1 },
    { frage: "Prüfung 3: Was bedeutet «Da Capo al Fine»?", opt: Array.of("Nur den Schluss spielen", "Zweimal wiederholen", "Zurück zum Anfang und bis «Fine» spielen", "Ohne Pause weiterspielen"), richtig: 2 },
    { frage: "Prüfung 4: Was bewirkt eine Fermate ( 𝄐 ) über einer Note?", opt: Array.of("Die Note wird verkürzt", "Die Note fällt weg", "Die Note wird leiser", "Die Note wird nach Gefühl länger ausgehalten"), richtig: 3 },
    { frage: "Prüfung 5: Was bedeutet «dolce»?", opt: Array.of("Süss, sanft, lieblich", "Wild und stürmisch", "Sehr schnell", "Trocken und kurz"), richtig: 0 },
    { frage: "Prüfung 6: Was bedeutet «subito piano»?", opt: Array.of("Immer leiser werden", "Plötzlich leise", "Sehr laut", "Gesanglich"), richtig: 1 },
    { frage: "Prüfung 7: Welches Tempo ist am schnellsten?", opt: Array.of("Adagio", "Moderato", "Presto", "Andante"), richtig: 2 },
    { frage: "Prüfung 8: Was bedeutet «cantabile»?", opt: Array.of("Abgehackt", "Eilig", "Kräftig gehämmert", "Gesanglich"), richtig: 3 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🎼</div><h2>Vortragszeichen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" style="background:#92400e;" onclick="starteKap49Finale()">Vortragszeichen-Prüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap49_4", 230, "Vortrags-Meister:in! 🏆🎼🦁", "8 von 8! Tempo, Wegweiser und Ausdruckszeichen liest du wie ein Dirigent!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap49_4(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Vortragszeichen-Prüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:6px 0;">🎼🦁</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Tempo · Wegweiser · Ausdruck · Fermate!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap49_4 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.3, 0.85);
      idx++; render("Meistertreffer! 🎼✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
