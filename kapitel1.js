// KAPITEL 1: Stammtöne (Reine farbige Buchstaben-Kärtchen, Fanfare & Konfetti – 10-12 zufällige Runden)
const STAMM_KAERTCHEN = {
  C: { buchstabe: "C", farbe: "#ef4444", bg: "#fee2e2", midi: 60 },
  D: { buchstabe: "D", farbe: "#f97316", bg: "#ffedd5", midi: 62 },
  E: { buchstabe: "E", farbe: "#ca8a04", bg: "#fef9c3", midi: 64 },
  F: { buchstabe: "F", farbe: "#16a34a", bg: "#dcfce7", midi: 65 },
  G: { buchstabe: "G", farbe: "#0891b2", bg: "#cffafe", midi: 67 },
  A: { buchstabe: "A", farbe: "#2563eb", bg: "#dbeafe", midi: 69 },
  H: { buchstabe: "H", farbe: "#9333ea", bg: "#f3e8ff", midi: 71 }
};

const REIHENFOLGE = Array.of("C", "D", "E", "F", "G", "A", "H");
const OKTAV_REIHE = Array.of("C", "D", "E", "F", "G", "A", "H", "C2");

function mischeListe(liste) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function baueKaertchenHTML(buchstabe, onclickCode = "", klein = false) {
  const basisTon = buchstabe === "C2" ? "C" : buchstabe;
  const k = STAMM_KAERTCHEN[basisTon] || { buchstabe: basisTon, farbe: "#475569", bg: "#f1f5f9" };
  return `<button type="button" class="stamm-card ${klein ? "klein" : ""}" style="background:${k.bg}; border-color:${k.farbe}; color:${k.farbe};" ${onclickCode ? `onclick="${onclickCode}"` : ""}><span class="stamm-letter" style="font-size:${klein ? "24px" : "34px"};">${k.buchstabe}</span></button>`;
}

function baueOktavAuswahlHTML(handlerName) {
  const gemischt = mischeListe(REIHENFOLGE);
  return `<div class="cards-pool" style="justify-content:center; gap:8px; margin-top:14px;">${gemischt.map((ton) => baueKaertchenHTML(ton, `${handlerName}('${ton}', ${STAMM_KAERTCHEN[ton].midi})`, true)).join("")}</div>`;
}

