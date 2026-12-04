// =========================================================
// KAPITEL 14: Bassschlüssel (f bis d') – Schneemann-Prinzip
// =========================================================

const BASS_NOTEN_14 = Array.of(
  { ton: "f",  stufe: 6,  midi: 53, merkspruch: "Schneemann-Fuss: Auf der 4. Linie – genau zwischen den zwei Punkten – liegt das f!" },
  { ton: "g",  stufe: 7,  midi: 55, merkspruch: "Schneemann-Lücke 1: Im 4. Zwischenraum zwischen f und a wohnt das g!" },
  { ton: "a",  stufe: 8,  midi: 57, merkspruch: "Schneemann-Bauch: Ganz oben auf der 5. Notenlinie liegt das a!" },
  { ton: "h",  stufe: 9,  midi: 59, merkspruch: "Schneemann-Lücke 2: Direkt oben auf der 5. Linie sitzt das h!" },
  { ton: "c'", stufe: 10, midi: 60, merkspruch: "Schneemann-Kopf: Auf der 1. Hilfslinie über dem System liegt das c'!" },
  { ton: "d'", stufe: 11, midi: 62, merkspruch: "Schneemann-Hut: Direkt über der Hilfslinie sitzt ganz oben das d'!" }
);

function mischeZufallKap14(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// Kompatible SVG-Klaviatur für Kapitel 14 (Bass-Bereich c bis e', mit kleinem Anker auf c')
function baueKap14Klaviatur(callbackName) {
  const weisseToene = Array.of(
    { ton: "c",  midi: 48 }, { ton: "d",  midi: 50 }, { ton: "e",  midi: 52 },
    { ton: "f",  midi: 53 }, { ton: "g",  midi: 55 }, { ton: "a",  midi: 57 },
    { ton: "h",  midi: 59 }, { ton: "c'", midi: 60 }, { ton: "d'", midi: 62 },
    { ton: "e'", midi: 64 }
  );
  const schwarzePositionen = Array.of(
    { idx: 0, midi: 49 }, { idx: 1, midi: 51 },
    { idx: 3, midi: 54 }, { idx: 4, midi: 56 }, { idx: 5, midi: 58 },
    { idx: 7, midi: 61 }, { idx: 8, midi: 63 }
  );

  const wBreite = 50;
  const wHoehe = 160;
  const gesamtBreite = weisseToene.length * wBreite;

  const weisseSVG = weisseToene.map((t, i) => `
    <rect x="${i * wBreite}" y="0" width="${wBreite}" height="${wHoehe}" rx="0" ry="6"
          fill="#ffffff" stroke="#1e293b" stroke-width="2" style="cursor:pointer;"
          onclick="${callbackName}('${t.ton.replace("'", "\\'")}', ${t.midi})" />
    ${t.ton === "c'" ? `<text x="${i * wBreite + wBreite / 2}" y="${wHoehe - 12}" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7" pointer-events="none">c'</text>` : ""}
  `).join("");

  const schwarzeSVG = schwarzePositionen.map((s) => `
    <rect x="${(s.idx + 1) * wBreite - 15}" y="0" width="30" height="98" rx="0" ry="5"
          fill="#0f172a" stroke="#020617" stroke-width="1.5" style="cursor:pointer;"
          onclick="klavierAudio.spieleMidi(${s.midi}, 0.45); klavierAudio.spieleQuietsch();" />
  `).join("");

  return `
    <svg viewBox="0 0 ${gesamtBreite} ${wHoehe}" style="width:100%; max-width:520px; height:auto; display:block; margin:12px auto; border-radius:10px; box-shadow:0 4px 12px rgba(15,23,42,0.12); user-select:none;">
      ${weisseSVG}
      ${schwarzeSVG}
    </svg>`;
}


function baueKap14SchneemannSVG() {
  // 5 Linien im Bassschlüssel (Stufen 0, 2, 4, 6, 8 -> 4. Linie = stufe 6 = f-Linie)
  const yLinie = (st) => 145 - st * 10;
  const linien = Array.of(0, 2, 4, 6, 8).map((st) =>
    `<line x1="22" y1="${yLinie(st)}" x2="365" y2="${yLinie(st)}" stroke="${st === 6 ? "#0284c7" : "#334155"}" stroke-width="${st === 6 ? "3.5" : "2.3"}" stroke-linecap="round" />`
  ).join("");

  const sx = 235;
  const yF = yLinie(6), yA = yLinie(8), yC = yLinie(10);

  return `
    <svg viewBox="0 0 390 185" style="width:100%; max-width:410px; height:auto; background:#fff; border:2px solid #bae6fd; border-radius:16px; display:block; margin:8px auto;">
      ${linien}
      <!-- F-Schlüssel Symbol + 2 Punkte um die f-Linie -->
      <text x="32" y="122" font-size="88" font-family="serif" fill="#0f172a">𝄢</text>
      <circle cx="94" cy="${yF - 10}" r="4.5" fill="#0284c7" />
      <circle cx="94" cy="${yF + 10}" r="4.5" fill="#0284c7" />
      <text x="108" y="${yF + 4}" font-size="13" font-weight="900" fill="#0284c7">f-Linie</text>

      <!-- Hilfslinie für c' -->
      <line x1="${sx - 24}" y1="${yC}" x2="${sx + 24}" y2="${yC}" stroke="#0f172a" stroke-width="2.5" />

      <!-- Bass-Schneemann aus 3 Ganzen Noten (f - a - c') -->
      <ellipse cx="${sx}" cy="${yF}" rx="15" ry="9.5" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />
      <ellipse cx="${sx}" cy="${yA}" rx="13.5" ry="9" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />
      <ellipse cx="${sx}" cy="${yC}" rx="12" ry="8.5" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />

      <!-- Zylinder auf c' -->
      <line x1="${sx - 14}" y1="${yC - 11}" x2="${sx + 14}" y2="${yC - 11}" stroke="#0f172a" stroke-width="2.5" />
      <rect x="${sx - 8}" y="${yC - 21}" width="16" height="10" rx="2" fill="#0f172a" />

      <!-- Beschriftung -->
      <text x="${sx + 26}" y="${yF + 5}" font-size="14" font-weight="900" fill="#0369a1">f (4. Linie)</text>
      <text x="${sx + 26}" y="${yA + 5}" font-size="14" font-weight="900" fill="#0369a1">a (5. Linie)</text>
      <text x="${sx + 26}" y="${yC + 5}" font-size="14" font-weight="900" fill="#0369a1">c' (Hilfslinie)</text>
    </svg>`;
}

function zeigeKap14Erklaerung(onWeiter) {
  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>Geheimnis des Bassschlüssels</span><span>Merkkarte 𝄢</span></div>
      <h2 style="color:#0369a1; margin:4px 0;">Der F-Schlüssel &amp; der Bass-Schneemann</h2>
      ${baueKap14SchneemannSVG()}
      <div style="background:#f0f9ff; border:2px solid #0284c7; border-radius:14px; padding:12px; max-width:520px; margin:8px auto; text-align:left; font-size:15px; line-height:1.55; color:#0c4a6e;">
        <div>𝄢 <strong>Ursprünglich ein F:</strong> Der Bassschlüssel war früher ein grosses <strong>F</strong>. Die blaue 4. Linie genau zwischen seinen beiden Punkten ist deshalb immer das <strong>f</strong>!</div>
        <div style="margin-top:6px;">⛄ <strong>Der Bass-Schneemann (f – a – c'):</strong> Drei Ganze Noten auf den drei obersten Stufen übereinander bilden einen <strong>Schneemann</strong>: Unten <strong>f</strong> (4. Linie), in der Mitte <strong>a</strong> (5. Linie) und oben als Kopf <strong>c'</strong> (Hilfslinie)!</div>
      </div>
      <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin:10px 0;">
        <button type="button" class="btn-ghost" onclick="klavierAudio.spieleMidi(53, 0.7)">🔊 kleines f anhören</button>
        <button type="button" class="btn-ghost" onclick="klavierAudio.spieleMidi(53,0.8); setTimeout(()=>klavierAudio.spieleMidi(57,0.8),220); setTimeout(()=>klavierAudio.spieleMidi(60,0.9),440);">🔊 Schneemann f–a–c' hören</button>
      </div>
      <button type="button" class="btn-primary" style="background:#0284c7; margin-top:6px;" id="kap14-erklaerung-ok">Alles klar, los geht's! 🚀</button>
    </div>`;
  document.getElementById("kap14-erklaerung-ok").onclick = onWeiter;
}

const KAP14_INTROS = {
  1: {
    titel: "14.1 Der Bass-Schneemann (f – a – c')",
    icon: "⛄",
    farbe: "#0284c7",
    text: "Der Bassschlüssel (𝄢) war früher ein grosses <b>F</b> – die blaue 4. Linie zwischen den zwei Punkten ist deshalb immer das <b>f</b>. Drei Ganze Noten übereinander ergeben unseren <b>Schneemann: f – a – c'</b>!",
    merksatz: "💡 <b>Schneemann-Anker:</b> Unten der Fuss <b>f</b> (4. Linie) • in der Mitte der Bauch <b>a</b> (5. Linie) • oben der Kopf <b>c'</b> (1. Hilfslinie)!",
    mitSchneemann: true
  },
  2: {
    titel: "14.2 Die Schneemann-Lücken (g &amp; h)",
    icon: "🔍",
    farbe: "#0369a1",
    text: "Zwischen den drei Schneemann-Kugeln (<b>f – a – c'</b>) verstecken sich in den Zwischenräumen zwei weitere Töne: das <b>g</b> und das <b>h</b>!",
    merksatz: "💡 <b>Lücken-Regel:</b> Zwischen <b>f</b> und <b>a</b> wohnt das <b>g</b> • zwischen <b>a</b> und <b>c'</b> sitzt das <b>h</b>!",
    mitSchneemann: true
  },
  3: {
    titel: "14.3 Der Schneemann-Hut (d') &amp; alle 6 Töne",
    icon: "🎩",
    farbe: "#2563eb",
    text: "Ganz oben auf dem Schneemann-Kopf (<b>c'</b>) sitzt noch ein schicker Zylinder-Hut: das <b>d'</b> direkt über der 1. Hilfslinie!",
    merksatz: "💡 <b>Alle 6 Töne von unten nach oben:</b> <b>f – g – a – h – c' – d'</b> (Linie, Lücke, Linie, Lücke, Hilfslinie, oben drauf)!",
    mitSchneemann: true
  },
  4: {
    titel: "14.4 Bass-Note auf dem Klavier finden",
    icon: "🎹",
    farbe: "#0284c7",
    text: "Jetzt überträgst du die Noten aus dem Bassschlüssel direkt auf die Klaviatur! Orientiere dich am blauen Anker <b>c'</b> (Schloss-C) und gehe von dort nach links zu <b>h, a, g, f</b> oder nach rechts zu <b>d'</b>.",
    merksatz: "💡 <b>Tasten-Trick:</b> Das <b>f</b> liegt immer direkt links vor der Drilling-Gruppe der schwarzen Tasten!",
    mitSchneemann: false
  },
  5: {
    titel: "14.5 Linke-Hand-Melodien spielen",
    icon: "🎶",
    farbe: "#0d9488",
    text: "Spiele <b>8 bekannte Melodien</b> im Bassschlüssel! Die Note, die gerade dran ist, leuchtet immer <b>blau</b> auf – bereits gespielte Noten werden <b>grün</b>.",
    merksatz: "💡 <b>Spiel-Tipp:</b> Lies nicht jeden Ton einzeln, sondern schau, ob die nächste Note einen <b>Schritt</b> weitergeht oder einen <b>Schneemann-Sprung</b> macht!",
    mitSchneemann: false
  },
  6: {
    titel: "14.6 Boss-Challenge: Bassschlüssel-Meister",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Bassschlüssel-Finale werden alle <b>6 Töne (f, g, a, h, c', d')</b> bunt gemischt abgefragt – ohne Spickzettel!",
    merksatz: "💡 <b>Finale-Trick:</b> Suche mit den Augen zuerst die <b>f-Linie</b> (zwischen den zwei Punkten) oder die <b>Hilfslinie c'</b>!",
    mitSchneemann: true
  }
};

function zeigeKap14Intro(nr, startFn) {
  const info = KAP14_INTROS[nr];
  if (!info) { startFn(); return; }

  const bildHTML = info.mitSchneemann ? baueKap14SchneemannSVG() : "";

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(14)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        ${bildHTML}
        <div style="background:#f0f9ff; border:2px solid #bae6fd; border-radius:14px; padding:12px 16px; font-size:14px; color:#0c4a6e; max-width:560px; margin:12px auto 14px;">${info.merksatz}</div>
        <div style="margin:10px 0 16px;">
          <button type="button" class="btn-ghost" onclick="klavierAudio.spieleMidi(53,0.7); setTimeout(()=>klavierAudio.spieleMidi(57,0.7),220); setTimeout(()=>klavierAudio.spieleMidi(60,0.8),440);">🔊 Schneemann f–a–c' anhören</button>
        </div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap14-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap14-intro-start").onclick = () => startFn();
}

function starteKap14Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap14Intro(1, starteKap14Schneemann);
  if (nummer === 2) zeigeKap14Intro(2, starteKap14Luecken);
  if (nummer === 3) zeigeKap14Intro(3, starteKap14AlleSechs);
  if (nummer === 4) zeigeKap14Intro(4, starteKap14NoteAufKlavier);
  if (nummer === 5) zeigeKap14Intro(5, starteKap14BassMelodien);
  if (nummer === 6) zeigeKap14Intro(6, starteKap14Boss);
}


// 14.1 Der Bass-Schneemann (f - a - c') (10 Runden)
function starteKap14Schneemann() {
  const anker = BASS_NOTEN_14.filter((n) => Array.of("f", "a", "c'").includes(n.ton));
  const runden = mischeZufallKap14(Array.of(
    anker.at(0), anker.at(1), anker.at(2), anker.at(0), anker.at(1),
    anker.at(2), anker.at(0), anker.at(2), anker.at(1), anker.at(0)
  ));
  let idx = 0;

  const render = (hinweis = "Welcher der 3 Schneemann-Töne (f, a oder c') steht hier?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap14_1", 100, "Schneemann-Profi! ⛄", "f, a und c' im Bassschlüssel erkennst du jetzt sofort!");
      return;
    }
    const ziel = runden.at(idx);
    const buttonsHTML = Array.of("f", "a", "c'").map((t) => `
      <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:24px;"
              onclick="checkKap14_1('${t.replace("'", "\\'")}')">${t}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.1 Der Bass-Schneemann (f – a – c')</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }), zeigeSpickzettel: false });
  };

  window.checkKap14_1 = (wahl) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) { idx++; render("Volltreffer! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Merkspruch: ${ziel.merkspruch}`); }
  };
  render();
}
// 14.2 Die Schneemann-Lücken (g & h + Anker) (10 Runden)
function starteKap14Luecken() {
  const pool = BASS_NOTEN_14.filter((n) => Array.of("f", "g", "a", "h", "c'").includes(n.ton));
  const runden = mischeZufallKap14(Array.of(
    pool.at(1), pool.at(3), pool.at(1), pool.at(3), pool.at(0),
    pool.at(2), pool.at(4), pool.at(1), pool.at(3), pool.at(2)
  ));
  let idx = 0;

  const render = (hinweis = "Schau auf den Schneemann (f – a – c'): Welcher Ton liegt hier?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap14_2", 120, "Lücken-Detektiv! 🔍", "Auch g und h zwischen den Schneemann-Kugeln sitzen jetzt sicher!");
      return;
    }
    const ziel = runden.at(idx);
    const buttonsHTML = Array.of("f", "g", "a", "h", "c'").map((t) => `
      <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:22px; padding:14px 8px;"
              onclick="checkKap14_2('${t.replace("'", "\\'")}')">${t}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.2 Die Schneemann-Lücken (g &amp; h)</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }), zeigeSpickzettel: false });
  };

  window.checkKap14_2 = (wahl) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) { idx++; render("Klasse! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Merkspruch: ${ziel.merkspruch}`); }
  };
  render();
}

