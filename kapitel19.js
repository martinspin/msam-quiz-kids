// =========================================================
// KAPITEL 19: Artikulation & Spielweise (Spielerische Edition)
// =========================================================

const KAP19_MOTIVE = Array.of(
  { toene: Array.of(60, 62, 64, 65), stufen: Array.of(-2, -1, 0, 1), dyn: Array.of(0.14, 0.24, 0.36, 0.48) },
  { toene: Array.of(67, 65, 64, 62), stufen: Array.of(2, 1, 0, -1), dyn: Array.of(0.46, 0.35, 0.24, 0.14) },
  { toene: Array.of(69, 67, 65, 64), stufen: Array.of(3, 2, 1, 0), dyn: Array.of(0.46, 0.35, 0.24, 0.14) }
);

function spieleEinzeltonArtikuliert(midi, art, level = 0.32) {
  const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
    ? klavierAudio.ctx
    : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
  if (ctx.state === "suspended") ctx.resume();

  const dauer = art === "staccato" ? 0.085 : art === "tenuto" ? 0.32 : 0.82;
  const attack = art === "legato" ? 0.045 : 0.015;
  const staerke = art === "tenuto" ? Math.min(0.55, level * 1.25) : level * 0.9;
  const t0 = ctx.currentTime + 0.01;
  const freq = 440 * Math.pow(2, (midi - 69) / 12);

  // Warmer Filter (nimmt alle scharfen Synthi-Höhen weg)
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(art === "tenuto" ? 1350 : 1050, t0);

  // Grundton (weicher Sinus)
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(freq, t0);
  gain1.gain.setValueAtTime(0.0001, t0);
  gain1.gain.exponentialRampToValueAtTime(staerke, t0 + attack);
  gain1.gain.setValueAtTime(staerke * 0.88, t0 + Math.max(attack + 0.01, dauer - 0.04));
  gain1.gain.exponentialRampToValueAtTime(0.0001, t0 + dauer);

  // Sanfter Oktav-Oberton (klingt schnell ab wie ein Filzhammer)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(freq * 2, t0);
  gain2.gain.setValueAtTime(0.0001, t0);
  gain2.gain.exponentialRampToValueAtTime(staerke * 0.22, t0 + 0.012);
  gain2.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.min(0.18, dauer));

  osc1.connect(gain1);
  osc2.connect(gain2);
  gain1.connect(filter);
  gain2.connect(filter);
  filter.connect(ctx.destination);

  osc1.start(t0);
  osc2.start(t0);
  osc1.stop(t0 + dauer + 0.02);
  osc2.stop(t0 + dauer + 0.02);
}


function spieleArtikulationsMelodie(art, motivIdx = 0, onNote = null) {
  const motiv = KAP19_MOTIVE[motivIdx % KAP19_MOTIVE.length];
  const schritt = art === "tenuto" ? 500 : 450;
  motiv.toene.forEach((midi, i) => {
    setTimeout(() => {
      spieleEinzeltonArtikuliert(midi, art, motiv.dyn[i]);
      if (typeof onNote === "function") onNote(i);
    }, i * schritt);
  });
}

function zeichneKap19Noten(containerId, art, motivIdx = 0, aktivIdx = -1) {
  const motiv = KAP19_MOTIVE[motivIdx % KAP19_MOTIVE.length];
  const farben = { legato: "#2563eb", staccato: "#dc2626", tenuto: "#0d9488" };
  renderNotenSystem(containerId, {
    schluessel: "violin",
    artikulation: art,
    noten: motiv.stufen.map((s, i) => ({
      stufe: s,
      farbe: i === aktivIdx ? (farben[art] || "#f59e0b") : "#1e293b",
      mitHals: true
    }))
  });
}

