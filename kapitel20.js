// =========================================================
// KAPITEL 20: Erweiterter Violinschlüssel (g’ bis g’’) – 10er Action-Edition
// =========================================================

const KAP20_TOENE = Array.of(
  { name: "g’", stufe: 2, midi: 67, anker: true },
  { name: "a’", stufe: 3, midi: 69, anker: false },
  { name: "h’", stufe: 4, midi: 71, anker: false },
  { name: "c’’", stufe: 5, midi: 72, anker: true },
  { name: "d’’", stufe: 6, midi: 74, anker: false },
  { name: "e’’", stufe: 7, midi: 76, anker: true },
  { name: "f’’", stufe: 8, midi: 77, anker: false },
  { name: "g’’", stufe: 9, midi: 79, anker: true }
);

function spieleKap20Ton(midi, dauer = 0.5) {
  if (typeof klavierAudio !== "undefined") {
    if (typeof klavierAudio.spieleMidi === "function") { klavierAudio.spieleMidi(midi, dauer); return; }
    if (typeof klavierAudio.spieleTon === "function") { klavierAudio.spieleTon(midi, dauer); return; }
    if (typeof klavierAudio.playNote === "function") { klavierAudio.playNote(midi, dauer); return; }
  }
}

function zeichneKap20Noten(containerId, stufenListe, aktivIdx = -1, farbe = "#db2777") {
  renderNotenSystem(containerId, {
    schluessel: "violin",
    noten: stufenListe.map((s, i) => ({
      stufe: s,
      farbe: i === aktivIdx ? farbe : "#1e293b",
      mitHals: true
    }))
  });
}

const KAP20_INTROS = {
  1: {
    titel: "20.1 Gipfel-Seilbahn: Die 4 Anker-Töne (g’, c’’, e’’, g’’)",
    icon: "🚡",
    farbe: "#0284c7",
    text: "Ganz oben über dem Notensystem helfen dir <b>4 starke Anker-Töne</b> als Berg-Stationen: <b>g’</b> (2. Linie), <b>c’’</b> (3. Zwischenraum), <b>e’’</b> (4. Zwischenraum) und ganz oben auf dem Gipfel das <b>g’’</b> (direkt über der 5. Linie)!",
    merksatz: "💡 <b>Anker-Merkhilfe:</b> <b>g’</b> (Linie 2) → <b>c’’</b> (Lücke 3) → <b>e’’</b> (Lücke 4) → <b>g’’</b> (oben auf der 5. Linie)!",
    stufen: Array.of(2, 5, 7, 9)
  },
  2: {
    titel: "20.2 UFO-Laser-Abwehr (h’ bis g’’)",
    icon: "🛸",
    farbe: "#dc2626",
    text: "Alarm im Weltall! Jetzt kommen auch die Zwischen-Töne <b>h’</b> (3. Linie), <b>d’’</b> (4. Linie) und <b>f’’</b> (5. Linie) dazu. Erkenne die Höhe blitzschnell am Anker <b>c’’</b> und <b>g’’</b> und schiesse das UFO ab, bevor es landet!",
    merksatz: "💡 <b>Linien-Trick oben:</b> 3. Linie = <b>h’</b> • 4. Linie = <b>d’’</b> • 5. Linie = <b>f’’</b> – und darüber sitzt das <b>g’’</b>!",
    stufen: Array.of(4, 5, 6, 7, 8, 9)
  },
  3: {
    titel: "20.3 Klavier-Slalom (g’ bis g’’)",
    icon: "⛷️",
    farbe: "#2563eb",
    text: "Jetzt überträgst du die hohen Noten auf die Klaviatur! Auf den Tasten ist nur der Anker <b>c’’</b> beschriftet – von dort wedelst du nach links zu <b>g’, a’, h’</b> oder nach rechts bis zum hohen <b>g’’</b>!",
    merksatz: "💡 <b>Tasten-Kompass:</b> Links neben <b>c’’</b> liegen <b>h’, a’, g’</b> – rechts daneben geht es hoch über <b>d’’, e’’, f’’</b> bis <b>g’’</b>!",
    stufen: Array.of(2, 3, 4, 5, 6, 7, 8, 9)
  },
  4: {
    titel: "20.4 Die Dschungel-Brücke (10 Planken)",
    icon: "🌴",
    farbe: "#d97706",
    text: "Baue mit zwei 5er-Melodien eine sichere Brücke über beide Dschungel-Schluchten! Die Note, die gerade dran ist, leuchtet immer <b>orange</b> auf – spiele sie auf der Klaviatur, um die nächste Planke zu legen.",
    merksatz: "💡 <b>Brücken-Tipp:</b> Lies die Schritte &amp; Sprünge zwischen den Noten – die Tasten sind hier zur Hilfe alle beschriftet!",
    stufen: Array.of(5, 7, 9, 8, 7)
  },
  5: {
    titel: "20.5 Boss-Battle: Der Gipfel-Drache! 🐉",
    icon: "🐉",
    farbe: "#e11d48",
    text: "Ganz oben auf dem Gipfel wartet der Drache! Kontere alle <b>10 Feuerbälle</b> abwechselnd mit dem richtigen <b>Tonnamen</b> und der passenden <b>Klaviertaste</b> – du hast <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Drachen-Taktik:</b> Orientiere dich bei jeder Note sofort am 3. Zwischenraum (<b>c’’</b>) oder an der 5. Linie (<b>f’’ / g’’</b>)!",
    stufen: Array.of(2, 5, 7, 9)
  }
};

