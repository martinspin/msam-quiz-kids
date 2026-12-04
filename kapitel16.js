// =========================================================
// KAPITEL 16: Relatives Lesen mit Kreuzen (♯), Be (♭) & Auflösungszeichen (♮)
// =========================================================

const KAP16_TONLEITER = Array.of(
  { stamm: "c",  stufe: 0, midi: 60, kreuz: "cis", be: "h"   },
  { stamm: "d",  stufe: 1, midi: 62, kreuz: "dis", be: "des" },
  { stamm: "e",  stufe: 2, midi: 64, kreuz: "f",   be: "es"  },
  { stamm: "f",  stufe: 3, midi: 65, kreuz: "fis", be: "e"   },
  { stamm: "g",  stufe: 4, midi: 67, kreuz: "gis", be: "ges" },
  { stamm: "a",  stufe: 5, midi: 69, kreuz: "ais", be: "as"  },
  { stamm: "h",  stufe: 6, midi: 71, kreuz: "c'",  be: "b"   },
  { stamm: "c'", stufe: 7, midi: 72, kreuz: "cis'", be: "h"  },
  { stamm: "d'", stufe: 8, midi: 74, kreuz: "dis'", be: "des'" }
);

function mischeZufallKap16(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// Kompatible SVG-Klaviatur für Kapitel 16 (alle weissen + schwarzen Tasten anklickbar)
function baueKap16Klaviatur(callbackName, startMarkierung = "") {
  const weisse = Array.of(
    { ton: "c", midi: 60 }, { ton: "d", midi: 62 }, { ton: "e", midi: 64 },
    { ton: "f", midi: 65 }, { ton: "g", midi: 67 }, { ton: "a", midi: 69 },
    { ton: "h", midi: 71 }, { ton: "c'", midi: 72 }, { ton: "d'", midi: 74 }
  );
  const schwarze = Array.of(
    { ton: "cis/des", midi: 61, xIdx: 0 },
    { ton: "dis/es",  midi: 63, xIdx: 1 },
    { ton: "fis/ges", midi: 66, xIdx: 3 },
    { ton: "gis/as",  midi: 68, xIdx: 4 },
    { ton: "ais/b",   midi: 70, xIdx: 5 },
    { ton: "cis'/des'", midi: 73, xIdx: 7 }
  );

  const wBreite = 52, wHoehe = 165, gesamtBreite = weisse.length * wBreite;

  const wSVG = weisse.map((w, i) => {
    const istStart = startMarkierung === w.ton;
    return `
      <rect x="${i * wBreite}" y="0" width="${wBreite}" height="${wHoehe}" rx="0" ry="6"
            fill="${istStart ? "#fef08a" : "#ffffff"}" stroke="#1e293b" stroke-width="2"
            style="cursor:pointer;" onclick="${callbackName}('${w.ton.replace("'", "\\'")}', ${w.midi})" />
      ${istStart ? `<text x="${i * wBreite + wBreite / 2}" y="${wHoehe - 12}" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309" pointer-events="none">${w.ton}</text>` : ""}`;
  }).join("");

  const sSVG = schwarze.map((s) => `
    <rect x="${(s.xIdx + 1) * wBreite - 16}" y="0" width="32" height="102" rx="0" ry="5"
          fill="#0f172a" stroke="#020617" stroke-width="1.5" style="cursor:pointer;"
          onclick="${callbackName}('${s.ton.replace(/'/g, "\\'")}', ${s.midi})" />`).join("");

  return `
    <svg viewBox="0 0 ${gesamtBreite} ${wHoehe}" style="width:100%; max-width:490px; height:auto; display:block; margin:12px auto; border-radius:10px; box-shadow:0 4px 12px rgba(15,23,42,0.12); user-select:none;">
      ${wSVG}
      ${sSVG}
    </svg>`;
}

function zeigeKap16Erklaerung(onWeiter) {
  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>Neu: Das Auflösungszeichen (♮)</span><span>Merkkarte ♮</span></div>
      <h2 style="color:#4338ca; margin:4px 0;">Der Radiergummi für Vorzeichen: ♮</h2>
      <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:10px 0;">
        <img src="natural.svg" alt="Auflösungszeichen" style="height:58px;" />
        <div style="background:#eef2ff; border:2px solid #4f46e5; border-radius:14px; padding:10px 14px; text-align:left; font-size:15px; line-height:1.55; color:#1e1b4b;">
          <div>🧽 <strong>Was macht das ♮?</strong> Es radiert ein <strong>♯</strong> oder <strong>♭</strong> wieder aus – der Ton wird wieder zur ganz normalen <strong>weissen Stammtaste</strong>!</div>
          <div>📏 <strong>Takt-Regel:</strong> Ein ♯ oder ♭ gilt im selben Takt auf derselben Linie/Lücke weiter – bis ein <strong>Taktstrich</strong> oder ein <strong>♮</strong> es stoppt!</div>
          <div>🧭 <strong>Relatives Lesen:</strong> Ohne Notenschlüssel zeigt die <strong>erste Note</strong> den Startnamen. Danach zählst du einfach Schritt für Schritt hoch oder runter!</div>
        </div>
      </div>
      <button type="button" class="btn-primary" style="background:#4f46e5;" id="kap16-ok">Alles klar, starten! 🚀</button>
    </div>`;
  document.getElementById("kap16-ok").onclick = onWeiter;
}

const KAP16_INTROS = {
  1: {
    titel: "16.1 Das Auflösungszeichen (♮) verstehen",
    icon: "🧽",
    farbe: "#4f46e5",
    text: "Das <b>Auflösungszeichen (♮)</b> ist der Radiergummi in den Noten: Es hebt ein <b>♯</b> oder <b>♭</b> sofort wieder auf – der Ton wird wieder zu seiner normalen <b>weissen Stammtaste</b>!",
    merksatz: "💡 <b>Beispiele:</b> Aus <b>fis + ♮</b> wird wieder <b>f</b> • aus <b>b + ♮</b> wird wieder <b>h</b> • aus <b>es + ♮</b> wird wieder <b>e</b>!",
    mitIcon: true
  },
  2: {
    titel: "16.2 Relativ wandern ohne Notenschlüssel",
    icon: "🧭",
    farbe: "#4338ca",
    text: "Hier fehlt der Notenschlüssel absichtlich! Stattdessen zeigt dir die <b>gelbe Startnote</b> ihren Tonnamen – von dort zählst du einfach jede Linie und jeden Zwischenraum <b>Schritt für Schritt</b> hoch oder runter.",
    merksatz: "💡 <b>Zähl-Trick:</b> Jede Stufe nach oben geht einen Tonnamen weiter (<b>c – d – e – f – g – a – h – c'</b>), jede Stufe nach unten einen zurück!",
    mitIcon: false
  },
  3: {
    titel: "16.3 Relativ lesen mit ♯ und ♭",
    icon: "🎼",
    farbe: "#0d9488",
    text: "Jetzt kombinierst du beides in zwei Schritten: Bestimme zuerst ab der <b>gelben Startnote</b> den Stammton der zweiten Note – und wende danach das <b>♯ (-is)</b> oder <b>♭ (-es / b)</b> an!",
    merksatz: "💡 <b>2-Schritt-Formel:</b> 1. Stufen zählen → Stammton finden • 2. Vorzeichen anschauen → <b>♯</b> (höher) oder <b>♭</b> (tiefer)!",
    mitIcon: false
  },
  4: {
    titel: "16.4 Takt-Detektiv (♯, ♭, ♮ &amp; Taktstrich)",
    icon: "🕵️",
    farbe: "#7c3aed",
    text: "Ein <b>♯</b> oder <b>♭</b> gilt im selben Takt auf derselben Linie oder Lücke für alle folgenden Noten weiter – <b>ausser</b> ein <b>Auflösungszeichen (♮)</b> oder ein <b>Taktstrich</b> stoppt es!",
    merksatz: "💡 <b>Detektiv-Check:</b> Steht vor Note 3 ein <b>♮</b> oder ein <b>roter Taktstrich</b>? Dann gilt wieder der normale Stammton!",
    mitIcon: true
  },
  5: {
    titel: "16.5 Relativ lesen &amp; auf dem Klavier spielen",
    icon: "🎹",
    farbe: "#0284c7",
    text: "Spiele <b>6 kurze Notenfolgen</b> der Reihe nach auf der Klaviatur! Die <b>gelbe Taste</b> markiert immer deine Startnote – danach liest du die Schritte, Vorzeichen und Auflösungszeichen selbst ab.",
    merksatz: "💡 <b>Spiel-Tipp:</b> Achte genau auf <b>♮</b> (grün) und <b>Taktstriche</b> – sie verraten dir sofort, ob du zurück auf die weisse Taste musst!",
    mitIcon: false
  },
  6: {
    titel: "16.6 Boss-Challenge: Vorzeichen- &amp; Relativ-Meister",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Kapitel-Finale wartet ein <b>10-Runden-Mix</b> aus Benennen und Klavierspielen – mit <b>♯, ♭, ♮</b>, Taktstrichen und relativem Lesen ohne Schlüssel!",
    merksatz: "💡 <b>Meister-Regel:</b> Immer ruhig in drei Schritten prüfen: <b>Startnote → Stufen zählen → Vorzeichen &amp; Taktstrich checken</b>!",
    mitIcon: true
  }
};

function zeigeKap16Intro(nr, startFn) {
  const info = KAP16_INTROS[nr];
  if (!info) { startFn(); return; }

  const iconHTML = info.mitIcon
    ? `<img src="natural.svg" alt="Auflösungszeichen" style="height:46px; margin:4px auto 10px; display:block;" />`
    : "";

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(16)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        ${iconHTML}
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#eef2ff; border:2px solid #c7d2fe; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e1b4b; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap16-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap16-intro-start").onclick = () => startFn();
}

function starteKap16Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap16Intro(1, starteKap16AufloesungQuiz);
  if (nummer === 2) zeigeKap16Intro(2, starteKap16RelativStamm);
  if (nummer === 3) zeigeKap16Intro(3, starteKap16RelativVorzeichen);
  if (nummer === 4) zeigeKap16Intro(4, starteKap16TaktDetektiv);
  if (nummer === 5) zeigeKap16Intro(5, starteKap16RelativKlavier);
  if (nummer === 6) zeigeKap16Intro(6, starteKap16Boss);
}


// 16.1 Das Auflösungszeichen (♮) verstehen (8 Runden)
function starteKap16AufloesungQuiz() {
  const fragen = mischeZufallKap16(Array.of(
    { f: "Was bewirkt das Auflösungszeichen (♮) vor einer Note?", ok: "stamm", opt: Array.of("stamm|Es hebt ♯ und ♭ auf (wieder Stammton)", "hoch|Es macht den Ton noch höher als ♯", "tief|Es macht den Ton tiefer als ♭") },
    { f: "Aus einem «fis» wird durch ein ♮ wieder welcher Ton?", ok: "f", opt: Array.of("f|f", "fes|fes", "fis|bleibt fis") },
    { f: "Aus einem «b» (H + ♭) wird durch ein ♮ wieder welcher Ton?", ok: "h", opt: Array.of("h|h ", "b|bleibt b", "his|his") },
    { f: "Aus einem «es» wird durch ein ♮ wieder welcher Ton?", ok: "e", opt: Array.of("e|e ", "dis|dis", "es|bleibt es") },
    { f: "Aus einem «cis» wird durch ein ♮ wieder welcher Ton?", ok: "c", opt: Array.of("c|c ", "des|des", "cis|bleibt cis") },
    { f: "Aus einem «as» wird durch ein ♮ wieder welcher Ton?", ok: "a", opt: Array.of("a|a ", "gis|gis", "as|bleibt as") },
    { f: "Wann endet die Wirkung eines ♯ oder ♭ automatisch auch ohne ♮?", ok: "takt", opt: Array.of("takt|Nach dem Taktstrich (im neuen Takt)", "nie|Sie gilt im ganzen Lied für immer") },
    { f: "Auf welcher Tastenfarbe landet ein Ton nach einem ♮ meistens?", ok: "weiss", opt: Array.of("weiss|Auf seiner weissen Stammtaste", "schwarz|Immer auf einer schwarzen Taste") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap16_1", 100, "Auflösungs-Experte! 🧽", "Du weisst genau, wie das ♮ Vorzeichen wieder ausradiert!");
      return;
    }
    const q = fragen.at(idx);
    const btns = mischeZufallKap16(q.opt).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#eef2ff; border-color:#4f46e5; color:#1e1b4b;" onclick="checkKap16_1('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.1 Das Auflösungszeichen (♮)</span><span>${idx + 1} / ${fragen.length}</span></div>
        <img src="natural.svg" alt="Auflösungszeichen" style="height:44px; margin:6px auto;" />
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${q.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:14px auto 0;">${btns}</div>
      </div>`;
  };

  window.checkKap16_1 = (wahl) => {
    if (wahl === fragen.at(idx).ok) { klavierAudio.spieleMidi(67, 0.35); idx++; render(""); }
    else { klavierAudio.spieleQuietsch(); render("Nicht ganz – denk an den Radiergummi für Vorzeichen!"); }
  };
  render();
}