function zeigeKap1Intro(nr, startFn) {
  const karten = {
    1: {
      titel: "2.1 Ordne die Stammtöne", badge: "🔤 Einführung • Musik-Alphabet",
      vorschau: Array.of("C", "D", "E", "F", "G", "A", "H"),
      toene: Array.of(60, 62, 64, 65, 67, 69, 71),
      hoerText: "🔊 Tonleiter C – D – E – F – G – A – H anhören",
      text: "In der Musik gibt es genau <strong>7 Stammtöne</strong>. Sie bilden unsere musikalische Treppe:",
      punkte: Array.of(
        "<strong>Die 7 Namen:</strong> <strong>C – D – E – F – G – A – H</strong> (nach G kommt also <strong>H</strong>, nicht B!).",
        "<strong>Vorwärts & Rückwärts:</strong> Rauf geht es <em>C → H</em>, runter geht es <em>H → A → G → F → E → D → C</em>.",
        "<strong>Tipp:</strong> Sprich die Reihe einmal laut wie ein Zauberwort: <em>«C-D-E-F-G-A-H»</em>!"
      )
    },
    2: {
      titel: "2.2 Stammton oder nicht?", badge: "🕵️ Einführung • Echte Stammtöne",
      vorschau: Array.of("C", "Fis", "G", "B", "H"),
      toene: Array.of(60, 64, 67),
      hoerText: "🔊 Echte Stammtöne anhören",
      text: "Nicht jeder Buchstabe ist ein deutscher Stammton – pass gut auf kleine Fallen auf:",
      punkte: Array.of(
        "<strong>Nur 7 Buchstaben:</strong> Echte Stammtöne sind ausschließlich <strong>C, D, E, F, G, A, H</strong>.",
        "<strong>Kein B, K oder M:</strong> Im Deutschen heißt der 7. Ton <strong>H</strong> (nicht B!). Buchstaben wie K oder M gibt es nicht.",
        "<strong>Keine Vorzeichen:</strong> Töne wie <em>Fis, Cis</em> oder <em>Es</em> sind veränderte Töne und <strong>keine</strong> Stammtöne."
      )
    },
    3: {
      titel: "2.3 Finde den Nachbarn", badge: "🏠 Einführung • Nachbartöne",
      vorschau: Array.of("G", "A", "H", "C"),
      toene: Array.of(67, 69, 71, 72),
      hoerText: "🔊 Sprung von H nach oben zu C anhören",
      text: "Jeder Stammton hat einen direkten Nachbarn <strong>darüber</strong> (rechts) und <strong>darunter</strong> (links):",
      punkte: Array.of(
        "<strong>Nachbar DARÜBER (⬆️):</strong> Der nächste Ton in der Reihe (z. B. über D liegt <strong>E</strong>).",
        "<strong>Nachbar DARUNTER (⬇️):</strong> Der Ton direkt davor (z. B. unter G liegt <strong>F</strong>).",
        "<strong>Wichtige Brücke H ↔ C:</strong> Nach <strong>H</strong> beginnt die Reihe oben wieder bei <strong>C</strong>! Unter C liegt also <strong>H</strong>."
      )
    },
    4: {
      titel: "2.4 Lücken-Detektiv", badge: "🧩 Einführung • Reihen ergänzen",
      vorschau: Array.of("E", "F", "?", "A"),
      toene: Array.of(64, 65, 67, 69),
      hoerText: "🔊 Tonfolge E – F – G – A anhören",
      text: "Hier fehlt ein Kärtchen mitten in einer 4er-Reihe – manchmal geht die Reihe rauf, manchmal runter:",
      punkte: Array.of(
        "<strong>Erst Richtung prüfen:</strong> Werden die Buchstaben größer (C → D → E) oder kleiner (F → E → D)?",
        "<strong>Brücke beachten:</strong> Auch hier gilt <em>A – H – C – D</em> (aufwärts) und <em>D – C – H – A</em> (abwärts).",
        "<strong>Tipp:</strong> Lies die Reihe laut mit einer Pause beim «?» – dein Ohr verrät dir den fehlenden Ton!"
      )
    },
    5: {
      titel: "2.5 Doppelschritte", badge: "🦘 Einführung • Einen Ton überspringen",
      vorschau: Array.of("C", "E", "G"),
      toene: Array.of(60, 64, 67),
      hoerText: "🔊 Doppelschritt C – E – G anhören",
      text: "Bei einem <strong>Doppelschritt (⬆️⬆️ oder ⬇️⬇️)</strong> überspringst du genau <strong>einen</strong> Stammton in der Mitte:",
      punkte: Array.of(
        "<strong>Doppelschritt nach OBEN (⬆️⬆️):</strong> Von <strong>C</strong> überspringst du D und landest auf <strong>E</strong> (C – <em>[D]</em> – E).",
        "<strong>Doppelschritt nach UNTEN (⬇️⬇️):</strong> Von <strong>G</strong> überspringst du F und landest auf <strong>E</strong> (G – <em>[F]</em> – E).",
        "<strong>Tipp:</strong> Zähle in Gedanken <em>«Start – hüpf – Ziel»</em>!"
      )
    },
    6: {
      titel: "2.6 Stammtöne-Meister", badge: "🏆 Einführung • Abschluss-Check",
      vorschau: Array.of("C", "D", "E", "F", "G", "A", "H"),
      toene: Array.of(60, 62, 64, 65, 67, 69, 71, 72),
      hoerText: "🔊 Komplette Oktave C bis C anhören",
      text: "Jetzt kommt die Meisterprüfung über alle <strong>7 Stammtöne</strong>! In <strong>12 Fragen</strong> zeigst du, was du kannst:",
      punkte: Array.of(
        "<strong>Reihenfolge & Nachbarn:</strong> C – D – E – F – G – A – H – C vorwärts und rückwärts.",
        "<strong>Echte Stammtöne erkennen:</strong> Keine Verwechslung mit B, Fis oder Es.",
        "<strong>Schritte & Lücken:</strong> Einzelne Schritte und Doppelschritte sicher bestimmen!"
      )
    }
  };
  const k = karten[nr];
  window._kap1IntroPlay = () => k.toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.45), i * 320));
  window._kap1IntroGo = () => startFn();
  const vorschauHtml = k.vorschau.map((b) => b === "?" ? `<div class="stamm-slot" style="width:46px;height:46px;min-width:46px;display:flex;align-items:center;justify-content:center;border-color:#ef4444;color:#ef4444;font-size:22px;">?</div>` : baueKaertchenHTML(b, "", true)).join("");
  const listeHtml = k.punkte.map((p) => `<li style="margin:6px 0;line-height:1.45;">${p}</li>`).join("");
  document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:left;border-top:6px solid #2563eb;"><div class="quiz-meta"><span>${k.badge}</span><span>Kapitel 2</span></div><h2 style="text-align:center;margin:8px 0 10px;">${k.titel}</h2><p style="font-size:15px;color:#1e293b;margin:0 0 10px;">${k.text}</p><div style="display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0;">${vorschauHtml}</div><div style="text-align:center;margin:8px 0 12px;"><button type="button" class="answer-btn" style="background:#dbeafe;border-color:#2563eb;color:#1e3a8a;max-width:340px;" onclick="_kap1IntroPlay()">${k.hoerText}</button></div><ul style="background:#eff6ff;border:1.5px solid #93c5fd;border-radius:14px;padding:12px 16px 12px 32px;margin:0 0 14px;color:#0f172a;font-size:14.5px;">${listeHtml}</ul><div style="text-align:center;"><button type="button" class="btn-primary" style="background:#2563eb;font-size:17px;padding:12px 24px;" onclick="_kap1IntroGo()">Jetzt starten ▶</button></div></div>`;
}

