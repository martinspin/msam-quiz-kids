// =========================================================
// KAPITEL 44: Triolen – Drei auf einen Streich!
// =========================================================

// Zeichnet 1 Schlag als Triole ("triole": 3 Köpfe + Balken + "3") oder normale Achtel ("achtel": 2 Köpfe + Balken)
function baueKap44TriolenSVG(typ = "triole", silbenText = "") {
  const breite = 560, hoehe = 152;
  let svg = `<svg viewBox="0 0 ${breite} ${hoehe}" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;">`;
  svg += `<line x1="20" y1="84" x2="${breite - 20}" y2="84" stroke="#94a3b8" stroke-width="2" />`;

  const anzahl = typ === "triole" ? 3 : 2;
  const schritt = typ === "triole" ? 90 : 130;
  const startX = 280 - ((anzahl - 1) * schritt) / 2;
  const farbe = typ === "triole" ? "#0d9488" : "#1e293b";
  const xErster = startX, xLetzter = startX + (anzahl - 1) * schritt;

  svg += `<line x1="${xErster + 7}" y1="34" x2="${xLetzter + 9.5}" y2="34" stroke="${farbe}" stroke-width="6.5"/>`;

  if (typ === "triole") {
    const mitteX = (xErster + xLetzter) / 2 + 8;
    svg += `<path d="M ${xErster + 6} 24 L ${xErster + 6} 18 L ${mitteX - 14} 18 M ${mitteX + 14} 18 L ${xLetzter + 10} 18 L ${xLetzter + 10} 24" fill="none" stroke="#0d9488" stroke-width="2.4" stroke-linecap="round"/>`;
    svg += `<text x="${mitteX}" y="23" font-size="16" font-weight="900" fill="#0d9488" text-anchor="middle">3</text>`;
  }

  const silben = silbenText ? silbenText.split("-") : Array.of();
  for (let i = 0; i < anzahl; i++) {
    const x = startX + i * schritt;
    svg += `<ellipse cx="${x}" cy="84" rx="10" ry="7.4" transform="rotate(-15 ${x} 84)" fill="${farbe}"/>`;
    svg += `<line x1="${x + 8.5}" y1="84" x2="${x + 8.5}" y2="34" stroke="${farbe}" stroke-width="2.8"/>`;
    if (silben[i]) svg += `<text x="${x + 4}" y="124" font-size="16" font-weight="900" fill="${farbe}" text-anchor="middle">${silben[i]}</text>`;
  }
  return `${svg}</svg>`;
}

