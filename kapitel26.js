// =========================================================
// KAPITEL 26: Geheimagenten im Tarnanzug (eis, his, ces, fes)
// =========================================================

const KAP26_AGENTEN = Array.of(
  { code: "eis", tarnung: "f", midi: 65, emoji: "🕵️‍♂️🧊", merksatz: "e + Halbton hoch (#) = f! Agent Eis trägt einen Eiswürfel-Tarnanzug." },
  { code: "his", tarnung: "c", midi: 72, emoji: "🕵️‍♀️🎩", merksatz: "h + Halbton hoch (#) = c! Agentin His versteckt sich unter dem Zylinder." },
  { code: "ces", tarnung: "h", midi: 71, emoji: "🥷🕶️", merksatz: "c − Halbton tief (b) = h! Agent Ces schleicht ein Stockwerk tiefer." },
  { code: "fes", tarnung: "e", midi: 64, emoji: "🦊🧣", merksatz: "f − Halbton tief (b) = e! Agentin Fes tarnt sich mit einem roten Schal." }
);


function spieleKap26Ton(midi) {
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
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.38);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + 0.4);
}
const KAP26_INTROS = {
  1: {
    titel: "26.1 Agenten-Hauptquartier: eis, his, ces &amp; fes 🕵️",
    icon: "🕵️",
    farbe: "#4f46e5",
    text: "Auf dem Klavier liegt zwischen <b>E–F</b> und <b>H–C</b> keine schwarze Taste! Darum verkleiden sich 4 besondere Vorzeichen-Töne als weisse Tasten: <b>eis = f</b> • <b>his = c</b> • <b>ces = h</b> • <b>fes = e</b>!",
    merksatz: "💡 <b>Geheim-Formel:</b> <b>♯ (-is)</b> = 1 Taste nach rechts (<i>eis → f, his → c</i>) • <b>♭ (-es)</b> = 1 Taste nach links (<i>ces → h, fes → e</i>)!",
    highlight: Array.of(60, 64, 65, 71)
  },
  2: {
    titel: "26.2 Tarnanzug-Scanner: Deckname → Stammton 🔍",
    icon: "🔍",
    farbe: "#2563eb",
    text: "Jetzt wird dein Röntgen-Blick getestet! Auf dem Bildschirm erscheint der Deckname (<b>eis, his, ces</b> oder <b>fes</b>) – nutze die Klaviatur als Sehhilfe und wähle den richtigen weissen Stammton (<b>c, e, f</b> oder <b>h</b>).",
    merksatz: "💡 <b>Scanner-Trick:</b> Suche auf der Klaviatur zuerst den Grundbuchstaben und geh dann 1 Taste nach <b>rechts (-is)</b> oder <b>links (-es)</b>!",
    highlight: Array.of(65, 71)
  },
  3: {
    titel: "26.3 Doppelagenten-Memory: Die 4 Geheim-Paare 🃏",
    icon: "🃏",
    farbe: "#7c3aed",
    text: "Decke immer zwei passende Karten auf: Jeder der <b>4 Geheimagenten</b> (<i>eis, his, ces, fes</i>) gehört zu genau einer <b>weissen Tarn-Taste</b> (<i>f, c, h, e</i>)!",
    merksatz: "💡 <b>Merk-Paare:</b> <b>eis ↔ f</b> • <b>his ↔ c</b> • <b>ces ↔ h</b> • <b>fes ↔ e</b>!",
    highlight: Array.of(60, 64)
  },
  4: {
    titel: "26.4 Geheimcode-Funkspruch übersetzen 📻",
    icon: "📻",
    farbe: "#0284c7",
    text: "Aus der Adler-Station treffen verschlüsselte Tonfolgen ein (z. B. <b>«eis – a – his»</b>)! Übersetze jeden Geheimnamen in seinen echten Stammton, um die geheime Melodie abzuspielen.",
    merksatz: "💡 <b>Funk-Tipp:</b> Übersetze den Code Wort für Wort von links nach rechts – normale Buchstaben wie <b>a, e, g</b> bleiben einfach gleich!",
    highlight: Array.of(60, 65)
  },
  5: {
    titel: "26.5 Agenten-Verhör: Wahrheit oder Schummler? 💬",
    icon: "💬",
    farbe: "#0d9488",
    text: "Im Verhörraum behaupten die Agenten Dinge über ihre Tarnung – aber manche versuchen dich aufs Glatteis zu führen! Prüfe genau, ob der Satz stimmt (<b>Wahrheit</b>) oder nicht (<b>Schummler</b>).",
    merksatz: "💡 <b>Verhör-Check:</b> <b>♯ (-is)</b> geht immer einen Halbton <b>höher</b> • <b>♭ (-es)</b> immer einen Halbton <b>tiefer</b>!",
    highlight: Array.of(64, 71)
  },
  6: {
    titel: "26.6 Geheimdienst-Finale (mit 3 Herzen!) 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "In der grossen Abschluss-Mission knackst du <b>6 Geheimakten</b> rund um <b>eis, his, ces</b> und <b>fes</b> – du hast <b>3 Herzen ❤️❤️❤️</b> für das Agenten-Abzeichen!",
    merksatz: "💡 <b>Spickzettel:</b> <b>eis = f</b> • <b>his = c</b> • <b>ces = h</b> • <b>fes = e</b>!",
    highlight: Array.of(60, 64, 65, 71)
  }
};