// 19.1 Das Klang-Labor: 3 Stufen mit je 4 Tönen (1. Legato -> 2. Staccato -> 3. Non-Legato)
function starteKap19HoerBasis() {
  const stufen = Array.of(
    {
      art: "legato",
      titel: "Schritt 1 / 3: 🌊 legato (4 Töne weich verbinden)",
      hinweis: "Gleite mit gedrücktem Finger/Maus ohne Absetzen über die 4 Tasten!",
      farbe: "#2563eb"
    },
    {
      art: "staccato",
      titel: "Schritt 2 / 3: 🦘 staccato (4 Töne kurz antippen)",
      hinweis: "Tippe die 4 Tasten ganz kurz an (< 0,22 Sek.)!",
      farbe: "#dc2626"
    },
    {
      art: "tenuto",
      titel: "Schritt 3 / 3: 🛤️ non-legato (4 Töne mittellang & abgesetzt)",
      hinweis: "Spiele 4 einzelne Töne mittellang (ca. 0,25–0,6 Sek.) und lass zwischen jedem Ton kurz los!",
      farbe: "#0d9488"
    }
  );

  let stufeIdx = 0;
  let zaehler = 0;
  let sperre = false;
  let aktiveToene = new Set();
  let startZeit = 0;
  let letzterMidi = null;
  let warGleit = false;
  let halteTimer = null;

  const stoppeAlleToene = (auskling = 0.05) => {
    clearInterval(halteTimer);
    aktiveToene.forEach((item) => {
      try {
        const jetzt = item.ctx.currentTime;
        item.gain.gain.cancelScheduledValues(jetzt);
        item.gain.gain.setValueAtTime(Math.max(0.0005, item.gain.gain.value), jetzt);
        item.gain.gain.exponentialRampToValueAtTime(0.0001, jetzt + auskling);
        item.osc.stop(jetzt + auskling + 0.01);
      } catch (e) {}
    });
    aktiveToene.clear();
  };

  const spieleTon = (midi, weich = false) => {
    const ctx = (typeof klavierAudio !== "undefined" && klavierAudio.ctx)
      ? klavierAudio.ctx
      : (window._artCtx || (window._artCtx = new (window.AudioContext || window.webkitAudioContext)()));
    if (ctx.state === "suspended") ctx.resume();

    if (weich) {
      setTimeout(() => stoppeAlleToene(0.08), 70);
    } else {
      stoppeAlleToene(0.04);
    }

    const t0 = ctx.currentTime;
    const freq = 440 * Math.pow(2, (midi - 69) / 12);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(950, t0);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.28, t0 + (weich ? 0.045 : 0.018));
    gain.gain.setValueAtTime(0.24, t0 + 1.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, t0);
    gain2.gain.setValueAtTime(0.0001, t0);
    gain2.gain.exponentialRampToValueAtTime(0.06, t0 + 0.014);
    gain2.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.15);

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(filter);
    gain2.connect(filter);
    filter.connect(ctx.destination);

    osc.start(t0);
    osc2.start(t0);
    osc.stop(t0 + 1.62);
    osc2.stop(t0 + 1.62);

    const eintrag = { osc, gain, ctx };
    aktiveToene.add(eintrag);
    osc.onended = () => aktiveToene.delete(eintrag);
  };

  const tasten = Array.of(
    { midi: 60, name: "c’" }, { midi: 62, name: "d’" },
    { midi: 64, name: "e’" }, { midi: 65, name: "f’" }
  );

  const zeichneFortschritt = (fb = "") => {
    const akt = stufen[stufeIdx];
    const titelEl = document.getElementById("k19-step-title");
    const hintEl = document.getElementById("k19-step-hint");
    const countEl = document.getElementById("k19-step-count");
    const statusEl = document.getElementById("k19-status");
    if (titelEl) titelEl.textContent = akt.titel;
    if (hintEl) hintEl.textContent = akt.hinweis;
    if (countEl) countEl.textContent = `${zaehler} / 4 Töne`;
    if (statusEl && fb) statusEl.textContent = fb;

    const motiv = KAP19_MOTIVE.at(0);
    renderNotenSystem("kap19-labor-noten", {
      schluessel: "violin",
      artikulation: akt.art,
      noten: motiv.stufen.map((s, i) => ({
        stufe: s,
        farbe: i < zaehler ? akt.farbe : "#94a3b8",
        mitHals: true
      }))
    });
  };

  const tastenHtml = tasten.map((t) => `<div class="k19-key" data-midi="${t.midi}" style="flex:1; height:128px; background:#fff; border:2px solid #334155; border-radius:0 0 12px 12px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:10px; font-weight:900; font-size:18px; color:#1e293b; cursor:pointer; user-select:none; touch-action:none;">${t.name}</div>`).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>19.1 Das Klang-Labor</span><span id="k19-step-count">0 / 4 Töne</span></div>
      <h2 id="k19-step-title">${stufen.at(0).titel}</h2>
      <p id="k19-step-hint" class="quiz-hint">${stufen.at(0).hinweis}</p>
      <div id="kap19-labor-noten" style="margin:6px 0;"></div>
      <div style="background:#e2e8f0; border-radius:999px; height:10px; overflow:hidden; margin:6px 0;"><div id="k19-hold-bar" style="width:0%; height:100%; background:#0d9488; transition:width 0.03s linear;"></div></div>
      <p id="k19-status" class="quiz-hint" style="font-weight:800; min-height:24px;">Spiele die 4 Töne auf der Klaviatur!</p>
      <div id="k19-pad" style="display:flex; gap:6px; max-width:340px; margin:8px auto; touch-action:none;">${tastenHtml}</div>
    </div>`;

  zeichneFortschritt();
  const pad = document.getElementById("k19-pad");
  const keys = pad.querySelectorAll(".k19-key");

  const markiereTaste = (midi, farbe = "#dbeafe") => {
    keys.forEach((k) => { k.style.background = Number(k.dataset.midi) === midi ? farbe : "#fff"; });
  };

  const zaehleTreffer = (msg) => {
    if (sperre) return;
    zaehler++;
    if (zaehler >= 4) {
      sperre = true;
      clearInterval(halteTimer);
      zeichneFortschritt(msg + " ✅ (Finger loslassen für die nächste Runde!)");
      setTimeout(() => {
        stoppeAlleToene(0.03);
        stufeIdx++;
        zaehler = 0;
        if (stufeIdx >= stufen.length) {
          window.removeEventListener("pointerup", beendeGeste);
          abschliessenSpiel("kap19_1", 120, "Klang-Labor gemeistert! ✨🎹", "Du hast erst legato, dann staccato und zum Schluss non-legato mit je 4 Tönen sauber gespielt!");
        } else {
          zeichneFortschritt("Super! Jetzt kommt die nächste Spielweise!");
        }
      }, 750);
    } else {
      zeichneFortschritt(`${msg} (${zaehler}/4) ✅`);
    }
  };

  pad.addEventListener("pointerdown", (e) => {
    if (sperre) return;
    const el = e.target.closest(".k19-key");
    if (!el) return;
    if (pad.setPointerCapture) pad.setPointerCapture(e.pointerId);
    const midi = Number(el.dataset.midi);
    const aktArt = stufen[stufeIdx].art;
    startZeit = performance.now();
    letzterMidi = midi;
    warGleit = false;
    markiereTaste(midi, "#fef08a");
    spieleTon(midi, false);

    if (aktArt === "legato") zaehleTreffer("Ton 1 angesetzt");

    clearInterval(halteTimer);
    halteTimer = setInterval(() => {
      if (sperre) { clearInterval(halteTimer); return; }
      const dauer = performance.now() - startZeit;
      const bar = document.getElementById("k19-hold-bar");
      if (bar) {
        bar.style.width = Math.min(100, (dauer / 650) * 100) + "%";
        bar.style.background = (dauer >= 220 && dauer <= 650) ? "#16a34a" : "#0d9488";
      }
    }, 30);
  });

  pad.addEventListener("pointermove", (e) => {
    if (letzterMidi === null || sperre) return;
    const unterFinger = document.elementFromPoint(e.clientX, e.clientY);
    const el = unterFinger ? unterFinger.closest(".k19-key") : null;
    if (!el) return;
    const midi = Number(el.dataset.midi);
    if (midi !== letzterMidi) {
      letzterMidi = midi;
      warGleit = true;
      clearInterval(halteTimer);
      markiereTaste(midi, "#dbeafe");
      spieleTon(midi, true);
      if (stufen[stufeIdx].art === "legato") {
        zaehleTreffer("Weich verbunden");
      } else {
        zeichneFortschritt("Nicht rübergleiten – jede Taste einzeln drücken & loslassen! ⚠️");
      }
    }
  });

  const beendeGeste = () => {
    const warAktiv = letzterMidi !== null;
    const dauer = performance.now() - startZeit;
    const aktArt = stufen[stufeIdx]?.art;
    letzterMidi = null;
    markiereTaste(-1);
    const bar = document.getElementById("k19-hold-bar");
    if (bar) bar.style.width = "0%";
    stoppeAlleToene(aktArt === "staccato" ? 0.03 : 0.1);

    if (sperre) {
      if (zaehler === 0) sperre = false;
      return;
    }

    if (!warAktiv || warGleit) return;

    if (aktArt === "staccato") {
      if (dauer < 220) {
        zaehleTreffer("Kurz abgestossen");
      } else {
        zeichneFortschritt("Zu lange gehalten – tippe die Taste noch kürzer an! ⚡");
      }
    } else if (aktArt === "tenuto") {
      if (dauer >= 220 && dauer <= 650) {
        zaehleTreffer("Sauber non-legato");
      } else if (dauer < 220) {
        zeichneFortschritt("Das war zu kurz (staccato) – lass den Ton etwas länger klingen! ⏱️");
      } else {
        zeichneFortschritt("Zu lange gehalten – lass früher los, damit eine kleine Lücke entsteht! ⏱️");
      }
    }
  };

  pad.addEventListener("pointerup", beendeGeste);
  pad.addEventListener("pointercancel", beendeGeste);
  window.addEventListener("pointerup", beendeGeste);
}

// 19.2 Tier-Orchester: Welches Zeichen passt zur Geschichte?
function starteKap19Zeichen() {
  const tiere = Array.of(
    { tier: "🐱", name: "Schleich-Katze Mimi", text: "Mimi tippelt blitzschnell auf Zehenspitzen über die Klaviertasten!", richtig: "staccato" },
    { tier: "🦢", name: "Schwan Aurelia", text: "Aurelia gleitet ohne eine einzige Welle über den Abendsee.", richtig: "legato" },
    { tier: "🐘", name: "Elefant Töröö", text: "Jeder Schritt von Töröö ist schwer, breit und klingt voll aus.", richtig: "tenuto" },
    { tier: "🐸", name: "Hüpf-Frosch Fridolin", text: "Fridolin hüpft von Seerose zu Seerose – dazwischen ist immer Luft!", richtig: "staccato" },
    { tier: "🐬", name: "Delfin Flip", text: "Flip taucht in einer langen, weichen Welle durchs Wasser.", richtig: "legato" },
    { tier: "🦁", name: "König Leo", text: "Leo schreitet stolz und feierlich durch sein Königreich.", richtig: "tenuto" }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= tiere.length) { abschliessenSpiel("kap19_2", 130, "Tier-Dirigent:in! 🐾🎼", "Du ordnest jedes Tier und jedes Notenzeichen (Bogen, Punkt, Strich) sofort richtig zu!"); return; }
    const akt = tiere[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>19.2 Tier-Orchester</span><span>Tier ${idx + 1} / ${tiere.length}</span></div>
        <div style="font-size:64px; margin:6px 0;">${akt.tier}</div>
        <h2>${akt.name}</h2>
        <p style="font-size:16px; color:#334155; margin:6px 0 12px;">${akt.text}</p>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Welches Notenzeichen braucht das Orchester für dieses Tier?"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_2('legato')">🌊 Grosser Bogen (legato)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_2('staccato')">🦘 Kleiner Punkt (staccato)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_2('tenuto')">🛤️ Waagrechter Strich (tenuto)</button>
        </div>
      </div>`;
  };
  window.checkKap19_2 = (wahl) => {
    if (wahl === tiere[idx].richtig) {
      spieleArtikulationsMelodie(wahl, idx);
      idx++;
      render("Perfekt! Hör, wie das Tier klingt! ✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Überleg nochmal: Hüpft, gleitet oder stapft dieses Tier? ❌");
    }
  };
  render();
}

