// =========================================================
// KAPITEL 22: Intervalle (Prime bis Quinte)
// =========================================================

const K22_TON = Array.of(
  { n: "c’", s: -2, m: 60 }, { n: "d’", s: -1, m: 62 }, { n: "e’", s: 0, m: 64 },
  { n: "f’", s: 1, m: 65 }, { n: "g’", s: 2, m: 67 }, { n: "a’", s: 3, m: 69 },
  { n: "h’", s: 4, m: 71 }, { n: "c’’", s: 5, m: 72 }
);
const K22_NAME = Array.of("", "Prime (1)", "Sekunde (2)", "Terz (3)", "Quarte (4)", "Quinte (5)");

function spieleK22(m, d = 0.55) {
  if (typeof klavierAudio === "undefined") return;
  if (klavierAudio.spieleMidi) klavierAudio.spieleMidi(m, d);
  else if (klavierAudio.spieleTon) klavierAudio.spieleTon(m, d);
  else if (klavierAudio.playNote) klavierAudio.playNote(m, d);
}

function spieleIntervallK22(m1, m2) {
  spieleK22(m1, 0.65);
  setTimeout(() => spieleK22(m2, 0.95), 650);
}

function spieleMelodieK22(toene, zeiten = null, tempo = 430) {
  let zeit = 0;
  toene.forEach((m, k) => {
    const faktor = zeiten ? zeiten.at(k) : (k === toene.length - 1 ? 2 : 1);
    const dauer = (faktor * tempo) / 1000;
    setTimeout(() => spieleK22(m, dauer * 0.92), zeit);
    zeit += faktor * tempo;
  });
}

function notenK22(id, idx1, idx2, col2 = "#0d9488", zeigeSpur = false) {
  const t1 = K22_TON.at(idx1);
  const t2 = K22_TON.at(idx2);
  if (!zeigeSpur || idx1 === idx2) {
    renderNotenSystem(id, {
      schluessel: "violin",
      noten: Array.of(
        { stufe: t1.s, farbe: "#1e293b", label: zeigeSpur ? "1" : "", mitHals: true },
        { stufe: t2.s, farbe: col2, label: zeigeSpur ? "1" : "", mitHals: true }
      )
    });
    return;
  }
  const dir = idx2 > idx1 ? 1 : -1;
  const kette = Array.of();
  let nr = 1;
  for (let k = idx1; k !== idx2 + dir; k += dir) {
    const ton = K22_TON.at(k);
    const istEnde = k === idx2;
    const istStart = k === idx1;
    kette.push({
      stufe: ton.s,
      farbe: istStart ? "#1e293b" : (istEnde ? col2 : "#94a3b8"),
      label: String(nr),
      mitHals: istStart || istEnde
    });
    nr++;
  }
  renderNotenSystem(id, { schluessel: "violin", noten: kette });
}

