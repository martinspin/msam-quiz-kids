// =========================================================
// KAPITEL 45: Der grosse Drachen-Wolkenritt (Stufe-7-Finale)
// =========================================================

function spieleKap45Intervall(m1, m2) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  klavierAudio.spieleMidi(m1, 0.45, 0.75);
  setTimeout(() => klavierAudio.spieleMidi(m2, 0.55, 0.8), 380);
  setTimeout(() => {
    klavierAudio.spieleMidi(m1, 0.75, 0.65);
    klavierAudio.spieleMidi(m2, 0.75, 0.65);
  }, 820);
}
const KAP45_INTROS = {
  1: {
    titel: "45.1 Etappe 1: Intervall-Radar (Halbtonschritte 1 bis 12)",
    icon: "📏",
    farbe: "#dc2626",
    text: "Auftakt zum grossen Drachen-Wolkenritt! In dieser ersten Etappe prüfst du dein Wissen über alle <b>Halbtonschritte von 1 bis 12</b> – von der kleinen Sekunde bis zur reinen Oktave.",
    merksatz: "💡 <b>Halbton-Spickzettel:</b> kl.2=1 · gr.2=2 · kl.3=3 · gr.3=4 · r.4=5 · r.5=7 · kl.6=8 · gr.6=9 · kl.7=10 · gr.7=11 · r.8=12 HT!",
    klangText: "🔊 Reine Quinte (C – G = 7 HT) anhören",
    spieleFn: () => spieleKap45Intervall(60, 67)
  },
  2: {
    titel: "45.2 Etappe 2: Akkord-Turm (Dur, Moll & Umkehrungen)",
    icon: "🏰",
    farbe: "#9333ea",
    text: "In der zweiten Etappe kletterst du den <b>Akkord-Turm</b> hinauf! Unterscheide strahlende <b>Dur-Dreiklänge (4+3 HT)</b> von weichen <b>Moll-Dreiklängen (3+4 HT)</b> und erkenne Grundstellung, 1. und 2. Umkehrung am untersten Basston.",
    merksatz: "💡 <b>Bass-Check:</b> Unten <b>Grundton</b> = Grundstellung • Unten <b>Terz</b> = 1. Umkehrung (Sextakkord) • Unten <b>Quinte</b> = 2. Umkehrung (Quartsextakkord)!",
    klangText: "🔊 C-Dur Sextakkord (E – G – C) anhören",
    spieleFn: () => spieleKap45Akkord(Array.of(64, 67, 72))
  },
  3: {
    titel: "45.3 Etappe 3: Vier-Vorzeichen-Kompass (bis 6 ♯ & 6 ♭)",
    icon: "🧭",
    farbe: "#2563eb",
    text: "Jetzt navigierst du durch alle <b>12 Stationen des Quintenzirkels</b> bis ganz hinunter zu <b>6 Uhr</b> – inklusive <b>E-Dur (4♯), H-Dur (5♯), Fis-Dur (6♯)</b> sowie <b>As-Dur (4♭), Des-Dur (5♭), Ges-Dur (6♭)</b> und ihren Moll-Parallelen!",
    merksatz: "💡 <b>6-Uhr-Treffpunkt:</b> Ganz unten treffen sich <b>Fis-Dur (6♯)</b> und <b>Ges-Dur (6♭)</b> auf genau denselben Tasten!",
    klangText: "🔊 E-Dur-Akkord (4 Kreuze) anhören",
    spieleFn: () => spieleKap45Akkord(Array.of(64, 68, 71))
  },
  4: {
    titel: "45.4 Etappe 4: Rhythmus-Feuer (Tri-o-le & lo-li im Live-Tap)",
    icon: "🔥",
    farbe: "#0d9488",
    text: "Ab auf die Live-Rhythmusspur! Halte den ruhigen 4/4-Grundschlag stabil und tippe (oder drücke die <b>Leertaste</b>) im fliegenden Wechsel <b>Tri-o-le (3 gleichmässige Töne)</b>, <b>lo-li (2 Achtel)</b> und <b>da (1 Viertel)</b> punktgenau in der Zielzone!",
    merksatz: "💡 <b>Silben-Trick:</b> Lies die Silben unter den Köpfen leise mit – bei der <b>Triole</b> steht immer die kleine <b>«3»</b> über dem Balken!",
    klangText: "🔊 Drachen-Intervall vorhören",
    spieleFn: () => spieleKap45Intervall(60, 72)
  },
  5: {
    titel: "45.5 Drachen-Meisterprüfung: Stufe-7-Finale (10 Fragen · 3 Herzen)",
    icon: "🏆",
    farbe: "#b91c1c",
    text: "Die letzte Prüfung vor dem <b>Stufe-7-Diplom</b>! Bestehe alle <b>10 Abschlussfragen</b> quer durch Intervalle, Dreiklänge, Quintenzirkel, Achtel-Gruppen und Triolen mit deinen <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Wolkenritt-Motto:</b> Ruhig lesen, im Kopf kurz nachzählen und sicher einloggen – du hast alles drauf! 🐉👑",
    klangText: "🔊 Sieger-Akkord (C-Dur) anhören",
    spieleFn: () => spieleKap45Akkord(Array.of(60, 64, 67, 72))
  }
};

