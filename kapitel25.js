// =========================================================
// KAPITEL 25: Gehör – Akzente (>) in der Adler-Schlucht
// =========================================================

const KAP25_MOTIVE = Array.of(
  Array.of(60, 64, 67, 72), // C-Dur Gipfel-Fanfare
  Array.of(65, 69, 72, 69), // F-Dur Bergwind
  Array.of(67, 64, 62, 60), // G-C Abstieg
  Array.of(62, 65, 69, 74)  // d-Moll Schlucht-Echo
);

function spieleTonMitAkzent(midi, akzent = false, dauer = 0.36) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  const t0 = ctx.currentTime + 0.01;
  const freq = 440 * Math.pow(2, (midi - 69) / 12);
  const pegel = akzent ? 0.72 : 0.08;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(akzent ? 4200 : 520, t0);
  filter.frequency.exponentialRampToValueAtTime(akzent ? 1100 : 420, t0 + dauer);

  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = akzent ? "sawtooth" : "sine";
  if (akzent) {
    osc1.frequency.setValueAtTime(freq * 1.35, t0);
    osc1.frequency.exponentialRampToValueAtTime(freq, t0 + 0.035);
  } else {
    osc1.frequency.setValueAtTime(freq, t0);
  }
  gain1.gain.setValueAtTime(0.0001, t0);
  gain1.gain.exponentialRampToValueAtTime(pegel, t0 + (akzent ? 0.004 : 0.03));
  gain1.gain.exponentialRampToValueAtTime(0.0001, t0 + dauer);

  osc1.connect(gain1);
  gain1.connect(filter);

  if (akzent) {
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "triangle";
    sub.frequency.setValueAtTime(freq * 0.5, t0);
    subGain.gain.setValueAtTime(0.0001, t0);
    subGain.gain.exponentialRampToValueAtTime(0.55, t0 + 0.005);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(t0);
    sub.stop(t0 + 0.27);
  }

  filter.connect(ctx.destination);
  osc1.start(t0);
  osc1.stop(t0 + dauer + 0.02);
}

function spieleAkzentFolge(akzentIndizes = Array.of(0), motivIdx = 0, onBeat = null) {
  const motiv = KAP25_MOTIVE[motivIdx % KAP25_MOTIVE.length];
  motiv.forEach((midi, i) => {
    setTimeout(() => {
      const istAkzent = akzentIndizes.includes(i);
      spieleTonMitAkzent(midi, istAkzent, istAkzent ? 0.38 : 0.3);
      if (typeof onBeat === "function") onBeat(i, istAkzent);
    }, i * 440);
  });
}

