// =========================================================
// KAPITEL 41: Dur- & Moll-Dreiklänge & ihre Umkehrungen
// =========================================================

function spieleKap41Dreiklang(m1, m2, m3) {
  const fn = typeof spieleMidi === "function"
    ? spieleMidi
    : (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi ? klavierAudio.spieleMidi : null);
  if (!fn) return;

  const t1 = Array.isArray(m1) ? m1.at(0) : m1;
  const t2 = Array.isArray(m1) ? m1.at(1) : m2;
  const t3 = Array.isArray(m1) ? m1.at(2) : m3;

  fn(t1, 0.95, 0.92);
  setTimeout(() => fn(t2, 0.95, 0.92), 550);
  setTimeout(() => fn(t3, 0.95, 0.92), 1100);
  setTimeout(() => {
    fn(t1, 1.5, 0.8);
    fn(t2, 1.5, 0.8);
    fn(t3, 1.5, 0.8);
  }, 2150);
}
const KAP41_INTROS = {
  1: {
    titel: "41.1 Terz-Schicht-Baukasten: Dur (4 + 3 HT) vs. Moll (3 + 4 HT)",
    icon: "🧱",
    farbe: "#9333ea",
    text: "Jeder Dur- und Moll-Dreiklang besteht aus <b>zwei übereinander gestapelten Terzen</b> (zusammen eine reine Quinte = 7 HT)! Bei <b>Dur</b> liegt unten die <b>grosse Terz (4 HT)</b> und oben die <b>kleine (3 HT)</b> – bei <b>Moll</b> ist es genau umgekehrt: unten <b>kleine Terz (3 HT)</b>, oben <b>grosse (4 HT)</b>.",
    merksatz: "💡 <b>Bau-Formel:</b> <b>Dur</b> = 4 + 3 HT (strahlend) • <b>Moll</b> = 3 + 4 HT (weich)!",
    noten: Array.of({ stufe: -2, farbe: "#9333ea", mitHals: true }, { stufe: 0, farbe: "#2563eb", mitHals: true }, { stufe: 2, farbe: "#16a34a", mitHals: true }),
    klangText: "🔊 C-Dur-Dreiklang (c’ – e’ – g’) anhören",
    toene: Array.of(60, 64, 67)
  },
  2: {
    titel: "41.2 Akkord-Dreher: Grundstellung, 1. & 2. Umkehrung",
    icon: "🔄",
    farbe: "#2563eb",
    text: "Wenn du den untersten Ton eines Dreiklangs eine Oktave nach oben schiebst, entsteht eine <b>Umkehrung</b>: Aus <b>c’–e’–g’</b> (Grundstellung) wird <b>e’–g’–c’’</b> (<b>1. Umkehrung = Sextakkord</b>) und dann <b>g’–c’’–e’’</b> (<b>2. Umkehrung = Quartsextakkord</b>)!",
    merksatz: "💡 <b>Wo sitzt der Grundton?</b> Ganz <b>unten</b> = Grundstellung • Ganz <b>oben</b> = 1. Umkehrung • In der <b>Mitte</b> = 2. Umkehrung!",
    noten: Array.of({ stufe: 0, farbe: "#2563eb", mitHals: true }, { stufe: 2, farbe: "#16a34a", mitHals: true }, { stufe: 5, farbe: "#9333ea", mitHals: true }),
    klangText: "🔊 1. Umkehrung / Sextakkord (e’ – g’ – c’’) anhören",
    toene: Array.of(64, 67, 72)
  },
  3: {
    titel: "41.3 Notenbild-Check: Dur, Moll & Umkehrungen erkennen",
    icon: "🎼",
    farbe: "#059669",
    text: "Im Notenbild verrät dir die <b>Stapelform</b> sofort die Stellung: Sitzen alle drei Noten wie ein ordentlicher Schneemann auf Linien oder in Lücken (<b>Terz + Terz</b>), ist es die <b>Grundstellung</b> – siehst du einen grösseren Sprung (eine <b>Quarte</b>), ist es eine <b>Umkehrung</b>!",
    merksatz: "💡 <b>Stapel-Blick:</b> Grosser Sprung <b>oben</b> = 1. Umkehrung (Sextakkord) • Grosser Sprung <b>unten</b> = 2. Umkehrung (Quartsextakkord)!",
    noten: Array.of({ stufe: 2, farbe: "#16a34a", mitHals: true }, { stufe: 5, farbe: "#9333ea", mitHals: true }, { stufe: 7, farbe: "#2563eb", mitHals: true }),
    klangText: "🔊 2. Umkehrung / Quartsextakkord (g’ – c’’ – e’’) anhören",
    toene: Array.of(55, 60, 64)
  },
  4: {
    titel: "41.4 Klang-Check: Strahlendes Dur oder weiches Moll?",
    icon: "🎧",
    farbe: "#d97706",
    text: "Hör genau auf den <b>mittleren Ton (die Terz)</b> eines Dreiklangs: Liegt er hoch (4 HT über dem Grundton), strahlt der Akkord hell in <b>Dur</b> – rückt er einen Halbton tiefer (3 HT), klingt derselbe Akkord sofort weich und nachdenklich in <b>Moll</b>!",
    merksatz: "💡 <b>Verwandlungs-Trick:</b> Nimm bei C-Dur (<b>c’–e’–g’</b>) das <b>e’</b> einen Halbton tiefer zu <b>es’</b> → schon hast du <b>c-Moll</b>!",
    noten: Array.of({ stufe: -2, farbe: "#9333ea", mitHals: true }, { stufe: 0, be: true, farbe: "#2563eb", mitHals: true }, { stufe: 2, farbe: "#16a34a", mitHals: true }),
    klangText: "🔊 c-Moll-Dreiklang (c’ – es’ – g’) anhören",
    toene: Array.of(60, 63, 67)
  },
  5: {
    titel: "41.5 Drachen-Dreiklang-Finale (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 8 Prüfungsfragen zu <b>Dur- & Moll-Dreiklängen und ihren Umkehrungen</b> mit deinen <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Dur = 4 + 3 HT · Moll = 3 + 4 HT · 1. Umkehrung = Sextakkord · 2. Umkehrung = Quartsextakkord!",
    noten: Array.of({ stufe: -1, farbe: "#9333ea", mitHals: true }, { stufe: 1, kreuz: true, farbe: "#2563eb", mitHals: true }, { stufe: 3, farbe: "#16a34a", mitHals: true }),
    klangText: "🔊 D-Dur-Dreiklang (d’ – fis’ – a’) anhören",
    toene: Array.of(62, 66, 69)
  }
};

