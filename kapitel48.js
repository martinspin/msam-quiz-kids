// =========================================================
// KAPITEL 48: Musikalische Formenlehre (Motiv, A–B–A & Rondo)
// =========================================================

window._kap48Timer = [];

function stoppeKap48Form() {
  if (Array.isArray(window._kap48Timer)) {
    window._kap48Timer.forEach((id) => clearTimeout(id));
  }
  window._kap48Timer = [];
}

function spieleKap48Form(sequenzOderKey) {
  stoppeKap48Form();
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  const sequenz = typeof sequenzOderKey === "string"
    ? (sequenzOderKey === "PERIODE" ? MELODIE48.VORDER.concat(MELODIE48.NACH) : MELODIE48[sequenzOderKey])
    : sequenzOderKey;
  if (!Array.isArray(sequenz)) return;

  let zeit = 0;
  sequenz.forEach((schritt) => {
    const toene = Array.isArray(schritt) ? schritt : schritt.n;
    const dauer = Array.isArray(schritt) ? 0.42 : (schritt.d || 0.45);
    const pause = Array.isArray(schritt) ? 0.36 : (schritt.p || dauer);
    const timerId = setTimeout(() => {
      toene.forEach((m, stimmeIdx) => {
        const lautstaerke = stimmeIdx === 0 ? 0.66 : 0.52;
        klavierAudio.spieleMidi(m, dauer, lautstaerke);
      });
    }, zeit * 1000);
    window._kap48Timer.push(timerId);
    zeit += pause;
  });
}
const MELODIE48 = {
  MOTIV: Array.of(
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(63), d: 1.15, p: 1.25 }
  ),
  SEQUENZ: Array.of(
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(67), d: 0.22, p: 0.24 },
    { n: Array.of(63), d: 0.95, p: 1.15 },
    { n: Array.of(65), d: 0.22, p: 0.24 },
    { n: Array.of(65), d: 0.22, p: 0.24 },
    { n: Array.of(65), d: 0.22, p: 0.24 },
    { n: Array.of(62), d: 1.20, p: 1.30 }
  ),
  VORDER: Array.of(
    { n: Array.of(48, 64), d: 0.38, p: 0.40 },
    { n: Array.of(67),     d: 0.38, p: 0.40 },
    { n: Array.of(53, 69), d: 0.38, p: 0.40 },
    { n: Array.of(67),     d: 0.38, p: 0.40 },
    { n: Array.of(48, 64), d: 0.38, p: 0.40 },
    { n: Array.of(60),     d: 0.38, p: 0.40 },
    { n: Array.of(55, 62), d: 1.30, p: 1.55 }
  ),
  NACH: Array.of(
    { n: Array.of(48, 64), d: 0.38, p: 0.40 },
    { n: Array.of(67),     d: 0.38, p: 0.40 },
    { n: Array.of(53, 69), d: 0.38, p: 0.40 },
    { n: Array.of(67),     d: 0.38, p: 0.40 },
    { n: Array.of(55, 65), d: 0.38, p: 0.40 },
    { n: Array.of(62),     d: 0.38, p: 0.40 },
    { n: Array.of(48, 60), d: 1.50, p: 1.60 }
  ),
  TEIL_A: Array.of(
    { n: Array.of(48, 60), d: 0.32, p: 0.34 },
    { n: Array.of(60),     d: 0.32, p: 0.34 },
    { n: Array.of(67),     d: 0.32, p: 0.34 },
    { n: Array.of(67),     d: 0.32, p: 0.34 },
    { n: Array.of(53, 69), d: 0.32, p: 0.34 },
    { n: Array.of(69),     d: 0.32, p: 0.34 },
    { n: Array.of(48, 67), d: 0.72, p: 0.80 },
    { n: Array.of(53, 65), d: 0.32, p: 0.34 },
    { n: Array.of(65),     d: 0.32, p: 0.34 },
    { n: Array.of(48, 64), d: 0.32, p: 0.34 },
    { n: Array.of(64),     d: 0.32, p: 0.34 },
    { n: Array.of(55, 62), d: 0.32, p: 0.34 },
    { n: Array.of(62),     d: 0.32, p: 0.34 },
    { n: Array.of(48, 60), d: 0.85, p: 1.05 }
  ),
  TEIL_B: Array.of(
    { n: Array.of(55, 67), d: 0.32, p: 0.34 },
    { n: Array.of(67),     d: 0.32, p: 0.34 },
    { n: Array.of(53, 65), d: 0.32, p: 0.34 },
    { n: Array.of(65),     d: 0.32, p: 0.34 },
    { n: Array.of(48, 64), d: 0.32, p: 0.34 },
    { n: Array.of(64),     d: 0.32, p: 0.34 },
    { n: Array.of(55, 62), d: 0.75, p: 0.85 },
    { n: Array.of(55, 67), d: 0.32, p: 0.34 },
    { n: Array.of(67),     d: 0.32, p: 0.34 },
    { n: Array.of(53, 65), d: 0.32, p: 0.34 },
    { n: Array.of(65),     d: 0.32, p: 0.34 },
    { n: Array.of(48, 64), d: 0.32, p: 0.34 },
    { n: Array.of(64),     d: 0.32, p: 0.34 },
    { n: Array.of(55, 62), d: 0.85, p: 1.05 }
  ),
  ABA: Array.of(
    { n: Array.of(48, 60), d: 0.28, p: 0.30 },
    { n: Array.of(64),     d: 0.28, p: 0.30 },
    { n: Array.of(67),     d: 0.28, p: 0.30 },
    { n: Array.of(64),     d: 0.28, p: 0.30 },
    { n: Array.of(48, 60), d: 0.75, p: 0.90 },
    { n: Array.of(57, 69), d: 0.28, p: 0.30 },
    { n: Array.of(67),     d: 0.28, p: 0.30 },
    { n: Array.of(65),     d: 0.28, p: 0.30 },
    { n: Array.of(64),     d: 0.28, p: 0.30 },
    { n: Array.of(55, 62), d: 0.75, p: 0.90 },
    { n: Array.of(48, 60), d: 0.28, p: 0.30 },
    { n: Array.of(64),     d: 0.28, p: 0.30 },
    { n: Array.of(67),     d: 0.28, p: 0.30 },
    { n: Array.of(64),     d: 0.28, p: 0.30 },
    { n: Array.of(48, 60), d: 1.05, p: 1.15 }
  ),
  RONDO: Array.of(
    { n: Array.of(71), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(68), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(57, 72), d: 0.55, p: 0.70 },
    { n: Array.of(48, 76), d: 0.22, p: 0.24 },
    { n: Array.of(74), d: 0.22, p: 0.24 },
    { n: Array.of(72), d: 0.22, p: 0.24 },
    { n: Array.of(55, 74), d: 0.55, p: 0.70 },
    { n: Array.of(71), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(68), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(57, 72), d: 0.55, p: 0.70 },
    { n: Array.of(57, 69), d: 0.22, p: 0.24 },
    { n: Array.of(71), d: 0.22, p: 0.24 },
    { n: Array.of(73), d: 0.22, p: 0.24 },
    { n: Array.of(52, 76), d: 0.55, p: 0.70 },
    { n: Array.of(71), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(68), d: 0.16, p: 0.18 },
    { n: Array.of(69), d: 0.16, p: 0.18 },
    { n: Array.of(45, 57, 69, 72), d: 1.05, p: 1.15 }
  ),
  KANON: Array.of(
    { n: Array.of(60), d: 0.32, p: 0.34 },
    { n: Array.of(62), d: 0.32, p: 0.34 },
    { n: Array.of(64), d: 0.32, p: 0.34 },
    { n: Array.of(60), d: 0.32, p: 0.34 },
    { n: Array.of(64, 48), d: 0.32, p: 0.34 },
    { n: Array.of(65, 50), d: 0.32, p: 0.34 },
    { n: Array.of(67, 52), d: 0.64, p: 0.68 },
    { n: Array.of(52), d: 0.32, p: 0.34 },
    { n: Array.of(53), d: 0.32, p: 0.34 },
    { n: Array.of(48, 55, 60), d: 1.05, p: 1.15 }
  )
};
// =========================================================
// ERKLAERKARTEN / INTROS KAPITEL 48: Musikalische Formenlehre
// =========================================================

