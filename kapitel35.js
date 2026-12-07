// =========================================================
// KAPITEL 35: Der Quintenzirkel-Kompass – Echter Kreis & Beide Seiten
// =========================================================

function spieleKap35Ton(midis, alsAkkord = false) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  midis.forEach((midi, idx) => {
    const t0 = ctx.currentTime + 0.02 + (alsAkkord ? 0 : idx * 0.22);
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.48);
  });
}

// Zeichnet einen echten Quintenzirkel-Kreis (12 Uhr = C, rechts = ♯, links = ♭)
function zeichneQuintenzirkelSVG(containerId, aktivTonart = "") {
  const el = document.getElementById(containerId);
  if (!el) return;

  const cx = 180;
  const cy = 180;
  const rAussen = 132;
  const rInnen = 88;

  const stationen = Array.of(
    { name: "C", vz: "0", uhr: 0, seite: "mitte" },
    { name: "G", vz: "1♯", uhr: 1, seite: "kreuz" },
    { name: "D", vz: "2♯", uhr: 2, seite: "kreuz" },
    { name: "A", vz: "3♯", uhr: 3, seite: "kreuz" },
    { name: "E", vz: "4♯", uhr: 4, seite: "kreuz" },
    { name: "H", vz: "5♯", uhr: 5, seite: "kreuz" },
    { name: "Fis/Ges", vz: "6♯/6♭", uhr: 6, seite: "unten" },
    { name: "Des", vz: "5♭", uhr: 7, seite: "be" },
    { name: "As", vz: "4♭", uhr: 8, seite: "be" },
    { name: "Es", vz: "3♭", uhr: 9, seite: "be" },
    { name: "B", vz: "2♭", uhr: 10, seite: "be" },
    { name: "F", vz: "1♭", uhr: 11, seite: "be" }
  );

  const punkteHtml = stationen
    .map((st) => {
      const winkel = (st.uhr * 30 - 90) * (Math.PI / 180);
      const x = cx + rAussen * Math.cos(winkel);
      const y = cy + rAussen * Math.sin(winkel);
      const vx = cx + rInnen * Math.cos(winkel);
      const vy = cy + rInnen * Math.sin(winkel);

      const istAktiv = aktivTonart && st.name.toLowerCase() === aktivTonart.toLowerCase();
      const kreisR = st.name.length > 3 ? 23 : 19;

      let fill = "#f1f5f9";
      let stroke = "#475569";
      let textCol = "#0f172a";

      if (st.seite === "kreuz") {
        fill = istAktiv ? "#f59e0b" : "#fef3c7";
        stroke = "#d97706";
        textCol = istAktiv ? "#ffffff" : "#92400e";
      } else if (st.seite === "be") {
        fill = istAktiv ? "#0d9488" : "#ccfbf1";
        stroke = "#0d9488";
        textCol = istAktiv ? "#ffffff" : "#115e59";
      } else if (st.seite === "mitte") {
        fill = istAktiv ? "#2563eb" : "#dbeafe";
        stroke = "#2563eb";
        textCol = istAktiv ? "#ffffff" : "#1e40af";
      } else {
        fill = istAktiv ? "#7c3aed" : "#ede9fe";
        stroke = "#7c3aed";
        textCol = istAktiv ? "#ffffff" : "#5b21b6";
      }

      return `
        <text x="${vx.toFixed(1)}" y="${(vy + 4).toFixed(1)}" font-size="11" font-weight="800" fill="${stroke}" text-anchor="middle">${st.vz}</text>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${kreisR}" fill="${fill}" stroke="${stroke}" stroke-width="${istAktiv ? 3.5 : 2}" />
        <text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="${st.name.length > 3 ? 11 : 14}" font-weight="900" fill="${textCol}" text-anchor="middle">${st.name}</text>`;
    })
    .join("");

  el.innerHTML = `
    <div style="max-width:340px; margin:6px auto;">
      <svg viewBox="0 0 360 360" style="width:100%; height:auto; display:block;">
        <circle cx="${cx}" cy="${cy}" r="${rAussen}" fill="none" stroke="#cbd5e1" stroke-width="3" />
        <circle cx="${cx}" cy="${cy}" r="${rInnen}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 4" />
        <text x="${cx}" y="${cy - 18}" font-size="13" font-weight="900" fill="#1e40af" text-anchor="middle">🧭 QUINTENZIRKEL</text>
        <text x="${cx + 42}" y="${cy + 6}" font-size="12" font-weight="800" fill="#d97706" text-anchor="middle">♯ rechts ↻</text>
        <text x="${cx - 42}" y="${cy + 6}" font-size="12" font-weight="800" fill="#0d9488" text-anchor="middle">↺ links ♭</text>
        <text x="${cx}" y="${cy + 28}" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">immer 1 Quinte Schritt</text>
        ${punkteHtml}
      </svg>
    </div>`;
}
const KAP35_INTROS = {
  1: {
    titel: "35.1 Kompass-Uhr: C oben, rechts Kreuz-Seite, links Be-Seite",
    icon: "🧭",
    farbe: "#2563eb",
    text: "Der <b>Quintenzirkel</b> ordnet alle 12 Dur-Tonarten wie eine Uhr an! Ganz oben auf <b>12 Uhr</b> steht <b>C-Dur</b> mit <b>0 Vorzeichen</b>. Nach <b>rechts</b> (im Uhrzeigersinn) wachsen die <b>Kreuze (♯)</b>, nach <b>links</b> (gegen den Uhrzeigersinn) wachsen die <b>Bes (♭)</b>.",
    merksatz: "💡 <b>Kompass-Merkhilfe:</b> Rechts ↻ = <b>G</b>eh <b>D</b>u <b>A</b>lter <b>E</b>sel <b>H</b>ole <b>F</b>ische • Links ↺ = <b>F</b>rida, <b>B</b>erta, <b>Es</b>ther <b>as</strong>sen <b>Des</strong>sert <b>ges</strong>tern!",
    aktiv: "C",
    klangText: "🔊 C-Dur-Dreiklang (12 Uhr) anhören",
    midis: Array.of(60, 64, 67)
  },
  2: {
    titel: "35.2 Vorzeichen-Rechner: Wie viele ♯ oder ♭ gehören wohin?",
    icon: "🧮",
    farbe: "#d97706",
    text: "Jede Station auf der Uhr verrät dir sofort ihre Vorzeichen-Anzahl: Bei <b>1 Uhr / 11 Uhr</b> steht jeweils <b>1 Vorzeichen</b> (G = 1♯, F = 1♭), bei <b>2 Uhr / 10 Uhr</b> stehen <b>2 Vorzeichen</b> (D = 2♯, B = 2♭) und bei <b>3 Uhr / 9 Uhr</b> stehen <b>3 Vorzeichen</b> (A = 3♯, Es = 3♭)!",
    merksatz: "💡 <b>Quinten-Schritt:</b> Von Station zu Station springst du im Uhrzeigersinn immer genau <b>1 Quinte (5 Töne)</b> weiter!",
    aktiv: "D",
    klangText: "🔊 D-Dur (2 Uhr = 2♯) anhören",
    midis: Array.of(62, 66, 69)
  },
  3: {
    titel: "35.3 Leitton- & Gleitton-Detektiv (♯ & ♭ im Notenbild)",
    icon: "🔍",
    farbe: "#0d9488",
    text: "Jetzt kombinierst du beide Welten im Notensystem! Schau direkt nach dem Violinschlüssel, ob <b>Kreuze (♯)</b> oder <b>Bes (♭)</b> stehen, und bestimme mit deinen beiden Tricks sofort die richtige Dur-Tonart.",
    merksatz: "💡 <b>Doppel-Trick:</b> Bei <b>♯</b> ist das neue Vorzeichen der <b>Leitton (7. Ton)</b> • Bei <b>♭</b> ist das neue Vorzeichen der <b>Gleitton (4. Ton)</b>!",
    aktiv: "Es",
    klangText: "🔊 Es-Dur (9 Uhr = 3♭) anhören",
    midis: Array.of(63, 67, 70)
  },
  4: {
    titel: "35.4 Quintenzirkel-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 4 Prüfungsfragen rund um den <b>Quintenzirkel-Kompass</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und schalte die Dur- & Moll-Parallelen frei!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> 12 Uhr = C (0) · Rechts = ♯ (Leitton) · Links = ♭ (Gleitton)!",
    aktiv: "A",
    klangText: "🔊 A-Dur (3 Uhr = 3♯) anhören",
    midis: Array.of(69, 73, 76)
  }
};