function zeigeKap45Intro(nr, startFn) {
  const info = KAP45_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(45)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap45-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fef2f2; border:2px solid #fecaca; border-radius:14px; padding:12px 16px; font-size:14px; color:#7f1d1d; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap45-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap45-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap45-intro-start").onclick = () => startFn();
}

// 45.1 Intervall-Radar: Halbtonschritte & Feinbestimmung – 8 Übungen
function starteKap45Intervalle(skipIntro = false) {
  if (!skipIntro) { zeigeKap45Intro(1, () => starteKap45Intervalle(true)); return; }
  const fragen = Array.of(
    { m1: 60, m2: 63, frage: "Radar 1: Von C nach Es sind es genau 3 Halbtonschritte – welches Intervall ist das?", opt: Array.of("Kleine Terz", "Grosse Terz", "Reine Quarte", "Grosse Sekunde"), richtig: 0 },
    { m1: 60, m2: 64, frage: "Radar 2: Von C nach E sind es genau 4 Halbtonschritte – wie heisst dieses Intervall?", opt: Array.of("Kleine Terz", "Grosse Terz", "Reine Quinte", "Kleine Sekunde"), richtig: 1 },
    { m1: 60, m2: 65, frage: "Radar 3: Von C nach F sind es 5 Halbtonschritte – welches reine Intervall klingt hier?", opt: Array.of("Grosse Terz", "Kleine Sexte", "Reine Quarte", "Reine Quinte"), richtig: 2 },
    { m1: 60, m2: 67, frage: "Radar 4: Von C nach G sind es 7 Halbtonschritte – wie heisst das starke Drachen-Intervall?", opt: Array.of("Reine Quarte", "Grosse Sexte", "Kleine Septime", "Reine Quinte"), richtig: 3 },
    { m1: 60, m2: 61, frage: "Radar 5: Von C nach Des ist es nur 1 einziger Halbtonschritt – wie heisst dieser enge Schritt?", opt: Array.of("Kleine Sekunde", "Grosse Sekunde", "Kleine Terz", "Reine Prime"), richtig: 0 },
    { m1: 60, m2: 68, frage: "Radar 6: Von C nach As sind es 8 Halbtonschritte – welches Intervall ist das?", opt: Array.of("Reine Quinte", "Kleine Sexte", "Grosse Sexte", "Kleine Septime"), richtig: 1 },
    { m1: 60, m2: 70, frage: "Radar 7: Von C nach B sind es 10 Halbtonschritte – welches Intervall erkennst du?", opt: Array.of("Grosse Sexte", "Grosse Septime", "Kleine Septime", "Reine Oktave"), richtig: 2 },
    { m1: 60, m2: 72, frage: "Radar 8: Von c' nach c'' sind es genau 12 Halbtonschritte – wie heisst dieser Sprung?", opt: Array.of("Grosse Septime", "Reine Quinte", "Grosse Sexte", "Reine Oktave"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap45_1", 150, "Intervall-Radar-Champion! 📏🐉", "8 von 8! Alle Halbtonschritte von der kleinen Sekunde bis zur reinen Oktave sitzen!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap45_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>45.1 Intervall-Radar</span><span>Radar ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">📏🐉</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap45Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle die Halbtonschritte genau ab!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap45_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap45Intervall(akt.m1, akt.m2); idx++; render("Volltreffer! 📏✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Zähle die Halbtonschritte noch einmal nach! ❌"); }
  };
  render();
  setTimeout(() => spieleKap45Intervall(fragen.m1, fragen.m2), 250);
}
function spieleKap45Akkord(toene) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.55, 0.7), i * 180));
  setTimeout(() => toene.forEach((m) => klavierAudio.spieleMidi(m, 0.95, 0.58)), 620);
}