const KAP22_INTROS = {
  1: {
    titel: "22.1 Gehör-Check: Schritt oder Sprung? 📏🎧",
    icon: "🎧",
    farbe: "#0d9488",
    text: "Den Abstand zwischen zwei Tönen nennt man <b>Intervall</b>: Bei einem <b>Schritt</b> liegen zwei direkte Nachbartöne ganz eng beieinander – bei einem <b>Sprung</b> werden mehrere Töne übersprungen!",
    merksatz: "💡 <b>Hör-Tipp:</b> Teste unten kurz den Unterschied zwischen einem kleinen <b>Schritt (c’–d’)</b> und einem weiten <b>Sprung (c’–g’)</b>!",
    a: 0, b: 4, spur: false, m1: 60, m2: 67
  },
  2: {
    titel: "22.2 Intervalle zählen (1 bis 5) 🔢",
    icon: "🔢",
    farbe: "#0284c7",
    text: "<b>Goldene Zählregel:</b> Der <b>Startton zählt immer als 1</b> mit! Danach zählst du jede Linie und jeden Zwischenraum bis zum Zielton: <b>1 = Prime</b> • <b>2 = Sekunde</b> • <b>3 = Terz</b> • <b>4 = Quarte</b> • <b>5 = Quinte</b>.",
    merksatz: "💡 <b>Zähl-Beispiel:</b> c’ (<b>1</b>) – d’ (<b>2</b>) – e’ (<b>3</b>) – f’ (<b>4</b>) – g’ (<b>5</b>) ergibt eine <b>Quinte (5)</b>!",
    a: 0, b: 4, spur: true, m1: 60, m2: 67
  },
  3: {
    titel: "22.3 Linien- &amp; Zwischenraum-Trick 👀",
    icon: "👀",
    farbe: "#2563eb",
    text: "Ohne Abzählen erkennst du Intervalle sofort auf einen Blick: Liegen beide Noten <b>gleich</b> (Linie–Linie oder Raum–Raum), ist es eine <b>Terz (3)</b> (direkte Nachbarn) oder <b>Quinte (5)</b> (1 Linie/Raum frei dazwischen). Liegen sie <b>gemischt</b> (Linie ↔ Raum), ist es eine <b>Sekunde (2)</b> oder <b>Quarte (4)</b>!",
    merksatz: "💡 <b>Blitz-Blick:</b> Ungerade Intervalle (<b>1, 3, 5</b>) liegen immer gleich • gerade Intervalle (<b>2, 4</b>) liegen gemischt!",
    a: 2, b: 4, spur: false, m1: 64, m2: 67
  },
  4: {
    titel: "22.4 Intervall-Klangdetektiv (9 Lieder) 🌤️",
    icon: "🕵️",
    farbe: "#7c3aed",
    text: "Jedes Intervall hat einen eigenen Charakter: Die <b>Terz (3)</b> klingt weich &amp; warm (<i>Kuckuck</i>), die <b>Quarte (4)</b> zielt aktiv nach oben (<i>O Tannenbaum / Tatütata</i>) und die <b>Quinte (5)</b> klingt weit &amp; strahlend offen (<i>Funkel, funkel, kleiner Stern / Star Wars</i>)!",
    merksatz: "💡 <b>Detektiv-Tipp:</b> Höre genau auf die allerersten zwei verschiedenen Töne am Anfang jeder Melodie!",
    a: 0, b: 3, spur: false, m1: 60, m2: 65
  },
  5: {
    titel: "22.5 Intervall-Klavier: Melodie-Baumeister 🎹",
    icon: "🎹",
    farbe: "#059669",
    text: "Jetzt wirst du selbst zum Komponisten! Baue <b>3 bekannte Melodien</b> Schritt für Schritt auf der Klaviatur, indem du vom leuchtenden <b>grünen Startton (= 1)</b> das geforderte Intervall höher oder tiefer spielst.",
    merksatz: "💡 <b>Bau-Tipp:</b> Vergiss nicht, die grüne Start-Taste immer als <b>1</b> mitzuzählen!",
    a: 0, b: 2, spur: true, m1: 60, m2: 64
  },
  6: {
    titel: "22.6 Boss-Challenge: Intervall-Meister! 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Intervall-Finale beweist du dein Können über <b>Prime, Sekunde, Terz, Quarte und Quinte</b> in <b>10 Quiz-Runden</b> mit <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Meister-Spickzettel:</b> Startton = <b>1</b> • <b>1, 3, 5</b> = gleich (Linie–Linie / Raum–Raum) • <b>2, 4</b> = gemischt (Linie ↔ Raum)!",
    a: 0, b: 4, spur: true, m1: 60, m2: 67
  }
};

