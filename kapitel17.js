// =========================================================
// KAPITEL 17: Rhythmik – da-a-li, punktierte Viertelpause, 3/8 & 6/8 + Funk-Band
// =========================================================

const funkBand17 = {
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
    g.gain.setValueAtTime(0.45, zeit);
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
    g.gain.setValueAtTime(0.32, zeit);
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
    g.gain.setValueAtTime(offen ? 0.16 : 0.11, zeit);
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
    filter.frequency.setValueAtTime(1400, zeit);
    filter.frequency.exponentialRampToValueAtTime(260, zeit + Math.min(0.18, dauer));
    g.gain.setValueAtTime(0.28, zeit);
    g.gain.exponentialRampToValueAtTime(0.001, zeit + dauer);
    osc.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    osc.start(zeit);
    osc.stop(zeit + dauer + 0.02);
  },

  funkGitarre(freqs, zeit, dauer = 0.14) {
    const ctx = this.holeCtx();
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(f, zeit);
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1750, zeit);
      filter.Q.setValueAtTime(2.2, zeit);
      g.gain.setValueAtTime(0.075, zeit);
      g.gain.exponentialRampToValueAtTime(0.001, zeit + dauer);
      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(zeit);
      osc.stop(zeit + dauer + 0.02);
    });
  },

  einzaehlerKlick(betont = false) {
    const ctx = this.holeCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betont ? 1050 : 780, t);
    g.gain.setValueAtTime(0.26, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  },

  tapSound(dauerSek = 0.25, betont = false) {
    const ctx = this.holeCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const klick = ctx.createOscillator();
    const g = ctx.createGain();
    const kg = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(betont ? 440 : 370, t);
    g.gain.setValueAtTime(0.26, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.14, dauerSek * 0.85));
    klick.type = "sine";
    klick.frequency.setValueAtTime(betont ? 980 : 820, t);
    klick.frequency.exponentialRampToValueAtTime(260, t + 0.04);
    kg.gain.setValueAtTime(0.24, t);
    kg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    klick.connect(kg);
    kg.connect(ctx.destination);
    osc.start(t);
    klick.start(t);
    osc.stop(t + Math.max(0.16, dauerSek * 0.9));
    klick.stop(t + 0.06);
  },

  planeBandLoop(songNr, startZeitCtx, taktDauerSek) {
    if (songNr === 1) {
      const achtel = taktDauerSek / 8;
      for (let i = 0; i < 8; i++) {
        const t = startZeitCtx + i * achtel;
        this.hihat(t, i === 7);
        if (i === 0 || i === 3 || i === 4) this.kick(t);
        if (i === 2 || i === 6) this.snare(t);
      }
      this.slapBass(82.41, startZeitCtx + 0 * achtel, achtel * 1.3);
      this.slapBass(82.41, startZeitCtx + 1.5 * achtel, achtel * 0.7);
      this.slapBass(110.0, startZeitCtx + 3 * achtel, achtel * 1.1);
      this.slapBass(123.47, startZeitCtx + 4 * achtel, achtel * 1.2);
      this.slapBass(146.83, startZeitCtx + 6 * achtel, achtel * 0.9);
      this.slapBass(164.81, startZeitCtx + 7 * achtel, achtel * 0.9);
      const em7 = Array.of(329.63, 392.0, 493.88, 587.33);
      const a9 = Array.of(329.63, 415.3, 493.88, 554.37);
      this.funkGitarre(em7, startZeitCtx + 1 * achtel, 0.12);
      this.funkGitarre(em7, startZeitCtx + 3 * achtel, 0.11);
      this.funkGitarre(a9, startZeitCtx + 5 * achtel, 0.13);
      this.funkGitarre(a9, startZeitCtx + 6.5 * achtel, 0.1);
    } else if (songNr === 2) {
      const achtel = taktDauerSek / 6;
      for (let i = 0; i < 6; i++) {
        const t = startZeitCtx + i * achtel;
        this.hihat(t, i === 5);
        if (i === 0 || i === 2) this.kick(t);
        if (i === 3) this.snare(t);
      }
      this.slapBass(130.81, startZeitCtx + 0 * achtel, achtel * 1.6);
      this.slapBass(164.81, startZeitCtx + 2 * achtel, achtel * 0.9);
      this.slapBass(110.0, startZeitCtx + 3 * achtel, achtel * 1.6);
      this.slapBass(98.0, startZeitCtx + 5 * achtel, achtel * 0.9);
      const cmaj = Array.of(329.63, 392.0, 493.88, 587.33);
      const am7 = Array.of(329.63, 392.0, 440.0, 523.25);
      this.funkGitarre(cmaj, startZeitCtx + 1 * achtel, 0.14);
      this.funkGitarre(cmaj, startZeitCtx + 2 * achtel, 0.12);
      this.funkGitarre(am7, startZeitCtx + 4 * achtel, 0.14);
      this.funkGitarre(am7, startZeitCtx + 5 * achtel, 0.12);
    } else {
      const achtel = taktDauerSek / 8;
      for (let i = 0; i < 8; i++) {
        const t = startZeitCtx + i * achtel;
        this.hihat(t, i % 2 === 1);
        if (i === 0 || i === 2 || i === 4 || i === 6) this.kick(t);
        if (i === 2 || i === 6) this.snare(t);
      }
      this.slapBass(73.42, startZeitCtx + 0 * achtel, achtel * 0.85);
      this.slapBass(146.83, startZeitCtx + 1 * achtel, achtel * 0.85);
      this.slapBass(73.42, startZeitCtx + 2 * achtel, achtel * 0.85);
      this.slapBass(130.81, startZeitCtx + 3 * achtel, achtel * 0.85);
      this.slapBass(98.0, startZeitCtx + 4 * achtel, achtel * 0.85);
      this.slapBass(196.0, startZeitCtx + 5 * achtel, achtel * 0.85);
      this.slapBass(110.0, startZeitCtx + 6 * achtel, achtel * 0.85);
      this.slapBass(130.81, startZeitCtx + 7 * achtel, achtel * 0.85);
      const dm7 = Array.of(349.23, 440.0, 523.25, 659.25);
      const g13 = Array.of(349.23, 440.0, 493.88, 659.25);
      this.funkGitarre(dm7, startZeitCtx + 1 * achtel, 0.11);
      this.funkGitarre(dm7, startZeitCtx + 3 * achtel, 0.11);
      this.funkGitarre(g13, startZeitCtx + 5 * achtel, 0.11);
      this.funkGitarre(g13, startZeitCtx + 7 * achtel, 0.11);
    }
  },

  spieleBeispiel(muster, tempoMs = 500) {
    this.stop();
    let zeit = 0;
    muster.forEach((item, idx) => {
      const schlaege = typeof item === "number" ? item : item.d;
      const pause = typeof item === "object" && item.pause;
      const akzent = typeof item === "object" ? !!item.akzent : idx === 0;
      const id = setTimeout(() => {
        if (!pause) this.tapSound((schlaege * tempoMs) / 1000, akzent);
      }, zeit);
      this.timers.push(id);
      zeit += schlaege * tempoMs;
    });
  },
};
function mischeZufallKap17(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function baueKap17RhythmusSVG(symbole, taktArt = "") {
  const istAchtelTakt = taktArt === "3/8" || taktArt === "6/8";
  const pxProEinheit = istAchtelTakt ? 86 : 134;
  const einheitenMap = {
    da: 1, loli: 1, bonbon: 2, punktViertel: 1.5, einzelAchtel: 0.5,
    daali: 2, kaugummi: 3, gummibaerchen: 4, sch: 1,
    punktViertelPause: istAchtelTakt ? 3 : 1.5,
    schokola: istAchtelTakt ? 3 : 1,
    kokona: istAchtelTakt ? 3 : 1
  };

  const taktStartX = taktArt ? 96 : 36;
  const ersteNoteX = taktStartX + 44;
  let curNoteX = ersteNoteX;
  const y = 84;
  let innerSvg = "";

  if (taktArt) {
    const [oben, unten] = taktArt.split("/");
    innerSvg += `<text x="42" y="62" text-anchor="middle" font-size="36" font-weight="900" fill="#b45309">${oben}</text>`;
    innerSvg += `<text x="42" y="100" text-anchor="middle" font-size="36" font-weight="900" fill="#b45309">${unten}</text>`;
    innerSvg += `<line x1="78" y1="20" x2="78" y2="114" stroke="#cbd5e1" stroke-width="3" />`;
  }

  symbole.forEach((typ) => {
    const w = (einheitenMap[typ] || 1) * pxProEinheit;
    const nx = curNoteX;

    if (typ === "da") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16" ry="11.5" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${nx + 14.5}" y1="${y}" x2="${nx + 14.5}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#475569">da</text>`;

    } else if (typ === "loli") {
      const x1 = nx, x2 = nx + w * 0.5;
      innerSvg += `<ellipse cx="${x1}" cy="${y}" rx="14.5" ry="10.5" transform="rotate(-18 ${x1} ${y})" fill="#0f172a" />`;
      innerSvg += `<ellipse cx="${x2}" cy="${y}" rx="14.5" ry="10.5" transform="rotate(-18 ${x2} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${x1 + 13}" y1="${y}" x2="${x1 + 13}" y2="${y - 52}" stroke="#0f172a" stroke-width="3.4" />`;
      innerSvg += `<line x1="${x2 + 13}" y1="${y}" x2="${x2 + 13}" y2="${y - 52}" stroke="#0f172a" stroke-width="3.4" />`;
      innerSvg += `<line x1="${x1 + 11.5}" y1="${y - 52}" x2="${x2 + 14.5}" y2="${y - 52}" stroke="#0f172a" stroke-width="7.5" />`;
      innerSvg += `<text x="${x1}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#0284c7">lo-</text>`;
      innerSvg += `<text x="${x2}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#0284c7">li</text>`;

    } else if (typ === "bonbon") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16" ry="11.5" transform="rotate(-18 ${nx} ${y})" fill="none" stroke="#0f172a" stroke-width="3.8" />`;
      innerSvg += `<line x1="${nx + 14.5}" y1="${y}" x2="${nx + 14.5}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#0d9488">bon-</text>`;
      innerSvg += `<text x="${nx + w * 0.5}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#0d9488">bon</text>`;

    } else if (typ === "punktViertel") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="16" ry="11.5" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${nx + 14.5}" y1="${y}" x2="${nx + 14.5}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<circle cx="${nx + 27}" cy="${y}" r="5.2" fill="#d97706" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">da-</text>`;
      innerSvg += `<text x="${nx + w * 0.66}" y="132" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">a</text>`;

    } else if (typ === "einzelAchtel") {
      innerSvg += `<ellipse cx="${nx}" cy="${y}" rx="14.5" ry="10.5" transform="rotate(-18 ${nx} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${nx + 13}" y1="${y}" x2="${nx + 13}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<path d="M ${nx + 13} ${y - 54} Q ${nx + 31} ${y - 42} ${nx + 26} ${y - 22}" fill="none" stroke="#0f172a" stroke-width="3.8" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#0284c7">-li</text>`;

    } else if (typ === "daali") {
      const x1 = nx, x2 = nx + w * 0.75;
      innerSvg += `<ellipse cx="${x1}" cy="${y}" rx="15.5" ry="11" transform="rotate(-18 ${x1} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${x1 + 14}" y1="${y}" x2="${x1 + 14}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<circle cx="${x1 + 26}" cy="${y}" r="5.2" fill="#d97706" />`;
      innerSvg += `<ellipse cx="${x2}" cy="${y}" rx="14.5" ry="10.5" transform="rotate(-18 ${x2} ${y})" fill="#0f172a" />`;
      innerSvg += `<line x1="${x2 + 13}" y1="${y}" x2="${x2 + 13}" y2="${y - 54}" stroke="#0f172a" stroke-width="3.6" />`;
      innerSvg += `<path d="M ${x2 + 13} ${y - 54} Q ${x2 + 31} ${y - 42} ${x2 + 26} ${y - 22}" fill="none" stroke="#0f172a" stroke-width="3.8" />`;
      innerSvg += `<text x="${x1}" y="132" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">da-</text>`;
      innerSvg += `<text x="${x1 + w * 0.5}" y="132" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">a-</text>`;
      innerSvg += `<text x="${x2}" y="132" text-anchor="middle" font-size="16.5" font-weight="900" fill="#b45309">li</text>`;

    } else if (typ === "sch") {
      innerSvg += `<path d="M ${nx - 6} 40 L ${nx + 7} 56 L ${nx - 6} 71 L ${nx + 7} 86 Q ${nx - 6} 92 ${nx + 3} 102" fill="none" stroke="#475569" stroke-width="4.2" stroke-linecap="round" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#64748b">sch</text>`;

    } else if (typ === "punktViertelPause") {
      innerSvg += `<path d="M ${nx - 7} 40 L ${nx + 6} 56 L ${nx - 7} 71 L ${nx + 6} 86 Q ${nx - 7} 92 ${nx + 2} 102" fill="none" stroke="#475569" stroke-width="4.2" stroke-linecap="round" />`;
      innerSvg += `<circle cx="${nx + 20}" cy="72" r="5.2" fill="#d97706" />`;
      innerSvg += `<text x="${nx}" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">sch-</text>`;
      innerSvg += `<text x="${nx + w * 0.66}" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">a</text>`;

    } else if (typ === "schokola" || typ === "kokona") {
      const silben = typ === "schokola" ? Array.of("scho-", "ko-", "la") : Array.of("ko-", "ko-", "na");
      const xs = Array.of(nx, nx + w / 3, nx + (2 * w) / 3);
      xs.forEach((px, idx) => {
        innerSvg += `<ellipse cx="${px}" cy="${y}" rx="13" ry="9.5" transform="rotate(-18 ${px} ${y})" fill="#0f172a" />`;
        innerSvg += `<line x1="${px + 11.5}" y1="${y}" x2="${px + 11.5}" y2="${y - 52}" stroke="#0f172a" stroke-width="3.4" />`;
        innerSvg += `<text x="${px}" y="132" text-anchor="middle" font-size="16.5" font-weight="800" fill="#b45309">${silben.at(idx)}</text>`;
      });
      innerSvg += `<line x1="${xs.at(0) + 10}" y1="${y - 52}" x2="${xs.at(2) + 13}" y2="${y - 52}" stroke="#0f172a" stroke-width="7.5" />`;
    }
    curNoteX += w;
  });

  const taktEndeX = curNoteX;
  const gesamtBreite = Math.max(360, taktEndeX + 34);
  const svg = `<svg viewBox="0 0 ${gesamtBreite} 144" style="width:100%; max-width:${gesamtBreite}px; height:auto; display:inline-block; vertical-align:middle;">${innerSvg}</svg>`;
  return { svg, ersteNoteX, taktEndeX, gesamtBreite };
}


