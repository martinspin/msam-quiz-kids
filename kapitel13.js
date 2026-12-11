// =========================================================
// KAPITEL 10: Lautstärke & Ausdruck – Orchester-Edition
// =========================================================

const orchesterAudio = {
  ctx: null,
  holeCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  // Spielt einen einzelnen Ton mit 'streicher' (Geige/Cello) oder 'blaeser' (Trompete/Horn)
  spieleTon(midi, dauer = 0.7, volStart = 0.5, volEnde = null, instrument = "streicher") {
    const ctx = this.holeCtx();
    const jetzt = ctx.currentTime;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (instrument === "blaeser") {
      osc1.type = "sawtooth";
      osc2.type = "square";
      osc2.detune.value = 5;
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(600 + volStart * 2400, jetzt);
      if (volEnde !== null) {
        filter.frequency.linearRampToValueAtTime(600 + volEnde * 2400, jetzt + dauer);
      }
    } else {
      // Warmer Streicher-Bogen (2 leicht verstimmte Sägezahn-Oszillatoren)
      osc1.type = "sawtooth";
      osc2.type = "sawtooth";
      osc2.detune.value = 9;
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900 + volStart * 1600, jetzt);
      if (volEnde !== null) {
        filter.frequency.linearRampToValueAtTime(900 + volEnde * 1600, jetzt + dauer);
      }
    }

    osc1.frequency.setValueAtTime(freq, jetzt);
    osc2.frequency.setValueAtTime(freq, jetzt);

    const v0 = Math.max(0.015, volStart * 0.24);
    const v1 = Math.max(0.015, (volEnde !== null ? volEnde : volStart) * 0.24);

    gain.gain.setValueAtTime(0.001, jetzt);
    gain.gain.linearRampToValueAtTime(v0, jetzt + 0.08);
    if (volEnde !== null) {
      gain.gain.linearRampToValueAtTime(v1, jetzt + dauer - 0.06);
    } else {
      gain.gain.setValueAtTime(v0, jetzt + dauer - 0.08);
    }
    gain.gain.exponentialRampToValueAtTime(0.0008, jetzt + dauer);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(jetzt);
    osc2.start(jetzt);
    osc1.stop(jetzt + dauer + 0.02);
    osc2.stop(jetzt + dauer + 0.02);
  },
  spieleMelodie(toene, lautstaerken, abstandMs = 460, instrument = "streicher") {
    toene.forEach((midi, i) => {
      const vol = Array.isArray(lautstaerken) ? lautstaerken.at(i) : lautstaerken;
      setTimeout(() => this.spieleTon(midi, abstandMs / 1000 * 0.92, vol, null, instrument), i * abstandMs);
    });
  }
};