function baueFelsKartenHtml(akzentIndizes = [], aktivIdx = -1, klickFunktion = "") {
  return Array.of(0, 1, 2, 3).map((i) => {
    const hatAkzent = akzentIndizes.includes(i);
    const aktiv = i === aktivIdx;
    const bg = aktiv ? (hatAkzent ? "#fef08a" : "#dbeafe") : (hatAkzent ? "#fff7ed" : "#f8fafc");
    const border = aktiv ? "#2563eb" : (hatAkzent ? "#ea580c" : "#cbd5e1");
    const shadow = aktiv ? "0 0 0 4px rgba(37, 99, 235, 0.35)" : "none";
    const clickAttr = klickFunktion ? `onclick="${klickFunktion}(${i})"` : "";
    return `
      <div ${clickAttr} style="flex:1; min-width:0; padding:12px 4px; border-radius:14px; border:3px solid ${border}; background:${bg}; box-shadow:${shadow}; cursor:${klickFunktion ? "pointer" : "default"};">
        <div style="font-size:24px; font-weight:900; color:${hatAkzent ? "#ea580c" : "#94a3b8"}; height:28px; line-height:28px;">${hatAkzent ? "&gt;" : "·"}</div>
        <div style="font-size:26px; height:36px; line-height:36px; white-space:nowrap; margin:2px 0;">${hatAkzent ? "⚡🪨" : "🪨"}</div>
        <div style="font-weight:800; font-size:14px; height:20px; line-height:20px; color:#1e293b;">Fels ${i + 1}</div>
      </div>`;
  }).join("");
}
const KAP25_INTROS = {
  1: {
    titel: "25.1 Das Donner-Labor: Was ist ein Akzent (&gt;)? ⚡",
    icon: "⚡",
    farbe: "#ea580c",
    text: "Ein spitzer Keil <b>&gt;</b> über oder unter einer Note heisst <b>Akzent</b>: Er macht diesen einzelnen Ton extra kräftig und markant – wie ein Blitz, der auf einem von vier Felsen einschlägt!",
    merksatz: "💡 <b>Labor-Tipp:</b> Tippe auf die 4 Felsen, um Blitze (<b>&gt;</b>) zu setzen, und hör dir <b>3 verschiedene Gewitter-Muster</b> an!",
    akz: Array.of(0)
  },
  2: {
    titel: "25.2 Wo schlägt der Blitz ein? (Akzent orten) 🌩️",
    icon: "🌩️",
    farbe: "#2563eb",
    text: "Adler Aquila sendet dir 4 Töne über die Felsen – <b>genau einer davon</b> bekommt einen kräftigen Donner-Akzent (<b>&gt;</b>)! Höre genau hin und tippe auf den getroffenen Felsen.",
    merksatz: "💡 <b>Hör-Trick:</b> Zähle beim Hören innerlich <b>1 – 2 – 3 – 4</b> mit, dann merkst du sofort, welche Zahl laut hervorsticht!",
    akz: Array.of(2)
  },
  3: {
    titel: "25.3 Gipfel-Geschichten: Keil (&gt;) vs. Bogen vs. Punkt 🐐",
    icon: "🐐",
    farbe: "#0d9488",
    text: "Jetzt unterscheidest du drei wichtige Spiel-Zeichen: Der <b>spitze Keil (&gt;)</b> betont einen Ton kräftig (Akzent), der <b>weiche Bogen</b> verbindet Töne (legato) und der <b>kleine Punkt</b> lässt sie kurz hüpfen (staccato).",
    merksatz: "💡 <b>Zeichen-Spickzettel:</b> <b>&gt;</b> = kräftiger Stoss • <b>Bogen</b> = weich gleiten • <b>Punkt</b> = kurz abspringen!",
    akz: Array.of(0)
  },
  4: {
    titel: "25.4 Aquilas Echo-Radar: Groove-Muster erkennen 📡",
    icon: "📡",
    farbe: "#7c3aed",
    text: "In der Musik geben doppelte Akzente den Groove an: <b>Fels 1 &amp; 3</b> klingen wie ein Marsch (Downbeats), <b>Fels 2 &amp; 4</b> wie Pop &amp; Rock (Backbeat) und <b>Fels 1 &amp; 4</b> geben Schwung in den nächsten Takt!",
    merksatz: "💡 <b>Radar-Tipp:</b> Das Echo läuft zweimal hintereinander (<b>2 Takte = 8 Schläge</b>) – hör dir beide Durchgänge in Ruhe an!",
    akz: Array.of(1, 3)
  },
  5: {
    titel: "25.5 Gewitter-Dirigent:in: Blitze (&gt;) selbst setzen 🪄",
    icon: "🪄",
    farbe: "#16a34a",
    text: "Jetzt übernimmst du das Wetter-Kommando! Lies den Regie-Auftrag oben im dunklen Kasten und schalte genau auf den richtigen Felsen die <b>Akzente (&gt;)</b> ein.",
    merksatz: "💡 <b>Dirigenten-Check:</b> Tippe auf einen Felsen, um <b>&gt;</b> einzuschalten – tippe nochmal drauf, um den Blitz wieder auszuschalten!",
    akz: Array.of(1, 3)
  },
  6: {
    titel: "25.6 Adler-Schlucht-Finale (mit 3 Herzen!) 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Kapitel-Finale beweist du dein Adler-Gehör in <b>5 gemischten Prüfungsrunden</b> rund um Einzel-Blitze, Backbeats und Akzent-Zeichen – du hast <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Finale-Tipp:</b> Du kannst dir jedes Donner-Echo beliebig oft vorspielen lassen, bevor du antwortest!",
    akz: Array.of(0, 3)
  }
};