function zeigeKap26Intro(nr, startFn) {
  const info = KAP26_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(26)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap26-intro-klavier" style="max-width:380px; margin:10px auto;"></div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:12px auto 14px;">${info.text}</p>
        <div style="background:#eef2ff; border:2px solid #c7d2fe; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e1b4b; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap26-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  if (typeof baueKlaviatur === "function") {
    baueKlaviatur("kap26-intro-klavier", {
      startMidi: 60,
      endMidi: 72,
      highlightMidis: info.highlight,
      zeigeNotennamen: true,
      onKeyClick: (midi) => spieleKap26Ton(midi)
    });
  }
  document.getElementById("btn-kap26-intro-start").onclick = () => startFn();
}

// 26.1 Agenten-Hauptquartier: Lerne die 4 Geheimnamen & sieh ihre Taste auf der Klaviatur!
function starteKap26Hauptquartier(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(1, () => starteKap26Hauptquartier(true)); return; }
  let idx = 0;
  let enttarnt = false;

  const render = () => {
    if (idx >= KAP26_AGENTEN.length) {
      abschliessenSpiel("kap26_1", 120, "Geheimdienst-Chef:in! 🕵️‍♂️✨", "Du kennst jetzt alle 4 Doppelagenten (eis, his, ces, fes) und ihre weisse Tarn-Taste!");
      return;
    }
    const ag = KAP26_AGENTEN[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>26.1 Agenten-Hauptquartier</span><span>Akte ${idx + 1} / ${KAP26_AGENTEN.length}</span></div>
        <div style="font-size:48px; margin:4px 0;">${ag.emoji}</div>
        <h2>Deckname: <span style="color:#4f46e5; font-size:28px;">${ag.code}</span></h2>
        <div id="kap26-hq-klavier" style="max-width:380px; margin:10px auto;"></div>
        <div style="background:#f1f5f9; border-radius:14px; padding:12px; margin:10px 0;">
          ${enttarnt
            ? `<div style="font-size:20px; font-weight:900; color:#16a34a;">Enttarnt! «${ag.code}» = weisse Taste «${ag.tarnung}» 🎉</div><p style="margin:6px 0 0; font-size:14px; color:#334155;">${ag.merksatz}</p>`
            : `<div style="font-size:16px; font-weight:700; color:#475569;">🔒 Tippe auf den Scanner (oder direkt auf die Taste!), um den Tarnanzug zu entlarven!</div>`}
        </div>
        ${!enttarnt
          ? `<button type="button" class="btn-primary" style="background:#4f46e5;" onclick="enttarneKap26Agent()">🔍 Tarnanzug scannen</button>`
          : `<button type="button" class="btn-primary" style="background:#16a34a;" onclick="naechsterKap26Agent()">Nächste Akte ▶</button>`}
      </div>`;

    if (typeof baueKlaviatur === "function") {
      baueKlaviatur("kap26-hq-klavier", {
        startMidi: 60,
        endMidi: 72,
        highlightMidis: enttarnt ? Array.of(ag.midi) : Array.of(),
        zeigeNotennamen: true,
        onKeyClick: (midi) => {
          spieleKap26Ton(midi);
          if (midi === ag.midi && !enttarnt) {
            enttarneKap26Agent();
          }
        }
      });
    }
  };

  window.enttarneKap26Agent = () => {
    enttarnt = true;
    spieleKap26Ton(KAP26_AGENTEN[idx].midi);
    render();
  };
  window.naechsterKap26Agent = () => {
    idx++;
    enttarnt = false;
    render();
  };
  render();
}

// 26.2 Tarnanzug-Scanner: Deckname gegeben -> Welche weisse Taste steckt darunter? (mit unbeschrifteter Klaviatur als Seh-Hilfe!)
function starteKap26Scanner(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(2, () => starteKap26Scanner(true)); return; }
  const runden = Array.of(
    { code: "eis", richtig: "f", midi: 65, emoji: "🕵️‍♂️🧊" },
    { code: "ces", richtig: "h", midi: 71, emoji: "🥷🕶️" },
    { code: "his", richtig: "c", midi: 60, emoji: "🕵️‍♀️🎩" },
    { code: "fes", richtig: "e", midi: 64, emoji: "🦊🧣" },
    { code: "his", richtig: "c", midi: 60, emoji: "🕵️‍♀️🎩" },
    { code: "eis", richtig: "f", midi: 65, emoji: "🕵️‍♂️🧊" },
    { code: "fes", richtig: "e", midi: 64, emoji: "🦊🧣" },
    { code: "ces", richtig: "h", midi: 71, emoji: "🥷🕶️" }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap26_2", 130, "Röntgen-Adlerauge! 🔍🦅", "Kein Tarnanzug hält deinen Scanner auf – du erkennst jeden Doppelagenten sofort!");
      return;
    }
    const akt = runden[idx];
    const btns = Array.of("c", "e", "f", "h").map((t) =>
      `<button type="button" class="answer-btn" style="font-size:22px; font-weight:900; text-align:center;" onclick="checkKap26_2('${t}')">${t}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>26.2 Tarnanzug-Scanner</span><span>Scan ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:46px; margin:2px 0;">${akt.emoji}</div>
        <h2>Geheimname: <span style="color:#4f46e5; font-size:28px;">${akt.code}</span></h2>
        <div id="kap26-scanner-klavier" style="max-width:380px; margin:8px auto;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Schau auf die Klaviatur: Welcher Stammton versteckt sich unter diesem Tarnanzug?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:10px;">${btns}</div>
      </div>`;

    if (typeof baueKlaviatur === "function") {
      baueKlaviatur("kap26-scanner-klavier", {
        startMidi: 60,
        endMidi: 72,
        zeigeNotennamen: false,
        onKeyClick: (midi) => spieleKap26Ton(midi)
      });
    }
  };

  window.checkKap26_2 = (wahl) => {
    if (wahl === runden[idx].richtig) {
      spieleKap26Ton(runden[idx].midi);
      idx++;
      render("Scanner-Treffer! Tarnung aufgeflogen! 🔍✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Falscher Stammton – schau auf Zwillinge & Drillinge und geh 1 Schritt hoch (-is) oder runter (-es)! ❌");
    }
  };
  render();
}

// 26.3 Doppelagenten-Memory: Finde die 4 geheimen Agenten-Paare!
function starteKap26Memory(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(3, () => starteKap26Memory(true)); return; }
  const paare = Array.of(
    { id: "eis", text: "🕵️‍♂️ eis", midi: 65 },
    { id: "eis", text: "🎹 f", midi: 65 },
    { id: "his", text: "🕵️‍♀️ his", midi: 60 },
    { id: "his", text: "🎹 c", midi: 60 },
    { id: "ces", text: "🥷 ces", midi: 71 },
    { id: "ces", text: "🎹 h", midi: 71 },
    { id: "fes", text: "🦊 fes", midi: 64 },
    { id: "fes", text: "🎹 e", midi: 64 }
  );
  const karten = [...paare].sort(() => Math.random() - 0.5);
  let offen = [];
  let geloest = new Set();
  let sperre = false;

  const render = (fb = "") => {
    if (geloest.size === paare.length) {
      abschliessenSpiel("kap26_3", 140, "Gedächtnis-Spion:in! 🃏🕵️", "Alle 4 Doppelagenten und ihre weissen Tarn-Tasten entlarvt!");
      return;
    }
    const grid = karten.map((k, i) => {
      const istOffen = offen.includes(i) || geloest.has(i);
      const bg = geloest.has(i) ? "#dcfce7" : istOffen ? "#fef08a" : "#4f46e5";
      const color = istOffen ? "#0f172a" : "#ffffff";
      return `<button type="button" onclick="klickKap26_3(${i})" style="height:82px; border-radius:14px; border:2px solid #312e81; background:${bg}; color:${color}; font-size:20px; font-weight:900; cursor:pointer;">${istOffen ? k.text : "❓"}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>26.3 Doppelagenten-Memory</span><span>Paare: ${geloest.size / 2} / 4</span></div>
        <h2>Finde Agent &amp; Tarn-Taste!</h2>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Decke immer zwei passende Karten auf (z. B. eis + f)!"}</p>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px; margin-top:12px;">${grid}</div>
      </div>`;
  };

  window.klickKap26_3 = (i) => {
    if (sperre || offen.includes(i) || geloest.has(i)) return;
    offen.push(i);
    spieleKap26Ton(karten[i].midi);
    render();
    if (offen.length === 2) {
      const [a, b] = offen;
      if (karten[a].id === karten[b].id) {
        geloest.add(a);
        geloest.add(b);
        offen = [];
        render("Geheim-Paar gefunden! ✅");
      } else {
        sperre = true;
        render("Kein Paar – merk dir die Karten! ❌");
        setTimeout(() => { offen = []; sperre = false; render(); }, 850);
      }
    }
  };
  render();
}
// 26.4 Geheimcode-Funkspruch: Verschlüsselte Agenten-Codes übersetzen!
function starteKap26Funkspruch(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(4, () => starteKap26Funkspruch(true)); return; }
  const sprueche = Array.of(
    { code: "eis – a – his", opt: Array.of("f – a – c", "e – a – h", "fis – a – cis"), richtig: "f – a – c", toene: Array.of(65, 69, 72) },
    { code: "ces – a – fes", opt: Array.of("h – a – e", "c – a – f", "b – a – es"), richtig: "h – a – e", toene: Array.of(71, 69, 64) },
    { code: "his – e – g", opt: Array.of("c – e – g", "h – e – g", "cis – e – g"), richtig: "c – e – g", toene: Array.of(60, 64, 67) },
    { code: "a – fes – eis", opt: Array.of("a – e – f", "a – f – e", "a – es – fis"), richtig: "a – e – f", toene: Array.of(69, 64, 65) },
    { code: "g – ces – his", opt: Array.of("g – h – c", "g – c – h", "g – b – cis"), richtig: "g – h – c", toene: Array.of(67, 71, 72) }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= sprueche.length) {
      abschliessenSpiel("kap26_4", 150, "Code-Knacker:in! 📻🔐", "Du entschlüsselst jeden geheimen Agenten-Funkspruch im Handumdrehen!");
      return;
    }
    const akt = sprueche[idx];
    const btns = akt.opt.map((o) =>
      `<button type="button" class="answer-btn" style="font-size:19px; font-weight:800;" onclick="checkKap26_4('${o}')">🎹 ${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>26.4 Geheimcode-Funkspruch</span><span>Funkspruch ${idx + 1} / ${sprueche.length}</span></div>
        <div style="font-size:46px; margin:4px 0;">📻🕵️‍♂️</div>
        <p class="quiz-hint">Eingehender Geheimcode aus der Adler-Station:</p>
        <div style="background:#0f172a; color:#38bdf8; font-size:26px; font-weight:900; padding:14px; border-radius:14px; margin:10px 0; letter-spacing:1px;">« ${akt.code} »</div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Welche echten Stammtöne stecken dahinter?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">${btns}</div>
      </div>`;
  };

  window.checkKap26_4 = (wahl) => {
    if (wahl === sprueche[idx].richtig) {
      sprueche[idx].toene.forEach((m, i) => setTimeout(() => spieleKap26Ton(m), i * 160));
      idx++;
      render("Funkspruch entschlüsselt! 📻✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Code stimmt noch nicht – übersetze jeden Agenten einzeln! ❌");
    }
  };
  render();
}
// 26.5 Agenten-Verhör: Stimmt die Aussage des Agenten oder schummelt er?
function starteKap26Verhoer(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(5, () => starteKap26Verhoer(true)); return; }
  const aussagen = Array.of(
    { emoji: "🕵️‍♂️🧊", name: "Agent Eis", satz: "«Ich bin ein e mit einem Kreuz (♯) – also klinge ich genau wie ein f!»", wahr: true, info: "Stimmt! Ein Halbton über e ist direkt das f." },
    { emoji: "🥷🕶️", name: "Agent Ces", satz: "«Ich bin ein c mit einem Be (♭) – also bin ich genau das d!»", wahr: false, info: "Erwischt! Ein Halbton unter c ist das h (nicht d)." },
    { emoji: "🕵️‍♀️🎩", name: "Agentin His", satz: "«Ich bin ein h mit einem Kreuz (♯) – mein Stammton-Zwilling ist das c!»", wahr: true, info: "Richtig! Ein Halbton über h ist direkt das c." },
    { emoji: "🦊🧣", name: "Agentin Fes", satz: "«Ich bin ein f mit einem Be (♭) – auf dem Klavier spiele ich das g!»", wahr: false, info: "Schummlerin! Ein Halbton unter f ist das e." },
    { emoji: "🥷🕶️", name: "Agent Ces", satz: "«Ein Be (♭) macht mich einen Halbton tiefer – darum bin ich das h!»", wahr: true, info: "Volltreffer! c minus Halbton = h." },
    { emoji: "🕵️‍♂️🧊", name: "Agent Eis", satz: "«Ich bin genau das gleiche wie es!»", wahr: false, info: "Falsch! eis = f, aber es = die schwarze Taste unter e." }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aussagen.length) {
      abschliessenSpiel("kap26_5", 160, "Lügendetektor-Profi! 💬🚨", "Kein Agent kann dich aufs Glatteis führen – du durchschaust jede Ausrede!");
      return;
    }
    const akt = aussagen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>26.5 Agenten-Verhör</span><span>Verhör ${idx + 1} / ${aussagen.length}</span></div>
        <div style="font-size:54px; margin:4px 0;">${akt.emoji}</div>
        <h2>${akt.name} behauptet:</h2>
        <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:14px; padding:14px; margin:10px 0; font-size:17px; font-weight:700; color:#1e293b;">${akt.satz}</div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Sagt dieser Agent die Wahrheit oder schummelt er?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:12px;">
          <button type="button" class="answer-btn" style="font-size:18px; text-align:center; background:#dcfce7; border-color:#16a34a;" onclick="checkKap26_5(true)">✅ Wahrheit!</button>
          <button type="button" class="answer-btn" style="font-size:18px; text-align:center; background:#fee2e2; border-color:#dc2626;" onclick="checkKap26_5(false)">🚨 Schummler!</button>
        </div>
      </div>`;
  };

  window.checkKap26_5 = (wahl) => {
    const akt = aussagen[idx];
    if (wahl === akt.wahr) {
      spieleKap26Ton(67);
      idx++;
      render(`${akt.info} ✅`);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Falsch getippt – prüf nochmal genau den Stammton und das Vorzeichen! ❌");
    }
  };
  render();
}
// 26.6 Geheimdienst-Finale: Die grosse Abschluss-Mission (3 Herzen!)
function starteKap26Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap26Intro(6, () => starteKap26Finale(true)); return; }
  const fragen = Array.of(
    { emoji: "🕵️‍♂️🧊", frage: "Finale 1: Welcher Stammton versteckt sich hinter «eis»?", opt: Array.of("f", "e", "fis", "d"), richtig: "f", midi: 65 },
    { emoji: "🥷🕶️", frage: "Finale 2: Welcher Stammton versteckt sich hinter «ces»?", opt: Array.of("h", "c", "b", "a"), richtig: "h", midi: 71 },
    { emoji: "🕵️‍♀️🎩", frage: "Finale 3: Welcher Agent tarnt sich als «c»?", opt: Array.of("his", "ces", "eis", "fes"), richtig: "his", midi: 60 },
    { emoji: "🦊🧣", frage: "Finale 4: Welcher Stammton versteckt sich hinter «fes»?", opt: Array.of("e", "f", "es", "g"), richtig: "e", midi: 64 },
    { emoji: "📻🔐", frage: "Finale 5: Übersetze den Geheimcode «his – eis – ces»!", opt: Array.of("c – f – h", "h – e – c", "cis – fis – ces"), richtig: "c – f – h", midi: 72 },
    { emoji: "🎭🏆", frage: "Finale 6: Welcher Agent tarnt sich als «e»?", opt: Array.of("fes", "eis", "his", "ces"), richtig: "fes", midi: 64 }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Tarnung aufgeflogen!</h2><p class="quiz-hint">Alle 3 Herzen verbraucht – starte gleich die nächste Geheim-Mission!</p><button type="button" class="btn-primary" onclick="starteKap26Finale(true)">Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap26_6", 200, "Top-Geheimagent:in! 🏆🎭", "Mission erfüllt! Du beherrschst eis, his, ces und fes wie ein echter Musik-Spion!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o) =>
      `<button type="button" class="answer-btn" style="font-size:18px; font-weight:800; text-align:center;" onclick="checkKap26_6('${o}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Geheimdienst-Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        <div style="font-size:54px; margin:6px 0;">${akt.emoji}</div>
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Enttarne den Agenten ohne Fehler!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(2, 1fr); margin-top:12px;">${btns}</div>
      </div>`;
  };

  window.checkKap26_6 = (wahl) => {
    if (wahl === fragen[idx].richtig) {
      spieleKap26Ton(fragen[idx].midi);
      idx++;
      render("Volltreffer! Geheimakte geknackt! ✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
