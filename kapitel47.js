// =========================================================
// KAPITEL 47: Dominantseptakkord (V7) & Auflösung
// =========================================================

function spieleKap47V7(akkorde) {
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

// 4-stimmiger Satz (Bass + enge Stimmführung / Umkehrungen)
const SATZ47 = {
  C_I:   Array.of(48, 60, 64, 67),
  C_IV:  Array.of(53, 60, 65, 69),
  C_V:   Array.of(55, 59, 62, 67),
  C_V7:  Array.of(55, 59, 65, 67),
  G_I:   Array.of(55, 59, 62, 67),
  G_V7:  Array.of(50, 60, 62, 66),
  F_I:   Array.of(53, 57, 60, 65),
  F_V7:  Array.of(48, 58, 60, 64),
  TRIT:  Array.of(59, 65),
  TRIT_R:Array.of(60, 64)
};
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 47: Dominantseptakkord (V7)
// =========================================================

function spieleKap47Akkord(toene) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.55, 0.68), i * 160));
  setTimeout(() => toene.forEach((m) => klavierAudio.spieleMidi(m, 0.95, 0.56)), 680);
}

const KAP47_INTROS = {
  1: {
    titel: "47.1 Der 4. Ton: Vom Dreiklang (V) zum Septakkord (V7)",
    icon: "🔢",
    farbe: "#b45309",
    text: "Setzen wir auf den Dominante-Dreiklang (V) noch eine <b>kleine Terz</b> oben drauf, entsteht ein Vierklang: der <b>Dominantseptakkord (V7)</b>! Die «7» steht für die Septime vom Grundton bis zum obersten Ton.",
    merksatz: "💡 <b>Bauplan V7:</b> <b>Dur-Dreiklang + kleine Terz</b> oben drauf • Beispiel in C-Dur: <b>G7 = G – H – D – F</b>!",
    klangText: "🔊 G7-Akkord (G – H – D – F) anhören",
    spieleFn: () => spieleKap47Akkord(Array.of(67, 71, 74, 77))
  },
  2: {
    titel: "47.2 Leitton & Septime: Wohin lösen sich die Spannungstöne auf?",
    icon: "🧲",
    farbe: "#b45309",
    text: "Im <b>V7-Akkord</b> stecken zwei starke Magnet-Töne, die unbedingt nach Hause zur <b>Tonika (I)</b> wollen: Der <b>Leitton</b> (Terz von V7) steigt 1 Halbtonschritt <b>hinauf</b>, und die <b>Septime</b> sinkt 1 Schritt <b>abwärts</b>!",
    merksatz: "💡 <b>Auflösungs-Regel (G7 → C):</b> <b>H (Leitton) → C</b> (hinauf) • <b>F (Septime) → E</b> (hinab)!",
    klangText: "🔊 Auflösung G7 → C-Dur anhören",
    spieleFn: () => {
      spieleKap47Akkord(Array.of(67, 71, 74, 77));
      setTimeout(() => spieleKap47Akkord(Array.of(60, 64, 67, 72)), 1200);
    }
  },
  3: {
    titel: "47.3 Gehör-Duell: Dreiklang oder spannender V7-Akkord?",
    icon: "👂",
    farbe: "#b45309",
    text: "Ein normaler Dur-Dreiklang (V) klingt schon spannend, aber mit dem <b>4. Ton (der Septime)</b> entsteht eine richtig knackige Reibung, die sofort nach Erlösung ruft!",
    merksatz: "💡 <b>Hör-Tipp:</b> Achte auf die feine Reibung oben im Akkord – klingt er besonders «hungrig» nach dem Schlussakkord, ist es <b>V7</b>!",
    klangText: "🔊 Vergleich: G-Dur (V) vs. G7 (V7)",
    spieleFn: () => {
      spieleKap47Akkord(Array.of(67, 71, 74));
      setTimeout(() => spieleKap47Akkord(Array.of(67, 71, 74, 77)), 1250);
    }
  },
  4: {
    titel: "47.4 V7-Meisterprüfung (Aufbau, Auflösung & Gehör)",
    icon: "🏆",
    farbe: "#b45309",
    text: "Prüfe jetzt dein komplettes Wissen über den <b>Dominantseptakkord (V7)</b>, seine 4 Töne und die Auflösung von <b>Leitton</b> und <b>Septime</b>!",
    merksatz: "💡 <b>Meister-Motto:</b> V7 = 4 Töne • Leitton steigt 1 HT auf • Septime sinkt 1 Schritt ab! ⚡",
    klangText: "🔊 Sieger-Auflösung (D7 → G-Dur) anhören",
    spieleFn: () => {
      spieleKap47Akkord(Array.of(62, 66, 69, 72));
      setTimeout(() => spieleKap47Akkord(Array.of(67, 71, 74, 79)), 1200);
    }
  }
};

