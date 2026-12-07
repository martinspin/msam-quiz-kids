// =========================================================
// KAPITEL 51: Der grosse Meister-Löwen-Thron (Abschluss-Finale)
// =========================================================

window._kap51Timer = [];
window._kap51AudioCtx = null;

function stoppeKap51Klang() {
  if (Array.isArray(window._kap51Timer)) {
    window._kap51Timer.forEach((id) => clearTimeout(id));
  }
  window._kap51Timer = [];
}

function spieleKap51Akkord(midis, dauerSek = 0.75) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!window._kap51AudioCtx) window._kap51AudioCtx = new AudioCtx();
  const ctx = window._kap51AudioCtx;
  if (ctx.state === "suspended") ctx.resume();

  const jetzt = ctx.currentTime;
  midis.forEach((m) => {
    const freq = 440 * Math.pow(2, (m - 69) / 12);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, jetzt);
    gain.gain.setValueAtTime(0.0001, jetzt);
    gain.gain.linearRampToValueAtTime(0.14 / Math.sqrt(midis.length), jetzt + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + dauerSek);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(jetzt);
    osc.stop(jetzt + dauerSek + 0.04);
  });
}

function spieleKap51Folge(schritte) {
  stoppeKap51Klang();
  schritte.forEach((s) => {
    const id = setTimeout(() => spieleKap51Akkord(s.midis, s.dauer || 0.6), s.zeitMs);
    window._kap51Timer.push(id);
  });
}

function spieleKap51Schlag(typ = "klick", betonung = false) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!window._kap51AudioCtx) window._kap51AudioCtx = new AudioCtx();
  const ctx = window._kap51AudioCtx;
  if (ctx.state === "suspended") ctx.resume();

  const jetzt = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (typ === "metronom") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betonung ? 1050 : 760, jetzt);
    gain.gain.setValueAtTime(betonung ? 0.16 : 0.09, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(jetzt);
    osc.stop(jetzt + 0.07);
  } else {
    osc.type = betonung ? "sine" : "triangle";
    osc.frequency.setValueAtTime(betonung ? 520 : 390, jetzt);
    osc.frequency.exponentialRampToValueAtTime(betonung ? 180 : 150, jetzt + 0.11);
    gain.gain.setValueAtTime(betonung ? 0.34 : 0.22, jetzt);
    gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(jetzt);
    osc.stop(jetzt + 0.14);
  }
}
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 51: Meister-Löwen-Thron (Finale)
// =========================================================

function spieleKap51Fanfare(typ) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  if (typ === "kadenz") {
    // I -> IV -> V7 -> I in C-Dur
    const akkorde = Array.of(
      Array.of(60, 64, 67),
      Array.of(60, 65, 69),
      Array.of(59, 62, 65, 67),
      Array.of(60, 64, 67, 72)
    );
    akkorde.forEach((toene, idx) => {
      setTimeout(() => {
        toene.forEach((m) => klavierAudio.spieleMidi(m, 0.55, 0.62));
      }, idx * 520);
    });
  } else {
    // Majestaetische Loewen-Fanfare
    const fanfare = Array.of(60, 64, 67, 72, 67, 72);
    const zeiten = Array.of(0, 180, 360, 560, 860, 1060);
    fanfare.forEach((m, i) => {
      setTimeout(() => klavierAudio.spieleMidi(m, i === 5 ? 0.8 : 0.25, 0.78), zeiten[i]);
    });
  }
}

