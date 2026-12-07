// =========================================================
// KAPITEL 46: Die Hauptstufen & Kadenz (I – IV – V – I)
// =========================================================

function spieleKap46Kadenz(akkorde) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  akkorde.forEach((toene, idx) => {
    setTimeout(() => {
      toene.forEach((m, stimmeIdx) => {
        const lautstaerke = stimmeIdx === 0 ? 0.68 : 0.52;
        klavierAudio.spieleMidi(m, 0.72, lautstaerke);
      });
    }, idx * 620);
  });
}

// 4-stimmiger Satz (Bass + enge Stimmführung / Dreiklangsumkehrungen)
const SATZ46 = {
  C_I:  Array.of(48, 60, 64, 67),
  C_IV: Array.of(53, 60, 65, 69),
  C_V:  Array.of(55, 59, 62, 67),
  G_I:  Array.of(55, 59, 62, 67),
  G_IV: Array.of(48, 60, 64, 67),
  G_V:  Array.of(50, 57, 62, 66),
  F_I:  Array.of(53, 57, 60, 65),
  F_IV: Array.of(46, 58, 62, 65),
  F_V:  Array.of(48, 55, 60, 64)
};
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 46 (wie KAP45_INTROS)
// =========================================================

function spieleKap46Akkord(toene) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.55, 0.7), i * 180));
  setTimeout(() => toene.forEach((m) => klavierAudio.spieleMidi(m, 0.95, 0.58)), 620);
}

const KAP46_INTROS = {
  1: {
    titel: "46.1 Die drei Säulen: Tonika (I), Subdominante (IV) & Dominante (V)",
    icon: "🏛️",
    farbe: "#d97706",
    text: "Fast jedes Lied baut auf den <b>3 Hauptstufen</b> einer Tonleiter auf: Auf der 1. Stufe steht die <b>Tonika (I)</b>, auf der 4. Stufe die <b>Subdominante (IV)</b> und auf der 5. Stufe die <b>Dominante (V)</b>.",
    merksatz: "💡 <b>Rollen-Spickzettel:</b> <b>I = Tonika</b> (Zuhause & Ruhe) • <b>IV = Subdominante</b> (Aufbruch & Bewegung) • <b>V = Dominante</b> (Spannung)!",
    klangText: "🔊 C-Dur Tonika (C – E – G) anhören",
    spieleFn: () => spieleKap46Akkord(Array.of(60, 64, 67))
  },
  2: {
    titel: "46.2 Kadenz-Baukasten: Akkorde in C-, G- & F-Dur bestimmen",
    icon: "🧱",
    farbe: "#d97706",
    text: "Zähle vom Grundton (I) aus bis zum <b>4. Ton (IV)</b> und zum <b>5. Ton (V)</b> hinauf. Achte dabei immer auf das Vorzeichen der Tonart (in <b>G-Dur</b> ein <b>Fis</b>, in <b>F-Dur</b> ein <b>B</b>)!",
    merksatz: "💡 <b>Kadenz-Bauplan:</b> <b>C-Dur:</b> C – F – G • <b>G-Dur:</b> G – C – D (d–fis–a) • <b>F-Dur:</b> F – B – C (b–d–f)!",
    klangText: "🔊 Dominante G-Dur (G – H – D) anhören",
    spieleFn: () => spieleKap46Akkord(Array.of(67, 71, 74))
  },
  3: {
    titel: "46.3 Gehör-Labor: Zuhause (I), Aufbruch (IV) oder Spannung (V)?",
    icon: "👂",
    farbe: "#d97706",
    text: "Höre genau hin, wie sich der Akkord nach der Tonika (I) anfühlt: Klingt er offen und wanderlustig, ist es die <b>Subdominante (IV)</b>. Drängt er stark zurück nach Hause, hörst du die <b>Dominante (V)</b>!",
    merksatz: "💡 <b>Hör-Tipp:</b> Bleibt der Grundton im Kopf noch angenehm liegen, ist es oft <b>IV</b> – reibt er sich deutlich, ist es <b>V</b>!",
    klangText: "🔊 Subdominante F-Dur (F – A – C) anhören",
    spieleFn: () => spieleKap46Akkord(Array.of(65, 69, 72))
  },
  4: {
    titel: "46.4 Klaviatur-Kadenz: Hauptstufen auf den Tasten finden",
    icon: "🎹",
    farbe: "#d97706",
    text: "Starte auf der Klaviatur beim Grundton (I): Gehe <b>5 Halbtonschritte</b> (reine Quarte) hinauf zur <b>IV. Stufe</b> und <b>7 Halbtonschritte</b> (reine Quinte) hinauf zur <b>V. Stufe</b>!",
    merksatz: "💡 <b>Nachbar-Trick:</b> Die <b>IV.</b> und die <b>V. Stufe</b> liegen auf dem Klavier immer genau <b>1 Ganztonschritt</b> nebeneinander!",
    klangText: "🔊 Kadenz-Schluss (G-Dur → C-Dur) anhören",
    spieleFn: () => {
      spieleKap46Akkord(Array.of(67, 71, 74));
      setTimeout(() => spieleKap46Akkord(Array.of(60, 64, 67)), 1100);
    }
  },
  5: {
    titel: "46.5 Kadenz-Meisterprüfung (I – IV – V – I)",
    icon: "🏆",
    farbe: "#d97706",
    text: "Zeige jetzt alles, was du über <b>Tonika (I), Subdominante (IV) und Dominante (V)</b> in C-, G- und F-Dur gelernt hast!",
    merksatz: "💡 <b>Meister-Motto:</b> Zuhause (I) → Aufbruch (IV) → Spannung (V) → wieder Zuhause (I)!",
    klangText: "🔊 Sieger-Tonika (C-Dur) anhören",
    spieleFn: () => spieleKap46Akkord(Array.of(60, 64, 67, 72))
  }
};