// 14.3 Der Schneemann-Hut (d') & alle 6 Töne (10 Runden)
function starteKap14AlleSechs() {
  const hut = BASS_NOTEN_14.at(5); // d'
  const runden = mischeZufallKap14(Array.of(
    hut, hut, BASS_NOTEN_14.at(4), hut, BASS_NOTEN_14.at(0),
    BASS_NOTEN_14.at(1), BASS_NOTEN_14.at(2), BASS_NOTEN_14.at(3), hut, BASS_NOTEN_14.at(4)
  ));
  let idx = 0;

  const render = (hinweis = "Ganz oben auf der Hilfslinie sitzt der Hut d'! Welcher Ton ist das?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap14_3", 140, "Alle 6 Bass-Töne gemeistert! 🎩", "Von f bis d' – du liest alle 6 Töne im Bassschlüssel!");
      return;
    }
    const ziel = runden.at(idx);
    const buttonsHTML = BASS_NOTEN_14.map((n) => `
      <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:21px; padding:14px 6px;"
              onclick="checkKap14_3('${n.ton.replace("'", "\\'")}')">${n.ton}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.3 Der Schneemann-Hut (d') &amp; alle 6 Töne</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(6, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }), zeigeSpickzettel: false });
  };

  window.checkKap14_3 = (wahl) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) { idx++; render("Super! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Merkspruch: ${ziel.merkspruch}`); }
  };
  render();
}