function mischeZufallKap13(arr) {
  const kopie = arr.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

const KAP13_INTROS = {
  1: {
    titel: "13.1 Orchester-Lexikon: p, mf, f",
    icon: "🎭",
    farbe: "#7c3aed",
    text: "Im Orchester zeigen italienische Abkürzungen, wie laut gespielt wird: <b>p (piano)</b> = sanft &amp; leise, <b>mf (mezzoforte)</b> = mittellaut und <b>f (forte)</b> = stark &amp; laut.",
    merksatz: "💡 <b>Eselsbrücke:</b> <b>p</b> wie eine leise Maus 🐭 • <b>mf</b> wie ein entspannter Spaziergang 🦊 • <b>f</b> wie ein brüllender Löwe 🦁!",
    typ: "pf"
  },
  2: {
    titel: "13.2 Streicher & Bläser: piano oder forte?",
    icon: "🎻",
    farbe: "#0284c7",
    text: "Höre genau auf den Unterschied im Orchester: Sowohl warme <b>Streicher</b> (Geige/Cello) als auch strahlende <b>Bläser</b> (Trompete/Horn) können ganz zart (<b>p</b>) oder kraftvoll (<b>f</b>) spielen.",
    merksatz: "💡 <b>Hör-Tipp:</b> Teste unten kurz den Unterschied zwischen einer leisen Geige (<b>p</b>) und einer lauten Trompete (<b>f</b>)!",
    typ: "pf"
  },
  3: {
    titel: "13.3 Crescendo (&lt;) &amp; Decrescendo (&gt;)",
    icon: "📐",
    farbe: "#f59e0b",
    text: "Mit Dynamik-Gabeln verändert sich die Lautstärke fliessend: <b>crescendo (&lt;)</b> bedeutet <i>immer lauter</i>, <b>decrescendo (&gt;)</b> bedeutet <i>immer leiser</i>.",
    merksatz: "💡 <b>Gabel-Trick:</b> Wo die Gabel <b>spitz/eng</b> ist, ist der Ton klein &amp; leise – wo sie sich <b>weit öffnet</b>, wird er gross &amp; laut!",
    typ: "welle"
  },
  4: {
    titel: "13.4 Orchester-Welle hören",
    icon: "🌊",
    farbe: "#0d9488",
    text: "Jetzt wird dein Dirigenten-Ohr getestet: Schwillt der gehaltene Ton oder die Melodie wie eine Welle an (<b>&lt; crescendo</b>) oder verklingt sie in der Ferne (<b>&gt; decrescendo</b>)?",
    merksatz: "💡 <b>Hör-Tipp:</b> Vergleiche immer den allerersten Moment des Klangs mit dem letzten Moment!",
    typ: "welle"
  },
  5: {
    titel: "13.5 Live-Dirigenten-Konzert (Boss)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Orchester-Finale übernimmst du das Dirigentenpult! Dich erwartet ein <b>8-Runden-Mix</b> aus Dynamik-Zeichen (<b>p, mf, f</b>), Gabeln (<b>&lt;, &gt;</b>) und Hör-Aufgaben für Streicher &amp; Bläser.",
    merksatz: "💡 <b>Dirigenten-Tipp:</b> Du kannst dir jedes Orchester-Beispiel beliebig oft vorspielen lassen, bevor du entscheidest!",
    typ: "beide"
  },
  6: {
    titel: "13.5 Live-Dirigenten-Konzert (Boss)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Orchester-Finale übernimmst du das Dirigentenpult! Dich erwartet ein <b>8-Runden-Mix</b> aus Dynamik-Zeichen (<b>p, mf, f</b>), Gabeln (<b>&lt;, &gt;</b>) und Hör-Aufgaben für Streicher &amp; Bläser.",
    merksatz: "💡 <b>Dirigenten-Tipp:</b> Du kannst dir jedes Orchester-Beispiel beliebig oft vorspielen lassen, bevor du entscheidest!",
    typ: "beide"
  }
};

function zeigeKap13Intro(nr, startFn) {
  const info = KAP13_INTROS[nr];
  if (!info) { startFn(); return; }

  let vorschauHTML = "";
  if (info.typ === "pf") {
    vorschauHTML = `
      <div style="margin:10px 0 16px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(64, 0.9, 0.16, null, 'streicher')">🎻 piano (p) hören</button>
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(64, 0.9, 0.52, null, 'streicher')">🎻 mezzoforte (mf) hören</button>
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(64, 0.9, 1.0, null, 'blaeser')">🎺 forte (f) hören</button>
      </div>`;
  } else if (info.typ === "welle") {
    vorschauHTML = `
      <div style="margin:10px 0 16px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(62, 1.7, 0.08, 1.0, 'streicher')">📈 &lt; crescendo hören</button>
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(67, 1.7, 1.0, 0.08, 'blaeser')">📉 &gt; decrescendo hören</button>
      </div>`;
  } else {
    vorschauHTML = `
      <div style="margin:10px 0 16px; display:flex; justify-content:center; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(64, 0.8, 0.16, null, 'streicher')">🐭 piano (p)</button>
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(64, 0.8, 1.0, null, 'blaeser')">🦁 forte (f)</button>
        <button type="button" class="btn-ghost" onclick="orchesterAudio.spieleTon(62, 1.5, 0.08, 1.0, 'streicher')">📈 crescendo (&lt;)</button>
      </div>`;
  }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(13)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">${info.merksatz}</div>
        ${vorschauHTML}
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap13-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap13-intro-start").onclick = () => startFn();
}

function starteKap13Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap13Intro(1, starteKap13Zeichen);
  if (nummer === 2) zeigeKap13Intro(2, starteKap13HoerenPF);
  if (nummer === 3) zeigeKap13Intro(3, starteKap13CrescendoWissen);
  if (nummer === 4) zeigeKap13Intro(4, starteKap13HoerenCrescendo);
  if (nummer === 5 || nummer === 6) zeigeKap13Intro(nummer, starteKap13Boss);
}

