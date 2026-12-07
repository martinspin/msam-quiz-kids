// =========================================================
// KAPITEL 27: Das verzauberte Tasten-Labyrinth (Klaviatur)
// =========================================================

const KAP27_GEHEIMTUEREN = Array.of(
  { name: "eis", rest: 5, hinweis: "Geh von e einen Halbton hoch (#) -> weisse Taste f!" },
  { name: "his", rest: 0, hinweis: "Geh von h einen Halbton hoch (#) -> weisse Taste c!" },
  { name: "ces", rest: 11, hinweis: "Geh von c einen Halbton tief (b) -> weisse Taste h!" },
  { name: "fes", rest: 4, hinweis: "Geh von f einen Halbton tief (b) -> weisse Taste e!" }
);

const KAP27_ALLE_TOENE = Array.of(
  { name: "c", rest: 0 }, { name: "cis", rest: 1 }, { name: "des", rest: 1 },
  { name: "d", rest: 2 }, { name: "dis", rest: 3 }, { name: "es", rest: 3 },
  { name: "e", rest: 4 }, { name: "fes", rest: 4 }, { name: "eis", rest: 5 },
  { name: "f", rest: 5 }, { name: "fis", rest: 6 }, { name: "ges", rest: 6 },
  { name: "g", rest: 7 }, { name: "gis", rest: 8 }, { name: "as", rest: 8 },
  { name: "a", rest: 9 }, { name: "ais", rest: 10 }, { name: "b", rest: 10 },
  { name: "h", rest: 11 }, { name: "ces", rest: 11 }, { name: "his", rest: 0 }
);

function spieleKap27Ton(midi) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();
  const t0 = ctx.currentTime + 0.01;
  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.38);
}
const KAP27_INTROS = {
  1: {
    titel: "27.1 Die 4 Geheimtüren: eis, his, ces &amp; fes 🚪",
    icon: "🚪",
    farbe: "#7c3aed",
    text: "Auf der unbeschrifteten Klaviatur öffnen 4 Geheimnamen direkt weisse Nachbartasten: <b>eis = f</b> (1 Schritt über e), <b>his = c</b> (1 Schritt über h), <b>ces = h</b> (1 Schritt unter c) und <b>fes = e</b> (1 Schritt unter f)!",
    merksatz: "💡 <b>Labyrinth-Kompass:</b> <b>♯ (-is)</b> = 1 Taste nach <b>rechts</b> • <b>♭ (-es)</b> = 1 Taste nach <b>links</b>!",
    highlight: Array.of(60, 64, 65, 71),
    namen: true
  },
  2: {
    titel: "27.2 Tasten-Fährtenleser: Leuchtende Taste → Geheimname 👣",
    icon: "👣",
    farbe: "#6d28d9",
    text: "Eine weisse Taste im Labyrinth leuchtet auf – jetzt liest du die Spur rückwärts! Überlege, welcher Nachbarbuchstabe durch <b>♯ (+1 nach rechts)</b> oder <b>♭ (-1 nach links)</b> genau auf dieser Taste landet.",
    merksatz: "💡 <b>Spuren-Trick:</b> Leuchtet <b>f</b> → <i>eis</i> • leuchtet <b>c</b> → <i>his</i> • leuchtet <b>h</b> → <i>ces</i> • leuchtet <b>e</b> → <i>fes</i>!",
    highlight: Array.of(65, 71),
    namen: false
  },
  3: {
    titel: "27.3 Berggeist-Schalter: Schwarze &amp; geheime weisse Tasten 👻",
    icon: "👻",
    farbe: "#4f46e5",
    text: "Der Berggeist mischt normale Vorzeichen-Töne (<b>fis, b, es, gis</b> auf schwarzen Tasten) mit unseren 4 Geheimtüren (<b>eis, his, ces, fes</b> auf weissen Tasten)!",
    merksatz: "💡 <b>Berggeist-Regel:</b> Schau immer, ob rechts/links eine <b>schwarze Taste</b> liegt – oder ob du direkt auf einer weissen Nachbartaste landest!",
    highlight: Array.of(63, 64, 65, 66),
    namen: false
  },
  4: {
    titel: "27.4 Doppelgänger-Jagd: Zwei Namen, eine Taste 🎯",
    icon: "🎯",
    farbe: "#0d9488",
    text: "Im Tasten-Labyrinth hat fast jede Taste einen <b>Doppelgänger-Namen</b> (enharmonische Verwechslung): <b>cis = des</b>, <b>ais = b</b>, aber auch <b>eis = f</b> und <b>ces = h</b>!",
    merksatz: "💡 <b>Zwilling-Check:</b> Tippe die leuchtende Taste an und schau, welcher Ton <b>links (-is)</b> und welcher <b>rechts (-es)</b> daneben liegt!",
    highlight: Array.of(61, 70),
    namen: false
  },
  5: {
    titel: "27.5 Gipfel-Tasten-Sprint (10 Töne querbeet) ⚡",
    icon: "⚡",
    farbe: "#2563eb",
    text: "Jetzt geht es im Sprint über alle <b>10 Töne</b> quer durchs Labyrinth – weisse Stammtöne (<b>d, g</b>), schwarze Tasten (<b>des, fis, b, gis</b>) und alle 4 Geheimtüren (<b>eis, his, ces, fes</b>)!",
    merksatz: "💡 <b>Sprint-Tipp:</b> Orientiere dich immer blitzschnell an den <b>Zwillingen (c–d–e)</b> und <b>Drillingen (f–g–a–h)</b>!",
    highlight: Array.of(60, 65),
    namen: false
  },
  6: {
    titel: "27.6 Labyrinth-Meisterprüfung (mit 3 Herzen!) 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Alle <b>8 Labyrinth-Wächter</b> stellen sich dir in den Weg! Finde jeden gesuchten Ton ohne Notennamen auf der Klaviatur – du hast <b>3 Herzen ❤️❤️❤️</b> für das Meister-Abzeichen!",
    merksatz: "💡 <b>Prüfungs-Spickzettel:</b> <b>eis = f</b> • <b>his = c</b> • <b>ces = h</b> • <b>fes = e</b> • deutsches <b>b = ais</b>!",
    highlight: Array.of(60, 64, 65, 71),
    namen: false
  }
};

