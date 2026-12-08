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

function baueKap14Klaviatur(callbackName) {
  const weisseToene = Array.of(
    { ton: "c",  midi: 48 }, { ton: "d",  midi: 50 }, { ton: "e",  midi: 52 },
    { ton: "f",  midi: 53 }, { ton: "g",  midi: 55 }, { ton: "a",  midi: 57 },
    { ton: "h",  midi: 59 }, { ton: "c'", midi: 60 }, { ton: "d'", midi: 62 }
  );
  const schwarzePositionen = Array.of(
    { idx: 0, midi: 49 }, { idx: 1, midi: 51 },
    { idx: 3, midi: 54 }, { idx: 4, midi: 56 }, { idx: 5, midi: 58 },
    { idx: 7, midi: 61 }
  );

  const wBreite = 56, wHoehe = 160, gesamtBreite = weisseToene.length * wBreite;
  const weisseSVG = weisseToene.map((t, i) => `
    <rect x="${i * wBreite}" y="0" width="${wBreite}" height="${wHoehe}" rx="0" ry="6"
          fill="#ffffff" stroke="#1e293b" stroke-width="2" style="cursor:pointer;"
          onclick="${callbackName}('${t.ton.replace("'", "\\'")}', ${t.midi})" />
    ${t.ton === "c'" ? `<text x="${i * wBreite + wBreite / 2}" y="${wHoehe - 12}" text-anchor="middle" font-size="15" font-weight="900" fill="#e11d48" pointer-events="none">c'</text>` : ""}
  `).join("");

  const schwarzeSVG = schwarzePositionen.map((s) => `
    <rect x="${(s.idx + 1) * wBreite - 16}" y="0" width="32" height="98" rx="0" ry="5"
          fill="#0f172a" stroke="#020617" stroke-width="1.5" style="cursor:pointer;"
          onclick="klavierAudio.spieleMidi(${s.midi}, 0.45); klavierAudio.spieleQuietsch();" />
  `).join("");

  return `
    <svg data-c-svg-markiert="1" viewBox="0 0 ${gesamtBreite} ${wHoehe}" style="width:100%; max-width:520px; height:auto; display:block; margin:12px auto; border-radius:10px; box-shadow:0 4px 12px rgba(15,23,42,0.12); user-select:none;">
      ${weisseSVG}
      ${schwarzeSVG}
    </svg>`;
}

function baueKap14SchneemannSVG() {
  const yLinie = (st) => 145 - st * 10;
  const linien = Array.of(0, 2, 4, 6, 8).map((st) =>
    `<line x1="22" y1="${yLinie(st)}" x2="365" y2="${yLinie(st)}" stroke="${st === 6 ? "#0284c7" : "#334155"}" stroke-width="${st === 6 ? "3.5" : "2.3"}" stroke-linecap="round" />`
  ).join("");
  const sx = 235, yF = yLinie(6), yA = yLinie(8), yC = yLinie(10);

  return `
    <svg viewBox="0 0 390 185" style="width:100%; max-width:410px; height:auto; background:#fff; border:2px solid #bae6fd; border-radius:16px; display:block; margin:8px auto;">
      ${linien}
      <text x="32" y="122" font-size="88" font-family="serif" fill="#0f172a">𝄢</text>
      <circle cx="94" cy="${yF - 10}" r="4.5" fill="#0284c7" />
      <circle cx="94" cy="${yF + 10}" r="4.5" fill="#0284c7" />
      <text x="108" y="${yF + 4}" font-size="13" font-weight="900" fill="#0284c7">f-Linie</text>
      <line x1="${sx - 24}" y1="${yC}" x2="${sx + 24}" y2="${yC}" stroke="#0f172a" stroke-width="2.5" />
      <ellipse cx="${sx}" cy="${yF}" rx="15" ry="9.5" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />
      <ellipse cx="${sx}" cy="${yA}" rx="13.5" ry="9" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />
      <ellipse cx="${sx}" cy="${yC}" rx="12" ry="8.5" fill="#ffffff" stroke="#0284c7" stroke-width="3.2" />
      <line x1="${sx - 14}" y1="${yC - 11}" x2="${sx + 14}" y2="${yC - 11}" stroke="#0f172a" stroke-width="2.5" />
      <rect x="${sx - 8}" y="${yC - 21}" width="16" height="10" rx="2" fill="#0f172a" />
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
    text: "Jetzt überträgst du die Noten aus dem Bassschlüssel direkt auf die Klaviatur! Orientiere dich am roten Anker <b>c'</b> und gehe von dort nach links zu <b>h, a, g, f</b> oder nach rechts zu <b>d'</b>.",
    merksatz: "💡 <b>Tasten-Trick:</b> Das <b>f</b> liegt immer direkt links vor der Drilling-Gruppe der schwarzen Tasten!",
    mitSchneemann: false
  },
  5: {
    titel: "14.5 Linke-Hand-Melodien spielen",
    icon: "🎶",
    farbe: "#0d9488",
    text: "Spiele <b>8 bekannte Melodien</b> im Bassschlüssel! Die Note, die gerade dran ist, leuchtet immer <b>blau</b> auf – bereits gespielte Noten werden <b>grün</b>. Weisse (leere) Notenköpfe sind Halbe Noten (2 Schläge)!",
    merksatz: "💡 <b>Spiel-Tipp:</b> Achte auf schwarze Viertelnoten (1 Schlag) und weisse Halbe Noten (2 Schläge)!",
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

// 14.1 Der Bass-Schneemann (f - a - c')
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
// 14.2 Die Schneemann-Lücken (g & h + Anker)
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

// 14.3 Der Schneemann-Hut (d') & alle 6 Töne
function starteKap14AlleSechs() {
  const hut = BASS_NOTEN_14.at(5);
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

// 14.4 Bass-Note auf dem Klavier finden (f bis d')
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
// 14.5 Linke-Hand-Melodien spielen (mit weissen Halben Noten)
function starteKap14BassMelodien() {
  const melodien = Array.of(
    { titel: "1. Der Bass-Schneemann", noten: Array.of({ ton: "f", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "f", schlaege: 2 }) },
    { titel: "2. Schneemann mit Hut", noten: Array.of({ ton: "f", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "d'", schlaege: 1 }, { ton: "c'", schlaege: 2 }) },
    { titel: "3. Alle meine Entchen (ab g)", noten: Array.of({ ton: "g", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "h", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "d'", schlaege: 2 }, { ton: "d'", schlaege: 2 }) },
    { titel: "4. Hänschen klein (ab d')", noten: Array.of({ ton: "d'", schlaege: 1 }, { ton: "h", schlaege: 1 }, { ton: "h", schlaege: 2 }, { ton: "c'", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "a", schlaege: 2 }) },
    { titel: "5. Morgen kommt der Weihnachtsmann (ab f)", noten: Array.of({ ton: "f", schlaege: 1 }, { ton: "f", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "d'", schlaege: 1 }, { ton: "d'", schlaege: 1 }, { ton: "c'", schlaege: 2 }) },
    { titel: "6. Auf und ab von f bis d'", noten: Array.of({ ton: "f", schlaege: 1 }, { ton: "g", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "h", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "d'", schlaege: 2 }) },
    { titel: "7. Kuckuck ruft im Bass", noten: Array.of({ ton: "c'", schlaege: 1 }, { ton: "a", schlaege: 2 }, { ton: "c'", schlaege: 1 }, { ton: "a", schlaege: 2 }) },
    { titel: "8. Grosses Linke-Hand-Finale", noten: Array.of({ ton: "d'", schlaege: 1 }, { ton: "c'", schlaege: 1 }, { ton: "h", schlaege: 1 }, { ton: "a", schlaege: 1 }, { ton: "g", schlaege: 1 }, { ton: "f", schlaege: 2 }) }
  );

  let mIdx = 0, schritt = 0;

  const render = (hinweis = "") => {
    if (mIdx >= melodien.length) {
      abschliessenSpiel("kap14_5", 180, "Linke-Hand-Virtuose! 🎶", "Alle 8 Bassschlüssel-Melodien fehlerfrei gespielt!");
      return;
    }
    const mel = melodien.at(mIdx);
    const notenObjs = mel.noten.map((n, i) => {
      const info = BASS_NOTEN_14.find((b) => b.ton === n.ton);
      return {
        stufe: info.stufe,
        schlaege: n.schlaege,
        dauer: n.schlaege,
        typ: n.schlaege === 2 ? "halbe" : "viertel",
        farbe: i < schritt ? "#16a34a" : i === schritt ? "#0284c7" : "#1e293b"
      };
    });

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>14.5 ${mel.titel}</span><span>${mIdx + 1} / ${melodien.length}</span></div>
        <div id="kap14-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis || "Spiele die blau markierte Note auf der Bass-Klaviatur!"}</p>
        ${baueKap14Klaviatur("checkKap14_5")}
      </div>`;
    renderNotenSystem("kap14-noten-box", { schluessel: "bass", noten: notenObjs, zeigeSpickzettel: false });

    setTimeout(() => {
      const box = document.getElementById("kap14-noten-box");
      const svg = box && box.querySelector("svg");
      if (!svg) return;
      const ellipsen = svg.querySelectorAll("ellipse");
      notenObjs.forEach((n, i) => {
        if (n.schlaege === 2 && ellipsen[i]) {
          const stroke = ellipsen[i].getAttribute("fill") || n.farbe;
          ellipsen[i].setAttribute("fill", "#ffffff");
          ellipsen[i].setAttribute("stroke", stroke);
          ellipsen[i].setAttribute("stroke-width", "3");
        }
      });
      // Alle waagerechten Noten- & Hilfslinien über die weissen Notenköpfe legen
      svg.querySelectorAll("line").forEach((l) => {
        if (l.getAttribute("y1") === l.getAttribute("y2")) {
          svg.appendChild(l);
        }
      });
    }, 0);


  };

  window.checkKap14_5 = (ton, midi) => {
    const mel = melodien.at(mIdx);
    const ziel = mel.noten.at(schritt);
    klavierAudio.spieleMidi(midi, ziel.schlaege === 2 ? 0.95 : 0.55);
    if (ton === ziel.ton) {
      schritt++;
      if (schritt >= mel.noten.length) { mIdx++; schritt = 0; render("Melodie geschafft! Weiter zur nächsten! 🎉"); }
      else render(`Super (${ton})! Jetzt die nächste blaue Note!`);
    } else {
      klavierAudio.spieleQuietsch();
      const info = BASS_NOTEN_14.find((n) => n.ton === ziel.ton);
      render(`Das war ${ton}. ${info.merkspruch}`);
    }
  };
  render();
}

// 14.6 Boss-Challenge: Bassschlüssel-Meister (f bis d')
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
