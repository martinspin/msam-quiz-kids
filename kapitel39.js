// =========================================================
// KAPITEL 39: Intervall-Feinbestimmung 1 – Sekunden & Terzen
// =========================================================

function spieleKap39Intervall(m1, m2) {
  if (typeof spieleMidi === "function") {
    spieleMidi(m1, 1.15, 0.95);
    setTimeout(() => spieleMidi(m2, 1.15, 0.95), 750);
  } else if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") {
    klavierAudio.spieleMidi(m1, 1.15, 0.95);
    setTimeout(() => klavierAudio.spieleMidi(m2, 1.15, 0.95), 750);
  }
}

// 39.1 Halbton-Labor: Sekunden & Terzen zählen (8 Übungen)
function starteKap39Labor(skipIntro = false) {
  if (!skipIntro) { zeigeKap39Intro(1, () => starteKap39Labor(true)); return; }
  const fragen = Array.of(
    {
      titel: "Kleine Sekunde (kl. 2) = 1 Halbtonschritt",
      beispiel: "z. B. e' → f' oder c' → cis'",
      frage: "Wie viele Halbtonschritte hat eine KLEINE Sekunde (direkt zur Nachbartaste)?",
      opt: Array.of("1 Halbtonschritt", "2 Halbtonschritte", "3 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 0,
      m1: 64,
      m2: 65
    },
    {
      titel: "Grosse Sekunde (gr. 2) = 2 Halbtonschritte",
      beispiel: "z. B. c' → d' (1 Taste dazwischen)",
      frage: "Wie viele Halbtonschritte hat eine GROSSE Sekunde (ein Ganztonschritt)?",
      opt: Array.of("1 Halbtonschritt", "2 Halbtonschritte", "3 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 62
    },
    {
      titel: "Kleine Terz (kl. 3) = 3 Halbtonschritte",
      beispiel: "z. B. d' → f' oder c' → es' (Moll-Baustein!)",
      frage: "Wie viele Halbtonschritte hat eine KLEINE Terz (der typische Moll-Sprung)?",
      opt: Array.of("2 Halbtonschritte", "4 Halbtonschritte", "3 Halbtonschritte", "5 Halbtonschritte"),
      richtig: 2,
      m1: 60,
      m2: 63
    },
    {
      titel: "Grosse Terz (gr. 3) = 4 Halbtonschritte",
      beispiel: "z. B. c' → e' oder f' → a' (Dur-Baustein!)",
      frage: "Wie viele Halbtonschritte hat eine GROSSE Terz (der strahlende Dur-Sprung)?",
      opt: Array.of("2 Halbtonschritte", "3 Halbtonschritte", "5 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 3,
      m1: 60,
      m2: 64
    },
    {
      titel: "Natürliche Halbtöne beachten!",
      beispiel: "Zwischen E–F und H–C liegt keine schwarze Taste (= 1 HT)",
      frage: "Welches Intervall bilden h' und c'' (ohne schwarze Taste dazwischen)?",
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)"),
      richtig: 0,
      m1: 59,
      m2: 60
    },
    {
      titel: "Sekunde auf weissen Tasten",
      beispiel: "Von f' nach g' liegt fis' dazwischen (= 2 HT)",
      frage: "Welches Intervall bilden f' und g'?",
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)"),
      richtig: 1,
      m1: 65,
      m2: 67
    },
    {
      titel: "Terzen-Vergleich",
      beispiel: "e' → g' enthält den Halbton e'–f' (1 + 2 = 3 HT)",
      frage: "Ist e' → g' eine kleine Terz (3 HT) oder eine grosse Terz (4 HT)?",
      opt: Array.of("Grosse Terz (4 HT)", "Kleine Terz (3 HT)", "Grosse Sekunde (2 HT)", "Kleine Sekunde (1 HT)"),
      richtig: 1,
      m1: 64,
      m2: 67
    },
    {
      titel: "Drachen-Merkregel für Sekunden & Terzen",
      beispiel: "kl. 2 = 1 HT · gr. 2 = 2 HT · kl. 3 = 3 HT · gr. 3 = 4 HT",
      frage: "Wie merkst du dir die Halbtonschritte von kl. 2 bis gr. 3 ganz leicht?",
      opt: Array.of(
        "Einfach der Reihe nach: 1, 2, 3, 4 Halbtonschritte!",
        "Alle haben immer 3 Halbtonschritte",
        "Kleine sind immer grösser als grosse",
        "Man zählt nur weisse Tasten"
      ),
      richtig: 0,
      m1: 60,
      m2: 64
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap39_1", 140, "Halbton-Labor gemeistert! 🔢🐉", "8 von 8! Du kennst die Halbtonschritte von kl. 2 (1), gr. 2 (2), kl. 3 (3) und gr. 3 (4)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap39_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>39.1 Halbton-Labor</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#fef2f2; border:2px solid #dc2626; border-radius:14px; padding:12px; margin:8px 0;">
          <div style="font-size:17px; font-weight:900; color:#b91c1c;">${akt.titel}</div>
          <div style="font-size:13px; color:#7f1d1d; margin-top:4px;">${akt.beispiel}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap39Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Merke: 1 – 2 – 3 – 4 Halbtonschritte!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap39_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap39Intervall(akt.m1, akt.m2);
      idx++;
      render("Halbton-Treffer! 🔢✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Tasten-Schritte genau (1, 2, 3, 4)! ❌");
    }
  };
  render();
}


// 39.2 Noten-Radar: Feinbestimmung im Notenbild (8 Übungen)
function starteKap39Noten(skipIntro = false) {
  if (!skipIntro) { zeigeKap39Intro(2, () => starteKap39Noten(true)); return; }
  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: 0, farbe: "#dc2626", mitHals: true },
        { stufe: 1, farbe: "#2563eb", mitHals: true }
      ),
      frage: "e' → f': Zwei Nachbartöne ohne schwarze Taste dazwischen (1 HT). Welches Intervall ist das?",
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)"),
      richtig: 0,
      m1: 64,
      m2: 65
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#dc2626", mitHals: true },
        { stufe: -1, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → d': Ein Ganztonschritt (cis' liegt dazwischen = 2 HT). Welches Intervall ist das?",
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)"),
      richtig: 1,
      m1: 60,
      m2: 62
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#dc2626", mitHals: true },
        { stufe: 0, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → e': Linie zu Linie (c'–d'–e' = 4 Halbtonschritte). Welches Intervall ist das?",
      opt: Array.of("Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)", "Reine Quarte (5 HT)"),
      richtig: 2,
      m1: 60,
      m2: 64
    },
    {
      noten: Array.of(
        { stufe: -1, farbe: "#dc2626", mitHals: true },
        { stufe: 1, farbe: "#2563eb", mitHals: true }
      ),
      frage: "d' → f': Zwischenraum zu Zwischenraum, aber e'–f' ist ein Halbton (2 + 1 = 3 HT)!",
      opt: Array.of("Grosse Terz (4 HT)", "Kleine Terz (3 HT)", "Grosse Sekunde (2 HT)", "Kleine Sekunde (1 HT)"),
      richtig: 1,
      m1: 62,
      m2: 65
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#dc2626", mitHals: true },
        { stufe: 0, be: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "c' → es': Das ♭ drückt e' einen Halbton tiefer (3 HT). Welches Intervall entsteht?",
      opt: Array.of("Grosse Terz (4 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Kleine Sekunde (1 HT)"),
      richtig: 2,
      m1: 60,
      m2: 63
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#dc2626", mitHals: true },
        { stufe: 3, farbe: "#2563eb", mitHals: true }
      ),
      frage: "f' → a': Zwei Ganztöne (f'–g' = 2 HT, g'–a' = 2 HT → zusammen 4 HT). Welches Intervall?",
      opt: Array.of("Kleine Terz (3 HT)", "Grosse Terz (4 HT)", "Grosse Sekunde (2 HT)", "Kleine Sekunde (1 HT)"),
      richtig: 1,
      m1: 65,
      m2: 69
    },
    {
      noten: Array.of(
        { stufe: 2, farbe: "#dc2626", mitHals: true },
        { stufe: 3, be: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "g' → as': Durch das ♭ vor a' rückt der Ton direkt an g' heran (1 HT)!",
      opt: Array.of("Kleine Sekunde (1 HT)", "Grosse Sekunde (2 HT)", "Kleine Terz (3 HT)", "Grosse Terz (4 HT)"),
      richtig: 0,
      m1: 67,
      m2: 68
    },
    {
      noten: Array.of(
        { stufe: -1, farbe: "#dc2626", mitHals: true },
        { stufe: 1, kreuz: true, farbe: "#2563eb", mitHals: true }
      ),
      frage: "d' → fis': Das ♯ hebt f' um einen Halbton höher (aus 3 HT werden 4 HT)!",
      opt: Array.of("Kleine Terz (3 HT)", "Grosse Sekunde (2 HT)", "Grosse Terz (4 HT)", "Kleine Sekunde (1 HT)"),
      richtig: 2,
      m1: 62,
      m2: 66
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap39_2", 150, "Noten-Radar-Profi! 🔍🐉", "8 von 8! Du erkennst kleine und grosse Sekunden & Terzen direkt im Notenbild!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap39_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>39.2 Noten-Radar</span><span>Note ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="max-width:440px; margin:8px auto;"><div id="kap39-2-svg"></div></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap39Intervall(${akt.m1}, ${akt.m2})">🔊 Intervall anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Achte auf die natürlichen Halbtöne E–F und H–C sowie Vorzeichen!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof renderNotenSystem === "function") {
      renderNotenSystem("kap39-2-svg", { schluessel: "violin", noten: akt.noten });
    }
  };

  window.checkKap39_2 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap39Intervall(akt.m1, akt.m2);
      idx++;
      render("Noten-Treffer! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die Halbtonschritte zwischen den beiden Noten! ❌");
    }
  };
  render();
}
const KAP39_INTROS = {
  1: {
    titel: "39.1 Halbton-Labor: Sekunden & Terzen (1 – 2 – 3 – 4 HT)",
    icon: "🔢",
    farbe: "#dc2626",
    text: "Jetzt schauen wir mit der <b>Drachen-Lupe</b> auf Sekunden und Terzen! Nicht jede Sekunde oder Terz ist gleich gross – die genaue Anzahl der <b>Halbtonschritte (HT)</b> entscheidet, ob ein Intervall <b>klein</b> oder <b>gross</b> ist.",
    merksatz: "💡 <b>Drachen-Zahlenreihe:</b> <b>kl. 2</b> = 1 HT • <b>gr. 2</b> = 2 HT • <b>kl. 3</b> = 3 HT • <b>gr. 3</b> = 4 HT (einfach 1 – 2 – 3 – 4)!",
    noten: Array.of({ stufe: -2, farbe: "#dc2626", mitHals: true }, { stufe: 0, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Grosse Terz (c’ – e’ = 4 HT) anhören",
    m1: 60,
    m2: 64
  },
  2: {
    titel: "39.2 Noten-Radar: Feinbestimmung im Notenbild",
    icon: "🔍",
    farbe: "#2563eb",
    text: "Zähle im Notensystem immer zuerst die <b>Stammtöne</b> (2 = Sekunde, 3 = Terz) und prüfe dann die <b>Halbtonschritte</b>! Denk besonders an die beiden natürlichen Halbton-Engstellen <b>E–F</b> und <b>H–C</b> sowie an <b>♯</b> und <b>♭</b>.",
    merksatz: "💡 <b>Engstellen-Check:</b> Liegt <b>E–F</b> oder <b>H–C</b> dazwischen (ohne Vorzeichen), fehlt 1 Halbton → aus gross wird <b>klein</b>!",
    noten: Array.of({ stufe: -1, farbe: "#dc2626", mitHals: true }, { stufe: 1, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Kleine Terz (d’ – f’ = 3 HT) anhören",
    m1: 62,
    m2: 65
  },
  3: {
    titel: "39.3 Gehör-Duell: Grosse Terz (Dur) vs. Kleine Terz (Moll)",
    icon: "👂",
    farbe: "#0284c7",
    text: "Mit deinen Drachen-Ohren hörst du den Unterschied sofort: Die <b>grosse Terz (4 HT)</b> klingt strahlend, offen und fröhlich (Dur-Start) – die <b>kleine Terz (3 HT)</b> klingt weich, sanft oder nachdenklich (Moll-Start)!",
    merksatz: "💡 <b>Klang-Merkhilfe:</b> Strahlend wie Sonnenschein = <b>grosse Terz (4 HT)</b> • Sanft wie Mondschein = <b>kleine Terz (3 HT)</b>!",
    noten: Array.of({ stufe: -2, farbe: "#dc2626", mitHals: true }, { stufe: 0, be: true, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Kleine Terz (c’ – es’ = 3 HT) anhören",
    m1: 60,
    m2: 63
  },
  4: {
    titel: "39.4 Klaviatur-Sprung: Tasten-Abstände genau abzählen",
    icon: "🎹",
    farbe: "#7c3aed",
    text: "Jetzt baust du jede kleine und grosse Sekunde & Terz direkt auf der Klaviatur! Wichtig: Zähle <b>jede einzelne Taste</b> nach rechts mit – <b>weisse UND schwarze Tasten</b> sind jeweils 1 Halbtonschritt.",
    merksatz: "💡 <b>Zähl-Regel auf den Tasten:</b> Starttaste = <b>0</b>, erst beim Drücken der nächsten Taste zählst du <b>1, 2, 3, 4</b>!",
    noten: Array.of({ stufe: -1, farbe: "#dc2626", mitHals: true }, { stufe: 1, kreuz: true, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Grosse Terz (d’ – fis’ = 4 HT) anhören",
    m1: 62,
    m2: 66
  },
  5: {
    titel: "39.5 Drachen-Terzen-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 5 Prüfungsfragen zur <b>Intervall-Feinbestimmung (kl. 2, gr. 2, kl. 3 & gr. 3)</b> mit deinen <b>3 Herzen ❤️❤️❤️</b> und hol dir das erste Drachen-Abzeichen!",
    merksatz: "💡 <b>Prüfungs-Formel:</b> kl. 2 = 1 HT · gr. 2 = 2 HT · kl. 3 = 3 HT · gr. 3 = 4 HT!",
    noten: Array.of({ stufe: 0, farbe: "#dc2626", mitHals: true }, { stufe: 1, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 Kleine Sekunde (e’ – f’ = 1 HT) anhören",
    m1: 64,
    m2: 65
  }
};

function zeigeKap39Intro(nr, startFn) {
  const info = KAP39_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(39)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap39-intro-noten" style="max-width:460px; margin:6px auto;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" onclick="spieleKap39Intervall(${info.m1}, ${info.m2})">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fef2f2; border:2px solid #fecaca; border-radius:14px; padding:12px 16px; font-size:14px; color:#7f1d1d; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap39-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof renderNotenSystem === "function") {
    renderNotenSystem("kap39-intro-noten", { schluessel: "violin", noten: info.noten });
  }
  document.getElementById("btn-kap39-intro-start").onclick = () => startFn();
}


// 39.3 Gehör-Duell: Kleine Terz (Moll) vs. Grosse Terz (Dur) – 8 Übungen in warmer Mittellage
function starteKap39Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap39Intro(3, () => starteKap39Hoeren(true)); return; }
  const runden = Array.of(
    {
      frage: "Hör genau hin (c' → e'): Klingt diese Terz strahlend (grosse Terz = 4 HT) oder weich/nachdenklich (kleine Terz = 3 HT)?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 0,
      m1: 60,
      m2: 64
    },
    {
      frage: "Und wie klingt diese Terz (c' → es') in der gleichen Lage?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 1,
      m1: 60,
      m2: 63
    },
    {
      frage: "Hör auf d' → f': Dur-Strahlen oder sanftes Moll?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 1,
      m1: 62,
      m2: 65
    },
    {
      frage: "Jetzt d' → fis': Welche Terz erklingt hier?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 0,
      m1: 62,
      m2: 66
    },
    {
      frage: "Hör auf e' → g': Weiche kleine Terz oder strahlende grosse Terz?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 1,
      m1: 64,
      m2: 67
    },
    {
      frage: "Und jetzt e' → gis': Was hörst du?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 0,
      m1: 64,
      m2: 68
    },
    {
      frage: "Hör auf f' → as': Dur- oder Moll-Terz?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 1,
      m1: 65,
      m2: 68
    },
    {
      frage: "Letzter Hör-Check (f' → a'): Welche Terz erklingt zum Schluss?",
      opt: Array.of("Grosse Terz (4 HT – Dur-Klang)", "Kleine Terz (3 HT – Moll-Klang)"),
      richtig: 0,
      m1: 65,
      m2: 69
    }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap39Intervall(runden[idx].m1, runden[idx].m2);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap39_3", 160, "Drachen-Super-Ohren! 👂🐉", "8 von 8! Du hörst kleine und grosse Terzen jetzt glasklar heraus!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap39_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>39.3 Gehör-Duell</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:40px; margin:4px 0;">👂🐉</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#dc2626;" onclick="hoereKap39_3()">🔊 Intervall nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Grosse Terz = fröhlich/strahlend · Kleine Terz = weich/nachdenklich"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap39_3 = spieleAkt;

  window.checkKap39_3 = (optIdx) => {
    if (optIdx === runden[idx].richtig) {
      idx++;
      render("Genau richtig gehört! 👂✅");
      if (idx < runden.length) setTimeout(spieleAkt, 550);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal genau auf den Unterschied zwischen Dur-Strahlen und weichem Moll! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 300);
}


// 39.4 Klaviatur-Sprung: Tasten-Abstände bauen (8 Übungen)
function starteKap39Tasten(skipIntro = false) {
  if (!skipIntro) { zeigeKap39Intro(4, () => starteKap39Tasten(true)); return; }
  const aufgaben = Array.of(
    {
      startName: "c'",
      startMidi: 60,
      zielMidi: 61,
      zielLabel: "cis'",
      intervall: "Kleine Sekunde (1 Halbtonschritt)",
      hinweis: "Gehe von c' genau 1 Halbtonschritt nach oben!"
    },
    {
      startName: "c'",
      startMidi: 60,
      zielMidi: 62,
      zielLabel: "d'",
      intervall: "Grosse Sekunde (2 Halbtonschritte)",
      hinweis: "Gehe von c' genau 2 Halbtonschritte nach oben!"
    },
    {
      startName: "c'",
      startMidi: 60,
      zielMidi: 63,
      zielLabel: "es'",
      intervall: "Kleine Terz (3 Halbtonschritte)",
      hinweis: "Gehe von c' genau 3 Halbtonschritte nach oben!"
    },
    {
      startName: "c'",
      startMidi: 60,
      zielMidi: 64,
      zielLabel: "e'",
      intervall: "Grosse Terz (4 Halbtonschritte)",
      hinweis: "Gehe von c' genau 4 Halbtonschritte nach oben!"
    },
    {
      startName: "d'",
      startMidi: 62,
      zielMidi: 65,
      zielLabel: "f'",
      intervall: "Kleine Terz (3 Halbtonschritte) ab d'",
      hinweis: "Zähle von d' aus 3 Halbtonschritte hoch (dis' – e' – f')!"
    },
    {
      startName: "d'",
      startMidi: 62,
      zielMidi: 66,
      zielLabel: "fis'",
      intervall: "Grosse Terz (4 Halbtonschritte) ab d'",
      hinweis: "Zähle von d' aus 4 Halbtonschritte hoch (dis' – e' – f' – fis')!"
    },
    {
      startName: "e'",
      startMidi: 64,
      zielMidi: 65,
      zielLabel: "f'",
      intervall: "Kleine Sekunde (1 Halbtonschritt) ab e'",
      hinweis: "Direkt rechts neben e' liegt f' (1 Halbtonschritt)!"
    },
    {
      startName: "f'",
      startMidi: 65,
      zielMidi: 69,
      zielLabel: "a'",
      intervall: "Grosse Terz (4 Halbtonschritte) ab f'",
      hinweis: "Zähle von f' aus 4 Halbtonschritte hoch bis a'!"
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap39_4", 170, "Tasten-Sprung-Champion! 🎹🐉", "8 von 8! Du baust jede kleine und grosse Sekunde & Terz sicher auf dem Klavier!");
      return;
    }
    const akt = aufgaben[idx];

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>39.4 Klaviatur-Sprung</span><span>Aufgabe ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:15px; font-weight:800; color:#dc2626;">Startton: ${akt.startName}</div>
        <h2>Spiele eine ${akt.intervall}!</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap39Intervall(${akt.startMidi}, ${akt.startMidi})">🔊 Startton ${akt.startName} anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || akt.hinweis}</p>
        <div id="kap39-4-klavier" style="margin-top:10px;"></div>
      </div>`;

    if (typeof renderKlavier === "function") {
      renderKlavier("kap39-4-klavier", {
        startMidi: 60,
        endMidi: 72,
        highlightMidi: Array.of(akt.startMidi),
        onKeyClick: (midi) => {
          if (midi === akt.zielMidi) {
            spieleKap39Intervall(akt.startMidi, akt.zielMidi);
            idx++;
            render(`Volltreffer! ${akt.startName} → ${akt.zielLabel} ist eine ${akt.intervall}! 🎹✅`);
          } else {
            if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
            render(`Noch nicht – zähle die Halbtonschritte ab ${akt.startName} ganz genau! ❌`);
          }
        }
      });
    } else {
      const ersatz = Array.of(
        { label: "cis' (1 HT)", midi: 61 },
        { label: "d' (2 HT)", midi: 62 },
        { label: "es' (3 HT)", midi: 63 },
        { label: "e' (4 HT)", midi: 64 },
        { label: "f' (1 HT ab e')", midi: 65 },
        { label: "fis' (4 HT ab d')", midi: 66 },
        { label: "a' (4 HT ab f')", midi: 69 }
      );
      document.getElementById("kap39-4-klavier").innerHTML = `<div class="answer-grid">${ersatz.map((t) =>
        `<button type="button" class="answer-btn" onclick="checkKap39_4Fallback(${t.midi})">${t.label}</button>`
      ).join("")}</div>`;
    }
  };

  window.checkKap39_4Fallback = (midi) => {
    const akt = aufgaben[idx];
    if (midi === akt.zielMidi) {
      spieleKap39Intervall(akt.startMidi, akt.zielMidi);
      idx++;
      render("Volltreffer! 🎹✅");
    } else {
      render("Falscher Abstand – zähle nochmal! ❌");
    }
  };

  render();
}

// 39.5 Drachen-Terzen-Finale (3 Herzen!)
function starteKap39Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap39Intro(5, () => starteKap39Finale(true)); return; }
  const fragen = Array.of(
    {
      frage: "Prüfung 1: Wie viele Halbtonschritte hat eine KLEINE Sekunde?",
      opt: Array.of("1 Halbtonschritt", "2 Halbtonschritte", "3 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 0,
      m1: 64,
      m2: 65
    },
    {
      frage: "Prüfung 2: Wie viele Halbtonschritte hat eine GROSSE Sekunde?",
      opt: Array.of("1 Halbtonschritt", "2 Halbtonschritte", "3 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 1,
      m1: 60,
      m2: 62
    },
    {
      frage: "Prüfung 3: Wie viele Halbtonschritte hat eine KLEINE Terz (Moll-Baustein)?",
      opt: Array.of("2 Halbtonschritte", "4 Halbtonschritte", "3 Halbtonschritte", "5 Halbtonschritte"),
      richtig: 2,
      m1: 60,
      m2: 63
    },
    {
      frage: "Prüfung 4: Wie viele Halbtonschritte hat eine GROSSE Terz (Dur-Baustein)?",
      opt: Array.of("2 Halbtonschritte", "3 Halbtonschritte", "5 Halbtonschritte", "4 Halbtonschritte"),
      richtig: 3,
      m1: 60,
      m2: 64
    },
    {
      frage: "Prüfung 5: Welches Intervall liegt zwischen e' und g' (e'–f' = 1 HT, f'–g' = 2 HT → zusammen 3 HT)?",
      opt: Array.of("Kleine Terz (3 HT)", "Grosse Terz (4 HT)", "Grosse Sekunde (2 HT)", "Reine Quarte (5 HT)"),
      richtig: 0,
      m1: 64,
      m2: 67
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🐉</div><h2>Drachen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap39Finale(true)">Drachen-Terzen-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap39_5", 210, "Drachen-Terzen-Meister:in! 🏆🐉", "Stark! Du beherrschst die Feinbestimmung von kleinen und grossen Sekunden & Terzen!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap39_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Drachen-Terzen-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🐉📏🏆</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "kl. 2 = 1 HT · gr. 2 = 2 HT · kl. 3 = 3 HT · gr. 3 = 4 HT"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap39_5 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap39Intervall(akt.m1, akt.m2);
      idx++;
      render("Drachen-Treffer! 🐉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