const KAP17_INTROS = {
  1: {
    titel: "17.1 Süssigkeiten-Notenwerte: da-a-li &amp; scho-ko-la",
    icon: "🦘",
    farbe: "#d97706",
    text: "Ein <b>Punkt hinter einer Note oder Pause</b> verlängert sie um die Hälfte! Aus Viertel (1) + Punkt (½) + Achtel (½) wird unser Hüpf-Rhythmus <b>da-a-li</b> (zusammen <b>2 Schläge</b>) – und im 3/8- oder 6/8-Takt schaukeln drei Achtel als <b>scho-ko-la</b> und <b>ko-ko-na</b>!",
    merksatz: "💡 <b>Punkt-Regel:</b> <b>da-a-li</b> = 1½ + ½ = <b>2 Schläge</b> • <b>sch-a</b> (punktierte Viertelpause) = <b>1½ Schläge Pause</b>!",
    symbole: Array.of("daali", "punktViertelPause"),
    takt: "",
    beispiel: Array.of({ d: 1.5, akzent: true }, { d: 0.5, akzent: false })
  },
  2: {
    titel: "17.2 Schläge zählen &amp; Takte füllen",
    icon: "🧮",
    farbe: "#b45309",
    text: "Zähle alle Viertel- oder Achtelschläge im Takt genau zusammen: Im <b>4/4-Takt</b> ergeben zum Beispiel <b>da-a-li (2) + bon-bon (2) = 4 Schläge</b>, und im <b>6/8-Takt</b> ergeben <b>scho-ko-la (3) + ko-ko-na (3) = 6 Achtelschläge</b>!",
    merksatz: "💡 <b>Rechen-Tipp:</b> Im 6/8-Takt ist eine <b>punktierte Viertelpause (sch-a)</b> genau <b>3 Achtel</b> lang (eine ganze Takthälfte)!",
    symbole: Array.of("daali", "bonbon"),
    takt: "4/4",
    beispiel: Array.of({ d: 1.5, akzent: true }, { d: 0.5, akzent: false }, { d: 2, akzent: true })
  },
  3: {
    titel: "17.3 Live-Tap-Groove: Funky da-a-li (4/4)",
    icon: "🎸",
    farbe: "#059669",
    text: "Jetzt spielst du live mit unserer <b>Funk-Band</b>! Nach dem 4er-Einzähler läuft der gelbe Balken über die Noten – klopfe immer genau dann mit der <b>Leertaste</b> oder per Klick mit, wenn der Balken eine Note trifft!",
    merksatz: "💡 <b>Groove-Tipp:</b> Beim <b>da-a-li</b> kommt das <b>«-li»</b> kurz vor der nächsten Zahl (auf «3-und» bzw. «1-und»)! Schaffe <b>2 saubere Takte</b>!",
    symbole: Array.of("daali", "da", "da"),
    takt: "4/4",
    beispiel: Array.of({ d: 1.5, akzent: true }, { d: 0.5, akzent: false }, { d: 1, akzent: true }, { d: 1, akzent: false })
  },
  4: {
    titel: "17.4 Live-Tap-Groove: 3/8 &amp; 6/8 Schaukel-Funk",
    icon: "🍫",
    farbe: "#0284c7",
    text: "Im <b>6/8-Takt</b> schaukelt die Funk-Band im schnellen Dreier-Puls (<b>1-2-3, 4-5-6</b>): Auf <b>scho-ko-la</b> und <b>ko-ko-na</b> klopfst du alle drei Achtel gleichmässig mit – bei <b>sch-a</b> machst du 3 Achtel lang Pause!",
    merksatz: "💡 <b>Schaukel-Trick:</b> Sprich innerlich laut <b>«scho-ko-la ko-ko-na»</b> mit, dann sitzt jeder Schlag automatisch!",
    symbole: Array.of("schokola", "kokona"),
    takt: "6/8",
    beispiel: Array.of(
      { d: 0.34, akzent: true }, { d: 0.34, akzent: false }, { d: 0.34, akzent: false },
      { d: 0.34, akzent: true }, { d: 0.34, akzent: false }, { d: 0.34, akzent: false }
    )
  },
  5: {
    titel: "17.5 Rhythmus-Entdecker (Klavier hören)",
    icon: "🎹",
    farbe: "#7c3aed",
    text: "Höre dem Steinway-Klavier genau zu: Achte darauf, ob ein Ton extra lang gehalten wird und danach ein kurzes Hüpf-Achtel folgt (<b>da-a-li</b>) – oder ob es im Dreier-Takt schaukelt (<b>scho-ko-la / ko-ko-na</b>)!",
    merksatz: "💡 <b>Hör-Tipp:</b> Du kannst dir die Klaviermelodie in jeder Runde beliebig oft vorspielen lassen!",
    symbole: Array.of("daali", "loli", "da"),
    takt: "4/4",
    beispiel: Array.of({ d: 1.5, akzent: true }, { d: 0.5, akzent: false }, { d: 0.5, akzent: true }, { d: 0.5, akzent: false }, { d: 1, akzent: true })
  },
  6: {
    titel: "17.6 Boss-Challenge: Disco-Funk-Finale! 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen <b>Disco-Funk-Finale</b> groovst du die Kombination <b>da-a-li – lo-li – da</b> live zur vollen Band! Schaffe <b>2 saubere Takte</b> im Timing für die Trophäe!",
    merksatz: "💡 <b>Finale-Tipp:</b> Erst <b>da-a-li</b> (lang + kurz), dann direkt <b>lo-li</b> (zwei schnelle Achtel) und zum Schluss ein kräftiges <b>da</b>!",
    symbole: Array.of("daali", "loli", "da"),
    takt: "4/4",
    beispiel: Array.of({ d: 1.5, akzent: true }, { d: 0.5, akzent: false }, { d: 0.5, akzent: true }, { d: 0.5, akzent: false }, { d: 1, akzent: true })
  }
};