// 14.4 Bass-Note auf dem Klavier finden (f bis d') (10 Runden)
function starteKap14NoteAufKlavier() {
  const runden = mischeZufallKap14(Array.of(
    BASS_NOTEN_14.at(0), BASS_NOTEN_14.at(2), BASS_NOTEN_14.at(4), BASS_NOTEN_14.at(5), BASS_NOTEN_14.at(1),
    BASS_NOTEN_14.at(3), BASS_NOTEN_14.at(0), BASS_NOTEN_14.at(5), BASS_NOTEN_14.at(2), BASS_NOTEN_14.at(4)
  ));
  let idx = 0;

  const render = (hinweis = "Tippe die passende Taste (f bis d') für diese Bass-Note an!") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap14_4", 160, "Bass-Tasten-Profi! 🎹", "Du findest jeden Ton von f bis d' sofort auf dem Klavier!");
      return;
    }
    const ziel = runden.at(idx);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.4 Bass-Note auf dem Klavier finden</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        ${baueKap14Klaviatur("checkKap14_4")}
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }), zeigeSpickzettel: false });
  };

  window.checkKap14_4 = (ton, midi) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(midi);
    if (ton === ziel.ton) { idx++; render("Volltreffer! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Das war ${ton}. ${ziel.merkspruch}`); }
  };
  render();
}