function spieleKap48Motiv(toene) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  toene.forEach((m, i) => setTimeout(() => klavierAudio.spieleMidi(m, 0.36, 0.72), i * 240));
}

const KAP48_INTROS = {
  1: {
    titel: "48.1 Bauplan der Musik: Motiv, Phrase & Periode",
    icon: "🧱",
    farbe: "#ca8a04",
    text: "Wie ein Haus aus Steinen besteht auch ein Musikstück aus Bausteinen: Das kleinste erkennbare Ton-Muster heisst <b>Motiv</b>. Mehrere Motive bilden eine <b>Phrase</b>, und zwei Phrasen zusammen ergeben eine <b>Periode</b> (Vordersatz als Frage + Nachsatz als Antwort)!",
    merksatz: "💡 <b>Grössen-Leiter:</b> <b>Motiv</b> (kleinster Baustein) → <b>Phrase</b> (Halbsatz) → <b>Periode</b> (Vordersatz = Frage + Nachsatz = Antwort)!",
    klangText: "🔊 Berühmtes 4-Ton-Motiv anhören",
    spieleFn: () => spieleKap48Motiv(Array.of(67, 67, 67, 63))
  },
  2: {
    titel: "48.2 Liedform (A–B–A) & Rondo (A–B–A–C–A) erkennen",
    icon: "🏛️",
    farbe: "#ca8a04",
    text: "Grosse Formteile benennen wir mit Grossbuchstaben: Bei der <b>dreiteiligen Liedform (A – B – A)</b> kehrt der Anfangsteil A nach einem neuen Mittelteil B wieder zurück. Beim <b>Rondo (A – B – A – C – A)</b> wechselt sich der fröhliche Hauptteil A (Refrain) immer wieder mit neuen Zwischenteilen (B, C ...) ab!",
    merksatz: "💡 <b>Form-Spickzettel:</b> <b>Liedform</b> = A – B – A • <b>Rondo</b> = A – B – A – C – A (A kommt immer wieder zurück!) • <b>Kanon</b> = zeitversetzter Einsatz!",
    klangText: "🔊 Hauptteil A (C – E – G – C) anhören",
    spieleFn: () => spieleKap48Motiv(Array.of(60, 64, 67, 72))
  },
  3: {
    titel: "48.3 Gehör-Architekt: Welcher Formteil erklingt gerade?",
    icon: "👂",
    farbe: "#ca8a04",
    text: "Achte beim Hören auf den Schluss und die Melodie: Endet der erste Teil offen auf der Spannung (Dominante), ist es der <b>Vordersatz (Frage)</b>. Kehrt dieselbe Melodie danach bekannt zurück, hörst du wieder <b>Teil A</b>!",
    merksatz: "💡 <b>Hör-Tipp:</b> Bleibt die Melodie oben offen stehen = <b>Frage (Vordersatz)</b> • Kommt sie ruhig zum Grundton heim = <b>Antwort (Nachsatz)</b>!",
    klangText: "🔊 Frage-Phrase (Vordersatz) anhören",
    spieleFn: () => spieleKap48Motiv(Array.of(60, 62, 64, 62))
  },
  4: {
    titel: "48.4 Formenlehre-Meisterprüfung (Motiv, Liedform & Rondo)",
    icon: "🏆",
    farbe: "#ca8a04",
    text: "Beweise jetzt dein Können als Musik-Architekt:in über <b>Motiv, Phrase, Periode, dreiteilige Liedform (A–B–A) und Rondo (A–B–A–C–A)</b>!",
    merksatz: "💡 <b>Architekten-Motto:</b> Vom kleinen Motiv über Frage & Antwort bis zum grossen Rondo-Bauwerk! 🏰",
    klangText: "🔊 Sieger-Fanfare anhören",
    spieleFn: () => spieleKap48Motiv(Array.of(60, 64, 67, 72))
  }
};