// 13.1 Orchester-Lexikon & Dynamik-Schilder ziehen (p, mf, f)
function starteKap13Zeichen() {
  const runden = mischeZufallKap13(Array.of(
    { bild: "🐭💤", szene: "Eine kleine Maus schleicht auf Zehenspitzen durchs Zimmer", ziel: "p", inst: "streicher", midi: 64 },
    { bild: "🦁👑", szene: "Der Löwe brüllt majestätisch durch die Savanne", ziel: "f", inst: "blaeser", midi: 60 },
    { bild: "🚶‍♂️🌳", szene: "Ein entspannter Spaziergang im Park – weder flüstern noch rufen", ziel: "mf", inst: "streicher", midi: 67 },
    { bild: "🎺🏰", szene: "Die Ritter-Trompete bläst eine strahlende Fanfare vom Turm", ziel: "f", inst: "blaeser", midi: 67 },
    { bild: "🌙🧸", szene: "Ein ganz sanftes Schlaflied für das müde Kuscheltier", ziel: "p", inst: "streicher", midi: 60 },
    { bild: "🦊💬", szene: "Zwei Freunde unterhalten sich in normaler Gesprächslautstärke", ziel: "mf", inst: "blaeser", midi: 64 },
    { bild: "⚡⛈️", szene: "Ein kräftiger Donnerschlag im Orchester-Gewitter", ziel: "f", inst: "blaeser", midi: 55 },
    { bild: "🦋🌸", szene: "Ein Schmetterling landet federleicht auf einer Blüte", ziel: "p", inst: "streicher", midi: 72 }
  ));
  let idx = 0;
  let gewaehlt = "";

  const zeigeErklaerung = () => {
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.1 Orchester-Lexikon: p, mf, f</span><span>Ausprobieren!</span></div>
        <h3 style="margin:6px 0 10px;">Tippe auf die Instrumente und hör den Unterschied!</h3>
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; max-width:560px; margin:0 auto 12px;">
          <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; padding:12px 8px;"
                  onclick="orchesterAudio.spieleTon(64, 0.9, 0.16, null, 'streicher')">
            <div style="font-size:32px; font-family:Georgia,serif; font-style:italic; font-weight:900;">p</div>
            <div style="font-weight:800;">piano</div>
            <div style="font-size:13px;">ital. „sanft / leise“<br>🎻 Geige hören</div>
          </button>
          <button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; padding:12px 8px;"
                  onclick="orchesterAudio.spieleTon(64, 0.9, 0.52, null, 'streicher')">
            <div style="font-size:32px; font-family:Georgia,serif; font-style:italic; font-weight:900;">mf</div>
            <div style="font-weight:800;">mezzoforte</div>
            <div style="font-size:13px;">ital. „halbstark / mittel“<br>🎻 Geige hören</div>
          </button>
          <button type="button" class="answer-btn" style="background:#fee2e2; border-color:#dc2626; color:#7f1d1d; padding:12px 8px;"
                  onclick="orchesterAudio.spieleTon(64, 0.9, 1.0, null, 'blaeser')">
            <div style="font-size:32px; font-family:Georgia,serif; font-style:italic; font-weight:900;">f</div>
            <div style="font-weight:800;">forte</div>
            <div style="font-size:13px;">ital. „stark / laut“<br>🎺 Trompete hören</div>
          </button>
        </div>
        <div style="background:#f5f3ff; border:2px solid #7c3aed; border-radius:14px; padding:10px 14px; max-width:560px; margin:0 auto 12px; font-size:15px; color:#4c1d95; text-align:left;">
          💡 <strong>Wusstest du?</strong> In der Musik kommen fast alle Ausdruckswörter aus dem <strong>Italienischen</strong> – darum verstehen Musiker auf der ganzen Welt <strong>p</strong>, <strong>mf</strong> und <strong>f</strong> sofort!
        </div>
        <button type="button" class="answer-btn" style="background:#7c3aed; border-color:#5b21b6; color:#fff; font-size:19px; padding:14px 28px;"
                onclick="starteKap13_1Spiel()">Los zum Orchester-Schilder-Spiel! 🎭</button>
      </div>`;
  };

  const render = (hinweis = "Ziehe das passende Dynamik-Schild (p, mf oder f) auf die Orchester-Szene (oder tippe erst Schild, dann Szene)!") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap13_1", 140, "Orchester-Regisseur! 🎭", "Du weisst genau, was piano, mezzoforte und forte bedeuten!");
      return;
    }
    const r = runden.at(idx);
    const schilder = Array.of(
      { id: "p", label: "p (piano)", farbe: "#0284c7" },
      { id: "mf", label: "mf (mezzoforte)", farbe: "#d97706" },
      { id: "f", label: "f (forte)", farbe: "#dc2626" }
    ).map((s) => `
      <div draggable="true"
           ondragstart="event.dataTransfer.setData('text/plain','${s.id}'); kap13WaehleSchild('${s.id}', false);"
           onclick="kap13WaehleSchild('${s.id}', true)"
           style="padding:12px 18px; border-radius:14px; background:${s.farbe}; color:#fff; font-weight:900; font-size:20px;
                  font-family:Georgia,serif; font-style:italic; cursor:grab; user-select:none;
                  border:3px solid ${gewaehlt === s.id ? "#0f172a" : "#ffffff"};
                  transform:${gewaehlt === s.id ? "scale(1.08)" : "scale(1)"};">
        🏷️ ${s.label}
      </div>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.1 Orchester-Szenen beschriften</span><span>${idx + 1} / ${runden.length}</span></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin:10px 0;">${schilder}</div>
        <div ondragover="event.preventDefault(); this.style.transform='scale(1.03)';"
             ondragleave="this.style.transform='scale(1)';"
             ondrop="kap13DropAufSzene(event)"
             onclick="kap13KlickAufSzene()"
             style="max-width:480px; margin:14px auto; padding:22px 18px; border-radius:18px;
                    background:#f8fafc; border:3px dashed #7c3aed; cursor:pointer; transition:transform 0.15s;">
          <div style="font-size:48px; margin-bottom:6px;">${r.bild}</div>
          <div style="font-size:18px; font-weight:800; color:#1e293b;">${r.szene}</div>
          <div style="margin-top:8px; font-size:14px; color:#7c3aed; font-weight:700;">⬇️ Schild hier ablegen oder antippen</div>
        </div>
      </div>`;
  };

  const pruefe = (wahl) => {
    if (!wahl) {
      render("Schnapp dir zuerst oben eines der drei Schilder (p, mf oder f)! 🏷️");
      return;
    }
    const r = runden.at(idx);
    if (wahl === r.ziel) {
      const vol = wahl === "p" ? 0.16 : wahl === "mf" ? 0.52 : 1.0;
      orchesterAudio.spieleTon(r.midi, 0.85, vol, null, r.inst);
      gewaehlt = "";
      idx++;
      render("Perfekt! Hör, wie passend das Orchester spielt! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render("Überleg nochmal: Ist diese Szene ganz leise (p), mittellaut (mf) oder richtig kräftig (f)?");
    }
  };

  window.starteKap13_1Spiel = () => render();
  window.kap13WaehleSchild = (id, neu) => {
    gewaehlt = id;
    if (neu) render(`Schild «${id}» gewählt – tippe jetzt auf die Szene unten!`);
  };
  window.kap13DropAufSzene = (ev) => {
    ev.preventDefault();
    pruefe(ev.dataTransfer.getData("text/plain") || gewaehlt);
  };
  window.kap13KlickAufSzene = () => pruefe(gewaehlt);
  zeigeErklaerung();
}
// 13.2 Streicher & Bläser: Spielt das Orchester piano (p) oder forte (f)? (8 Runden)
function starteKap13HoerenPF() {
  const runden = mischeZufallKap13(Array.of(
    { toene: Array.of(60, 64, 67, 72), art: "p", inst: "streicher", label: "🎻 Streicher" },
    { toene: Array.of(60, 64, 67, 72), art: "f", inst: "blaeser", label: "🎺 Bläser" },
    { toene: Array.of(67, 65, 64, 62, 60), art: "p", inst: "streicher", label: "🎻 Streicher" },
    { toene: Array.of(67, 65, 64, 62, 60), art: "f", inst: "blaeser", label: "🎺 Bläser" },
    { toene: Array.of(62, 65, 69, 65), art: "p", inst: "blaeser", label: "🎺 Bläser" },
    { toene: Array.of(62, 65, 69, 65), art: "f", inst: "streicher", label: "🎻 Streicher" },
    { toene: Array.of(64, 67, 69, 67), art: "p", inst: "streicher", label: "🎻 Streicher" },
    { toene: Array.of(64, 67, 69, 67), art: "f", inst: "blaeser", label: "🎺 Bläser" }
  ));
  let idx = 0;

  const spieleAkt = (akt) => {
    orchesterAudio.spieleMelodie(akt.toene, akt.art === "p" ? 0.16 : 1.0, 440, akt.inst);
  };

  const render = (hinweis = "Höre gut hin: Spielt das Orchester gerade piano (p) oder forte (f)?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap13_2", 160, "Orchester-Ohr! 👂", "Streicher und Bläser kannst du im piano und forte perfekt unterscheiden!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleAkt(akt);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.2 ${akt.label}: piano (p) oder forte (f)?</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:14px 0;">
          <button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:250px;"
                  onclick="replayKap13_2()">🔊 Orchester nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e;" onclick="checkKap13_2('p')">🐭 piano (p) – sanft & leise</button>
          <button type="button" class="answer-btn" style="background:#fee2e2; border-color:#ef4444; color:#7f1d1d;" onclick="checkKap13_2('f')">🦁 forte (f) – kräftig & laut</button>
        </div>
      </div>`;
  };

  window.replayKap13_2 = () => spieleAkt(runden.at(idx));
  window.checkKap13_2 = (wahl) => {
    if (wahl === runden.at(idx).art) {
      idx++;
      render("Super gehört! ✅", true);
    } else {
      klavierAudio.spieleQuietsch();
      render("Hör nochmals hin: Flüstert das Instrument ganz zart (p) oder strahlt es kräftig (f)?", true);
    }
  };
  render();
}