// 19.3 Der Echo-Papagei: Hören & Nachmachen!
function starteKap19HoerTrio() {
  const runden = Array.of("legato", "staccato", "tenuto", "staccato", "legato", "tenuto");
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= runden.length) { abschliessenSpiel("kap19_3", 150, "Papageien-Flüsterer:in! 🦜🎶", "Dein Gehör hat jedes einzelne Echo von Koko perfekt erkannt!"); return; }
    const ziel = runden[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>19.3 Echo-Papagei Koko</span><span>Echo ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:56px; margin:4px 0;">🦜</div>
        <h2>Koko pfeift vor – mach es ihm nach!</h2>
        <button type="button" class="btn-primary" style="background:#2563eb; margin:10px auto; font-size:18px;" onclick="spieleArtikulationsMelodie('${ziel}', ${idx})">🔊 Koko nochmals hören</button>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Wie hat Koko gesungen? Tippe auf sein Echo!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:12px;">
          <button type="button" class="answer-btn" style="font-size:16px; text-align:center;" onclick="checkKap19_3('legato')">🌊 legato</button>
          <button type="button" class="answer-btn" style="font-size:16px; text-align:center;" onclick="checkKap19_3('staccato')">🦘 staccato</button>
          <button type="button" class="answer-btn" style="font-size:16px; text-align:center;" onclick="checkKap19_3('tenuto')">🛤️ tenuto</button>
        </div>
      </div>`;
    setTimeout(() => spieleArtikulationsMelodie(ziel, idx), 250);
  };
  window.checkKap19_3 = (wahl) => {
    if (wahl === runden[idx]) { idx++; render("Koko klatscht begeistert mit den Flügeln! ✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Koko legt den Kopf schief – hör nochmal genau hin! ❌"); }
  };
  render();
}

// 19.4 Blitz-Detektiv mit Kombo-Feuer
function starteKap19Notenbild() {
  const karten = Array.of("staccato", "legato", "tenuto", "legato", "staccato", "tenuto", "staccato", "legato");
  let idx = 0; let kombo = 0;

  const render = (fb = "") => {
    if (idx >= karten.length) { abschliessenSpiel("kap19_4", 150, "Blitz-Detektiv:in! ⚡🔍", "Du liest Artikulationszeichen blitzschnell im Notenbild!"); return; }
    const feuer = kombo >= 2 ? `🔥 ${kombo}x Kombo!` : "Serien-Modus";
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>19.4 Blitz-Detektiv</span><span>${feuer} · ${idx + 1}/${karten.length}</span></div>
        <div id="kap19-detektiv-noten" style="margin:8px 0;"></div>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Blitz-Check: Welches Zeichen siehst du?"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:12px;">
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_4('legato')">🌊 legato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_4('staccato')">🦘 staccato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_4('tenuto')">🛤️ tenuto</button>
        </div>
      </div>`;
    zeichneKap19Noten("kap19-detektiv-noten", karten[idx], idx);
  };
  window.checkKap19_4 = (wahl) => {
    if (wahl === karten[idx]) {
      kombo++;
      spieleArtikulationsMelodie(wahl, idx);
      idx++;
      render(kombo >= 3 ? `Unglaublich! ${kombo}x Kombo! 🔥✅` : "Volltreffer! ✅");
    } else {
      kombo = 0;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Kombo unterbrochen – schau auf Bogen, Punkt oder Strich! ❌");
    }
  };
  render();
}

