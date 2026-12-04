// =========================================================
// KAPITEL 23: Sechzehntelnoten & Auftakt – Süssigkeiten-Groove-Band
// =========================================================

const band23 = {
  ctx: null,
  timers: Array.of(),
  rafId: null,
  aktiv: false,

  holeCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },

  stop() {
    this.aktiv = false;
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = Array.of();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  },

  kick(zeit) {
    const ctx = this.holeCtx();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, zeit);
    osc.frequency.exponentialRampToValueAtTime(42, zeit + 0.14);
    g.gain.setValueAtTime(0.32, zeit);
    g.gain.exponentialRampToValueAtTime(0.001, zeit + 0.18);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(zeit);
    osc.stop(zeit + 0.19);
  },

  snare(zeit) {
    const ctx = this.holeCtx();
    const len = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(900, zeit);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.20, zeit);
    g.gain.exponentialRampToValueAtTime(0.001, zeit + 0.14);
    noise.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    noise.start(zeit);
  },

  hihat(zeit, offen = false) {
    const ctx = this.holeCtx();
    const dauer = offen ? 0.18 : 0.045;
    const len = Math.floor(ctx.sampleRate * dauer);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * (offen ? 0.06 : 0.015)));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6500, zeit);
    const g = ctx.createGain();
    g.gain.setValueAtTime(offen ? 0.11 : 0.08, zeit);
    g.gain.exponentialRampToValueAtTime(0.001, zeit + dauer);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(zeit);
  },

  slapBass(freq, zeit, dauer = 0.22) {
    const ctx = this.holeCtx();
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, zeit);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1350, zeit);
    filter.frequency.exponentialRampToValueAtTime(260, zeit + Math.min(0.18, dauer));
    g.gain.setValueAtTime(0.18, zeit);
    g.gain.exponentialRampToValueAtTime(0.001, zeit + dauer);
    osc.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    osc.start(zeit);
    osc.stop(zeit + dauer + 0.02);
  },

  einzaehlerKlick(betont = false) {
    const ctx = this.holeCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betont ? 1050 : 780, t);
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  },

  tapSound(dauerSek = 0.22, betont = false) {
    if (typeof spieleMidi === "function") {
      const pegel = typeof AUDIO_PEGEL !== "undefined" ? AUDIO_PEGEL.klavier : 0.95;
      spieleMidi(betont ? 64 : 60, Math.max(0.18, dauerSek), pegel);
      return;
    }
    const ctx = this.holeCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betont ? 440 : 370, t);
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.12, dauerSek * 0.85));
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + Math.max(0.14, dauerSek * 0.9));
  },

  planeBandLoop(songNr, startZeitCtx, taktDauerSek) {
    const achtel = taktDauerSek / 8;
    for (let i = 0; i < 8; i++) {
      const t = startZeitCtx + i * achtel;
      this.hihat(t, i === 7);
      if (i === 0 || i === 3 || i === 4) this.kick(t);
      if (i === 2 || i === 6) this.snare(t);
    }
    this.slapBass(82.41, startZeitCtx, achtel * 1.3);
    this.slapBass(110.0, startZeitCtx + 3 * achtel, achtel * 1.1);
    this.slapBass(123.47, startZeitCtx + 4 * achtel, achtel * 1.2);
    this.slapBass(146.83, startZeitCtx + 6 * achtel, achtel * 0.9);
  }
};