const KAP51_INTROS = {
  1: {
    titel: "51.1 Etappe 1: Harmonie- & Kadenz-Prüfung (I – IV – V7 – I)",
    icon: "🏛️",
    farbe: "#d97706",
    text: "Auftakt auf dem Weg zum <b>Meister-Löwen-Thron</b>! In dieser ersten Etappe prüfst du dein Wissen über die Hauptstufen <b>Tonika (I), Subdominante (IV), Dominante (V)</b> sowie den spannungsvollen <b>Dominantseptakkord (V7)</b> und seine Auflösung.",
    merksatz: "💡 <b>Harmonie-Spickzettel:</b> <b>I = Zuhause</b> • <b>IV = Aufbruch</b> • <b>V7 = volle Spannung</b> (Leitton steigt 1 HT auf, Septime sinkt 1 Schritt ab)!",
    klangText: "🔊 Volle Kadenz (I – IV – V7 – I) anhören",
    spieleFn: () => spieleKap51Fanfare("kadenz")
  },
  2: {
    titel: "51.2 Etappe 2: Formen- & Tempo-Expedition",
    icon: "🏰",
    farbe: "#d97706",
    text: "In der zweiten Etappe liest du die Baupläne und Spielanweisungen grosser Musikstücke: vom <b>Motiv</b> über die <b>Liedform (A–B–A)</b> und das <b>Rondo (A–B–A–C–A)</b> bis zu Tempo-Begriffen (<i>Adagio</i> bis <i>Presto</i>) und Wegweisern (<i>D.C. al Fine</i>, <i>Fermate</i>).",
    merksatz: "💡 <b>Form- & Tempo-Check:</b> <b>Rondo</b> = A–B–A–C–A • <b>D.C. al Fine</b> = zurück zum Anfang bis <i>Fine</i> • <b>Fermate (𝄐)</b> = Ton länger halten!",
    klangText: "🔊 Meister-Motiv anhören",
    spieleFn: () => spieleKap51Fanfare("fanfare")
  },
  3: {
    titel: "51.3 Etappe 3: Grosses Meister-Gehör-Duell",
    icon: "👂",
    farbe: "#d97706",
    text: "Jetzt spitzt du deine Ohren wie ein echter Kapellmeister! Erkenne im direkten Hör-Vergleich <b>Kadenzen (Ganzschluss vs. Halbschluss), V7-Spannung, Formteile (Frage & Antwort) sowie Off-Beats und Synkopen</b>.",
    merksatz: "💡 <b>Meister-Hörtipp:</b> Lausche immer zuerst auf den <b>Schlusston</b> (Zuhause vs. offen) und klopfe den <b>Grundschlag</b> leise mit!",
    klangText: "🔊 Kadenz-Hörprobe starten",
    spieleFn: () => spieleKap51Fanfare("kadenz")
  },
  4: {
    titel: "51.4 Etappe 4: Rhythmus-Krönung (Live-Tap: Off-Beats, Synkopen & Tri-o-le)",
    icon: "🥁",
    farbe: "#d97706",
    text: "Ab an das Schlagzeug der Königsband! Halte den ruhigen 4/4-Puls stabil und tippe (oder drücke die <b>Leertaste</b>) <b>Off-Beats, vorgezogene Synkopen, Achtel (lo-li) und Triolen (Tri-o-le)</b> punktgenau im Takt mit!",
    merksatz: "💡 <b>Krönungs-Groove:</b> Ruhig einzählen lassen (1 – 2 – 3 – 4), Puls im Körper behalten und bei der <b>Triole</b> auf die kleine <b>«3»</b> achten!",
    klangText: "🔊 Krönungs-Signal anhören",
    spieleFn: () => spieleKap51Fanfare("fanfare")
  },
  5: {
    titel: "51.5 Meister-Löwen-Abschlussprüfung (Finale aller 8 Stufen · 3 Herzen)",
    icon: "🏆",
    farbe: "#d97706",
    text: "Die allerletzte Prüfung auf dem <b>Meister-Löwen-Thron</b>! Bestehe alle Abschlussfragen quer durch alle 8 Stufen mit deinen <b>3 Herzen ❤️❤️❤️</b> und schalte dein offizielles <b>Musik-Meister-Diplom</b> frei!",
    merksatz: "💡 <b>Löwen-Motto:</b> Tief durchatmen, genau lesen und dein ganzes Können aus 51 Kapiteln zeigen – du bist bereit! 🦁👑",
    klangText: "🔊 Löwen-Thron-Fanfare anhören",
    spieleFn: () => spieleKap51Fanfare("fanfare")
  }
};

function zeigeKap51Intro(nr, startFn) {
  const info = KAP51_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(51)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap51-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap51-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap51-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap51-intro-start").onclick = () => startFn();
}