function zeigeKap17Intro(nr, startFn) {
  const info = KAP17_INTROS[nr];
  if (!info) { startFn(); return; }

  const svgHTML = baueKap17RhythmusSVG(info.symbole, info.takt).svg;

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="funkBand17.stop(); zeigeKapitel(17)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="margin:6px 0;">${svgHTML}</div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap17-intro-hoeren">🔊 Beispiel-Rhythmus anhören</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fffbeb; border:2px solid #fde68a; border-radius:14px; padding:12px 16px; font-size:14px; color:#78350f; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap17-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap17-intro-hoeren").onclick = () => funkBand17.spieleBeispiel(info.beispiel, 480);
  document.getElementById("btn-kap17-intro-start").onclick = () => { funkBand17.stop(); startFn(); };
}

function starteKap17Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  funkBand17.stop();
  if (nummer === 1) zeigeKap17Intro(1, starteKap17Notenwerte);
  if (nummer === 2) zeigeKap17Intro(2, starteKap17Zaehlen);
  if (nummer === 3) zeigeKap17Intro(3, starteKap17TapFunk44);
  if (nummer === 4) zeigeKap17Intro(4, starteKap17TapFunk68);
  if (nummer === 5) zeigeKap17Intro(5, starteKap17Hoeren);
  if (nummer === 6) zeigeKap17Intro(6, starteKap17Boss);
}