// 13.3 Crescendo (<) & Decrescendo (>) – Erklär-Atelier & Gabel-Ziehen (8 Runden)
function starteKap13CrescendoWissen() {
  const runden = mischeZufallKap13(Array.of(
    { links: "p", rechts: "f", ziel: "cresc", szene: "Von ganz leise (p) nach ganz laut (f) anschwellen", midi: 60, inst: "streicher" },
    { links: "f", rechts: "p", ziel: "decresc", szene: "Von ganz laut (f) nach ganz leise (p) verklingen", midi: 67, inst: "streicher" },
    { links: "🐭", rechts: "🦁", ziel: "cresc", szene: "Aus einer kleinen Maus wird ein brüllender Löwe", midi: 62, inst: "blaeser" },
    { links: "🦁", rechts: "🐭", ziel: "decresc", szene: "Der Löwe schläft ein und wird so leise wie eine Maus", midi: 65, inst: "blaeser" },
    { links: "🚆 fern", rechts: "🚆 nah", ziel: "cresc", szene: "Ein Zug kommt aus der Ferne immer näher heran", midi: 60, inst: "blaeser" },
    { links: "🚆 nah", rechts: "🚆 fern", ziel: "decresc", szene: "Der Zug fährt weg und verschwindet in der Ferne", midi: 64, inst: "streicher" },
    { links: "pp", rechts: "ff", ziel: "cresc", szene: "Der Geigenbogen gibt immer mehr Kraft (crescendo)", midi: 65, inst: "streicher" },
    { links: "ff", rechts: "pp", ziel: "decresc", szene: "Die Trompete wird immer zarter bis zum Flüstern (decrescendo)", midi: 69, inst: "blaeser" }
  ));
  let idx = 0;
  let gewaehlt = "";

  const zeigeErklaerung = () => {
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.3 Crescendo & Decrescendo</span><span>Ausprobieren!</span></div>
        <h3 style="margin:6px 0 10px;">Hör, wie ein einziger Orchester-Ton wächst oder schrumpft!</h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:560px; margin:0 auto 12px;">
          <button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; padding:12px;"
                  onclick="orchesterAudio.spieleTon(62, 1.8, 0.08, 1.0, 'streicher')">
            <div style="font-size:34px; font-weight:900;">&lt;</div>
            <div style="font-weight:800; font-size:18px;">crescendo (cresc.)</div>
            <div style="font-size:13px;">ital. „wachsend“ = immer lauter<br>🎻 Geige anschwellen hören</div>
          </button>
          <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; padding:12px;"
                  onclick="orchesterAudio.spieleTon(67, 1.8, 1.0, 0.08, 'blaeser')">
            <div style="font-size:34px; font-weight:900;">&gt;</div>
            <div style="font-weight:800; font-size:18px;">decrescendo (decresc.)</div>
            <div style="font-size:13px;">ital. „abnehmend“ = immer leiser<br>🎺 Horn verklingen hören</div>
          </button>
        </div>
        <div style="background:#fffbeb; border:2px solid #f59e0b; border-radius:14px; padding:10px 14px; max-width:560px; margin:0 auto 12px; font-size:15px; color:#78350f; text-align:left;">
          💡 <strong>Eselsbrücke für die Gabel:</strong> Wo die Gabel <strong>spitz/eng</strong> ist, ist der Ton <strong>klein & leise</strong>. Wo sie sich <strong>weit öffnet</strong>, ist der Ton <strong>gross & laut</strong>!
        </div>
        <button type="button" class="answer-btn" style="background:#f59e0b; border-color:#b45309; color:#fff; font-size:19px; padding:14px 28px;"
                onclick="starteKap13_3Spiel()">Los zum Gabel-Ziehen! 📐</button>
      </div>`;
  };

  const render = (hinweis = "Ziehe die richtige Gabel (< oder >) in die Mitte (oder tippe erst Gabel, dann Mitte)!") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap13_3", 170, "Gabel-Architekt! 📐", "Crescendo (<) und decrescendo (>) setzt du jetzt fehlerfrei ein!");
      return;
    }
    const r = runden.at(idx);
    const gabeln = Array.of(
      { id: "cresc", titel: "< crescendo (lauter)", farbe: "#d97706" },
      { id: "decresc", titel: "> decrescendo (leiser)", farbe: "#0284c7" }
    ).map((g) => `
      <div draggable="true"
           ondragstart="event.dataTransfer.setData('text/plain','${g.id}'); kap13WaehleGabel('${g.id}', false);"
           onclick="kap13WaehleGabel('${g.id}', true)"
           style="padding:12px 20px; border-radius:14px; background:${g.farbe}; color:#fff; font-weight:900; font-size:19px;
                  cursor:grab; user-select:none; border:3px solid ${gewaehlt === g.id ? "#0f172a" : "#ffffff"};">
        ${g.titel}
      </div>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.3 Dynamik-Gabel einbauen</span><span>${idx + 1} / ${runden.length}</span></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin:10px 0;">${gabeln}</div>
        <div style="display:flex; align-items:center; justify-content:center; gap:12px; max-width:500px; margin:14px auto;">
          <div style="font-size:24px; font-weight:900; padding:12px 16px; background:#f1f5f9; border-radius:12px;">${r.links}</div>
          <div ondragover="event.preventDefault(); this.style.transform='scale(1.06)';"
               ondragleave="this.style.transform='scale(1)';"
               ondrop="kap13DropGabel(event)"
               onclick="kap13KlickGabel()"
               style="flex:1; min-height:66px; border:3px dashed #7c3aed; border-radius:14px; background:#f5f3ff;
                      display:flex; align-items:center; justify-content:center; font-weight:800; color:#7c3aed; cursor:pointer;">
            ⬇️ Gabel hier ablegen
          </div>
          <div style="font-size:24px; font-weight:900; padding:12px 16px; background:#f1f5f9; border-radius:12px;">${r.rechts}</div>
        </div>
        <div style="font-size:16px; font-weight:700; color:#475569;">${r.szene}</div>
      </div>`;
  };

  const pruefe = (wahl) => {
    if (!wahl) {
      render("Wähle zuerst oben eine der beiden Gabeln (< oder >) aus!");
      return;
    }
    const r = runden.at(idx);
    if (wahl === r.ziel) {
      orchesterAudio.spieleTon(r.midi, 1.3, wahl === "cresc" ? 0.1 : 1.0, wahl === "cresc" ? 1.0 : 0.1, r.inst);
      gewaehlt = "";
      idx++;
      render("Volltreffer! Hör den Verlauf! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render("Schau von links nach rechts: Wird es grösser/lauter (<) oder kleiner/leiser (>)?");
    }
  };

  window.starteKap13_3Spiel = () => render();
  window.kap13WaehleGabel = (id, neu) => {
    gewaehlt = id;
    if (neu) render("Gabel gewählt – tippe jetzt auf das gestrichelte Feld in der Mitte!");
  };
  window.kap13DropGabel = (ev) => {
    ev.preventDefault();
    pruefe(ev.dataTransfer.getData("text/plain") || gewaehlt);
  };
  window.kap13KlickGabel = () => pruefe(gewaehlt);
  zeigeErklaerung();
}
// 13.4 Orchester-Welle hören: Schwillt der gehaltene Ton an (<) oder verklingt er (>)? (8 Runden)
function starteKap13HoerenCrescendo() {
  const runden = mischeZufallKap13(Array.of(
    { typ: "ton", midi: 60, art: "lauter", inst: "streicher", label: "🎻 Geigen-Bogen" },
    { typ: "ton", midi: 67, art: "leiser", inst: "streicher", label: "🎻 Geigen-Bogen" },
    { typ: "ton", midi: 62, art: "lauter", inst: "blaeser", label: "🎺 Waldhorn" },
    { typ: "ton", midi: 69, art: "leiser", inst: "blaeser", label: "🎺 Waldhorn" },
    { typ: "melodie", toene: Array.of(60, 62, 64, 65, 67), art: "lauter", inst: "streicher", label: "🎻 Streicher-Lauf" },
    { typ: "melodie", toene: Array.of(67, 65, 64, 62, 60), art: "leiser", inst: "streicher", label: "🎻 Streicher-Lauf" },
    { typ: "melodie", toene: Array.of(64, 65, 67, 72), art: "lauter", inst: "blaeser", label: "🎺 Bläser-Fanfare" },
    { typ: "melodie", toene: Array.of(72, 67, 65, 64), art: "leiser", inst: "blaeser", label: "🎺 Bläser-Fanfare" }
  ));
  let idx = 0;

  const spieleAkt = (akt) => {
    if (akt.typ === "ton") {
      orchesterAudio.spieleTon(akt.midi, 1.8, akt.art === "lauter" ? 0.08 : 1.0, akt.art === "lauter" ? 1.0 : 0.08, akt.inst);
    } else {
      const kurve = akt.art === "lauter" ? Array.of(0.12, 0.32, 0.58, 0.85, 1.0) : Array.of(1.0, 0.78, 0.52, 0.28, 0.12);
      orchesterAudio.spieleMelodie(akt.toene, kurve, 420, akt.inst);
    }
  };

  const render = (hinweis = "Höre auf die Orchester-Welle: Wird der Klang immer lauter (<) oder immer leiser (>)?", autoPlay = true) => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap13_4", 190, "Lautstärke-Detektiv! 🌊", "Jedes Crescendo und Decrescendo im Orchester hörst du sofort!");
      return;
    }
    const akt = runden.at(idx);
    if (autoPlay) spieleAkt(akt);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.4 ${akt.label}: Welle hören</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="margin:14px 0;">
          <button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:250px;"
                  onclick="replayKap13_4()">🔊 Welle nochmals hören</button>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:16px;">
          <button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f;" onclick="checkKap13_4('lauter')">📈 &lt; crescendo (immer lauter)</button>
          <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e;" onclick="checkKap13_4('leiser')">📉 &gt; decrescendo (immer leiser)</button>
        </div>
      </div>`;
  };

  window.replayKap13_4 = () => spieleAkt(runden.at(idx));
  window.checkKap13_4 = (wahl) => {
    if (wahl === runden.at(idx).art) {
      idx++;
      render("Goldrichtig gehört! ✅", true);
    } else {
      klavierAudio.spieleQuietsch();
      render("Vergleiche den Anfang mit dem Ende: Schwillt der Ton an (<) oder verklingt er (>)?", true);
    }
  };
  render();
}

