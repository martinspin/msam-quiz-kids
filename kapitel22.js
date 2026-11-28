// =========================================================
// KAPITEL 22: Intervalle (Prime bis Quinte)
// Schritt 1: Basis-Helfer & 22.1 Gehör-Check (Schritt oder Sprung?)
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

// 22.1 Gehör-Check: Schritt oder Sprung?
function starteKap22Hoeren() {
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
  let i = -1;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>22.1 Erst entdecken</span><span>Was ist ein Intervall?</span></div>
          <h2>Abstände hören: Schritt oder Sprung? 📏🎧</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Den Abstand zwischen zwei Tönen nennt man <strong>Intervall</strong>.<br>
            Hör dir zuerst den Unterschied an:
          </p>
          <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:12px; padding:10px; margin:8px 0; font-size:14px; line-height:1.5;">
            👟 <strong>Schritt:</strong> Zwei direkte Nachbartöne liegen ganz eng beieinander.<br>
            🦘 <strong>Sprung:</strong> Zwischen den beiden Tönen werden mehrere Töne übersprungen!
          </div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:10px 0;">
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="spieleIntervallK22(60, 62)">👟 Schritt hören (c’–d’)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="spieleIntervallK22(60, 65)">🦘 Sprung hören: Quarte (c’–f’)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="spieleIntervallK22(60, 67)">🦘 Sprung hören: Quinte (c’–g’)</button>
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k22Start1()">Alles klar – Hör-Check starten! ▶️</button>
        </div>`;
      return;
    }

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

  window.k22Start1 = () => { i = 0; show(); };
  window.k22Play1 = () => spieleIntervallK22(runden.at(i).m1, runden.at(i).m2);
  window.k22A1 = (w) => {
    const r = runden.at(i);
    if (w === r.typ) { i++; show(r.t + " ✅"); }
    else { klavierAudio?.spieleQuietsch?.(); show("Hör nochmal hin: " + r.t + " ❌"); }
  };
  show();
}
// =========================================================
// 22.2 Intervalle zählen (1 bis 5) mit sichtbarer Schritt-Spur!
// =========================================================
function starteKap22Zaehlen() {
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
  let i = -1;
  let geloest = false;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>22.2 Erst entdecken</span><span>Die Zählregel &amp; Namen</span></div>
          <h2>So zählst du jedes Intervall (1 bis 5) 🔢🎼</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            <strong>Goldene Regel:</strong> Der <strong>Startton zählt immer als 1</strong> mit! Danach zählst du jede Linie und jeden Zwischenraum bis zum Zielton:
          </p>
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:10px; margin:8px 0; text-align:left; font-size:14px; line-height:1.6;">
            <strong>1 = Prime</strong> (bleibt stehen)<br>
            <strong>2 = Sekunde</strong> (euer <strong>Schritt</strong>: Linie ↔ Raum)<br>
            <strong>3 = Terz</strong> (euer <strong>Doppelschritt</strong>: Linie → nächste Linie / Raum → Raum)<br>
            <strong>4 = Quarte</strong> (kleiner <strong>Sprung</strong>)<br>
            <strong>5 = Quinte</strong> (weiter <strong>Sprung</strong>)
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k22Start2()">Alles klar – Zählen starten! ▶️</button>
        </div>`;
      return;
    }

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

  window.k22Start2 = () => { i = 0; geloest = false; show(); };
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
// =========================================================
// 22.3 Linien- & Zwischenraum-Trick (Terz & Quinte)
// =========================================================
function starteKap22Trick() {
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
  let i = -1;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>22.3 Erst entdecken</span><span>Blitz-Blick ohne Abzählen</span></div>
          <h2>Der Linien- &amp; Zwischenraum-Trick 👀✨</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Wie beim Notenlesen in Stufe 1 verraten dir <strong>Linien &amp; Zwischenräume</strong> das Intervall sofort:
          </p>
          <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:12px; padding:10px; margin:8px 0; text-align:left; font-size:14px; line-height:1.6;">
            🎯 <strong>Gleich (Linie–Linie oder Raum–Raum):</strong><br>
            • Direkte Nachbarn = <strong>Doppelschritt → Terz (3)</strong> <em>(kein Sprung!)</em><br>
            • 1 Linie / 1 Raum frei dazwischen = <strong>Sprung → Quinte (5)</strong><br><br>
            🔀 <strong>Gemischt (Linie ↔ Raum):</strong><br>
            • Direkt nebeneinander = <strong>Schritt → Sekunde (2)</strong><br>
            • Weiter auseinander = <strong>Sprung → Quarte (4)</strong>
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k22Start3()">Alles klar – Blitz-Blick starten! ▶️</button>
        </div>`;
      return;
    }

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

  window.k22Start3 = () => { i = 0; show(); };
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
// =========================================================
// 22.4 Intervall-Klangdetektiv (Terz, Quarte, Quinte & 9 Lieder)
// =========================================================
function starteKap22Detektiv() {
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
          <div class="quiz-meta"><span>22.4 Erst entdecken</span><span>Alle 9 Lieder &amp; Klang-Charaktere</span></div>
          <h2>Wie klingen Terz, Quarte und Quinte? 🎧🎵</h2>
          <p style="font-size:14px; line-height:1.4; margin:6px 0;">
            Tippe auf die 9 Lieder, um dir alle Anfänge vor dem Rätsel anzuhören:
          </p>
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
              🌤️ <strong>Quinte (5) – weit &amp; offen, als ob sich der Himmel öffnet:</strong><br>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,60,67,67,69,69,67), Array.of(1,1,1,1,1,1,2))">🔊 Morgen kommt der Weihnachtsmann</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(65,65,72,72,74,74,72), Array.of(1,1,1,1,1,1,2))">🔊 Funkel, funkel, kleiner Stern</button>
                <button type="button" class="answer-btn" style="padding:5px 9px; font-size:12px;" onclick="spieleMelodieK22(Array.of(60,67,65,64,62,72,67), Array.of(3,3,1,1,1,3,3), 260)">🔊 Star Wars</button>
              </div>
            </div>
          </div>
          <button type="button" class="btn-primary" style="margin-top:6px;" onclick="k22Start4()">Alles klar – Lieder-Detektiv starten! ▶️</button>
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

// =========================================================
// 22.5 Intervall-Klavier: Melodie-Baumeister (3 Runden à 4 Töne)
// =========================================================
function starteKap22Klavier() {
  const melodien = Array.of(
    {
      titel: "Melodie 1: Der fröhliche Aufstieg",
      start: 0, // c'
      schritte: Array.of(
        { ziel: 2, txt: "1. Schritt: Spiele von c’ eine Terz (Doppelschritt) höher!" },
        { ziel: 4, txt: "2. Schritt: Spiele von e’ eine Terz (Doppelschritt) höher!" },
        { ziel: 7, txt: "3. Schritt: Spiele von g’ eine Quarte (4) höher bis zum Zielton!" }
      )
    },
    {
      titel: "Melodie 2: Himmels-Sprung & Heimkehr",
      start: 0, // c'
      schritte: Array.of(
        { ziel: 4, txt: "1. Schritt: Springe von c’ eine Quinte (5) höher!" },
        { ziel: 3, txt: "2. Schritt: Gehe von g’ eine Sekunde (Schritt) tiefer!" },
        { ziel: 0, txt: "3. Schritt: Springe von f’ eine Quarte (4) tiefer zurück zum Grundton!" }
      )
    },
    {
      titel: "Melodie 3: Kleiner Tanz",
      start: 4, // g'
      schritte: Array.of(
        { ziel: 2, txt: "1. Schritt: Spiele von g’ eine Terz (Doppelschritt) tiefer!" },
        { ziel: 5, txt: "2. Schritt: Springe von e’ eine Quarte (4) höher!" },
        { ziel: 4, txt: "3. Schritt: Gehe von a’ eine Sekunde (Schritt) tiefer!" }
      )
    }
  );
  let runde = 0;
  let step = 0;
  let kette = Array.of(melodien.at(0).start);
  let fertigRunde = false;

  const show = (fb = "") => {
    if (runde >= melodien.length) {
      return abschliessenSpiel("kap22_5", 130, "Intervall-Komponist:in! 🎹🎼", "Du hast alle drei Melodien über Intervalle selbst gebaut und gespielt!");
    }
    const mel = melodien.at(runde);
    const aktIdx = kette.at(-1);
    const aktTon = K22_TON.at(aktIdx);
    const aufgabe = fertigRunde ? `🎉 ${mel.titel} ist komplett!` : mel.schritte.at(step).txt;

    const keys = K22_TON.map((t, idx) => {
      const istAkt = !fertigRunde && idx === aktIdx;
      return `<button type="button" ${fertigRunde ? "disabled" : ""} onclick="k22A5(${idx})" style="flex:1; height:114px; background:${istAkt ? "#ccfbf1" : "#fff"}; color:${istAkt ? "#0f766e" : "#1e293b"}; border:2px solid ${istAkt ? "#0d9488" : "#334155"}; border-radius:0 0 10px 10px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:6px; font-weight:900; font-size:13px; cursor:${fertigRunde ? "default" : "pointer"};">${t.n}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.5 Melodie-Baumeister</span><span>Melodie ${runde + 1} / 3</span></div>
        <h2>${aufgabe} 🎹</h2>
        <div id="k22-n5" style="margin:6px 0;"></div>
        <button type="button" class="answer-btn" style="padding:5px 12px; margin:2px auto;" onclick="spieleMelodieK22(${JSON.stringify(kette.map((k) => K22_TON.at(k).m))})">🔊 Bisherige Melodie anhören</button>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || `Aktueller Ton (${aktTon.n}) zählt als 1 – finde den nächsten Ton!`}</p>
        <div style="display:flex; gap:4px; max-width:440px; margin:8px auto;">${keys}</div>
        ${fertigRunde ? `<button type="button" class="btn-primary" style="margin-top:8px;" onclick="k22Next5()">${runde < 2 ? "Nächste Melodie bauen ➡️" : "Abschliessen 🏆"}</button>` : ""}
      </div>`;

    renderNotenSystem("k22-n5", {
      schluessel: "violin",
      noten: kette.map((k, idx) => ({
        stufe: K22_TON.at(k).s,
        farbe: idx === kette.length - 1 ? "#0d9488" : "#1e293b",
        mitHals: true
      }))
    });
  };

  window.k22Next5 = () => {
    runde++;
    if (runde < melodien.length) {
      step = 0;
      kette = Array.of(melodien.at(runde).start);
      fertigRunde = false;
    }
    show();
  };

  window.k22A5 = (idx) => {
    const mel = melodien.at(runde);
    const s = mel.schritte.at(step);
    const gew = K22_TON.at(idx);
    if (idx === s.ziel) {
      kette.push(idx);
      if (step + 1 >= mel.schritte.length) {
        fertigRunde = true;
        spieleMelodieK22(kette.map((k) => K22_TON.at(k).m));
        show(`Super! Hör dir deine fertige Melodie an! 🎶✅`);
      } else {
        spieleIntervallK22(K22_TON.at(kette.at(-2)).m, gew.m);
        step++;
        show(`Perfekt, ${gew.n}! Weiter zum nächsten Schritt! ✅`);
      }
    } else {
      spieleK22(gew.m, 0.25);
      show(`Das war ${gew.n} – zähle vom grünen Ton (= 1) nochmal nach! ❌`);
    }
  };
  show();
}

// =========================================================
// 22.6 Intervall-Meister (Prime bis Quinte – Abschluss-Quiz mit 3 Herzen)
// =========================================================
function starteKap22Mix() {
  const fragen = Array.of(
    { f: "Wie zählt man ein Intervall im Notenbild richtig?", opts: Array.of("Der Startton zählt immer als 1 mit", "Man zählt erst ab dem zweiten Ton", "Man zählt nur die weissen Tasten"), ok: 0, e: "Richtig! Der Startton ist immer die 1 (Prime = 1)." },
    { f: "Welches Intervall entspricht einem Doppelschritt (Linie → nächste Linie)?", opts: Array.of("Sekunde (2)", "Terz (3)", "Quinte (5)"), ok: 1, e: "Genau! Ein Doppelschritt ist eine Terz (3) – beim Lesen noch kein Sprung!" },
    { f: "Woran erkennst du eine Quinte (5) sofort im Notenbild?", opts: Array.of("Linie–Linie oder Raum–Raum mit genau 1 Linie/Raum frei dazwischen", "Linie und Zwischenraum direkt nebeneinander", "Beide Noten auf derselben Linie"), ok: 0, e: "Richtig! Bei der Quinte liegt genau eine Linie oder ein Zwischenraum frei dazwischen." },
    { f: "Welches Intervall klingt so, als ziele es aktiv auf den oberen Ton?", opts: Array.of("Prime (1)", "Quarte (4)", "Sekunde (2)"), ok: 1, e: "Genau! Die Quarte (4) wirkt wie ein gespannter Auftakt zum oberen Ton." },
    { f: "Welches Intervall klingt weit und offen – als ob sich der Himmel öffnet?", opts: Array.of("Sekunde (2)", "Terz (3)", "Quinte (5)"), ok: 2, e: "Volltreffer! Die Quinte (5) klingt strahlend und himmelweit offen." },
    { f: "Wie heisst der Abstand von c’ nach f’ (c’–d’–e’–f’)?", opts: Array.of("Terz (3)", "Quarte (4)", "Quinte (5)"), ok: 1, e: "Richtig! c’(1)–d’(2)–e’(3)–f’(4) ist eine Quarte!" },
    { f: "Wie heisst der Abstand von e’ nach e’ (gleicher Ton)?", opts: Array.of("Prime (1)", "Sekunde (2)", "Terz (3)"), ok: 0, e: "Genau! Bleibt der Ton stehen, ist es eine Prime (1)." },
    { f: "Ein Schritt (Linie ↔ Zwischenraum direkt nebeneinander) heisst …", opts: Array.of("Sekunde (2)", "Terz (3)", "Quarte (4)"), ok: 0, e: "Richtig! Ein Schritt zur direkten Nachbarstufe ist eine Sekunde (2)." },
    { f: "Welche Note liegt eine Quinte (5) über d’?", opts: Array.of("g’", "a’", "h’"), ok: 1, e: "Genau! d’(1)–e’(2)–f’(3)–g’(4)–a’(5) → a’!" },
    { f: "Bei welchen Intervallen liegen beide Noten gleich (Linie–Linie oder Raum–Raum)?", opts: Array.of("Sekunde (2) und Quarte (4)", "Prime (1), Terz (3) und Quinte (5)", "Nur bei der Sekunde (2)"), ok: 1, e: "Stark! Alle ungeraden Intervalle (1, 3, 5) liegen gleich (Linie–Linie oder Raum–Raum)." }
  );
  let i = 0, leben = 3;

  const show = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center;"><h2>Keine Herzen mehr! 💔</h2><p>Schau dir die Zählregel und den Linien-Trick noch einmal an!</p><button type="button" class="btn-primary" onclick="starteKap22Mix()">Nochmal versuchen 🔄</button></div>`;
      return;
    }
    if (i >= 10) return abschliessenSpiel("kap22_6", 150, "Intervall-Meister:in! 📏🏆", "Prime bis Quinte – du hörst, zählst und spielst alle Abstände souverän!");
    const q = fragen.at(i);
    const btns = q.opts.map((o, idx) => `<button type="button" class="answer-btn" onclick="k22A6(${idx})">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>22.6 Intervall-Meister</span><span>${"❤️".repeat(leben)} · ${i + 1}/10</span></div>
        <h2>${q.f}</h2>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Wähle die richtige Antwort!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.k22A6 = (w) => {
    const q = fragen.at(i);
    if (w === q.ok) { i++; show(q.e + " ✅"); }
    else { leben--; klavierAudio?.spieleQuietsch?.(); show("Nicht ganz: " + q.e + " ❌"); }
  };
  show();
}
