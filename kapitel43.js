// =========================================================
// KAPITEL 43: Achtel-Gruppen in echter Notation (3+3+2 & 1+2+2+3)
// =========================================================

// Zeichnet einen 4/4-Takt mit echten gebalkten Achtelgruppen (z. B. [3, 3, 2] oder)
function baueKap43AchtelNotationSVG(gruppen, beschriftung = "") {
  const breite = 560;
  const hoehe = 148;
  let svg = `<svg viewBox="0 0 ${breite} ${hoehe}" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;">`;
  svg += `<line x1="20" y1="78" x2="${breite - 20}" y2="78" stroke="#94a3b8" stroke-width="2" />`;
  svg += `<text x="44" y="68" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle">4</text>`;
  svg += `<text x="44" y="94" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle">4</text>`;

  const startX = 95;
  const nutzBreite = breite - startX - 45;
  let achtelIdx = 0;

  gruppen.forEach((g) => {
    const xStart = startX + (achtelIdx / 8) * nutzBreite + 16;
    const xEnde = startX + ((achtelIdx + g - 1) / 8) * nutzBreite + 16;
    const f = "#1e293b";

    for (let i = 0; i < g; i++) {
      const x = startX + ((achtelIdx + i) / 8) * nutzBreite + 16;
      const istAkzent = i === 0;
      const kopfFarbe = istAkzent ? "#db2777" : f;
      svg += `<ellipse cx="${x}" cy="78" rx="9.5" ry="7.2" transform="rotate(-15 ${x} 78)" fill="${kopfFarbe}"/>`;
      svg += `<line x1="${x + 8}" y1="78" x2="${x + 8}" y2="32" stroke="${kopfFarbe}" stroke-width="2.8"/>`;
      if (istAkzent) {
        svg += `<path d="M ${x - 6} 18 L ${x + 6} 22 L ${x - 6} 26" fill="none" stroke="#db2777" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }

    if (g > 1) {
      svg += `<line x1="${xStart + 7}" y1="32" x2="${xEnde + 9.5}" y2="32" stroke="#1e293b" stroke-width="6.5" stroke-linecap="butt"/>`;
    } else {
      // Einzelnes Achtel mit Fähnchen
      svg += `<path d="M ${xStart + 8} 32 C ${xStart + 20} 38 ${xStart + 21} 49 ${xStart + 14} 56" fill="none" stroke="#db2777" stroke-width="3.2" stroke-linecap="round"/>`;
    }

    if (beschriftung) {
      const mitteX = (xStart + xEnde) / 2;
      svg += `<text x="${mitteX}" y="124" font-size="14" font-weight="800" fill="#db2777" text-anchor="middle">${g}</text>`;
    }

    achtelIdx += g;
  });

  svg += `<line x1="${breite - 22}" y1="48" x2="${breite - 22}" y2="108" stroke="#0f172a" stroke-width="3" />`;
  return `${svg}</svg>`;
}

// Spielt die Achtel-Gruppen mit Betonung auf jedem Gruppen-Anfang vor
function spieleKap43Muster(gruppen, tempoMs = 420) {
  if (typeof klavierAudio === "undefined" || !klavierAudio.spieleMidi) return;
  let pos = 0;
  gruppen.forEach((g) => {
    for (let i = 0; i < g; i++) {
      const schlagPos = pos + i;
      const istAkzent = i === 0;
      setTimeout(() => {
        klavierAudio.spieleMidi(istAkzent ? 76 : 64, 0.22, istAkzent ? 0.95 : 0.42);
      }, schlagPos * tempoMs);
    }
    pos += g;
  });
}
const KAP43_INTROS = {
  1: {
    titel: "43.1 Balken-Detektiv: Achtel-Gruppen in echter Notation lesen",
    icon: "🎼",
    farbe: "#db2777",
    text: "In echter Notenschrift zeigen dir die <b>Querbalken</b> oben sofort, wie die 8 Achtel eines 4/4-Takts gebündelt sind: Sind 3 Notenköpfe unter einem Balken verbunden, bilden sie eine <b>3er-Gruppe</b> – steht ein Achtel allein, trägt es ein <b>geschwungenes Fähnchen</b>!",
    merksatz: "💡 <b>Balken-Blick:</b> Pink markiert ist immer der <b>betonte erste Schlag</b> jeder Balkengruppe (z. B. <b>3 + 3 + 2</b> = 8 Achtel)!",
    gruppen: Array.of(3, 3, 2),
    klangText: "🔊 Notation 3 + 3 + 2 anhören"
  },
  2: {
    titel: "43.2 Noten-Zuordnung: Gehörten Groove im Notenbild wiedererkennen",
    icon: "👂",
    farbe: "#9333ea",
    text: "Jetzt verbindest du Ohr und Auge! Hör auf die <b>lauten Anfangsschläge</b> und vergleiche, ob vorne ein einzelnes kurzes Achtel mit Fähnchen (<b>1 + 2 + 2 + 3</b>) oder direkt ein breiter 3er-Balken (<b>3 + 3 + 2</b>) erklingt.",
    merksatz: "💡 <b>Ohr-Auge-Check:</b> Kurzer Auftakt vorne = einzelnes Fähnchen (<b>1</b>) • Langer Schwung = 3er-Balken (<b>3</b>)!",
    gruppen: Array.of(1, 2, 2, 3),
    klangText: "🔊 Notation 1 + 2 + 2 + 3 anhören"
  },
  3: {
    titel: "43.3 Live-Tap 1: 3 + 3 + 2 Balken-Anfänge im Takt tippen",
    icon: "🔥",
    farbe: "#ec4899",
    text: "Gleich wandern die gebalkten Notengruppen von rechts nach links in die Zielzone! Wichtig: Du tippst (oder drückst die <b>Leertaste</b>) <b>NUR auf den pinken ersten Ton</b> jeder Balkengruppe – bei <b>3 + 3 + 2</b> also genau 3-mal pro Takt!",
    merksatz: "💡 <b>Sprech-Hilfe:</b> Sprich mit: <b>«TA-ka-ta | TA-ka-ta | TA-ka»</b> und tippe nur auf jedes pinke <b>TA</b>!",
    gruppen: Array.of(3, 3, 2),
    klangText: "🔊 3 + 3 + 2 Groove vorhören"
  },
  4: {
    titel: "43.4 Live-Tap 2: 1 + 2 + 2 + 3 Balken-Anfänge tippen",
    icon: "⚡",
    farbe: "#0284c7",
    text: "Jetzt kommt das einzelne Achtel mit Fähnchen ganz vorne! Tippe auf das <b>einzelne pinke Achtel (1)</b> und danach jeweils auf den pinken Start-Ton der nächsten drei Balkengruppen (<b>1 · 1-2 · 1-2 · 1-2-3</b>).",
    merksatz: "💡 <b>Achtung Start:</b> Direkt nach dem ersten Tap folgt sofort der Anfang des ersten 2er-Balkens (<b>1 · 1-2</b>)!",
    gruppen: Array.of(1, 2, 2, 3),
    klangText: "🔊 1 + 2 + 2 + 3 Groove vorhören"
  },
  5: {
    titel: "43.5 Live-Tap 3: 3 + 2 + 1 + 2 & grosser Groove-Mix",
    icon: "🐉",
    farbe: "#d97706",
    text: "Die Drachen-Rhythmus-Challenge! Hier wandert das einzelne Achtel mit Fähnchen an die <b>3. Stelle</b> (<b>3 + 2 + 1 + 2</b>) – und in der Finalrunde wechseln sich alle drei Grooves im Takt ab!",
    merksatz: "💡 <b>Blick nach vorn:</b> Schau immer eine Gruppe voraus auf die pinken Notenköpfe und die Zahlen darunter!",
    gruppen: Array.of(3, 2, 1, 2),
    klangText: "🔊 3 + 2 + 1 + 2 Groove vorhören"
  },
  6: {
    titel: "43.6 Achtel-Notations-Meisterprüfung (3 Herzen)",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Bestehe alle 8 Prüfungsfragen zur <b>Achtel-Notation (Balken, Fähnchen & Gruppen-Summen)</b> mit deinen <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Prüfungs-Tipp:</b> Im 4/4-Takt ergeben alle Balken- und Fähnchen-Gruppen zusammen immer <b>8 Achtel</b>!",
    gruppen: Array.of(2, 3, 3),
    klangText: "🔊 Notation 2 + 3 + 3 anhören"
  }
};

function zeigeKap43Intro(nr, startFn) {
  const info = KAP43_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(43)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        ${baueKap43AchtelNotationSVG(info.gruppen, true)}
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap43-intro-sound">${info.klangText}</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#fdf2f8; border:2px solid #fbcfe8; border-radius:14px; padding:12px 16px; font-size:14px; color:#831843; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap43-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  document.getElementById("btn-kap43-intro-sound").onclick = () => spieleKap43Muster(info.gruppen);
  document.getElementById("btn-kap43-intro-start").onclick = () => startFn();
}

// 43.1 Balken-Detektiv: Achtel-Gruppen im Notenbild erkennen – 8 Übungen
function starteKap43Balken(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(1, () => starteKap43Balken(true)); return; }
  const aufgaben = Array.of(
    {
      gruppen: Array.of(3, 3, 2),
      frage: "Notenbild 1: Schau auf die Querbalken oben! Wie sind die 8 Achtel hier verbunden?",
      opt: Array.of("3 + 3 + 2", "2 + 2 + 2 + 2", "1 + 2 + 2 + 3", "4 + 4"),
      richtig: 0
    },
    {
      gruppen: Array.of(1, 2, 2, 3),
      frage: "Notenbild 2: Vorne steht ein einzelnes Achtel mit Fähnchen, danach kommen 2er- und 3er-Balken!",
      opt: Array.of("3 + 3 + 2", "1 + 2 + 2 + 3", "2 + 3 + 3", "3 + 2 + 1 + 2"),
      richtig: 1
    },
    {
      gruppen: Array.of(3, 2, 1, 2),
      frage: "Notenbild 3: Zähle genau die Köpfe unter jedem Balken (plus das einzelne Fähnchen)!",
      opt: Array.of("1 + 2 + 2 + 3", "2 + 2 + 2 + 2", "3 + 2 + 1 + 2", "3 + 3 + 2"),
      richtig: 2
    },
    {
      gruppen: Array.of(2, 3, 3),
      frage: "Notenbild 4: Welches Muster bilden diese drei Balken-Gruppen?",
      opt: Array.of("3 + 3 + 2", "1 + 2 + 2 + 3", "3 + 2 + 1 + 2", "2 + 3 + 3"),
      richtig: 3
    },
    {
      gruppen: Array.of(2, 2, 2, 2),
      frage: "Notenbild 5: Hier sind immer 2 Achtel zusammengebalkt (gerader Standard-4/4-Takt)!",
      opt: Array.of("2 + 2 + 2 + 2", "3 + 3 + 2", "1 + 2 + 2 + 3", "2 + 3 + 3"),
      richtig: 0
    },
    {
      gruppen: Array.of(3, 3, 2),
      frage: "Notenbild 6: Woran erkennst du im Notenbild sofort eine 3er-Achtelgruppe?",
      opt: Array.of(
        "An einem einzelnen Fähnchen",
        "An einem gemeinsamen Querbalken über 3 Achtelköpfen",
        "An zwei Querbalken wie bei Sechzehnteln",
        "An einem weissen Notenkopf"
      ),
      richtig: 1
    },
    {
      gruppen: Array.of(1, 2, 2, 3),
      frage: "Notenbild 7: Wie erkennt man in der Notation ein einzelnes Achtel (die «1» in 1 + 2 + 2 + 3)?",
      opt: Array.of(
        "Es hat gar keinen Hals",
        "Es hat zwei Querbalken",
        "Es steht allein mit einem geschwungenen Fähnchen am Hals",
        "Es liegt unter der Linie"
      ),
      richtig: 2
    },
    {
      gruppen: Array.of(3, 2, 1, 2),
      frage: "Notenbild 8: Wie viele Achtelnoten hat dieses Notenbild insgesamt (3 + 2 + 1 + 2)?",
      opt: Array.of("6 Achtel", "7 Achtel", "9 Achtel", "8 Achtel (ein voller 4/4-Takt)"),
      richtig: 3
    }
  );
  let idx = 0;

  const render = (fb = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap43_1", 140, "Balken-Detektiv-Ass! 🎼🐉", "8 von 8! Du liest alle Achtel-Balkengruppen im Notenbild auf einen Blick!");
      return;
    }
    const akt = aufgaben[idx];
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap43_1(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>43.1 Balken-Detektiv</span><span>Notenbild ${idx + 1} / ${aufgaben.length}</span></div>
        ${baueKap43AchtelNotationSVG(akt.gruppen)}
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap43Muster(Array.of(${akt.gruppen.join(",")}))">🔊 Rhythmus anhören</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || "Zähle die Notenköpfe unter jedem Balken (pink = betonter Gruppen-Start)!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap43_1 = (optIdx) => {
    const akt = aufgaben[idx];
    if (optIdx === akt.richtig) {
      spieleKap43Muster(akt.gruppen);
      idx++;
      render("Balken-Treffer! 🎼✅");
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Zähle die schwarzen Köpfe pro Balken-Gruppe! ❌");
    }
  };
  render();
}
// 43.2 Noten-Zuordnung: Welches Notenbild gehört zum Groove? – 8 Übungen
function starteKap43Zuordnung(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(2, () => starteKap43Zuordnung(true)); return; }
  const runden = Array.of(
    {
      ziel: Array.of(3, 3, 2),
      bildA: Array.of(3, 3, 2),
      bildB: Array.of(2, 2, 2, 2),
      richtig: 0,
      hinweis: "Hör auf den Tanz-Groove: 1-2-3 · 1-2-3 · 1-2!"
    },
    {
      ziel: Array.of(1, 2, 2, 3),
      bildA: Array.of(3, 3, 2),
      bildB: Array.of(1, 2, 2, 3),
      richtig: 1,
      hinweis: "Vorne ein kurzer Auftakt-Schlag (1), dann 1-2 · 1-2 · 1-2-3!"
    },
    {
      ziel: Array.of(3, 2, 1, 2),
      bildA: Array.of(3, 2, 1, 2),
      bildB: Array.of(1, 2, 2, 3),
      richtig: 0,
      hinweis: "Startet mit einer 3er-Gruppe (1-2-3), dann 1-2 · 1 · 1-2!"
    },
    {
      ziel: Array.of(2, 3, 3),
      bildA: Array.of(3, 3, 2),
      bildB: Array.of(2, 3, 3),
      richtig: 1,
      hinweis: "Erst kurz (1-2), dann zweimal lang (1-2-3 · 1-2-3)!"
    },
    {
      ziel: Array.of(2, 2, 2, 2),
      bildA: Array.of(2, 2, 2, 2),
      bildB: Array.of(3, 2, 1, 2),
      richtig: 0,
      hinweis: "Ganz gleichmässige 2er-Paare wie ein ruhiger Marsch!"
    },
    {
      ziel: Array.of(1, 2, 2, 3),
      bildA: Array.of(2, 3, 3),
      bildB: Array.of(1, 2, 2, 3),
      richtig: 1,
      hinweis: "Schau nach dem einzelnen Fähnchen ganz links!"
    },
    {
      ziel: Array.of(3, 3, 2),
      bildA: Array.of(3, 3, 2),
      bildB: Array.of(3, 2, 1, 2),
      richtig: 0,
      hinweis: "Zwei 3er-Balken vorne und ein 2er-Balken hinten!"
    },
    {
      ziel: Array.of(3, 2, 1, 2),
      bildA: Array.of(2, 2, 2, 2),
      bildB: Array.of(3, 2, 1, 2),
      richtig: 1,
      hinweis: "Hör genau hin: 1-2-3 · 1-2 · 1 · 1-2!"
    }
  );
  let idx = 0;

  const spieleAkt = () => spieleKap43Muster(runden[idx].ziel, 420);

  const render = (fb = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap43_2", 150, "Noten-Zuordnungs-Profi! 👂🎼", "8 von 8! Du verbindest gehörte Achtel-Grooves sofort mit dem richtigen Notenbild!");
      return;
    }
    const akt = runden[idx];

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>43.2 Noten-Zuordnung</span><span>Runde ${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:38px; margin:2px 0;">👂🎼</div>
        <h2>Welches Notenbild gehört zum gehörten Groove?</h2>
        <button type="button" class="btn-primary" style="margin:6px 0; background:#db2777;" onclick="hoereKap43_2()">🔊 Groove nochmal abspielen</button>
        <p class="quiz-hint" style="font-weight:700; min-height:24px;">${fb || akt.hinweis}</p>
        <div style="display:grid; grid-template-columns:1fr; gap:12px; margin-top:10px;">
          <button type="button" class="answer-btn" style="padding:10px; text-align:center;" onclick="checkKap43_2(0)">
            <div style="font-weight:900; color:#db2777; margin-bottom:2px;">Notenbild A anklicken</div>
            ${baueKap43AchtelNotationSVG(akt.bildA)}
          </button>
          <button type="button" class="answer-btn" style="padding:10px; text-align:center;" onclick="checkKap43_2(1)">
            <div style="font-weight:900; color:#db2777; margin-bottom:2px;">Notenbild B anklicken</div>
            ${baueKap43AchtelNotationSVG(akt.bildB)}
          </button>
        </div>
      </div>`;
  };

  window.hoereKap43_2 = spieleAkt;

  window.checkKap43_2 = (wahl) => {
    if (wahl === runden[idx].richtig) {
      idx++;
      render("Perfekt zugeordnet! 👂✅");
      if (idx < runden.length) setTimeout(spieleAkt, 450);
    } else {
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Hör nochmal auf die pink betonten Anfänge der Balkengruppen! ❌");
    }
  };

  render();
  setTimeout(spieleAkt, 250);
}
// Live-Tap-Engine: Man tappt NUR den pinken Anfang jeder Balkengruppe (z.B. 3 + 3 + 2 = 3 Taps pro Takt!)
function starteKap43SongTrackEngine(cfg) {
  let songIdx = 0, animId = null, aktiv = false, startZeit = 0, gruppenListe = Array.of(), gedrueckt = false;
  let audioTimeouts = Array.of();
  const pxProBeat = 115, zielX = 85;

  const stopSong = () => {
    aktiv = false; gedrueckt = false;
    audioTimeouts.forEach((id) => clearTimeout(id));
    audioTimeouts = Array.of();
    if (typeof klavierAudio !== "undefined" && klavierAudio.stopAlle) klavierAudio.stopAlle();
    if (animId) cancelAnimationFrame(animId);
  };


  const starteSong = () => {
    stopSong();
    const song = cfg.songs.at(songIdx);
    const beatMs = 60000 / (song.bpm || 82);
    const vorlauf = 4;
    let beat = vorlauf;
    gruppenListe = Array.of();

    song.takte.forEach((gruppen, taktIdx) => {
      gruppen.forEach((g, gIdx) => {
        gruppenListe.push({
          gLen: g,
          d: g * 0.5,
          beat,
          neuerTakt: gIdx === 0 && taktIdx > 0,
          status: "offen",
          gehalten: 0
        });
        beat += g * 0.5;
      });
    });

    const gesamtBeats = beat + 1;
    for (let b = 0; b < vorlauf; b++) {
      setTimeout(() => {
        if (!aktiv || !document.getElementById(cfg.svgId)) return;
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(b === 0 ? 84 : 79, 0.14, 0.45);
        const msgEl = document.getElementById(cfg.msgId);
        if (msgEl) msgEl.textContent = `🥁 Einzählen (4/4-Takt): ${b + 1} ...`;
      }, b * beatMs);
    }
    gruppenListe.forEach((gr) => {
      setTimeout(() => {
        if (!aktiv || !document.getElementById(cfg.svgId)) return;
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
          klavierAudio.spieleMidi(48, 0.35, 0.45);
          klavierAudio.spieleMidi(67, 0.25, 0.35);
        }
        const msgEl = document.getElementById(cfg.msgId);
        if (msgEl && !gedrueckt) msgEl.textContent = "🔥 Tippe NUR auf den pinken Anfang jeder Balken-Gruppe!";
      }, gr.beat * beatMs);
    });

    const gesamtAchtel = Math.round((gesamtBeats - vorlauf) * 2);
    for (let a = 0; a < gesamtAchtel; a++) {
      const aBeat = vorlauf + a * 0.5;
      setTimeout(() => {
        if (!aktiv || !document.getElementById(cfg.svgId)) return;
        if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) {
          const istViertel = a % 2 === 0;
          klavierAudio.spieleMidi(istViertel ? 72 : 84, 0.08, istViertel ? 0.34 : 0.22);
        }
      }, aBeat * beatMs);
    }


    startZeit = performance.now();
    aktiv = true;

    const loop = (jetzt) => {
      if (!aktiv || !document.getElementById(cfg.svgId)) { stopSong(); return; }
      const aktBeat = (jetzt - startZeit) / beatMs;
      const msgEl = document.getElementById(cfg.msgId);

      let svg = `<line x1="20" y1="74" x2="540" y2="74" stroke="#cbd5e1" stroke-width="3"/>`;
      svg += `<rect x="${zielX - 24}" y="14" width="48" height="106" rx="14" fill="${gedrueckt ? "#bbf7d0" : cfg.zoneFill}" stroke="${cfg.zoneStroke}" stroke-width="3.2"/>`;

      gruppenListe.forEach((gr) => {
        const x = zielX + (gr.beat - aktBeat) * pxProBeat;
        const gruppeBreite = gr.d * pxProBeat;
        if (gr.status === "offen" && aktBeat - gr.beat > 0.45) gr.status = "verpasst";
        if (x + gruppeBreite < -40 || x > 580) return;

        if (gr.neuerTakt) svg += `<line x1="${x - 16}" y1="22" x2="${x - 16}" y2="108" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 3"/>`;

        const f = gr.status === "ok" ? "#16a34a" : gr.status === "verpasst" ? "#ef4444" : "#1e293b";
        const startFarbe = gr.status === "ok" ? "#16a34a" : gr.status === "verpasst" ? "#ef4444" : "#db2777";
        const schrittPx = pxProBeat * 0.5;
        const xLetzter = x + (gr.gLen - 1) * schrittPx;

        // Balken oder Fähnchen der Gruppe zeichnen
        if (gr.gLen > 1) svg += `<line x1="${x + 7}" y1="26" x2="${xLetzter + 9.5}" y2="26" stroke="${f}" stroke-width="6.5"/>`;
        else svg += `<path d="M ${x + 8} 26 C ${x + 20} 32 ${x + 21} 43 ${x + 14} 50" fill="none" stroke="${startFarbe}" stroke-width="3.2" stroke-linecap="round"/>`;

        for (let i = 0; i < gr.gLen; i++) {
          const nx = x + i * schrittPx;
          const kf = i === 0 ? startFarbe : f;
          svg += `<ellipse cx="${nx}" cy="74" rx="9" ry="6.8" transform="rotate(-15 ${nx} 74)" fill="${kf}"/>`;
          svg += `<line x1="${nx + 8}" y1="74" x2="${nx + 8}" y2="26" stroke="${kf}" stroke-width="2.6"/>`;
        }
        svg += `<text x="${(x + xLetzter) / 2}" y="114" font-size="14" font-weight="900" fill="${startFarbe}" text-anchor="middle">${gr.gLen}</text>`;
      });

      const el = document.getElementById(cfg.svgId);
      if (el) el.innerHTML = svg;

      if (aktBeat >= gesamtBeats) {
        stopSong();
        const verpasst = gruppenListe.filter((gr) => gr.status === "verpasst").length;
        if (verpasst <= 1) {
          songIdx++;
          if (songIdx >= cfg.songs.length) { window.onkeydown = null; cfg.onFertig(); }
          else renderUI(`Klasse! Runde ${songIdx}/${cfg.songs.length} geschafft – weiter geht's! ✅`);
        } else {
          if (msgEl) msgEl.textContent = "Fast! Tippe immer genau auf den pinken Gruppen-Anfang – neuer Versuch!";
          setTimeout(starteSong, 950);
        }
        return;
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
  };

  const renderUI = (msg = "") => {
    const song = cfg.songs.at(songIdx);
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${song.titel}</span><span>Runde ${songIdx + 1} / ${cfg.songs.length}</span></div>
        <svg id="${cfg.svgId}" viewBox="0 0 560 132" style="width:100%; max-width:520px; height:auto; background:#fff; border:1.5px solid #e2e8f0; border-radius:14px; display:block; margin:8px auto;"></svg>
        <p id="${cfg.msgId}" class="quiz-hint" style="font-weight:700;">${msg || "🥁 Tippe NUR auf den pinken Start-Ton jeder Gruppe!"}</p>
        <button id="${cfg.padId}" onpointerdown="${cfg.tapFnName}Down()" onpointerup="${cfg.tapFnName}Up()"
          style="width:100%; max-width:350px; height:114px; margin-top:8px; border-radius:22px; border:3px solid ${cfg.btnBorder}; background:${cfg.btnBg}; color:#fff; font-size:22px; font-weight:900; box-shadow:0 6px 0 ${cfg.btnShadow}; cursor:pointer; touch-action:none; user-select:none;">
          🥁 GRUPPEN-ANFANG TIPPEN!
        </button>
      </div>`;
    starteSong();
  };

  window[cfg.tapFnName + "Down"] = () => {
    if (gedrueckt) return;
    gedrueckt = true;
    const pad = document.getElementById(cfg.padId);
    if (pad) pad.style.transform = "translateY(4px)";
    if (typeof klavierAudio !== "undefined" && klavierAudio.spieleMidi) klavierAudio.spieleMidi(76, 0.25, 0.95);
    if (!aktiv) return;
    const aktBeat = (performance.now() - startZeit) / (60000 / (cfg.songs.at(songIdx).bpm || 82));
    const k = gruppenListe.find((gr) => gr.status === "offen" && Math.abs(aktBeat - gr.beat) <= 0.45);
    if (k) k.status = "ok";
  };
  window[cfg.tapFnName + "Up"] = () => { gedrueckt = false; const pad = document.getElementById(cfg.padId); if (pad) pad.style.transform = "translateY(0)"; };
  window.onkeydown = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) { e.preventDefault(); if (!e.repeat) window[cfg.tapFnName + "Down"](); } };
  window.onkeyup = (e) => { if (e.code === "Space" && document.getElementById(cfg.padId)) window[cfg.tapFnName + "Up"](); };
  renderUI();
}


// 43.3 Live-Tap: 3 + 3 + 2 Gruppen-Anfänge mitklatschen
function starteKap43Tap1(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(3, () => starteKap43Tap1(true)); return; }
  starteKap43SongTrackEngine({
    svgId: "kap43-svg-3", msgId: "kap43-msg-3", padId: "kap43-pad-3", tapFnName: "tapKap43_3",
    zoneFill: "#fce7f3", zoneStroke: "#db2777", btnBorder: "#be185d", btnBg: "linear-gradient(135deg,#ec4899,#be185d)", btnShadow: "#831843",
    songs: Array.of(
      { titel: "43.3 Runde 1: 3 + 3 + 2 Einstieg", bpm: 76, takte: Array.of(Array.of(3, 3, 2), Array.of(3, 3, 2)) },
      { titel: "43.3 Runde 2: 3 + 3 + 2 Tanz-Groove", bpm: 84, takte: Array.of(Array.of(3, 3, 2), Array.of(3, 3, 2), Array.of(3, 3, 2)) },
      { titel: "43.3 Runde 3: 3 + 3 + 2 Drachen-Tempo", bpm: 92, takte: Array.of(Array.of(3, 3, 2), Array.of(3, 3, 2), Array.of(3, 3, 2)) }
    ),
    onFertig: () => abschliessenSpiel("kap43_3", 160, "3 + 3 + 2 Groove-Champion! 🔥🎶", "Du triffst jeden 3 + 3 + 2 Gruppen-Anfang im Takt!")
  });
}

// 43.4 Live-Tap: 1 + 2 + 2 + 3 Gruppen-Anfänge mitklatschen
function starteKap43Tap2(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(4, () => starteKap43Tap2(true)); return; }
  starteKap43SongTrackEngine({
    svgId: "kap43-svg-4", msgId: "kap43-msg-4", padId: "kap43-pad-4", tapFnName: "tapKap43_4",
    zoneFill: "#e0f2fe", zoneStroke: "#0284c7", btnBorder: "#0369a1", btnBg: "linear-gradient(135deg,#0ea5e9,#0369a1)", btnShadow: "#0c4a6e",
    songs: Array.of(
      { titel: "43.4 Runde 1: 1 + 2 + 2 + 3 Einstieg", bpm: 74, takte: Array.of(Array.of(1, 2, 2, 3), Array.of(1, 2, 2, 3)) },
      { titel: "43.4 Runde 2: 1 + 2 + 2 + 3 Auftakt-Kick", bpm: 82, takte: Array.of(Array.of(1, 2, 2, 3), Array.of(1, 2, 2, 3), Array.of(1, 2, 2, 3)) },
      { titel: "43.4 Runde 3: 1 + 2 + 2 + 3 Drachen-Tempo", bpm: 90, takte: Array.of(Array.of(1, 2, 2, 3), Array.of(1, 2, 2, 3), Array.of(1, 2, 2, 3)) }
    ),
    onFertig: () => abschliessenSpiel("kap43_4", 170, "1 + 2 + 2 + 3 Groove-Champion! ⚡🎶", "Auch 1 + 2 + 2 + 3 klatschst du jetzt punktgenau!")
  });
}

// 43.5 Live-Tap: 3 + 2 + 1 + 2 & Mix
function starteKap43Tap3(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(5, () => starteKap43Tap3(true)); return; }
  starteKap43SongTrackEngine({
    svgId: "kap43-svg-5", msgId: "kap43-msg-5", padId: "kap43-pad-5", tapFnName: "tapKap43_5",
    zoneFill: "#fef3c7", zoneStroke: "#d97706", btnBorder: "#b45309", btnBg: "linear-gradient(135deg,#f59e0b,#b45309)", btnShadow: "#78350f",
    songs: Array.of(
      { titel: "43.5 Runde 1: 3 + 2 + 1 + 2 Einstieg", bpm: 74, takte: Array.of(Array.of(3, 2, 1, 2), Array.of(3, 2, 1, 2)) },
      { titel: "43.5 Runde 2: 3 + 2 + 1 + 2 Funk-Groove", bpm: 82, takte: Array.of(Array.of(3, 2, 1, 2), Array.of(3, 2, 1, 2), Array.of(3, 2, 1, 2)) },
      { titel: "43.5 Runde 3: Großer Groove-Mix", bpm: 88, takte: Array.of(Array.of(3, 3, 2), Array.of(3, 2, 1, 2), Array.of(1, 2, 2, 3)) }
    ),
    onFertig: () => abschliessenSpiel("kap43_5", 180, "Drachen-Groove-Champion! 🐉🎶", "Alle unregelmässigen Achtel-Grooves sitzen!")
  });
}


// 43.6 Achtel-Notation-Meisterprüfung (8 Übungen & 3 Herzen!)
function starteKap43Finale(skipIntro = false) {
  if (!skipIntro) { zeigeKap43Intro(6, () => starteKap43Finale(true)); return; }
  const fragen = Array.of(
    {
      gruppen: Array.of(3, 3, 2),
      frage: "Prüfung 1: Welche Balkengruppen siehst du in diesem 4/4-Takt?",
      opt: Array.of("3 + 3 + 2", "2 + 2 + 2 + 2", "1 + 2 + 2 + 3", "3 + 2 + 1 + 2"),
      richtig: 0
    },
    {
      gruppen: Array.of(1, 2, 2, 3),
      frage: "Prüfung 2: Zähle die Notenköpfe pro Gruppe (inkl. dem einzelnen Fähnchen ganz links)!",
      opt: Array.of("3 + 3 + 2", "1 + 2 + 2 + 3", "2 + 3 + 3", "3 + 2 + 1 + 2"),
      richtig: 1
    },
    {
      gruppen: Array.of(3, 2, 1, 2),
      frage: "Prüfung 3: Welcher Groove steht hier in echter Notation?",
      opt: Array.of("1 + 2 + 2 + 3", "2 + 2 + 2 + 2", "3 + 2 + 1 + 2", "2 + 3 + 3"),
      richtig: 2
    },
    {
      gruppen: Array.of(2, 3, 3),
      frage: "Prüfung 4: Schau auf die drei Querbalken – wie sind die 8 Achtel gruppiert?",
      opt: Array.of("3 + 3 + 2", "1 + 2 + 2 + 3", "3 + 2 + 1 + 2", "2 + 3 + 3"),
      richtig: 3
    },
    {
      gruppen: Array.of(3, 3, 2),
      frage: "Prüfung 5: Wie viele Achtelnoten passen insgesamt in einen 4/4-Takt?",
      opt: Array.of("8 Achtelnoten", "4 Achtelnoten", "6 Achtelnoten", "12 Achtelnoten"),
      richtig: 0
    },
    {
      gruppen: Array.of(1, 2, 2, 3),
      frage: "Prüfung 6: Welcher Notenkopf wird in einer Balkengruppe wie «1-2-3» betont?",
      opt: Array.of("Immer der letzte Ton", "Immer der erste Ton der Gruppe", "Gar kein Ton", "Immer nur der mittlere Ton"),
      richtig: 1
    },
    {
      gruppen: Array.of(3, 2, 1, 2),
      frage: "Prüfung 7: Woran erkennst du im Notenbild eine einzelne Achtelnote ohne Balkenpartner?",
      opt: Array.of("Sie hat zwei Querbalken", "Sie ist ein leerer weisser Kreis", "Sie trägt ein einzelnes Fähnchen am Notenhals", "Sie hat gar keinen Hals"),
      richtig: 2
    },
    {
      gruppen: Array.of(3, 3, 2),
      frage: "Prüfung 8: Welche Summe ergibt JEDE gültige Achtel-Aufteilung im 4/4-Takt?",
      opt: Array.of("Immer 6", "Immer 4", "Immer 10", "Immer 8"),
      richtig: 3
    }
  );
  let idx = 0;
  let leben = 3;

  const render = (fb = "") => {
    if (leben <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:28px;"><div style="font-size:50px;">💔🎼</div><h2>Achtel-Meisterprüfung gestoppt!</h2><p class="quiz-hint">Alle 3 Herzen weg – starte gleich den nächsten Versuch!</p><button type="button" class="btn-primary" onclick="starteKap43Finale(true)">Meisterprüfung neu starten</button></div>`;
      return;
    }
    if (idx >= fragen.length) {
      abschliessenSpiel("kap43_6", 220, "Achtel-Notations-Meister:in! 🏆🎼🐉", "8 von 8! Du liest und klatschst alle Achtel-Gruppen in echter Notation perfekt!");
      return;
    }
    const akt = fragen[idx];
    const herzen = "❤️".repeat(leben) + "🤍".repeat(3 - leben);
    const btns = akt.opt.map((o, i) =>
      `<button type="button" class="answer-btn" style="font-size:16px; font-weight:800; text-align:center;" onclick="checkKap43_6(${i})">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Achtel-Meisterprüfung ${idx + 1} / ${fragen.length}</span><span>${herzen}</span></div>
        ${baueKap43AchtelNotationSVG(akt.gruppen)}
        <h2>${akt.frage}</h2>
        <button type="button" class="btn-ghost" style="margin:4px 0;" onclick="spieleKap43Muster(Array.of(${akt.gruppen.join(",")}))">🔊 Rhythmus anhören</button>
        <p class="quiz-hint" style="min-height:24px; font-weight:700;">${fb || "Schau auf Balken, Fähnchen und pink betonte Anfänge!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.checkKap43_6 = (optIdx) => {
    const akt = fragen[idx];
    if (optIdx === akt.richtig) {
      spieleKap43Muster(akt.gruppen);
      idx++;
      render("Meistertreffer! 🎼✅");
    } else {
      leben--;
      if (typeof klavierAudio !== "undefined" && klavierAudio.spieleQuietsch) klavierAudio.spieleQuietsch();
      render("Daneben! (-1 Herz) ❌");
    }
  };
  render();
}