// 16.2 Relativ wandern ohne Notenschlüssel (Stammtöne, 10 Runden)
function starteKap16RelativStamm() {
  const runden = mischeZufallKap16(Array.of(
    { startName: "d", startStufe: 1, zielStufe: 2, ok: "e",  opt: Array.of("e", "c", "f", "g") },
    { startName: "g", startStufe: 4, zielStufe: 6, ok: "h",  opt: Array.of("h", "a", "f", "e") },
    { startName: "f", startStufe: 3, zielStufe: 1, ok: "d",  opt: Array.of("d", "e", "g", "c") },
    { startName: "a", startStufe: 5, zielStufe: 4, ok: "g",  opt: Array.of("g", "h", "f", "e") },
    { startName: "c", startStufe: 0, zielStufe: 3, ok: "f",  opt: Array.of("f", "e", "g", "d") },
    { startName: "h", startStufe: 6, zielStufe: 7, ok: "c'", opt: Array.of("c'", "a", "d'", "g") },
    { startName: "e", startStufe: 2, zielStufe: 5, ok: "a",  opt: Array.of("a", "g", "h", "d") },
    { startName: "g", startStufe: 4, zielStufe: 2, ok: "e",  opt: Array.of("e", "f", "d", "a") },
    { startName: "d", startStufe: 1, zielStufe: 4, ok: "g",  opt: Array.of("g", "f", "a", "e") },
    { startName: "a", startStufe: 5, zielStufe: 8, ok: "d'", opt: Array.of("d'", "c'", "h", "g") }
  ));
  let idx = 0;

  const render = (hinweis = "Kein Notenschlüssel! Die erste Note zeigt dir den Startnamen – wie heisst die zweite Note?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap16_2", 120, "Relativ-Wanderer! 🧭", "Du liest Linien und Zwischenräume auch komplett ohne Notenschlüssel sicher!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap16(r.opt).map((o) =>
      `<button type="button" class="answer-btn" style="background:#eef2ff; border-color:#4f46e5; color:#1e1b4b; font-size:22px;" onclick="checkKap16_2('${o.replace("'", "\\'")}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.2 Relativ wandern ohne Schlüssel</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap16-2-noten" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap16-2-noten", {
      schluessel: "ohne",
      noten: Array.of(
        { stufe: r.startStufe, farbe: "#f59e0b", label: r.startName },
        { stufe: r.zielStufe,  farbe: "#4f46e5", label: "?" }
      )
    });
  };

  window.checkKap16_2 = (wahl) => {
    const r = runden.at(idx);
    const tonObj = KAP16_TONLEITER.find((t) => t.stamm === r.ok);
    if (wahl === r.ok) {
      if (tonObj) klavierAudio.spieleMidi(tonObj.midi, 0.45);
      idx++;
      render("Schritt für Schritt richtig gezählt! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render(`Zähle von «${r.startName}» aus jede Linie und jeden Zwischenraum mit!`);
    }
  };
  render();
}

// 16.3 Relativ lesen mit ♯ und ♭ (10 Runden)
function starteKap16RelativVorzeichen() {
  const runden = mischeZufallKap16(Array.of(
    { startName: "d", startStufe: 1, zielStufe: 3, vz: "kreuz", ok: "fis", midi: 66, opt: Array.of("fis", "f", "ges", "gis") },
    { startName: "g", startStufe: 4, zielStufe: 2, vz: "be",    ok: "es",  midi: 63, opt: Array.of("es", "e", "dis", "des") },
    { startName: "g", startStufe: 4, zielStufe: 6, vz: "be",    ok: "b",   midi: 70, opt: Array.of("b", "h", "hes", "as") },
    { startName: "a", startStufe: 5, zielStufe: 7, vz: "kreuz", ok: "cis'",midi: 73, opt: Array.of("cis'", "c'", "des'", "dis'") },
    { startName: "f", startStufe: 3, zielStufe: 5, vz: "be",    ok: "as",  midi: 68, opt: Array.of("as", "a", "gis", "ges") },
    { startName: "e", startStufe: 2, zielStufe: 4, vz: "kreuz", ok: "gis", midi: 68, opt: Array.of("gis", "g", "as", "fis") },
    { startName: "f", startStufe: 3, zielStufe: 1, vz: "be",    ok: "des", midi: 61, opt: Array.of("des", "d", "cis", "es") },
    { startName: "c", startStufe: 0, zielStufe: 1, vz: "kreuz", ok: "dis", midi: 63, opt: Array.of("dis", "d", "es", "cis") },
    { startName: "h", startStufe: 6, zielStufe: 4, vz: "be",    ok: "ges", midi: 66, opt: Array.of("ges", "g", "fis", "as") },
    { startName: "d", startStufe: 1, zielStufe: 5, vz: "kreuz", ok: "ais", midi: 70, opt: Array.of("ais", "a", "b", "gis") }
  ));
  let idx = 0;

  const render = (hinweis = "Bestimme erst den Stammton ab der Startnote und wende dann das ♯ oder ♭ an!") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap16_3", 150, "Vorzeichen-Leser! 🎼", "Du kombinierst relatives Notenlesen souverän mit ♯ und ♭!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap16(r.opt).map((o) =>
      `<button type="button" class="answer-btn" style="background:#f0fdfa; border-color:#0d9488; color:#134e4a; font-size:21px;" onclick="checkKap16_3('${o.replace("'", "\\'")}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.3 Relativ lesen mit ♯ und ♭</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap16-3-noten" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap16-3-noten", {
      schluessel: "ohne",
      noten: Array.of(
        { stufe: r.startStufe, farbe: "#f59e0b", label: r.startName },
        { stufe: r.zielStufe,  farbe: "#0d9488", label: "?", kreuz: r.vz === "kreuz", be: r.vz === "be" }
      )
    });
  };

  window.checkKap16_3 = (wahl) => {
    const r = runden.at(idx);
    if (wahl === r.ok) {
      klavierAudio.spieleMidi(r.midi, 0.5);
      idx++;
      render("Perfekt kombiniert! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render(`Tipp: Zähle zuerst ab «${r.startName}» den Stammton und schau dann, ob ein ♯ (-is) oder ♭ (-es/b) davorsteht!`);
    }
  };
  render();
}
// 16.4 Takt-Detektiv: Gilt ♯/♭ noch oder löst ♮ / Taktstrich auf? (8 Runden)
function starteKap16TaktDetektiv() {
  const runden = mischeZufallKap16(Array.of(
    {
      frage: "Note 2 ist «fis». Note 3 steht im selben Takt auf derselben Linie ohne Zeichen. Wie heisst Note 3?",
      noten: Array.of({ stufe: 1, farbe: "#f59e0b", label: "d" }, { stufe: 3, farbe: "#0284c7", label: "fis", kreuz: true }, { stufe: 3, farbe: "#4f46e5", label: "?" }),
      taktNach: null, ok: "fis", midi: 66, opt: Array.of("fis", "f", "fes", "g")
    },
    {
      frage: "Note 2 ist «fis», aber vor Note 3 steht ein ♮! Wie heisst Note 3 jetzt?",
      noten: Array.of({ stufe: 1, farbe: "#f59e0b", label: "d" }, { stufe: 3, farbe: "#0284c7", label: "fis", kreuz: true }, { stufe: 3, farbe: "#059669", label: "?", aufloesung: true }),
      taktNach: null, ok: "f", midi: 65, opt: Array.of("f", "fis", "e", "ges")
    },
    {
      frage: "Note 2 ist «b». Vor Note 3 steht ein ♮! Welcher Stammton erklingt jetzt?",
      noten: Array.of({ stufe: 4, farbe: "#f59e0b", label: "g" }, { stufe: 6, farbe: "#db2777", label: "b", be: true }, { stufe: 6, farbe: "#059669", label: "?", aufloesung: true }),
      taktNach: null, ok: "h", midi: 71, opt: Array.of("h", "b", "a", "c'")
    },
    {
      frage: "Note 2 ist «es». Note 3 steht im selben Takt ohne Zeichen auf derselben Linie. Wie heisst Note 3?",
      noten: Array.of({ stufe: 4, farbe: "#f59e0b", label: "g" }, { stufe: 2, farbe: "#0d9488", label: "es", be: true }, { stufe: 2, farbe: "#4f46e5", label: "?" }),
      taktNach: null, ok: "es", midi: 63, opt: Array.of("es", "e", "d", "dis")
    },
    {
      frage: "Achtung, ein roter Taktstrich trennt Note 2 (fis) und Note 3! Wie heisst Note 3 im neuen Takt?",
      noten: Array.of({ stufe: 1, farbe: "#f59e0b", label: "d" }, { stufe: 3, farbe: "#0284c7", label: "fis", kreuz: true }, { stufe: 3, farbe: "#4f46e5", label: "?" }),
      taktNach: 1, ok: "f", midi: 65, opt: Array.of("f", "fis", "g", "e")
    },
    {
      frage: "Ein Taktstrich trennt Note 2 (b) und Note 3! Gilt das ♭ im neuen Takt noch?",
      noten: Array.of({ stufe: 4, farbe: "#f59e0b", label: "g" }, { stufe: 6, farbe: "#db2777", label: "b", be: true }, { stufe: 6, farbe: "#4f46e5", label: "?" }),
      taktNach: 1, ok: "h", midi: 71, opt: Array.of("h", "b", "a", "c'")
    },
    {
      frage: "Note 2 ist «gis». Vor Note 3 steht das Auflösungszeichen (♮). Wie heisst Note 3?",
      noten: Array.of({ stufe: 3, farbe: "#f59e0b", label: "f" }, { stufe: 4, farbe: "#7c3aed", label: "gis", kreuz: true }, { stufe: 4, farbe: "#059669", label: "?", aufloesung: true }),
      taktNach: null, ok: "g", midi: 67, opt: Array.of("g", "gis", "as", "a")
    },
    {
      frage: "Note 2 ist «des». Note 3 liegt im selben Takt auf derselben Stufe ohne Zeichen. Wie heisst Note 3?",
      noten: Array.of({ stufe: 3, farbe: "#f59e0b", label: "f" }, { stufe: 1, farbe: "#0d9488", label: "des", be: true }, { stufe: 1, farbe: "#4f46e5", label: "?" }),
      taktNach: null, ok: "des", midi: 61, opt: Array.of("des", "d", "c", "es")
    }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap16_4", 170, "Takt-Detektiv! 🕵️", "Taktstrich, ♮ und weiterwirkende Vorzeichen durchschaust du sofort!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap16(r.opt).map((o) =>
      `<button type="button" class="answer-btn" style="background:#eef2ff; border-color:#4f46e5; color:#1e1b4b; font-size:21px;" onclick="checkKap16_4('${o.replace("'", "\\'")}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.4 Takt-Detektiv (♯, ♭, ♮ &amp; Taktstrich)</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap16-4-noten" style="margin:10px 0;"></div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${r.frage}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">${btns}</div>
      </div>`;

    renderNotenSystem("kap16-4-noten", {
      schluessel: "ohne",
      noten: r.noten,
      taktstrichNach: r.taktNach
    });
  };

  window.checkKap16_4 = (wahl) => {
    const r = runden.at(idx);
    if (wahl === r.ok) {
      klavierAudio.spieleMidi(r.midi, 0.5);
      idx++;
      render("");
    } else {
      klavierAudio.spieleQuietsch();
      render("Schau genau: Gibt es ein ♮ oder einen roten Taktstrich vor Note 3 – oder gilt das Vorzeichen noch?");
    }
  };
  render();
}

// 16.5 Relativ lesen & direkt auf dem Klavier spielen (6 kurze Melodien)
function starteKap16RelativKlavier() {
  const folgen = Array.of(
    {
      titel: "1. D-Dur-Start (d – e – fis – g)",
      startTon: "d",
      noten: Array.of(
        { stufe: 1, farbe: "#f59e0b", label: "d" },
        { stufe: 2, farbe: "#4f46e5" },
        { stufe: 3, farbe: "#0284c7", kreuz: true },
        { stufe: 4, farbe: "#4f46e5" }
      ),
      midis: Array.of(62, 64, 66, 67),
      namen: Array.of("d", "e", "fis", "g")
    },
    {
      titel: "2. Kreuz & Auflösung (d – fis – f – e)",
      startTon: "d",
      noten: Array.of(
        { stufe: 1, farbe: "#f59e0b", label: "d" },
        { stufe: 3, farbe: "#0284c7", kreuz: true },
        { stufe: 3, farbe: "#059669", aufloesung: true },
        { stufe: 2, farbe: "#4f46e5" }
      ),
      midis: Array.of(62, 66, 65, 64),
      namen: Array.of("d", "fis", "f", "e")
    },
    {
      titel: "3. Be & Auflösung (g – b – h – c')",
      startTon: "g",
      noten: Array.of(
        { stufe: 4, farbe: "#f59e0b", label: "g" },
        { stufe: 6, farbe: "#db2777", be: true },
        { stufe: 6, farbe: "#059669", aufloesung: true },
        { stufe: 7, farbe: "#4f46e5" }
      ),
      midis: Array.of(67, 70, 71, 72),
      namen: Array.of("g", "b", "h", "c'")
    },
    {
      titel: "4. Takt-Regel testen (g – es – es – d)",
      startTon: "g",
      noten: Array.of(
        { stufe: 4, farbe: "#f59e0b", label: "g" },
        { stufe: 2, farbe: "#0d9488", be: true },
        { stufe: 2, farbe: "#0d9488" },
        { stufe: 1, farbe: "#4f46e5" }
      ),
      midis: Array.of(67, 63, 63, 62),
      namen: Array.of("g", "es", "es", "d")
    },
    {
      titel: "5. Nach dem Taktstrich (d – fis | f – d)",
      startTon: "d",
      taktNach: 1,
      noten: Array.of(
        { stufe: 1, farbe: "#f59e0b", label: "d" },
        { stufe: 3, farbe: "#0284c7", kreuz: true },
        { stufe: 3, farbe: "#4f46e5" },
        { stufe: 1, farbe: "#4f46e5" }
      ),
      midis: Array.of(62, 66, 65, 62),
      namen: Array.of("d", "fis", "f", "d")
    },
    {
      titel: "6. Grosses Finale (f – as – a – c')",
      startTon: "f",
      noten: Array.of(
        { stufe: 3, farbe: "#f59e0b", label: "f" },
        { stufe: 5, farbe: "#db2777", be: true },
        { stufe: 5, farbe: "#059669", aufloesung: true },
        { stufe: 7, farbe: "#4f46e5" }
      ),
      midis: Array.of(65, 68, 69, 72),
      namen: Array.of("f", "as", "a", "c'")
    }
  );
  let fIdx = 0, schritt = 0;

  const render = (hinweis = "Spiele die Notenfolge der Reihe nach auf dem Klavier (die gelbe Taste ist deine Startnote)!") => {
    if (fIdx >= folgen.length) {
      abschliessenSpiel("kap16_5", 190, "Relativ-Pianist! 🎹", "Du liest Vorzeichen und Auflösungszeichen ohne Schlüssel direkt vom Blatt auf die Tasten!");
      return;
    }
    const f = folgen.at(fIdx);
    const fortschritt = f.namen.map((n, i) =>
      i < schritt
        ? `<span style="background:#dcfce7; color:#15803d; padding:4px 10px; border-radius:8px; font-weight:900;">${n} ✓</span>`
        : `<span style="background:#f1f5f9; color:#64748b; padding:4px 10px; border-radius:8px; font-weight:800;">${i === 0 ? n : "?"}</span>`
    ).join(" ");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.5 Relativ lesen &amp; spielen</span><span>${fIdx + 1} / ${folgen.length}</span></div>
        <h3 style="margin:4px 0; color:#4338ca;">${f.titel}</h3>
        <div id="kap16-5-noten" style="margin:8px 0;"></div>
        <div style="margin:6px 0; font-size:15px;">${fortschritt}</div>
        <p class="quiz-hint">${hinweis}</p>
        ${baueKap16Klaviatur("checkKap16_5Taste", f.startTon)}
      </div>`;

    renderNotenSystem("kap16-5-noten", {
      schluessel: "ohne",
      noten: f.noten,
      taktstrichNach: typeof f.taktNach === "number" ? f.taktNach : null
    });
  };

  window.checkKap16_5Taste = (tonLabel, midi) => {
    const f = folgen.at(fIdx);
    const zielMidi = f.midis.at(schritt);
    const zielName = f.namen.at(schritt);
    if (midi === zielMidi) {
      klavierAudio.spieleMidi(midi, 0.5);
      schritt++;
      if (schritt >= f.midis.length) {
        fIdx++;
        schritt = 0;
        render("Super gespielt! Weiter zur nächsten Melodie! 🎉");
      } else {
        render(`Richtig (${zielName})! Jetzt Note ${schritt + 1} antippen!`);
      }
    } else {
      klavierAudio.spieleQuietsch();
      render(`Das war ${tonLabel}. Gesucht ist Note ${schritt + 1} (${zielName})!`);
    }
  };
  render();
}
// 16.6 Boss-Challenge: Vorzeichen- & Relativ-Meister (10 gemischte Profi-Runden)
function starteKap16Boss() {
  const aufgaben = mischeZufallKap16(Array.of(
    {
      typ: "noten",
      frage: "Boss-Check 1: Kein Notenschlüssel! Wie heisst die zweite Note?",
      noten: Array.of({ stufe: 1, farbe: "#f59e0b", label: "d" }, { stufe: 3, farbe: "#0284c7", label: "?", kreuz: true }),
      taktNach: null, ok: "fis", midi: 66, opt: Array.of("fis", "f", "ges", "gis")
    },
    {
      typ: "noten",
      frage: "Boss-Check 2: Startnote ist g. Welcher Ton steht rechts mit ♭?",
      noten: Array.of({ stufe: 4, farbe: "#f59e0b", label: "g" }, { stufe: 6, farbe: "#db2777", label: "?", be: true }),
      taktNach: null, ok: "b", midi: 70, opt: Array.of("b", "h", "hes", "as")
    },
    {
      typ: "noten",
      frage: "Boss-Check 3: Vor Note 3 steht ein ♮! Wie heisst Note 3 jetzt?",
      noten: Array.of(
        { stufe: 1, farbe: "#f59e0b", label: "d" },
        { stufe: 3, farbe: "#0284c7", label: "fis", kreuz: true },
        { stufe: 3, farbe: "#059669", label: "?", aufloesung: true }
      ),
      taktNach: null, ok: "f", midi: 65, opt: Array.of("f", "fis", "e", "ges")
    },
    {
      typ: "noten",
      frage: "Boss-Check 4: Im selben Takt ohne neues Zeichen – wie heisst Note 3?",
      noten: Array.of(
        { stufe: 4, farbe: "#f59e0b", label: "g" },
        { stufe: 2, farbe: "#0d9488", label: "es", be: true },
        { stufe: 2, farbe: "#4f46e5", label: "?" }
      ),
      taktNach: null, ok: "es", midi: 63, opt: Array.of("es", "e", "d", "dis")
    },
    {
      typ: "noten",
      frage: "Boss-Check 5: Roter Taktstrich! Wie heisst Note 3 im neuen Takt?",
      noten: Array.of(
        { stufe: 4, farbe: "#f59e0b", label: "g" },
        { stufe: 6, farbe: "#db2777", label: "b", be: true },
        { stufe: 6, farbe: "#4f46e5", label: "?" }
      ),
      taktNach: 1, ok: "h", midi: 71, opt: Array.of("h", "b", "a", "c'")
    },
    {
      typ: "taste",
      frage: "🎹 Tasten-Sprint: Start ist d (gelb). Tippe «fis» auf dem Klavier an!",
      startTon: "d",
      noten: Array.of({ stufe: 1, farbe: "#f59e0b", label: "d" }, { stufe: 3, farbe: "#0284c7", label: "?", kreuz: true }),
      taktNach: null, zielMidi: 66, zielName: "fis"
    },
    {
      typ: "taste",
      frage: "🎹 Tasten-Sprint: Start ist g (gelb). Tippe «b» auf dem Klavier an!",
      startTon: "g",
      noten: Array.of({ stufe: 4, farbe: "#f59e0b", label: "g" }, { stufe: 6, farbe: "#db2777", label: "?", be: true }),
      taktNach: null, zielMidi: 70, zielName: "b"
    },
    {
      typ: "taste",
      frage: "🎹 Tasten-Sprint: Start ist f (gelb). Note 2 ist «as», Note 3 hat ein ♮ – tippe Note 3 an!",
      startTon: "f",
      noten: Array.of(
        { stufe: 3, farbe: "#f59e0b", label: "f" },
        { stufe: 5, farbe: "#db2777", label: "as", be: true },
        { stufe: 5, farbe: "#059669", label: "?", aufloesung: true }
      ),
      taktNach: null, zielMidi: 69, zielName: "a"
    },
    {
      typ: "taste",
      frage: "🎹 Tasten-Sprint: Start ist e (gelb). Tippe «gis» auf dem Klavier an!",
      startTon: "e",
      noten: Array.of({ stufe: 2, farbe: "#f59e0b", label: "e" }, { stufe: 4, farbe: "#7c3aed", label: "?", kreuz: true }),
      taktNach: null, zielMidi: 68, zielName: "gis"
    },
    {
      typ: "taste",
      frage: "🏆 Boss-Finale: Start ist f (gelb). Tippe «des» auf dem Klavier an!",
      startTon: "f",
      noten: Array.of({ stufe: 3, farbe: "#f59e0b", label: "f" }, { stufe: 1, farbe: "#0d9488", label: "?", be: true }),
      taktNach: null, zielMidi: 61, zielName: "des"
    }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap16_6", 230, "Vorzeichen- & Relativ-Grossmeister! 🏆", "Stufe 3 gemeistert: Du liest ♯, ♭, ♮ und relative Noten wie ein echter Profi!");
      return;
    }
    const akt = aufgaben.at(idx);

    const eingabeHTML = akt.typ === "noten"
      ? `<div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">` +
        mischeZufallKap16(akt.opt).map((o) =>
          `<button type="button" class="answer-btn" style="background:#eef2ff; border-color:#4f46e5; color:#1e1b4b; font-size:21px;" onclick="checkKap16BossText('${o.replace("'", "\\'")}')">${o}</button>`
        ).join("") + `</div>`
      : baueKap16Klaviatur("checkKap16BossTaste", akt.startTon);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>16.6 Boss-Challenge: Vorzeichen- &amp; Relativ-Meister</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap16-boss-noten" style="margin:10px 0;"></div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${akt.frage}</p>
        ${eingabeHTML}
      </div>`;

    renderNotenSystem("kap16-boss-noten", {
      schluessel: "ohne",
      noten: akt.noten,
      taktstrichNach: akt.taktNach
    });
  };

  window.checkKap16BossText = (wahl) => {
    const akt = aufgaben.at(idx);
    if (wahl === akt.ok) {
      klavierAudio.spieleMidi(akt.midi, 0.5);
      idx++;
      render("");
    } else {
      klavierAudio.spieleQuietsch();
      render("Fast! Prüfe Startnote, Vorzeichen (♯/♭/♮) und einen möglichen Taktstrich noch einmal!");
    }
  };

  window.checkKap16BossTaste = (tonLabel, midi) => {
    const akt = aufgaben.at(idx);
    if (midi === akt.zielMidi) {
      klavierAudio.spieleMidi(midi, 0.5);
      idx++;
      render("");
    } else {
      klavierAudio.spieleQuietsch();
      render(`Das war ${tonLabel}. Gesucht war «${akt.zielName}»!`);
    }
  };
  render();
}