function zeigeKap22Intro(nr, startFn) {
  const info = KAP22_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(22)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap22-intro-noten" style="margin:6px 0;"></div>
        <div style="margin:6px 0 12px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-ghost" onclick="spieleIntervallK22(60, 62)">👟 Schritt (c’–d’)</button>
          <button type="button" class="btn-ghost" onclick="spieleIntervallK22(60, 64)">😊 Terz (c’–e’)</button>
          <button type="button" class="btn-ghost" onclick="spieleIntervallK22(60, 65)">🎯 Quarte (c’–f’)</button>
          <button type="button" class="btn-ghost" onclick="spieleIntervallK22(60, 67)">🌤️ Quinte (c’–g’)</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:14px; padding:12px 16px; font-size:14px; color:#134e4a; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap22-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  notenK22("kap22-intro-noten", info.a, info.b, info.farbe, info.spur);
  document.getElementById("btn-kap22-intro-start").onclick = () => startFn();
}
// 22.1 Gehör-Check: Schritt oder Sprung?
function starteKap22Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap22Intro(1, () => starteKap22Hoeren(true)); return; }

  const runden = Array.of(
    { m1: 60, m2: 62, typ: "schritt", t: "Sekunde (c’–d’): Ein Schritt direkt zur Nachbartaste!" },
    { m1: 60, m2: 67, typ: "sprung", t: "Quinte (c’–g’): Ein weiter Sprung!" },
    { m1: 64, m2: 65, typ: "schritt", t: "Sekunde (e’–f’): Ein kleiner Schritt!" },
    { m1: 60, m2: 65, typ: "sprung", t: "Quarte (c’–f’): Ein kräftiger Sprung nach oben!" },
    { m1: 67, m2: 69, typ: "schritt", t: "Sekunde (g’–a’): Ein Schritt zur Nachbartaste!" },
    { m1: 62, m2: 69, typ: "sprung", t: "Quinte (d’–a’): Ein weiter Sprung!" },
    { m1: 72, m2: 71, typ: "schritt", t: "Sekunde abwärts (c’’–h’): Direkt zur Nachbartaste!" },
    { m1: 64, m2: 69, typ: "sprung", t: "Quarte (e’–a’): Ein deutlicher Sprung!" },
    { m1: 69, m2: 67, typ: "schritt", t: "Sekunde abwärts (a’–g’): Ein Schritt herunter!" },
    { m1: 65, m2: 72, typ: "sprung", t: "Quinte (f’–c’’): Ein grosser Sprung!" }
  );
  let i = 0;

  const show = (fb = "") => {
    if (i >= 10) return abschliessenSpiel("kap22_1", 100, "Intervall-Spürnase! 🎧📏", "Du unterscheidest sofort zwischen Schritt und Sprung!");
    const r = runden.at(i);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.1 Schritt oder Sprung?</span><span>${i + 1} / 10</span></div>
        <h2>Wie bewegen sich die zwei Töne? 🎧</h2>
        <button type="button" class="btn-primary" style="background:#0d9488; margin:10px auto;" onclick="k22Play1()">🔊 Nochmals hören</button>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Hör genau hin: Liegen die zwei Töne direkt nebeneinander oder springen sie?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:8px;">
          <button type="button" class="answer-btn" onclick="k22A1('schritt')">👟 Schritt</button>
          <button type="button" class="answer-btn" onclick="k22A1('sprung')">🦘 Sprung</button>
        </div>
      </div>`;
    setTimeout(() => spieleIntervallK22(r.m1, r.m2), 250);
  };

  window.k22Play1 = () => spieleIntervallK22(runden.at(i).m1, runden.at(i).m2);
  window.k22A1 = (w) => {
    const r = runden.at(i);
    if (w === r.typ) { i++; show(r.t + " ✅"); }
    else { klavierAudio?.spieleQuietsch?.(); show("Hör nochmal hin: " + r.t + " ❌"); }
  };
  show();
}
// 22.2 Intervalle zählen (1 bis 5) mit sichtbarer Schritt-Spur!
function starteKap22Zaehlen(skipIntro = false) {
  if (!skipIntro) { zeigeKap22Intro(2, () => starteKap22Zaehlen(true)); return; }

  const aufg = Array.of(
    { a: 0, b: 1, z: 2, info: "1 (c’) → 2 (d’) = Schritt → Sekunde (2)!" },
    { a: 0, b: 2, z: 3, info: "1 (c’) – 2 (d’) – 3 (e’) = Doppelschritt → Terz (3)!" },
    { a: 2, b: 2, z: 1, info: "1 (e’) bleibt auf 1 (e’) stehen → Prime (1)!" },
    { a: 0, b: 3, z: 4, info: "1 (c’) – 2 (d’) – 3 (e’) – 4 (f’) → Quarte (4)!" },
    { a: 0, b: 4, z: 5, info: "1 (c’) – 2 (d’) – 3 (e’) – 4 (f’) – 5 (g’) → Quinte (5)!" },
    { a: 2, b: 4, z: 3, info: "1 (e’) – 2 (f’) – 3 (g’) = Doppelschritt → Terz (3)!" },
    { a: 3, b: 4, z: 2, info: "1 (f’) → 2 (g’) = Schritt → Sekunde (2)!" },
    { a: 1, b: 4, z: 4, info: "1 (d’) – 2 (e’) – 3 (f’) – 4 (g’) → Quarte (4)!" },
    { a: 2, b: 6, z: 5, info: "1 (e’) – 2 (f’) – 3 (g’) – 4 (a’) – 5 (h’) → Quinte (5)!" },
    { a: 4, b: 4, z: 1, info: "1 (g’) bleibt auf 1 (g’) stehen → Prime (1)!" }
  );
  let i = 0;
  let geloest = false;

  const show = (fb = "") => {
    if (i >= 10) return abschliessenSpiel("kap22_2", 100, "Intervall-Zählprofi! 🔢⭐", "Du zählst vom Startton (= 1) aus sicher bis zur Quinte (5)!");
    const akt = aufg.at(i);
    const btns = Array.of(1, 2, 3, 4, 5).map((n) => `<button type="button" class="answer-btn" style="padding:10px 6px; font-size:14px;" ${geloest ? "disabled" : ""} onclick="k22A2(${n})">${K22_NAME.at(n)}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.2 Intervalle zählen (1 bis 5)</span><span>${i + 1} / 10</span></div>
        <h2>Welches Intervall siehst du? (Startton = 1!) 🔢</h2>
        <div id="k22-n2" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Zähle vom schwarzen Startton (= 1) jede Linie und jeden Zwischenraum bis zum grünen Ton!"}</p>
        ${geloest
          ? `<button type="button" class="btn-primary" style="margin-top:8px;" onclick="k22Next2()">Weiter zur nächsten Aufgabe ➡️</button>`
          : `<div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:6px; margin-top:8px;">${btns}</div>`}
      </div>`;
    notenK22("k22-n2", akt.a, akt.b, "#0d9488", geloest);
  };

  window.k22Next2 = () => { i++; geloest = false; show(); };
  window.k22A2 = (w) => {
    const akt = aufg.at(i);
    if (w === akt.z) {
      geloest = true;
      spieleIntervallK22(K22_TON.at(akt.a).m, K22_TON.at(akt.b).m);
      show(akt.info + " ✅");
    } else {
      klavierAudio?.spieleQuietsch?.();
      show("Nicht ganz – vergiss nicht, den Startton als 1 mitzuzählen! ❌");
    }
  };
  show();
}
// 22.3 Linien- & Zwischenraum-Trick (Terz & Quinte)
function starteKap22Trick(skipIntro = false) {
  if (!skipIntro) { zeigeKap22Intro(3, () => starteKap22Trick(true)); return; }

  const aufg = Array.of(
    { a: 2, b: 4, z: 3, hint: "Linie → nächste Linie = Doppelschritt → Terz (3)!" },
    { a: 2, b: 6, z: 5, hint: "Linie → Linie mit 1 Linie frei dazwischen = Sprung → Quinte (5)!" },
    { a: 1, b: 3, z: 3, hint: "Raum → nächster Raum = Doppelschritt → Terz (3)!" },
    { a: 1, b: 5, z: 5, hint: "Raum → Raum mit 1 Raum frei dazwischen = Sprung → Quinte (5)!" },
    { a: 2, b: 3, z: 2, hint: "Linie ↔ Raum direkt nebeneinander = Schritt → Sekunde (2)!" },
    { a: 2, b: 5, z: 4, hint: "Linie ↔ Raum weiter auseinander = Sprung → Quarte (4)!" },
    { a: 4, b: 6, z: 3, hint: "Linie → nächste Linie = Doppelschritt → Terz (3)!" },
    { a: 0, b: 4, z: 5, hint: "Linie → Linie mit 1 Linie frei dazwischen = Sprung → Quinte (5)!" },
    { a: 3, b: 5, z: 3, hint: "Raum → nächster Raum = Doppelschritt → Terz (3)!" },
    { a: 3, b: 7, z: 5, hint: "Raum → Raum mit 1 Raum frei dazwischen = Sprung → Quinte (5)!" }
  );
  let i = 0;

  const show = (fb = "") => {
    if (i >= 10) return abschliessenSpiel("kap22_3", 120, "Notenbild-Blitzauge! 👀⚡", "Du erkennst Terz (Doppelschritt) und Quinte (Sprung) sofort an Linien und Zwischenräumen!");
    const akt = aufg.at(i);
    const btns = Array.of(2, 3, 4, 5).map((n) => `<button type="button" class="answer-btn" style="padding:10px 8px; font-size:15px;" onclick="k22A3(${n})">${K22_NAME.at(n)}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.3 Linien- &amp; Zwischenraum-Trick</span><span>${i + 1} / 10</span></div>
        <h2>Linie oder Raum? Erkenne das Intervall! 👀</h2>
        <div id="k22-n3" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Schau nur auf Linie & Raum: Gleich (Terz / Quinte) oder gemischt (Sekunde / Quarte)?"}</p>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px; margin-top:8px;">${btns}</div>
      </div>`;
    notenK22("k22-n3", akt.a, akt.b, "#2563eb");
  };

  window.k22A3 = (w) => {
    const akt = aufg.at(i);
    if (w === akt.z) {
      spieleIntervallK22(K22_TON.at(akt.a).m, K22_TON.at(akt.b).m);
      i++;
      show(akt.hint + " ✅");
    } else {
      klavierAudio?.spieleQuietsch?.();
      show("Schau genau: " + akt.hint + " ❌");
    }
  };
  show();
}
    // 22.4 Intervall-Klangdetektiv (Terz, Quarte, Quinte & 9 Lieder)
function starteKap22Detektiv(skipIntro = false) {
  if (!skipIntro) { zeigeKap22Intro(4, () => starteKap22Detektiv(true)); return; }

  const runden = Array.of(
    { toene: Array.of(60, 60, 67, 67, 69, 69, 67), zeiten: Array.of(1, 1, 1, 1, 1, 1, 2), z: 5, lied: "Morgen kommt der Weihnachtsmann", t: "Quinte (c’–g’): Weit und offen – als ob sich der Himmel öffnet!" },
    { toene: Array.of(67, 64, 67, 64), zeiten: Array.of(1, 2, 1, 2), z: 3, lied: "Kuckuck, Kuckuck", t: "Terz (g’–e’): Weich, warm und vertraut!" },
    { toene: Array.of(60, 65, 65, 65), zeiten: Array.of(4, 3, 1, 6), tempo: 125, z: 4, lied: "O Tannenbaum", t: "Quarte (c’–f’): Zielt gespannt auf den oberen Ton!" },
    { toene: Array.of(67, 64, 64), zeiten: Array.of(1, 1, 2), z: 3, lied: "Hänschen klein", t: "Terz (g’–e’–e’): Sanft und weich!" },
    { toene: Array.of(67, 72, 67, 72), zeiten: Array.of(1, 1, 1, 2), z: 4, lied: "Tatütata (Feuerwehr)", t: "Quarte (g’–c’’): Zielt aktiv nach oben!" },
    { toene: Array.of(65, 65, 72, 72, 74, 74, 72), zeiten: Array.of(1, 1, 1, 1, 1, 1, 2), z: 5, lied: "Funkel, funkel, kleiner Stern", t: "Quinte (f’–c’’): Der Himmel öffnet sich weit!" },
    { toene: Array.of(60, 64, 67, 72, 69, 72, 69, 67), zeiten: Array.of(3, 1, 2, 2, 2, 1, 1, 4), tempo: 300, z: 3, lied: "Alle Vögel sind schon da", t: "Terz (c’–e’): Warm und fröhlich!" },
    { toene: Array.of(60, 65, 67, 69, 70, 72, 74), zeiten: Array.of(1, 1, 1, 1, 1, 2, 1), tempo: 280, z: 4, lied: "Ein Männlein steht im Walde", t: "Quarte (c’–f’): Zielt direkt auf den oberen Ton!" },
    { toene: Array.of(60, 67, 65, 64, 62, 72, 67), zeiten: Array.of(3, 3, 1, 1, 1, 3, 3), tempo: 260, z: 5, lied: "Star Wars", t: "Quinte (c’–g’): Weit und strahlend offen!" }
  );
  let i = -1;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>22.4 Lieder-Vorschau</span><span>Alle 9 Lieder anhören</span></div>
          <h2>Hör dir die 9 Lied-Anfänge kurz an! 🎧🎵</h2>
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:10px; margin:8px 0; text-align:left; font-size:13px; line-height:1.5;">
            <div style="margin-bottom:8px;">
              😊 <strong>Terz (3) – weich &amp; warm:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,64,67,64), Array.of(1,2,1,2))">🔊 Kuckuck, Kuckuck</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,64,64), Array.of(1,1,2))">🔊 Hänschen klein</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,64,67,72,69,72,69,67), Array.of(3,1,2,2,2,1,1,4), 300)">🔊 Alle Vögel sind schon da</button>
              </div>
            </div>
            <div style="margin-bottom:8px;">
              🎯 <strong>Quarte (4) – zielt aktiv auf den oberen Ton:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,65,65,65), Array.of(4,3,1,6), 125)">🔊 O Tannenbaum</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,72,67,72), Array.of(1,1,1,2))">🔊 Tatütata</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,65,67,69,70,72,74), Array.of(1,1,1,1,1,2,1), 280)">🔊 Ein Männlein steht im Walde</button>
              </div>
            </div>
            <div>
              🌤️ <strong>Quinte (5) – weit &amp; offen:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,60,67,67,69,69,67), Array.of(1,1,1,1,1,1,2))">🔊 Morgen kommt der Weihnachtsmann</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(65,65,72,72,74,74,72), Array.of(1,1,1,1,1,1,2))">🔊 Funkel, funkel, kleiner Stern</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,67,65,64,62,72,67), Array.of(3,3,1,1,1,3,3), 260)">🔊 Star Wars</button>
              </div>
            </div>
          </div>
          <button type="button" class="btn-primary" style="margin-top:6px;" onclick="k22Start4()">Lieder-Detektiv starten! ▶️</button>
        </div>`;
      return;
    }

    if (i >= runden.length) return abschliessenSpiel("kap22_4", 120, "Klang-Detektiv:in! 🌤️🎵", "Du erkennst Terz, Quarte und Quinte in Melodien und an ihrer Stimmung!");
    const r = runden.at(i);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.4 Intervall-Klangdetektiv</span><span>${i + 1} / ${runden.length}</span></div>
        <h2>Welches Intervall steckt am Anfang dieser Melodie? 🎧</h2>
        <button type="button" class="btn-primary" style="background:#0d9488; margin:10px auto;" onclick="k22Play4()">🔊 Melodie nochmals hören</button>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Hör auf den ersten Sprung der Melodie: Weich (Terz), zielt nach oben (Quarte) oder himmelweit offen (Quinte)?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:8px;">
          <button type="button" class="answer-btn" onclick="k22A4(3)">😊 Terz (3)</button>
          <button type="button" class="answer-btn" onclick="k22A4(4)">🎯 Quarte (4)</button>
          <button type="button" class="answer-btn" onclick="k22A4(5)">🌤️ Quinte (5)</button>
        </div>
      </div>`;
    setTimeout(() => spieleMelodieK22(r.toene, r.zeiten || null, r.tempo || 430), 250);
  };

  window.k22Start4 = () => { i = 0; show(); };
  window.k22Play4 = () => spieleMelodieK22(runden.at(i).toene, runden.at(i).zeiten || null, runden.at(i).tempo || 430);
  window.k22A4 = (w) => {
    const r = runden.at(i);
    if (w === r.z) { i++; show(`„${r.lied}“ – ${r.t} ✅`); }
    else { klavierAudio?.spieleQuietsch?.(); show(`Hör nochmal genau hin (${r.lied}): ${r.t} ❌`); }
  };
  show();
}
// 22.4 Intervall-Klangdetektiv (Terz, Quarte, Quinte & 9 Lieder)
function starteKap22Detektiv(skipIntro = false) {
  if (!skipIntro) { zeigeKap22Intro(4, () => starteKap22Detektiv(true)); return; }

  const runden = Array.of(
    { toene: Array.of(60, 60, 67, 67, 69, 69, 67), zeiten: Array.of(1, 1, 1, 1, 1, 1, 2), z: 5, lied: "Morgen kommt der Weihnachtsmann", t: "Quinte (c’–g’): Weit und offen – als ob sich der Himmel öffnet!" },
    { toene: Array.of(67, 64, 67, 64), zeiten: Array.of(1, 2, 1, 2), z: 3, lied: "Kuckuck, Kuckuck", t: "Terz (g’–e’): Weich, warm und vertraut!" },
    { toene: Array.of(60, 65, 65, 65), zeiten: Array.of(4, 3, 1, 6), tempo: 125, z: 4, lied: "O Tannenbaum", t: "Quarte (c’–f’): Zielt gespannt auf den oberen Ton!" },
    { toene: Array.of(67, 64, 64), zeiten: Array.of(1, 1, 2), z: 3, lied: "Hänschen klein", t: "Terz (g’–e’–e’): Sanft und weich!" },
    { toene: Array.of(67, 72, 67, 72), zeiten: Array.of(1, 1, 1, 2), z: 4, lied: "Tatütata (Feuerwehr)", t: "Quarte (g’–c’’): Zielt aktiv nach oben!" },
    { toene: Array.of(65, 65, 72, 72, 74, 74, 72), zeiten: Array.of(1, 1, 1, 1, 1, 1, 2), z: 5, lied: "Funkel, funkel, kleiner Stern", t: "Quinte (f’–c’’): Der Himmel öffnet sich weit!" },
    { toene: Array.of(60, 64, 67, 72, 69, 72, 69, 67), zeiten: Array.of(3, 1, 2, 2, 2, 1, 1, 4), tempo: 300, z: 3, lied: "Alle Vögel sind schon da", t: "Terz (c’–e’): Warm und fröhlich!" },
    { toene: Array.of(60, 65, 67, 69, 70, 72, 74), zeiten: Array.of(1, 1, 1, 1, 1, 2, 1), tempo: 280, z: 4, lied: "Ein Männlein steht im Walde", t: "Quarte (c’–f’): Zielt direkt auf den oberen Ton!" },
    { toene: Array.of(60, 67, 65, 64, 62, 72, 67), zeiten: Array.of(3, 3, 1, 1, 1, 3, 3), tempo: 260, z: 5, lied: "Star Wars", t: "Quinte (c’–g’): Weit und strahlend offen!" }
  );
  let i = -1;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>22.4 Lieder-Vorschau</span><span>Alle 9 Lieder anhören</span></div>
          <h2>Hör dir die 9 Lied-Anfänge kurz an! 🎧🎵</h2>
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:10px; margin:8px 0; text-align:left; font-size:13px; line-height:1.5;">
            <div style="margin-bottom:8px;">
              😊 <strong>Terz (3) – weich &amp; warm:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,64,67,64), Array.of(1,2,1,2))">🔊 Kuckuck, Kuckuck</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,64,64), Array.of(1,1,2))">🔊 Hänschen klein</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,64,67,72,69,72,69,67), Array.of(3,1,2,2,2,1,1,4), 300)">🔊 Alle Vögel sind schon da</button>
              </div>
            </div>
            <div style="margin-bottom:8px;">
              🎯 <strong>Quarte (4) – zielt aktiv auf den oberen Ton:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,65,65,65), Array.of(4,3,1,6), 125)">🔊 O Tannenbaum</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(67,72,67,72), Array.of(1,1,1,2))">🔊 Tatütata</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,65,67,69,70,72,74), Array.of(1,1,1,1,1,2,1), 280)">🔊 Ein Männlein steht im Walde</button>
              </div>
            </div>
            <div>
              🌤️ <strong>Quinte (5) – weit &amp; offen:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,60,67,67,69,69,67), Array.of(1,1,1,1,1,1,2))">🔊 Morgen kommt der Weihnachtsmann</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(65,65,72,72,74,74,72), Array.of(1,1,1,1,1,1,2))">🔊 Funkel, funkel, kleiner Stern</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,67,65,64,62,72,67), Array.of(3,3,1,1,1,3,3), 260)">🔊 Star Wars</button>
              </div>
            </div>
          </div>
          <button type="button" class="btn-primary" style="margin-top:6px;" onclick="k22Start4()">Lieder-Detektiv starten! ▶️</button>
        </div>`;
      return;
    }

    if (i >= runden.length) return abschliessenSpiel("kap22_4", 120, "Klang-Detektiv:in! 🌤️🎵", "Du erkennst Terz, Quarte und Quinte in Melodien und an ihrer Stimmung!");
    const r = runden.at(i);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.4 Intervall-Klangdetektiv</span><span>${i + 1} / ${runden.length}</span></div>
        <h2>Welches Intervall steckt am Anfang dieser Melodie? 🎧</h2>
        <button type="button" class="btn-primary" style="background:#0d9488; margin:10px auto;" onclick="k22Play4()">🔊 Melodie nochmals hören</button>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Hör auf den ersten Sprung der Melodie: Weich (Terz), zielt nach oben (Quarte) oder himmelweit offen (Quinte)?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:8px;">
          <button type="button" class="answer-btn" onclick="k22A4(3)">😊 Terz (3)</button>
          <button type="button" class="answer-btn" onclick="k22A4(4)">🎯 Quarte (4)</button>
          <button type="button" class="answer-btn" onclick="k22A4(5)">🌤️ Quinte (5)</button>
        </div>
      </div>`;
    setTimeout(() => spieleMelodieK22(r.toene, r.zeiten || null, r.tempo || 430), 250);
  };

  window.k22Start4 = () => { i = 0; show(); };
  window.k22Play4 = () => spieleMelodieK22(runden.at(i).toene, runden.at(i).zeiten || null, runden.at(i).tempo || 430);
  window.k22A4 = (w) => {
    const r = runden.at(i);
    if (w === r.z) { i++; show(`„${r.lied}“ – ${r.t} ✅`); }
    else { klavierAudio?.spieleQuietsch?.(); show(`Hör nochmal genau hin (${r.lied}): ${r.t} ❌`); }
  };
  show();
}