function mischeZufallKap23(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}
// =========================================================
// Linksbündige SVG-Notenköpfe mit exakter Silben-Zuordnung
// =========================================================
function baueKap23RhythmusSVG(symbole, taktArt = "") {
  const pxProEinheit = 200;
  const einheitenMap = {
    da: 1, loli: 1, schoko: 1, nuss: 1, marzi: 1, praline: 1,
    einzelAchtel: 0.55, bonbon: 2, kaugummi: 3, taktstrich: 0
  };
  const ersteNoteX = taktArt ? 82 : 24;
  let curNoteX = ersteNoteX;
  const y = 96;
  let innerSvg = "";

  if (taktArt) {
    const [oben, unten] = taktArt.split("/");
    innerSvg += `<text x="12" y="72" text-anchor="start" font-size="40" font-weight="900" fill="#0e7490">${oben}</text>`;
    innerSvg += `<text x="12" y="114" text-anchor="start" font-size="40" font-weight="900" fill="#0e7490">${unten}</text>`;
    innerSvg += `<line x1="58" y1="22" x2="58" y2="132" stroke="#cbd5e1" stroke-width="3.5" />`;
  }

  const zeichne4Gruppe = (nx, w, silben, farbe, musterTyp) => {
    const xs = Array.of(nx, nx + w * 0.25, nx + w * 0.50, nx + w * 0.75);
    const idxs = musterTyp === "schoko" ? Array.of(0, 1, 2, 3) : musterTyp === "nuss" ? Array.of(0, 2, 3) : musterTyp === "marzi" ? Array.of(0, 1, 2) : Array.of(0, 1, 3);
    idxs.forEach((k, silbenIdx) => {
      const px = xs.at(k);
      innerSvg += `<ellipse cx="${px}" cy="${y}" rx="13.5" ry="10" transform="rotate(-18 ${px} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${px + 12}" y1="${y}" x2="${px + 12}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.4" />`;
      innerSvg += `<text x="${px - 13}" y="152" text-anchor="start" font-size="18.5" font-weight="900" fill="${farbe}">${silben.at(silbenIdx)}</text>`;
    });
    const xStart = xs.at(0) + 10.5, xEnd = xs.at(idxs.at(-1)) + 13.5;
    innerSvg += `<line x1="${xStart}" y1="${y - 60}" x2="${xEnd}" y2="${y - 60}" stroke="#0f172a" stroke-width="7.5" />`;
    if (musterTyp === "schoko") innerSvg += `<line x1="${xStart}" y1="${y - 47}" x2="${xEnd}" y2="${y - 47}" stroke="#0f172a" stroke-width="7" />`;
    if (musterTyp === "nuss") innerSvg += `<line x1="${xs.at(2) + 10.5}" y1="${y - 47}" x2="${xs.at(3) + 13.5}" y2="${y - 47}" stroke="#0f172a" stroke-width="7" />`;
    if (musterTyp === "marzi") innerSvg += `<line x1="${xs.at(0) + 10.5}" y1="${y - 47}" x2="${xs.at(1) + 13.5}" y2="${y - 47}" stroke="#0f172a" stroke-width="7" />`;
    if (musterTyp === "praline") {
      innerSvg += `<line x1="${xs.at(0) + 10.5}" y1="${y - 47}" x2="${xs.at(0) + 27}" y2="${y - 47}" stroke="#0f172a" stroke-width="7" />`;
      innerSvg += `<line x1="${xs.at(3) - 3}" y1="${y - 47}" x2="${xs.at(3) + 13.5}" y2="${y - 47}" stroke="#0f172a" stroke-width="7" />`;
    }
  };

  symbole.forEach((typ) => {
    const w = (einheitenMap[typ] || 0) * pxProEinheit, nx = curNoteX;
    if (typ === "taktstrich") {
      innerSvg += `<line x1="${nx - 26}" y1="20" x2="${nx - 26}" y2="132" stroke="#0f172a" stroke-width="5" />`;
    } else if (typ === "da") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16.5" ry="12" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" /><line x1="${nx + 15}" y1="${y}" x2="${nx + 15}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.8" /><text x="${nx - 13}" y="152" text-anchor="start" font-size="21" font-weight="900" fill="#475569">da</text>`;
    } else if (typ === "loli") {
      const x2 = nx + w * 0.50;
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="15" ry="11" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" /><ellipse cx="${x2}" cy="${y}" rx="15" ry="11" transform="rotate(-18 ${x2} ${y})" fill="#0f172a" /><line x1="${nx + 13.5}" y1="${y}" x2="${nx + 13.5}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.5" /><line x1="${x2 + 13.5}" y1="${y}" x2="${x2 + 13.5}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.5" /><line x1="${nx + 12}" y1="${y - 60}" x2="${x2 + 15}" y2="${y - 60}" stroke="#0f172a" stroke-width="8" /><text x="${nx - 13}" y="152" text-anchor="start" font-size="21" font-weight="900" fill="#0284c7">lo-</text><text x="${x2 - 13}" y="152" text-anchor="start" font-size="21" font-weight="900" fill="#0284c7">li</text>`;
    } else if (typ === "einzelAchtel") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="15" ry="11" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" /><line x1="${nx + 13.5}" y1="${y}" x2="${nx + 13.5}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.8" /><path d="M ${nx + 13.5} ${y - 60} Q ${nx + 31} ${y - 46} ${nx + 26} ${y - 25}" fill="none" stroke="#0f172a" stroke-width="4" /><text x="${nx - 13}" y="152" text-anchor="start" font-size="20" font-weight="900" fill="#0284c7">li (½)</text>`;
    } else if (typ === "bonbon") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16.5" ry="12" transform="rotate(-18 ${nx} ${y})" fill="none" stroke="#0f172a" stroke-width="4" /><line x1="${nx + 15}" y1="${y}" x2="${nx + 15}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.8" /><text x="${nx - 16}" y="152" text-anchor="start" font-size="21" font-weight="900" fill="#0d9488">bon-bon</text>`;
    } else if (typ === "kaugummi") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16.5" ry="12" transform="rotate(-18 ${nx} ${y})" fill="none" stroke="#0f172a" stroke-width="4" /><line x1="${nx + 15}" y1="${y}" x2="${nx + 15}" y2="${y - 60}" stroke="#0f172a" stroke-width="3.8" /><circle cx="${nx + 28}" cy="${y}" r="5.5" fill="#0d9488" /><text x="${nx - 16}" y="152" text-anchor="start" font-size="21" font-weight="900" fill="#0d9488">kau-gum-mi</text>`;
    } else if (typ === "schoko") zeichne4Gruppe(nx, w, Array.of("scho-", "ko-", "la-", "de"), "#7c3aed", "schoko");
    else if (typ === "nuss") zeichne4Gruppe(nx, w, Array.of("nuss-", "gip-", "fel"), "#b45309", "nuss");
    else if (typ === "marzi") zeichne4Gruppe(nx, w, Array.of("mar-", "zi-", "pan"), "#be123c", "marzi");
    else if (typ === "praline") zeichne4Gruppe(nx, w, Array.of("pra-", "li-", "ne"), "#0e7490", "praline");
    curNoteX += w;
  });

  const taktEndeX = curNoteX;
  const gesamtBreite = Math.max(880, taktEndeX + 10);
  const svg = `<svg viewBox="0 0 ${gesamtBreite} 166" style="width:100% !important; min-width:100% !important; height:auto !important; display:block !important; margin:0 !important;">${innerSvg}</svg>`;
  return { svg, ersteNoteX, taktEndeX, gesamtBreite };
}
const KAP23_INTROS = {
  1: {
    titel: "23.1 Sechzehntelnoten: Scho-ko-la-de! 🍫",
    icon: "🍫",
    farbe: "#7c3aed",
    text: "Teilst du <b>1 Viertelschlag (da)</b> in <b>4 gleich schnelle Töne</b>, entstehen <b>4 Sechzehntelnoten</b> mit <b>zwei dicken Balken</b> oben – gesprochen als <b>Scho-ko-la-de</b>!",
    merksatz: "💡 <b>Balken-Check:</b> <b>1 Balken</b> = 2 Achtel (lo-li) • <b>2 Balken</b> = 4 Sechzehntel (Scho-ko-la-de)!",
    symbole: Array.of("da", "loli", "schoko"),
    takt: "",
    muster: Array.of(0.5, 0.25, 0.25, 0.125, 0.125, 0.125, 0.125)
  },
  2: {
    titel: "23.2 Süssigkeiten-Kombis: Nuss-gip-fel, Mar-zi-pan &amp; Pra-li-ne",
    icon: "🥐",
    farbe: "#b45309",
    text: "Mischt man Achtel (lang) und Sechzehntel (kurz) innerhalb von <b>1 Schlag</b>, entstehen drei berühmte Rhythmen: <b>Nuss-gip-fel</b> (lang–kurz–kurz), <b>Mar-zi-pan</b> (kurz–kurz–lang) und <b>Pra-li-ne</b> (kurz–LANG–kurz)!",
    merksatz: "💡 <b>Doppelbalken-Trick:</b> Wo der <b>zweite kleine Balken</b> klebt, sitzen die beiden schnellen Sechzehntel!",
    symbole: Array.of("nuss", "marzi", "praline"),
    takt: "",
    muster: Array.of(0.25, 0.125, 0.125, 0.125, 0.125, 0.25, 0.125, 0.25, 0.125)
  },
  3: {
    titel: "23.3 Live-Tap-Groove: Süssigkeiten-Band 🎸",
    icon: "🎸",
    farbe: "#0891b2",
    text: "Jetzt spielst du live mit der <b>Groove-Band</b>! Nach dem 4er-Einzähler läuft der Balken über <b>Scho-ko-la-de, Nuss-gip-fel, Mar-zi-pan &amp; Pra-li-ne</b> – spiele mit der <b>Leertaste</b> oder per Klick exakt mit!",
    merksatz: "💡 <b>Groove-Tipp:</b> Sprich die Süssigkeiten beim Tippen innerlich mit – schaffe <b>2 saubere Takte</b>!",
    symbole: Array.of("schoko", "nuss", "marzi", "praline"),
    takt: "4/4",
    muster: Array.of(0.125, 0.125, 0.125, 0.125, 0.25, 0.125, 0.125, 0.125, 0.125, 0.25, 0.125, 0.25, 0.125)
  },
  4: {
    titel: "23.4 Live-Tap-Groove: Der Auftakt über den Taktstrich 🚀",
    icon: "🚀",
    farbe: "#0e7490",
    text: "Manche Stücke starten nicht auf Schlag 1, sondern mit einem <b>unvollständigen Auftakt</b> vor dem ersten Taktstrich! Wir zählen <b>1 – 2 – 3</b> ein, und auf <b>Schlag 4</b> startest du direkt über den Taktstrich in den nächsten Takt!",
    merksatz: "💡 <b>Auftakt-Trick:</b> Auftakt (1 Schlag) + Resttakt danach (3 Schläge) ergeben zusammen genau <b>4 Schläge (1 ganzen Takt)</b>!",
    symbole: Array.of("da", "taktstrich", "da", "bonbon"),
    takt: "",
    muster: Array.of(0.5, 0.5, 1.0)
  },
  5: {
    titel: "23.5 Die goldene Auftakt- &amp; Schlusstakt-Regel 🧮",
    icon: "🧮",
    farbe: "#0d9488",
    text: "In der Musik gilt immer: <b>Auftakt + letzter Takt (Schlusstakt) = 1 vollständiger Takt!</b> Fehlt am Anfang 1 Schlag, hat der Schlusstakt im 4/4-Takt genau 3 Schläge.",
    merksatz: "💡 <b>Rechen-Formel:</b> <b>Ganzer Takt minus Auftakt = Schlusstakt</b> (z. B. 4/4 minus 1 Schlag <i>da</i> = 3 Schläge <i>Kau-gum-mi</i>)!",
    symbole: Array.of("da", "taktstrich", "kaugummi"),
    takt: "4/4",
    muster: Array.of(0.5, 1.5)
  },
  6: {
    titel: "23.6 Boss-Challenge: Süssigkeiten- &amp; Auftakt-Finale 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Kapitel-Finale groovst du durch <b>3 Live-Band-Runden</b> mit allen Sechzehntel-Süssigkeiten und einem <b>Auftakt-Takt</b>! Schaffe jeweils <b>2 saubere Takte</b> für den Pokal!",
    merksatz: "💡 <b>Finale-Tipp:</b> Achte bei Runde 2 auf das <b>3er-Einzählen (1 – 2 – 3)</b>, damit du exakt auf Schlag 4 mit <i>lo-li</i> einsteigst!",
    symbole: Array.of("praline", "schoko", "bonbon"),
    takt: "4/4",
    muster: Array.of(0.125, 0.25, 0.125, 0.125, 0.125, 0.125, 0.125, 1.0)
  }
};