function zeigeKap25Intro(nr, startFn) {
  const info = KAP25_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(25)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div style="display:flex; gap:8px; margin:10px 0;">${baueFelsKartenHtml(info.akz)}</div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap25-intro-hoeren">🔊 Donner-Akzent anhören</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fff7ed; border:2px solid #fed7aa; border-radius:14px; padding:12px 16px; font-size:14px; color:#7c2d12; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap25-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap25-intro-hoeren").onclick = () => spieleAkzentFolge(info.akz, 0);
  document.getElementById("btn-kap25-intro-start").onclick = () => startFn();
}

function starteKap25Labor(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(1, () => starteKap25Labor(true)); return; }
  let gewaehlt = Array.of(0);
  let probiert = 0;

  const updateLabor = (aktivIdx, fb) => {
    const felsEl = document.getElementById("k25-1-felsen");
    const fbEl = document.getElementById("k25-1-fb");
    if (felsEl && fbEl) {
      felsEl.innerHTML = baueFelsKartenHtml(gewaehlt, aktivIdx, "toggleKap25LaborFels");
      fbEl.innerHTML = fb;
    }
  };

  const render = (aktivIdx = -1, fb = "") => {
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>25.1 Das Donner-Labor</span><span>Tests: ${Math.min(probiert, 3)} / 3</span></div>
        <div style="font-size:48px;">🦅⚡</div>
        <h2>Adler Aquilas Donner-Echo</h2>
        <p class="quiz-hint">Ein <b>Akzent ( &gt; )</b> macht einen einzelnen Ton extra kräftig – wie ein Blitz auf einem Felsen! Tippe auf die Felsen, um Blitze zu setzen, und hör den Unterschied:</p>
        <div id="k25-1-felsen" style="display:flex; gap:8px; margin:14px 0;">${baueFelsKartenHtml(gewaehlt, aktivIdx, "toggleKap25LaborFels")}</div>
        <p id="k25-1-fb" style="font-weight:800; color:#ea580c; min-height:28px;">${fb || "Tippe Felsen an oder drück auf Anhören!"}</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
          <button type="button" class="btn-primary" style="background:#ea580c;" onclick="hoereKap25Labor()">⚡ Gewitter abspielen</button>
          ${probiert >= 3 ? `<button type="button" class="btn-primary" style="background:#16a34a;" onclick="abschliessenSpiel('kap25_1', 120, 'Donner-Meister:in! ⚡🦅', 'Du weisst jetzt genau, wie ein Akzent (>) einen Ton kräftig hervorhebt!')">Weiter zum nächsten Abenteuer ▶</button>` : ""}
        </div>
      </div>`;
  };

  window.toggleKap25LaborFels = (i) => {
    gewaehlt = gewaehlt.includes(i) ? gewaehlt.filter((x) => x !== i) : [...gewaehlt, i];
    spieleTonMitAkzent(KAP25_MOTIVE[0][i], gewaehlt.includes(i));
    updateLabor(i, gewaehlt.includes(i) ? `⚡ Blitz auf Fels ${i + 1} gesetzt! (>)` : `Fels ${i + 1} klingt wieder leise.`);
  };

  window.hoereKap25Labor = () => {
    probiert++;
    spieleAkzentFolge(gewaehlt, probiert, (beatIdx, istAkz) => {
      updateLabor(beatIdx, istAkz ? `⚡ KRACH auf Fels ${beatIdx + 1}!` : `... leise auf Fels ${beatIdx + 1}`);
      if (beatIdx === 3) {
        setTimeout(() => {
          if (probiert === 3) render(-1, "Super! Du kannst jetzt weiter oder noch weiter experimentieren! ✅");
          else updateLabor(-1, probiert > 3 ? "Super! Du kannst jetzt weiter oder noch weiter experimentieren! ✅" : `Noch ${3 - probiert}x testen, dann geht’s weiter!`);
        }, 450);
      }
    });
  };
  render();
}
function starteKap25BlitzOrtung(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(2, () => starteKap25BlitzOrtung(true)); return; }
  const runden = Array.of(0, 2, 1, 3, 2, 0);
  let idx = 0;

  const updateBeat25_2 = (fb, aktivIdx) => {
    const fbEl = document.getElementById("k25-2-fb");
    const felsEl = document.getElementById("k25-2-felsen");
    if (fbEl && felsEl) {
      fbEl.innerHTML = fb;
      felsEl.innerHTML = baueFelsKartenHtml([], aktivIdx, "checkKap25_2");
    }
  };

  const render = (fb = "", aktivIdx = -1) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap25_2", 140, "Blitz-Spürnase! ⚡🔍", "Kein Donner-Akzent entgeht deinen Adler-Ohren!");
      return;
    }
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>25.2 Wo schlägt der Blitz ein?</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:48px;">🌩️🪨</div>
        <h2>Welcher Fels bekommt den Akzent (&gt;)?</h2>
        <button type="button" class="btn-primary" style="background:#2563eb; margin:8px auto;" onclick="spieleKap25_2Runde()">🔊 Echo nochmals hören</button>
        <p id="k25-2-fb" class="quiz-hint" style="font-weight:700; min-height:28px;">${fb || "Hör genau hin und klicke auf den getroffenen Felsen!"}</p>
        <div id="k25-2-felsen" style="display:flex; gap:8px; margin-top:12px;">${baueFelsKartenHtml([], aktivIdx, "checkKap25_2")}</div>
      </div>`;
  };

  window.spieleKap25_2Runde = () => {
    spieleAkzentFolge([runden[idx]], idx, (beat) => updateBeat25_2("Hör genau auf den lauten Schlag...", beat));
    setTimeout(() => updateBeat25_2("Welcher der 4 Felsen hatte den Akzent (>)?", -1), 1850);
  };

  window.checkKap25_2 = (wahl) => {
    if (wahl === runden[idx]) {
      klavierAudio?.spieleErfolg?.();
      idx++;
      render("Volltreffer! Genau dort hat der Blitz eingeschlagen! ⚡✅");
      if (idx < runden.length) setTimeout(() => spieleKap25_2Runde(), 700);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      updateBeat25_2(`Fels ${wahl + 1} war leise – hör nochmal genau hin! ❌`, -1);
    }
  };
  render();
  setTimeout(() => spieleKap25_2Runde(), 250);
}