// 14.5 Linke-Hand-Melodien spielen (f bis d') (8 Melodien)
function starteKap14BassMelodien() {
    const melodien = Array.of(
    { titel: "1. Der Bass-Schneemann", toene: Array.of("f", "a", "c'", "a", "f") },
    { titel: "2. Schneemann mit Hut", toene: Array.of("f", "a", "c'", "d'", "c'") },
    { titel: "3. Alle meine Entchen (ab g)", toene: Array.of("g", "a", "h", "c'", "d'", "d'") },
    { titel: "4. Hänschen klein (ab d')", toene: Array.of("d'", "h", "h", "c'", "a", "a") },
    { titel: "5. Morgen kommt der Weihnachtsmann (ab g)", toene: Array.of("g", "g", "d'", "d'", "c'", "h", "a", "g") },
    { titel: "6. Auf und ab von f bis d'", toene: Array.of("f", "g", "a", "h", "c'", "d'") },
    { titel: "7. Kuckuck ruft im Bass", toene: Array.of("c'", "a", "c'", "a", "g", "f") },
    { titel: "8. Grosses Linke-Hand-Finale", toene: Array.of("d'", "c'", "h", "a", "g", "f") }
  );

  let mIdx = 0, schritt = 0;

  const render = (hinweis = "") => {
    if (mIdx >= melodien.length) {
      abschliessenSpiel("kap14_5", 180, "Linke-Hand-Virtuose! 🎶", "Alle 8 Bassschlüssel-Melodien fehlerfrei gespielt!");
      return;
    }
    const mel = melodien.at(mIdx);
    const notenObjs = mel.toene.map((t, i) => {
      const info = BASS_NOTEN_14.find((n) => n.ton === t);
      return { stufe: info.stufe, farbe: i < schritt ? "#16a34a" : i === schritt ? "#0284c7" : "#1e293b" };
    });

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.5 ${mel.titel}</span><span>${mIdx + 1} / ${melodien.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis || "Spiele die blau markierte Note auf der Bass-Klaviatur!"}</p>
        ${baueKap14Klaviatur("checkKap14_5")}
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: notenObjs, zeigeSpickzettel: false });
  };

  window.checkKap14_5 = (ton, midi) => {
    const mel = melodien.at(mIdx);
    const zielTon = mel.toene.at(schritt);
    klavierAudio.spieleMidi(midi);
    if (ton === zielTon) {
      schritt++;
      if (schritt >= mel.toene.length) { mIdx++; schritt = 0; render("Melodie geschafft! Weiter zur nächsten! 🎉"); }
      else render(`Super (${ton})! Jetzt die nächste blaue Note!`);
    } else {
      klavierAudio.spieleQuietsch();
      const info = BASS_NOTEN_14.find((n) => n.ton === zielTon);
      render(`Das war ${ton}. ${info.merkspruch}`);
    }
  };
  render();
}