// 19.5 Live-Dirigent: Steuere das Orchester durch 5 Szenen!
function starteKap19Dirigent() {
  const szenen = Array.of(
    { film: "🌅 Szene 1: Sonnenaufgang über dem See", auftrag: "Lass das Orchester weich wie Wasserwellen spielen!", ziel: "legato" },
    { film: "⛈️ Szene 2: Regentropfen tanzen auf dem Dach", auftrag: "Wechsle sofort zu kurzen, hüpfenden Tropfen!", ziel: "staccato" },
    { film: "🏰 Szene 3: Grosses Königsfest", auftrag: "Jetzt feierlich, breit und majestätisch!", ziel: "tenuto" },
    { film: "🐿️ Szene 4: Ein Eichhörnchen flitzt durch die Äste", auftrag: "Ganz flink und hüpfend!", ziel: "staccato" },
    { film: "🌙 Szene 5: Schlaflied unterm Sternenhimmel", auftrag: "Sanft verbunden bis zum Schluss!", ziel: "legato" }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= szenen.length) { abschliessenSpiel("kap19_5", 170, "Chef-Dirigent:in! 🪄👏", "Das Publikum tobt! Du hast das Orchester meisterhaft durch alle Szenen geführt!"); return; }
    const akt = szenen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>19.5 Live-Dirigent:in</span><span>Akt ${idx + 1} / ${szenen.length}</span></div>
        <div style="background:#0f172a; color:#f8fafc; border-radius:16px; padding:16px; margin:8px 0;">
          <div style="font-size:20px; font-weight:900; margin-bottom:6px;">${akt.film}</div>
          <div style="font-size:15px; color:#cbd5e1;">${akt.auftrag}</div>
        </div>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Schwing deinen Taktstock und gib dem Orchester den Einsatz:"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('legato')">🪄 Einsatz: legato (weich fliessend)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('staccato')">🪄 Einsatz: staccato (kurz hüpfend)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('tenuto')">🪄 Einsatz: tenuto (breit &amp; feierlich)</button>
        </div>
      </div>`;
  };
  window.checkKap19_5 = (wahl) => {
    if (wahl === szenen[idx].ziel) { spieleArtikulationsMelodie(wahl, idx); idx++; render("Das Orchester spielt genau nach deinem Wunsch! 👏✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Das passt noch nicht ganz zur Szene – versuch einen anderen Einsatz! ❌"); }
  };
  render();
}

// 19.6 Das grosse Konzert-Finale (mit 3 Herzen!)
function starteKap19Mix() {
  const fragen = Array.of(
    { typ: "hoeren", art: "staccato", frage: "Konzert-Check 1: Wie spielt der Pianist diese Stelle?", richtig: "staccato" },
    { typ: "bild", art: "tenuto", frage: "Konzert-Check 2: Welcher Strich steht hier am Notenkopf?", richtig: "tenuto" },
    { typ: "tier", bild: "🦢", frage: "Konzert-Check 3: Welches Zeichen braucht der gleitende Schwan?", richtig: "legato" },
    { typ: "hoeren", art: "legato", frage: "Konzert-Check 4: Hör genau hin – welche Spielweise ist das?", richtig: "legato" },
    { typ: "bild", art: "staccato", frage: "Konzert-Check 5: Was bedeuten diese Punkte unter den Noten?", richtig: "staccato" },
    { typ: "hoeren", art: "tenuto", frage: "Zugabe! Welche Spielweise beendet das Konzert?", richtig: "tenuto" }
  );
  let idx = 0; let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) { document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Knapp am Gold-Pokal vorbei!</h2><p class="quiz-hint">Alle 3 Herzen verbraucht – starte gleich die nächste Vorstellung!</p><button type="button" class="btn-primary" onclick="starteKap19Mix()">Konzert neu starten</button></div>`; return; }
    if (idx >= fragen.length) { abschliessenSpiel("kap19_6", 200, "Artikulations-Superstar! 🏆🎭", "Standing Ovations! Du beherrschst legato, staccato und tenuto mit Ohren, Augen und Fingern!"); return; }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const visuell = akt.typ === "bild" ? `<div id="kap19-finale-noten" style="margin:8px 0;"></div>` : akt.typ === "hoeren" ? `<button type="button" class="btn-primary" style="background:#2563eb; margin:10px auto; font-size:18px;" onclick="spieleArtikulationsMelodie('${akt.art}', ${idx})">🔊 Stelle anhören</button>` : `<div style="font-size:58px; margin:8px 0;">${akt.bild}</div>`;

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${visuell}
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Zeig dem Publikum dein Können!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:12px;">
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('legato')">🌊 legato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('staccato')">🦘 staccato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('tenuto')">🛤️ tenuto</button>
        </div>
      </div>`;
    if (akt.typ === "bild") zeichneKap19Noten("kap19-finale-noten", akt.art, idx);
    if (akt.typ === "hoeren") setTimeout(() => spieleArtikulationsMelodie(akt.art, idx), 250);
  };
  window.checkKap19_6 = (wahl) => {
    if (wahl === fragen[idx].richtig) { idx++; render("Applaus! 👏✅"); }
    else { leben--; if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Daneben! (-1 Herz) ❌"); }
  };
  render();
}

// 19.5 Live-Dirigent: Steuere das Orchester durch 5 Szenen!
function starteKap19Dirigent() {
  const szenen = Array.of(
    { film: "🌅 Szene 1: Sonnenaufgang über dem See", auftrag: "Lass das Orchester weich wie Wasserwellen spielen!", ziel: "legato" },
    { film: "⛈️ Szene 2: Regentropfen tanzen auf dem Dach", auftrag: "Wechsle sofort zu kurzen, hüpfenden Tropfen!", ziel: "staccato" },
    { film: "🏰 Szene 3: Grosses Königsfest", auftrag: "Jetzt feierlich, breit und majestätisch!", ziel: "tenuto" },
    { film: "🐿️ Szene 4: Ein Eichhörnchen flitzt durch die Äste", auftrag: "Ganz flink und hüpfend!", ziel: "staccato" },
    { film: "🌙 Szene 5: Schlaflied unterm Sternenhimmel", auftrag: "Sanft verbunden bis zum Schluss!", ziel: "legato" }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= szenen.length) { abschliessenSpiel("kap19_5", 170, "Chef-Dirigent:in! 🪄👏", "Das Publikum tobt! Du hast das Orchester meisterhaft durch alle Szenen geführt!"); return; }
    const akt = szenen[idx];
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>19.5 Live-Dirigent:in</span><span>Akt ${idx + 1} / ${szenen.length}</span></div>
        <div style="background:#0f172a; color:#f8fafc; border-radius:16px; padding:16px; margin:8px 0;">
          <div style="font-size:20px; font-weight:900; margin-bottom:6px;">${akt.film}</div>
          <div style="font-size:15px; color:#cbd5e1;">${akt.auftrag}</div>
        </div>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Schwing deinen Taktstock und gib dem Orchester den Einsatz:"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:10px;">
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('legato')">🪄 Einsatz: legato (weich fliessend)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('staccato')">🪄 Einsatz: staccato (kurz hüpfend)</button>
          <button type="button" class="answer-btn" style="font-size:17px;" onclick="checkKap19_5('tenuto')">🪄 Einsatz: tenuto (breit &amp; feierlich)</button>
        </div>
      </div>`;
  };
  window.checkKap19_5 = (wahl) => {
    if (wahl === szenen[idx].ziel) { spieleArtikulationsMelodie(wahl, idx); idx++; render("Das Orchester spielt genau nach deinem Wunsch! 👏✅"); }
    else { if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Das passt noch nicht ganz zur Szene – versuch einen anderen Einsatz! ❌"); }
  };
  render();
}