function zeigeKap27Intro(nr, startFn) {
  const info = KAP27_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(27)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap27-intro-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:12px auto 14px;">${info.text}</p>
        <div style="background:#f5f3ff; border:2px solid #ddd6fe; border-radius:14px; padding:12px 16px; font-size:14px; color:#2e1065; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap27-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof baueKlaviatur === "function") {
    baueKlaviatur("kap27-intro-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: info.highlight,
      zeigeNotennamen: info.namen,
      onKeyClick: (midi) => spieleKap27Ton(midi)
    });
  }
  document.getElementById("btn-kap27-intro-start").onclick = () => startFn();
}

// 27.1 Die 4 Geheimtüren: Triff eis, his, ces und fes auf der Klaviatur!
function starteKap27Geheimtueren(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(1, () => starteKap27Geheimtueren(true)); return; }
  const runden = Array.of(
    KAP27_GEHEIMTUEREN[0], KAP27_GEHEIMTUEREN[1],
    KAP27_GEHEIMTUEREN[2], KAP27_GEHEIMTUEREN[3],
    KAP27_GEHEIMTUEREN[1], KAP27_GEHEIMTUEREN[3],
    KAP27_GEHEIMTUEREN[0], KAP27_GEHEIMTUEREN[2]
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap27_1", 120, "Tür-Öffner:in! 🚪🗝️", "Alle 4 Geheimtüren (eis, his, ces, fes) auf der Klaviatur geknackt!");
      return;
    }
    const akt = runden[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>27.1 Die 4 Geheimtüren</span><span>Tür ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:46px; margin:2px 0;">🚪🔑</div>
        <h2>Öffne Geheimtür: <span style="color:#7c3aed; font-size:32px;">${akt.name}</span></h2>
        <div id="kap27-1-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Tippe die richtige Taste auf der Klaviatur an!"}</p>
      </div>`;

    baueKlaviatur("kap27-1-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap27Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Klick! Geheimtür offen! 🚪✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render(`Falsche Taste! Tipp: ${akt.hinweis} ❌`);
        }
      }
    });
  };
  render();
}
// 27.2 Tasten-Fährtenleser: Eine Taste leuchtet -> Welcher Geheimname passt?
function starteKap27Faehrtenleser(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(2, () => starteKap27Faehrtenleser(true)); return; }
  const runden = Array.of(
    { midi: 65, richtig: "eis", opt: Array.of("eis", "fes", "his", "ces") },
    { midi: 71, richtig: "ces", opt: Array.of("ces", "his", "eis", "fes") },
    { midi: 60, richtig: "his", opt: Array.of("his", "ces", "fes", "eis") },
    { midi: 64, richtig: "fes", opt: Array.of("fes", "eis", "ces", "his") },
    { midi: 72, richtig: "his", opt: Array.of("his", "eis", "ces", "fes") },
    { midi: 65, richtig: "eis", opt: Array.of("eis", "his", "fes", "ces") }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap27_2", 140, "Fährtenleser-Profi! 👣🎹", "Du erkennst sofort, welche Geheimnamen (eis, his, ces, fes) zu den leuchtenden Tasten gehören!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o) =>
      `<button type="button" class="answer-btn" style="font-size:20px; font-weight:900; text-align:center;" onclick="checkKap27_2('${o}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>27.2 Tasten-Fährtenleser</span><span>Spur ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:44px; margin:2px 0;">👣🔍</div>
        <h2>Welcher Geheimname gehört zur leuchtenden Taste?</h2>
        <div id="kap27-2-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau genau, welche weisse Taste leuchtet!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    baueKlaviatur("kap27-2-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: Array.of(akt.midi),
      zeigeNotennamen: false,
      onKeyClick: (m) => spieleKap27Ton(m)
    });
  };

  window.checkKap27_2 = (wahl) => {
    if (wahl === runden[idx].richtig) {
      spieleKap27Ton(runden[idx].midi);
      idx++;
      render("Spur richtig gelesen! 👣✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Falscher Geheimname – überleg, welcher Stammton einen Halbton daneben liegt! ❌");
    }
  };
  render();
}
// 27.3 Berggeist-Schalter: Schwarze (#/b) und geheime weisse (eis/his/ces/fes) Tasten gemischt!
function starteKap27Berggeist(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(3, () => starteKap27Berggeist(true)); return; }
  const runden = Array.of(
    { name: "fis", rest: 6 },
    { name: "eis", rest: 5 },
    { name: "b", rest: 10 },
    { name: "ces", rest: 11 },
    { name: "es", rest: 3 },
    { name: "his", rest: 0 },
    { name: "gis", rest: 8 },
    { name: "fes", rest: 4 }
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap27_3", 150, "Berggeist-Bezwinger:in! 👻🎹", "Du triffst sowohl die schwarzen Tasten als auch eis, his, ces und fes ohne Zögern!");
      return;
    }
    const akt = runden[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>27.3 Berggeist-Schalter</span><span>Schalter ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:46px; margin:2px 0;">👻⚡</div>
        <h2>Aktiviere Schalter: <span style="color:#7c3aed; font-size:32px;">${akt.name}</span></h2>
        <div id="kap27-3-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schwarze Taste oder geheime weisse Taste? Tippe richtig!"}</p>
      </div>`;

    baueKlaviatur("kap27-3-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap27Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Schalter umgelegt! 👻✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Daneben! Schau genau, ob eine schwarze Taste dazwischen liegt oder nicht! ❌");
        }
      }
    });
  };
  render();
}
// 27.4 Doppelgänger-Jagd: Zwei Namen für dieselbe Taste finden!
function starteKap27Doppelgaenger(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(4, () => starteKap27Doppelgaenger(true)); return; }
  const runden = Array.of(
    { name: "eis", midi: 65, richtig: "f", opt: Array.of("f", "fis", "es", "e") },
    { name: "cis", midi: 61, richtig: "des", opt: Array.of("des", "d", "ces", "es") },
    { name: "ces", midi: 71, richtig: "h", opt: Array.of("h", "b", "c", "ais") },
    { name: "ais", midi: 70, richtig: "b", opt: Array.of("b", "h", "as", "a") },
    { name: "fes", midi: 64, richtig: "e", opt: Array.of("e", "f", "es", "fis") },
    { name: "his", midi: 60, richtig: "c", opt: Array.of("c", "cis", "h", "ces") }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap27_4", 160, "Doppelgänger-Jäger:in! 🎯🪞", "Du durchschaust jeden musikalischen Zwilling auf der Klaviatur!");
      return;
    }
    const akt = runden[idx];
    const btns = akt.opt.map((o) =>
      `<button type="button" class="answer-btn" style="font-size:20px; font-weight:900; text-align:center;" onclick="checkKap27_4('${o}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>27.4 Doppelgänger-Jagd</span><span>Zwilling ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:44px; margin:2px 0;">🎯🪞</div>
        <h2>Wer teilt sich diese Taste mit <span style="color:#7c3aed; font-size:28px;">${akt.name}</span>?</h2>
        <div id="kap27-4-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf die leuchtende Taste: Welcher zweite Name gehört genau dorthin?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    baueKlaviatur("kap27-4-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: Array.of(akt.midi),
      zeigeNotennamen: false,
      onKeyClick: (m) => spieleKap27Ton(m)
    });
  };

  window.checkKap27_4 = (wahl) => {
    if (wahl === runden[idx].richtig) {
      spieleKap27Ton(runden[idx].midi);
      idx++;
      render("Volltreffer! Exakt dieselbe Taste! 🎯✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Nicht ganz – tippe mal auf die leuchtende Taste und schau links und rechts daneben! ❌");
    }
  };
  render();
}
// 27.5 Gipfel-Tasten-Sprint: 10 gemischte Töne (weiss, schwarz & eis/his/ces/fes) treffen!
function starteKap27Sprint(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(5, () => starteKap27Sprint(true)); return; }
  const aufgaben = Array.of(
    { name: "eis", rest: 5 },
    { name: "des", rest: 1 },
    { name: "g", rest: 7 },
    { name: "ces", rest: 11 },
    { name: "fis", rest: 6 },
    { name: "fes", rest: 4 },
    { name: "b", rest: 10 },
    { name: "his", rest: 0 },
    { name: "gis", rest: 8 },
    { name: "d", rest: 2 }
  );
  let idx = 0;

  const render = (fb = "", leuchtMidi = -1) => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap27_5", 180, "Tasten-Sprinter:in! ⚡🎹", "10 von 10 Tönen querbeet über alle weissen, schwarzen und geheimen Tasten gemeistert!");
      return;
    }
    const akt = aufgaben[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>27.5 Gipfel-Tasten-Sprint</span><span>Sprint ${idx + 1} / ${aufgaben.length}</span></div>
        <div style="font-size:44px; margin:2px 0;">⚡🏔️</div>
        <h2>Triff Taste: <span style="color:#7c3aed; font-size:32px;">${akt.name}</span></h2>
        <div id="kap27-5-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Bleib konzentriert – jeder Ton kann dran sein!"}</p>
      </div>`;

    baueKlaviatur("kap27-5-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap27Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Sauber getroffen! ⚡✅", midi);
        } else {
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Knapp vorbei – schau nochmal genau auf den Namen! ❌");
        }
      }
    });
  };
  render();
}
// 27.6 Labyrinth-Meisterprüfung: Alle Tasten im Finale (3 Herzen!)
function starteKap27Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap27Intro(6, () => starteKap27Finale(true)); return; }
  const fragen = Array.of(
    { name: "eis", rest: 5, text: "Prüfung 1: Zeig den Ausgang für «eis»!" },
    { name: "es", rest: 3, text: "Prüfung 2: Wo versteckt sich «es»?" },
    { name: "ces", rest: 11, text: "Prüfung 3: Öffne das Tor «ces»!" },
    { name: "fis", rest: 6, text: "Prüfung 4: Triff das «fis»!" },
    { name: "fes", rest: 4, text: "Prüfung 5: Finde «fes» im Labyrinth!" },
    { name: "b", rest: 10, text: "Prüfung 6: Drücke das deutsche «b»!" },
    { name: "his", rest: 0, text: "Prüfung 7: Wo steckt «his»?" },
    { name: "as", rest: 8, text: "Prüfung 8: Letzter Wächter – triff «as»!" }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "", leuchtMidi = -1) => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Im Tasten-Labyrinth verirrt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Durchlauf!</p><button type="button" class="btn-primary" onclick="starteKap27Finale(true)">Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap27_6", 210, "Labyrinth-Grossmeister:in! 🏆🎹", "Wahnsinn! Du beherrschst jede einzelne Taste – weiss, schwarz und geheim!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:46px; margin:4px 0;">🏰🎹</div>
        <h2>${akt.text}</h2>
        <div id="kap27-6-klavier" style="max-width:440px; margin:10px auto;"></div>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Tippe direkt auf die gesuchte Taste!"}</p>
      </div>`;

    baueKlaviatur("kap27-6-klavier", {
      startMidi: 60,
      endMidi: 76,
      highlightMidis: leuchtMidi >= 0 ? Array.of(leuchtMidi) : Array.of(),
      zeigeNotennamen: false,
      onKeyClick: (midi) => {
        spieleKap27Ton(midi);
        if (midi % 12 === akt.rest) {
          idx++;
          render("Tor geöffnet! Weiter geht’s! ✅", midi);
        } else {
          leben--;
          if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
          render("Falsche Taste! (-1 Herz) ❌");
        }
      }
    });
  };
  render();
}