// Spielt 2 Schläge im ruhigen Kinder-Tempo vor: Triole (3 pro Schlag) vs. normale Achtel (lo-li, 2 pro Schlag)
function spieleKap44Triole(typ = "triole", beatMs = 880) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  const teiler = typ === "triole" ? 3 : 2;
  for (let schlag = 0; schlag < 2; schlag++) {
    for (let i = 0; i < teiler; i++) {
      const zeit = (schlag + i / teiler) * beatMs;
      setTimeout(() => klavierAudio.spieleMidi(i === 0 ? 76 : 67, 0.24, i === 0 ? 0.95 : 0.62), zeit);
    }
  }
}
const KAP44_INTROS = {
  1: {
    titel: "44.1 Triolen-Uhr: Drei auf einen Streich («Tri-o-le»)",
    icon: "⏱️",
    farbe: "#0d9488",
    text: "Normalerweise passen in einen Viertelschlag <b>2 Achtel</b> (<i>«lo-li»</i>). Bei einer <b>Triole</b> teilen sich aber <b>3 exakt gleichmässige Töne</b> diesen einen Schlag – wie ein runder 3er-Schwung!",
    merksatz: "💡 <b>Zauberwort:</b> Sprich auf 1 Schlag rund <b>«Tri-o-le»</b> (oder <i>«A-na-nas»</i>) und achte auf die kleine <b>«3»</b> über dem Balken!",
    typ: "triole",
    silben: "Tri-o-le",
    klangText: "🔊 Triole (Tri-o-le) anhören"
  },
  2: {
    titel: "44.2 Notenbild- & Gehör-Check: Tri-o-le (3er) vs. lo-li (2er)",
    icon: "🎼",
    farbe: "#2563eb",
    text: "Im Notenbild erkennst du normale Achtel an <b>2 Köpfen unter einem Balken</b> ohne Zahl – die <b>Triole</b> hat <b>3 Köpfe unter einem Balken plus die kleine «3»</b>. Wichtig: Beide dauern insgesamt genau <b>1 Viertelschlag</b>!",
    merksatz: "💡 <b>Hör-Unterschied:</b> <b>lo-li</b> = 2 gerade Schritte (1 – 2) • <b>Tri-o-le</b> = 3 rollende Drittel (1 – 2 – 3)!",
    typ: "achtel",
    silben: "lo-li",
    klangText: "🔊 Normale Achtel (lo-li) anhören"
  },
  3: {
    titel: "44.3 Tap-Spiel 1: Tri-o-le & da im Takt mitklatschen",
    icon: "🥁",
    farbe: "#14b8a6",
    text: "Jetzt geht’s auf die Live-Spur! Sprich die Silben über den Noten leise mit und tippe (oder drücke die <b>Leertaste</b>) jeden einzelnen Ton in der Zielzone: <b>1x</b> bei <i>«da»</i> und <b>3x</b> rollend bei <i>«Tri-o-le»</i>!",
    merksatz: "💡 <b>Rhythmus-Tipp:</b> Lass bei <b>Tri-o-le</b> alle drei Taps gleichmässig fliessen – nicht zu hastig und nicht stocken!",
    typ: "triole",
    silben: "Tri-o-le",
    klangText: "🔊 Tri-o-le Tempo vorhören"
  },
  4: {
    titel: "44.4 Tap-Spiel 2: Tri-o-le (3er) & lo-li (2er) im direkten Wechsel",
    icon: "⚡",
    farbe: "#0284c7",
    text: "Die Schaukel-Übung: Hier wechseln sich <b>lo-li (2 Taps pro Schlag)</b> und <b>Tri-o-le (3 Taps pro Schlag)</b> direkt ab! Bleib im ruhigen Viertelpuls und schalte sauber zwischen 2er- und 3er-Unterteilung um.",
    merksatz: "💡 <b>Silben-Kompass:</b> Lies immer die Silben unter den Köpfen mit: <b>«lo-li | Tri-o-le | lo-li | Tri-o-le»</b>!",
    typ: "triole",
    silben: "A-na-nas",
    klangText: "🔊 Triolen-Schwung vorhören"
  },
  5: {
    titel: "44.5 Tap-Spiel 3: Drachen-Groove – da, lo-li & Tri-o-le im Mix",
    icon: "🐉",
    farbe: "#d97706",
    text: "Alle drei Bausteine vereint: <b>da (1)</b>, <b>lo-li (2)</b> und <b>Tri-o-le (3)</b> fliegen nacheinander durch die Zielzone! Halte den Grundschlag stabil und meistere alle 3 Runden.",
    merksatz: "💡 <b>Blick nach vorn:</b> Schau auf die Balken – ohne Zahl = 2 Taps (<b>lo-li</b>), mit kleiner <b>3</b> = 3 Taps (<b>Tri-o-le</b>)!",
    typ: "triole",
    silben: "Tri-o-le",
    klangText: "🔊 Triole vorhören"
  },
  6: {
    titel: "44.6 Triolen-Meisterprüfung (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 8 Prüfungsfragen zu <b>Triolen («Drei auf einen Streich»)</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und schalte das grosse Drachen-Finale der Stufe 7 frei!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> 1 Triole = 3 gleichmässige Töne auf 1 Schlag (mit kleiner «3») = genauso lang wie lo-li!",
    typ: "triole",
    silben: "Tri-o-le",
    klangText: "🔊 Tri-o-le anhören"
  }
};

function zeigeKap44Intro(nr, startFn) {
  const info = KAP44_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(44)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        ${baueKap44TriolenSVG(info.typ, info.silben)}
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap44-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:14px; padding:12px 16px; font-size:14px; color:#115e59; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap44-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap44-intro-sound").onclick = () => spieleKap44Triole(info.typ);
  document.getElementById("btn-kap44-intro-start").onclick = () => startFn();
}