// =========================================================
// 17.1 Süssigkeiten-Notenwerte: da-a-li & scho-ko-la
// =========================================================
function starteKap17Notenwerte() {
  const runden = mischeZufallKap17(Array.of(
    { f: "Wie sprechen wir diese punktierte Viertel + Achtel?", svg: Array.of("daali"), ok: "daali", opt: Array.of("daali|🦘 da-a-li (1½ + ½ = 2 Schläge)", "schokola|🍫 scho-ko-la", "bonbon|🍬 bon-bon") },
    { f: "Wie viele Schläge dauert «da-a-li» insgesamt?", svg: Array.of("daali"), ok: "2", opt: Array.of("2|2 Schläge (genauso lang wie bon-bon)", "3|3 Schläge", "1|1 Schlag") },
    { f: "Was bedeutet dieses Pausenzeichen mit dem Punkt?", svg: Array.of("punktViertelPause"), ok: "1.5", opt: Array.of("1.5|🤫 Punktierte Viertelpause (1½ Schläge Pause)", "1|🤫 Normale Viertelpause (1 Schlag)", "2|🤫 Halbe Pause (2 Schläge)") },
    { f: "Wie sprechen wir diese 3 Achtel im 3/8-Takt?", svg: Array.of("schokola"), takt: "3/8", ok: "schokola", opt: Array.of("schokola|🍫 scho-ko-la", "kokona|🥥 scho-ko-la ko-ko-na", "loli|🍬 lo-li") },
    { f: "Und wie sprechen wir beide Dreierpakete im 6/8-Takt?", svg: Array.of("schokola", "kokona"), takt: "6/8", ok: "beide", opt: Array.of("beide|🍫🥥 scho-ko-la ko-ko-na", "eins|🍫 Nur scho-ko-la", "gummi|🟪 gum-mi-bär-chen") },
    { f: "Wie viele Achtelschläge passen in einen 6/8-Takt?", svg: Array.of("schokola", "kokona"), takt: "6/8", ok: "6", opt: Array.of("6|6 Achtelschläge (2 × 3)", "3|3 Achtelschläge", "4|4 Achtelschläge") },
    { f: "Welche Note ist allein genauso lang wie eine punktierte Viertelpause (1½ Schläge)?", svg: Array.of("punktViertelPause"), ok: "pv", opt: Array.of("pv|♩. Eine punktierte Viertelnote (1½ Schläge)", "da|♩ Eine Viertelnote (1 Schlag)", "bon|𝅗𝅥 Eine Halbe Note (2 Schläge)") },
    { f: "Welches Wort passt zu einem einzelnen 3/8-Takt?", svg: Array.of("schokola"), takt: "3/8", ok: "schokola", opt: Array.of("schokola|🍫 scho-ko-la (3 Achtel)", "dali|🦘 da-a-li", "kaugummi|🟣 kau-gum-mi") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap17_1", 110, "Notenwerte-Profi! 🦘🍫", "Du kennst da-a-li, punktierte Viertelpause, scho-ko-la und ko-ko-na!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap17(r.opt).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#fef3c7; border-color:#d97706; color:#78350f;" onclick="checkKap17_1('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>17.1 Süssigkeiten-Notenwerte</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:6px 0;">${baueKap17RhythmusSVG(r.svg, r.takt || "").svg}</div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${r.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:14px auto 0;">${btns}</div>
      </div>`;
  };

window.checkKap17_1 = (w) => {
  if (w === runden.at(idx).ok) { klavierAudio.spieleErfolg(); idx++; render(""); }
  else { klavierAudio.spieleQuietsch(); render("Schau genau auf den Punkt oder zähle die Achtel!"); }
};
  render();
}

// =========================================================
// 17.2 Schläge zählen & Takte füllen
// =========================================================
function starteKap17Zaehlen() {
  const runden = mischeZufallKap17(Array.of(
    { f: "Wie viele Viertelschläge ergeben «da-a-li» (2) + «da» (1) + «sch» (1)?", svg: Array.of("daali", "da", "sch"), takt: "4/4", ok: "4", opt: Array.of("4|4 Schläge (voller 4/4-Takt)", "3|3 Schläge", "5|5 Schläge") },
    { f: "Wie viele Viertelschläge ergeben «da-a-li» (2) + «bon-bon» (2)?", svg: Array.of("daali", "bonbon"), takt: "4/4", ok: "4", opt: Array.of("4|4 Schläge (2 + 2 = 4)", "3|3 Schläge", "2|2 Schläge") },
    { f: "Wie viele Viertelschläge dauert «punktierte Viertelpause» (1½) + «lo-li» (1)?", svg: Array.of("punktViertelPause", "loli"), ok: "2.5", opt: Array.of("2.5|2½ Schläge (1½ + 1 = 2½)", "2|2 Schläge", "3|3 Schläge") },
    { f: "Was fehlt im 3/4-Takt nach «da-a-li» (2 Schläge)?", svg: Array.of("daali"), takt: "3/4", ok: "da", opt: Array.of("da|♩ Ein da (1 Schlag → 2 + 1 = 3)", "bonbon|🍬 Ein bon-bon (2 Schläge)", "daali|🦘 Noch ein da-a-li") },
    { f: "Wie viele Achtelschläge sind «scho-ko-la» (3) + «ko-ko-na» (3)?", svg: Array.of("schokola", "kokona"), takt: "6/8", ok: "6", opt: Array.of("6|6 Achtelschläge (voller 6/8-Takt)", "4|4 Achtelschläge", "8|8 Achtelschläge") },
    { f: "Im 6/8-Takt steht schon «scho-ko-la» (3 Achtel). Was passt in die zweite Takthälfte?", svg: Array.of("schokola"), takt: "6/8", ok: "pvp", opt: Array.of("pvp|🤫 Punktierte Viertelpause (= 3 Achtel Pause!)", "sch|🤫 Normale Viertelpause (= 2 Achtel)", "gummi|🟪 gum-mi-bär-chen") },
    { f: "Wie viele Viertelschläge ergeben «da-a-li» (2) + «da-a-li» (2)?", svg: Array.of("daali", "daali"), takt: "4/4", ok: "4", opt: Array.of("4|4 Schläge (2 + 2 = 4)", "3|3 Schläge", "5|5 Schläge") },
    { f: "Wie viele Viertelschläge dauert «punktierte Viertelpause» (1½) + «da» (1) + «da» (1)?", svg: Array.of("punktViertelPause", "da", "da"), ok: "3.5", opt: Array.of("3.5|3½ Schläge (1½ + 1 + 1 = 3½)", "3|3 Schläge", "4|4 Schläge") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap17_2", 130, "Rhythmus-Rechner! 🧮🎵", "Du rechnest halbe und ganze Schläge im 4/4- und 6/8-Takt fehlerfrei!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap17(r.opt).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#fef3c7; border-color:#d97706; color:#78350f;" onclick="checkKap17_2('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>17.2 Schläge zählen & Takte füllen</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:6px 0;">${baueKap17RhythmusSVG(r.svg, r.takt || "").svg}</div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${r.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:14px auto 0;">${btns}</div>
      </div>`;
  };

  window.checkKap17_2 = (w) => {
  if (w === runden.at(idx).ok) { klavierAudio.spieleErfolg(); idx++; render(""); }
  else { klavierAudio.spieleQuietsch(); render("Zähle die Viertel- oder Achtelschläge noch einmal zusammen!"); }
};

  render();
}
// =========================================================
// Live-Tap-Groove mit Funk-Band, Einzähler, Füllbalken & Space-Taste (BPM 60)
// =========================================================
function starteKap17LiveTapRunde(cfg) {
  funkBand17.stop();
  const svgInfo = baueKap17RhythmusSVG(cfg.symbole, cfg.takt);
  const startPct = (svgInfo.ersteNoteX / svgInfo.gesamtBreite) * 100;
  const spanPct = ((svgInfo.taktEndeX - svgInfo.ersteNoteX) / svgInfo.gesamtBreite) * 100;
  let gelungeneLoops = 0;
  let loopStartMs = 0;
  let trefferImLoop = new Set();

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>${cfg.titel}</span><span>${cfg.fortschritt}</span></div>
      <div style="display:inline-block; max-width:100%; margin:8px 0; padding:6px 10px; background:#fffbeb; border:3px solid #f59e0b; border-radius:16px;">
        <div style="position:relative; display:inline-block; width:100%; max-width:${svgInfo.gesamtBreite}px;">
          <div id="kap17-fill-bar" style="position:absolute; top:2px; bottom:2px; left:${startPct.toFixed(2)}%; width:0%; background:rgba(217,119,6,0.28); border-right:3px solid #d97706; border-radius:4px; pointer-events:none; z-index:1;"></div>
          <div style="position:relative; z-index:2;">${svgInfo.svg}</div>
        </div>
      </div>
      <div id="kap17-band-status" style="font-size:18px; font-weight:900; color:#b45309; margin:6px 0;">🎧 Bereit? Tippe auf Start – die Band zählt ein!</div>
      <div style="display:flex; justify-content:center; gap:10px; margin:8px 0;">
        <button type="button" id="kap17-start-btn" class="btn-primary" style="background:#d97706;">🎸 Funk-Band starten</button>
        <button type="button" id="kap17-stop-btn" class="answer-btn" style="max-width:130px; display:none;">⏹ Stopp</button>
      </div>
      <button type="button" id="kap17-tap-pad" disabled style="width:100%; max-width:440px; height:118px; margin-top:8px; border-radius:20px; border:4px solid #d97706; background:linear-gradient(180deg, #fef3c7, #fde68a); color:#78350f; font-size:21px; font-weight:900; cursor:pointer; box-shadow:0 6px 0 #b45309; opacity:0.55; user-select:none;">
        🥁 HIER (ODER LEERTASTE) MITKLOPFEN!
      </button>
      <div id="kap17-loop-info" style="margin-top:8px; font-weight:800; color:#475569;">Ziel: 2 saubere Takte im Groove schaffen (0 / 2)</div>
    </div>`;

  const statusEl = document.getElementById("kap17-band-status");
  const loopEl = document.getElementById("kap17-loop-info");
  const padBtn = document.getElementById("kap17-tap-pad");
  const startBtn = document.getElementById("kap17-start-btn");
  const stopBtn = document.getElementById("kap17-stop-btn");
  const fillBar = document.getElementById("kap17-fill-bar");

  const fuehreTapAus = () => {
    if (!funkBand17.aktiv || loopStartMs === 0) return;
    funkBand17.tapSound(0.22, true);
    padBtn.style.transform = "translateY(3px)";
    setTimeout(() => { if (padBtn) padBtn.style.transform = ""; }, 90);
    const rel = ((performance.now() - loopStartMs) % cfg.taktDauerMs) / cfg.taktDauerMs;
    cfg.zieleNorm.forEach((ziel, idx) => {
      const diff = Math.min(Math.abs(rel - ziel), 1 - Math.abs(rel - ziel));
      if (diff <= 0.11) trefferImLoop.add(idx);
    });
  };

  const onKeyDown = (e) => {
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      if (e.repeat) return;
      if (!document.getElementById("kap17-tap-pad")) {
        window.removeEventListener("keydown", onKeyDown);
        return;
      }
      fuehreTapAus();
    }
  };
  window.removeEventListener("keydown", window._kap17KeyHandler);
  window._kap17KeyHandler = onKeyDown;
  window.addEventListener("keydown", onKeyDown);

  const starteGroove = () => {
    funkBand17.stop();
    funkBand17.aktiv = true;
    gelungeneLoops = 0;
    startBtn.blur();
    startBtn.style.display = "none";
    stopBtn.style.display = "inline-block";
    padBtn.disabled = false;
    padBtn.style.opacity = "1";

    const ctx = funkBand17.holeCtx();
    const schrittMs = cfg.taktDauerMs / cfg.einzaehlerSchritte;

    for (let i = 0; i < cfg.einzaehlerSchritte; i++) {
      const id = setTimeout(() => {
        if (!funkBand17.aktiv) return;
        funkBand17.einzaehlerKlick(i === 0);
        statusEl.textContent = `🎙️ Einzählen: ${i + 1} …`;
      }, i * schrittMs);
      funkBand17.timers.push(id);
    }

    const startVerzoegerung = cfg.einzaehlerSchritte * schrittMs;
    const planeLoop = () => {
      if (!funkBand17.aktiv) return;
      loopStartMs = performance.now();
      trefferImLoop = new Set();
      statusEl.style.color = "#059669";
      statusEl.textContent = "🔥 Groove läuft! Klopfe mit der Leertaste oder per Klick mit!";
      funkBand17.planeBandLoop(cfg.songNr, ctx.currentTime + 0.02, cfg.taktDauerMs / 1000);

      const id = setTimeout(() => {
        if (!funkBand17.aktiv) return;
        if (trefferImLoop.size === cfg.zieleNorm.length) {
          gelungeneLoops++;
          loopEl.textContent = `Ziel: 2 saubere Takte im Groove schaffen (${gelungeneLoops} / 2)`;
                   if (gelungeneLoops >= 2) {
            funkBand17.stop();
            window.removeEventListener("keydown", onKeyDown);
            klavierAudio.spieleErfolg();
            cfg.onErfolg();
            return;
          } else {
            klavierAudio.spieleMidi(72, 0.4, 0.8);
          }

        }
        planeLoop();
      }, cfg.taktDauerMs);
      funkBand17.timers.push(id);
    };

    const startId = setTimeout(() => {
      if (!funkBand17.aktiv) return;
      planeLoop();
      const anim = () => {
        if (!funkBand17.aktiv) return;
        const pos = ((performance.now() - loopStartMs) % cfg.taktDauerMs) / cfg.taktDauerMs;
        if (fillBar) fillBar.style.width = `${(pos * spanPct).toFixed(2)}%`;
        funkBand17.rafId = requestAnimationFrame(anim);
      };
      funkBand17.rafId = requestAnimationFrame(anim);
    }, startVerzoegerung);
    funkBand17.timers.push(startId);
  };

  startBtn.onclick = starteGroove;
  stopBtn.onclick = () => {
    funkBand17.stop();
    if (fillBar) fillBar.style.width = "0%";
    startBtn.style.display = "inline-block";
    stopBtn.style.display = "none";
    padBtn.disabled = true;
    padBtn.style.opacity = "0.55";
    statusEl.style.color = "#b45309";
    statusEl.textContent = "⏹ Gestoppt – tippe auf Start für einen neuen Versuch!";
  };

  padBtn.onpointerdown = (e) => {
    e.preventDefault();
    fuehreTapAus();
  };
}


// =========================================================
// 17.3 Live-Tap-Groove: Funky da-a-li (4/4 – BPM 60)
// =========================================================
function starteKap17TapFunk44() {
  const runden = Array.of(
    { symbole: Array.of("daali", "da", "da"), takt: "4/4", ziele: Array.of(0, 0.375, 0.5, 0.75) },
    { symbole: Array.of("daali", "daali"), takt: "4/4", ziele: Array.of(0, 0.375, 0.5, 0.875) },
    { symbole: Array.of("da", "sch", "daali"), takt: "4/4", ziele: Array.of(0, 0.5, 0.875) }
  );
  let idx = 0;
  const weiter = () => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap17_3", 150, "Funky da-a-li-Groover! 🎸🦘", "Du groovst da-a-li und sch perfekt mit unserer Funk-Band!");
      return;
    }
    const r = runden.at(idx);
    starteKap17LiveTapRunde({
      titel: "17.3 Live-Tap-Groove: Funky da-a-li",
      fortschritt: `${idx + 1} / ${runden.length}`,
      symbole: r.symbole, takt: r.takt, songNr: 1,
      taktDauerMs: 4000, einzaehlerSchritte: 4, zieleNorm: r.ziele,
      onErfolg: () => { idx++; weiter(); }
    });
  };
  weiter();
}

// =========================================================
// 17.4 Live-Tap-Groove: 3/8 & 6/8 Schaukel-Funk (6/8-Puls BPM 60)
// =========================================================
function starteKap17TapFunk68() {
  const runden = Array.of(
    { symbole: Array.of("schokola", "kokona"), takt: "6/8", ziele: Array.of(0, 0.166, 0.333, 0.5, 0.666, 0.833) },
    { symbole: Array.of("schokola", "punktViertelPause"), takt: "6/8", ziele: Array.of(0, 0.166, 0.333) },
    { symbole: Array.of("punktViertelPause", "kokona"), takt: "6/8", ziele: Array.of(0.5, 0.666, 0.833) }
  );
  let idx = 0;
  const weiter = () => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap17_4", 170, "6/8-Schaukel-Profi! 🍫🥥", "Du hast den 6/8-Groove mit scho-ko-la ko-ko-na und der punktierten Viertelpause voll im Gefühl!");
      return;
    }
    const r = runden.at(idx);
    starteKap17LiveTapRunde({
      titel: "17.4 Live-Tap-Groove: 3/8 & 6/8 Schaukel-Funk",
      fortschritt: `${idx + 1} / ${runden.length}`,
      symbole: r.symbole, takt: r.takt, songNr: 2,
      taktDauerMs: 2000, einzaehlerSchritte: 6, zieleNorm: r.ziele,
      onErfolg: () => { idx++; weiter(); }
    });
  };
  weiter();
}



// =========================================================
// 17.5 Rhythmus-Entdecker (Steinway-Klavier hören – 6 Runden)
// =========================================================
function starteKap17Hoeren() {
  const spieleSteinwayMuster = (muster) => {
    funkBand17.stop();
    klavierAudio.stopAlle();
    let zeit = 0;
    muster.forEach((item, idx) => {
      const id = setTimeout(() => {
        klavierAudio.spieleMidi(item.m, item.d * 0.92, idx === 0 || item.akzent ? 1.0 : 0.82);
      }, zeit);
      funkBand17.timers.push(id);
      zeit += item.d * 1000;
    });
  };

  const runden = mischeZufallKap17(Array.of(
    {
      muster: Array.of({ d: 1.5, m: 60 }, { d: 0.5, m: 64 }, { d: 1, m: 67 }, { d: 1, m: 64 }),
      ok: "a",
      opt: Array.of("a|🦘 da-a-li – da – da", "b|🚶 da – da – da – da", "c|🍬 lo-li – da – da – da")
    },
    {
      muster: Array.of({ d: 1.5, m: 60 }, { d: 0.5, m: 62 }, { d: 1.5, m: 64 }, { d: 0.5, m: 67 }),
      ok: "a",
      opt: Array.of("a|🦘 da-a-li – da-a-li", "b|🍬 bon-bon – bon-bon", "c|🟣 kau-gum-mi – da")
    },
    {
      muster: Array.of({ d: 1, m: 67 }, { d: 1, m: 64 }, { d: 1.5, m: 62 }, { d: 0.5, m: 60 }),
      ok: "a",
      opt: Array.of("a|🚶🦘 da – da – da-a-li", "b|🦘 da-a-li – da – da", "c|🍬 bon-bon – lo-li – da")
    },
    {
      muster: Array.of({ d: 1.5, m: 64 }, { d: 0.5, m: 65 }, { d: 0.5, m: 67 }, { d: 0.5, m: 65 }, { d: 1, m: 64 }),
      ok: "a",
      opt: Array.of("a|🦘🍬 da-a-li – lo-li – da", "b|🚶 da – da – da – da", "c|🦘 da-a-li – da-a-li")
    },
    {
      muster: Array.of({ d: 0.34, m: 67, akzent: true }, { d: 0.34, m: 64 }, { d: 0.34, m: 60 }),
      ok: "a",
      opt: Array.of("a|🍫 3/8-Takt: scho-ko-la", "b|🍫🥥 6/8-Takt: scho-ko-la ko-ko-na", "c|🦘 da-a-li")
    },
    {
      muster: Array.of(
        { d: 0.34, m: 60, akzent: true }, { d: 0.34, m: 64 }, { d: 0.34, m: 67 },
        { d: 0.34, m: 69, akzent: true }, { d: 0.34, m: 67 }, { d: 0.34, m: 64 }
      ),
      ok: "a",
      opt: Array.of("a|🍫🥥 6/8-Takt: scho-ko-la ko-ko-na", "b|🍫 3/8-Takt: scho-ko-la", "c|🟪 gum-mi-bär-chen")
    }
  ));
  let idx = 0;

  const render = (hinweis = "", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap17_5", 180, "Rhythmus-Entdecker! 🎹🥁", "Dein Rhythmus-Gehör erkennt da-a-li, scho-ko-la und ko-ko-na sofort am Steinway!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap17(r.opt).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#fef3c7; border-color:#d97706; color:#78350f;" onclick="checkKap17_5('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>17.5 Rhythmus-Entdecker (Klavier)</span><span>${idx + 1} / ${runden.length}</span></div>
        <button type="button" class="btn-primary" style="background:#d97706; margin:8px 0;" onclick="hoereKap17_5()">🎹 Klaviermelodie nochmal anhören</button>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">Welchen Rhythmus spielt das Klavier?</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:460px; margin:14px auto 0;">${btns}</div>
      </div>`;

    window.hoereKap17_5 = () => spieleSteinwayMuster(r.muster);
    if (autoPlay) setTimeout(() => window.hoereKap17_5(), 260);
  };

  window.checkKap17_5 = (w) => {
  if (w === runden.at(idx).ok) { funkBand17.stop(); klavierAudio.stopAlle(); klavierAudio.spieleErfolg(); idx++; render("", true); }
  else { klavierAudio.spieleQuietsch(); render("Hör genau hin: Ist ein Ton extra lang (da-a-li) oder schaukelt es im Dreier-Takt?", false); }
};

  render("", true);
}


// =========================================================
// 17.6 Boss-Challenge: Funk-Rhythmus-Meister (BPM 60)
// =========================================================
function starteKap17Boss() {
  starteKap17LiveTapRunde({
    titel: "17.6 Boss-Challenge: Disco-Funk-Finale! 🏆",
    fortschritt: "Boss-Groove",
    symbole: Array.of("daali", "loli", "da"), takt: "4/4", songNr: 3,
    taktDauerMs: 4000, einzaehlerSchritte: 4, zieleNorm: Array.of(0, 0.375, 0.5, 0.625, 0.75),
    onErfolg: () => {
      abschliessenSpiel("kap17_6", 230, "Funk-Rhythmus-Meister! 🏆🎸", "Du hast alle Rhythmen und unsere Funk-Band gemeistert!");
    }
  });
}