function zeigeKap41Intro(nr, startFn) {
  const info = KAP41_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(41)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap41-intro-noten" style="max-width:460px; margin:6px auto;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" onclick="spieleKap41Dreiklang(${info.toene[0]}, ${info.toene[1]}, ${info.toene[2]})">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#faf5ff; border:2px solid #e9d5ff; border-radius:14px; padding:12px 16px; font-size:14px; color:#581c87; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap41-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof renderNotenSystem === "function") {
    renderNotenSystem("kap41-intro-noten", { schluessel: "violin", noten: info.noten });
  }
  document.getElementById("btn-kap41-intro-start").onclick = () => startFn();
}


// 41.1 Terz-Schicht-Baukasten: Dur (4+3 HT) vs. Moll (3+4 HT) – 8 Übungen
function starteKap41TerzBau(skipIntro = false) {
  if (!skipIntro) { zeigeKap41Intro(1, () => starteKap41TerzBau(true)); return; }
  const fragen = Array.of(
    {
      titel: "Bauplan für einen DUR-Dreiklang",
      beispiel: "Unten GROSSE Terz (4 HT) + oben KLEINE Terz (3 HT) = strahlendes Dur!",
      frage: "Aus welchen zwei Terzen besteht ein DUR-Dreiklang (von unten nach oben)?",
      opt: Array.of(
        "Unten grosse Terz (4 HT) + oben kleine Terz (3 HT)",
        "Unten kleine Terz (3 HT) + oben grosse Terz (4 HT)",
        "Zwei grosse Terzen (4 + 4 HT)",
        "Zwei kleine Terzen (3 + 3 HT)"
      ),
      richtig: 0,
      toene: Array.of(60, 64, 67)
    },
    {
      titel: "Bauplan für einen MOLL-Dreiklang",
      beispiel: "Unten KLEINE Terz (3 HT) + oben GROSSE Terz (4 HT) = weiches Moll!",
      frage: "Aus welchen zwei Terzen besteht ein MOLL-Dreiklang (von unten nach oben)?",
      opt: Array.of(
        "Unten grosse Terz (4 HT) + oben kleine Terz (3 HT)",
        "Unten kleine Terz (3 HT) + oben grosse Terz (4 HT)",
        "Zwei kleine Terzen (3 + 3 HT)",
        "Reine Quarte + reine Quinte"
      ),
      richtig: 1,
      toene: Array.of(60, 63, 67)
    },
    {
      titel: "Der Rahmen eines Dur- & Moll-Dreiklangs",
      beispiel: "4 + 3 = 7 Halbtonschritte · und 3 + 4 = auch 7 Halbtonschritte!",
      frage: "Welches Rahmen-Intervall bilden der unterste und der oberste Ton in Grundstellung?",
      opt: Array.of("Eine reine Quarte (5 HT)", "Eine grosse Sexte (9 HT)", "Eine reine Quinte (7 HT)", "Eine reine Oktave (12 HT)"),
      richtig: 2,
      toene: Array.of(60, 64, 67)
    },
    {
      titel: "C-Dur-Dreiklang untersuchen",
      beispiel: "c' – e' (4 HT = gr. 3) + e' – g' (3 HT = kl. 3)",
      frage: "Aus welchen drei Tönen besteht der C-Dur-Dreiklang?",
      opt: Array.of("c' – es' – g'", "c' – f' – a'", "c' – d' – g'", "c' – e' – g'"),
      richtig: 3,
      toene: Array.of(60, 64, 67)
    },
    {
      titel: "c-Moll-Dreiklang bauen",
      beispiel: "Aus C-Dur (c'–e'–g') wird c-Moll, indem der mittlere Ton (die Terz) 1 HT tiefer rückt!",
      frage: "Wie heissen die drei Töne von c-Moll?",
      opt: Array.of("c' – es' – g'", "c' – e' – g'", "c' – es' – ges'", "cis' – e' – gis'"),
      richtig: 0,
      toene: Array.of(60, 63, 67)
    },
    {
      titel: "D-Dur-Dreiklang bauen",
      beispiel: "d' → fis' (4 HT = gr. 3) + fis' → a' (3 HT = kl. 3)",
      frage: "Welcher Ton liegt in der Mitte des D-Dur-Dreiklangs (d' – ? – a')?",
      opt: Array.of("f' (ergibt d-Moll)", "fis' (ergibt D-Dur)", "g'", "e'"),
      richtig: 1,
      toene: Array.of(62, 66, 69)
    },
    {
      titel: "a-Moll-Dreiklang untersuchen",
      beispiel: "a' – c'' (3 HT = kl. 3) + c'' – e'' (4 HT = gr. 3) → alles weisse Tasten!",
      frage: "Welcher Dreiklang entsteht auf den weissen Tasten a – c' – e'?",
      opt: Array.of("A-Dur", "C-Dur", "a-Moll", "e-Moll"),
      richtig: 2,
      toene: Array.of(57, 60, 64)
    },
    {
      titel: "F-Dur-Dreiklang bauen",
      beispiel: "f' → a' (4 HT = gr. 3) + a' → c'' (3 HT = kl. 3)",
      frage: "Welche drei Töne bilden den F-Dur-Dreiklang?",
      opt: Array.of("f' – as' – c''", "f' – g' – c''", "f' – a' – h'", "f' – a' – c''"),
      richtig: 3,
      toene: Array.of(53, 57, 60)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap41_1", 140, "Terz-Baumeister:in! 🧱🐉", "8 von 8! Du baust jeden Dur- (4+3) und Moll-Dreiklang (3+4) sicher aus Terzen!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap41_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>41.1 Terz-Schicht-Baukasten</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#faf5ff; border:2px solid #9333ea; border-radius:14px; padding:12px; margin:8px 0;">
          <div style="font-size:17px; font-weight:900; color:#7e22ce;">${akt.titel}</div>
          <div style="font-size:13px; color:#581c87; margin-top:4px;">${akt.beispiel}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap41Dreiklang(${akt.toene[0]}, ${akt.toene[1]}, ${akt.toene[2]})">🔊 Dreiklang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Dur = 4 + 3 HT · Moll = 3 + 4 HT"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap41_1 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap41Dreiklang(akt.toene[0], akt.toene[1], akt.toene[2]);
      idx++;
      render("Akkord-Treffer! 🧱✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau auf die Terz-Reihenfolge: Dur = 4 + 3 HT, Moll = 3 + 4 HT! ❌");
    }
  };
  render();
}
// 41.2 Akkord-Dreher: Grundstellung, 1. Umkehrung (Sextakkord) & 2. Umkehrung (Quartsextakkord) – 8 Übungen
function starteKap41Umkehrung(skipIntro = false) {
  if (!skipIntro) { zeigeKap41Intro(2, () => starteKap41Umkehrung(true)); return; }
  const fragen = Array.of(
    {
      titel: "Grundstellung (Terz + Terz)",
      beispiel: "z. B. C-Dur: c' – e' – g' (Grundton C liegt ganz unten!)",
      frage: "Welcher Ton liegt bei einem Dreiklang in GRUNDSTELLUNG ganz unten?",
      opt: Array.of(
        "Der Grundton (z. B. c' bei C-Dur)",
        "Die Terz (z. B. e' bei C-Dur)",
        "Die Quinte (z. B. g' bei C-Dur)",
        "Immer der höchste Ton"
      ),
      richtig: 0,
      toene: Array.of(60, 64, 67)
    },
    {
      titel: "1. Umkehrung = Sextakkord (Terz + Quarte)",
      beispiel: "Wir schieben das untere c' nach oben → e' – g' – c'' (Abstand e' bis c'' = Sexte!)",
      frage: "Welche Töne (von unten nach oben) bilden die 1. UMKEHRUNG von C-Dur?",
      opt: Array.of("c' – e' – g'", "e' – g' – c''", "g' – c'' – e''", "c' – g' – e''"),
      richtig: 1,
      toene: Array.of(64, 67, 72)
    },
    {
      titel: "2. Umkehrung = Quartsextakkord (Quarte + Terz)",
      beispiel: "Wir schieben auch das e' nach oben → g' – c'' – e'' (unten Quarte g'–c'', oben Terz c''–e''!)",
      frage: "Welche Töne (von unten nach oben) bilden die 2. UMKEHRUNG von C-Dur?",
      opt: Array.of("c' – e' – g'", "e' – g' – c''", "g' – c'' – e''", "g' – h' – d''"),
      richtig: 2,
      toene: Array.of(55, 60, 64)
    },
    {
      titel: "Warum heisst die 1. Umkehrung «Sextakkord»?",
      beispiel: "Bei e' – g' – c'' bildet der Rahmen von unten nach oben eine Sexte (e' → c'')!",
      frage: "Welches Rahmen-Intervall bildet die 1. Umkehrung (z. B. e' → c'')?",
      opt: Array.of("Eine Quinte (5)", "Eine Oktave (8)", "Eine Sekunde (2)", "Eine Sexte (6)"),
      richtig: 3,
      toene: Array.of(64, 67, 72)
    },
    {
      titel: "Warum heisst die 2. Umkehrung «Quartsextakkord»?",
      beispiel: "Bei g' – c'' – e'' liegt unten eine Quarte (g'→c'') und der Rahmen ist eine Sexte (g'→e'')!",
      frage: "Welches Intervall liegt bei der 2. Umkehrung (g' – c'' – e'') UNTEN zwischen den ersten zwei Tönen?",
      opt: Array.of("Eine Quarte (g' → c'')", "Eine Terz (g' → h')", "Eine Sekunde", "Eine Septime"),
      richtig: 0,
      toene: Array.of(55, 60, 64)
    },
    {
      titel: "Umkehrung erkennen: a' – c'' – f''",
      beispiel: "Unten Terz (a'–c''), oben Quarte (c''–f'') → der Grundton F liegt ganz oben!",
      frage: "Welche Stellung von F-Dur ist a' – c'' – f''?",
      opt: Array.of("Grundstellung (f'–a'–c'')", "1. Umkehrung / Sextakkord (a'–c''–f'')", "2. Umkehrung / Quartsextakkord (c''–f''–a'')", "Kein F-Dur-Akkord"),
      richtig: 1,
      toene: Array.of(57, 60, 65)
    },
    {
      titel: "Umkehrung erkennen: d' – g' – h'",
      beispiel: "Unten Quarte (d'–g'), oben Terz (g'–h') → der Grundton G liegt in der Mitte!",
      frage: "Welche Stellung von G-Dur ist d' – g' – h'?",
      opt: Array.of("Grundstellung (g'–h'–d'')", "1. Umkehrung (h'–d''–g'')", "2. Umkehrung / Quartsextakkord (d'–g'–h')", "Kein G-Dur-Akkord"),
      richtig: 2,
      toene: Array.of(50, 55, 59)
    },
    {
      titel: "Drachen-Merktrick für alle Umkehrungen",
      beispiel: "Schau, wo der GRUNDTON liegt: Unten = Grundstellung · Oben = 1. Umkehrung · Mitte = 2. Umkehrung!",
      frage: "Wo liegt der Grundton bei der 2. Umkehrung (Quartsextakkord)?",
      opt: Array.of(
        "Ganz unten",
        "Ganz oben",
        "In der Mitte (über der Quarte!)",
        "Er fehlt komplett"
      ),
      richtig: 2,
      toene: Array.of(55, 60, 64)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap41_2", 150, "Akkord-Dreher-Profi! 🔄🐉", "8 von 8! Du beherrschst Grundstellung, 1. Umkehrung (Sextakkord) und 2. Umkehrung (Quartsextakkord)!");
      return;
    }
    const akt = fragen[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap41_2(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>41.2 Akkord-Dreher</span><span>Schritt ${idx + 1} / ${fragen.length}</span></div>
        <div style="background:#faf5ff; border:2px solid #9333ea; border-radius:14px; padding:12px; margin:8px 0;">
          <div style="font-size:17px; font-weight:900; color:#7e22ce;">${akt.titel}</div>
          <div style="font-size:13px; color:#581c87; margin-top:4px;">${akt.beispiel}</div>
        </div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap41Dreiklang(${akt.toene[0]}, ${akt.toene[1]}, ${akt.toene[2]})">🔊 Umkehrung anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Grundton unten = Grundstellung · oben = 1. Umkehrung · Mitte = 2. Umkehrung"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap41_2 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap41Dreiklang(akt.toene[0], akt.toene[1], akt.toene[2]);
      idx++;
      render("Dreh-Treffer! 🔄✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau, wo der Grundton sitzt (unten, oben oder in der Mitte)! ❌");
    }
  };
  render();
}
// 41.3 Notenbild-Check: Dur, Moll & Umkehrungen im Violinschlüssel erkennen – 8 Übungen
function starteKap41Noten(skipIntro = false) {
  if (!skipIntro) { zeigeKap41Intro(3, () => starteKap41Noten(true)); return; }
  const aufgaben = Array.of(
    {
      noten: Array.of(
        { stufe: -2, farbe: "#9333ea", mitHals: true },
        { stufe: 0, farbe: "#2563eb", mitHals: true },
        { stufe: 2, farbe: "#16a34a", mitHals: true }
      ),
      frage: "c' – e' – g': Drei Noten sauber auf Linien gestapelt (Terz + Terz). Was ist das?",
      opt: Array.of("C-Dur Grundstellung", "C-Dur 1. Umkehrung (Sextakkord)", "c-Moll Grundstellung", "C-Dur 2. Umkehrung"),
      richtig: 0,
      toene: Array.of(60, 64, 67)
    },
    {
      noten: Array.of(
        { stufe: -2, farbe: "#9333ea", mitHals: true },
        { stufe: 0, be: true, farbe: "#2563eb", mitHals: true },
        { stufe: 2, farbe: "#16a34a", mitHals: true }
      ),
      frage: "c' – es' – g': Das ♭ vor dem mittleren Ton macht die untere Terz klein (3 + 4 HT)!",
      opt: Array.of("C-Dur Grundstellung", "c-Moll Grundstellung", "c-Moll 1. Umkehrung", "F-Dur Grundstellung"),
      richtig: 1,
      toene: Array.of(60, 63, 67)
    },
    {
      noten: Array.of(
        { stufe: 0, farbe: "#2563eb", mitHals: true },
        { stufe: 2, farbe: "#16a34a", mitHals: true },
        { stufe: 5, farbe: "#9333ea", mitHals: true }
      ),
      frage: "e' – g' – c'': Unten eng (Terz), oben ein grosser Sprung (Quarte) zum c''!",
      opt: Array.of("C-Dur Grundstellung", "C-Dur 2. Umkehrung (Quartsextakkord)", "C-Dur 1. Umkehrung (Sextakkord)", "e-Moll Grundstellung"),
      richtig: 2,
      toene: Array.of(64, 67, 72)
    },
    {
      noten: Array.of(
        { stufe: 2, farbe: "#16a34a", mitHals: true },
        { stufe: 5, farbe: "#9333ea", mitHals: true },
        { stufe: 7, farbe: "#2563eb", mitHals: true }
      ),
      frage: "g' – c'' – e'': Unten der grosse Quartsprung (g'–c''), oben die Terz (c''–e'')!",
      opt: Array.of("G-Dur Grundstellung", "C-Dur 1. Umkehrung", "e-Moll 1. Umkehrung", "C-Dur 2. Umkehrung (Quartsextakkord)"),
      richtig: 3,
      toene: Array.of(55, 60, 64)
    },
    {
      noten: Array.of(
        { stufe: 1, farbe: "#9333ea", mitHals: true },
        { stufe: 3, farbe: "#2563eb", mitHals: true },
        { stufe: 5, farbe: "#16a34a", mitHals: true }
      ),
      frage: "f' – a' – c'': Alle drei Noten ordentlich in Zwischenräumen gestapelt (4 + 3 HT)!",
      opt: Array.of("F-Dur Grundstellung", "f-Moll Grundstellung", "F-Dur 1. Umkehrung", "a-Moll Grundstellung"),
      richtig: 0,
      toene: Array.of(53, 57, 60)
    },
    {
      noten: Array.of(
        { stufe: 3, farbe: "#2563eb", mitHals: true },
        { stufe: 5, farbe: "#16a34a", mitHals: true },
        { stufe: 8, farbe: "#9333ea", mitHals: true }
      ),
      frage: "a' – c'' – f'': Unten Terz (a'–c''), oben Quarte (c''–f''). Grundton F liegt ganz oben!",
      opt: Array.of("a-Moll Grundstellung", "F-Dur 1. Umkehrung (Sextakkord)", "F-Dur 2. Umkehrung", "C-Dur 1. Umkehrung"),
      richtig: 1,
      toene: Array.of(57, 60, 65)
    },
    {
      noten: Array.of(
        { stufe: -1, farbe: "#9333ea", mitHals: true },
        { stufe: 1, kreuz: true, farbe: "#2563eb", mitHals: true },
        { stufe: 3, farbe: "#16a34a", mitHals: true }
      ),
      frage: "d' – fis' – a': Durch das ♯ vor fis' entsteht unten die grosse Terz (4 + 3 HT)!",
      opt: Array.of("d-Moll Grundstellung", "G-Dur 2. Umkehrung", "D-Dur Grundstellung", "fis-Moll Grundstellung"),
      richtig: 2,
      toene: Array.of(62, 66, 69)
    },
    {
      noten: Array.of(
        { stufe: -1, farbe: "#16a34a", mitHals: true },
        { stufe: 2, farbe: "#9333ea", mitHals: true },
        { stufe: 4, farbe: "#2563eb", mitHals: true }
      ),
      frage: "d' – g' – h': Unten Quarte (d'–g'), oben Terz (g'–h'). Der Grundton G liegt in der Mitte!",
      opt: Array.of("d-Moll Grundstellung", "G-Dur Grundstellung", "h-Moll 1. Umkehrung", "G-Dur 2. Umkehrung (Quartsextakkord)"),
      richtig: 3,
      toene: Array.of(50, 55, 59)
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap41_3", 160, "Noten-Akkord-Profi! 🎼🐉", "8 von 8! Du erkennst Dur, Moll und alle Umkehrungen sofort an der Stapelform im Notenbild!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap41_3(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>41.3 Notenbild-Check</span><span>Akkord ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="max-width:440px; margin:8px auto;"><div id="kap41-3-svg"></div></div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap41Dreiklang(${akt.toene}, ${akt.toene}, ${akt.toene})">🔊 Dreiklang anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schneemann (Terz+Terz) = Grundstellung · grosser Abstand oben = 1. Umkehrung · unten = 2. Umkehrung"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;

    if (typeof renderNotenSystem === "function") {
      renderNotenSystem("kap41-3-svg", { schluessel: "violin", noten: akt.noten });
    }
  };

  window.checkKap41_3 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap41Dreiklang(akt.toene, akt.toene, akt.toene);
      idx++;
      render("Notenbild-Treffer! 🎼✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau, wo der grössere Abstand (die Quarte) im Notenbild liegt! ❌");
    }
  };
  render();
}
// 41.4 Klang-Check: Dur oder Moll? (8 Übungen in warmer Mittellage)
function starteKap41Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap41Intro(4, () => starteKap41Hoeren(true)); return; }

  const runden = Array.of(
    {
      frage: "Hör genau hin (c' – e' – g'): Klingt dieser Dreiklang strahlend & fröhlich (Dur) oder weich & nachdenklich (Moll)?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 0,
      toene: Array.of(60, 64, 67)
    },
    {
      frage: "Und wie klingt dieser Dreiklang (c' – es' – g') in derselben Lage?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 1,
      toene: Array.of(60, 63, 67)
    },
    {
      frage: "Hör auf d' – f' – a': Welchen Charakter hat dieser Dreiklang?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 1,
      toene: Array.of(62, 65, 69)
    },
    {
      frage: "Jetzt mit grosser Terz unten (d' – fis' – a'): Dur oder Moll?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 0,
      toene: Array.of(62, 66, 69)
    },
    {
      frage: "Hör auf f – a – c': Strahlendes Dur oder sanftes Moll?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 0,
      toene: Array.of(53, 57, 60)
    },
    {
      frage: "Jetzt f – as – c': Welche Klangfarbe hörst du?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 1,
      toene: Array.of(53, 56, 60)
    },
    {
      frage: "Hör auf g – b – d': Dur-Strahlen oder weiches Moll?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 1,
      toene: Array.of(55, 58, 62)
    },
    {
      frage: "Letzter Klang-Check (g – h – d'): Welcher Dreiklang erklingt zum Schluss?",
      opt: Array.of("Dur-Dreiklang (strahlend · 4 + 3 HT)", "Moll-Dreiklang (weich · 3 + 4 HT)"),
      richtig: 0,
      toene: Array.of(55, 59, 62)
    }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap41Dreiklang(runden[idx].toene[0], runden[idx].toene[1], runden[idx].toene[2]);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap41_4", 170, "Akkord-Gehör-Profi! 🎧🐉", "8 von 8! Du hörst Dur- und Moll-Dreiklänge sofort an ihrer Klangfarbe heraus!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap41_4(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>41.4 Klang-Check: Dur oder Moll?</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:40px; margin:4px 0;">🎧🎹</div>
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#9333ea;" onclick="hoereKap41_4()">🔊 Dreiklang nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Lausche zuerst auf die 3 Einzeltöne und dann auf den vollen Akkord!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.hoereKap41_4 = spieleAkt;

  window.checkKap41_4 = (optIdx) => {
    if (optIdx === runden[idx].richtig) {
      idx++;
      render("Goldenes Akkord-Gehör! 🎧✅");
      if (idx < runden.length) setTimeout(spieleAkt, 550);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal genau auf den mittleren Ton (die Terz): hell & offen = Dur, weich & ernst = Moll! ❌");
    }
  };
  render();
  setTimeout(spieleAkt, 300);
}
// 41.5 Drachen-Dreiklang-Finale (8 Übungen mit 3 Herzen!)
function starteKap41Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap41Intro(5, () => starteKap41Finale(true)); return; }
  const fragen = Array.of(
    {
      frage: "Prüfung 1: Aus welchen Terzen besteht ein DUR-Dreiklang (von unten nach oben)?",
      opt: Array.of(
        "Unten grosse Terz (4 HT) + oben kleine Terz (3 HT)",
        "Unten kleine Terz (3 HT) + oben grosse Terz (4 HT)",
        "Zwei grosse Terzen (4 + 4 HT)",
        "Zwei kleine Terzen (3 + 3 HT)"
      ),
      richtig: 0,
      toene: Array.of(60, 64, 67)
    },
    {
      frage: "Prüfung 2: Aus welchen Terzen besteht ein MOLL-Dreiklang (von unten nach oben)?",
      opt: Array.of(
        "Unten grosse Terz (4 HT) + oben kleine Terz (3 HT)",
        "Unten kleine Terz (3 HT) + oben grosse Terz (4 HT)",
        "Zwei kleine Terzen (3 + 3 HT)",
        "Reine Quarte + reine Quinte"
      ),
      richtig: 1,
      toene: Array.of(60, 63, 67)
    },
    {
      frage: "Prüfung 3: Wie lauten die drei Töne von G-Dur in Grundstellung?",
      opt: Array.of("g' – b' – d''", "g' – c'' – d''", "g' – h' – d''", "g' – h' – dis''"),
      richtig: 2,
      toene: Array.of(55, 59, 62)
    },
    {
      frage: "Prüfung 4: Wie heisst die 1. Umkehrung eines Dreiklangs (z. B. e' – g' – c'') auch?",
      opt: Array.of("Quartsextakkord", "Septakkord", "Grundakkord", "Sextakkord (weil der Rahmen eine Sexte ist)"),
      richtig: 3,
      toene: Array.of(64, 67, 72)
    },
    {
      frage: "Prüfung 5: Wie heisst die 2. Umkehrung eines Dreiklangs (z. B. g' – c'' – e'') auch?",
      opt: Array.of("Quartsextakkord (unten Quarte, Rahmen Sexte)", "Sextakkord", "Terzakkord", "Oktavakkord"),
      richtig: 0,
      toene: Array.of(55, 60, 64)
    },
    {
      frage: "Prüfung 6: Wo liegt der Grundton bei der 1. Umkehrung (z. B. e' – g' – c'')?",
      opt: Array.of("Ganz unten", "Ganz oben (hier das c'')", "In der Mitte", "Gar nicht im Akkord"),
      richtig: 1,
      toene: Array.of(64, 67, 72)
    },
    {
      frage: "Prüfung 7: Welche Stellung von C-Dur ist g' – c'' – e''?",
      opt: Array.of("Grundstellung", "1. Umkehrung (Sextakkord)", "2. Umkehrung (Quartsextakkord)", "Kein C-Dur-Dreiklang"),
      richtig: 2,
      toene: Array.of(55, 60, 64)
    },
    {
      frage: "Prüfung 8: Wie machst du aus einem Dur-Dreiklang (c' – e' – g') ganz schnell einen Moll-Dreiklang?",
      opt: Array.of(
        "Den Grundton (c') einen Halbton höher schieben",
        "Die Quinte (g') weglassen",
        "Alle drei Töne verdoppeln",
        "Den mittleren Ton (die Terz e') einen Halbton tiefer machen (→ es')"
      ),
      richtig: 3,
      toene: Array.of(60, 63, 67)
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🐉</div><h2>Drachen-Prüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap41Finale(true)">Dreiklang-Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap41_5", 220, "Drachen-Dreiklang-Meister:in! 🏆🐉", "8 von 8! Du beherrschst Dur- & Moll-Dreiklänge sowie Grundstellung, 1. und 2. Umkehrung!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap41_5(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Drachen-Dreiklang-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:40px; margin:2px 0;">🐉🎹🏆</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Dur = 4 + 3 HT · Moll = 3 + 4 HT · 1. Umk. = Sextakkord · 2. Umk. = Quartsextakkord"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap41_5 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap41Dreiklang(akt.toene, akt.toene, akt.toene);
      idx++;
      render("Dreiklang-Treffer! 🐉✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