function zeigeKap47Intro(nr, startFn) {
  const info = KAP47_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(47)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap47-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap47-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap47-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap47-intro-start").onclick = () => startFn();
}

// 47.1 Vom Dreiklang (V) zum Septakkord (V7) – 8 Übungen
function starteKap47Aufbau(skipIntro = false) { if (!skipIntro) { zeigeKap47Intro(1, () => starteKap47Aufbau(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ47.C_V7), frage: "Aufbau 1: Aus wie vielen Tönen besteht ein Dominantseptakkord (V7)?", opt: Array.of("Aus 4 Tönen", "Aus 3 Tönen", "Aus 2 Tönen", "Aus 5 Tönen"), richtig: 0 },
    { toene: Array.of(SATZ47.C_V7), frage: "Aufbau 2: Welches Intervall kommt beim V7-Akkord über dem Grundton zum Dreiklang dazu?", opt: Array.of("Die Oktave", "Die kleine Septime", "Die reine Quarte", "Die grosse Sekunde"), richtig: 1 },
    { toene: Array.of(SATZ47.C_V7), frage: "Aufbau 3: Aus welchen vier Tönen besteht der Dominantseptakkord G7 in C-Dur?", opt: Array.of("C – E – G – H", "F – A – C – E", "G – H – D – F", "D – Fis – A – C"), richtig: 2 },
    { toene: Array.of(SATZ47.C_V7), frage: "Aufbau 4: Welcher 4. Ton macht aus dem G-Dur-Dreiklang (G – H – D) den G7-Akkord?", opt: Array.of("Das E", "Das Fis", "Das A", "Das F"), richtig: 3 },
    { toene: Array.of(SATZ47.G_V7), frage: "Aufbau 5: Wie heisst der Dominantseptakkord (V7) in der Tonart G-Dur?", opt: Array.of("D7", "G7", "C7", "A7"), richtig: 0 },
    { toene: Array.of(SATZ47.F_V7), frage: "Aufbau 6: Wie heisst der Dominantseptakkord (V7) in der Tonart F-Dur?", opt: Array.of("F7", "C7", "B7", "G7"), richtig: 1 },
    { toene: Array.of(SATZ47.C_V7), frage: "Aufbau 7: Wie viele Halbtonschritte liegen in G7 zwischen dem Grundton G und dem F?", opt: Array.of("11 Halbtonschritte", "12 Halbtonschritte", "10 Halbtonschritte", "7 Halbtonschritte"), richtig: 2 },
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Aufbau 8: Welche Wirkung hat ein V7-Akkord unmittelbar vor der Tonika (I)?", opt: Array.of("Er nimmt alle Spannung weg", "Er klingt völlig abgeschlossen", "Er ersetzt die Tonika", "Er verstärkt den Drang zur Auflösung"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap47_1", 160, "V7-Baumeister:in! ⚡🦁", "8 von 8! Du kennst Aufbau und Töne des Dominantseptakkords (V7)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap47_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>47.1 Vom Dreiklang zum V7</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">⚡🔢</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap47V7(${JSON.stringify(akt.toene)})">🔊 Klang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "V7 = Dur-Dreiklang + kleine Septime (4 Töne)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap47_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap47V7(akt.toene); idx++; render("V7-Volltreffer! ⚡✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Zähle die 4 Terz-Schritte (1 – 3 – 5 – 7) ab! ❌"); }
  };
  render();
  setTimeout(() => spieleKap47V7(fragen.toene), 250);
}
// 47.2 Leitton & Septime: Wohin lösen sich die Spannungstöne auf? – 8 Übungen
function starteKap47Aufloesung(skipIntro = false) { if (!skipIntro) { zeigeKap47Intro(2, () => starteKap47Aufloesung(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Magnet 1: Wohin löst sich der Leitton H (aus G7) beim Schritt nach C-Dur auf?", opt: Array.of("Einen Halbton hinauf zum C", "Einen Ganzton hinab zum A", "Er bleibt auf H liegen", "Einen Halbton hinab zum B"), richtig: 0 },
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Magnet 2: Wohin löst sich die Septime F (aus G7) beim Schritt nach C-Dur auf?", opt: Array.of("Einen Ganzton hinauf zum G", "Einen Halbton hinab zum E", "Einen Ganzton hinab zum D", "Eine Quinte hinauf zum C"), richtig: 1 },
    { toene: Array.of(SATZ47.TRIT, SATZ47.TRIT_R), frage: "Magnet 3: Welches spannende Intervall steckt in jedem V7-Akkord zwischen Leitton und Septime?", opt: Array.of("Eine reine Quinte", "Eine grosse Terz", "Der Tritonus", "Eine reine Oktave"), richtig: 2 },
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Magnet 4: Wie bewegen sich Leitton (H → C) und Septime (F → E) bei der Auflösung?", opt: Array.of("Beide springen gemeinsam nach oben", "Beide springen gemeinsam nach unten", "Beide bleiben als Liegeton stehen", "In Gegenbewegung aufeinander zu"), richtig: 3 },
    { toene: Array.of(SATZ47.G_V7, SATZ47.G_I), frage: "Magnet 5: Wohin löst sich in D7 (D – Fis – A – C) der Leitton Fis beim Schritt nach G-Dur auf?", opt: Array.of("Hinauf zum G", "Hinab zum E", "Hinauf zum A", "Hinab zum D"), richtig: 0 },
    { toene: Array.of(SATZ47.G_V7, SATZ47.G_I), frage: "Magnet 6: Wohin löst sich in D7 (D – Fis – A – C) die Septime C beim Schritt nach G-Dur auf?", opt: Array.of("Hinauf zum D", "Hinab zum H", "Hinab zum A", "Hinauf zum E"), richtig: 1 },
    { toene: Array.of(SATZ47.F_V7, SATZ47.F_I), frage: "Magnet 7: Wohin löst sich in C7 (C – E – G – B) die Septime B beim Schritt nach F-Dur auf?", opt: Array.of("Hinauf zum C", "Hinab zum G", "Hinab zum A", "Hinauf zum D"), richtig: 2 },
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Magnet 8: Welcher Ton bleibt beim Wechsel von G7 (G – H – D – F) nach C-Dur (C – E – G) liegen?", opt: Array.of("Das H", "Das F", "Das D", "Das G"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap47_2", 170, "Spannungs-Magnet-Profi! 🧲🦁", "8 von 8! Leitton hoch, Septime runter – du beherrschst jede V7-Auflösung!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap47_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>47.2 Leitton & Septime</span><span>Magnet ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">🧲🎶</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:6px 0;" onclick="spieleKap47V7(${JSON.stringify(akt.toene)})">🔊 Auflösung anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Merkregel: Leitton zieht nach oben, Septime sinkt nach unten!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap47_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap47V7(akt.toene); idx++; render("Magnet-Treffer! 🧲✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Hör genau hin: Leitton steigt (H→C), Septime sinkt (F→E)! ❌"); }
  };
  render();
  setTimeout(() => spieleKap47V7(fragen.toene), 250);
}
// 47.3 Gehör-Duell: Dreiklang oder spannender V7-Akkord? – 8 Übungen
function starteKap47Hoeren(skipIntro = false) { if (!skipIntro) { zeigeKap47Intro(3, () => starteKap47Hoeren(true)); return; }
  const fragen = Array.of(
    { toene: Array.of(SATZ47.C_V7), frage: "Hör-Duell 1: Klick auf «Anhören» – klingt hier ein ruhiger Dur-Dreiklang oder ein V7-Akkord?", opt: Array.of("Dominantseptakkord (V7)", "Ruhiger Dur-Dreiklang", "Moll-Dreiklang", "Leere Oktave"), richtig: 0 },
    { toene: Array.of(SATZ47.C_I), frage: "Hör-Duell 2: Klick auf «Anhören» – klingt dieser Akkord entspannt oder unruhig?", opt: Array.of("Unruhiger V7-Akkord", "Entspannter Dur-Dreiklang", "Moll-Sextakkord", "Verminderter Dreiklang"), richtig: 1 },
    { toene: Array.of(SATZ47.C_V7, SATZ47.C_I), frage: "Hör-Duell 3: Was geschieht beim 2. Akkord nach dem spannenden V7-Klang?", opt: Array.of("Die Spannung steigt weiter an", "Die Musik bricht im Halbschluss ab", "Er löst sich ruhig in die Tonika auf", "Er wechselt in eine Moll-Tonart"), richtig: 2 },
    { toene: Array.of(SATZ47.G_V7), frage: "Hör-Duell 4: Hör genau hin – drängt dieser Akkord stark nach Auflösung?", opt: Array.of("Nein, er ruht völlig in sich", "Er klingt wie eine leere Quinte", "Er ist ein einzelner Basston", "Ja, es ist ein V7-Akkord"), richtig: 3 },
    { toene: Array.of(SATZ47.C_I, SATZ47.C_IV, SATZ47.C_V7, SATZ47.C_I), frage: "Hör-Duell 5: Der 3. Akkord dieser Kadenz hat extra viel Schub vor dem Schluss – welcher ist es?", opt: Array.of("Dominantseptakkord", "Tonika", "Subdominante", "Oktave"), richtig: 0 },
    { toene: Array.of(SATZ47.C_V), frage: "Hör-Duell 6: Vergleich – hier fehlt der 4. Spannungston. Was hörst du?", opt: Array.of("Dominantseptakkord", "Dur-Dreiklang", "Moll-Dreiklang", "Kleine Sekunde"), richtig: 1 },
    { toene: Array.of(SATZ47.F_V7, SATZ47.F_I), frage: "Hör-Duell 7: C7 löst sich strahlend nach F-Dur auf – wie nennt man diese Schlusswendung?", opt: Array.of("Halbschluss", "Trugschluss", "Ganzschluss", "Plagalschluss"), richtig: 2 },
    { toene: Array.of(SATZ47.C_V7), frage: "Hör-Duell 8: Wie viele verschiedene Töne bilden den V7-Akkord?", opt: Array.of("2 Töne", "3 Töne", "5 Töne", "4 Töne"), richtig: 3 }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap47_3", 180, "V7-Gehör-Champion! 👂⚡", "8 von 8! Deine Ohren erkennen jeden Dominantseptakkord sofort!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap47_3(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>47.3 V7-Gehör-Duell</span><span>Check ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:42px; margin:6px 0;">👂⚡</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#b45309;" onclick="spieleKap47V7(${JSON.stringify(akt.toene)})">🔊 Anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Spürst du die zusätzliche Spannung des 4. Tons?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
    setTimeout(() => spieleKap47V7(akt.toene), 250);
  };

  window.checkKap47_3 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) { spieleKap47V7(akt.toene); idx++; render("Gehör-Treffer! 👂✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Hör noch einmal auf die Spannung im Akkord! ❌"); }
  };
  render();
}
// 47.4 V7-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap47Finale(skipIntro = false) { if (!skipIntro) { zeigeKap47Intro(4, () => starteKap47Finale(true)); return; }
  const fragen = Array.of(
    { frage: "Prüfung 1: Aus wie vielen Tönen besteht ein Dominantseptakkord (V7)?", opt: Array.of("Aus 4 Tönen", "Aus 3 Tönen", "Aus 2 Tönen", "Aus 5 Tönen"), richtig: 0 },
    { frage: "Prüfung 2: Welche 4 Töne bilden den G7-Akkord (V7 in C-Dur)?", opt: Array.of("C – E – G – H", "G – H – D – F", "F – A – C – E", "D – Fis – A – C"), richtig: 1 },
    { frage: "Prüfung 3: Wohin löst sich der Leitton (3. Ton von V7) immer auf?", opt: Array.of("Einen Ganzton nach unten", "Er bleibt als Liegeton stehen", "Einen Halbton nach oben", "Eine Quinte nach oben"), richtig: 2 },
    { frage: "Prüfung 4: Wohin löst sich die Septime (4. Ton von V7) immer auf?", opt: Array.of("Einen Ganzton nach oben", "Sie bleibt als Liegeton stehen", "Eine Oktave nach oben", "Schrittweise nach unten"), richtig: 3 },
    { frage: "Prüfung 5: Welcher Dominantseptakkord gehört zur Tonart G-Dur?", opt: Array.of("D7", "G7", "C7", "A7"), richtig: 0 },
    { frage: "Prüfung 6: Welcher Dominantseptakkord gehört zur Tonart F-Dur?", opt: Array.of("B7", "C7", "F7", "G7"), richtig: 1 },
    { frage: "Prüfung 7: Welches spannungsvolle Intervall entsteht in G7 zwischen H und F?", opt: Array.of("Reine Quarte", "Grosse Terz", "Tritonus", "Reine Oktave"), richtig: 2 },
    { frage: "Prüfung 8: Wie lautet die spannungsreiche Schlusskadenz mit Septakkord?", opt: Array.of("I – II – III – I", "V – IV – V – IV", "I – I – V – V", "I – IV – V7 – I"), richtig: 3 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔⚡</div><h2>V7-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" style="background:#b45309;" onclick="starteKap47Finale()">V7-Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap47_4", 230, "Dominantsept-Grossmeister:in! 🏆⚡🦁", "8 von 8! Du beherrschst den Dominantseptakkord (V7) und seine Auflösung perfekt!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap47_4(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 V7-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:6px 0;">⚡🦁</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "V7 → I · Spannung & Auflösung!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap47_4 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.3, 0.85);
      idx++; render("Meistertreffer! ⚡✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
 