// 45.2 Akkord-Turm: Dur, Moll & Umkehrungen – 8 Übungen
function starteKap45Akkorde(skipIntro = false) {
  if (!skipIntro) { zeigeKap45Intro(2, () => starteKap45Akkorde(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(60, 64, 67), frage: "Turm 1: C – E – G (unten grosse Terz, oben kleine Terz) – welcher Dreiklang ist das?", opt: Array.of("C-Dur in Grundstellung", "c-Moll in Grundstellung", "C-Dur 1. Umkehrung", "F-Dur in Grundstellung"), richtig: 0 },
    { toene: Array.of(60, 63, 67), frage: "Turm 2: C – Es – G (unten kleine Terz, oben grosse Terz) – wie heisst dieser Dreiklang?", opt: Array.of("C-Dur in Grundstellung", "c-Moll in Grundstellung", "c-Moll 2. Umkehrung", "G-Dur in Grundstellung"), richtig: 1 },
    { toene: Array.of(64, 67, 72), frage: "Turm 3: E – G – C (die Terz E liegt ganz unten, der Grundton C oben) – welche Stellung ist das?", opt: Array.of("Grundstellung", "2. Umkehrung (Quartsextakkord)", "1. Umkehrung (Sextakkord)", "Vierklang"), richtig: 2 },
    { toene: Array.of(67, 72, 76), frage: "Turm 4: G – C – E (die Quinte G liegt ganz unten) – welche Umkehrung ist das?", opt: Array.of("Grundstellung", "1. Umkehrung (Sextakkord)", "Moll-Dreiklang", "2. Umkehrung (Quartsextakkord)"), richtig: 3 },
    { toene: Array.of(67, 71, 74), frage: "Turm 5: G – H – D – wie viele Halbtonschritte hat jeder Dur-Dreiklang insgesamt von unten bis oben?", opt: Array.of("7 Halbtonschritte (reine Quinte)", "5 Halbtonschritte", "6 Halbtonschritte", "8 Halbtonschritte"), richtig: 0 },
    { toene: Array.of(57, 60, 64), frage: "Turm 6: A – C – E – welcher Dreiklang klingt hier sanft und weich?", opt: Array.of("A-Dur", "a-Moll", "C-Dur", "e-Moll"), richtig: 1 },
    { toene: Array.of(65, 69, 72), frage: "Turm 7: Welcher Ton liegt bei der 1. Umkehrung (Sextakkord) ganz unten im Bass?", opt: Array.of("Der Grundton", "Die Quinte", "Die Terz", "Die Oktave"), richtig: 2 },
    { toene: Array.of(60, 64, 67), frage: "Turm 8: Welcher Ton liegt bei der 2. Umkehrung (Quartsextakkord) ganz unten im Bass?", opt: Array.of("Der Grundton", "Die Terz", "Die Septime", "Die Quinte"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap45_2", 160, "Akkord-Turm-Baumeister:in! 🎹🐉", "8 von 8! Dur, Moll und beide Umkehrungen sitzen bombensicher!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap45_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>45.2 Akkord-Turm</span><span>Stufe ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">🎹🏰</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap45Akkord(Array.of(${akt.toene.join(",")}))">🔊 Akkord anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Achte auf Terz-Schichtung & untersten Ton!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap45_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap45Akkord(akt.toene); idx++; render("Akkord-Treffer! 🎹✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Prüfe Grundton, Terz und Quinte noch einmal! ❌"); }
  };
  render();
  setTimeout(() => spieleKap45Akkord(fragen.toene), 250);
}
// 45.3 Vier-Vorzeichen-Kompass: E-Dur, As-Dur & der ganze Kreis (bis 6 ♯ / 6 ♭) – 8 Übungen
function starteKap45Kompass(skipIntro = false) {
  if (!skipIntro) { zeigeKap45Intro(3, () => starteKap45Kompass(true)); return; }
  const fragen = Array.of(
    { kompass: "4 Uhr · 4 ♯", frage: "Kompass 1: Welche Dur-Tonart hat genau 4 Kreuze (fis, cis, gis, dis)?", opt: Array.of("E-Dur", "A-Dur", "H-Dur", "As-Dur"), richtig: 0 },
    { kompass: "8 Uhr · 4 ♭", frage: "Kompass 2: Welche Dur-Tonart hat genau 4 Bes (b, es, as, des)?", opt: Array.of("Es-Dur", "As-Dur", "Des-Dur", "E-Dur"), richtig: 1 },
    { kompass: "5 Uhr · 5 ♯", frage: "Kompass 3: Auf 5 Uhr rechts im Quintenzirkel stehen 5 Kreuze – welche Dur-Tonart ist das?", opt: Array.of("E-Dur", "Fis-Dur", "H-Dur", "Des-Dur"), richtig: 2 },
    { kompass: "7 Uhr · 5 ♭", frage: "Kompass 4: Auf 7 Uhr links im Quintenzirkel stehen 5 Bes – welche Dur-Tonart ist das?", opt: Array.of("As-Dur", "Ges-Dur", "B-Dur", "Des-Dur"), richtig: 3 },
    { kompass: "6 Uhr · 6 ♯ = 6 ♭", frage: "Kompass 5: Ganz unten auf 6 Uhr treffen sich zwei enharmonisch gleiche Tonarten (6 ♯ = 6 ♭) – welche sind das?", opt: Array.of("Fis-Dur und Ges-Dur", "E-Dur und As-Dur", "H-Dur und Des-Dur", "A-Dur und Es-Dur"), richtig: 0 },
    { kompass: "4 ♯ · Paralleltonart", frage: "Kompass 6: Welche Moll-Tonart ist die Parallele zu E-Dur (ebenfalls 4 Kreuze)?", opt: Array.of("fis-Moll", "cis-Moll", "gis-Moll", "f-Moll"), richtig: 1 },
    { kompass: "4 ♭ · Paralleltonart", frage: "Kompass 7: Welche Moll-Tonart ist die Parallele zu As-Dur (ebenfalls 4 Bes)?", opt: Array.of("c-Moll", "b-Moll", "f-Moll", "es-Moll"), richtig: 2 },
    { kompass: "Kreis-Check · 6 ♯", frage: "Kompass 8: Wie heisst die 6. Kreuz-Tonart (nach fis, cis, gis, dis, ais kommt noch eis dazu)?", opt: Array.of("H-Dur", "E-Dur", "Cis-Dur", "Fis-Dur"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap45_3", 160, "Drachen-Kompass-Navigator:in! 🧭🐉", "8 von 8! Du beherrschst alle 12 Tonarten rund um den ganzen Quintenzirkel!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap45_3(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>45.3 Vier-Vorzeichen-Kompass</span><span>Station ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:38px; margin:4px 0;">🧭✨</div>
        <div style="display:inline-block; background:#fff7ed; border:2px solid #ea580c; color:#c2410c; font-weight:900; padding:5px 14px; border-radius:999px; font-size:14px; margin-bottom:6px;">${akt.kompass}</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Rechts Kreuze (Leitton), links Bes (Gleitton)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap45_3 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(72, 0.3, 0.8);
      idx++; render("Kompass-Treffer! 🧭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Vorzeichen auf dem Quintenzirkel nach! ❌");
    }
  };
  render();
}
// 45.4 Rhythmus-Feuer: Triolen (Tri-o-le) & normale Achtel (lo-li) im Wechsel tappen (3 Runden)
function starteKap45Rhythmus(skipIntro = false) {
  if (!skipIntro) { zeigeKap45Intro(4, () => starteKap45Rhythmus(true)); return; }
  const songs = Array.of(
    { titel: "45.4 Runde 1: Drachen-Triolen (Tri-o-le & da)", bpm: 52, seq: Array.of("triole", "da", "triole", "da", "triole", "triole", "da", "da") },
    { titel: "45.4 Runde 2: Wechsel Tri-o-le & lo-li", bpm: 55, seq: Array.of("triole", "achtel", "triole", "achtel", "achtel", "triole", "achtel", "da") },
    { titel: "45.4 Runde 3: Wolkenritt-Groove (da, lo-li & Tri-o-le)", bpm: 58, seq: Array.of("achtel", "triole", "da", "triole", "achtel", "triole", "triole", "da") }
  );
  let songIdx = 0, animId = null, aktiv = false, startZeit = 0, notenListe = Array.of(), gedrueckt = false;
  const pxProBeat = 135, zielX = 85;

  const stopSong = () => {
    aktiv = false; gedrueckt = false;
    if (typeof klavierAudio !== "undefined" && klavierAudio.stopAlle) klavierAudio.stopAlle();
    if (animId) cancelAnimationFrame(animId);
  };

  const starteSong = () => {
    stopSong();
    const song = songs.at(songIdx);
    const beatMs = 60000 / song.bpm;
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
        if (!aktiv || !document.getElementById("kap45-svg-4")) return;
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(b === 0 ? 84 : 79, 0.14, 0.45);
        const msgEl = document.getElementById("kap45-msg-4");
        if (msgEl) msgEl.textContent = `🥁 Einzählen (4/4-Takt): ${b + 1} ...`;
      }, b * beatMs);
    }

    song.seq.forEach((typ, schlagIdx) => {
      const sBeat = vorlauf + schlagIdx;
      const teiler = typ === "triole" ? 3 : typ === "achtel" ? 2 : 1;
      for (let i = 0; i < teiler; i++) {
        setTimeout(() => {
          if (!aktiv || !document.getElementById("kap45-svg-4")) return;
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
            if (i === 0) klavierAudio.spieleMidi(schlagIdx % 4 === 0 ? 48 : 55, 0.35, 0.45);
            klavierAudio.spieleMidi(i === 0 ? 64 : 60, 0.16, i === 0 ? 0.36 : 0.24);
          }
          const msgEl = document.getElementById("kap45-msg-4");
          if (msgEl && !gedrueckt) msgEl.textContent = "🔥 Tippe Tri-o-le (3x) und lo-li (2x) im Takt mit!";
        }, (sBeat + i / teiler) * beatMs);
      }
    });

    startZeit = performance.now();
    aktiv = true;

    const loop = (jetzt) => {
      if (!aktiv || !document.getElementById("kap45-svg-4")) { stopSong(); return; }
      const aktBeat = (jetzt - startZeit) / beatMs;
      const msgEl = document.getElementById("kap45-msg-4");

      let svg = `<line x1="20" y1="78" x2="540" y2="78" stroke="#cbd5e1" stroke-width="3"/>`;
      svg += `<rect x="${zielX - 24}" y="14" width="48" height="108" rx="14" fill="${gedrueckt ? "#bbf7d0" : "#fee2e2"}" stroke="#b91c1c" stroke-width="3.2"/>`;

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

      const el = document.getElementById("kap45-svg-4");
      if (el) el.innerHTML = svg;

      if (aktBeat >= gesamtBeats) {
        stopSong();
        const verpasst = notenListe.filter((n) => n.status === "verpasst").length;
        if (verpasst <= Math.max(2, Math.floor(notenListe.length * 0.25))) {
          songIdx++;
          if (songIdx >= songs.length) { window.onkeydown = null; abschliessenSpiel("kap45_4", 170, "Drachen-Rhythmus-Champion! 🔥🐉", "Alle 3 Runden im Wechsel aus Tri-o-le und lo-li im Takt gemeistert!"); }
          else renderUI(`Stark! Runde ${songIdx}/${songs.length} geschafft – weiter geht's! ✅`);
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
    const song = songs.at(songIdx);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${song.titel}</span><span>Runde ${songIdx + 1} / ${songs.length}</span></div>
        <svg id="kap45-svg-4" viewBox="0 0 560 134" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;"></svg>
        <p id="kap45-msg-4" class="quiz-hint" style="font-weight:700;">${msg || "🔥 Tippe Tri-o-le (3x), lo-li (2x) und da (1x) im Takt!"}</p>
        <button id="kap45-pad-4" onpointerdown="tapKap45_4Down()" onpointerup="tapKap45_4Up()"
          style="width:100%; max-width:350px; height:114px; margin-top:8px; border-radius:22px; border:3px solid #991b1b; background:linear-gradient(135deg,#dc2626,#991b1b); color:#fff; font-size:22px; font-weight:900; box-shadow:0 6px 0 #7f1d1d; cursor:pointer; touch-action:none; user-select:none;">
          🐉 IM TAKT TIPPEN!
        </button>
      </div>`;
    starteSong();
  };

  window.tapKap45_4Down = () => {
    if (gedrueckt) return; gedrueckt = true;
    const pad = document.getElementById("kap45-pad-4"); if (pad) pad.style.transform = "translateY(4px)";
    if (!aktiv) return;
    const aktBeat = (performance.now() - startZeit) / (60000 / songs.at(songIdx).bpm);
    const k = notenListe.find((n) => n.status === "offen" && Math.abs(aktBeat - n.beat) <= 0.16);
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(k && k.pos === 0 ? 76 : 67, 0.2, k && k.pos === 0 ? 0.95 : 0.65);
    if (k) k.status = "ok";
  };
  window.tapKap45_4Up = () => { gedrueckt = false; const pad = document.getElementById("kap45-pad-4"); if (pad) pad.style.transform = "translateY(0)"; };
  window.onkeydown = (e) => { if (e.code === "Space" && document.getElementById("kap45-pad-4")) { e.preventDefault(); if (!e.repeat) window.tapKap45_4Down(); } };
  window.onkeyup = (e) => { if (e.code === "Space" && document.getElementById("kap45-pad-4")) window.tapKap45_4Up(); };
  renderUI();
}
// 45.5 Drachen-Meisterprüfung (10 Übungen & 3 Herzen – Stufe-7-Finale!)
function starteKap45Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap45Intro(5, () => starteKap45Finale(true)); return; }
  const fragen = Array.of(
    { badge: "📏 Intervalle", frage: "Drachen-Prüfung 1: Wie viele Halbtonschritte hat eine kleine Terz (z. B. C – Es)?", opt: Array.of("3 Halbtonschritte", "4 Halbtonschritte", "5 Halbtonschritte", "2 Halbtonschritte"), richtig: 0 },
    { badge: "📏 Intervalle", frage: "Drachen-Prüfung 2: Wie viele Halbtonschritte hat eine reine Quinte (z. B. C – G)?", opt: Array.of("5 Halbtonschritte", "7 Halbtonschritte", "8 Halbtonschritte", "6 Halbtonschritte"), richtig: 1 },
    { badge: "🎹 Akkorde", frage: "Drachen-Prüfung 3: Aus welchen Terzen besteht ein Dur-Dreiklang von unten nach oben?", opt: Array.of("Kleine Terz + grosse Terz", "Zwei kleine Terzen", "Grosse Terz + kleine Terz", "Zwei grosse Terzen"), richtig: 2 },
    { badge: "🎹 Umkehrung", frage: "Drachen-Prüfung 4: Welcher Akkordton liegt bei der 1. Umkehrung (Sextakkord) ganz unten im Bass?", opt: Array.of("Der Grundton", "Die Quinte", "Die Septime", "Die Terz"), richtig: 3 },
    { badge: "🧭 Quintenzirkel", frage: "Drachen-Prüfung 5: Welche Dur-Tonart hat 4 Kreuze (fis, cis, gis, dis)?", opt: Array.of("E-Dur", "As-Dur", "H-Dur", "A-Dur"), richtig: 0 },
    { badge: "🧭 Quintenzirkel", frage: "Drachen-Prüfung 6: Welche Dur-Tonart hat 4 Bes (b, es, as, des)?", opt: Array.of("Es-Dur", "As-Dur", "Des-Dur", "E-Dur"), richtig: 1 },
    { badge: "🧭 6 Uhr", frage: "Drachen-Prüfung 7: Welche zwei enharmonisch gleichen Tonarten treffen sich unten auf 6 Uhr (6 ♯ = 6 ♭)?", opt: Array.of("E-Dur und As-Dur", "H-Dur und Des-Dur", "Fis-Dur und Ges-Dur", "A-Dur und Es-Dur"), richtig: 2 },
    { badge: "🎶 Achtel-Gruppen", frage: "Drachen-Prüfung 8: Wie viele Achtel stecken insgesamt in der Gruppe «3 + 3 + 2»?", opt: Array.of("6 Achtel", "7 Achtel", "9 Achtel", "8 Achtel (1 voller 4/4-Takt)"), richtig: 3 },
    { badge: "3️⃣ Triolen", frage: "Drachen-Prüfung 9: Wie viele gleichmässige Töne stehen bei einer Achtel-Triole auf EINEM Schlag?", opt: Array.of("3 Töne (Tri-o-le)", "2 Töne (lo-li)", "4 Töne", "1 Ton"), richtig: 0 },
    { badge: "3️⃣ Triolen", frage: "Drachen-Prüfung 10: Woran erkennst du im Notenbild eine Triole im Unterschied zu normalen Achteln (lo-li)?", opt: Array.of("An einem weissen Kopf", "An den 3 Notenköpfen und der kleinen «3» über/unter dem Balken", "An einem Punkt hinter der Note", "An zwei Balken"), richtig: 1 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🐉</div><h2>Drachen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Flug!</p><button type="button" class="btn-primary" style="background:#b91c1c;" onclick="starteKap45Finale(true)">Drachen-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap45_5", 250, "Stufe-7-Drachenmeister:in! 🏆🐉🎉", "10 von 10! Du hast den grossen Drachen-Wolkenritt komplett gemeistert und dein Stufe-7-Diplom freigeschaltet!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap45_5(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Drachen-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:6px 0;">🐉🔥</div>
        <div style="display:inline-block; background:#fef2f2; border:2px solid #b91c1c; color:#991b1b; font-weight:900; padding:4px 14px; border-radius:999px; font-size:13px; margin-bottom:6px;">${akt.badge}</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Hol dir das Stufe-7-Diplom!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap45_5 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.3, 0.85);
      idx++; render("Drachen-Volltreffer! 🐉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