function starteKap25ZeichenStory(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(3, () => starteKap25ZeichenStory(true)); return; }

  const karten = Array.of(
    { bild: "🐐💥", titel: "Steinbock-Rammstoss", text: "Zwei Steinböcke springen hoch und knallen ihre Hörner mit voller Kraft zusammen!", richtig: "akzent" },
    { bild: "🦅🌊", titel: "Adler im Gleitflug", text: "Aquila segelt ohne einen einzigen Flügelschlag sanft über den Gipfel.", richtig: "legato" },
    { bild: "⚡🌩️", titel: "Donnerschlag am Gipfel", text: "Plötzlich zuckt ein greller Blitz – dieser eine Ton sticht stark hervor!", richtig: "akzent" },
    { bild: "🐿️🌰", titel: "Flinkes Murmeltier", text: "Es hüpft kurz von Stein zu Stein – dazwischen ist immer Luft.", richtig: "staccato" },
    { bild: "🥁👑", titel: "Königlicher Paukenschlag", text: "Zur Begrüssung schlägt der Pauker einen einzelnen Ton extra kräftig an!", richtig: "akzent" }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= karten.length) {
      abschliessenSpiel("kap25_3", 140, "Zeichen-Profi! 🐐⚡", "Du erkennst sofort, wann das spitze Akzent-Zeichen (>) gebraucht wird!");
      return;
    }
    const akt = karten[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>25.3 Gipfel-Geschichten</span><span>Bild ${idx + 1} / ${karten.length}</span></div>
        <div style="font-size:58px; margin:6px 0;">${akt.bild}</div>
        <h2>${akt.titel}</h2>
        <p style="font-size:16px; color:#334155; margin:6px 0 12px;">${akt.text}</p>
        <p class="quiz-hint" style="font-weight:700; min-height:28px;">${fb || "Welches Zeichen schreibt der Komponist über die Note?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap25_3('akzent')">⚡ Spitzer Keil &gt; (Akzent – extra betont)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap25_3('legato')">🌊 Weicher Bogen (legato – verbunden)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap25_3('staccato')">🦘 Kleiner Punkt (staccato – kurz hüpfend)</button>
        </div>
      </div>`;
  };

  window.checkKap25_3 = (wahl) => {
    if (wahl === karten[idx].richtig) {
      klavierAudio?.spieleErfolg?.();
      idx++;
      render("Genau richtig! ✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Schau nochmal: Ist es ein kräftiger Stoss, ein Gleiten oder ein Hüpfen? ❌");
    }
  };
  render();
}
function starteKap25EchoRadar(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(4, () => starteKap25EchoRadar(true)); return; }

  const runden = Array.of(
    { akz: Array.of(0, 2) },
    { akz: Array.of(1, 3) },
    { akz: Array.of(0, 3) },
    { akz: Array.of(1, 3) },
    { akz: Array.of(0, 2) }
  );
  let idx = 0;

  const updateBeat25_4 = (fb, aktivIdx) => {
    const fbEl = document.getElementById("k25-4-fb");
    const felsEl = document.getElementById("k25-4-felsen");
    if (fbEl && felsEl) {
      fbEl.innerHTML = fb;
      felsEl.innerHTML = baueFelsKartenHtml([], aktivIdx);
    }
  };

  const render = (fb = "", aktivIdx = -1) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap25_4", 150, "Echo-Radar-Ass! 🦅📡", "Du erkennst Downbeats, Backbeat und Upbeat sofort am Groove!");
      return;
    }
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>25.4 Aquilas Echo-Radar (2 Takte)</span><span>Signal ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:48px;">🦅📡</div>
        <h2>Welches Groove-Muster sendet das Echo-Radar?</h2>
        <button type="button" class="btn-primary" style="background:#2563eb; margin:8px auto;" onclick="spieleKap25_4Runde()">🔊 2 Takte nochmals senden</button>
        <p id="k25-4-fb" class="quiz-hint" style="font-weight:700; height:52px; display:flex; align-items:center; justify-content:center; margin:6px 0;">${fb || "Hör auf beide Takte (1-2-3-4 | 1-2-3-4) – wo knallen die Blitze?"}</p>
        <div id="k25-4-felsen" style="display:flex; gap:8px; margin:10px 0;">${baueFelsKartenHtml([], aktivIdx)}</div>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">
          <button type="button" class="answer-btn" style="font-size:16px;" onclick="checkKap25_4('0,2')">⚡ Fels 1 &amp; 3 · Downbeats (Marsch-Schritt)</button>
          <button type="button" class="answer-btn" style="font-size:16px;" onclick="checkKap25_4('1,3')">⚡ Fels 2 &amp; 4 · Backbeat (Pop- &amp; Rock-Groove)</button>
          <button type="button" class="answer-btn" style="font-size:16px;" onclick="checkKap25_4('0,3')">⚡ Fels 1 &amp; 4 · Downbeat &amp; Upbeat (Schwung in die 1)</button>
        </div>
      </div>`;
  };

  window.spieleKap25_4Runde = () => {
    const akz = runden[idx].akz;
    spieleAkzentFolge(akz, idx, (beat) => updateBeat25_4(`Takt 1: Fels ${beat + 1}...`, beat));
    setTimeout(() => {
      spieleAkzentFolge(akz, idx, (beat) => updateBeat25_4(`Takt 2: Fels ${beat + 1}...`, beat));
    }, 1760);
    setTimeout(() => updateBeat25_4("Welches Groove-Muster hast du gehört?", -1), 3600);
  };

  window.checkKap25_4 = (wahl) => {
    if (wahl === runden[idx].akz.join(",")) {
      klavierAudio?.spieleErfolg?.();
      idx++;
      render("Radar-Treffer! Perfekt geortet! 📡✅");
      if (idx < runden.length) setTimeout(() => spieleKap25_4Runde(), 700);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      updateBeat25_4("Knapp daneben – zähl beim Hören 1-2-3-4 | 1-2-3-4 mit! ❌", -1);
    }
  };
  render();
  setTimeout(() => spieleKap25_4Runde(), 250);
}
function starteKap25Dirigent(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(5, () => starteKap25Dirigent(true)); return; }
  const auftraege = Array.of(
    { ziel: Array.of(0), titel: "🌩️ Auftrag 1: Der Weckruf", text: "Setze einen einzelnen Blitz (>) nur auf Fels 1!" },
    { ziel: Array.of(1, 3), titel: "🎸 Auftrag 2: Der Gipfel-Groove", text: "Setze zwei Blitze (>) auf Fels 2 und Fels 4!" },
    { ziel: Array.of(2), titel: "⛰️ Auftrag 3: Das Tal-Echo", text: "Setze einen einzelnen Blitz (>) nur auf Fels 3!" },
    { ziel: Array.of(0, 2), titel: "🥾 Auftrag 4: Der Bergsteiger-Marsch", text: "Setze zwei Blitze (>) auf Fels 1 und Fels 3!" }
  );
  let idx = 0;
  let gesetzt = [];

  const updateBeat25_5 = (fb, aktivIdx = -1) => {
    const fbEl = document.getElementById("k25-5-fb");
    const felsEl = document.getElementById("k25-5-felsen");
    if (fbEl && felsEl) {
      fbEl.innerHTML = fb;
      felsEl.innerHTML = baueFelsKartenHtml(gesetzt, aktivIdx, "toggleKap25_5Fels");
    }
  };

  const render = (fb = "", aktivIdx = -1) => {
    if (idx >= auftraege.length) {
      abschliessenSpiel("kap25_5", 170, "Wetter-Zauberer:in! 🌩️🪄", "Du hast alle Gewitter-Akzente (>) exakt nach Auftrag gesetzt!");
      return;
    }
    const akt = auftraege[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>25.5 Gewitter-Dirigent:in</span><span>Auftrag ${idx + 1} / ${auftraege.length}</span></div>
        <div style="background:#0f172a; color:#f8fafc; border-radius:16px; padding:14px; margin:8px 0;">
          <div style="font-size:19px; font-weight:900; margin-bottom:4px;">${akt.titel}</div>
          <div style="font-size:15px; color:#cbd5e1;">${akt.text}</div>
        </div>
        <div id="k25-5-felsen" style="display:flex; gap:8px; margin:12px 0;">${baueFelsKartenHtml(gesetzt, aktivIdx, "toggleKap25_5Fels")}</div>
        <p id="k25-5-fb" class="quiz-hint" style="font-weight:700; min-height:28px;">${fb || "Tippe auf die Felsen, um > ein- oder auszuschalten!"}</p>
        <button type="button" class="btn-primary" style="background:#16a34a; margin-top:8px;" onclick="pruefeKap25_5()">⚡ Gewitter zünden &amp; prüfen</button>
      </div>`;
  };

  window.toggleKap25_5Fels = (i) => {
    gesetzt = gesetzt.includes(i) ? gesetzt.filter((x) => x !== i) : [...gesetzt, i];
    spieleTonMitAkzent(KAP25_MOTIVE[idx % KAP25_MOTIVE.length][i], gesetzt.includes(i));
    updateBeat25_5(gesetzt.includes(i) ? `⚡ Akzent (>) auf Fels ${i + 1}` : `Akzent auf Fels ${i + 1} entfernt`, i);
  };

  window.pruefeKap25_5 = () => {
    const sortiert = [...gesetzt].sort((a, b) => a - b).join(",");
    const zielStr = [...auftraege[idx].ziel].sort((a, b) => a - b).join(",");
    spieleAkzentFolge(gesetzt, idx, (beat) => updateBeat25_5("⚡ Gewitter klingt...", beat));
    setTimeout(() => {
      if (sortiert === zielStr) {
        klavierAudio?.spieleErfolg?.();
        idx++;
        gesetzt = [];
        render("Perfekt dirigiert! Das Echo kracht genau richtig! 👏✅");
      } else {
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
        updateBeat25_5("Fast! Schau nochmal genau, welche Felsen einen Blitz (>) brauchen! ❌", -1);
      }
    }, 1850);
  };
  render();
}

function starteKap25Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap25Intro(6, () => starteKap25Finale(true)); return; }
  const fragen = Array.of(
    { typ: "hoeren", akz: Array.of(1), frage: "Finale 1: Welcher Fels hat den Donner-Akzent (>)?", opt: Array.of("Fels 1", "Fels 2", "Fels 3", "Fels 4"), richtig: "Fels 2" },
    { typ: "zeichen", bild: "⚡🐐", frage: "Finale 2: Welches Zeichen bedeutet «diesen Ton extra kräftig betonen»?", opt: Array.of("> (Akzent)", "Bogen (legato)", "Punkt (staccato)"), richtig: "> (Akzent)" },
    { typ: "hoeren", akz: Array.of(1, 3), frage: "Finale 3: Wo sitzt der doppelte Back-Beat-Blitz?", opt: Array.of("Fels 1 & 3", "Fels 2 & 4", "Fels 1 & 4"), richtig: "Fels 2 & 4" },
    { typ: "hoeren", akz: Array.of(3), frage: "Finale 4: Welcher Fels knallt hier am Schluss?", opt: Array.of("Fels 1", "Fels 2", "Fels 3", "Fels 4"), richtig: "Fels 4" },
    { typ: "zeichen", bild: "🦅🏔️", frage: "Finale 5: Wie klingt eine Note mit einem > darüber?", opt: Array.of("Extra betont & kräftig", "Ganz leise flüsternd", "Weich mit dem nächsten verbunden"), richtig: "Extra betont & kräftig" }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Vom Gipfelwind verweht!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Anflug!</p><button type="button" class="btn-primary" onclick="starteKap25Finale(true)">Finale neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap25_6", 200, "Adler-Schlucht-Champion! 🏆🦅", "Grandios! Deine Ohren erkennen jeden Akzent (>) und jeden Doppel-Blitz im Schlaf!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const visuell = akt.typ === "hoeren"
      ? `<button type="button" class="btn-primary" style="background:#2563eb; margin:10px auto; font-size:18px;" onclick="spieleKap25_6Ton()">🔊 Donner-Echo anhören</button>`
      : `<div style="font-size:56px; margin:8px 0;">${akt.bild}</div>`;
    const btns = akt.opt.map((o) => `<button type="button" class="answer-btn" style="font-size:16px;" onclick="checkKap25_6('${o}')">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${visuell}
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:28px; font-weight:700;">${fb || "Zeig Adler Aquila dein Meister-Gehör!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">${btns}</div>
      </div>`;
    if (akt.typ === "hoeren") setTimeout(() => spieleKap25_6Ton(), 250);
  };

  window.spieleKap25_6Ton = () => spieleAkzentFolge(fragen[idx].akz, idx);
  window.checkKap25_6 = (wahl) => {
    if (wahl === fragen[idx].richtig) {
      klavierAudio?.spieleErfolg?.();
      idx++;
      render("Volltreffer! Aquila kreist begeistert! 🦅✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