// 13.5 Boss-Challenge: Live-Dirigenten-Konzert (8 gemischte Runden)
function starteKap13Boss() {
  const aufgaben = mischeZufallKap13(Array.of(
    { typ: "quiz", frage: "Das Orchester soll wie eine leise Maus schleichen. Welches Zeichen zeigst du?", antwort: "p", opt: Array.of("p|🐭 p (piano)", "mf|🦊 mf (mezzoforte)", "f|🦁 f (forte)") },
    { typ: "quiz", frage: "Die Trompeten sollen eine strahlende Fanfare schmettern! Welches Zeichen gilt?", antwort: "f", opt: Array.of("p|🐭 p (piano)", "mf|🦊 mf (mezzoforte)", "f|🦁 f (forte)") },
    { typ: "quiz", frage: "Was bedeutet das italienische Wort «crescendo»?", antwort: "lauter", opt: Array.of("lauter|📈 Wachsend / immer lauter", "leiser|📉 Abnehmend / immer leiser") },
    { typ: "quiz", frage: "Welche Gabel dirigierst du für «decrescendo»?", antwort: "zu", opt: Array.of("auf|📐 &lt; (Gabel öffnet sich)", "zu|📐 &gt; (Gabel schliesst sich)") },
    { typ: "hoerPF", toene: Array.of(60, 64, 67), art: "p", inst: "streicher", frage: "🎻 Dirigenten-Ohr: Spielen die Streicher gerade piano oder forte?" },
    { typ: "hoerPF", toene: Array.of(67, 64, 60), art: "f", inst: "blaeser", frage: "🎺 Dirigenten-Ohr: Spielen die Bläser gerade piano oder forte?" },
    { typ: "hoerWelle", midi: 64, art: "lauter", inst: "streicher", frage: "🎻 Dirigenten-Ohr: Was macht dieser gehaltene Geigenton?" },
    { typ: "hoerWelle", midi: 67, art: "leiser", inst: "blaeser", frage: "🎺 Dirigenten-Ohr: Was macht dieser gehaltene Hornton?" }
  ));
  let idx = 0;

  const spieleBossAudio = (akt) => {
    if (akt.typ === "hoerPF") {
      orchesterAudio.spieleMelodie(akt.toene, akt.art === "p" ? 0.16 : 1.0, 440, akt.inst);
    } else if (akt.typ === "hoerWelle") {
      orchesterAudio.spieleTon(akt.midi, 1.7, akt.art === "lauter" ? 0.08 : 1.0, akt.art === "lauter" ? 1.0 : 0.08, akt.inst);
    }
  };

  const render = (hinweis = "", autoPlay = true) => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap13_5", 230, "Meister-Dirigent! 🏆", "Du hast das ganze Orchester mit Streichern und Bläsern souverän dirigiert!");
      return;
    }
    const akt = aufgaben.at(idx);
    const istHoer = akt.typ !== "quiz";
    if (istHoer && autoPlay) spieleBossAudio(akt);

    const replayBtn = istHoer
      ? `<div style="margin:12px 0;"><button type="button" class="answer-btn" style="background:#fef3c7; border-color:#f59e0b; color:#78350f; max-width:240px;" onclick="replayKap13Boss()">🔊 Orchester nochmal hören</button></div>`
      : "";

        const opts = akt.typ === "quiz"
      ? akt.opt
      : akt.typ === "hoerPF"
        ? Array.of("p|🐭 piano (p)", "f|🦁 forte (f)")
        : Array.of("lauter|📈 &lt; crescendo (lauter)", "leiser|📉 &gt; decrescendo (leiser)");


    const btns = opts.map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#ede9fe; border-color:#7c3aed; color:#4c1d95;" onclick="checkKap13Boss('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>13.5 Live-Dirigenten-Konzert (Boss)</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        ${replayBtn}
        ${hinweis ? `<div style="font-weight:800; color:#059669; margin:4px 0;">${hinweis}</div>` : ""}
        <div style="font-size:1.15rem; font-weight:800; color:#1e293b; margin:10px 0 4px;">${akt.frage}</div>
        <div class="answer-grid" style="grid-template-columns:repeat(${opts.length}, 1fr); margin-top:16px;">${btns}</div>
      </div>`;

  };

  window.replayKap13Boss = () => spieleBossAudio(aufgaben.at(idx));
  window.checkKap13Boss = (wahl) => {
    const akt = aufgaben.at(idx);
    const ziel = akt.antwort || akt.art;
    if (wahl === ziel) {
      idx++;
      render("Dirigenten-Punkt! ✅", true);
    } else {
      klavierAudio.spieleQuietsch();
      render("Nicht ganz – probier es direkt nochmal!", false);
    }
  };
  render();
}