// 19.6 Das grosse Konzert-Finale (mit 3 Herzen!)
function starteKap19Mix() {
  const fragen = Array.of(
    { typ: "hoeren", art: "staccato", frage: "Konzert-Check 1: Wie spielt der Pianist diese Stelle?", richtig: "staccato" },
    { typ: "bild", art: "tenuto", frage: "Konzert-Check 2: Welcher Strich steht hier am Notenkopf?", richtig: "tenuto" },
    { typ: "tier", bild: "🦢", frage: "Konzert-Check 3: Welches Zeichen braucht der gleitende Schwan?", richtig: "legato" },
    { typ: "hoeren", art: "legato", frage: "Konzert-Check 4: Hör genau hin – welche Spielweise ist das?", richtig: "legato" },
    { typ: "bild", art: "staccato", frage: "Konzert-Check 5: Was bedeuten diese Punkte unter den Noten?", richtig: "staccato" },
    { typ: "hoeren", art: "tenuto", frage: "Zugabe! Welche Spielweise beendet das Konzert?", richtig: "tenuto" }
  );
  let idx = 0; let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) { document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔</div><h2>Knapp am Gold-Pokal vorbei!</h2><p class="quiz-hint">Alle 3 Herzen verbraucht – starte gleich die nächste Vorstellung!</p><button type="button" class="btn-primary" onclick="starteKap19Mix()">Konzert neu starten</button></div>`; return; }
    if (idx >= fragen.length) { abschliessenSpiel("kap19_6", 200, "Artikulations-Superstar! 🏆🎭", "Standing Ovations! Du beherrschst legato, staccato und tenuto mit Ohren, Augen und Fingern!"); return; }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const visuell = akt.typ === "bild" ? `<div id="kap19-finale-noten" style="margin:8px 0;"></div>` : akt.typ === "hoeren" ? `<button type="button" class="btn-primary" style="background:#2563eb; margin:10px auto; font-size:18px;" onclick="spieleArtikulationsMelodie('${akt.art}', ${idx})">🔊 Stelle anhören</button>` : `<div style="font-size:58px; margin:8px 0;">${akt.bild}</div>`;

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Finale ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${visuell}
        <h2>${akt.frage}</h2>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Zeig dem Publikum dein Können!"}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:12px;">
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('legato')">🌊 legato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('staccato')">🦘 staccato</button>
          <button type="button" class="answer-btn" style="font-size:17px; text-align:center;" onclick="checkKap19_6('tenuto')">🛤️ tenuto</button>
        </div>
      </div>`;
    if (akt.typ === "bild") zeichneKap19Noten("kap19-finale-noten", akt.art, idx);
    if (akt.typ === "hoeren") setTimeout(() => spieleArtikulationsMelodie(akt.art, idx), 250);
  };
  window.checkKap19_6 = (wahl) => {
    if (wahl === fragen[idx].richtig) { idx++; render("Applaus! 👏✅"); }
    else { leben--; if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch(); render("Daneben! (-1 Herz) ❌"); }
  };
  render();
}