function zeigeKap23Intro(nr, startFn) {
  const info = KAP23_INTROS[nr];
  if (!info) { startFn(); return; }

  const svgHTML = baueKap23RhythmusSVG(info.symbole, info.takt).svg;

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="band23.stop(); zeigeKapitel(23)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${svgHTML}</div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap23-intro-hoeren">🔊 Beispiel-Rhythmus anhören</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#ecfeff; border:2px solid #a5f3fc; border-radius:14px; padding:12px 16px; font-size:14px; color:#164e63; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap23-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap23-intro-hoeren").onclick = () => {
    band23.stop();
    let t = 0;
    info.muster.forEach((d, k) => {
      band23.timers.push(setTimeout(() => band23.tapSound(d * 0.45, k === 0), t));
      t += Math.round(d * 536);
    });
  };
  document.getElementById("btn-kap23-intro-start").onclick = () => { band23.stop(); startFn(); };
}

function starteKap23Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  band23.stop();
  if (typeof stopAlleToene === "function") stopAlleToene();
  if (nummer === 1) starteKap23Schokolade();
  if (nummer === 2) starteKap23Kombis();
  if (nummer === 3) starteKap23Hoeren();
  if (nummer === 4) starteKap23Auftakt();
  if (nummer === 5) starteKap23Schlusstakt();
  if (nummer === 6) starteKap23Mix();
}
function starteKap23LiveTapRunde(cfg) {
  band23.stop();
  if (typeof stopAlleToene === "function") stopAlleToene();
  if (typeof ladeAlleSteinwaySamples === "function") ladeAlleSteinwaySamples();

  const schrittMs = 60000 / 56;
  const taktMs = schrittMs * 4;
  const svgInfo = baueKap23RhythmusSVG(cfg.symbole, cfg.takt || "");
  const startPct = (svgInfo.ersteNoteX / svgInfo.gesamtBreite) * 100;
  const spanPct = ((svgInfo.taktEndeX - svgInfo.ersteNoteX) / svgInfo.gesamtBreite) * 100;

  let gelungeneLoops = 0;
  let loopStartMs = 0;
  let trefferImLoop = new Set();
  let halteStartRel = -1;
  let tasteGedrueckt = false;

  const stopHalteTon = () => {
    tasteGedrueckt = false;
    halteStartRel = -1;
    if (typeof stopAlleToene === "function") stopAlleToene();
  };

  const startHalteTon = () => {
    stopHalteTon();
    tasteGedrueckt = true;
    if (typeof spieleMidi === "function") {
      const pegel = typeof AUDIO_PEGEL !== "undefined" ? AUDIO_PEGEL.klavier : 0.95;
      spieleMidi(64, 4.5, pegel);
    }
  };

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>${cfg.titel}</span><span>${cfg.fortschritt}</span></div>
      ${cfg.hinweisOben ? `<p style="font-size:17px; font-weight:800; color:#0e7490; margin:6px 0;">${cfg.hinweisOben}</p>` : ""}
      <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">
        <div style="position:relative; width:100%;">
          <div id="kap23-fill-bar" style="position:absolute; top:2px; bottom:2px; left:${startPct.toFixed(2)}%; width:0%; background:rgba(8,145,178,0.22); border-right:3px solid #0891b2; border-radius:4px; pointer-events:none; z-index:1;"></div>
          <div id="kap23-hold-bar" style="position:absolute; top:6px; bottom:6px; left:${startPct.toFixed(2)}%; width:0%; background:rgba(14,116,144,0.52); border-radius:6px; pointer-events:none; z-index:2; display:none;"></div>
          <div style="position:relative; z-index:3; width:100%;">${svgInfo.svg}</div>
        </div>
      </div>
      <div id="kap23-band-status" style="font-size:19px; font-weight:900; color:#0e7490; margin:6px 0;">🎧 Bereit? Tippe auf Start – die Band zählt ein!</div>
      <div style="display:flex; justify-content:center; gap:10px; margin:8px 0;">
        <button type="button" id="kap23-start-btn" class="btn-primary" style="background:#0891b2; font-size:17px;">🎸 Groove-Band starten</button>
        <button type="button" id="kap23-stop-btn" class="answer-btn" style="max-width:130px; display:none;">⏹ Stopp</button>
      </div>
      <button type="button" id="kap23-tap-pad" disabled style="width:100%; max-width:460px; height:118px; margin-top:8px; border-radius:20px; border:4px solid #0891b2; background:linear-gradient(180deg, #cffafe, #a5f3fc); color:#164e63; font-size:21px; font-weight:900; cursor:pointer; box-shadow:0 6px 0 #0e7490; opacity:0.55; user-select:none; touch-action:none;">
        🎹 HIER (ODER LEERTASTE) STEINWAY SPIELEN &amp; HALTEN!
      </button>
      <div id="kap23-loop-info" style="margin-top:8px; font-size:16px; font-weight:800; color:#475569;">Ziel: 2 saubere Takte im Groove schaffen (0 / 2)</div>
    </div>`;

  const statusEl = document.getElementById("kap23-band-status");
  const loopEl = document.getElementById("kap23-loop-info");
  const padBtn = document.getElementById("kap23-tap-pad");
  const startBtn = document.getElementById("kap23-start-btn");
  const stopBtn = document.getElementById("kap23-stop-btn");
  const fillBar = document.getElementById("kap23-fill-bar");
  const holdBar = document.getElementById("kap23-hold-bar");

  const starteTap = () => {
    if (!band23.aktiv || tasteGedrueckt) return;
    startHalteTon();
    padBtn.style.transform = "translateY(3px)";
    if (loopStartMs === 0) return;
    const diffMs = performance.now() - loopStartMs;
    if (diffMs < -180) return;
    const rel = (((diffMs % taktMs) + taktMs) % taktMs) / taktMs;
    halteStartRel = diffMs < 0 ? 0 : rel;
    cfg.zieleNorm.forEach((ziel, idx) => {
      const diff = Math.min(Math.abs(rel - ziel), 1 - Math.abs(rel - ziel));
      if (diff <= 0.12) trefferImLoop.add(idx);
    });
  };

  const beendeTap = () => {
    stopHalteTon();
    if (holdBar) holdBar.style.display = "none";
    if (padBtn) padBtn.style.transform = "";
  };

  const onKeyDown = (e) => {
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      if (e.repeat) return;
      if (!document.getElementById("kap23-tap-pad")) {
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
        return;
      }
      starteTap();
    }
  };

  const onKeyUp = (e) => {
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      beendeTap();
    }
  };

  window.removeEventListener("keydown", window._kap23KeyDown);
  window.removeEventListener("keyup", window._kap23KeyUp);
  window._kap23KeyDown = onKeyDown;
  window._kap23KeyUp = onKeyUp;
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  padBtn.onpointerdown = (e) => { e.preventDefault(); starteTap(); };
  padBtn.onpointerup = () => beendeTap();
  padBtn.onpointerleave = () => beendeTap();
  padBtn.onpointercancel = () => beendeTap();

  const updateBalken = () => {
    if (!band23.aktiv) return;
    if (loopStartMs > 0) {
      const rel = Math.min(1, Math.max(0, (performance.now() - loopStartMs) / taktMs));
      if (fillBar) fillBar.style.width = `${(rel * spanPct).toFixed(2)}%`;
      if (holdBar && halteStartRel >= 0) {
        const sRel = Math.min(halteStartRel, rel);
        holdBar.style.display = "block";
        holdBar.style.left = `${(startPct + sRel * spanPct).toFixed(2)}%`;
        holdBar.style.width = `${Math.max(1.2, (rel - sRel) * spanPct).toFixed(2)}%`;
      }
    }
    band23.rafId = requestAnimationFrame(updateBalken);
  };

  const starteGroove = () => {
    band23.stop();
    stopHalteTon();
    band23.aktiv = true;
    gelungeneLoops = 0;
    const ctx = band23.holeCtx();
    const schritte = cfg.einzaehlerSchritte || 4;
    const startVerzoegerung = Math.round(schritte * schrittMs);
    loopStartMs = performance.now() + startVerzoegerung;
    startBtn.blur();
    startBtn.style.display = "none";
    stopBtn.style.display = "inline-block";
    padBtn.disabled = false;
    padBtn.style.opacity = "1";

    for (let i = 0; i < schritte; i++) {
      const id = setTimeout(() => {
        if (!band23.aktiv) return;
        band23.einzaehlerKlick(i === 0);
        statusEl.textContent = `🎙️ Einzählen: ${i + 1} …`;
      }, Math.round(i * schrittMs));
      band23.timers.push(id);
    }

    band23.rafId = requestAnimationFrame(updateBalken);

    const planeLoop = () => {
      if (!band23.aktiv) return;
      loopStartMs = performance.now();
      trefferImLoop = new Set();
      if (halteStartRel >= 0) halteStartRel = 0;
      if (fillBar) fillBar.style.width = "0%";
      statusEl.style.color = "#059669";
      statusEl.textContent = "🔥 Groove läuft! Spiele mit der Leertaste oder per Klick mit!";
      band23.planeBandLoop(cfg.songNr || 1, ctx.currentTime + 0.02, taktMs / 1000);

      const id = setTimeout(() => {
        if (!band23.aktiv) return;
        const mindestTreffer = Math.max(2, cfg.zieleNorm.length - 1);
        if (trefferImLoop.size >= mindestTreffer) {
          gelungeneLoops++;
          loopEl.textContent = `Ziel: 2 saubere Takte im Groove schaffen (${gelungeneLoops} / 2) ✅`;
          if (gelungeneLoops >= 2) {
            band23.stop();
            stopHalteTon();
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
            cfg.onErfolg();
            return;
          }
        } else {
          gelungeneLoops = 0;
          loopEl.textContent = "Ziel: 2 saubere Takte im Groove schaffen (0 / 2)";
          statusEl.style.color = "#b45309";
          statusEl.textContent = `Fast! (${trefferImLoop.size} von ${cfg.zieleNorm.length} getroffen) – bleib im Groove!`;
        }
        planeLoop();
      }, taktMs);
      band23.timers.push(id);
    };

    const startId = setTimeout(planeLoop, startVerzoegerung);
    band23.timers.push(startId);
  };

  startBtn.onclick = starteGroove;
  stopBtn.onclick = () => {
    band23.stop();
    stopHalteTon();
    loopStartMs = 0;
    if (fillBar) fillBar.style.width = "0%";
    if (holdBar) holdBar.style.display = "none";
    startBtn.style.display = "inline-block";
    stopBtn.style.display = "none";
    padBtn.disabled = true;
    padBtn.style.opacity = "0.55";
    statusEl.style.color = "#0e7490";
    statusEl.textContent = "⏹ Gestoppt – tippe auf Start für einen neuen Versuch!";
  };
}
function starteKap23Schokolade(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(1, () => starteKap23Schokolade(true)); return; }

  const spielePattern = (symbole) => {
    band23.stop();
    const schritt = 0.268;
    let t = 0;
    symbole.forEach((s) => {
      const m = s === "schoko" ? Array.of(1, 1, 1, 1) : s === "loli" ? Array.of(2, 2) : Array.of(4);
      m.forEach((len, k) => {
        band23.timers.push(setTimeout(() => band23.tapSound(len * schritt * 0.85, k === 0), t));
        t += len * schritt * 1000;
      });
    });
  };

  const aufg = Array.of(
    { sym: Array.of("schoko"), frage: "Wie viele Sechzehntelnoten passen zusammen in 1 Viertelschlag?", ok: "4", opts: Array.of("4|4 Sechzehntel (Scho-ko-la-de)", "2|2 Sechzehntel (lo-li)", "3|3 Sechzehntel") },
    { sym: Array.of("schoko"), frage: "Woran erkennst du sofort eine Sechzehntel-Gruppe?", ok: "2", opts: Array.of("2|An zwei dicken Querbalken oben", "1|An einem einzelnen Querbalken", "0|An einem weissen Notenkopf") },
    { sym: Array.of("schoko", "da", "schoko", "da"), frage: "Wie spricht man diesen 4/4-Takt rhythmisch aus?", ok: "a", opts: Array.of("a|Scho-ko-la-de – da – Scho-ko-la-de – da", "b|lo-li – da – lo-li – da", "c|da – Scho-ko-la-de – da – Scho-ko-la-de") },
    { sym: Array.of("da", "loli", "schoko", "da"), frage: "Auf welchem Schlag (1, 2, 3 oder 4) steht hier «Scho-ko-la-de»?", ok: "3", opts: Array.of("3|Auf Schlag 3", "2|Auf Schlag 2", "4|Auf Schlag 4") },
    { sym: Array.of("schoko", "schoko", "loli", "da"), frage: "Wie viele Töne erklingen in diesem ganzen 4/4-Takt insgesamt?", ok: "11", opts: Array.of("11|11 Töne (4 + 4 + 2 + 1)", "8|8 Töne (2 + 2 + 2 + 2)", "4|4 Töne (1 + 1 + 1 + 1)") }
  );
  let idx = -1;

  const render = (fb = "") => {
    if (idx === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>23.1 Erst anschauen &amp; verstehen</span><span>4 Sechzehntel = 1 Schlag</span></div>
          <h2>Die Sechzehntelnoten: Scho-ko-la-de! 🍫🎵</h2>
          <p style="font-size:15px; margin:6px 0;">Teilt man <strong>1 Viertel (da)</strong> in <strong>4 gleich schnelle Töne</strong>, entstehen <strong>4 Sechzehntelnoten</strong> mit <strong>zwei Balken</strong>:</p>
          <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${baueKap23RhythmusSVG(Array.of("da", "loli", "schoko"), "").svg}</div>
          <p style="font-size:14px; color:#475569; line-height:1.5;">
            ⚫ <strong>da</strong> = 1 Viertel (1 Schlag)<br>
            🍭 <strong>lo-li</strong> = 2 Achtel mit <strong>1 Balken</strong> (1 Schlag)<br>
            🍫 <strong>Scho-ko-la-de</strong> = 4 Sechzehntel mit <strong>2 Balken</strong> (1 Schlag)
          </p>
          <button type="button" class="btn-primary" style="background:#0891b2; margin-top:8px;" onclick="k23Go1()">Alles klar – Quiz starten! ▶️</button>
        </div>`;
      return;
    }
    if (idx >= aufg.length) return abschliessenSpiel("kap23_1", 100, "Sechzehntel-Entdecker:in! 🍫✨", "Du erkennst 4 Sechzehntelnoten (Scho-ko-la-de) sofort an ihren zwei Balken!");
    const q = aufg.at(idx);
    const btns = mischeZufallKap23(q.opts).map((e) => { const [v, l] = e.split("|"); return `<button type="button" class="answer-btn" style="background:#ecfeff; border-color:#0891b2; color:#164e63;" onclick="k23A1('${v}')">${l}</button>`; }).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>23.1 Scho-ko-la-de (Sechzehntel)</span><span>${idx + 1} / ${aufg.length}</span></div>
        <div style="width:100%; margin:6px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${baueKap23RhythmusSVG(q.sym, q.sym.length > 1 ? "4/4" : "").svg}</div>
        <div><button type="button" class="btn-primary" style="background:#0891b2; margin:6px 0;" onclick="k23H1()">🔊 Rhythmus vorspielen</button></div>
        <h3 style="margin:6px 0;">${q.frage}</h3>
        ${fb ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    window.k23H1 = () => spielePattern(q.sym);
  };
  window.k23Go1 = () => { idx = 0; render(); };
  window.k23A1 = (w) => {
    if (w === aufg.at(idx).ok) { band23.tapSound(0.25, true); idx++; render(); }
    else { klavierAudio?.spieleQuietsch?.(); render("Schau genau auf die Balken und Silben unter jedem Notenkopf!"); }
  };
  render();
}