function starteKap1Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap1Intro(1, starteKap1Ordnen);
  if (nummer === 2) zeigeKap1Intro(2, starteKap1StammOderNicht);
  if (nummer === 3) zeigeKap1Intro(3, starteKap1Nachbar);
  if (nummer === 4) zeigeKap1Intro(4, starteKap1Fehlt);
  if (nummer === 5) zeigeKap1Intro(5, starteKap1Doppelschritte);
  if (nummer === 6) zeigeKap1Intro(6, starteKap1Boss);
}
// 1.1 Ordne die Töne (2 Durchgänge: 1x vorwärts C->H, 1x rückwärts H->C)
function starteKap1Ordnen() {
  let runde = 1, gewaehlt = Array.of(), zielReihe = [...REIHENFOLGE], gemischt = mischeListe(REIHENFOLGE);
  const render = (hinweis = "Runde 1 von 2: Tippe die Kärtchen von C bis H an!") => {
    if (gewaehlt.length === zielReihe.length) {
      if (runde === 1) {
        runde = 2; gewaehlt = Array.of(); zielReihe = [...REIHENFOLGE].reverse(); gemischt = mischeListe(REIHENFOLGE);
        render("Super! Runde 2 von 2: Jetzt rückwärts von H hinunter bis C!"); return;
      }
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_1", 120, "Perfekt geordnet!", "Du kannst alle 7 Stammtöne vorwärts und rückwärts in Blitzzeit sortieren!"); return;
    }
    document.getElementById("main-content").innerHTML = `
      <div class="card">
        <div class="quiz-meta"><span>2.1 Ordne die Töne (Runde ${runde}/2)</span><span>${gewaehlt.length} / 7</span></div>
        <h2>${runde === 1 ? "Bringe alle 7 Stammtöne von C bis H in die Reihe!" : "Jetzt rückwärts: Von H hinunter bis C!"}</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div class="slot-row">${zielReihe.map((_, idx) => gewaehlt[idx] ? baueKaertchenHTML(gewaehlt[idx], "", true) : `<div class="stamm-slot">${idx + 1}</div>`).join("")}</div>
        <div class="cards-pool">${gemischt.map((b) => gewaehlt.includes(b) ? "" : baueKaertchenHTML(b, `waehleOrdnen('${b}')`, true)).join("")}</div>
      </div>`;
  };
  window.waehleOrdnen = (b) => {
    const erwartet = zielReihe[gewaehlt.length];
    if (b === erwartet) { klavierAudio.spieleMidi(STAMM_KAERTCHEN[b].midi); gewaehlt.push(b); render(runde === 1 ? "Klasse! Welcher Ton kommt als Nächstes?" : "Stark! Welcher Ton liegt direkt darunter?"); }
    else { klavierAudio.spieleFehler(); render(`Tipp: Nach ${gewaehlt.length === 0 ? "dem Start" : gewaehlt[gewaehlt.length - 1]} kommt nicht ${b}!`); }
  };
  render();
}

