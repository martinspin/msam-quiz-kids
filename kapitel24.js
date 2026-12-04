// =========================================================
// KAPITEL 24: Stufe-4-Abschluss-Abenteuer (Großes Finale!)
// Nutzt renderNotenSystem() aus noten-renderer.js (bis g'')
// =========================================================

function mischeZufallKap24(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function spieleKap24Toene(midiListe, abstandMs = 460, dauerSek = 0.55) {
  if (typeof stopAlleToene === "function") stopAlleToene();
  const pegel = typeof AUDIO_PEGEL !== "undefined" ? AUDIO_PEGEL.klavier : 0.95;
  midiListe.forEach((m, idx) => {
    setTimeout(() => {
      if (typeof spieleMidi === "function") spieleMidi(m, dauerSek, pegel);
    }, idx * abstandMs);
  });
}

function zeichneKap24System(containerId, cfg) {
  if (typeof renderNotenSystem !== "function") return;
  const aufbereitet = (cfg.noten || Array.of()).map((n) => ({
    stufe: n.stufe,
    farbe: n.farbe || "#0f172a",
    label: n.label || "",
    kreuz: Boolean(n.kreuz),
    be: Boolean(n.be),
    mitHals: n.mitHals !== false
  }));
  renderNotenSystem(containerId, {
    schluessel: "violin",
    tonart: cfg.tonart || "",
    noten: aufbereitet,
    artikulation: cfg.artikulation || "",
    zeigeSpickzettel: Boolean(cfg.spickzettel)
  });
}

function zeichneKap24RhythmusSVG(symbole, takt = "") {
  const breite = Math.max(460, 90 + symbole.length * 105);
  let inner = "";
  if (takt) {
    const [z, n] = takt.split("/");
    inner += `<text x="26" y="42" font-size="22" font-weight="900" fill="#0e7490">${z}</text>`;
    inner += `<text x="26" y="66" font-size="22" font-weight="900" fill="#0e7490">${n}</text>`;
  }

  const kopf = (cx, cy = 62) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="6.2" transform="rotate(-18 ${cx} ${cy})" fill="#0f172a" />` +
    `<line x1="${cx + 7.5}" y1="${cy}" x2="${cx + 7.5}" y2="22" stroke="#0f172a" stroke-width="2.6" />`;

  symbole.forEach((s, idx) => {
    const x = (takt ? 78 : 42) + idx * 105;
    if (s === "taktstrich") {
      inner += `<line x1="${x + 28}" y1="16" x2="${x + 28}" y2="74" stroke="#dc2626" stroke-width="3.5" />`;
    } else if (s === "da") {
      inner += kopf(x + 28);
    } else if (s === "bonbon") {
      inner += kopf(x + 28, 62).replace('fill="#0f172a"', 'fill="#fff" stroke="#0f172a" stroke-width="2.6"');
    } else if (s === "loli") {
      inner += kopf(x + 12) + kopf(x + 48);
      inner += `<line x1="${x + 19.5}" y1="22" x2="${x + 55.5}" y2="22" stroke="#0f172a" stroke-width="4.5" />`;
    } else if (s === "schoko") {
      const xs = Array.of(x, x + 22, x + 44, x + 66);
      xs.forEach((px) => { inner += kopf(px); });
      inner += `<line x1="${x + 7.5}" y1="22" x2="${x + 73.5}" y2="22" stroke="#0f172a" stroke-width="4.5" />`;
      inner += `<line x1="${x + 7.5}" y1="30" x2="${x + 73.5}" y2="30" stroke="#0f172a" stroke-width="4.5" />`;
    } else if (s === "nuss") {
      const xs = Array.of(x + 4, x + 36, x + 60);
      xs.forEach((px) => { inner += kopf(px); });
      inner += `<line x1="${x + 11.5}" y1="22" x2="${x + 67.5}" y2="22" stroke="#0f172a" stroke-width="4.5" />`;
      inner += `<line x1="${x + 43.5}" y1="30" x2="${x + 67.5}" y2="30" stroke="#0f172a" stroke-width="4.5" />`;
    } else if (s === "marzi") {
      const xs = Array.of(x + 4, x + 28, x + 52);
      xs.forEach((px) => { inner += kopf(px); });
      inner += `<line x1="${x + 11.5}" y1="22" x2="${x + 59.5}" y2="22" stroke="#0f172a" stroke-width="4.5" />`;
      inner += `<line x1="${x + 11.5}" y1="30" x2="${x + 35.5}" y2="30" stroke="#0f172a" stroke-width="4.5" />`;
    } else if (s === "praline") {
      const xs = Array.of(x + 4, x + 28, x + 60);
      xs.forEach((px) => { inner += kopf(px); });
      inner += `<line x1="${x + 11.5}" y1="22" x2="${x + 67.5}" y2="22" stroke="#0f172a" stroke-width="4.5" />`;
      inner += `<line x1="${x + 11.5}" y1="30" x2="${x + 23.5}" y2="30" stroke="#0f172a" stroke-width="4.5" />`;
      inner += `<line x1="${x + 55.5}" y1="30" x2="${x + 67.5}" y2="30" stroke="#0f172a" stroke-width="4.5" />`;
    }
  });

  return `<svg viewBox="0 0 ${breite} 86" style="width:100%; max-height:92px; height:auto; display:block; margin:0 auto;">${inner}</svg>`;
}
const KAP24_INTROS = {
  1: {
    titel: "24.1 Wellen-Sprint: Artikulation &amp; hoher Violinschlüssel 🌊",
    icon: "🌊",
    farbe: "#0891b2",
    text: "Erster Sprint im Stufe-4-Finale! Du prüfst die hohen Töne über dem Notensystem (<b>e’’, f’’, g’’</b>) und die drei Spielweisen <b>staccato</b> (Punkt), <b>legato</b> (Bindebogen) und <b>tenuto</b> (Querstrich).",
    merksatz: "💡 <b>Spickzettel:</b> <b>g’’</b> sitzt direkt über der 5. Linie • <b>Punkt</b> = kurz hüpfen • <b>Bogen</b> = weich verbinden • <b>Strich</b> = breit aushalten!",
    noten: Array.of({ stufe: 7, label: "e''" }, { stufe: 8, label: "f''" }, { stufe: 9, label: "g''" }),
    artikulation: "legato",
    midi: Array.of(76, 77, 79)
  },
  2: {
    titel: "24.2 Tonleiter-Riff: C-Dur &amp; G-Dur im Turbo 🎸",
    icon: "🎸",
    farbe: "#16a34a",
    text: "Jetzt wird es harmonisch: Wiederhole den Bauplan jeder Dur-Tonleiter (<b>Halbtonschritte bei 3–4 &amp; 7–8</b>), den Leitton <b>fis’’ (♯)</b> in G-Dur sowie die Dreiklänge <b>c’–e’–g’</b> und <b>g’–h’–d’’</b>!",
    merksatz: "💡 <b>Dur-Formel:</b> Zwei gleiche <b>Tetrachorde (G–G–H)</b> + Ganzton-Brücke • G-Dur braucht <b>1 ♯ (fis)</b>!",
    noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 0, label: "e'" }, { stufe: 2, label: "g'" }, { stufe: 5, label: "c''" }),
    midi: Array.of(60, 64, 67, 72)
  },
  3: {
    titel: "24.3 Sonar-Radar: Intervalle hören 📡",
    icon: "📡",
    farbe: "#4f46e5",
    text: "Spitze deine Ohren! Das Unterwasser-Sonar sendet <b>5 verschiedene Intervalle</b> von der engen <b>Sekunde (2)</b> über <b>Terz (3)</b>, <b>Quarte (4)</b> und <b>Quinte (5)</b> bis zur grossen <b>Oktave (8)</b>.",
    merksatz: "💡 <b>Hör-Kompass:</b> <b>Terz</b> = Kuckuck • <b>Quarte</b> = Tatütata • <b>Quinte</b> = Star Wars / Funkel-Stern • <b>Oktave</b> = gleicher Tonname tief &amp; hoch!",
    noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 2, label: "g'" }),
    midi: Array.of(60, 67)
  },
  4: {
    titel: "24.4 Konditorei-Express: Sechzehntel &amp; Auftakt 🍫",
    icon: "🍫",
    farbe: "#0e7490",
    text: "Rhythmus-Check im Konditorei-Express! Erkenne <b>Scho-ko-la-de</b>, <b>Nuss-gip-fel</b>, <b>Mar-zi-pan</b> und <b>Pra-li-ne</b> – und berechne den fehlenden Schlusstakt zur <b>Auftakt-Regel</b>!",
    merksatz: "💡 <b>Goldene Auftakt-Regel:</b> <b>Auftakt + Schlusstakt = immer genau 1 vollständiger Takt!</b>",
    symbole: Array.of("schoko", "nuss", "marzi", "praline"),
    takt: "4/4"
  },
  5: {
    titel: "24.5 Delfin-Slalom: Alles querbeet 🐬",
    icon: "🐬",
    farbe: "#0d9488",
    text: "Im <b>Delfin-Slalom</b> wechseln die Disziplinen an jedem Tor: Artikulation, hoher Violinschlüssel, Dur-Vorzeichen, Intervalle, Sechzehntel und Auftakt!",
    merksatz: "💡 <b>Slalom-Taktik:</b> Lies oben im Kopf zuerst die <b>Kategorie</b> – dann weisst du sofort, welche Regel gefragt ist!",
    noten: Array.of({ stufe: 5, label: "c''" }, { stufe: 7, label: "e''" }, { stufe: 9, label: "g''" }),
    midi: Array.of(72, 76, 79)
  },
  6: {
    titel: "24.6 Finale: Die grosse Stufe-4-Meisterprüfung 🏆",
    icon: "🏆",
    farbe: "#ca8a04",
    text: "Jetzt geht es um das grosse <b>Stufe-4-Diplom</b>! In <b>8 Prüfungsstationen</b> zeigst du alles, was du in den Kapiteln 19 bis 23 gelernt hast.",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Lass dir alle Klangbeispiele ruhig vorspielen und lies jede Frage bis zum Schluss!",
    noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 0, label: "e'" }, { stufe: 2, label: "g'" }, { stufe: 5, label: "c''" }),
    midi: Array.of(60, 64, 67, 72)
  }
};

function zeigeKap24Intro(nr, startFn) {
  const info = KAP24_INTROS[nr];
  if (!info) { startFn(); return; }

  const visuell = info.noten
    ? `<div id="kap24-intro-noten" style="margin:6px 0;"></div>`
    : `<div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${zeichneKap24RhythmusSVG(info.symbole, info.takt || "")}</div>`;

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(24)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        ${visuell}
        ${info.midi ? `<div style="margin:6px 0 12px;"><button type="button" class="btn-ghost" id="btn-kap24-intro-hoeren">🔊 Beispiel anhören</button></div>` : ""}
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap24-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (info.noten) zeichneKap24System("kap24-intro-noten", { noten: info.noten, artikulation: info.artikulation });
  if (info.midi) document.getElementById("btn-kap24-intro-hoeren").onclick = () => spieleKap24Toene(info.midi, 420, 0.55);
  document.getElementById("btn-kap24-intro-start").onclick = () => startFn();
}

function starteKap24Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (typeof band23 !== "undefined") band23.stop();
  if (typeof stopAlleToene === "function") stopAlleToene();
  if (nummer === 1) starteKap24WellenSprint();
  if (nummer === 2) starteKap24TonleiterRiff();
  if (nummer === 3) starteKap24SonarRadar();
  if (nummer === 4) starteKap24KonditoreiExpress();
  if (nummer === 5) starteKap24DelfinSlalom();
  if (nummer === 6) starteKap24Meisterpruefung();
}
// =========================================================
// 24.1 Wellen-Sprint: Artikulation & hoher Violinschlüssel (bis g'')
// =========================================================
function starteKap24WellenSprint(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(1, () => starteKap24WellenSprint(true)); return; }

  const aufgaben = Array.of(
    {
      noten: Array.of({ stufe: 7, farbe: "#0284c7" }),
      midi: Array.of(76),
      frage: "Welcher hohe Ton liegt im obersten Zwischenraum (zwischen 4. und 5. Linie)?",
      ok: "e2",
      opts: Array.of("e2|e'' (e2)", "f2|f'' (f2)", "d2|d'' (d2)")
    },
    {
      noten: Array.of({ stufe: 8, farbe: "#7c3aed" }),
      midi: Array.of(77),
      frage: "Welcher hohe Ton sitzt direkt AUF der obersten (5.) Notenlinie?",
      ok: "f2",
      opts: Array.of("f2|f'' (f2)", "g2|g'' (g2)", "e2|e'' (e2)")
    },
    {
      noten: Array.of({ stufe: 9, farbe: "#be123c" }),
      midi: Array.of(79),
      frage: "Welcher hohe Ton liegt direkt ÜBER der obersten Notenlinie?",
      ok: "g2",
      opts: Array.of("g2|g'' (g2)", "f2|f'' (f2)", "d2|d'' (d2)")
    },
    {
      noten: Array.of({ stufe: 5, farbe: "#0f172a" }, { stufe: 7, farbe: "#0f172a" }, { stufe: 9, farbe: "#0f172a" }),
      artikulation: "staccato",
      midi: Array.of(72, 76, 79),
      frage: "Was bedeuten die roten Punkte direkt über oder unter den Notenköpfen?",
      ok: "staccato",
      opts: Array.of("staccato|Staccato (kurz & hüpfend abgesetzt)", "legato|Legato (weich gebunden)", "tenuto|Tenuto (breit ausgehalten)")
    },
    {
      noten: Array.of({ stufe: 7, farbe: "#0f172a" }, { stufe: 8, farbe: "#0f172a" }, { stufe: 9, farbe: "#0f172a" }),
      artikulation: "legato",
      midi: Array.of(76, 77, 79),
      frage: "Was verlangt der große blaue Bindebogen über oder unter verschiedenen Tönen?",
      ok: "legato",
      opts: Array.of("legato|Legato (lückenlos & weich gebunden)", "staccato|Staccato (kurz abgestoßen)", "tenuto|Tenuto (breit ausgehalten)")
    },
    {
      noten: Array.of({ stufe: 6, farbe: "#0f172a" }, { stufe: 8, farbe: "#0f172a" }, { stufe: 9, farbe: "#0f172a" }),
      artikulation: "tenuto",
      midi: Array.of(74, 77, 79),
      frage: "Wofür stehen die kleinen Querstriche direkt über oder unter den Notenköpfen?",
      ok: "tenuto",
      opts: Array.of("tenuto|Tenuto (jeden Ton voll & breit aushalten)", "staccato|Staccato (ganz kurz antippen)", "pause|Atempause einlegen")
    }
  );

  let idx = 0;
  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      return abschliessenSpiel("kap24_1", 120, "Wellen-Sprinter:in! 🌊✨", "Du liest hohe Töne bis g'' und alle Artikulationszeichen blitzschnell!");
    }
    const q = aufgaben.at(idx);
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#ecfeff; border-color:#0891b2; color:#164e63;" onclick="k24A1('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>24.1 Wellen-Sprint: Artikulation &amp; hohe Töne</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap24-noten-box" style="margin:8px 0;"></div>
        <button type="button" class="btn-primary" style="background:#0891b2; margin:6px 0;" onclick="k24H1()">🔊 Töne anhören</button>
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    zeichneKap24System("kap24-noten-box", { noten: q.noten, artikulation: q.artikulation });
    window.k24H1 = () => spieleKap24Toene(q.midi, q.artikulation === "staccato" ? 360 : 480, q.artikulation === "staccato" ? 0.16 : 0.6);
  };

  window.k24A1 = (w) => {
    if (w === aufgaben.at(idx).ok) {
      spieleKap24Toene(Array.of(79), 200, 0.35);
      idx++;
      render();
    } else {
      klavierAudio?.spieleQuietsch?.();
      render("Schau nochmal genau auf die obersten Linien und Zwischenräume!");
    }
  };
  render();
}

// =========================================================
// 24.2 Tonleiter-Riff: C-Dur & G-Dur im Turbo
// =========================================================
function starteKap24TonleiterRiff(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(2, () => starteKap24TonleiterRiff(true)); return; }

  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: -2, label: "c'" }, { stufe: -1, label: "d'" }, { stufe: 0, label: "e'" }, { stufe: 1, label: "f'" },
        { stufe: 2, label: "g'" }, { stufe: 3, label: "a'" }, { stufe: 4, label: "h'" }, { stufe: 5, label: "c''" }
      ),
      midi: Array.of(60, 62, 64, 65, 67, 69, 71, 72),
      frage: "Zwischen welchen Stufen liegen in JEDER Dur-Tonleiter die Halbtonschritte?",
      ok: "3478",
      opts: Array.of("3478|Zwischen 3–4 und 7–8", "2367|Zwischen 2–3 und 6–7", "1256|Zwischen 1–2 und 5–6")
    },
    {
      noten: Array.of(
        { stufe: 2, label: "g'" }, { stufe: 3, label: "a'" }, { stufe: 4, label: "h'" }, { stufe: 5, label: "c''" },
        { stufe: 6, label: "d''" }, { stufe: 7, label: "e''" }, { stufe: 8, kreuz: true, farbe: "#be123c", label: "?" }, { stufe: 9, label: "g''" }
      ),
      midi: Array.of(67, 69, 71, 72, 74, 76, 78, 79),
      frage: "Welcher erhöhte 7. Ton (Leitton) macht aus G-Dur eine echte Dur-Tonleiter?",
      ok: "fis",
      opts: Array.of("fis|fis'' (f mit Kreuz ♯)", "f|normales f'' ohne Vorzeichen", "cis|cis'' (c mit Kreuz ♯)")
    },
    {
      noten: Array.of({ stufe: -2, farbe: "#2563eb", label: "1" }, { stufe: 0, farbe: "#2563eb", label: "3" }, { stufe: 2, farbe: "#2563eb", label: "5" }),
      midi: Array.of(60, 64, 67),
      frage: "Welche drei Töne bilden den C-Dur-Dreiklang (Stufen 1 – 3 – 5)?",
      ok: "ceg",
      opts: Array.of("ceg|c' – e' – g'", "cfa|c' – f' – a'", "ghd|g' – h' – d''")
    },
    {
      tonart: "G",
      noten: Array.of({ stufe: 2, farbe: "#16a34a", label: "1" }, { stufe: 4, farbe: "#16a34a", label: "3" }, { stufe: 6, farbe: "#16a34a", label: "5" }),
      midi: Array.of(67, 71, 74),
      frage: "Welche drei Töne bilden den G-Dur-Dreiklang (Stufen 1 – 3 – 5)?",
      ok: "ghd",
      opts: Array.of("ghd|g' – h' – d''", "gce|g' – c'' – e''", "fisad|fis' – a' – d''")
    },
    {
      noten: Array.of({ stufe: 0, label: "e'" }, { stufe: 1, label: "f'" }),
      midi: Array.of(64, 65),
      frage: "Wie gross ist der Schritt von e' nach f' in der C-Dur-Tonleiter?",
      ok: "halb",
      opts: Array.of("halb|Ein Halbtonschritt (keine schwarze Taste dazwischen)", "ganz|Ein Ganztonschritt", "terz|Eine große Terz")
    }
  );

  let idx = 0;
  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      return abschliessenSpiel("kap24_2", 120, "Tonleiter-Turbo! 🎸⚡", "C-Dur, G-Dur mit fis und ihre Dreiklänge sitzen bei dir bombenfest!");
    }
    const q = aufgaben.at(idx);
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#f0fdf4; border-color:#16a34a; color:#14532d;" onclick="k24A2('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>24.2 Tonleiter-Riff: C-Dur &amp; G-Dur</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap24-noten-box" style="margin:8px 0;"></div>
        <button type="button" class="btn-primary" style="background:#16a34a; margin:6px 0;" onclick="k24H2()">🔊 Tonleiter / Dreiklang hören</button>
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    zeichneKap24System("kap24-noten-box", { noten: q.noten, tonart: q.tonart });
    window.k24H2 = () => spieleKap24Toene(q.midi, 380, 0.5);
  };

  window.k24A2 = (w) => {
    if (w === aufgaben.at(idx).ok) {
      spieleKap24Toene(Array.of(79), 200, 0.35);
      idx++;
      render();
    } else {
      klavierAudio?.spieleQuietsch?.();
      render("Zähle die Stufen der Tonleiter ab: 1 – 2 – 3^4 – 5 – 6 – 7^8!");
    }
  };
  render();
}
// =========================================================
// 24.3 Sonar-Radar: Intervalle hören & erkennen
// =========================================================
function starteKap24SonarRadar(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(3, () => starteKap24SonarRadar(true)); return; }

  const aufgaben = Array.of(
    {
      midi: Array.of(60, 62),
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: -1, label: "d'" }),
      frage: "Hör genau hin! Welches enge Intervall (Nachbartöne) sendet das Sonar?",
      ok: "sekunde",
      opts: Array.of("sekunde|Sekunde (2. Ton – direkt daneben)", "quinte|Quinte (5. Ton)", "oktave|Oktave (8. Ton)")
    },
    {
      midi: Array.of(60, 64),
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 0, label: "e'" }),
      frage: "Welches harmonische Intervall (Linie zu Linie) erklingt hier?",
      ok: "terz",
      opts: Array.of("terz|Terz (3. Ton – wie beim Kuckuck/Dreiklang)", "sekunde|Sekunde (2. Ton)", "oktave|Oktave (8. Ton)")
    },
    {
      midi: Array.of(60, 65),
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 1, label: "f'" }),
      frage: "Welches Intervall klingt wie ein Fanfaren-Auftakt (4 Schritte)?",
      ok: "quarte",
      opts: Array.of("quarte|Quarte (4. Ton)", "prime|Prime (1. Ton – gleicher Ton)", "septime|Septime (7. Ton)")
    },
    {
      midi: Array.of(60, 67),
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 2, label: "g'" }),
      frage: "Welches offene, kraftvolle Intervall (5 Schritte) hörst du?",
      ok: "quinte",
      opts: Array.of("quinte|Quinte (5. Ton)", "sekunde|Sekunde (2. Ton)", "terz|Terz (3. Ton)")
    },
    {
      midi: Array.of(60, 72),
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 5, label: "c''" }),
      frage: "Beide Töne heißen c – einer tief, einer hoch! Wie heißt dieser große Sprung?",
      ok: "oktave",
      opts: Array.of("oktave|Oktave (8. Ton)", "quarte|Quarte (4. Ton)", "prime|Prime (1. Ton)")
    }
  );

  let idx = 0;
  let aufgedeckt = false;
  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      return abschliessenSpiel("kap24_3", 130, "Sonar-Profi! 📡🐬", "Deine Ohren erkennen jedes Intervall von der Prime bis zur Oktave!");
    }
    const q = aufgaben.at(idx);
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#eef2ff; border-color:#4f46e5; color:#1e1b4b;" onclick="k24A3('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>24.3 Sonar-Radar: Intervalle hören</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div id="kap24-noten-box" style="background:#eef2ff; border:2px solid #a5b4fc; border-radius:16px; padding:12px; margin:8px 0;">
          ${aufgedeckt ? "" : `<div style="font-size:44px; padding:18px 0;">📡 🔊 🌊</div><div style="font-size:14px; font-weight:800; color:#4338ca;">Erst genau hinhören – dann wählen!</div>`}
        </div>
        <button type="button" class="btn-primary" style="background:#4f46e5; margin:6px 0;" onclick="k24H3()">🔊 Sonar-Intervall abspielen</button>
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    if (aufgedeckt) zeichneKap24System("kap24-noten-box", { noten: q.noten });
    window.k24H3 = () => spieleKap24Toene(q.midi, 620, 0.75);
  };

  window.k24A3 = (w) => {
    const q = aufgaben.at(idx);
    if (w === q.ok) {
      spieleKap24Toene(q.midi, 280, 0.45);
      idx++;
      aufgedeckt = false;
      render();
    } else {
      aufgedeckt = true;
      klavierAudio?.spieleQuietsch?.();
      render("Schau dir jetzt das Notenbild an und zähle die Stammtöne ab!");
    }
  };
  render();
}

// =========================================================
// 24.4 Konditorei-Express: Sechzehntel & Auftakt
// =========================================================
function starteKap24KonditoreiExpress(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(4, () => starteKap24KonditoreiExpress(true)); return; }

  const aufgaben = Array.of(
    {
      symbole: Array.of("schoko", "nuss", "marzi", "praline"),
      takt: "4/4",
      frage: "Welches Süßigkeiten-Wort steht hier auf Schlag 3?",
      ok: "marzi",
      opts: Array.of("marzi|🍯 Mar-zi-pan (kurz – kurz – lang)", "nuss|🥐 Nuss-gip-fel (lang – kurz – kurz)", "praline|🎁 Pra-li-ne (kurz – LANG – kurz)")
    },
    {
      symbole: Array.of("praline", "schoko", "bonbon"),
      takt: "4/4",
      frage: "Wie viele einzelne Töne erklingen in diesem ganzen 4/4-Takt?",
      ok: "8",
      opts: Array.of("8|8 Töne (3 + 4 + 1)", "6|6 Töne (2 + 3 + 1)", "10|10 Töne (4 + 4 + 2)")
    },
    {
      symbole: Array.of("da", "taktstrich", "da", "bonbon"),
      takt: "",
      frage: "Warum stehen am Anfang vor dem Taktstrich nur 1 Schlag (da) und danach 3 Schläge?",
      ok: "auftakt",
      opts: Array.of("auftakt|Auftakt (1 Schlag) + Resttakt (3 Schläge) = 1 ganzer Takt!", "fehler|Da wurde ein Schlag vergessen", "pause|Das ist eine Generalpause")
    },
    {
      symbole: Array.of("loli", "taktstrich"),
      takt: "3/4",
      frage: "Ein 3/4-Stück beginnt mit einem Auftakt von 1 Schlag (lo-li). Wie viele Schläge hat der Schlusstakt?",
      ok: "2",
      opts: Array.of("2|2 Schläge (weil 1 + 2 = 3 Schläge)", "3|3 Schläge (ein ganzer Takt)", "1|1 Schlag")
    },
    {
      symbole: Array.of("schoko", "taktstrich"),
      takt: "4/4",
      frage: "Ein 4/4-Stück beginnt mit 4 Sechzehnteln (Scho-ko-la-de = 1 Schlag) als Auftakt. Wie viele Schläge fehlen bis zum vollen 4/4-Takt?",
      ok: "3",
      opts: Array.of("3|3 Schläge (z. B. Kau-gum-mi)", "2|2 Schläge (z. B. Bon-bon)", "4|4 Schläge")
    }
  );

  let idx = 0;
  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      return abschliessenSpiel("kap24_4", 130, "Konditorei-Express-Profi! 🍫🚀", "Du meisterst alle Sechzehntel-Kombis und die Auftakt-Regel mühelos!");
    }
    const q = aufgaben.at(idx);
    const grafik = zeichneKap24RhythmusSVG(q.symbole, q.takt);
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#ecfeff; border-color:#0891b2; color:#164e63;" onclick="k24A4('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>24.4 Konditorei-Express: Sechzehntel &amp; Auftakt</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">
          ${grafik}
        </div>
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
  };

  window.k24A4 = (w) => {
    if (w === aufgaben.at(idx).ok) {
      spieleKap24Toene(Array.of(76, 79), 180, 0.3);
      idx++;
      render();
    } else {
      klavierAudio?.spieleQuietsch?.();
      render("Zähle die Balken und denk daran: Auftakt + Rest = 1 ganzer Takt!");
    }
  };
  render();
}
// =========================================================
// 24.5 Delfin-Slalom: Alles querbeet
// =========================================================
function starteKap24DelfinSlalom(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(5, () => starteKap24DelfinSlalom(true)); return; }

  const aufgaben = Array.of(
    {
      kategorie: "Artikulation",
      frage: "Welches Artikulationszeichen verlangt, dass du jeden Ton voll und breit aushältst?",
      ok: "tenuto",
      opts: Array.of("tenuto|Tenuto-Strich (–)", "staccato|Staccato-Punkt (.)", "legato|Legato-Bogen")
    },
    {
      kategorie: "Hoher Violinschlüssel",
      frage: "Welcher Ton liegt im Violinschlüssel direkt über der obersten (5.) Notenlinie?",
      ok: "g2",
      opts: Array.of("g2|g'' (g2)", "f2|f'' (f2)", "e2|e'' (e2)")
    },
    {
      kategorie: "Dur-Tonleitern",
      frage: "Welches Vorzeichen steht direkt am Anfang der G-Dur-Tonleiter?",
      ok: "kreuzf",
      opts: Array.of("kreuzf|Ein Kreuz (♯) auf der obersten Linie für fis", "be|Ein b auf der mittleren Linie", "keins|Gar kein Vorzeichen")
    },
    {
      kategorie: "Intervalle",
      frage: "Wie nennt man es, wenn genau derselbe Ton zweimal hintereinander gespielt wird?",
      ok: "prime",
      opts: Array.of("prime|Prime (1. Stufe)", "sekunde|Sekunde (2. Stufe)", "oktave|Oktave (8. Stufe)")
    },
    {
      kategorie: "Sechzehntel-Rhythmus",
      frage: "Welcher Rhythmus besteht aus «kurz – kurz – lang» (2 Sechzehntel + 1 Achtel)?",
      ok: "marzipan",
      opts: Array.of("marzipan|🍯 Mar-zi-pan", "nussgipfel|🥐 Nuss-gip-fel", "praline|🎁 Pra-li-ne")
    },
    {
      kategorie: "Auftakt-Regel",
      frage: "Was gilt immer für den Auftakt am Anfang und den Schlusstakt am Ende eines Musikstücks?",
      ok: "ganz",
      opts: Array.of("ganz|Beide zusammen ergeben genau einen vollständigen Takt!", "doppelt|Beide sind immer gleich lang", "frei|Beide haben beliebig viele Schläge")
    }
  );

  let idx = 0;
  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      return abschliessenSpiel("kap24_5", 140, "Delfin-Slalom-Champion! 🐬🏅", "Du beherrschst alle Disziplinen aus Stufe 4 im fliegenden Wechsel!");
    }
    const q = aufgaben.at(idx);
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#f0fdfa; border-color:#0d9488; color:#134e4a;" onclick="k24A5('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>24.5 Delfin-Slalom • ${q.kategorie}</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:40px; margin:6px 0;">🐬🌊🏁</div>
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
  };

  window.k24A5 = (w) => {
    if (w === aufgaben.at(idx).ok) {
      spieleKap24Toene(Array.of(72, 76, 79), 150, 0.3);
      idx++;
      render();
    } else {
      klavierAudio?.spieleQuietsch?.();
      render("Knapp daneben – probier das Slalom-Tor gleich nochmal!");
    }
  };
  render();
}

// =========================================================
// 24.6 Finale: Stufe-4-Meisterprüfung (8 Fragen + Diplom)
// =========================================================
function starteKap24Meisterpruefung(skipIntro = false) {
  if (!skipIntro) { zeigeKap24Intro(6, () => starteKap24Meisterpruefung(true)); return; }

  const pruefung = Array.of(
    {
      thema: "1. Artikulation",
      noten: Array.of({ stufe: 6, farbe: "#0f172a" }, { stufe: 8, farbe: "#0f172a" }),
      artikulation: "staccato",
      midi: Array.of(74, 77),
      frage: "Wie spielst du Noten mit einem Punkt direkt über oder unter dem Kopf?",
      ok: "staccato",
      opts: Array.of("staccato|Staccato – kurz und leicht abgesetzt", "legato|Legato – gebunden", "tenuto|Tenuto – breit gehalten")
    },
    {
      thema: "2. Hoher Violinschlüssel",
      noten: Array.of({ stufe: 9, farbe: "#7c3aed" }),
      midi: Array.of(79),
      frage: "Welche Note sitzt direkt ÜBER der obersten Notenlinie?",
      ok: "g2",
      opts: Array.of("g2|g'' (g2)", "f2|f'' (f2)", "e2|e'' (e2)")
    },
    {
      thema: "3. C-Dur-Tonleiter",
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 0, label: "e'" }, { stufe: 2, label: "g'" }, { stufe: 5, label: "c''" }),
      midi: Array.of(60, 62, 64, 65, 67, 69, 71, 72),
      frage: "Wie viele Vorzeichen braucht die C-Dur-Tonleiter?",
      ok: "0",
      opts: Array.of("0|0 Vorzeichen (nur weiße Tasten)", "1|1 Kreuz (fis)", "2|2 Kreuze")
    },
    {
      thema: "4. G-Dur-Tonleiter",
      tonart: "G",
      noten: Array.of({ stufe: 2, label: "g'" }, { stufe: 8, farbe: "#be123c", label: "fis''" }, { stufe: 9, label: "g''" }),
      midi: Array.of(67, 78, 79),
      frage: "Warum braucht G-Dur auf der 7. Stufe ein fis statt einem f?",
      ok: "halbton",
      opts: Array.of("halbton|Damit zwischen Stufe 7 und 8 ein Halbtonschritt entsteht!", "klang|Weil f auf dem Klavier nicht existiert", "takt|Damit der Takt voll wird")
    },
    {
      thema: "5. Intervalle",
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 2, label: "g'" }),
      midi: Array.of(60, 67),
      frage: "Welches Intervall liegt zwischen c' (1) und g' (5)?",
      ok: "quinte",
      opts: Array.of("quinte|Eine Quinte (5 Stammtöne)", "quarte|Eine Quarte (4 Stammtöne)", "terz|Eine Terz (3 Stammtöne)")
    },
    {
      thema: "6. Sechzehntelnoten",
      symbole: Array.of("schoko", "praline", "da", "da"),
      takt: "4/4",
      frage: "Woran erkennst du 4 Sechzehntelnoten (Scho-ko-la-de) sofort im Notenbild?",
      ok: "2balken",
      opts: Array.of("2balken|An zwei Querbalken oben", "1balken|An einem Querbalken oben", "weiss|An einem hohlen Notenkopf")
    },
    {
      thema: "7. Auftakt & Schlusstakt",
      symbole: Array.of("da", "taktstrich", "da", "bonbon"),
      takt: "",
      frage: "Ein 4/4-Lied startet mit einem Auftakt von 1 Schlag. Wie viele Schläge hat der Schlusstakt?",
      ok: "3",
      opts: Array.of("3|3 Schläge (1 + 3 = 4)", "4|4 Schläge", "1|1 Schlag")
    },
    {
      thema: "8. Großes Finale",
      noten: Array.of({ stufe: -2, label: "c'" }, { stufe: 0, label: "e'" }, { stufe: 2, label: "g'" }, { stufe: 5, label: "c''" }),
      midi: Array.of(60, 64, 67, 72),
      frage: "Welche zwei Intervalle stecken in c' – g' – c''?",
      ok: "quinte_quarte",
      opts: Array.of("quinte_quarte|Quinte (c'–g') und Quarte (g'–c'') = zusammen 1 Oktave!", "terz_terz|Zwei Sekunden", "prime_oktave|Prime und Septime")
    }
  );

  let idx = 0, fehler = 0;

  const render = (fb = "") => {
    if (idx >= pruefung.length) {
      spieleKap24Toene(Array.of(60, 64, 67, 72, 76, 79, 84), 140, 0.7);
      return abschliessenSpiel(
        "kap24_6",
        180,
        "🏆 STUFE-4-MEISTER:IN! 🏆",
        `Herzlichen Glückwunsch! Du hast alle 8 Prüfungsstationen der Stufe 4 (${fehler === 0 ? "sogar völlig fehlerfrei!" : `mit nur ${fehler} kleinen Rückfrage(n)`}) gemeistert und dir das große Stufe-4-Diplom verdient!`
      );
    }

    const q = pruefung.at(idx);
    const visual = q.noten ? `<div id="kap24-noten-box"></div>` : zeichneKap24RhythmusSVG(q.symbole, q.takt || "");
    const btns = mischeZufallKap24(q.opts).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#fefce8; border-color:#ca8a04; color:#713f12;" onclick="k24A6('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center; border:3px solid #eab308;">
        <div class="quiz-meta"><span>🏆 24.6 Stufe-4-Meisterprüfung • ${q.thema}</span><span>Frage ${idx + 1} / ${pruefung.length}</span></div>
        <div style="margin:8px 0;">${visual}</div>
        ${q.midi ? `<button type="button" class="btn-primary" style="background:#ca8a04; margin:6px 0;" onclick="k24H6()">🔊 Klangbeispiel anhören</button>` : ""}
        <h3 style="margin:8px 0;">${q.frage}</h3>
        ${fb ? `<div style="color:#dc2626; font-weight:800; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    if (q.noten) zeichneKap24System("kap24-noten-box", { noten: q.noten, artikulation: q.artikulation, tonart: q.tonart });
    if (q.midi) window.k24H6 = () => spieleKap24Toene(q.midi, 420, 0.55);
  };

  window.k24A6 = (w) => {
    if (w === pruefung.at(idx).ok) {
      spieleKap24Toene(Array.of(72, 79), 150, 0.3);
      idx++;
      render();
    } else {
      fehler++;
      klavierAudio?.spieleQuietsch?.();
      render("Überlege noch einmal in Ruhe – du schaffst die Meisterprüfung!");
    }
  };
  render();
}

function starteKap24Runde1() { starteKap24Spiel(1); }
function starteKap24Runde2() { starteKap24Spiel(2); }
function starteKap24Runde3() { starteKap24Spiel(3); }
function starteKap24Runde4() { starteKap24Spiel(4); }
function starteKap24Runde5() { starteKap24Spiel(5); }
function starteKap24Runde6() { starteKap24Spiel(6); }
function starteKap24Finale() { starteKap24Spiel(6); }
