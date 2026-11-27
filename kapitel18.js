// =========================================================
// KAPITEL 18: Großes Stufe-3-Abenteuer (Action-Finale)
// =========================================================
let _kap18Raf = null;
let _kap18Timers = Array.of();
let _kap18KeyFn = null;

function stoppeKap18Aktivitaet() {
  if (_kap18Raf) { cancelAnimationFrame(_kap18Raf); _kap18Raf = null; }
  _kap18Timers.forEach((id) => clearTimeout(id));
  _kap18Timers = Array.of();
  if (_kap18KeyFn) { window.removeEventListener("keydown", _kap18KeyFn); _kap18KeyFn = null; }
  if (typeof klavierAudio !== "undefined" && klavierAudio.stopAlle) klavierAudio.stopAlle();
}

function mischeKap18(liste) {
  const arr = liste.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

function zeichneKap18BassNote(containerId, stufeNr, be = false) {
  // stufeNr: 6=f, 7=g, 8=a, 9=h, 10=c', 11=d'
  if (typeof renderNotenSystem === "function") {
    renderNotenSystem(containerId, {
      schluessel: "bass",
      noten: Array.of({ stufe: stufeNr, farbe: "#4f46e5", be, mitHals: true })
    });
  }
}


function starteKap18Spiel(nr) {
  stoppeKap18Aktivitaet();
  window._istBossChallenge = (nr === 6);
  if (nr === 1) starteKap18PiratenSchatz();
  else if (nr === 2) starteKap18FlappyNoten();
  else if (nr === 3) starteKap18MarioParcours();
  else if (nr === 4) starteKap18DynamikRakete();
  else if (nr === 5) starteKap18VorzeichenRitter();
  else starteKap18DrachenBoss();
}

// =========================================================
// 18.1 Piraten-Schatzsuche (Stufe-3-Inselkarte)
// =========================================================
function starteKap18PiratenSchatz() {
  const etappen = mischeKap18(Array.of(
    { titel: "Insel 1: Bass-Schneemann", bassNote: { stufe: 6, be: false }, frage: "Welche Note liegt auf der 4. Linie (zwischen den Bass-Punkten)?", ok: "f", opt: Array.of("f|f (Schneemann-Beine)", "a|a (Schneemann-Bauch)", "c1|c’ (Schneemann-Kopf)") },
    { titel: "Insel 2: Schneemann-Hut", bassNote: { stufe: 11, be: false }, frage: "Welche Note sitzt ganz oben über der 5. Linie?", ok: "d1", opt: Array.of("d1|d’ (Schneemann-Hut!)", "c1|c’ (Schneemann-Kopf)", "a|a (Schneemann-Bauch)") },
    { titel: "Insel 3: ♭-Bucht", bassNote: { stufe: 9, be: true }, frage: "Aus H wird mit einem ♭ davor …?", ok: "B", opt: Array.of("B|B (Achtung: nicht Hes!)", "Hes|Hes", "As|As") },
    { titel: "Insel 4: ♭-Riff", bassNote: { stufe: 7, be: true }, frage: "Wie heisst der Ton G mit einem ♭ davor?", ok: "Ges", opt: Array.of("Ges|Ges", "Gis|Gis", "Es|Es") },
    { titel: "Insel 5: ♭-Klippe", bassNote: null, frage: "Welche schwarze Taste liegt links vom D?", ok: "Des", opt: Array.of("Des|Des (D mit ♭)", "Dis|Dis", "Es|Es") },
    { titel: "Schatztruhe: Piraten-Groove", bassNote: null, frage: "Wie viele Schläge dauert «da-a-li» zusammen mit «sch»?", ok: "3", opt: Array.of("3|3 Schläge (2 + 1)", "2|2 Schläge", "4|4 Schläge") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= etappen.length) {
      abschliessenSpiel("kap18_1", 140, "Piraten-Kapitän der Stufe 3! 🏴‍☠️💰", "Du hast alle 6 Inseln erobert und die goldene Rhythmus-Schatztruhe geöffnet!");
      return;
    }
    const e = etappen.at(idx);
    const schiffPct = Math.round((idx / etappen.length) * 84) + 4;
    const inselnHtml = Array.of("🏝️", "🌋", "🌴", "🧭", "⚓", "💎").map((ic, i) => {
      const status = i < idx ? "✅" : (i === idx ? "🔥" : ic);
      return `<span style="font-size:22px; opacity:${i <= idx ? 1 : 0.45};">${status}</span>`;
    }).join("");

    const btns = mischeKap18(e.opt).map((o) => {
      const [v, l] = o.split("|");
      return `<button type="button" class="answer-btn" style="background:#f3e8ff; border-color:#7c3aed; color:#4c1d95;" onclick="checkKap18_1('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.1 Piraten-Schatzsuche</span><span>Etappe ${idx + 1} / ${etappen.length}</span></div>
        <div style="position:relative; background:linear-gradient(180deg,#bae6fd,#7dd3fc); border:3px solid #0284c7; border-radius:16px; padding:14px 12px 34px; margin:8px 0;">
          <div style="display:flex; justify-content:space-between; padding:0 8px;">${inselnHtml}</div>
          <div style="position:absolute; bottom:4px; left:${schiffPct}%; font-size:28px; transition:left 0.45s ease;">⛵</div>
        </div>
        <div style="font-weight:900; color:#6d28d9; margin:4px 0;">${e.titel}</div>
        ${e.bassNote ? `<div id="kap18-1-noten" style="max-width:360px; margin:6px auto;"></div>` : ""}
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${e.frage}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:12px auto 0;">${btns}</div>
      </div>`;

    if (e.bassNote && typeof renderNotenSystem === "function") {
      renderNotenSystem("kap18-1-noten", {
        schluessel: "bass",
        noten: Array.of({ stufe: e.bassNote.stufe, farbe: "#4f46e5", be: e.bassNote.be, mitHals: true })
      });
    }
  };

  window.checkKap18_1 = (w) => {
    if (w === etappen.at(idx).ok) {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(60 + idx * 2, 0.35, 0.8);
      idx++; render("");
    } else {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch();
      render("Ahoi! Das Riff war zu flach – versuch einen anderen Kurs!");
    }
  };
  render();
}
// =========================================================
// 18.2 Noten-Flieger (Flappy-Schlucht – 5 Tore, mit Lesepause)
// =========================================================
function starteKap18FlappyNoten() {
  const aufgaben = mischeKap18(Array.of(
    { f: "Fliege durch den Bass-Schneemann (f – a – c’ – d’)!", ok: "f – a – c’ – d’", falsch: "g – h – d’ – e’" },
    { f: "Fliege durch die Schreibweise für H mit ♭!", ok: "B", falsch: "Hes" },
    { f: "Fliege durch den 6/8-Spruch!", ok: "scho-ko-la ko-ko-na", falsch: "da-a-li bon-bon" },
    { f: "Fliege durch die Bedeutung von «crescendo»!", ok: "lauter werden", falsch: "leiser werden" },
    { f: "Fliege durch die Dauer der punktierten Viertelpause!", ok: "1½ Schläge", falsch: "3 Schläge" }
  ));
  let idx = 0;

  const starteTor = () => {
    stoppeKap18Aktivitaet();
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap18_2", 160, "Noten-Flieger-Ass! 🦅🎵", "Du bist durch alle 5 Noten-Schluchten ohne Absturz geflogen!");
      return;
    }
    const r = aufgaben.at(idx);
    const obenRichtig = Math.random() < 0.5;
    const topLabel = obenRichtig ? r.ok : r.falsch;
    const botLabel = obenRichtig ? r.falsch : r.ok;

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.2 Noten-Flieger (Flappy)</span><span>Tor ${idx + 1} / ${aufgaben.length}</span></div>
        <p class="quiz-hint" style="margin:6px 0; font-size:18px;">${r.f}</p>
        <div id="kap18-flappy-hint" style="font-weight:900; color:#7c3aed; margin-bottom:6px;">⏸️ Lies zuerst die Frage – tippe oder drücke Leertaste zum Losfliegen!</div>
        <canvas id="kap18-flappy-cv" width="460" height="260" style="width:100%; max-width:460px; border-radius:16px; border:3px solid #7c3aed; background:linear-gradient(180deg,#e0f2fe,#fef9c3); touch-action:none; cursor:pointer;"></canvas>
        <div style="margin-top:8px; padding:8px 10px; background:#f3e8ff; border-radius:12px; font-size:14px; font-weight:800; color:#4c1d95;">
          📱 <strong>Tablet &amp; Handy:</strong> Auf das Bild tippen &nbsp;|&nbsp; 💻 <strong>Computer:</strong> <strong>Leertaste</strong> oder Mausklick = hochfliegen
        </div>
      </div>`;

    const cv = document.getElementById("kap18-flappy-cv");
    const hintEl = document.getElementById("kap18-flappy-hint");
    const ctx = cv.getContext("2d");
    let birdY = 130, velY = 0, gateX = 420, gestartet = false, fertig = false;

    const zeichneSzene = () => {
      ctx.clearRect(0, 0, 460, 260);
      ctx.fillStyle = "#64748b";
      ctx.fillRect(gateX - 18, 114, 36, 32);

      ctx.fillStyle = "rgba(124,58,237,0.16)";
      ctx.fillRect(gateX - 66, 12, 132, 98);
      ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 2.5;
      ctx.strokeRect(gateX - 66, 12, 132, 98);
      ctx.fillStyle = "#4c1d95"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(topLabel, gateX, 66);

      ctx.fillStyle = "rgba(124,58,237,0.16)";
      ctx.fillRect(gateX - 66, 150, 132, 98);
      ctx.strokeRect(gateX - 66, 150, 132, 98);
      ctx.fillStyle = "#4c1d95";
      ctx.fillText(botLabel, gateX, 204);

      ctx.font = "30px sans-serif";
      ctx.fillText("🦅", 76, birdY + 10);
    };

    const flap = () => {
      if (fertig) return;
      if (!gestartet) {
        gestartet = true;
        if (hintEl) hintEl.textContent = "🦅 Flug läuft! Halte den Vogel auf der richtigen Höhe!";
        _kap18Raf = requestAnimationFrame(loop);
      }
      velY = -3.7;
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(72, 0.14, 0.55);
    };

    cv.onpointerdown = (e) => { e.preventDefault(); flap(); };
    _kap18KeyFn = (e) => {
      if (e.code === "Space" || e.key === " ") { e.preventDefault(); if (!e.repeat) flap(); }
    };
    window.addEventListener("keydown", _kap18KeyFn);

    const loop = () => {
      if (fertig || !document.getElementById("kap18-flappy-cv")) return;
      velY += 0.14;
      birdY = Math.max(18, Math.min(242, birdY + velY));
      gateX -= 1.05;
      zeichneSzene();

      if (gateX <= 86 && gateX >= 45) {
        fertig = true;
        const imOben = birdY < 126;
        if ((imOben && obenRichtig) || (!imOben && !obenRichtig)) {
          if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(67, 0.35, 0.85);
          idx++;
          _kap18Timers.push(setTimeout(starteTor, 450));
        } else {
          if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch();
          if (hintEl) hintEl.textContent = "💥 Falsches Tor! Neuer Anflug …";
          _kap18Timers.push(setTimeout(starteTor, 750));
        }
        return;
      }
      _kap18Raf = requestAnimationFrame(loop);
    };
    zeichneSzene();
  };
  starteTor();
}
// =========================================================
// 18.3 Super-Mario-Noten-Parcours (Läuft gemütlich nach rechts!)
// =========================================================
function starteKap18MarioParcours() {
  const bloecke = mischeKap18(Array.of(
    { f: "?-Block 1: Welche Note liegt auf der obersten (5.) Linie im Bassschlüssel?", ok: "a", opt: Array.of("a|a", "f|f", "c1|c’") },
    { f: "?-Block 2: Wie heisst E mit einem ♭ davor?", ok: "Es", opt: Array.of("Es|Es", "Eis|Eis", "As|As") },
    { f: "?-Block 3: Was bedeutet «p» (piano) in der Musik?", ok: "leise", opt: Array.of("leise|leise", "sehr laut|sehr laut", "immer schneller|immer schneller") },
    { f: "?-Block 4: Wie sprechen wir 3 Achtel im 3/8-Takt?", ok: "scho-ko-la", opt: Array.of("scho-ko-la|🍫 scho-ko-la", "da-a-li|🦘 da-a-li", "bon-bon|🍬 bon-bon") },
    { f: "?-Block 5: Wie heisst der Ton A mit einem ♭ davor?", ok: "As", opt: Array.of("As|As (Achtung: nicht Aes!)", "Aes|Aes", "B|B") }
  ));
  let idx = 0, frageOffen = false, marioX = 32, marioY = 176, velY = 0, amBoden = true;

  const renderWelt = (hinweis = "") => {
    stoppeKap18Aktivitaet();
    if (idx >= bloecke.length) {
      abschliessenSpiel("kap18_3", 180, "Super-Musik-Mario! 🍄🏁", "Du hast alle 5 ?-Blöcke geknackt und die Ziel-Fahne erreicht!");
      return;
    }
    const r = bloecke.at(idx);
    const blockX = 115 + idx * 62;
    const btns = frageOffen ? mischeKap18(r.opt).map((o) => {
      const [v, l] = o.split("|");
      return `<button type="button" class="answer-btn" style="background:#fef3c7; border-color:#d97706; color:#78350f;" onclick="checkKap18_3('${v}')">${l}</button>`;
    }).join("") : "";

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.3 Super-Mario-Parcours</span><span>Block ${idx + 1} / ${bloecke.length}</span></div>
        <canvas id="kap18-mario-cv" width="460" height="220" style="width:100%; max-width:460px; border-radius:16px; border:3px solid #0369a1; background:linear-gradient(180deg,#7dd3fc 0%,#bae6fd 80%,#16a34a 80%,#15803d 100%); touch-action:none; cursor:pointer;"></canvas>
        ${!frageOffen ? `
          <div style="margin-top:8px;">
            <button type="button" id="m-jump" class="btn-primary" style="background:#ea580c; font-size:18px; padding:12px 26px;">⬆️ Springen!</button>
          </div>
          <div style="margin-top:6px; font-size:13px; font-weight:800; color:#475569;">📱 Aufs Bild oder Button tippen &nbsp;|&nbsp; 💻 <strong>Leertaste</strong> = unter den goldenen <strong>?</strong>-Block springen!</div>
        ` : `
          ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
          <p class="quiz-hint">${r.f}</p>
          <div class="answer-grid" style="grid-template-columns:1fr; max-width:440px; margin:8px auto 0;">${btns}</div>
        `}
      </div>`;

    const cv = document.getElementById("kap18-mario-cv");
    const ctx = cv.getContext("2d");

    const springe = () => {
      if (amBoden && !frageOffen) {
        velY = -7.8; amBoden = false;
        if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(76, 0.15, 0.65);
      }
    };

    if (!frageOffen) {
      const bJ = document.getElementById("m-jump");
      cv.onpointerdown = (e) => { e.preventDefault(); springe(); };
      bJ.onpointerdown = (e) => { e.preventDefault(); springe(); };
      _kap18KeyFn = (e) => {
        if (e.code === "Space" || e.code === "ArrowUp" || e.key === " ") { e.preventDefault(); if (!e.repeat) springe(); }
      };
      window.addEventListener("keydown", _kap18KeyFn);
    }

    const loop = () => {
      if (!document.getElementById("kap18-mario-cv")) return;
      if (!frageOffen) {
        marioX += 1.05; // Gemütliches Tempo nach rechts
        if (marioX > 445) marioX = 24;
      }
      velY += 0.34; marioY += velY;
      if (marioY >= 176) { marioY = 176; velY = 0; amBoden = true; }

      ctx.clearRect(0, 0, 460, 220);
      for (let i = 0; i < bloecke.length; i++) {
        const bx = 115 + i * 62;
        ctx.fillStyle = i < idx ? "#94a3b8" : (i === idx ? "#f59e0b" : "#fcd34d");
        ctx.fillRect(bx - 16, 92, 32, 32);
        ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.5; ctx.strokeRect(bx - 16, 92, 32, 32);
        ctx.fillStyle = "#fff"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(i < idx ? "✓" : "?", bx, 114);
      }
      ctx.font = "30px sans-serif"; ctx.fillText("🏁", 435, 174);

      // Figur horizontal spiegeln, damit sie nach rechts läuft!
      ctx.save();
      ctx.translate(marioX, marioY);
      ctx.scale(-1, 1);
      ctx.font = "32px sans-serif";
      ctx.fillText("🏃‍♂️", 0, 0);
      ctx.restore();

      if (!frageOffen && Math.abs(marioX - blockX) < 28 && marioY <= 140 && velY < 0) {
        velY = 1; frageOffen = true;
        if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(84, 0.2, 0.8);
        renderWelt(); return;
      }
      _kap18Raf = requestAnimationFrame(loop);
    };
    _kap18Raf = requestAnimationFrame(loop);
  };

  window.checkKap18_3 = (w) => {
    if (w === bloecke.at(idx).ok) {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(79, 0.3, 0.85);
      frageOffen = false; idx++; renderWelt();
    } else {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch();
      renderWelt("Autsch! Der ?-Block klemmt – probier eine andere Antwort!");
    }
  };
  renderWelt();
}

/// =========================================================
// 18.4 Dynamik-Rakete (Steinway-Hör-Flug – 5 Runden)
// =========================================================
function starteKap18DynamikRakete() {
  const runden = mischeKap18(Array.of(
    { label: "piano (p) – ganz leise", ok: "p", pegel: Array.of(0.18, 0.18, 0.18, 0.18) },
    { label: "forte (f) – kräftig & laut", ok: "f", pegel: Array.of(0.95, 0.95, 0.95, 0.95) },
    { label: "crescendo – immer lauter werden", ok: "cresc", pegel: Array.of(0.15, 0.38, 0.68, 1.0) },
    { label: "decrescendo – immer leiser werden", ok: "decresc", pegel: Array.of(1.0, 0.68, 0.38, 0.15) },
    { label: "mezzoforte (mf) – mittellaut", ok: "mf", pegel: Array.of(0.52, 0.52, 0.52, 0.52) }
  ));
  let idx = 0;

  const spieleDynamik = (pegel) => {
    stoppeKap18Aktivitaet();
    const toene = Array.of(60, 64, 67, 72);
    toene.forEach((m, i) => {
      const id = setTimeout(() => {
        if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(m, 0.55, pegel[i]);
      }, i * 520);
      _kap18Timers.push(id);
    });
  };

  const render = (hinweis = "", auto = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap18_4", 190, "Dynamik-Astronaut! 🚀🎹", "Du hast alle 5 Dynamik-Antriebe am Steinway perfekt erkannt!");
      return;
    }
    const r = runden.at(idx);
    const spuren = Array.of(
      { v: "p", t: "🔵 Spur p (piano – leise)" },
      { v: "mf", t: "🟢 Spur mf (mezzoforte – mittellaut)" },
      { v: "f", t: "🔴 Spur f (forte – laut)" },
      { v: "cresc", t: "🟠 Spur crescendo (lauter werden)" },
      { v: "decresc", t: "🟣 Spur decrescendo (leiser werden)" }
    );
    const btns = spuren.map((s) => `<button type="button" class="answer-btn" style="background:#1e1b4b; border-color:#8b5cf6; color:#f5f3ff;" onclick="checkKap18_4('${s.v}')">${s.t}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.4 Dynamik-Rakete (Hören)</span><span>Asteroid ${idx + 1} / ${runden.length}</span></div>
        <div style="background:radial-gradient(circle at top,#312e81,#0f172a); color:#fff; border-radius:16px; padding:14px; margin:8px 0;">
          <div style="font-size:34px;">🚀 ☄️ 🪐</div>
          <button type="button" class="btn-primary" style="background:#7c3aed; margin-top:6px;" onclick="hoereKap18_4()">🎹 Steinway-Signal nochmal hören</button>
        </div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">Auf welche Antriebsspur muss deine Rakete lenken?</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;

    window.hoereKap18_4 = () => spieleDynamik(r.pegel);
    if (auto) _kap18Timers.push(setTimeout(() => window.hoereKap18_4(), 250));
  };

  window.checkKap18_4 = (w) => {
    if (w === runden.at(idx).ok) { stoppeKap18Aktivitaet(); idx++; render("", true); }
    else { if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch(); render("Achtung Asteroid! Hör genau hin, ob es leise, laut, lauter oder leiser wird!", false); }
  };
  render("", true);
}

// =========================================================
// 18.5 Vorzeichen-Ritter (♯ & ♭ Zugbrücken – 5 Burgen)
// =========================================================
function starteKap18VorzeichenRitter() {
  const burgen = mischeKap18(Array.of(
    { f: "Der Torwächter verlangt den Ton <strong>Fis</strong> (F erhöht). Welches Zeichen setzt du vor das F?", ok: "♯", opt: Array.of("♯|♯ (Kreuz – erhöht um einen Halbton)", "♭|♭ (Be – erniedrigt um einen Halbton)", "p|p (piano)") },
    { f: "Jetzt soll ein Ton um einen Halbton <strong>tiefer</strong> klingen (z. B. Es statt E). Welches Zeichen brauchst du?", ok: "♭", opt: Array.of("♭|♭ (Be – erniedrigt um einen Halbton)", "♯|♯ (Kreuz – erhöht)", "f|f (forte)") },
    { f: "Auf dem Klavier liegt die schwarze Taste links vom E. Wie heisst sie mit ♭?", ok: "Es", opt: Array.of("Es|Es", "Eis|Eis", "Des|Des") },
    { f: "Relatives Lesen: Startnote ist <strong>f</strong> im Bassschlüssel. Zwei Schritte höher liegt …?", ok: "a", opt: Array.of("a|a (oberste Linie)", "g|g", "c1|c’") },
    { f: "Relatives Lesen: Startnote ist <strong>c’</strong> (über der 5. Linie). Einen Schritt höher sitzt …?", ok: "d1", opt: Array.of("d1|d’ (der Schneemann-Hut!)", "h|h", "a|a") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= burgen.length) {
      abschliessenSpiel("kap18_5", 200, "Ritter der Vorzeichen! 🏰⚔️", "Alle 5 Zugbrücken haben sich gesenkt – dein Ritter ist durchgezogen!");
      return;
    }
    const r = burgen.at(idx);
    const btns = mischeKap18(r.opt).map((o) => {
      const [v, l] = o.split("|");
      return `<button type="button" class="answer-btn" style="background:#f3e8ff; border-color:#7c3aed; color:#4c1d95;" onclick="checkKap18_5('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.5 Vorzeichen-Ritter</span><span>Burg ${idx + 1} / ${burgen.length}</span></div>
        <div style="background:linear-gradient(180deg,#ede9fe,#ddd6fe); border:3px solid #7c3aed; border-radius:16px; padding:12px; margin:8px 0; font-size:28px;">
          🛡️🐴 ━━━🌉━━━ 🏰 (${idx} / ${burgen.length})
        </div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${r.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:12px auto 0;">${btns}</div>
      </div>`;
  };

  window.checkKap18_5 = (w) => {
    if (w === burgen.at(idx).ok) {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(64 + idx * 2, 0.35, 0.85);
      idx++; render("");
    } else {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch();
      render("Die Zugbrücke bleibt oben – schau genau auf das Vorzeichen!");
    }
  };
  render();
}

// =========================================================
// 18.6 Boss-Challenge: Drachen-Finale & Stufe-3-Diplom
// =========================================================
function starteKap18DrachenBoss() {
  const phasen = Array.of(
    { titel: "Phase 1 · Bass-Schneemann", bassNote: { stufe: 8, be: false }, f: "Welche Note liegt auf der 5. (obersten) Linie im Bassschlüssel?", ok: "a", opt: Array.of("a|a", "f|f", "c1|c’") },
    { titel: "Phase 2 · ♭-Geheimnis", bassNote: { stufe: 9, be: true }, f: "Wie heisst H mit einem ♭ davor?", ok: "B", opt: Array.of("B|B", "Hes|Hes", "Des|Des") },
    { titel: "Phase 3 · ♭-Schreibweise", bassNote: null, f: "Wie schreibt man den Ton A mit einem ♭ davor?", ok: "As", opt: Array.of("As|As", "Aes|Aes", "Des|Des") },
    { titel: "Phase 4 · Dynamik-Feuer", bassNote: null, f: "Welches Zeichen bedeutet «immer lauter werden»?", ok: "cresc", opt: Array.of("cresc|crescendo (<)", "decresc|decrescendo (>)", "p|piano (p)") },
    { titel: "Phase 5 · 6/8-Finale", bassNote: null, f: "Wie viele Achtelschläge hat ein voller 6/8-Takt («scho-ko-la ko-ko-na»)?", ok: "6", opt: Array.of("6|6 Achtelschläge", "4|4 Achtelschläge", "3|3 Achtelschläge") }
  );
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= phasen.length) {
      abschliessenSpiel("kap18_6", 260, "Stufe-3-Champion & Drachenbesieger! 🐉🏆", "Herzlichen Glückwunsch! Du hast die komplette Stufe 3 mit Bravour gemeistert!");
      return;
    }
    const r = phasen.at(idx);
    const drachenHerzen = "❤️".repeat(phasen.length - idx) + "🖤".repeat(idx);
    const btns = mischeKap18(r.opt).map((o) => {
      const [v, l] = o.split("|");
      return `<button type="button" class="answer-btn" style="background:#fef3c7; border-color:#d97706; color:#78350f;" onclick="checkKap18_6('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>18.6 Drachen-Boss-Finale</span><span>${idx + 1} / ${phasen.length}</span></div>
        <div style="background:linear-gradient(180deg,#fee2e2,#fecaca); border:3px solid #dc2626; border-radius:16px; padding:10px; margin:8px 0;">
          <div style="font-size:32px;">🐉 vs 🦸‍♂️</div>
          <div style="font-size:18px; margin-top:4px;">Drachen-Energie: ${drachenHerzen}</div>
        </div>
        <div style="font-weight:900; color:#b91c1c;">${r.titel}</div>
        ${r.bassNote ? `<div id="kap18-6-noten" style="max-width:360px; margin:6px auto;"></div>` : ""}
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${r.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:12px auto 0;">${btns}</div>
      </div>`;

    if (r.bassNote && typeof renderNotenSystem === "function") {
      renderNotenSystem("kap18-6-noten", {
        schluessel: "bass",
        noten: Array.of({ stufe: r.bassNote.stufe, farbe: "#4f46e5", be: r.bassNote.be, mitHals: true })
      });
    }
  };

  window.checkKap18_6 = (w) => {
    if (w === phasen.at(idx).ok) {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(60 + idx * 3, 0.35, 0.9);
      idx++; render("");
    } else {
      if (typeof klavierAudio !== "undefined") klavierAudio.spieleQuietsch();
      render("Der Drache wehrt ab – versuch es noch einmal!");
    }
  };
  render();
}