// 1.2 Stammton oder nicht? (12 zufällig gemischte Karten)
function starteKap1StammOderNicht() {
  const karten = mischeListe(Array.of(
    { buchstabe: "C", istStamm: true, tipp: "C ist der allererste Stammton!" },
    { buchstabe: "B", istStamm: false, tipp: "Achtung: Im Deutschen heisst der Stammton H, nicht B!" },
    { buchstabe: "G", istStamm: true, tipp: "G gehört zu C–D–E–F–G–A–H." },
    { buchstabe: "Fis", istStamm: false, tipp: "Fis hat ein Kreuz (♯) und ist kein Stammton." },
    { buchstabe: "H", istStamm: true, tipp: "H ist der 7. Stammton!" },
    { buchstabe: "M", istStamm: false, tipp: "Das Musik-Alphabet geht nur von A bis H!" },
    { buchstabe: "E", istStamm: true, tipp: "E ist der 3. Stammton." },
    { buchstabe: "Cis", istStamm: false, tipp: "Cis ist ein erhöhter Ton, kein Stammton." },
    { buchstabe: "F", istStamm: true, tipp: "F liegt direkt nach E (C–D–E–F)." },
    { buchstabe: "Es", istStamm: false, tipp: "Es ist ein erniedrigter Ton und kein Stammton." },
    { buchstabe: "A", istStamm: true, tipp: "A liegt zwischen G und H." },
    { buchstabe: "K", istStamm: false, tipp: "Nach H beginnt wieder C – K gibt es nicht!" }
  ));
  let idx = 0;
  const render = (hinweis = "Gehört dieses Kärtchen zu den 7 Stammtönen?") => {
    if (idx >= karten.length) {
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_2", 120, "Stammton-Detektiv!", "12 von 12 erkannt – du lässt dich von keinem falschen Ton austricksen!"); return;
    }
    const akt = karten[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>2.2 Stammton oder nicht?</span><span>${idx + 1} / ${karten.length}</span></div>
        <h2>Ist das ein Stammton?</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; margin:18px 0;">${baueKaertchenHTML(akt.buchstabe)}</div>
        <div class="answer-grid" style="grid-template-columns: 1fr 1fr;">
          <button class="answer-btn" style="background:#dcfce7; border-color:#22c55e; color:#15803d;" onclick="checkStamm(true)">✅ Ja, Stammton</button>
          <button class="answer-btn" style="background:#fee2e2; border-color:#ef4444; color:#b91c1c;" onclick="checkStamm(false)">❌ Nein, keiner</button>
        </div>
      </div>`;
  };
  window.checkStamm = (wahl) => {
    const akt = karten[idx];
    if (wahl === akt.istStamm) {
      if (akt.istStamm) klavierAudio.spieleMidi(STAMM_KAERTCHEN[akt.buchstabe].midi); else klavierAudio.spieleQuietsch();
      idx++; render("Richtig erkannt! Weiter geht’s:");
    } else { klavierAudio.spieleFehler(); render(`Nicht ganz – Tipp: ${akt.tipp}`); }
  };
  render();
}

// 1.3 Finde den Nachbarn (12 zufällig gemischte Aufgaben)
function starteKap1Nachbar() {
  const aufgaben = mischeListe(Array.of(
    { basis: "D", richtung: "oben", ziel: "E", tipp: "Nach D kommt E (C – D – E)" },
    { basis: "G", richtung: "unten", ziel: "F", tipp: "Vor G steht F (E – F – G)" },
    { basis: "H", richtung: "oben", ziel: "C", tipp: "Nach H kommt oben wieder das C (G – A – H – C)!" },
    { basis: "C", richtung: "unten", ziel: "H", tipp: "Direkt unter dem hohen C liegt H (G – A – H – C)!" },
    { basis: "E", richtung: "oben", ziel: "F", tipp: "Direkt nach E folgt F" },
    { basis: "A", richtung: "unten", ziel: "G", tipp: "Vor A kommt G" },
    { basis: "F", richtung: "oben", ziel: "G", tipp: "Nach F kommt G (E – F – G)" },
    { basis: "D", richtung: "unten", ziel: "C", tipp: "Unter D liegt der Startton C!" },
    { basis: "A", richtung: "oben", ziel: "H", tipp: "Nach A kommt H (G – A – H)" },
    { basis: "F", richtung: "unten", ziel: "E", tipp: "Unter F liegt E (D – E – F)" },
    { basis: "C", richtung: "oben", ziel: "D", tipp: "Direkt über C wohnt D" },
    { basis: "H", richtung: "unten", ziel: "A", tipp: "Vor H steht A (G – A – H)" }
  ));
  let idx = 0;
  const render = (hinweis = "Tippe das richtige Nachbar-Kärtchen an!") => {
    if (idx >= aufgaben.length) {
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_3", 140, "Nachbar-Profi!", "Du kennst jeden oberen und unteren Nachbarn – sogar beim Sprung H ↔ C!"); return;
    }
    const akt = aufgaben[idx];
    const pfeil = akt.richtung === "oben" ? "⬆️ Nachbar DARÜBER" : "⬇️ Nachbar DARUNTER";
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>2.3 Finde den Nachbarn</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <h2>Welcher Stammton liegt direkt ${akt.richtung === "oben" ? "über" : "unter"} ${akt.basis}?</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:16px 0;">${baueKaertchenHTML(akt.basis)}<div style="font-weight:800; color:var(--primary);">${pfeil}</div></div>
        ${baueOktavAuswahlHTML("checkNachbarKap1")}
      </div>`;
  };
  window.checkNachbarKap1 = (wahl, midi) => {
    const akt = aufgaben[idx];
    if (wahl === akt.ziel) { klavierAudio.spieleMidi(midi || STAMM_KAERTCHEN[wahl].midi); idx++; render("Volltreffer! ✅"); }
    else { klavierAudio.spieleFehler(); render(`Fast! Tipp: ${akt.tipp}`); }
  };
  render();
}
// 1.4 (im Menü 2.4) Lücken-Detektiv (12 Aufgaben: 6 aufwärts & 6 abwärts)
function starteKap1Fehlt() {
  const aufgaben = mischeListe(Array.of(
    { reihe: Array.of("C", "?", "E", "F"), ziel: "D", tipp: "Aufwärts: Zwischen C und E liegt D." },
    { reihe: Array.of("E", "F", "?", "A"), ziel: "G", tipp: "Aufwärts: Nach F und vor A steht G." },
    { reihe: Array.of("G", "A", "?", "C"), ziel: "H", tipp: "Aufwärts: Nach A und vor C liegt H." },
    { reihe: Array.of("A", "H", "?", "D"), ziel: "C", tipp: "Aufwärts: Nach H startet wieder C!" },
    { reihe: Array.of("D", "?", "F", "G"), ziel: "E", tipp: "Aufwärts: Zwischen D und F steht E." },
    { reihe: Array.of("F", "G", "?", "H"), ziel: "A", tipp: "Aufwärts: Zwischen G und H liegt A." },
    { reihe: Array.of("F", "E", "?", "C"), ziel: "D", tipp: "Abwärts: F – E – D – C!" },
    { reihe: Array.of("H", "?", "G", "F"), ziel: "A", tipp: "Abwärts: Von H geht es über A nach G!" },
    { reihe: Array.of("G", "F", "?", "D"), ziel: "E", tipp: "Abwärts: G – F – E – D!" },
    { reihe: Array.of("C", "?", "A", "G"), ziel: "H", tipp: "Abwärts: Direkt unter C liegt H (C – H – A – G)!" },
    { reihe: Array.of("A", "G", "F", "?"), ziel: "E", tipp: "Abwärts: A – G – F – E!" },
    { reihe: Array.of("E", "?", "C", "H"), ziel: "D", tipp: "Abwärts: E – D – C – H!" }
  ));
  let idx = 0;
  const render = (hinweis = "Welcher Stammton fehlt an der Stelle mit dem Fragezeichen?") => {
    if (idx >= aufgaben.length) {
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_4", 140, "Lücken-Detektiv!", "Du erkennst jede Lücke – egal ob die Reihe steigt oder fällt!"); return;
    }
    const akt = aufgaben[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>2.4 Lücken in der Tonleiter</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <h2>Welcher Ton fehlt in der Reihe?</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; flex-wrap:nowrap; justify-content:center; align-items:center; gap:10px; margin:18px 0;">
          ${akt.reihe.map((b) => b === "?" ? `<div class="stamm-slot" style="width:52px; height:52px; min-width:52px; display:flex; align-items:center; justify-content:center; border-color:#ef4444; color:#ef4444; font-size:26px;">?</div>` : baueKaertchenHTML(b, "", true)).join("")}
        </div>
        ${baueOktavAuswahlHTML("checkFehltKap1")}
      </div>`;
  };
  window.checkFehltKap1 = (wahl, midi) => {
    const akt = aufgaben[idx];
    if (wahl === akt.ziel) { klavierAudio.spieleMidi(midi || STAMM_KAERTCHEN[wahl].midi); idx++; render("Genau richtig! ✅"); }
    else { klavierAudio.spieleFehler(); render(`Noch nicht – Tipp: ${akt.tipp}`); }
  };
  render();
}

// 1.5 Doppelschritte (10 zufällig gemischte Aufgaben)
function starteKap1Doppelschritte() {
  const aufgaben = mischeListe(Array.of(
    { start: "C", richtung: "hoch", ziel: "E", tipp: "Doppelschritt nach oben von C: C – (D) – E!" },
    { start: "E", richtung: "hoch", ziel: "G", tipp: "Doppelschritt nach oben von E: E – (F) – G!" },
    { start: "G", richtung: "hoch", ziel: "H", tipp: "Doppelschritt nach oben von G: G – (A) – H!" },
    { start: "D", richtung: "hoch", ziel: "F", tipp: "Doppelschritt nach oben von D: D – (E) – F!" },
    { start: "F", richtung: "hoch", ziel: "A", tipp: "Doppelschritt nach oben von F: F – (G) – A!" },
    { start: "G", richtung: "runter", ziel: "E", tipp: "Doppelschritt nach unten von G: G – (F) – E!" },
    { start: "E", richtung: "runter", ziel: "C", tipp: "Doppelschritt nach unten von E: E – (D) – C!" },
    { start: "H", richtung: "runter", ziel: "G", tipp: "Doppelschritt nach unten von H: H – (A) – G!" },
    { start: "A", richtung: "hoch", ziel: "C", tipp: "Doppelschritt nach oben von A: A – (H) – C!" },
    { start: "C", richtung: "runter", ziel: "A", tipp: "Doppelschritt nach unten von C: C – (H) – A!" }
  ));
  let idx = 0;
  const render = (hinweis = "Mache einen Doppelschritt!") => {
    if (idx >= aufgaben.length) {
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_5", 150, "Doppelschritt-Meister!", "Du meisterst alle Doppelschritte vorwärts und rückwärts!"); return;
    }
    const akt = aufgaben[idx];
    const doppelPfeil = akt.richtung === "hoch" ? "⬆️⬆️" : "⬇️⬇️";
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>2.5 Doppelschritte</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <h2>Doppelschritt ${akt.richtung === "hoch" ? "nach OBEN" : "nach UNTEN"} von ${akt.start}:</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:16px 0;">${baueKaertchenHTML(akt.start)}<div style="font-size:28px; font-weight:800;">${doppelPfeil}</div></div>
        ${baueOktavAuswahlHTML("checkSprungKap1")}
      </div>`;
  };
  window.checkSprungKap1 = (wahl, midi) => {
    const akt = aufgaben[idx];
    if (wahl === akt.ziel) { klavierAudio.spieleMidi(midi || STAMM_KAERTCHEN[wahl].midi); idx++; render("Super Doppelschritt! ✅"); }
    else { klavierAudio.spieleFehler(); render(`Fast! Tipp: ${akt.tipp}`); }
  };
  render();
}

// 1.6 (im Menü 2.6) Stammtöne-Meister (12 Abschluss-Fragen)
function starteKap1Boss() {
  const fragen = mischeListe(Array.of(
    { frage: "Wie viele Stammtöne gibt es insgesamt?", antworten: Array.of("5", "7", "8", "12"), ziel: "7", tipp: "Zähle C, D, E, F, G, A, H zusammen." },
    { frage: "Welcher Stammton liegt direkt über H?", antworten: Array.of("A", "B", "C", "D"), ziel: "C", tipp: "Nach H fängt die Reihe wieder bei C an!" },
    { frage: "Welcher Ton liegt genau in der Mitte zwischen E und G?", antworten: Array.of("D", "F", "A", "H"), ziel: "F", tipp: "C – D – E – F – G!" },
    { frage: "Was ist KEIN echter Stammton?", antworten: Array.of("D", "F", "Fis", "A"), ziel: "Fis", tipp: "Stammtöne haben keine Vorzeichen wie -is oder -es." },
    { frage: "Welcher Stammton kommt direkt vor G?", antworten: Array.of("E", "F", "A", "H"), ziel: "F", tipp: "E – F – G – A!" },
    { frage: "Ein Schritt nach oben von D landet auf:", antworten: Array.of("C", "E", "F", "G"), ziel: "E", tipp: "Direkt nach D kommt E (C – D – E)!" },
    { frage: "Welcher Ton liegt direkt unter C?", antworten: Array.of("D", "G", "A", "H"), ziel: "H", tipp: "Unter dem C wohnt der 7. Stammton H." },
    { frage: "Welche Reihe stimmt rückwärts?", antworten: Array.of("H – A – G – F", "H – G – A – F", "A – H – G – F", "G – H – A – F"), ziel: "H – A – G – F", tipp: "Von oben nach unten: H, A, G, F, E, D, C." },
    { frage: "Welcher Ton liegt zwischen G und H?", antworten: Array.of("F", "A", "B", "C"), ziel: "A", tipp: "G – A – H!" },
    { frage: "Wie heisst der 4. Stammton (C = 1, D = 2, E = 3)?", antworten: Array.of("F", "G", "A", "H"), ziel: "F", tipp: "1=C, 2=D, 3=E, 4=F!" },
    { frage: "Ein Schritt nach unten von A landet auf:", antworten: Array.of("F", "G", "H", "C"), ziel: "G", tipp: "Direkt unter A liegt G (G – A – H)!" },
    { frage: "Welcher Stammton fehlt: A – H – C – ? – E", antworten: Array.of("B", "D", "F", "G"), ziel: "D", tipp: "Nach C kommt D!" }
  ));
  let idx = 0;
  const render = (hinweis = "Meister-Prüfung Kapitel 1: Wähle die richtige Antwort!") => {
    if (idx >= fragen.length) {
      if (typeof starteFanfareUndKonfetti === "function") starteFanfareUndKonfetti();
      abschliessenSpiel("kap1_6", 200, "Stammtöne-Meister! 🏆", "Du hast alle 12 Meisterfragen von Kapitel 1 souverän gelöst!"); return;
    }
    const akt = fragen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>2.6 Stammtöne-Meister</span><span>${idx + 1} / ${fragen.length}</span></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns: 1fr 1fr; margin-top:18px;">
          ${mischeListe(akt.antworten).map((a) => `<button class="answer-btn" onclick="checkBossKap1('${a}')">${a}</button>`).join("")}
        </div>
      </div>`;
  };
  window.checkBossKap1 = (wahl) => {
    const akt = fragen[idx];
    if (wahl === akt.ziel) { klavierAudio.spieleErfolg(); idx++; render("Stark! Nächste Meisterfrage:"); }
    else { klavierAudio.spieleFehler(); render(`Tipp: ${akt.tipp}`); }
  };
  render();
}