function zeigeKap35Intro(nr, startFn) {
  const info = KAP35_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(35)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap35-intro-kreis"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap35-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#eff6ff; border:2px solid #bfdbfe; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e3a8a; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap35-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  zeichneQuintenzirkelSVG("kap35-intro-kreis", info.aktiv);
  document.getElementById("btn-kap35-intro-sound").onclick = () => spieleKap35Ton(info.midis, true);
  document.getElementById("btn-kap35-intro-start").onclick = () => startFn();
}

// 35.1 Kompass-Uhr (C oben, rechts Kreuz-Seite, links Be-Seite)
// 35.1 Kompass-Uhr:
function starteKap35Uhr(skipIntro = false) {
  if (!skipIntro) { zeigeKap35Intro(1, () => starteKap35Uhr(true)); return; }
  const fragen = Array.of(
    {
      aktiv: "C",
      frage: "Welche Tonart steht ganz oben auf 12 Uhr im Quintenzirkel (0 Vorzeichen)?",
      opt: Array.of("G-Dur", "C-Dur", "F-Dur", "D-Dur"),
      richtig: 1,
      midis: Array.of(60, 64, 67)
    },
    {
      aktiv: "D",
      frage: "In welche Richtung wandert man auf dem Quintenzirkel zu den Kreuz-Tonarten (♯: G, D, A...)?",
      opt: Array.of("Nach links (gegen den Uhrzeigersinn)", "Nach rechts (im Uhrzeigersinn)", "Gar nicht", "Nur nach unten"),
      richtig: 1,
      midis: Array.of(60, 67, 74)
    },
    {
      aktiv: "B",
      frage: "In welche Richtung wandert man auf dem Quintenzirkel zu den Be-Tonarten (♭: F, B, Es...)?",
      opt: Array.of("Nach rechts (im Uhrzeigersinn)", "Nach links (gegen den Uhrzeigersinn)", "Immer auf 12 Uhr", "Diagonal"),
      richtig: 1,
      midis: Array.of(60, 65, 70)
    },
    {
      aktiv: "A",
      frage: "Schau auf den Kreis bei 3 Uhr (3 ♯): Welche Dur-Tonart hat 3 Kreuze («Geh Du Alter...»)?",
      opt: Array.of("D-Dur", "G-Dur", "A-Dur", "Es-Dur"),
      richtig: 2,
      midis: Array.of(69, 73, 76)
    },
    {
      aktiv: "Es",
      frage: "Schau auf den Kreis bei 9 Uhr (3 ♭): Welche Dur-Tonart hat 3 Bes («Frida, Berta, Esther...»)?",
      opt: Array.of("B-Dur", "Es-Dur", "F-Dur", "A-Dur"),
      richtig: 1,
      midis: Array.of(63, 67, 70)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap35_1", 140, "Kompass-Navigator:in! 🧭✨", "12 Uhr C-Dur · Rechts Kreuz-Seite (Geh Du Alter...) · Links Be-Seite (Frida, Berta, Esther...)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap35_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>35.1 Quintenzirkel-Kompass</span><span>Station ${idx + 1} / ${fragen.length}</span></div>
        <div id="kap35-1-kreis"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf den leuchtenden Kreis im Quintenzirkel!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneQuintenzirkelSVG("kap35-1-kreis", akt.aktiv);
  };

  window.checkKap35_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap35Ton(akt.midis, true);
      idx++;
      render("Kompass-Treffer! 🧭✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau noch einmal auf den Kreis oben! ❌");
    }
  };
  render();
}
// 35.2 Vorzeichen-Rechner (ebenfalls mit Quintenzirkel-Kreis!)
// 35.2 Vorzeichen-Rechner:
function starteKap35Rechner(skipIntro = false) {
  if (!skipIntro) { zeigeKap35Intro(2, () => starteKap35Rechner(true)); return; }
  const aufgaben = Array.of(
    {
      aktiv: "D",
      tonart: "D-Dur",
      frage: "Wie viele Vorzeichen hat D-Dur («Geh Du ...»)?",
      opt: Array.of("1 ♯ (fis)", "2 ♯ (fis, cis)", "2 ♭ (b, es)", "3 ♯ (fis, cis, gis)"),
      richtig: 1,
      midis: Array.of(62, 66, 69)
    },
    {
      aktiv: "B",
      tonart: "B-Dur",
      frage: "Wie viele Vorzeichen hat B-Dur («Frida, Berta ...»)?",
      opt: Array.of("2 ♭ (b, es)", "1 ♭ (b)", "2 ♯ (fis, cis)", "3 ♭ (b, es, as)"),
      richtig: 0,
      midis: Array.of(58, 62, 65)
    },
    {
      aktiv: "A",
      tonart: "A-Dur",
      frage: "Wie viele Vorzeichen hat A-Dur («Geh Du Alter ...»)?",
      opt: Array.of("2 ♯ (fis, cis)", "3 ♭ (b, es, as)", "3 ♯ (fis, cis, gis)", "1 ♯ (fis)"),
      richtig: 2,
      midis: Array.of(69, 73, 76)
    },
    {
      aktiv: "Es",
      tonart: "Es-Dur",
      frage: "Wie viele Vorzeichen hat Es-Dur («Frida, Berta, Esther ...»)?",
      opt: Array.of("2 ♭ (b, es)", "3 ♯ (fis, cis, gis)", "1 ♭ (b)", "3 ♭ (b, es, as)"),
      richtig: 3,
      midis: Array.of(63, 67, 70)
    },
    {
      aktiv: "C",
      tonart: "F-Dur & G-Dur",
      frage: "Welche beiden Nachbar-Tonarten von C-Dur haben jeweils genau 1 Vorzeichen?",
      opt: Array.of("G-Dur (1 ♯) und F-Dur (1 ♭)", "D-Dur und B-Dur", "A-Dur und Es-Dur", "G-Dur und D-Dur"),
      richtig: 0,
      midis: Array.of(67, 60, 65)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap35_2", 150, "Vorzeichen-Rechenmeister:in! 🧮🧭", "Beide Merksprüche sitzen bombenfest!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap35_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>35.2 Vorzeichen-Rechner</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap35-2-kreis"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "♯: Geh Du Alter Esel Hole Fische · ♭: Frida, Berta, Esther assen Dessert gestern"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneQuintenzirkelSVG("kap35-2-kreis", akt.aktiv);
  };

  window.checkKap35_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap35Ton(akt.midis, true);
      idx++;
      render("Richtig gerechnet! 🧮✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Wörter im passenden Merkspruch! ❌");
    }
  };
  render();
}
// 35.3 Leitton- & Gleitton-Detektiv:
function starteKap35Detektiv(skipIntro = false) {
  if (!skipIntro) { zeigeKap35Intro(3, () => starteKap35Detektiv(true)); return; }
  if (!skipIntro) { zeigeKap35Intro(3, () => starteKap35Detektiv(true)); return; }
  const faelle = Array.of(
    {
      tonartCode: "D",
      hinweis: "2 Kreuze (fis, cis) → Leitton cis führt 1 Halbton hoch zu ...",
      frage: "Fall 1: Nach dem Violinschlüssel stehen fis & cis. Welche Dur-Tonart ist das?",
      opt: Array.of("D-Dur", "A-Dur", "B-Dur", "G-Dur"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      tonartCode: "B",
      hinweis: "2 Bes (b, es) → «Frida, Berta» = 2 ♭ (Gleitton es ist der 4. Ton von ...)",
      frage: "Fall 2: Nach dem Violinschlüssel stehen b & es. Welche Dur-Tonart ist das?",
      opt: Array.of("Es-Dur", "F-Dur", "B-Dur", "D-Dur"),
      richtig: 2,
      midis: Array.of(58, 62, 65)
    },
    {
      tonartCode: "A",
      hinweis: "3 Kreuze (fis, cis, gis) → Leitton gis führt 1 Halbton hoch zu ...",
      frage: "Fall 3: Nach dem Violinschlüssel stehen fis, cis & gis. Welche Dur-Tonart ist das?",
      opt: Array.of("D-Dur", "Es-Dur", "G-Dur", "A-Dur"),
      richtig: 3,
      midis: Array.of(69, 73, 76)
    },
    {
      tonartCode: "Es",
      hinweis: "3 Bes (b, es, as) → «Frida, Berta, Esther» = 3 ♭ (Gleitton as ist der 4. Ton von ...)",
      frage: "Fall 4: Nach dem Violinschlüssel stehen b, es & as. Welche Dur-Tonart ist das?",
      opt: Array.of("B-Dur", "Es-Dur", "A-Dur", "F-Dur"),
      richtig: 1,
      midis: Array.of(63, 67, 70)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= faelle.length) {
      abschliessenSpiel("kap35_3", 160, "Kompass-Detektiv:in! 🔍🧭", "Du unterscheidest Kreuz- und Be-Vorzeichen im Notenbild blitzschnell!");
      return;
    }
    const akt = faelle[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap35_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>35.3 Vorzeichen-Detektiv (♯ &amp; ♭)</span><span>Fall ${idx + 1} / ${faelle.length}</span></div>
        <div style="max-width:460px; margin:8px auto;">
          <div id="kap35-3-svg"></div>
          <div style="font-size:13px; font-weight:800; color:#475569; margin-top:4px;">${akt.hinweis}</div>
        </div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau genau, ob Kreuze (♯) oder Bes (♭) nach dem Violinschlüssel stehen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap35-3-svg", {
      schluessel: "violin",
      tonart: akt.tonartCode,
      noten: Array.of()
    });
  };

  window.checkKap35_3 = (optIdx) => {
    const akt = faelle[idx];
    if (optIdx === akt.richtig) {
      spieleKap35Ton(akt.midis, true);
      idx++;
      render("Fall gelöst! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Achte auf ♯ oder ♭ und zähle die Vorzeichen! ❌");
    }
  };
  render();
}
// 35.4 Quintenzirkel-Finale (3 Herzen & echter Kreis!)
function starteKap35Finale() {
  const fragen = Array.of(
    {
      aktiv: "C",
      frage: "Prüfung 1: Welche Tonart hat 0 Vorzeichen (12 Uhr auf dem Quintenzirkel)?",
      opt: Array.of("G-Dur", "C-Dur", "F-Dur", "B-Dur"),
      richtig: 1,
      midis: Array.of(60, 64, 67)
    },
    {
      aktiv: "D",
      frage: "Prüfung 2: «Geh Du Alter Esel Hole Fische» – welche Tonart hat 2 Kreuze (fis, cis)?",
      opt: Array.of("D-Dur", "A-Dur", "B-Dur", "G-Dur"),
      richtig: 0,
      midis: Array.of(62, 66, 69)
    },
    {
      aktiv: "Es",
      frage: "Prüfung 3: «Frida, Berta, Esther assen Dessert gestern» – welche Tonart hat 3 Bes (b, es, as)?",
      opt: Array.of("B-Dur", "A-Dur", "Es-Dur", "F-Dur"),
      richtig: 2,
      midis: Array.of(63, 67, 70)
    },
    {
      aktiv: "A",
      frage: "Prüfung 4: Bei Kreuz-Tonarten ist das neue ♯ immer der Leitton (7. Ton). Bei Be-Tonarten ist das neue ♭ immer der ...",
      opt: Array.of("1. Ton (Grundton)", "5. Ton (Quinte)", "Gleitton (4. Ton)", "8. Ton (Oktave)"),
      richtig: 2,
      midis: Array.of(63, 65, 67, 68)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🧭</div><h2>Kompass-Finale gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap35Finale(true)">Quintenzirkel-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap35_4", 200, "Quintenzirkel-Meister:in! 🏆🧭", "Du beherrschst beide Seiten des Quintenzirkels inkl. Leitton & Gleitton!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap35_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Quintenzirkel-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div id="kap35-4-kreis"></div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "♯ = Leitton (7. Ton) · ♭ = Gleitton (4. Ton)"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    zeichneQuintenzirkelSVG("kap35-4-kreis", akt.aktiv);
  };

  window.checkKap35_4 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap35Ton(akt.midis, true);
      idx++;
      render("Kompass-Meistertreffer! 🧭✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