// 51.1 Harmonie- & Kadenz-Prüfung (I – IV – V7 – I) – 8 Aufgaben (+180 ⭐)
function starteKap51Harmonie(skipIntro = false) { if (!skipIntro) { zeigeKap51Intro(1, () => starteKap51Harmonie(true)); return; } 
  const klaenge = {
    CDUR_KADENZ: Array.of(
      { zeitMs: 0, midis: Array.of(60, 64, 67), dauer: 0.65 },
      { zeitMs: 700, midis: Array.of(60, 65, 69), dauer: 0.65 },
      { zeitMs: 1400, midis: Array.of(59, 62, 65, 67), dauer: 0.7 },
      { zeitMs: 2150, midis: Array.of(60, 64, 67), dauer: 1.0 }
    ),
    GDUR_V7: Array.of(
      { zeitMs: 0, midis: Array.of(67, 71, 74), dauer: 0.6 },
      { zeitMs: 650, midis: Array.of(62, 66, 69, 72), dauer: 0.75 },
      { zeitMs: 1450, midis: Array.of(67, 71, 74), dauer: 0.95 }
    ),
    FDUR_IV: Array.of(
      { zeitMs: 0, midis: Array.of(65, 69, 72), dauer: 0.65 },
      { zeitMs: 700, midis: Array.of(58, 62, 65), dauer: 0.85 }
    ),
    MOLL_PAR: Array.of(
      { zeitMs: 0, midis: Array.of(60, 64, 67), dauer: 0.7 },
      { zeitMs: 800, midis: Array.of(57, 60, 64), dauer: 0.9 }
    ),
    UMKEHRUNG: Array.of(
      { zeitMs: 0, midis: Array.of(64, 67, 72), dauer: 0.9 }
    )
  };

  const fragen = Array.of(
    { key: "CDUR_KADENZ", frage: "1/8: Welche Stufenfolge bildet die vollständige Kadenz in C-Dur (C – F – G7 – C)?", opt: Array.of("I – IV – V7 – I (Tonika – Subdominante – Dominantseptakkord – Tonika)", "I – II – III – I", "V – IV – I – V", "I – VI – II – IV"), richtig: 0 },
    { key: "GDUR_V7", frage: "2/8: Aus welchen 4 Tönen besteht der Dominantseptakkord (V7) in G-Dur (D7)?", opt: Array.of("d – f – a – c", "d – fis – a – c", "g – h – d – f", "c – e – g – b"), richtig: 1 },
    { key: "FDUR_IV", frage: "3/8: Welcher Akkord ist in F-Dur die Subdominante (IV. Stufe)?", opt: Array.of("C-Dur (c – e – g)", "g-Moll (g – b – d)", "B-Dur (b – d – f)", "D-Dur (d – fis – a)"), richtig: 2 },
    { key: "GDUR_V7", frage: "4/8: Wohin löst sich der Leitton «h» im G7-Akkord (g – h – d – f) in C-Dur auf?", opt: Array.of("Einen Ganzton abwärts zum a", "Eine Quinte abwärts zum e", "Er bleibt einfach liegen", "Einen Halbton aufwärts zum Grundton c"), richtig: 3 },
    { key: "GDUR_V7", frage: "5/8: Und wohin löst sich die Septime «f» im G7-Akkord auf?", opt: Array.of("Einen Halbton abwärts zur Terz «e» von C-Dur", "Einen Ganzton aufwärts zum g", "Zum fis", "Zur Oktave c'"), richtig: 0 },
    { key: "MOLL_PAR", frage: "6/8: Wie findest du zu jeder Dur-Tonart ihre parallele Moll-Tonart?", opt: Array.of("3 Halbtöne aufwärts", "3 Halbtöne (eine kleine Terz) abwärts – z. B. C-Dur → a-Moll", "5 Halbtöne aufwärts", "1 Halbton abwärts"), richtig: 1 },
    { key: "UMKEHRUNG", frage: "7/8: Der C-Dur-Dreiklang erklingt mit «e» als tiefstem Ton (e – g – c'). Wie heißt diese Stellung?", opt: Array.of("Grundstellung", "2. Umkehrung (Quartsextakkord)", "1. Umkehrung (Sextakkord)", "Septakkord"), richtig: 2 },
    { key: "CDUR_KADENZ", frage: "8/8: Wie viele Vorzeichen hat E-Dur im Quintenzirkel?", opt: Array.of("2 Kreuze (fis, cis)", "3 Bes (b, es, as)", "5 Kreuze", "4 Kreuze (fis, cis, gis, dis)"), richtig: 3 }
  );

  let idx = 0;
  window.spieleKap51_1Klang = () => spieleKap51Folge(klaenge[fragen[idx].key]);

  const render = (fb = "") => {
    stoppeKap51Klang();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap51_1", 180, "Harmonie-Meister:in! 🏛️🦁", "8 von 8! Kadenzen, V7-Auflösungen und Tonarten beherrschst du auf Meister-Niveau!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap51_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border-top:6px solid #d97706;">
        <div class="quiz-meta"><span>51.1 Harmonie- & Kadenz-Prüfung</span><span>Aufgabe ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏛️🎹</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:8px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap51_1Klang()">🔊 Klangbeispiel anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap51Klang()">⏹️ Stopp</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Meisterprüfung Stufe 8: Denke an Stufen, Leittöne und den Quintenzirkel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap51_1 = (optIdx) => {
    stoppeKap51Klang();
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Souverän gelöst! 🏛️✅");
      if (idx < fragen.length) setTimeout(() => spieleKap51_1Klang(), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Noch nicht ganz – überleg noch einmal genau! ❌");
    }
  };

  render();
  setTimeout(() => spieleKap51_1Klang(), 300);
}
// 51.2 Formen- & Tempo-Expedition – 8 Aufgaben (+180 ⭐)
function starteKap51Formen(skipIntro = false) { if (!skipIntro) { zeigeKap51Intro(2, () => starteKap51Formen(true)); return; }
  const fragen = Array.of(
    { frage: "1/8: Welches Bauprinzip steckt hinter der Rondo-Form?", opt: Array.of("Ein Hauptteil A kehrt immer wieder wie ein Refrain zurück (A – B – A – C – A)", "Zwei völlig gleiche Teile (A – A)", "Nur ein einziger langer Ton", "Ein Stück ohne Wiederholung"), richtig: 0 },
    { frage: "2/8: Was ist der kleinste sinnvolle musikalische Baustein (z. B. das «Ta-ta-ta-taaa» bei Beethoven)?", opt: Array.of("Eine Periode", "Ein Motiv", "Ein Rondo", "Eine Fermate"), richtig: 1 },
    { frage: "3/8: Welche Tempo-Reihenfolge stimmt exakt von langsam nach sehr schnell?", opt: Array.of("Presto → Allegro → Moderato → Adagio", "Allegro → Adagio → Andante → Presto", "Adagio → Andante → Moderato → Allegro → Presto", "Moderato → Presto → Adagio → Allegro"), richtig: 2 },
    { frage: "4/8: Was bedeutet die Spielanweisung «Da Capo al Fine» (D.C. al Fine)?", opt: Array.of("Sofort abbrechen", "Immer lauter werden", "Nur den letzten Takt spielen", "Zurück zum Anfang springen und bis zum Wort «Fine» spielen"), richtig: 3 },
    { frage: "5/8: Was verlangt das Zeichen der Fermate (𝄐) über einer Note?", opt: Array.of("Einen Ruhepunkt: die Note nach Gefühl länger aushalten", "Die Note staccato ganz kurz antippen", "Eine Oktave höher spielen", "Sofort schneller werden"), richtig: 0 },
    { frage: "6/8: Was bedeutet «subito piano» im Notenblatt?", opt: Array.of("Langsam leiser werden (decrescendo)", "Plötzlich und ohne Übergang leise spielen", "Sehr kräftig betont", "Gesanglich mit Vibrato"), richtig: 1 },
    { frage: "7/8: Wie funktioniert das Spielen mit Prima- und Seconda-Volta (Klammer 1 und Klammer 2)?", opt: Array.of("Man überspringt beide Klammern", "Man spielt zuerst Klammer 2 und dann Klammer 1", "Beim 1. Durchgang spielt man Klammer 1, bei der Wiederholung springt man direkt in Klammer 2", "Beide Klammern werden gleichzeitig gespielt"), richtig: 2 },
    { frage: "8/8: Was bedeutet «cantabile» als Ausdrucksanweisung?", opt: Array.of("Sehr hastig und nervös", "Abgehackt und trocken", "Donnernd laut", "Gesanglich, weich und melodiös"), richtig: 3 }
  );

  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap51_2", 180, "Formen- & Tempo-Profi! 🏰🦁", "8 von 8! Du liest Partituren, Formen und italienische Vortragszeichen wie ein:e Dirigent:in!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap51_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border-top:6px solid #d97706;">
        <div class="quiz-meta"><span>51.2 Formen- & Tempo-Expedition</span><span>Aufgabe ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏰🧭</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Architektur, Wegweiser und Ausdruck im Notenblatt!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap51_2 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Perfekt navigiert! 🏰✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Noch nicht ganz – denk an den Wegweiser in den Noten! ❌");
    }
  };

  render();
}
// 51.3 Grosses Meister-Gehör-Duell – 8 Hör-Aufgaben (+190 ⭐)
function starteKap51Hoeren(skipIntro = false) { if (!skipIntro) { zeigeKap51Intro(3, () => starteKap51Hoeren(true)); return; }
  const aufgaben = Array.of(
    {
      titel: "Hör-Duell 1/8: Erkenne den Dreiklang – strahlendes Dur oder sanftes Moll?",
      play: () => spieleKap51Folge(Array.of({ zeitMs: 0, midis: Array.of(60, 64, 67), dauer: 1.0 })),
      opt: Array.of("Dur-Dreiklang (grosse Terz unten + kleine Terz oben)", "Moll-Dreiklang (kleine Terz unten + grosse Terz oben)", "Dominantseptakkord (V7)", "Reine Oktave"),
      richtig: 0
    },
    {
      titel: "Hör-Duell 2/8: Welcher Akkord klingt hier besonders spannungsreich mit 4 Tönen?",
      play: () => spieleKap51Folge(Array.of({ zeitMs: 0, midis: Array.of(67, 71, 74, 77), dauer: 1.05 })),
      opt: Array.of("Reiner Dur-Dreiklang", "Dominantseptakkord (V7 – drängt zur Auflösung)", "Moll-Dreiklang", "Einstimmige Tonleiter"),
      richtig: 1
    },
    {
      titel: "Hör-Duell 3/8: Welches Intervall erklingt nacheinander (c' → g')?",
      play: () => spieleKap51Folge(Array.of({ zeitMs: 0, midis: Array.of(60), dauer: 0.5 }, { zeitMs: 550, midis: Array.of(67), dauer: 0.75 })),
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Terz (4 HT)", "Reine Quinte (7 HT)", "Kleine Septime (10 HT)"),
      richtig: 2
    },
    {
      titel: "Hör-Duell 4/8: Welche Kadenz-Bewegung hörst du hier (I → IV → V7 → I)?",
      play: () => spieleKap51Folge(Array.of(
        { zeitMs: 0, midis: Array.of(60, 64, 67), dauer: 0.5 },
        { zeitMs: 550, midis: Array.of(60, 65, 69), dauer: 0.5 },
        { zeitMs: 1100, midis: Array.of(59, 62, 65, 67), dauer: 0.55 },
        { zeitMs: 1700, midis: Array.of(60, 64, 67), dauer: 0.85 }
      )),
      opt: Array.of("Nur ein einzelner Akkord", "Eine chromatische Tonleiter", "Ein Off-Beat ohne Akkorde", "Vollständige Schluss-Kadenz zurück nach Hause zur Tonika (I)"),
      richtig: 3
    },
    {
      titel: "Hör-Duell 5/8: Höre auf den Rhythmus zum Metronom-Klick – was ist das?",
      play: () => {
        stoppeKap51Klang();
        const v = 0.68;
        for (let b = 0; b < 4; b++) window._kap51Timer.push(setTimeout(() => spieleKap51Schlag("metronom", b === 0), b * v * 1000));
        Array.of(0.5, 1.5, 2.5, 3.5).forEach((bt) => window._kap51Timer.push(setTimeout(() => spieleKap51Schlag("note", true), bt * v * 1000)));
      },
      opt: Array.of("Off-Beat (alle Schläge sitzen genau auf «und» zwischen den Klicks)", "Gerader 4/4-Takt auf 1, 2, 3, 4", "Triole auf Schlag 1", "Generalpause"),
      richtig: 0
    },
    {
      titel: "Hör-Duell 6/8: Welches Intervall erklingt hier (c' → e')?",
      play: () => spieleKap51Folge(Array.of({ zeitMs: 0, midis: Array.of(60), dauer: 0.5 }, { zeitMs: 550, midis: Array.of(64), dauer: 0.75 })),
      opt: Array.of("Kleine Terz (3 HT)", "Grosse Terz (4 HT)", "Reine Quarte (5 HT)", "Reine Oktave (12 HT)"),
      richtig: 1
    },
    {
      titel: "Hör-Duell 7/8: Welche Form-Reihenfolge hörst du (Teil A – neuer Teil B – wieder Teil A)?",
      play: () => spieleKap51Folge(Array.of(
        { zeitMs: 0, midis: Array.of(60, 64, 67), dauer: 0.55 },
        { zeitMs: 650, midis: Array.of(65, 69, 72), dauer: 0.55 },
        { zeitMs: 1300, midis: Array.of(60, 64, 67), dauer: 0.85 }
      )),
      opt: Array.of("Kanon", "Durchkomponierte Form ohne Wiederkehr", "Dreiteilige Liedform (A – B – A)", "Nur ein einzelnes Motiv"),
      richtig: 2
    },
    {
      titel: "Hör-Duell 8/8: Drei gleichmäßige Schläge auf Schlag 1 zum Metronom – was hörst du?",
      play: () => {
        stoppeKap51Klang();
        const v = 0.72;
        for (let b = 0; b < 4; b++) window._kap51Timer.push(setTimeout(() => spieleKap51Schlag("metronom", b === 0), b * v * 1000));
        Array.of(0, 1 / 3, 2 / 3, 1, 2, 3).forEach((bt, i) => window._kap51Timer.push(setTimeout(() => spieleKap51Schlag("note", i === 0), bt * v * 1000)));
      },
      opt: Array.of("Off-Beat", "Synkope mit Haltebogen", "Punktierte Halbe", "Triole («Tri-o-le») auf Schlag 1"),
      richtig: 3
    }
  );

  let idx = 0;
  window.spieleKap51_3Hoeren = () => aufgaben[idx].play();

  const render = (fb = "") => {
    stoppeKap51Klang();
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap51_3", 190, "Meister-Gehör! 👂🦁", "8 von 8! Deine Ohren erkennen Akkorde, Intervalle, Formen und Grooves mühelos!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap51_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border-top:6px solid #d97706;">
        <div class="quiz-meta"><span>51.3 Grosses Meister-Gehör-Duell</span><span>Hör-Runde ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">👂🦁</div>
        <h2>${akt.titel}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:8px 0;">
          <button type="button" class="btn-primary" style="background:#d97706;" onclick="spieleKap51_3Hoeren()">🔊 Hör-Beispiel abspielen</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap51Klang()">⏹️ Stopp</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Hör genau hin – du kannst das Beispiel jederzeit noch einmal abspielen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap51_3 = (optIdx) => {
    stoppeKap51Klang();
    if (optIdx === aufgaben[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Goldrichtig gehört! 👂✅");
      if (idx < aufgaben.length) setTimeout(() => spieleKap51_3Hoeren(), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör noch einmal genau hin! ❌");
    }
  };

  render();
  setTimeout(() => spieleKap51_3Hoeren(), 300);
}
// 51.4 Rhythmus-Krönung (Live-Tap: Off-Beats, Synkopen & Tri-o-le) – 5 Runden (+200 ⭐)
function starteKap51Tap(skipIntro = false) { if (!skipIntro) { zeigeKap51Intro(4, () => starteKap51Tap(true)); return; }
  const runden = Array.of(
    { titel: "Krönung 1/5: Off-Beat-Groove (4 Taps auf «und»)", anleitung: "Lass 1, 2, 3, 4 frei – tappe 4-mal genau auf jedes «und»!", bpm: 82, beats: Array.of(0.5, 1.5, 2.5, 3.5), silben: Array.of("1-und", "2-und", "3-und", "4-und") },
    { titel: "Krönung 2/5: Synkope vor Schlag 2 (4 Taps)", anleitung: "Tappe «1», dann «1-und» (klingt über 2 hinweg!), «2-und» und «3»!", bpm: 80, beats: Array.of(0, 0.5, 1.5, 2), silben: Array.of("1", "1-und (über 2)", "2-und", "3 (–4)") },
    { titel: "Krönung 3/5: Tri-o-le + Off-Beat (6 Taps)", anleitung: "Tappe «Tri-o-le» auf 1, «2» auf Schlag 2, und danach «3-und» und «4-und»!", bpm: 78, beats: Array.of(0, 1 / 3, 2 / 3, 1, 2.5, 3.5), silben: Array.of("Tri-", "o-", "le", "2", "3-und", "4-und") },
    { titel: "Krönung 4/5: lo-li + Synkope + Tri-o-le (7 Taps)", anleitung: "«1», «1-und» (Synkope), «2-und», «3» und auf Schlag 4 «Tri-o-le»!", bpm: 76, beats: Array.of(0, 0.5, 1.5, 2, 3, 3 + 1 / 3, 3 + 2 / 3), silben: Array.of("1", "1-und", "2-und", "3", "Tri-", "o-", "le") },
    { titel: "Krönung 5/5: Löwen-Thron-Finale (7 Taps)", anleitung: "«Tri-o-le» auf 1, dann «2», «2-und» (Synkope), «3-und» und «4»!", bpm: 82, beats: Array.of(0, 1 / 3, 2 / 3, 1, 1.5, 2.5, 3), silben: Array.of("Tri-", "o-", "le", "2", "2-und", "3-und", "4") }
  );

  let idx = 0, istAktiv = false, startZeitMs = 0, erwarteteZeitenMs = [], getroffeneIndizes = new Set(), treffer = 0, daneben = 0, endTimer = null;

  const aufraeumen = () => {
    stoppeKap51Klang();
    if (endTimer) clearTimeout(endTimer);
    endTimer = null;
    istAktiv = false;
    window.onkeydown = null;
  };

  const render = (fb = "") => {
    aufraeumen();
    if (idx >= runden.length) {
      abschliessenSpiel("kap51_4", 200, "Rhythmus-Krönung geschafft! 🥁👑", "Alle 5 Königs-Grooves live im Takt gemeistert!");
      return;
    }
    const runde = runden[idx];
    const badges = runde.silben.map((s, i) =>
      `<span id="kap51_silbe_${i}" style="display:inline-block; padding:8px 14px; margin:4px; border-radius:12px; background:#fffbeb; border:2px solid #d97706; color:#92400e; font-weight:900; font-size:16px;">🥁 ${s}</span>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border-top:6px solid #d97706;">
        <div class="quiz-meta"><span>51.4 Rhythmus-Krönung (Live-Tap)</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <h2>${runde.titel}</h2>
        <div style="background:#fef3c7; border:1.5px solid #f59e0b; border-radius:12px; padding:9px 12px; margin:6px auto; max-width:540px; font-size:14px; font-weight:800; color:#92400e;">🎯 ${runde.anleitung}</div>
        <div style="margin:8px 0;">${badges}</div>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:8px 0;">
          <button type="button" class="btn-ghost" onclick="kap51Vorhoeren()">🔊 Erst anhören (1–4 Vorzähler)</button>
          <button type="button" class="btn-primary" style="background:#d97706;" onclick="kap51TapStarten()">▶ Einzählen & Live tappen!</button>
        </div>
        <button type="button" id="kap51_tap_pad" onpointerdown="kap51TapDruecken(event)"
          style="width:100%; max-width:420px; height:94px; margin:8px auto; border-radius:18px; border:3px solid #d97706; background:#fffbeb; color:#92400e; font-size:21px; font-weight:900; cursor:pointer; touch-action:manipulation;">
          🥁 HIER TAPPEN (oder Leertaste)
        </button>
        <p id="kap51_tap_fb" class="quiz-hint" style="font-weight:800; min-height:26px;">${fb || "Hör zuerst kurz vor oder starte direkt mit 4 Vorzähler-Klicks!"}</p>
      </div>`;

    window.onkeydown = (e) => { if (e.code === "Space") { e.preventDefault(); window.kap51TapDruecken(); } };
  };

  window.kap51Vorhoeren = () => {
    aufraeumen();
    const runde = runden[idx], vSek = 60 / runde.bpm, fbEl = document.getElementById("kap51_tap_fb");
    for (let b = 0; b < 8; b++) {
      window._kap51Timer.push(setTimeout(() => {
        spieleKap51Schlag("metronom", b % 4 === 0);
        if (b < 4 && fbEl) fbEl.textContent = `Vorzähler: ${b + 1} ...`;
        if (b === 4 && fbEl) fbEl.textContent = "👂 Hör zu – so klingt der Groove!";
      }, b * vSek * 1000));
    }
    runde.beats.forEach((beat, i) => {
      window._kap51Timer.push(setTimeout(() => {
        spieleKap51Schlag("note", i === 0);
        const el = document.getElementById(`kap51_silbe_${i}`);
        if (el) { el.style.background = "#fde047"; el.style.borderColor = "#ca8a04"; }
      }, (4 + beat) * vSek * 1000));
    });
  };

  window.kap51TapStarten = () => {
    aufraeumen();
    const runde = runden[idx], vSek = 60 / runde.bpm, fbEl = document.getElementById("kap51_tap_fb");
    startZeitMs = performance.now() + 4 * vSek * 1000;
    erwarteteZeitenMs = runde.beats.map((b) => startZeitMs + b * vSek * 1000);
    getroffeneIndizes = new Set(); treffer = 0; daneben = 0; istAktiv = true;

    for (let b = 0; b < 8; b++) {
      window._kap51Timer.push(setTimeout(() => {
        spieleKap51Schlag("metronom", b % 4 === 0);
        if (b < 4 && fbEl) fbEl.textContent = `Vorzähler: ${b + 1} ...`;
        if (b === 4 && fbEl) fbEl.textContent = "🔥 JETZT MITTAPPEN!";
      }, b * vSek * 1000));
    }

    endTimer = setTimeout(() => {
      istAktiv = false;
      const benoetigt = Math.max(2, runde.beats.length - 1);
      if (treffer >= benoetigt && daneben <= 2) {
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
        idx++; render(`Meisterhaft getappt! (${treffer}/${runde.beats.length} Treffer) 🎉`);
      } else {
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
        render(`Knapp (${treffer}/${runde.beats.length} Treffer) – versuch es gleich nochmal! 🥁`);
      }
    }, 8.3 * vSek * 1000);
  };

  window.kap51TapDruecken = (ev) => {
    if (ev && ev.preventDefault) ev.preventDefault();
    spieleKap51Schlag("note", true);
    if (!istAktiv) return;
    const jetzt = performance.now();
    let besterIdx = -1, besteDiff = Infinity;
    erwarteteZeitenMs.forEach((ziel, i) => {
      if (!getroffeneIndizes.has(i)) {
        const diff = Math.abs(jetzt - ziel);
        if (diff <= 215 && diff < besteDiff) { besteDiff = diff; besterIdx = i; }
      }
    });
    if (besterIdx !== -1) {
      getroffeneIndizes.add(besterIdx); treffer++;
      const el = document.getElementById(`kap51_silbe_${besterIdx}`);
      if (el) { el.style.background = "#bbf7d0"; el.style.borderColor = "#16a34a"; el.style.color = "#14532d"; }
    } else if (jetzt >= startZeitMs - 250) daneben++;
  };

  render();
}
// 51.5 Meister-Löwen-Abschlussprüfung (3 Herzen) – 12 Fragen aus allen Stufen (+300 ⭐)
function starteKap51Finale(skipIntro = false) { if (!skipIntro) { zeigeKap51Intro(5, () => starteKap51Finale(true)); return; }
  const fragen = Array.of(
    { thema: "Harmonie", frage: "1/12: Welche Stufen bilden die klassische Hauptkadenz?", opt: Array.of("I – IV – V – I (Tonika, Subdominante, Dominante, Tonika)", "I – II – III – IV", "V – VI – VII – I", "I – III – V – VII"), richtig: 0 },
    { thema: "V7-Auflösung", frage: "2/12: Warum hat der Dominantseptakkord (V7) eine so starke Zugkraft zur Tonika?", opt: Array.of("Weil er nur aus zwei Tönen besteht", "Weil Leitton (aufwärts) und Septime (abwärts) sich wie Magnete in die Tonika auflösen", "Weil er immer leise gespielt wird", "Weil er keine Terz besitzt"), richtig: 1 },
    { thema: "Quintenzirkel", frage: "3/12: Welche Dur-Tonart steht im Quintenzirkel auf 6 Uhr mit 6 Kreuzen (♯)?", opt: Array.of("H-Dur", "E-Dur", "Fis-Dur (enharmonisch gleich Ges-Dur)", "A-Dur"), richtig: 2 },
    { thema: "Moll-Parallele", frage: "4/12: Wie heißt die parallele Moll-Tonart zu G-Dur (1 ♯)?", opt: Array.of("d-Moll", "a-Moll", "h-Moll", "e-Moll"), richtig: 3 },
    { thema: "Intervalle", frage: "5/12: Wie viele Halbtonschritte umfasst eine reine Quinte (z. B. c' → g')?", opt: Array.of("7 Halbtonschritte", "5 Halbtonschritte", "4 Halbtonschritte", "12 Halbtonschritte"), richtig: 0 },
    { thema: "Dreiklänge", frage: "6/12: Wie ist ein Moll-Dreiklang in Grundstellung geschichtet?", opt: Array.of("Grosse Terz unten (4 HT) + kleine Terz oben (3 HT)", "Kleine Terz unten (3 HT) + grosse Terz oben (4 HT)", "Zwei grosse Terzen", "Zwei reine Quarten"), richtig: 1 },
    { thema: "Formenlehre", frage: "7/12: Welches Schema beschreibt die Rondo-Form?", opt: Array.of("A – B", "A – A – B – B", "A – B – A – C – A", "A – B – C – D"), richtig: 2 },
    { thema: "Wegweiser", frage: "8/12: Was bedeutet «Dal Segno al Fine» (D.S. al Fine)?", opt: Array.of("Bis zum Ende durchspielen ohne Wiederholung", "Zurück zum allerersten Takt", "Sofort doppeltes Tempo", "Zurück zum Segno-Zeichen (𝄋) springen und bis «Fine» spielen"), richtig: 3 },
    { thema: "Vortrag", frage: "9/12: Was bedeutet «espressivo»?", opt: Array.of("Sehr ausdrucksvoll und gefühlvoll", "Extrem schnell", "Ganz trocken und kurz", "Ohne Pedal"), richtig: 0 },
    { thema: "Rhythmus", frage: "10/12: Wodurch entsteht eine Synkope?", opt: Array.of("Durch eine Pause am Taktende", "Durch einen vorgezogenen Schwerpunkt auf unbetonter Zählzeit, der über den nächsten Schlag hält", "Durch ein Metronom", "Durch den Bassschlüssel"), richtig: 1 },
    { thema: "Triolen", frage: "11/12: Wie viele Achtel-Triolen ersetzen im 4/4-Takt eine einzige Viertelnote?", opt: Array.of("2", "4", "3 gleichmäßige Schläge («Tri-o-le»)", "6"), richtig: 2 },
    { thema: "Stufe-8-Krönung", frage: "12/12: Welche zwei Vorzeichen hat B-Dur im Quintenzirkel?", opt: Array.of("fis und cis", "f und c", "es und as", "b und es"), richtig: 3 }
  );

  let idx = 0;
  let herzen = 3;

  const render = (fb = "") => {
    if (herzen <= 0) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:32px; border-top:6px solid #dc2626;">
          <div style="font-size:52px; margin-bottom:8px;">💔🦁</div>
          <h2>Alle 3 Herzen verbraucht!</h2>
          <p class="quiz-hint" style="margin:10px 0 20px;">Du bist schon bis Frage ${idx + 1} von ${fragen.length} gekommen – starte direkt einen neuen Anlauf auf den Meister-Löwen-Thron!</p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button type="button" class="btn-primary" style="background:#d97706;" onclick="starteKap51Finale()">🔄 Nochmal antreten</button>
            <button type="button" class="btn-ghost" onclick="zeigeKapitel(51)">Zurück zu Kapitel 51</button>
          </div>
        </div>`;
      return;
    }

    if (idx >= fragen.length) {
      abschliessenSpiel(
        "kap51_5",
        300,
        "MUSIK-MEISTER:IN ALLER 8 STUFEN! 🏆🦁👑",
        `Wahnsinn! Alle 12 Meister-Fragen mit ${herzen} ${herzen === 1 ? "Herz" : "Herzen"} übrig gelöst – der Meister-Löwen-Thron gehört dir!`
      );
      return;
    }

    const akt = fragen[idx];
    const herzenAnzeige = "❤️".repeat(herzen) + "🤍".repeat(3 - herzen);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap51_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border-top:6px solid #d97706;">
        <div class="quiz-meta">
          <span>51.5 Meister-Löwen-Prüfung · ${akt.thema}</span>
          <span>${herzenAnzeige} · ${idx + 1} / ${fragen.length}</span>
        </div>
        <div style="font-size:42px; margin:6px 0;">🦁👑</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "3 Herzen: Bei 3 Fehlern startest du die Prüfung neu – du schaffst das!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap51_5 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Meister-Treffer! 🦁✅");
    } else {
      herzen--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render(`Achtung – ein Herz verloren! (${herzen} übrig) ❌`);
    }
  };

  render();
}