function zeigeKap48Intro(nr, startFn) {
  const info = KAP48_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(48)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:48px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:8px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap48-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fefce8; border:2px solid #fde047; border-radius:14px; padding:12px 16px; font-size:14px; color:#713f12; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap48-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap48-intro-sound").onclick = () => info.spieleFn();
  document.getElementById("btn-kap48-intro-start").onclick = () => startFn();
}

// 48.1 Bauplan der Musik: Motiv, Phrase & Periode – Erklär-Kärtchen + 8 Übungen
function starteKap48Bausteine(skipIntro = false) { if (!skipIntro) { zeigeKap48Intro(1, () => starteKap48Bausteine(true)); return; }
  const fragen = Array.of(
    { toene: MELODIE48.MOTIV, frage: "Baustein 1: Wie nennt man den kleinsten erkennbaren musikalischen Baustein aus wenigen Tönen?", opt: Array.of("Motiv", "Sinfonie", "Rondo", "Kanon"), richtig: 0 },
    { toene: MELODIE48.SEQUENZ, frage: "Baustein 2: Wie heisst es, wenn ein Motiv direkt auf einer anderen Tonstufe wiederholt wird?", opt: Array.of("Fermate", "Sequenz", "Auftakt", "Kadenz"), richtig: 1 },
    { toene: MELODIE48.VORDER, frage: "Baustein 3: Welcher Teil einer musikalischen Periode endet offen wie eine Frage?", opt: Array.of("Der Nachsatz", "Der Schlussakkord", "Der Vordersatz", "Der Refrain"), richtig: 2 },
    { toene: MELODIE48.NACH, frage: "Baustein 4: Welcher Teil einer Periode gibt die Antwort und schliesst ruhig auf der Tonika?", opt: Array.of("Der Vordersatz", "Das Vorspiel", "Die Bridge", "Der Nachsatz"), richtig: 3 },
    { toene: MELODIE48.VORDER.concat(MELODIE48.NACH), frage: "Baustein 5: Wie nennt man das Zusammenspiel aus fragendem Vordersatz und antwortendem Nachsatz?", opt: Array.of("Periode", "Kanon", "Ostinato", "Fuge"), richtig: 0 },
    { toene: MELODIE48.TEIL_A, frage: "Baustein 6: Mehrere Motive zusammen ergeben einen grösseren musikalischen Gedanken – wie heisst er?", opt: Array.of("Einzelton", "Phrase", "Taktstrich", "Vorzeichen"), richtig: 1 },
    { toene: MELODIE48.MOTIV, frage: "Baustein 7: Aus wie vielen Tönen besteht das berühmte Schicksals-Motiv in Beethovens 5. Sinfonie?", opt: Array.of("Aus 2 Tönen", "Aus 6 Tönen", "Aus 4 Tönen", "Aus 8 Tönen"), richtig: 2 },
    { toene: MELODIE48.NACH, frage: "Baustein 8: Auf welcher Stufe endet der Nachsatz einer klassischen Periode meistens?", opt: Array.of("Auf der Subdominante", "Auf der Dominante", "Auf der Septime", "Auf der Tonika"), richtig: 3 }
  );
  let idx = 0;

  const zeigeMerkkarte = () => {
    stoppeKap48Form();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #ca8a04;">
        <div class="quiz-meta"><span>48.1 Merk-Kärtchen</span><span>Erst entdecken!</span></div>
        <h2 style="text-align:center; margin:8px 0 14px;">🧱 Wie Komponist:innen Musik bauen</h2>
        <div style="display:grid; gap:10px; margin-bottom:16px;">
          <div style="background:#fefce8; border:1px solid #fde047; border-radius:12px; padding:12px;">
            <strong>1. Motiv (der Lego-Stein):</strong> Ein ganz kurzer, prägnanter Baustein aus nur 2 bis 5 Tönen (z. B. Beethovens «ta-ta-ta-taaa» aus 4 Tönen).
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('MOTIV')">🔊 Motiv anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:12px; padding:12px;">
            <strong>2. Sequenz (die Treppen-Wiederholung):</strong> Dasselbe Motiv wird direkt auf einer höheren oder tieferen Tonstufe noch einmal gespielt.
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('SEQUENZ')">🔊 Sequenz anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:12px; padding:12px;">
            <strong>3. Phrase & Periode (Frage & Antwort):</strong> Mehrere Motive bilden eine längere <strong>Phrase</strong>. Zwei Phrasen bilden eine <strong>Periode</strong>: der <strong>Vordersatz</strong> endet offen wie eine Frage (Dominante), der <strong>Nachsatz</strong> gibt die ruhige Antwort nach Hause (Tonika).
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('PERIODE')">🔊 Periode (Frage & Antwort) anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#ca8a04;" onclick="starteKap48_1Quiz()">Verstanden! Jetzt Übungen starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap48Form();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap48_1", 160, "Formen-Architekt:in! 🧱🦁", "8 von 8! Motiv, Sequenz, Phrase und Periode sitzen!");
      return;
    }
    const akt = fragen[idx];
    window._aktKap48Toene = akt.toene;
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap48_1(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>48.1 Bauplan der Musik</span><span>Baustein ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🧱🏰</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap48Form(window._aktKap48Toene)">🔊 Beispiel anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
          <button type="button" class="btn-ghost" onclick="zeigeKap48_1Karte()">📖 Merk-Kärtchen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Motiv → Sequenz → Phrase → Periode!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.zeigeKap48_1Karte = zeigeMerkkarte;
  window.starteKap48_1Quiz = () => { render(); setTimeout(() => spieleKap48Form(fragen[idx].toene), 250); };
  window.checkKap48_1 = (optIdx) => {
    stoppeKap48Form();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Baustein-Treffer! 🧱✅");
      if (idx < fragen.length) setTimeout(() => spieleKap48Form(fragen[idx].toene), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau notfalls kurz ins Merk-Kärtchen! ❌");
    }
  };
  zeigeMerkkarte();
}
// 48.2 Liedform (A–B–A), Rondo (A–B–A–C–A) & Kanon – Erklär-Kärtchen + 8 Übungen
function starteKap48Formen(skipIntro = false) { if (!skipIntro) { zeigeKap48Intro(2, () => starteKap48Formen(true)); return; }
  const fragen = Array.of(
    { toene: MELODIE48.ABA, frage: "Form 1: Ein Stück beginnt mit Teil A, bringt einen neuen Teil B und kehrt zu A zurück – wie heisst die Form?", opt: Array.of("Dreiteilige Liedform", "Zweiteilige Liedform", "Einteilige Liedform", "Durchkomponierte Form"), richtig: 0 },
    { toene: MELODIE48.ABA, frage: "Form 2: Welche Buchstabenfolge beschreibt die dreiteilige Liedform?", opt: Array.of("A – A – B", "A – B – A", "A – B – C", "B – A – B"), richtig: 1 },
    { toene: MELODIE48.RONDO, frage: "Form 3: Ein Hauptthema A kehrt wie ein Refrain immer wieder zwischen neuen Teilen zurück – wie heisst diese Form?", opt: Array.of("Kanon", "Etüde", "Rondo", "Präludium"), richtig: 2 },
    { toene: MELODIE48.RONDO, frage: "Form 4: Welche Buchstabenfolge zeigt ein typisches Rondo?", opt: Array.of("A – B – B – A", "A – A – A – A", "A – B – C – D", "A – B – A – C – A"), richtig: 3 },
    { toene: MELODIE48.RONDO, frage: "Form 5: Wie nennt man den immer wiederkehrenden Hauptteil A im Rondo?", opt: Array.of("Refrain", "Couplet", "Coda", "Auftakt"), richtig: 0 },
    { toene: MELODIE48.TEIL_B, frage: "Form 6: Wie nennt man die wechselnden Zwischenteile B und C im Rondo?", opt: Array.of("Refrains", "Couplets", "Fermaten", "Ostinati"), richtig: 1 },
    { toene: MELODIE48.KANON, frage: "Form 7: Mehrere Stimmen singen dieselbe Melodie zeitlich versetzt nacheinander – wie heisst diese Form?", opt: Array.of("Rondo", "Periode", "Kanon", "Ballade"), richtig: 2 },
    { toene: MELODIE48.ABA, frage: "Form 8: Welches bekannte Kinderlied hat genau die dreiteilige Liedform A – B – A?", opt: Array.of("Bruder Jakob", "Alle meine Entchen", "Hänschen klein", "Morgen kommt der Weihnachtsmann"), richtig: 3 }
  );
  let idx = 0;

  const zeigeMerkkarte = () => {
    stoppeKap48Form();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #ca8a04;">
        <div class="quiz-meta"><span>48.2 Merk-Kärtchen</span><span>Die grossen Musik-Formen</span></div>
        <h2 style="text-align:center; margin:8px 0 14px;">🏛️ Buchstaben-Detektiv: A, B & C</h2>
        <p style="font-size:14px; color:#475569; margin-bottom:10px; text-align:center;">
          <strong>Goldene Regel:</strong> Gleiche Musik bekommt denselben Buchstaben (<strong>A</strong>), eine neue Melodie bekommt den nächsten Buchstaben (<strong>B</strong>, <strong>C</strong>).
        </p>
        <div style="display:grid; gap:10px; margin-bottom:16px;">
          <div style="background:#fefce8; border:1px solid #fde047; border-radius:12px; padding:12px;">
            <strong>1. Dreiteilige Liedform (A – B – A):</strong> Erst kommt Melodie A, in der Mitte eine neue Melodie B und am Schluss kehrt Melodie A wieder zurück (wie bei «Morgen kommt der Weihnachtsmann»).
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('ABA')">🔊 A – B – A anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:12px; padding:12px;">
            <strong>2. Rondo (A – B – A – C – A):</strong> Wie ein Karussell! Das Hauptthema <strong>A (Refrain)</strong> kehrt immer wieder zurück; dazwischen liegen wechselnde Zwischenteile <strong>B</strong> und <strong>C (Couplets)</strong> – z. B. wie bei Mozarts «Türkischem Marsch».
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('RONDO')">🔊 Rondo anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
          <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:12px; padding:12px;">
            <strong>3. Kanon & Coda:</strong> Beim <strong>Kanon</strong> starten mehrere Stimmen zeitversetzt mit derselben Melodie (wie «Bruder Jakob»). Eine <strong>Coda</strong> (ital. «Schwänzchen») ist ein kurzer angehängter Schlussteil.
            <div style="margin-top:6px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-ghost" onclick="spieleKap48Form('KANON')">🔊 Kanon («Bruder Jakob») anhören</button>
              <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#ca8a04;" onclick="starteKap48_2Quiz()">Verstanden! Jetzt Übungen starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap48Form();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap48_2", 170, "Formen-Kenner:in! 🏛️🦁", "8 von 8! Liedform, Rondo und Kanon erkennst du sofort!");
      return;
    }
    const akt = fragen[idx];
    window._aktKap48Toene = akt.toene;
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap48_2(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>48.2 Liedform & Rondo</span><span>Form ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏛️🎼</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-ghost" onclick="spieleKap48Form(window._aktKap48Toene)">🔊 Formverlauf anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
          <button type="button" class="btn-ghost" onclick="zeigeKap48_2Karte()">📖 Merk-Kärtchen</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "A–B–A = Liedform · A–B–A–C–A = Rondo!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.zeigeKap48_2Karte = zeigeMerkkarte;
  window.starteKap48_2Quiz = () => { render(); setTimeout(() => spieleKap48Form(fragen[idx].toene), 250); };
  window.checkKap48_2 = (optIdx) => {
    stoppeKap48Form();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Form-Treffer! 🏛️✅");
      if (idx < fragen.length) setTimeout(() => spieleKap48Form(fragen[idx].toene), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau kurz ins Merk-Kärtchen für den Tipp! ❌");
    }
  };
  zeigeMerkkarte();
}
// 48.3 Gehör-Architekt: Welcher Formteil erklingt gerade? – Spickzettel + 8 Übungen
function starteKap48Hoeren(skipIntro = false) { if (!skipIntro) { zeigeKap48Intro(3, () => starteKap48Hoeren(true)); return; }
  const fragen = Array.of(
    { toene: MELODIE48.VORDER, frage: "Hör-Check 1: Diese Melodie bleibt am Ende offen stehen – welcher Teil einer Periode ist das?", opt: Array.of("Fragender Vordersatz", "Antwortender Nachsatz", "Schlussakkord", "Kanon-Einsatz"), richtig: 0 },
    { toene: MELODIE48.NACH, frage: "Hör-Check 2: Diese Melodie landet am Schluss ruhig auf dem Grundton – welcher Teil ist das?", opt: Array.of("Offener Vordersatz", "Schliessender Nachsatz", "Halbschluss", "Auftakt"), richtig: 1 },
    { toene: MELODIE48.ABA, frage: "Hör-Check 3: Hör genau auf Anfang, Mitte und Schluss – welche Form erklingt hier?", opt: Array.of("A – A – A", "A – B – C", "A – B – A", "B – B – A"), richtig: 2 },
    { toene: MELODIE48.TEIL_A.concat(MELODIE48.TEIL_A), frage: "Hör-Check 4: Dieselbe Melodie erklingt zweimal hintereinander unverändert – welche Buchstaben passen?", opt: Array.of("A – B", "B – A", "A – C", "A – A"), richtig: 3 },
    { toene: MELODIE48.TEIL_A.concat(MELODIE48.TEIL_B), frage: "Hör-Check 5: Nach dem hellen C-Dur-Teil folgt ein neuer kontrastierender Teil – welche Buchstaben passen?", opt: Array.of("A – B", "A – A", "B – B", "C – C"), richtig: 0 },
    { toene: MELODIE48.MOTIV, frage: "Hör-Check 6: Vier kurze Töne als prägnante Keimzelle – was hörst du hier?", opt: Array.of("Eine ganze Periode", "Ein kurzes Motiv", "Ein dreiteiliges Rondo", "Einen zweistimmigen Kanon"), richtig: 1 },
    { toene: MELODIE48.RONDO, frage: "Hör-Check 7: Das berühmte Thema kehrt dreimal wie ein Refrain zurück – welche Form ist das?", opt: Array.of("Zweiteilige Liedform", "Einstimmiger Choral", "Rondo", "Kanon"), richtig: 2 },
    { toene: MELODIE48.NACH, frage: "Hör-Check 8: Wie nennt man einen kurzen angehängten Schlussteil ganz am Ende eines Musikstücks?", opt: Array.of("Vorspiel", "Couplet", "Auftakt", "Coda"), richtig: 3 }
  );
  let idx = 0;

  const zeigeMerkkarte = () => {
    stoppeKap48Form();
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:left; border-top:6px solid #ca8a04;">
        <div class="quiz-meta"><span>48.3 Hör-Spickzettel</span><span>So erkennst du Formen mit den Ohren</span></div>
        <h2 style="text-align:center; margin:8px 0 14px;">👂 Worauf du beim Hören achtest</h2>
        <div style="display:grid; gap:10px; margin-bottom:16px;">
          <div style="background:#fefce8; border:1px solid #fde047; border-radius:12px; padding:12px;">
            <strong>• Vordersatz vs. Nachsatz:</strong> Klingt das Ende noch <em>offen wie eine Frage</em>? → <strong>Vordersatz</strong>. Kommt es <em>ruhig nach Hause</em>? → <strong>Nachsatz</strong>.
          </div>
          <div style="background:#fffbeb; border:1px solid #fcd34d; border-radius:12px; padding:12px;">
            <strong>• Buchstaben hören:</strong> Kommt genau dieselbe Melodie noch einmal? → <strong>A – A</strong>. Kommt eine neue Melodie? → <strong>A – B</strong>. Kehrt A danach wieder zurück? → <strong>A – B – A</strong> (oder <strong>Rondo</strong>, wenn A 3-mal kommt).
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="btn-primary" style="background:#ca8a04;" onclick="starteKap48_3Quiz()">Alles klar! Hör-Check starten ▶</button>
        </div>
      </div>`;
  };

  const render = (fb = "") => {
    stoppeKap48Form();
    if (idx >= fragen.length) {
      abschliessenSpiel("kap48_3", 180, "Gehör-Architekt:in! 👂🏰", "8 von 8! Du hörst Formteile, Frage-Antwort und Refrains sofort heraus!");
      return;
    }
    const akt = fragen[idx];
    window._aktKap48Toene = akt.toene;
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap48_3(${i})">${o}</button>`).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>48.3 Gehör-Architekt</span><span>Hör-Check ${idx + 1} / ${fragen.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">👂🏰</div>
        <h2>${akt.frage}</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
          <button type="button" class="btn-primary" style="background:#ca8a04;" onclick="spieleKap48Form(window._aktKap48Toene)">🔊 Anhören</button>
          <button type="button" class="btn-ghost" onclick="stoppeKap48Form()">⏹️ Stopp</button>
        </div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Lausche: Kehrt die erste Melodie wieder oder kommt etwas Neues?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.starteKap48_3Quiz = () => { render(); setTimeout(() => spieleKap48Form(fragen[idx].toene), 250); };
  window.checkKap48_3 = (optIdx) => {
    stoppeKap48Form();
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.8);
      idx++;
      render("Gehör-Treffer! 👂✅");
      if (idx < fragen.length) setTimeout(() => spieleKap48Form(fragen[idx].toene), 350);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör dir den Verlauf noch einmal genau an! ❌");
    }
  };
  zeigeMerkkarte();
}

// 48.4 Formenlehre-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap48Finale(skipIntro = false) { if (!skipIntro) { zeigeKap48Intro(4, () => starteKap48Finale(true)); return; }
  stoppeKap48Form();
  const fragen = Array.of(
    { frage: "Prüfung 1: Wie heisst der kleinste erkennbare musikalische Baustein aus wenigen Tönen?", opt: Array.of("Motiv", "Periode", "Rondo", "Coda"), richtig: 0 },
    { frage: "Prüfung 2: Aus welchen zwei Teilen besteht eine klassische musikalische Periode?", opt: Array.of("Refrain und Couplet", "Vordersatz und Nachsatz", "Auftakt und Fermate", "Dur und Moll"), richtig: 1 },
    { frage: "Prüfung 3: Welches Schema steht für die dreiteilige Liedform?", opt: Array.of("A – A – B", "A – B – C", "A – B – A", "A – B – A – C – A"), richtig: 2 },
    { frage: "Prüfung 4: Welches Schema steht für ein Rondo?", opt: Array.of("A – B", "A – B – A", "A – A – B – B", "A – B – A – C – A"), richtig: 3 },
    { frage: "Prüfung 5: Wie heisst der immer wiederkehrende Hauptteil A im Rondo?", opt: Array.of("Refrain", "Couplet", "Sequenz", "Vorspiel"), richtig: 0 },
    { frage: "Prüfung 6: Wie nennt man die Wiederholung eines Motivs auf einer höheren oder tieferen Stufe?", opt: Array.of("Kanon", "Sequenz", "Kadenz", "Fermate"), richtig: 1 },
    { frage: "Prüfung 7: Wie heisst ein Stück, bei dem alle Stimmen dieselbe Melodie versetzt nacheinander spielen?", opt: Array.of("Rondo", "Periode", "Kanon", "Etüde"), richtig: 2 },
    { frage: "Prüfung 8: Wie nennt man einen angehängten Schlussteil am Ende eines Musikstücks?", opt: Array.of("Vordersatz", "Couplet", "Auftakt", "Coda"), richtig: 3 }
  );
  let idx = 0, leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🏰</div><h2>Formenlehre-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" style="background:#ca8a04;" onclick="starteKap48Finale()">Formenlehre-Prüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap48_4", 230, "Formenlehre-Grossmeister:in! 🏆🏰🦁", "8 von 8! Du durchschaust jeden musikalischen Bauplan vom Motiv bis zum Rondo!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) => `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap48_4(${i})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Formenlehre-Prüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:6px 0;">🏰🦁</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Motiv · Periode · A–B–A · Rondo!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap48_4 = (optIdx) => {
    if (optIdx === fragen[idx].richtig) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.3, 0.85);
      idx++; render("Meistertreffer! 🏰✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