// 14.6 Boss-Challenge: Bassschlüssel-Meister (f bis d') (10 Runden)
function starteKap14Boss() {
  const runden = mischeZufallKap14(Array.of(
    BASS_NOTEN_14.at(0), BASS_NOTEN_14.at(1), BASS_NOTEN_14.at(2), BASS_NOTEN_14.at(3), BASS_NOTEN_14.at(4),
    BASS_NOTEN_14.at(5), BASS_NOTEN_14.at(3), BASS_NOTEN_14.at(5), BASS_NOTEN_14.at(1), BASS_NOTEN_14.at(4)
  ));
  let idx = 0;

  const render = (hinweis = "Boss-Check: Welcher Bass-Ton (f bis d') ist das?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap14_6", 220, "Bassschlüssel-Meister! 🏆", "Du beherrschst den Bassschlüssel von f bis d' meisterhaft!");
      return;
    }
    const ziel = runden.at(idx);
    const buttonsHTML = BASS_NOTEN_14.map((n) => `
      <button class="answer-btn" style="background:#0284c7; border-color:#0369a1; color:#ffffff; font-size:20px; padding:14px 6px;"
              onclick="checkKap14_6('${n.ton.replace("'", "\\'")}')">${n.ton}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.6 Boss-Challenge: Bassschlüssel-Meister</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(6, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }), zeigeSpickzettel: false });
  };

  window.checkKap14_6 = (wahl) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) { idx++; render("Boss-Punkt geholt! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Merkspruch: ${ziel.merkspruch}`); }
  };
  render();
}
// 15.2 Die ♭-Wort-Fabrik (Buchstaben + ♭ verwandeln, 10 Runden)
function starteKap15WortFabrik() {
  const runden = mischeZufallKap15(Array.of(
    { start: "D", ok: "Des", opt: Array.of("Des", "Dis", "D", "Es") },
    { start: "E", ok: "Es",  opt: Array.of("Es", "Ees", "Des", "B") },
    { start: "G", ok: "Ges", opt: Array.of("Ges", "Gis", "As", "Des") },
    { start: "A", ok: "As",  opt: Array.of("As", "Aes", "Es", "B") },
    { start: "H", ok: "B",   opt: Array.of("B", "Hes", "Bes", "As") },
    { start: "D", ok: "Des", opt: Array.of("Des", "B", "Ges", "As") },
    { start: "H", ok: "B",   opt: Array.of("B", "Hes", "Es", "Des") },
    { start: "E", ok: "Es",  opt: Array.of("Es", "Ees", "As", "Ges") },
    { start: "A", ok: "As",  opt: Array.of("As", "Aes", "Ges", "Des") },
    { start: "G", ok: "Ges", opt: Array.of("Ges", "Gis", "Des", "Es") }
  ));
  let idx = 0;

  const render = (hinweis = "Schicke den Ton durch die ♭-Maschine! Welcher Name kommt heraus?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_2", 120, "♭-Wort-Fabrik-Meister! 🏭", "Alle Buchstaben-Regeln (Des, Es, Ges, As, B) laufen wie geschmiert!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap15(r.opt).map((o) =>
      `<button type="button" class="answer-btn" style="background:#f0fdfa; border-color:#0d9488; color:#134e4a; font-size:22px;" onclick="checkKap15_2('${o}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.2 Die ♭-Wort-Fabrik</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:16px 0; font-size:34px; font-weight:900; color:#0f766e;">
          <span style="background:#ccfbf1; padding:10px 22px; border-radius:14px; border:2px solid #0d9488;">${r.start}</span>
          <span>+</span>
          <img src="flat.svg" alt="Be" style="height:46px;" />
          <span>=</span>
          <span style="background:#fef3c7; padding:10px 22px; border-radius:14px; border:2px dashed #f59e0b; color:#b45309;">?</span>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">${btns}</div>
      </div>`;
  };

  window.checkKap15_2 = (wahl) => {
    const r = runden.at(idx);
    if (wahl === r.ok) { klavierAudio.spieleMidi(69, 0.35); idx++; render("Volltreffer! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Nicht ganz! Aus ${r.start} + ♭ wird «${r.ok}»!`); }
  };
  render();
}

// 15.3 Halbton-Fahrstuhl nach unten & ♭-Schatzsuche (10 Runden)
function starteKap15FahrstuhlUndSchatz() {
  const runden = mischeZufallKap15(Array.of(
    { modus: "zauber", stamm: "D", ziel: "des", frage: "♭-Zauber auf D! Tippe die schwarze Taste einen halben Ton tiefer (links) an!" },
    { modus: "zauber", stamm: "E", ziel: "es",  frage: "♭-Zauber auf E! Welche schwarze Taste liegt direkt links neben E?" },
    { modus: "zauber", stamm: "G", ziel: "ges", frage: "♭-Zauber auf G! Tippe G + ♭ (= ges) links daneben an!" },
    { modus: "zauber", stamm: "A", ziel: "as",  frage: "♭-Zauber auf A! Tippe A + ♭ (= as) links daneben an!" },
    { modus: "zauber", stamm: "H", ziel: "b",   frage: "♭-Zauber auf H! Tippe H + ♭ (= b) links daneben an!" },
    { modus: "schatz", ziel: "des", frage: "💎 Schatzsuche: Wo versteckt sich das «des»?" },
    { modus: "schatz", ziel: "es",  frage: "💎 Schatzsuche: Wo versteckt sich das «es»?" },
    { modus: "schatz", ziel: "ges", frage: "💎 Schatzsuche: Wo versteckt sich das «ges»?" },
    { modus: "schatz", ziel: "as",  frage: "💎 Schatzsuche: Wo versteckt sich das «as»?" },
    { modus: "schatz", ziel: "b",   frage: "💎 Schatzsuche: Wo versteckt sich das «b»?" }
  ));
  let idx = 0, letzterFund = "", gesperrt = false;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_3", 140, "♭-Tasten-Entdecker! 💎", "Du findest alle 5 ♭-Töne (des, es, ges, as, b) blitzschnell!");
      return;
    }
    const r = runden.at(idx);
    const edelsteine = runden.map((_, i) => i < idx ? "💎" : "▫️").join(" ");
    const labels = letzterFund ? { [letzterFund]: "💎 " + letzterFund } : {};

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.3 Halbton-Fahrstuhl &amp; ♭-Schatzsuche</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:22px; letter-spacing:2px; margin:6px 0; background:#f8fafc; border-radius:12px; padding:6px;">${edelsteine}</div>
        ${hinweis ? `<div style="font-weight:800; color:#0d9488; margin-top:4px;">${hinweis}</div>` : ""}
        <p class="quiz-hint" style="font-size:19px; margin-top:4px;">${r.frage}</p>
        ${baueKap15KlangKlaviatur({
          onSchwarzClick: "checkKap15_3Schwarz",
          markierteWeisse: r.modus === "zauber" ? r.stamm : "",
          markierteSchwarze: letzterFund ? Array.of(letzterFund) : Array.of(),
          labelsAufSchwarz: labels
        })}
      </div>`;
  };

  window.checkKap15_3Schwarz = (tonName, midi) => {
    if (gesperrt) return;
    const r = runden.at(idx);
    klavierAudio.spieleMidi(midi, 0.55);
    if (tonName === r.ziel) {
      gesperrt = true;
      letzterFund = tonName;
      render(`💎 Gefunden! Das ist ${tonName}!`);
      setTimeout(() => { letzterFund = ""; gesperrt = false; idx++; render(); }, 1300);
    } else {
      klavierAudio.spieleQuietsch();
      const info = KAP15_SCHWARZE.find((s) => s.name === r.ziel);
      render(`❌ Das war ${tonName}. Gesucht ist ${r.ziel} (links neben ${info.stamm}, ${info.gruppe})!`);
    }
  };
  render();
}

// 15.4 ♭-Kärtchen auf die schwarzen Tasten ziehen (Drag & Drop + Touch)
function starteKap15KaertchenZiehen() {
  const aufgaben = mischeZufallKap15(Array.of(
    Array.of("des", "ges"),
    Array.of("es", "as"),
    Array.of("des", "es", "b"),
    Array.of("ges", "as", "b"),
    Array.of("des", "es", "ges", "as", "b")
  ));
  let rundeIdx = 0, geloest = {}, ausgewaehlt = "";

  const render = (hinweis = "Ziehe ein ♭-Kärtchen auf die passende schwarze Taste (oder tippe erst Kärtchen, dann Taste)!") => {
    if (rundeIdx >= aufgaben.length) {
      abschliessenSpiel("kap15_4", 160, "♭-Beschrifter-Profi! 🏷️", "Alle 5 ♭-Töne sitzen exakt auf der richtigen schwarzen Taste!");
      return;
    }
    const zielListe = aufgaben.at(rundeIdx);
    const offene = zielListe.filter((t) => !geloest[t]);

    const kaertchenHTML = mischeZufallKap15(offene).map((t) => {
      const info = KAP15_SCHWARZE.find((s) => s.name === t);
      const istAktiv = ausgewaehlt === t;
      return `
        <div draggable="true"
             ondragstart="event.dataTransfer.setData('text/plain', '${t}'); kap15WaehleKaertchen('${t}', false);"
             onclick="kap15WaehleKaertchen('${t}', true)"
             style="padding:12px 22px; border-radius:14px; background:${info.farbe}; color:#ffffff;
                    font-weight:900; font-size:22px; cursor:grab; user-select:none;
                    border:3px solid ${istAktiv ? "#0f172a" : "#ffffff"};
                    transform:${istAktiv ? "scale(1.1)" : "scale(1)"};">
          🏷️ ${t}
        </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.4 ♭-Kärtchen auf Tasten ziehen</span><span>Runde ${rundeIdx + 1} / ${aufgaben.length}</span></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; min-height:62px; margin:10px 0;">${kaertchenHTML}</div>
        ${baueKap15KlangKlaviatur({
          onSchwarzClick: "kap15KlickAufDropTaste",
          markierteSchwarze: Object.keys(geloest),
          labelsAufSchwarz: geloest,
          dropModus: true
        })}
      </div>`;
  };

  const pruefeZuordnung = (kaertchen, tasteName, midi) => {
    if (!kaertchen) { klavierAudio.spieleMidi(midi, 0.45); render("Wähle zuerst oben ein buntes ♭-Kärtchen aus! 🏷️"); return; }
    if (kaertchen === tasteName) {
      klavierAudio.spieleMidi(midi, 0.6);
      geloest[tasteName] = tasteName;
      ausgewaehlt = "";
      if (aufgaben.at(rundeIdx).every((t) => geloest[t])) {
        setTimeout(() => { rundeIdx++; geloest = {}; render("Runde komplett! Weiter geht's! 🎉"); }, 550);
        render(`Perfekt! ${tasteName} sitzt! ✅`);
      } else render(`Klasse! ${tasteName} ist eingerastet! ✅`);
    } else {
      klavierAudio.spieleQuietsch();
      const info = KAP15_SCHWARZE.find((s) => s.name === kaertchen);
      render(`Das war ${tasteName}. Das Kärtchen «${kaertchen}» liegt links neben ${info.stamm}!`);
    }
  };

  window.kap15WaehleKaertchen = (ton, neu) => { ausgewaehlt = ton; if (neu) render(`Kärtchen «${ton}» gewählt – tippe jetzt die schwarze Taste an!`); };
  window.kap15DropAufTaste = (ev, tasteName, midi) => { ev.preventDefault(); pruefeZuordnung(ev.dataTransfer.getData("text/plain") || ausgewaehlt, tasteName, midi); };
  window.kap15KlickAufDropTaste = (tasteName, midi) => pruefeZuordnung(ausgewaehlt, tasteName, midi);
  render();
}
// 15.5 Geheime Zwillinge (♯ = ♭ auf derselben schwarzen Taste, 10 Runden)
function starteKap15Zwillinge() {
  const runden = mischeZufallKap15(Array.of(
    { kreuz: "cis", be: "des", midi: 61 }, { kreuz: "dis", be: "es",  midi: 63 },
    { kreuz: "fis", be: "ges", midi: 66 }, { kreuz: "gis", be: "as",  midi: 68 },
    { kreuz: "ais", be: "b",   midi: 70 }, { kreuz: "cis", be: "des", midi: 61 },
    { kreuz: "fis", be: "ges", midi: 66 }, { kreuz: "ais", be: "b",   midi: 70 },
    { kreuz: "dis", be: "es",  midi: 63 }, { kreuz: "gis", be: "as",  midi: 68 }
  ));
  let idx = 0;

  const render = (hinweis = "Dieselbe schwarze Taste hat zwei Namen! Welcher ♭-Name gehört zu diesem ♯-Ton?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_5", 180, "Zwillings-Detektiv! 👯", "cis=des, dis=es, fis=ges, gis=as, ais=b – du durchschaust alle Geheimnamen!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap15(KAP15_SCHWARZE).map((s) =>
      `<button type="button" class="answer-btn" style="background:#ccfbf1; border-color:#0d9488; color:#134e4a; font-size:21px;" onclick="checkKap15_5('${s.name}', ${s.midi})">${s.name}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.5 Geheime Zwillinge (♯ = ♭)</span><span>${idx + 1} / ${runden.length}</span></div>
        <h2 style="color:#0f766e; margin:6px 0;">${r.kreuz} (♯) = ? (♭)</h2>
        ${baueKap15KlangKlaviatur({ markierteSchwarze: Array.of(r.be), labelsAufSchwarz: { [r.be]: r.kreuz } })}
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">${btns}</div>
      </div>`;
  };

  window.checkKap15_5 = (wahl, midi) => {
    const r = runden.at(idx);
    klavierAudio.spieleMidi(midi, 0.5);
    if (wahl === r.be) { idx++; render("Stimmt genau! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Schau auf die markierte Taste: ${r.kreuz} heisst mit ♭ «${r.be}»!`); }
  };
  render();
}