function starteKap23Kombis(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(2, () => starteKap23Kombis(true)); return; }

  const spieleKombi = (typ) => {
    band23.stop();
    const m = typ === "nuss" ? Array.of(0.536, 0.268, 0.268) : typ === "marzi" ? Array.of(0.268, 0.268, 0.536) : typ === "praline" ? Array.of(0.268, 0.536, 0.268) : Array.of(0.268, 0.268, 0.268, 0.268);
    let t = 0;
    m.forEach((d, k) => { band23.timers.push(setTimeout(() => band23.tapSound(d * 0.85, k === 0), t)); t += d * 1000; });
  };

  const aufg = Array.of(
    { sym: Array.of("nuss"), frage: "Welches Wort passt zu «lang – kurz – kurz» (Achtel + 2 Sechzehntel)?", ok: "nuss", opts: Array.of("nuss|🥐 Nuss-gip-fel (lang – kurz – kurz)", "marzi|🍯 Mar-zi-pan (kurz – kurz – lang)", "praline|🎁 Pra-li-ne (kurz – LANG – kurz)") },
    { sym: Array.of("marzi"), frage: "Welches Wort passt zu «kurz – kurz – lang» (2 Sechzehntel + Achtel)?", ok: "marzi", opts: Array.of("marzi|🍯 Mar-zi-pan (kurz – kurz – lang)", "nuss|🥐 Nuss-gip-fel (lang – kurz – kurz)", "schoko|🍫 Scho-ko-la-de (4 Sechzehntel)") },
    { sym: Array.of("praline"), frage: "Welches Wort passt zu «kurz – LANG – kurz» (Sechzehntel – Achtel – Sechzehntel)?", ok: "praline", opts: Array.of("praline|🎁 Pra-li-ne (kurz – LANG – kurz)", "nuss|🥐 Nuss-gip-fel (lang – kurz – kurz)", "marzi|🍯 Mar-zi-pan (kurz – kurz – lang)") },
    { sym: Array.of("nuss", "da", "marzi", "da"), frage: "Lies diesen 4/4-Takt von links nach rechts:", ok: "a", opts: Array.of("a|🥐 Nuss-gip-fel – da – 🍯 Mar-zi-pan – da", "b|🍯 Mar-zi-pan – da – 🥐 Nuss-gip-fel – da", "c|🎁 Pra-li-ne – da – 🍫 Scho-ko-la-de – da") },
    { sym: Array.of("praline", "schoko", "bonbon"), frage: "Welche zwei Süssigkeiten stehen am Anfang dieses Taktes?", ok: "a", opts: Array.of("a|🎁 Pra-li-ne + 🍫 Scho-ko-la-de", "b|🥐 Nuss-gip-fel + 🍯 Mar-zi-pan", "c|🍫 Scho-ko-la-de + 🎁 Pra-li-ne") }
  );
  let idx = -1;

  const render = (fb = "") => {
    if (idx === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>23.2 Erst anschauen &amp; verstehen</span><span>3 Süssigkeiten-Kombis</span></div>
          <h2>Nuss-gip-fel, Mar-zi-pan &amp; Pra-li-ne! 🥐🍯🎁</h2>
          <p style="font-size:15px; margin:6px 0;">Mischt man <strong>Achtel (lang)</strong> und <strong>Sechzehntel (kurz)</strong> innerhalb von 1 Schlag, entstehen 3 berühmte Rhythmen:</p>
          <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${baueKap23RhythmusSVG(Array.of("nuss", "marzi", "praline"), "").svg}</div>
          <p style="font-size:14px; color:#475569; line-height:1.5;">
            🥐 <strong>Nuss-gip-fel (2+1+1):</strong> lang – kurz – kurz<br>
            🍯 <strong>Mar-zi-pan (1+1+2):</strong> kurz – kurz – lang<br>
            🎁 <strong>Pra-li-ne (1+2+1):</strong> kurz – LANG – kurz
          </p>
          <button type="button" class="btn-primary" style="background:#0891b2; margin-top:8px;" onclick="k23Go2()">Alles klar – Quiz starten! ▶️</button>
        </div>`;
      return;
    }
    if (idx >= aufg.length) return abschliessenSpiel("kap23_2", 100, "Süssigkeiten-Kenner:in! 🥐🍯🎁", "Du unterscheidest Nuss-gip-fel, Mar-zi-pan und Pra-li-ne sicher!");
    const q = aufg.at(idx);
    const btns = mischeZufallKap23(q.opts).map((e) => { const [v, l] = e.split("|"); return `<button type="button" class="answer-btn" style="background:#ecfeff; border-color:#0891b2; color:#164e63;" onclick="k23A2('${v}')">${l}</button>`; }).join("");
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>23.2 Nuss-gip-fel, Mar-zi-pan &amp; Pra-li-ne</span><span>${idx + 1} / ${aufg.length}</span></div>
        <div style="width:100%; margin:6px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${baueKap23RhythmusSVG(q.sym, q.sym.length > 1 ? "4/4" : "").svg}</div>
        <div><button type="button" class="btn-primary" style="background:#0891b2; margin:6px 0;" onclick="k23H2()">🔊 Süssigkeit vorspielen</button></div>
        <h3 style="margin:6px 0;">${q.frage}</h3>
        ${fb ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${fb}</div>` : ""}
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:10px auto 0;">${btns}</div>
      </div>`;
    window.k23H2 = () => spieleKombi(q.sym.at(0));
  };
  window.k23Go2 = () => { idx = 0; render(); };
  window.k23A2 = (w) => {
    if (w === aufg.at(idx).ok) { band23.tapSound(0.25, true); idx++; render(); }
    else { klavierAudio?.spieleQuietsch?.(); render("Hör dir den Rhythmus nochmal an – wo sitzt der doppelte Balken?"); }
  };
  render();
}
function starteKap23Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(3, () => starteKap23Hoeren(true)); return; }

  const runden = Array.of(
    { symbole: Array.of("schoko", "da", "da", "da"), ziele: Array.of(0, 0.0625, 0.125, 0.1875, 0.25, 0.5, 0.75) },
    { symbole: Array.of("nuss", "da", "marzi", "da"), ziele: Array.of(0, 0.125, 0.1875, 0.25, 0.5, 0.5625, 0.625, 0.75) },
    { symbole: Array.of("praline", "da", "schoko", "da"), ziele: Array.of(0, 0.0625, 0.1875, 0.25, 0.5, 0.5625, 0.625, 0.6875, 0.75) }
  );
  let idx = 0;

  const weiter = () => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap23_3", 120, "Süssigkeiten-Groover:in! 🍫🥐🎸", "Du spielst Scho-ko-la-de, Nuss-gip-fel, Mar-zi-pan und Pra-li-ne perfekt mit der Band!");
      return;
    }
    const r = runden.at(idx);
    starteKap23LiveTapRunde({
      titel: "23.3 Live-Tap-Groove: Süssigkeiten-Band",
      fortschritt: `${idx + 1} / ${runden.length}`,
      symbole: r.symbole, takt: "4/4", songNr: 1,
      einzaehlerSchritte: 4, zieleNorm: r.ziele,
      onErfolg: () => { idx++; weiter(); }
    });
  };
  weiter();
}

function starteKap23Auftakt(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(4, () => starteKap23Auftakt(true)); return; }

  const runden = Array.of(
    {
      hinweis: "Einzählen: 1 – 2 – 3 → auf 4 los: [da (4)] | [da (1)] – bon-bon (2–3) = 4 Schläge!",
      symbole: Array.of("da", "taktstrich", "da", "bonbon"),
      ziele: Array.of(0.0, 0.25, 0.5)
    },
    {
      hinweis: "Einzählen: 1 – 2 – 3 → auf 4 los: [lo-li (4)] | [bon-bon (1–2)] – da (3) = 4 Schläge!",
      symbole: Array.of("loli", "taktstrich", "bonbon", "da"),
      ziele: Array.of(0.0, 0.125, 0.25, 0.75)
    },
    {
      hinweis: "Einzählen: 1 – 2 – 3 → auf 4 los: [scho-ko-la-de (4)] | [da (1)] – da (2) – da (3) = 4 Schläge!",
      symbole: Array.of("schoko", "taktstrich", "da", "da", "da"),
      ziele: Array.of(0.0, 0.0625, 0.125, 0.1875, 0.25, 0.5, 0.75)
    }
  );
  let idx = -1;

  const weiter = () => {
    if (idx === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>23.4 Erst entdecken</span><span>Auftakt + Rest = 1 ganzer Takt</span></div>
          <h2>Der Auftakt: Zusammen genau 1 ganzer Takt! 🚀🎵</h2>
          <p style="font-size:15px; margin:6px 0;">Der <strong>Auftakt (1 Schlag)</strong> und der <strong>unvollständige Takt danach (3 Schläge)</strong> ergeben zusammen genau <strong>4 Schläge (1 ganzen Takt)</strong>:</p>
          <div style="width:100%; margin:8px 0; padding:10px 14px; background:#ecfeff; border:3px solid #0891b2; border-radius:16px; box-sizing:border-box;">${baueKap23RhythmusSVG(Array.of("da", "taktstrich", "da", "bonbon"), "").svg}</div>
          <p style="font-size:14px; color:#475569;">Wir zählen <strong>1 – 2 – 3</strong> ein, und genau auf <strong>Schlag 4</strong> spielst du den Auftakt über den Taktstrich in die 3 restlichen Schläge!</p>
          <button type="button" class="btn-primary" style="background:#0891b2; margin-top:8px;" onclick="k23Go4()">Alles klar – Auftakt-Groove starten! ▶️</button>
        </div>`;
      return;
    }
    if (idx >= runden.length) {
      abschliessenSpiel("kap23_4", 120, "Auftakt-Starter:in! 🚀🎶", "Auftakt + Resttakt ergeben bei dir immer genau einen ganzen Takt!");
      return;
    }
    const r = runden.at(idx);
    starteKap23LiveTapRunde({
      titel: "23.4 Live-Tap-Groove: Auftakt über den Taktstrich",
      fortschritt: `${idx + 1} / ${runden.length}`,
      hinweisOben: r.hinweis,
      symbole: r.symbole, takt: "", songNr: 1,
      einzaehlerSchritte: 3, zieleNorm: r.ziele,
      onErfolg: () => { idx++; weiter(); }
    });
  };
  window.k23Go4 = () => { idx = 0; weiter(); };
  weiter();
}
function starteKap23Schlusstakt(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(5, () => starteKap23Schlusstakt(true)); return; }

  const aufg = Array.of(
    { takt: "4/4", auftakt: Array.of("da"), schluss: Array.of("kaugummi"), opts: Array.of("kau|Kau-gum-mi (3 Schläge)", "bon|Bon-bon (2 Schläge)", "da|da (1 Schlag)"), ok: "kau", e: "1 (da) + 3 (Kau-gum-mi) = 4 Schläge!" },
    { takt: "3/4", auftakt: Array.of("da"), schluss: Array.of("bonbon"), opts: Array.of("bon|Bon-bon (2 Schläge)", "da|da (1 Schlag)", "kau|Kau-gum-mi (3 Schläge)"), ok: "bon", e: "1 (da) + 2 (Bon-bon) = 3 Schläge!" },
    { takt: "4/4", auftakt: Array.of("bonbon"), schluss: Array.of("bonbon"), opts: Array.of("bon|Bon-bon (2 Schläge)", "da|da (1 Schlag)", "kau|Kau-gum-mi (3 Schläge)"), ok: "bon", e: "2 (Bon-bon) + 2 (Bon-bon) = 4 Schläge!" },
    { takt: "2/4", auftakt: Array.of("da"), schluss: Array.of("da"), opts: Array.of("da|da (1 Schlag)", "bon|Bon-bon (2 Schläge)", "li|li (½ Schlag)"), ok: "da", e: "1 (da) + 1 (da) = 2 Schläge!" },
    { takt: "3/4", auftakt: Array.of("einzelAchtel"), schluss: Array.of("bonbon", "einzelAchtel"), opts: Array.of("25|Bon-bon + li (2½ Schläge)", "bon|Bon-bon (2 Schläge)", "kau|Kau-gum-mi (3 Schläge)"), ok: "25", e: "½ (li) + 2½ = 3 Schläge!" },
    { takt: "4/4", auftakt: Array.of("schoko"), schluss: Array.of("kaugummi"), opts: Array.of("kau|Kau-gum-mi (3 Schläge)", "bon|Bon-bon (2 Schläge)", "da|da (1 Schlag)"), ok: "kau", e: "1 (Scho-ko-la-de) + 3 (Kau-gum-mi) = 4 Schläge!" }
  );
  let i = -1, geloest = false;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>23.5 Die goldene Auftakt-Regel</span><span>Auftakt + Schlusstakt = 1 Takt</span></div>
          <h2>Auftakt &amp; Schlusstakt zusammenrechnen 🧮🎵</h2>
          <p style="font-size:15px; margin:6px 0;"><strong>Auftakt + Schlusstakt = genau 1 vollständiger Takt!</strong></p>
          <div style="display:flex; justify-content:center; align-items:center; gap:8px; background:#ecfeff; border:2px solid #67e8f9; border-radius:14px; padding:8px; margin:8px 0;">
            <strong style="font-size:22px; color:#0e7490;">4/4</strong>
            <div>${baueKap23RhythmusSVG(Array.of("da"), "").svg}<br><small>Auftakt</small></div>
            <strong style="font-size:22px;">+</strong>
            <div>${baueKap23RhythmusSVG(Array.of("kaugummi"), "").svg}<br><small>Schlusstakt</small></div>
          </div>
          <button type="button" class="btn-primary" style="background:#0891b2; margin-top:6px;" onclick="k23Start5()">Alles klar – Rechnen starten! ▶️</button>
        </div>`;
      return;
    }
    if (i >= aufg.length) return abschliessenSpiel("kap23_5", 130, "Auftakt-Rechenkünstler:in! 🧮✨", "Du berechnest jeden Schlusstakt passend zum Auftakt!");
    const q = aufg.at(i);
    const schlussBox = geloest
      ? `<div style="background:#dcfce7; border:3px solid #22c55e; border-radius:12px; padding:4px 8px;">${baueKap23RhythmusSVG(q.schluss, "").svg}</div>`
      : `<div style="background:#fef9c3; border:3px dashed #eab308; border-radius:12px; padding:22px 34px; font-size:30px; font-weight:900; color:#854d0e;">?</div>`;
    const btns = geloest
      ? `<button type="button" class="btn-primary" style="background:#0891b2;" onclick="k23Next5()">Weiter zur nächsten Aufgabe ▶️</button>`
      : mischeZufallKap23(q.opts).map((e) => { const [v, l] = e.split("|"); return `<button type="button" class="answer-btn" style="background:#ecfeff; border-color:#0891b2; color:#164e63;" onclick="k23A5('${v}')">${l}</button>`; }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>23.5 Auftakt &amp; Schlusstakt</span><span>${i + 1} / ${aufg.length}</span></div>
        <h2>Taktart ${q.takt}: Was fehlt im Schlusstakt?</h2>
        <div style="display:flex; justify-content:center; align-items:center; gap:8px; flex-wrap:wrap; background:#f8fafc; border:2px solid #cbd5e1; border-radius:14px; padding:8px; margin:8px 0;">
          <strong style="font-size:24px; color:#0e7490;">${q.takt}</strong>
          <div>${baueKap23RhythmusSVG(q.auftakt, "").svg}<br><small style="color:#64748b; font-weight:800;">Auftakt</small></div>
          <strong style="font-size:24px; color:#475569;">+</strong>
          <div>${schlussBox}<br><small style="color:#64748b; font-weight:800;">Schlusstakt</small></div>
        </div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Rechne: Ganzer Takt minus Auftakt = Schlusstakt!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:8px auto 0;">${btns}</div>
      </div>`;
  };

  window.k23Start5 = () => { i = 0; geloest = false; show(); };
  window.k23Next5 = () => { i++; geloest = false; show(); };
  window.k23A5 = (w) => {
    const q = aufg.at(i);
    if (w === q.ok) { band23.tapSound(0.25, true); geloest = true; show(q.e + " ✅"); }
    else { klavierAudio?.spieleQuietsch?.(); show("Nicht ganz: " + q.e + " ❌"); }
  };
  show();
}