function zeigeKap20Intro(nr, startFn) {
  const info = KAP20_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(20)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap20-intro-noten" style="margin:6px 0;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" onclick="spieleKap20Ton(67,0.4); setTimeout(()=>spieleKap20Ton(72,0.4),220); setTimeout(()=>spieleKap20Ton(76,0.4),440); setTimeout(()=>spieleKap20Ton(79,0.6),660);">🔊 Anker g’ – c’’ – e’’ – g’’ anhören</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f0f9ff; border:2px solid #bae6fd; border-radius:14px; padding:12px 16px; font-size:14px; color:#0c4a6e; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap20-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  zeichneKap20Noten("kap20-intro-noten", info.stufen, -1, info.farbe);
  document.getElementById("btn-kap20-intro-start").onclick = () => startFn();
}

function starteKap20Spiel(nr) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nr === 1) starteKap20Seilbahn();
  else if (nr === 2) starteKap20UfoAbwehr();
  else if (nr === 3) starteKap20Slalom();
  else if (nr === 4) starteKap20Bruecke();
  else starteKap20Boss();
}
// 20.1 Seilbahn auf den Säntis – 10 Stationen (Anker-Töne g’, c’’, e’’, g’’)
function starteKap20Seilbahn(skipIntro = false) {
  if (!skipIntro) { zeigeKap20Intro(1, () => starteKap20Seilbahn(true)); return; }

  const anker = KAP20_TOENE.filter((t) => t.anker);
  const ziele = Array.of(
    anker.at(0), anker.at(1), anker.at(2), anker.at(3),
    anker.at(1), anker.at(3), anker.at(2), anker.at(0),
    anker.at(2), anker.at(3)
  );
  let idx = 0;
  let gondelPos = 0;

  const zeichneBerg = () => {
    const c = document.getElementById("k20-berg-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);

    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, "#bae6fd");
    grad.addColorStop(1, "#f0f9ff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = "#64748b";
    ctx.beginPath();
    ctx.moveTo(0, 140);
    ctx.lineTo(180, 65);
    ctx.lineTo(360, 20);
    ctx.lineTo(360, 140);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(315, 32);
    ctx.lineTo(360, 20);
    ctx.lineTo(360, 48);
    ctx.lineTo(335, 42);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(25, 122);
    ctx.lineTo(338, 26);
    ctx.stroke();

    const p = gondelPos / ziele.length;
    const gx = 25 + p * 313;
    const gy = 122 - p * 96;
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(gx - 14, gy + 4, 28, 16);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(gx - 10, gy + 7, 8, 6);
    ctx.fillRect(gx + 2, gy + 7, 8, 6);
    ctx.fillText("🏔️", 332, 22);
  };

  const render = (fb = "") => {
    if (idx >= ziele.length) {
      abschliessenSpiel("kap20_1", 160, "Gipfelstürmer:in! 🚡🏔️", "Alle 10 Seilbahn-Stationen bis auf den Gipfel gemeistert!");
      return;
    }
    const ziel = ziele.at(idx);
    const btns = anker.map((a) => `<button type="button" class="answer-btn" style="font-size:19px; font-weight:900; text-align:center;" onclick="zugKap20_1('${a.name}')">${a.name}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>20.1 Gipfel-Seilbahn</span><span>Station ${idx + 1} / ${ziele.length}</span></div>
        <canvas id="k20-berg-canvas" width="360" height="140" style="width:100%; max-width:360px; border-radius:12px; border:2px solid #cbd5e1; margin:4px auto;"></canvas>
        <div id="kap20-noten-1" style="margin:4px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Gib den richtigen Ton ein, damit die Gondel weiter hochfährt!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:8px;">${btns}</div>
      </div>`;
    zeichneBerg();
    zeichneKap20Noten("kap20-noten-1", Array.of(ziel.stufe), 0);
  };

  window.zugKap20_1 = (wahl) => {
    const ziel = ziele.at(idx);
    if (wahl === ziel.name) {
      spieleKap20Ton(ziel.midi);
      idx++;
      gondelPos = idx;
      render("Ding-Dong! Nächste Stütze erreicht! 🚡✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      gondelPos = Math.max(0, gondelPos - 0.5);
      render("Notbremse! Die Gondel rutscht leicht zurück! ⚠️");
    }
  };
  render();
}
// 20.2 UFO-Laser-Abwehr – 10 UFOs (Alle Noten h’ bis g’’)
function starteKap20UfoAbwehr(skipIntro = false) {
  if (!skipIntro) { zeigeKap20Intro(2, () => starteKap20UfoAbwehr(true)); return; }

  const bereich = KAP20_TOENE.filter((t) => t.stufe >= 4);
  let abschuesse = 0;
  const zielAbschuesse = 10;
  let ufoY = 18;
  let aktTon = bereich.at(Math.floor(Math.random() * bereich.length));
  let loop = null;
  let aktiv = true;

  const stopLoop = () => { aktiv = false; clearInterval(loop); };

  const naechstesUfo = () => {
    ufoY = 16;
    aktTon = bereich.at(Math.floor(Math.random() * bereich.length));
    zeichneKap20Noten("kap20-noten-2", Array.of(aktTon.stufe), 0, "#dc2626");
  };

  const btns = bereich.map((t) => `<button type="button" class="answer-btn" style="font-size:17px; font-weight:900; text-align:center;" onclick="feuerKap20_2('${t.name}')">🔫 ${t.name}</button>`).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>20.2 UFO-Laser-Abwehr</span><span id="k20-ufo-score">Treffer: 0 / ${zielAbschuesse}</span></div>
      <canvas id="k20-ufo-canvas" width="360" height="130" style="width:100%; max-width:360px; border-radius:12px; background:#0f172a; margin:4px auto;"></canvas>
      <div id="kap20-noten-2" style="margin:4px 0;"></div>
      <p id="k20-ufo-fb" class="quiz-hint" style="font-weight:800; min-height:22px;">Schiesse alle 10 UFOs ab, bevor sie landen!</p>
      <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:8px;">${btns}</div>
    </div>`;

  zeichneKap20Noten("kap20-noten-2", Array.of(aktTon.stufe), 0, "#dc2626");

  const zeichneUfo = (laser = false) => {
    const c = document.getElementById("k20-ufo-canvas");
    if (!c || !aktiv) { stopLoop(); return; }
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = "#16a34a";
    ctx.fillRect(0, 118, c.width, 12);
    ctx.font = "24px sans-serif";
    ctx.fillText("🛸", 164, ufoY + 18);
    ctx.fillText("🚀", 166, 114);

    if (laser) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(180, 96);
      ctx.lineTo(180, ufoY + 12);
      ctx.stroke();
      ctx.fillText("💥", 164, ufoY + 18);
    }
  };

  loop = setInterval(() => {
    if (!aktiv) return;
    ufoY += 1.35;
    if (ufoY >= 92) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      const fb = document.getElementById("k20-ufo-fb");
      if (fb) fb.textContent = `Zu spät! Das war ${aktTon.name} – nächstes UFO! 💥`;
      naechstesUfo();
    }
    zeichneUfo(false);
  }, 60);

  window.feuerKap20_2 = (wahl) => {
    if (!aktiv) return;
    const fb = document.getElementById("k20-ufo-fb");
    if (wahl === aktTon.name) {
      spieleKap20Ton(aktTon.midi);
      abschuesse++;
      zeichneUfo(true);
      const sc = document.getElementById("k20-ufo-score");
      if (sc) sc.textContent = `Treffer: ${abschuesse} / ${zielAbschuesse}`;
      if (abschuesse >= zielAbschuesse) {
        stopLoop();
        setTimeout(() => abschliessenSpiel("kap20_2", 180, "Galaxie-Retter:in! 🛸🏆", "Alle 10 UFOs im hohen Violinschlüssel (h’–g’’) abgeschossen!"), 300);
        return;
      }
      if (fb) fb.textContent = "Direkter Laser-Treffer! 💥✅";
      setTimeout(naechstesUfo, 220);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      ufoY += 12;
      if (fb) fb.textContent = "Daneben! Das UFO sinkt schneller! ⚠️";
    }
  };
}

// 20.3 Ski-Slalom auf dem Klavier – 10 Tore
function starteKap20Slalom(skipIntro = false) {
  if (!skipIntro) { zeigeKap20Intro(3, () => starteKap20Slalom(true)); return; }

  let tore = 0;
  const zielTore = 10;
  let torY = 10;
  let aktTon = KAP20_TOENE.at(Math.floor(Math.random() * KAP20_TOENE.length));
  let aktiv = true;
  let loop = null;

  const stopLoop = () => { aktiv = false; clearInterval(loop); };

  const neuesTor = () => {
    torY = 12;
    aktTon = KAP20_TOENE.at(Math.floor(Math.random() * KAP20_TOENE.length));
    zeichneKap20Noten("kap20-noten-3", Array.of(aktTon.stufe), 0, "#0284c7");
  };

  const tastenHtml = KAP20_TOENE.map((t) => `<button type="button" onclick="wedelKap20_3(${t.midi})" style="flex:1; height:112px; background:#fff; border:2px solid #334155; border-radius:0 0 12px 12px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:8px; font-weight:900; font-size:15px; color:#1e293b; cursor:pointer;">${t.name === "c’’" ? "c’’" : ""}</button>`).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>20.3 Klavier-Slalom</span><span id="k20-ski-score">Tore: 0 / ${zielTore}</span></div>
      <canvas id="k20-ski-canvas" width="360" height="120" style="width:100%; max-width:360px; border-radius:12px; background:#f8fafc; border:2px solid #cbd5e1; margin:4px auto;"></canvas>
      <div id="kap20-noten-3" style="margin:4px 0;"></div>
      <p id="k20-ski-fb" class="quiz-hint" style="font-weight:800; min-height:22px;">Wedle durch alle 10 Tore! (c’’ ist markiert)</p>
      <div style="display:flex; gap:5px; max-width:460px; margin:8px auto;">${tastenHtml}</div>
    </div>`;

  zeichneKap20Noten("kap20-noten-3", Array.of(aktTon.stufe), 0, "#0284c7");

  const zeichnePiste = () => {
    const c = document.getElementById("k20-ski-canvas");
    if (!c || !aktiv) { stopLoop(); return; }
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, c.width, c.height);

    const y = 110 - torY;
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(120, y, 8, 22);
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(232, y, 8, 22);

    ctx.font = "26px sans-serif";
    ctx.fillText("⛷️", 166, 32);
  };

  loop = setInterval(() => {
    if (!aktiv) return;
    torY += 1.4;
    if (torY >= 92) {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      const fb = document.getElementById("k20-ski-fb");
      if (fb) fb.textContent = `Tor verpasst! Das war ${aktTon.name}! ❄️`;
      neuesTor();
    }
    zeichnePiste();
  }, 60);

  window.wedelKap20_3 = (midi) => {
    if (!aktiv) return;
    const fb = document.getElementById("k20-ski-fb");
    if (midi === aktTon.midi) {
      spieleKap20Ton(aktTon.midi);
      tore++;
      const sc = document.getElementById("k20-ski-score");
      if (sc) sc.textContent = `Tore: ${tore} / ${zielTore}`;
      if (tore >= zielTore) {
        stopLoop();
        abschliessenSpiel("kap20_3", 200, "Slalom-Champion! ⛷️🥇", "Alle 10 Slalom-Tore auf den hohen Tasten fehlerfrei gewedelt!");
        return;
      }
      if (fb) fb.textContent = `Sauber durchs Tor (${aktTon.name})! ⛷️✅`;
      neuesTor();
    } else {
      spieleKap20Ton(midi, 0.2);
      torY += 14;
      if (fb) fb.textContent = "Schnee-Sturz! Schau auf den Anker c’’! ⚠️";
    }
  };
}
// 20.4 Die Dschungel-Brücke – 10 Planken (2 Schluchten à 5 Töne = 10 Töne)
function starteKap20Bruecke(skipIntro = false) {
  if (!skipIntro) { zeigeKap20Intro(4, () => starteKap20Bruecke(true)); return; }

  const levelListe = Array.of(
    Array.of(KAP20_TOENE.at(3), KAP20_TOENE.at(5), KAP20_TOENE.at(7), KAP20_TOENE.at(6), KAP20_TOENE.at(5)),
    Array.of(KAP20_TOENE.at(0), KAP20_TOENE.at(2), KAP20_TOENE.at(4), KAP20_TOENE.at(5), KAP20_TOENE.at(7))
  );
  let lvl = 0;
  let planken = 0;

  const render = (fb = "") => {
    if (lvl >= levelListe.length) {
      abschliessenSpiel("kap20_4", 230, "Dschungel-Entdecker:in! 🌴🏆", "Alle 10 Brücken-Planken über beide Schluchten gebaut!");
      return;
    }
    const mel = levelListe.at(lvl);
    const gesamt = lvl * 5 + planken;
    const brueckeHtml = Array.of(0, 1, 2, 3, 4).map((i) => `<div style="flex:1; height:18px; border-radius:6px; background:${i < planken ? "#d97706" : "#334155"}; border:1px dashed #94a3b8;"></div>`).join("");
    const tastenHtml = KAP20_TOENE.map((t) => `<button type="button" onclick="plankeKap20_4(${t.midi})" style="flex:1; height:112px; background:#fff; border:2px solid #334155; border-radius:0 0 12px 12px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:8px; font-weight:900; font-size:14px; color:#1e293b; cursor:pointer;">${t.name}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>20.4 Dschungel-Brücke</span><span>Planke ${gesamt + 1} / 10</span></div>
        <div style="background:#0f172a; padding:12px; border-radius:12px; margin:6px 0;">
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:26px;">🧭</span>
            <div style="flex:1; display:flex; gap:6px;">${brueckeHtml}</div>
            <span style="font-size:26px;">💎</span>
          </div>
        </div>
        <div id="kap20-noten-4" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Spiele die leuchtende Note, um die nächste Planke zu legen!"}</p>
        <div style="display:flex; gap:5px; max-width:460px; margin:8px auto;">${tastenHtml}</div>
      </div>`;
    zeichneKap20Noten("kap20-noten-4", mel.map((t) => t.stufe), planken, "#d97706");
  };

  window.plankeKap20_4 = (midi) => {
    const mel = levelListe.at(lvl);
    const ziel = mel.at(planken);
    if (midi === ziel.midi) {
      spieleKap20Ton(ziel.midi);
      planken++;
      if (planken >= mel.length) {
        lvl++;
        planken = 0;
        render("Brücke komplett – weiter zur zweiten Schlucht! 💎✅");
      } else {
        render("Planke liegt! Weiter zur nächsten! 🪵✅");
      }
    } else {
      spieleKap20Ton(midi, 0.2);
      render("Falsche Note – die Planke wackelt! ⚠️");
    }
  };
  render();
}

// 20.5 Boss-Battle: Der Gipfel-Drache – 10 Treffer
function starteKap20Boss(skipIntro = false) {
  if (!skipIntro) { zeigeKap20Intro(5, () => starteKap20Boss(true)); return; }

  let dracheHp = 10;
  let spielerHp = 3;
  let aktTon = KAP20_TOENE.at(7);
  let modus = "taste";

  const naechsterAngriff = () => {
    aktTon = KAP20_TOENE.at(Math.floor(Math.random() * KAP20_TOENE.length));
    modus = Math.random() > 0.5 ? "taste" : "name";
  };

  const render = (fb = "") => {
    if (spielerHp <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:26px;"><div style="font-size:52px;">🔥</div><h2>Der Drache war diesmal schneller!</h2><p class="quiz-hint">Starte sofort deine Revanche auf dem Gipfel!</p><button type="button" class="btn-primary" onclick="starteKap20Boss(true)">Revanche starten ⚔️</button></div>`;
      return;
    }
    if (dracheHp <= 0) {
      abschliessenSpiel("kap20_5", 250, "Drachen-Bezwinger:in! 🐉🏆", "Alle 10 Drachen-Feuerbälle gekontert – die Schatztruhe gehört dir!");
      return;
    }

    const steuerung = modus === "name"
      ? `<div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:10px;">${KAP20_TOENE.map((t) => `<button type="button" class="answer-btn" style="font-size:17px; font-weight:900; text-align:center;" onclick="angriffKap20_5('${t.name}')">🛡️ ${t.name}</button>`).join("")}</div>`
      : `<div style="display:flex; gap:5px; max-width:460px; margin:10px auto;">${KAP20_TOENE.map((t) => `<button type="button" onclick="angriffKap20_5(${t.midi})" style="flex:1; height:112px; background:#fff; border:2px solid #334155; border-radius:0 0 12px 12px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:8px; font-weight:900; font-size:14px; color:#1e293b; cursor:pointer;">${t.name === "c’’" ? "c’’" : ""}</button>`).join("")}</div>`;

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🐉 Drache: ${dracheHp} / 10 🔥</span><span>Du: ${"❤️".repeat(spielerHp)}</span></div>
        <div style="font-size:48px; margin:4px 0;">🐉🔥💎</div>
        <div id="kap20-noten-5" style="margin:4px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || (modus === "name" ? "Blocke den Feuerball mit dem richtigen Tonnamen!" : "Kontere den Feuerball auf der Klaviatur!")}</p>
        ${steuerung}
      </div>`;
    zeichneKap20Noten("kap20-noten-5", Array.of(aktTon.stufe), 0, "#dc2626");
  };

  window.angriffKap20_5 = (eingabe) => {
    const ok = modus === "name" ? eingabe === aktTon.name : eingabe === aktTon.midi;
    if (ok) {
      spieleKap20Ton(aktTon.midi);
      dracheHp--;
      naechsterAngriff();
      render("Volltreffer gegen den Drachen! ⚔️✅");
    } else {
      spielerHp--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      naechsterAngriff();
      render("Feuerball gestreift! (-1 Herz) 🔥");
    }
  };

  naechsterAngriff();
  render();
}