// 15.6 Boss-Challenge: ♭-Tasten-Meister (10 gemischte Runden)
function starteKap15Boss() {
  const aufgaben = mischeZufallKap15(Array.of(
    { typ: "fehlt", fehlend: "ges", frage: "🕵️ Detektiv-Rätsel: Welcher ♭-Name fehlt beim «?»?" },
    { typ: "fehlt", fehlend: "des", frage: "🕵️ Detektiv-Rätsel: Welche Zwillings-Taste trägt noch das «?»?" },
    { typ: "fehlt", fehlend: "b",   frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt ganz rechts beim «?»?" },
    { typ: "fehlt", fehlend: "es",  frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt direkt links neben E beim «?»?" },
    { typ: "fehlt", fehlend: "as",  frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt mitten in den Drillingen beim «?»?" },
    { typ: "taste", ziel: "ges", frage: "⚡ Schnell-Check: Tippe das «ges» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "b",   frage: "⚡ Schnell-Check: Tippe das «b» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "des", frage: "⚡ Schnell-Check: Tippe das «des» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "as",  frage: "⚡ Schnell-Check: Tippe das «as» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "es",  frage: "⚡ Boss-Finale: Tippe das «es» direkt auf der Klaviatur an!" }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap15_6", 220, "♭-Tasten-Meister! 🏆", "Du beherrschst alle 5 ♭-Töne (Schreibweise & Tastatur) wie ein Profi!");
      return;
    }
    const akt = aufgaben.at(idx);
    const istFehlt = akt.typ === "fehlt";
    const labels = {};
    if (istFehlt) KAP15_SCHWARZE.forEach((s) => { labels[s.name] = s.name === akt.fehlend ? "?" : s.name; });

    const btns = istFehlt ? `<div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">` +
      mischeZufallKap15(KAP15_SCHWARZE).map((s) =>
        `<button type="button" class="answer-btn" style="background:${s.farbe}; border-color:#ffffff; color:#ffffff; font-size:20px;" onclick="checkKap15Boss('${s.name}', ${s.midi})">${s.name}</button>`
      ).join("") + `</div>` : "";

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.6 Boss-Challenge: ♭-Tasten-Meister</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        ${hinweis ? `<div style="font-weight:800; color:#0d9488; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${akt.frage}</p>
        ${baueKap15KlangKlaviatur({ labelsAufSchwarz: labels, onSchwarzClick: "checkKap15Boss" })}
        ${btns}
      </div>`;
  };

  window.checkKap15Boss = (tonName, midi) => {
    const akt = aufgaben.at(idx);
    const gesucht = akt.fehlend || akt.ziel;
    klavierAudio.spieleMidi(midi, 0.55);
    if (tonName === gesucht) { idx++; render("Boss-Punkt geholt! ✅"); }
    else {
      klavierAudio.spieleQuietsch();
      const info = KAP15_SCHWARZE.find((s) => s.name === gesucht);
      render(`Fast! Gesucht war ${gesucht} (${info.stamm} + ♭, ${info.gruppe}).`);
    }
  };
  render();
}