function zeigeKap46Intro(nr, startFn) {
  const info = KAP46_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(46)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap46-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap46-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap46-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap46-intro-start").onclick = () => startFn();
}

// 46.1 Die drei Säulen: Tonika (I), Subdominante (IV) & Dominante (V) – 8 Übungen
function starteKap46Saeulen(skipIntro = false) {
  if (!skipIntro) { zeigeKap46Intro(1, () => starteKap46Saeulen(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ46.C_I), frage: "Säule 1: Auf welcher Stufe einer Tonleiter steht die Tonika (I) – das musikalische Zuhause?", opt: Array.of("Auf der 1. Stufe", "Auf der 4. Stufe", "Auf der 5. Stufe", "Auf der 7. Stufe"), richtig: 0 },
    { toene: Array.of(SATZ46.C_IV), frage: "Säule 2: Auf welcher Stufe einer Tonleiter steht die Subdominante (IV)?", opt: Array.of("Auf der 2. Stufe", "Auf der 4. Stufe", "Auf der 5. Stufe", "Auf der 6. Stufe"), richtig: 1 },
    { toene: Array.of(SATZ46.C_V), frage: "Säule 3: Auf welcher Stufe einer Tonleiter steht die spannende Dominante (V)?", opt: Array.of("Auf der 3. Stufe", "Auf der 4. Stufe", "Auf der 5. Stufe", "Auf der 8. Stufe"), richtig: 2 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV, SATZ46.C_V, SATZ46.C_I), frage: "Säule 4: Wie lautet die klassische Reihenfolge einer vollständigen Kadenz?", opt: Array.of("V – IV – I – V", "IV – I – V – IV", "I – II – III – I", "I – IV – V – I"), richtig: 3 },
    { toene: Array.of(SATZ46.C_I), frage: "Säule 5: Welche drei Töne bilden in C-Dur die Tonika (I)?", opt: Array.of("C – E – G", "F – A – C", "G – H – D", "D – F – A"), richtig: 0 },
    { toene: Array.of(SATZ46.C_IV), frage: "Säule 6: Welche drei Töne bilden in C-Dur die Subdominante (IV)?", opt: Array.of("G – H – D", "F – A – C", "E – G – H", "A – C – E"), richtig: 1 },
    { toene: Array.of(SATZ46.C_V), frage: "Säule 7: Welche drei Töne bilden in C-Dur die Dominante (V)?", opt: Array.of("C – E – G", "F – A – C", "G – H – D", "H – D – F"), richtig: 2 },
    { toene: Array.of(SATZ46.C_V, SATZ46.C_I), frage: "Säule 8: Welcher Akkord erzeugt die stärkste Spannung und drängt zurück nach Hause?", opt: Array.of("Die Subdominante", "Die Tonika", "Die Terz", "Die Dominante"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap46_1", 160, "Kadenz-Architekt:in! 🏛️🦁", "8 von 8! Tonika (I), Subdominante (IV) und Dominante (V) stehen felsenfest!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap46_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>46.1 Die drei Säulen (I · IV · V)</span><span>Säule ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">🏛️🦁</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap46Kadenz(${JSON.stringify(akt.toene)})">🔊 Klang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "I = Zuhause · IV = Aufbruch · V = Spannung!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap46_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap46Kadenz(akt.toene); idx++; render("Säulen-Treffer! 🏛️✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Zähle die Stufen der Tonleiter (1 – 4 – 5) ab! ❌"); }
  };
  render();
  setTimeout(() => spieleKap46Kadenz(fragen[0].toene), 250);
}
// 46.2 Kadenz-Baukasten: Akkorde in C-, G- & F-Dur bestimmen – 8 Übungen
function starteKap46Baukasten(skipIntro = false) {
  if (!skipIntro) { zeigeKap46Intro(2, () => starteKap46Baukasten(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ46.G_V), frage: "Baukasten 1: In G-Dur ist G-Dur die Tonika (I). Welcher Akkord ist die Dominante (V)?", opt: Array.of("D-Dur", "C-Dur", "A-Dur", "e-Moll"), richtig: 0 },
    { toene: Array.of(SATZ46.G_IV), frage: "Baukasten 2: Welcher Akkord ist in G-Dur die Subdominante (IV)?", opt: Array.of("D-Dur", "C-Dur", "F-Dur", "a-Moll"), richtig: 1 },
    { toene: Array.of(SATZ46.F_IV), frage: "Baukasten 3: In F-Dur ist F-Dur die Tonika (I). Welcher Akkord ist die Subdominante (IV)?", opt: Array.of("C-Dur", "G-Dur", "B-Dur", "d-Moll"), richtig: 2 },
    { toene: Array.of(SATZ46.F_V), frage: "Baukasten 4: Welcher Akkord ist in F-Dur die Dominante (V)?", opt: Array.of("B-Dur", "G-Dur", "Es-Dur", "C-Dur"), richtig: 3 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV, SATZ46.C_V, SATZ46.C_I), frage: "Baukasten 5: Wie lautet die vollständige Kadenz (I – IV – V – I) in C-Dur?", opt: Array.of("C-Dur – F-Dur – G-Dur – C-Dur", "C-Dur – G-Dur – F-Dur – C-Dur", "F-Dur – G-Dur – C-Dur – F-Dur", "G-Dur – C-Dur – D-Dur – G-Dur"), richtig: 0 },
    { toene: Array.of(SATZ46.G_I, SATZ46.G_IV, SATZ46.G_V, SATZ46.G_I), frage: "Baukasten 6: Wie lautet die vollständige Kadenz (I – IV – V – I) in G-Dur?", opt: Array.of("G-Dur – D-Dur – C-Dur – G-Dur", "G-Dur – C-Dur – D-Dur – G-Dur", "G-Dur – A-Dur – D-Dur – G-Dur", "C-Dur – F-Dur – G-Dur – C-Dur"), richtig: 1 },
    { toene: Array.of(SATZ46.F_I, SATZ46.F_IV, SATZ46.F_V, SATZ46.F_I), frage: "Baukasten 7: Wie lautet die vollständige Kadenz (I – IV – V – I) in F-Dur?", opt: Array.of("F-Dur – C-Dur – B-Dur – F-Dur", "F-Dur – G-Dur – C-Dur – F-Dur", "F-Dur – B-Dur – C-Dur – F-Dur", "B-Dur – Es-Dur – F-Dur – B-Dur"), richtig: 2 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV, SATZ46.C_V, SATZ46.C_I), frage: "Baukasten 8: Welches Tongeschlecht haben alle drei Hauptstufen (I, IV und V) einer Dur-Tonart?", opt: Array.of("Alle drei sind Moll-Dreiklänge", "Nur die I ist ein Dur-Dreiklang", "Nur die V ist ein Dur-Dreiklang", "Alle drei sind Dur-Dreiklänge"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap46_2", 170, "Kadenz-Baumeister:in! 🧱🦁", "8 von 8! Du baust die Hauptstufen in C-, G- und F-Dur im Schlaf!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap46_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>46.2 Kadenz-Baukasten</span><span>Aufgabe ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">🧱🎶</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap46Kadenz(${JSON.stringify(akt.toene)})">🔊 Kadenz anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle die Tonleiter-Stufen 1 (I), 4 (IV) und 5 (V)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap46_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap46Kadenz(akt.toene); idx++; render("Baukasten-Treffer! 🧱✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Zähle von der Tonika 4 bzw. 5 Töne hinauf! ❌"); }
  };
  render();
  setTimeout(() => spieleKap46Kadenz(fragen[0].toene), 250);
}
// 46.3 Gehör-Labor: Zuhause (I), Aufbruch (IV) oder Spannung (V)? – 8 Übungen
function starteKap46Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap46Intro(3, () => starteKap46Hoeren(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ46.C_I, SATZ46.C_V), frage: "Hör-Labor 1: Erst kommt Zuhause (C-Dur) – wo bleibt die Musik beim 2. Akkord stehen?", opt: Array.of("Auf der Dominante (Halbschluss)", "Auf der Tonika (Ganzschluss)", "Auf der Subdominante (Plagalschluss)", "Auf der parallelen Moll-Tonart"), richtig: 0 },
    { toene: Array.of(SATZ46.C_V, SATZ46.C_I), frage: "Hör-Labor 2: Nach der Spannung (V) kehrt der 2. Akkord nach Hause zurück – wie heisst dieser Schluss?", opt: Array.of("Halbschluss", "Ganzschluss", "Trugschluss", "Plagalschluss"), richtig: 1 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV), frage: "Hör-Labor 3: Der 2. Akkord öffnet sich warm wie ein Aufbruch in die Weite – welche Stufe ist das?", opt: Array.of("Die Dominante", "Die Tonika", "Die Subdominante", "Die Oktave"), richtig: 2 },
    { toene: Array.of(SATZ46.C_IV, SATZ46.C_I), frage: "Hör-Labor 4: Der feierliche «A-men»-Schluss (IV → I) – wie nennt man diese Wendung?", opt: Array.of("Halbschluss", "Trugschluss", "Ganzschluss", "Plagalschluss"), richtig: 3 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV, SATZ46.C_V, SATZ46.C_I), frage: "Hör-Labor 5: Hör die 4 Akkorde der Reihe nach – welche Kadenz erklingt hier?", opt: Array.of("I – IV – V – I", "I – V – IV – I", "V – IV – I – V", "IV – I – V – I"), richtig: 0 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_V, SATZ46.C_I), frage: "Hör-Labor 6: Drei Akkorde: Zuhause → Spannung → Zuhause! Welche Stufenfolge hörst du?", opt: Array.of("I – IV – I", "I – V – I", "IV – V – IV", "V – I – V"), richtig: 1 },
    { toene: Array.of(SATZ46.C_I, SATZ46.C_IV, SATZ46.C_V), frage: "Hör-Labor 7: Diese 3 Akkorde (I – IV – V) brechen am Ende gespannt ab – wie klingt das?", opt: Array.of("Völlig abgeschlossen wie am Liedende", "Wie eine Pause im Takt", "Wie eine offene Frage", "Wie ein tiefes Echo"), richtig: 2 },
    { toene: Array.of(SATZ46.C_V, SATZ46.C_I), frage: "Hör-Labor 8: Welcher Ton im G-Dur-Akkord (G – H – D) zieht als Leitton besonders stark zum C hinauf?", opt: Array.of("Das G", "Das D", "Das F", "Das H"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap46_3", 180, "Kadenz-Gehör-Meister:in! 👂🦁", "8 von 8! Du hörst Spannung, Aufbruch und Zuhause sofort heraus!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap46_3(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>46.3 Gehör-Labor</span><span>Hör-Check ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">👂🎶</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#d97706;" onclick="spieleKap46Kadenz(${JSON.stringify(akt.toene)})">🔊 Akkordfolge anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Lausche: Bleibt es offen (V) oder kommt es nach Hause (I)?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
    setTimeout(() => spieleKap46Kadenz(akt.toene), 250);
  };

  window.checkKap46_3 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap46Kadenz(akt.toene); idx++; render("Gehör-Treffer! 👂✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Hör dir die Akkordfolge noch einmal an! ❌"); }
  };
  render();
}
// 46.4 Klaviatur-Kadenz: Hauptstufen auf den Tasten finden – 8 Übungen
function starteKap46Klavier(skipIntro = false) {
  if (!skipIntro) { zeigeKap46Intro(4, () => starteKap46Klavier(true)); return; }
  const aufgaben = Array.of(
    { text: "Tasten-Check 1: Tippe den Grundton der Tonika (I) in C-Dur an!", ziel: "C", midi: 60 },
    { text: "Tasten-Check 2: Tippe den Grundton der Subdominante (IV) in C-Dur an!", ziel: "F", midi: 65 },
    { text: "Tasten-Check 3: Tippe den Grundton der Dominante (V) in C-Dur an!", ziel: "G", midi: 67 },
    { text: "Tasten-Check 4: Tippe den Leitton in C-Dur (3. Ton der Dominante G–H–D) an!", ziel: "H", midi: 71 },
    { text: "Tasten-Check 5: In G-Dur ist G die Tonika (I). Tippe die Subdominante (IV) an!", ziel: "C", midi: 60 },
    { text: "Tasten-Check 6: In G-Dur ist G die Tonika (I). Tippe den Grundton der Dominante (V) an!", ziel: "D", midi: 62 },
    { text: "Tasten-Check 7: In F-Dur ist F die Tonika (I). Tippe den Grundton der Dominante (V) an!", ziel: "C", midi: 60 },
    { text: "Tasten-Check 8: Tippe die Terz der C-Dur-Tonika (C – ? – G) an!", ziel: "E", midi: 64 }
  );
  const tasten = Array.of(
    { name: "C", midi: 60 }, { name: "D", midi: 62 }, { name: "E", midi: 64 },
    { name: "F", midi: 65 }, { name: "G", midi: 67 }, { name: "A", midi: 69 },
    { name: "H", midi: 71 }, { name: "C", midi: 72 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap46_4", 190, "Klaviatur-Kadenz-Profi! 🎹🦁", "8 von 8! Du findest jede Hauptstufe blitzschnell auf den Tasten!");
      return;
    }
    const akt = aufgaben[idx];
    const klavierHTML = tasten.map((t) => `
      <button type="button" onclick="checkKap46_4('${t.name}', ${t.midi})"
        style="flex:1; min-width:38px; height:128px; background:#fff; border:2px solid #cbd5e1; border-radius:0 0 12px 12px; font-weight:900; font-size:16px; color:#1e293b; display:flex; align-items:flex-end; justify-content:center; padding-bottom:12px; cursor:pointer; box-shadow:0 4px 0 #94a3b8;">
        ${t.name}
      </button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>46.4 Klaviatur-Kadenz</span><span>Taste ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🎹✨</div>
        <h2>${akt.text}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Klicke auf die richtige weisse Taste!"}</p>
        <div style="display:flex; gap:5px; max-width:440px; margin:14px auto 4px;">${klavierHTML}</div>
      </div>`;
  };

  window.checkKap46_4 = (name, midi) => {
    const akt = aufgaben[idx];
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(midi, 0.45, 0.8);
    if (name === akt.ziel) { idx++; render("Tasten-Volltreffer! 🎹✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render(`Das war ${name} – zähle noch einmal ab! ❌`); }
  };
  render();
}
// 46.5 Kadenz-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap46Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap46Intro(5, () => starteKap46Finale(true)); return; }
  const fragen = Array.of(
    { frage: "Prüfung 1: Welche drei Stufen bilden die Hauptstufen jeder Tonart?", opt: Array.of("I, IV und V", "I, II und III", "II, III und VI", "IV, VI und VII"), richtig: 0 },
    { frage: "Prüfung 2: Wie heisst die 1. Stufe – das musikalische Zuhause?", opt: Array.of("Dominante", "Tonika", "Subdominante", "Leitton"), richtig: 1 },
    { frage: "Prüfung 3: Wie heisst die 4. Stufe einer Tonleiter?", opt: Array.of("Tonika", "Dominante", "Subdominante", "Oktave"), richtig: 2 },
    { frage: "Prüfung 4: Wie heisst die 5. Stufe – der spannungsvolle Akkord vor dem Schluss?", opt: Array.of("Tonika", "Subdominante", "Terz", "Dominante"), richtig: 3 },
    { frage: "Prüfung 5: Welche Akkorde bilden in C-Dur die Kadenz I – IV – V – I?", opt: Array.of("C-Dur – F-Dur – G-Dur – C-Dur", "C-Dur – G-Dur – F-Dur – C-Dur", "F-Dur – G-Dur – C-Dur – F-Dur", "G-Dur – C-Dur – D-Dur – G-Dur"), richtig: 0 },
    { frage: "Prüfung 6: Welcher Akkord ist in G-Dur die Dominante (V)?", opt: Array.of("C-Dur", "D-Dur", "A-Dur", "F-Dur"), richtig: 1 },
    { frage: "Prüfung 7: Welcher Akkord ist in F-Dur die Subdominante (IV)?", opt: Array.of("C-Dur", "G-Dur", "B-Dur", "Es-Dur"), richtig: 2 },
    { frage: "Prüfung 8: Wie nennt man den spannungsreichen Schluss auf der Dominante (V)?", opt: Array.of("Ganzschluss", "Plagalschluss", "Trugschluss", "Halbschluss"), richtig: 3 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🏛️</div><h2>Kadenz-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" style="background:#d97706;" onclick="starteKap46Finale()">Kadenz-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap46_5", 230, "Kadenz-Grossmeister:in! 🏆🏛️🦁", "8 von 8! Du beherrschst Tonika (I), Subdominante (IV) und Dominante (V) in Theorie, Gehör und auf den Tasten!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap46_5(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Kadenz-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏛️🦁</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "I – IV – V – I · Meisterprüfung!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap46_5 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.3, 0.85);
      idx++; render("Meistertreffer! 🏛️✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