// 44.1 Triolen-Uhr: Drei auf einen Streich (Tri-o-le) verstehen – 8 Übungen
function starteKap44Uhr(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(1, () => starteKap44Uhr(true)); return; }
  const fragen = Array.of(
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 1: Wie viele gleichmässige Töne passen bei einer Triole in EINEN einzigen Viertelschlag?", opt: Array.of("3 Töne (Tri-o-le)", "2 Töne (lo-li)", "4 Töne", "1 Ton"), richtig: 0 },
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 2: Welche kleine Zahl steht bei einer Triole immer über oder unter der 3er-Gruppe?", opt: Array.of("Eine 2", "Eine 3", "Eine 4", "Eine 6"), richtig: 1 },
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 3: Welches 3-silbige Zauberwort hilft dir, eine Triole rund auf 1 Schlag zu sprechen?", opt: Array.of("lo-li", "bon-bon", "Tri-o-le (oder A-na-nas)", "gum-mi-bärch-en"), richtig: 2 },
    { typ: "achtel", silben: "lo-li", frage: "Schritt 4: Wie viele normale Achtel (lo-li) passen sonst in EINEN Viertelschlag?", opt: Array.of("3 Achtel", "4 Achtel", "1 Achtel", "2 Achtel"), richtig: 3 },
    { typ: "triole", silben: "A-na-nas", frage: "Schritt 5: Was bedeutet «Triole» (Drei auf einen Streich)?", opt: Array.of("3 gleichmässige Noten teilen sich 1 Schlag (statt 2)", "3 Schläge Pause", "Dreimal so laut spielen", "3 Takte wiederholen"), richtig: 0 },
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 6: Wie lange dauern alle 3 Noten einer Achtel-Triole zusammen?", opt: Array.of("3 volle Schläge", "Genau 1 Viertelschlag (genauso lang wie lo-li)", "4 volle Schläge", "2 halbe Noten"), richtig: 1 },
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 7: Wie sind die 3 Töne innerhalb einer Triole verteilt?", opt: Array.of("Vorne lang, hinten kurz", "Vorne kurz, hinten lang", "Alle 3 sind exakt gleich lang und rund", "Mit Pausen dazwischen"), richtig: 2 },
    { typ: "triole", silben: "Tri-o-le", frage: "Schritt 8: Wenn in einem 4/4-Takt auf JEDEM der 4 Schläge eine Triole steht – wie viele Töne erklingen im ganzen Takt?", opt: Array.of("4 Töne", "8 Töne", "10 Töne", "12 Töne (4 × 3)"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap44_1", 140, "Triolen-Uhr-Champion! ⏱️🐉", "8 von 8! Du hast «Drei auf einen Streich» (Tri-o-le) komplett verstanden!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap44_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>44.1 Triolen-Uhr</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        ${baueKap44TriolenSVG(akt.typ, akt.silben)}
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap44Triole('${akt.typ}')">🔊 Klang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Triole = 3 gleichmässige Noten auf 1 Schlag (mit kleiner «3»)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap44_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap44Triole(akt.typ); idx++; render("Triolen-Treffer! ⏱️✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Denk an «Tri-o-le» = 3 gleichmässige Töne auf 1 Schlag! ❌"); }
  };
  render();
}
// 44.2 Theorie 2: Notenbild- & Gehör-Check (Tri-o-le vs. lo-li) – 8 Übungen
function starteKap44Noten(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(2, () => starteKap44Noten(true)); return; }
  const fragen = Array.of(
    { typ: "triole", silben: "Tri-o-le", hoerTest: false, frage: "Check 1: Drei Noten unter einem Balken mit kleiner «3» darüber – wie heisst diese Figur?", opt: Array.of("Achtel-Triole (Tri-o-le)", "Zwei normale Achtel (lo-li)", "Viertelnote (da)", "Halbe Note (bon-bon)"), richtig: 0 },
    { typ: "achtel", silben: "lo-li", hoerTest: false, frage: "Check 2: Zwei Noten unter einem Balken OHNE kleine «3» – wie sprechen wir sie?", opt: Array.of("Tri-o-le", "lo-li (2 normale Achtel)", "gum-mi-bärch-en", "da-a-li"), richtig: 1 },
    { typ: "triole", silben: "", hoerTest: true, frage: "Check 3 (Hör-Test): Klick auf «Anhören» – rollt hier eine 3er-Triole oder ein 2er-Schritt (lo-li)?", opt: Array.of("2er-Schritt (lo-li)", "3er-Schwung (Tri-o-le)", "Nur 1 langer Ton", "Pause"), richtig: 1 },
    { typ: "achtel", silben: "", hoerTest: true, frage: "Check 4 (Hör-Test): Klick auf «Anhören» – hörst du 2 gerade Achtel (lo-li) oder 3 Triolen-Töne?", opt: Array.of("3 Triolen-Töne (Tri-o-le)", "4 schnelle Töne", "2 gerade Achtel (lo-li)", "Nur 1 Ton"), richtig: 2 },
    { typ: "triole", silben: "A-na-nas", hoerTest: false, frage: "Check 5: Woran erkennst du im Notenbild SOFORT eine Triole?", opt: Array.of("An einem leeren weissen Kopf", "An einem Punkt hinter der Note", "An der kleinen «3» über oder unter der 3er-Gruppe", "An zwei Balken"), richtig: 2 },
    { typ: "achtel", silben: "lo-li", hoerTest: false, frage: "Check 6: Was dauert länger: Eine Triole (3 Noten) oder zwei normale Achtel (lo-li)?", opt: Array.of("Die Triole ist doppelt so lang", "lo-li ist länger", "Beide dauern exakt gleich lang (genau 1 Schlag)!", "Die Triole dauert 3 Schläge"), richtig: 2 },
    { typ: "triole", silben: "", hoerTest: true, frage: "Check 7 (Hör-Test): Sprich leise mit – passt «Tri-o-le» oder «lo-li» zu diesem Klang?", opt: Array.of("lo-li (2 Töne pro Schlag)", "Tri-o-le (3 Töne pro Schlag)", "da (1 Ton pro Schlag)", "bon-bon"), richtig: 1 },
    { typ: "achtel", silben: "lo-li", hoerTest: false, frage: "Check 8: Wie viele Töne stehen in einem 4/4-Takt bei «lo-li · Tri-o-le · lo-li · Tri-o-le» insgesamt?", opt: Array.of("8 Töne", "12 Töne", "10 Töne (2 + 3 + 2 + 3)", "6 Töne"), richtig: 2 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap44_2", 150, "Noten- & Gehör-Adlerauge! 🎼👂", "8 von 8! Jetzt bist du bereit für die 3 Live-Tap-Spiele!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap44_2(${i})">${o}</button>`).join("");
    const visual = akt.hoerTest
      ? `<div style="font-size:44px; margin:8px 0;">👂🎶</div>`
      : baueKap44TriolenSVG(akt.typ, akt.silben);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>44.2 Notenbild & Gehör</span><span>Check ${idx + 1} / ${fragen.length}</span></div>
        ${visual}
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#0d9488;" onclick="spieleKap44Triole('${akt.typ}')">🔊 Anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Vergleiche den runden 3er-Schwung (Tri-o-le) mit dem 2er-Schritt (lo-li)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
    if (akt.hoerTest) setTimeout(() => spieleKap44Triole(akt.typ), 250);
  };

  window.checkKap44_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap44Triole(akt.typ); idx++; render("Volltreffer! 🎼✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Hör und schau genau: 2 Töne (lo-li) oder 3 Töne (Tri-o-le)? ❌"); }
  };
  render();
}
// Gemeinsame Live-Tap-Engine für Triolen ("triole"), normale Achtel ("achtel") & Viertel ("da")
// Gemeinsame Live-Tap-Engine für Triolen ("triole"), normale Achtel ("achtel") & Viertel ("da")
function starteKap44TapEngine(cfg) {
  let songIdx = 0, animId = null, aktiv = false, startZeit = 0, notenListe = Array.of(), gedrueckt = false;
  const pxProBeat = 135, zielX = 85;

  const stopSong = () => {
    aktiv = false; gedrueckt = false;
    if (typeof klavierAudio !== "undefined" && klavierAudio.stopAlle) klavierAudio.stopAlle();
    if (animId) cancelAnimationFrame(animId);
  };

  const starteSong = () => {
    stopSong();
    const song = cfg.songs.at(songIdx);
    const beatMs = 60000 / (song.bpm || 56);
    const vorlauf = 4;
    notenListe = Array.of();

    song.seq.forEach((typ, schlagIdx) => {
      const schlagBeat = vorlauf + schlagIdx;
      const teiler = typ === "triole" ? 3 : typ === "achtel" ? 2 : 1;
      const silben = typ === "triole" ? Array.of("Tri", "o", "le") : typ === "achtel" ? Array.of("lo", "li") : Array.of("da");
      for (let i = 0; i < teiler; i++) {
        notenListe.push({
          typ,
          pos: i,
          teiler,
          silbe: silben[i],
          beat: schlagBeat + i / teiler,
          neuerTakt: schlagIdx > 0 && schlagIdx % 4 === 0 && i === 0,
          status: "offen"
        });
      }
    });

    const gesamtBeats = vorlauf + song.seq.length + 1;

    for (let b = 0; b < vorlauf; b++) {
      setTimeout(() => {
        if (!aktiv || !document.getElementById(cfg.svgId)) return;
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(b === 0 ? 84 : 79, 0.14, 0.45);
        const msgEl = document.getElementById(cfg.msgId);
        if (msgEl) msgEl.textContent = `🥁 Einzählen (4/4-Takt): ${b + 1} ...`;
      }, b * beatMs);
    }

    song.seq.forEach((typ, schlagIdx) => {
      const sBeat = vorlauf + schlagIdx;
      const teiler = typ === "triole" ? 3 : typ === "achtel" ? 2 : 1;
      for (let i = 0; i < teiler; i++) {
        setTimeout(() => {
          if (!aktiv || !document.getElementById(cfg.svgId)) return;
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
            if (i === 0) klavierAudio.spieleMidi(schlagIdx % 4 === 0 ? 48 : 55, 0.35, 0.45);
            klavierAudio.spieleMidi(i === 0 ? 64 : 60, 0.16, i === 0 ? 0.36 : 0.24);
          }
          const msgEl = document.getElementById(cfg.msgId);
          if (msgEl && !gedrueckt) msgEl.textContent = "🔥 Tippe jeden Ton im Takt («Tri-o-le» = 3x · «lo-li» = 2x · «da» = 1x)!";
        }, (sBeat + i / teiler) * beatMs);
      }
    });

    startZeit = performance.now();
    aktiv = true;

    const loop = (jetzt) => {
      if (!aktiv || !document.getElementById(cfg.svgId)) { stopSong(); return; }
      const aktBeat = (jetzt - startZeit) / beatMs;
      const msgEl = document.getElementById(cfg.msgId);

      let svg = `<line x1="20" y1="78" x2="540" y2="78" stroke="#cbd5e1" stroke-width="3"/>`;
      svg += `<rect x="${zielX - 24}" y="14" width="48" height="108" rx="14" fill="${gedrueckt ? "#bbf7d0" : cfg.zoneFill}" stroke="${cfg.zoneStroke}" stroke-width="3.2"/>`;

      notenListe.forEach((n, idx) => {
        const x = zielX + (n.beat - aktBeat) * pxProBeat;
        if (n.status === "offen" && aktBeat - n.beat > 0.16) n.status = "verpasst";
        if (x < -40 || x > 580) return;

        if (n.neuerTakt) svg += `<line x1="${x - 16}" y1="22" x2="${x - 16}" y2="112" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 3"/>`;

        if (n.pos === 0 && n.teiler > 1) {
          const letzte = notenListe.at(idx + n.teiler - 1);
          if (letzte) {
            const xEnd = zielX + (letzte.beat - aktBeat) * pxProBeat;
            const bFarbe = n.typ === "triole" ? "#0d9488" : "#1e293b";
            svg += `<line x1="${x + 7}" y1="30" x2="${xEnd + 9}" y2="30" stroke="${bFarbe}" stroke-width="6"/>`;
            if (n.typ === "triole") svg += `<text x="${(x + xEnd) / 2 + 8}" y="22" font-size="14" font-weight="900" fill="#0d9488" text-anchor="middle">3</text>`;
          }
        }

        const base = n.typ === "triole" ? "#0d9488" : "#1e293b";
        const f = n.status === "ok" ? "#16a34a" : n.status === "verpasst" ? "#ef4444" : base;
        svg += `<ellipse cx="${x}" cy="78" rx="8.5" ry="6.5" transform="rotate(-15 ${x} 78)" fill="${f}"/>`;
        svg += `<line x1="${x + 7.5}" y1="78" x2="${x + 7.5}" y2="30" stroke="${f}" stroke-width="2.5"/>`;
        svg += `<text x="${x + 4}" y="114" font-size="13" font-weight="900" fill="${f}" text-anchor="middle">${n.silbe}</text>`;
      });

      const el = document.getElementById(cfg.svgId);
      if (el) el.innerHTML = svg;

      if (aktBeat >= gesamtBeats) {
        stopSong();
        const verpasst = notenListe.filter((n) => n.status === "verpasst").length;
        if (verpasst <= Math.max(2, Math.floor(notenListe.length * 0.25))) {
          songIdx++;
          if (songIdx >= cfg.songs.length) { window.onkeydown = null; cfg.onFertig(); }
          else renderUI(`Stark! Runde ${songIdx}/${cfg.songs.length} geschafft – weiter geht's! ✅`);
        } else {
          if (msgEl) msgEl.textContent = "Fast! Tippe im Takt mit – neuer Versuch startet!";
          setTimeout(starteSong, 950);
        }
        return;
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
  };

  const renderUI = (msg = "") => {
    const song = cfg.songs.at(songIdx);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${song.titel}</span><span>Runde ${songIdx + 1} / ${cfg.songs.length}</span></div>
        <svg id="${cfg.svgId}" viewBox="0 0 560 134" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;"></svg>
        <p id="${cfg.msgId}" class="quiz-hint" style="font-weight:700;">${msg || "🥁 Tippe jeden Ton im Takt («Tri-o-le» · «lo-li» · «da»)!"}</p>
        <button id="${cfg.padId}" onpointerdown="${cfg.tapFnName}Down()" onpointerup="${cfg.tapFnName}Up()"
          style="width:100%; max-width:350px; height:114px; margin-top:8px; border-radius:22px; border:3px solid ${cfg.btnBorder}; background:${cfg.btnBg}; color:#fff; font-size:22px; font-weight:900; box-shadow:0 6px 0 ${cfg.btnShadow}; cursor:pointer; touch-action:none; user-select:none;">
          🥁 IM TAKT TIPPEN!
        </button>
      </div>`;
    starteSong();
  };

  window[cfg.tapFnName + "Down"] = () => {
    if (gedrueckt) return; gedrueckt = true;
    const pad = document.getElementById(cfg.padId); if (pad) pad.style.transform = "translateY(4px)";
    if (!aktiv) return;
    const aktBeat = (performance.now() - startZeit) / (60000 / (cfg.songs.at(songIdx).bpm || 56));
    const k = notenListe.find((n) => n.status === "offen" && Math.abs(aktBeat - n.beat) <= 0.16);
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(k && k.pos === 0 ? 76 : 67, 0.2, k && k.pos === 0 ? 0.95 : 0.65);
    if (k) k.status = "ok";
  };
  window[cfg.tapFnName + "Up"] = () => { gedrueckt = false; const pad = document.getElementById(cfg.padId); if (pad) pad.style.transform = "translateY(0)"; };
  window.onkeydown = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) { e.preventDefault(); if (!e.repeat) window[cfg.tapFnName + "Down"](); } };
  window.onkeyup = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) window[cfg.tapFnName + "Up"](); };
  renderUI();
}


// 44.3 Tap-Spiel 1: Tri-o-le & da im Takt mitklatschen (3 Runden)
function starteKap44Tap1(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(3, () => starteKap44Tap1(true)); return; }
  starteKap44TapEngine({
    svgId: "kap44-svg-3", msgId: "kap44-msg-3", padId: "kap44-pad-3", tapFnName: "tapKap44_3",
    zoneFill: "#ccfbf1", zoneStroke: "#0d9488", btnBorder: "#0f766e", btnBg: "linear-gradient(135deg,#14b8a6,#0f766e)", btnShadow: "#115e59",
    songs: Array.of(
      { titel: "44.3 Runde 1: Tri-o-le & da Einstieg", bpm: 50, seq: Array.of("da", "triole", "da", "triole", "da", "triole", "da", "da") },
      { titel: "44.3 Runde 2: Doppel-Triolen", bpm: 55, seq: Array.of("triole", "triole", "da", "da", "triole", "triole", "da", "da") },
      { titel: "44.3 Runde 3: Triolen-Flug", bpm: 60, seq: Array.of("triole", "da", "triole", "triole", "da", "triole", "da", "da") }
    ),
    onFertig: () => abschliessenSpiel("kap44_3", 160, "Triolen-Flug-Starter! ⏱️🎶", "Du hast alle 3 Runden mit Tri-o-le und da im Takt gemeistert!")
  });
}
// 44.4 Tap-Spiel 2: Tri-o-le (3er) & lo-li (2er) im direkten Wechsel (3 Runden)
function starteKap44Tap2(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(4, () => starteKap44Tap2(true)); return; }
  starteKap44TapEngine({
    svgId: "kap44-svg-4", msgId: "kap44-msg-4", padId: "kap44-pad-4", tapFnName: "tapKap44_4",
    zoneFill: "#e0f2fe", zoneStroke: "#0284c7", btnBorder: "#0369a1", btnBg: "linear-gradient(135deg,#0ea5e9,#0369a1)", btnShadow: "#0c4a6e",
    songs: Array.of(
      { titel: "44.4 Runde 1: lo-li & Tri-o-le Einstieg", bpm: 48, seq: Array.of("achtel", "triole", "achtel", "triole", "achtel", "achtel", "triole", "da") },
      { titel: "44.4 Runde 2: Wechsel-Schaukel", bpm: 53, seq: Array.of("triole", "achtel", "triole", "achtel", "triole", "triole", "achtel", "da") },
      { titel: "44.4 Runde 3: Meister-Wechsel", bpm: 58, seq: Array.of("achtel", "achtel", "triole", "triole", "achtel", "triole", "achtel", "da") }
    ),
    onFertig: () => abschliessenSpiel("kap44_4", 170, "2er- & 3er-Wechsel-Champion! ⚡🎶", "Du wechselst im laufenden Takt mühelos zwischen lo-li (2er) und Tri-o-le (3er)!")
  });
}

// 44.5 Tap-Spiel 3: Drachen-Groove – da, lo-li & Tri-o-le im Mix (3 Runden)
function starteKap44Tap3(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(5, () => starteKap44Tap3(true)); return; }
  starteKap44TapEngine({
    svgId: "kap44-svg-5", msgId: "kap44-msg-5", padId: "kap44-pad-5", tapFnName: "tapKap44_5",
    zoneFill: "#fef3c7", zoneStroke: "#d97706", btnBorder: "#b45309", btnBg: "linear-gradient(135deg,#f59e0b,#b45309)", btnShadow: "#78350f",
    songs: Array.of(
      { titel: "44.5 Runde 1: da, lo-li & Tri-o-le Einstieg", bpm: 50, seq: Array.of("da", "achtel", "triole", "da", "da", "triole", "achtel", "da") },
      { titel: "44.5 Runde 2: Drachen-Schwung", bpm: 55, seq: Array.of("triole", "achtel", "da", "triole", "achtel", "triole", "da", "da") },
      { titel: "44.5 Runde 3: Grosses Tap-Finale", bpm: 60, seq: Array.of("achtel", "triole", "triole", "da", "triole", "achtel", "triole", "da") }
    ),
    onFertig: () => abschliessenSpiel("kap44_5", 180, "Drachen-Triolen-Tap-Champion! 🐉🥁", "Alle drei Rhythmus-Bausteine (da, lo-li & Tri-o-le) sitzen im Takt!")
  });
}
// 44.6 Triolen-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap44Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap44Intro(6, () => starteKap44Finale(true)); return; }
  const fragen = Array.of(
    { typ: "triole", silben: "Tri-o-le", frage: "Prüfung 1: Wie viele gleichmässige Töne stehen bei einer Achtel-Triole auf EINEM Schlag?", opt: Array.of("3 Töne", "2 Töne", "4 Töne", "6 Töne"), richtig: 0 },
    { typ: "triole", silben: "Tri-o-le", frage: "Prüfung 2: Welche kleine Zahl steht über oder unter dem Balken einer Triole?", opt: Array.of("Eine 2", "Eine 3", "Eine 4", "Eine 5"), richtig: 1 },
    { typ: "achtel", silben: "lo-li", frage: "Prüfung 3: Wie lange dauert eine ganze Achtel-Triole insgesamt?", opt: Array.of("3 volle Schläge", "4 volle Schläge", "Genau 1 Viertelschlag (wie lo-li)", "2 halbe Noten"), richtig: 2 },
    { typ: "triole", silben: "A-na-nas", frage: "Prüfung 4: Welches 3-silbige Wort passt genau auf eine Triole?", opt: Array.of("lo-li", "da", "gum-mi-bärch-en", "Tri-o-le"), richtig: 3 },
    { typ: "achtel", silben: "lo-li", frage: "Prüfung 5: Was unterscheidet den Triolen-Schwung vom geraden Achtel-Puls (lo-li)?", opt: Array.of("3 gleichmässige Drittel statt 2 gleichmässiger Hälften", "Die Triole wird immer lauter", "Die Triole hat eine Pause in der Mitte", "Es gibt keinen Unterschied"), richtig: 0 },
    { typ: "triole", silben: "Tri-o-le", frage: "Prüfung 6: Wie viele Noten stehen in einem 4/4-Takt bei «lo-li · Tri-o-le · lo-li · Tri-o-le» zusammen?", opt: Array.of("8 Noten", "10 Noten", "12 Noten", "6 Noten"), richtig: 1 },
    { typ: "achtel", silben: "lo-li", frage: "Prüfung 7: Woran erkennst du im Notenbild normale Achtel (lo-li) im Unterschied zur Triole?", opt: Array.of("Sie haben weisse Notenköpfe", "Sie stehen unter der Linie", "Zwei Köpfe unter einem Balken ohne kleine 3", "Sie haben drei Fähnchen"), richtig: 2 },
    { typ: "triole", silben: "Tri-o-le", frage: "Prüfung 8: Wie sind die Abstände zwischen den 3 Tönen einer Triole?", opt: Array.of("Vorne lang, hinten kurz", "Vorne kurz, hinten lang", "Zufällig verteilt", "Exakt gleich lang und rund"), richtig: 3 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔⏱️</div><h2>Triolen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap44Finale(true)">Triolen-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap44_6", 220, "Triolen-Grossmeister:in! 🏆⏱️🐉", "8 von 8! Du beherrschst Theorie, Gehör, Live-Tap & den Wechsel zwischen Tri-o-le und lo-li!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap44_6(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Triolen-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${baueKap44TriolenSVG(akt.typ, akt.silben)}
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap44Triole('${akt.typ}')">🔊 Klang anhören</button>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Drei auf einen Streich – «Tri-o-le» vs. «lo-li»!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap44_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap44Triole(akt.typ); idx++; render("Meistertreffer! ⏱️✅"); }
    else { leben--; if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Daneben! (-1 Herz) ❌"); }
  };
  render();
}
const starteKap44Hoeren = starteKap44Tap1;
const starteKap44Tap = starteKap44Tap2;