function starteKap23Mix(skipIntro = false) {
  if (!skipIntro) { zeigeKap23Intro(6, () => starteKap23Mix(true)); return; }

  const runden = Array.of(
    {
      titel: "23.6 Boss-Challenge: Runde 1 / 3",
      hinweis: "Einzählen: 1 – 2 – 3 – 4 → scho-ko-la-de – nuss-gip-fel – mar-zi-pan – pra-li-ne!",
      symbole: Array.of("schoko", "nuss", "marzi", "praline"),
      einzaehler: 4,
      ziele: Array.of(0, 0.0625, 0.125, 0.1875, 0.25, 0.375, 0.4375, 0.5, 0.5625, 0.625, 0.75, 0.8125, 0.9375)
    },
    {
      titel: "23.6 Boss-Challenge: Runde 2 / 3 (Auftakt + 3 Schläge = 4 Schläge!)",
      hinweis: "Einzählen: 1 – 2 – 3 → auf 4 los: [lo-li (4)] | [nuss-gip-fel (1)] – bon-bon (2–3)!",
      symbole: Array.of("loli", "taktstrich", "nuss", "bonbon"),
      einzaehler: 3,
      ziele: Array.of(0.0, 0.125, 0.25, 0.375, 0.4375, 0.5)
    },
    {
      titel: "23.6 Boss-Challenge: Finale 3 / 3",
      hinweis: "Einzählen: 1 – 2 – 3 – 4 → pra-li-ne – scho-ko-la-de – bon-bon!",
      symbole: Array.of("praline", "schoko", "bonbon"),
      einzaehler: 4,
      ziele: Array.of(0, 0.0625, 0.1875, 0.25, 0.3125, 0.375, 0.4375, 0.5)
    }
  );
  let idx = 0;

  const weiter = () => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap23_6", 150, "Süssigkeiten- & Auftakt-Meister:in! 🏆🎹", "Du hast alle Sechzehntel-Muster und den Auftakt auf dem Steinway-Flügel im Groove gemeistert!");
      return;
    }
    const r = runden.at(idx);
    starteKap23LiveTapRunde({
      titel: r.titel,
      fortschritt: `${idx + 1} / ${runden.length}`,
      hinweisOben: r.hinweis,
      symbole: r.symbole, takt: r.einzaehler === 4 ? "4/4" : "", songNr: 3,
      einzaehlerSchritte: r.einzaehler, zieleNorm: r.ziele,
      onErfolg: () => { idx++; weiter(); }
    });
  };
  weiter();
}
