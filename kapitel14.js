// =========================================================
// KAPITEL 8: Bassschlüssel (Linke Hand – c bis c')
// =========================================================

const BASS_NOTEN = Array.of(
  { ton: "c",  stufe: 3,  midi: 48, merkspruch: "Im 2. Zwischenraum von unten wohnt das tiefe c!" },
  { ton: "d",  stufe: 4,  midi: 50, merkspruch: "Genau auf der 3. (mittleren) Notenlinie sitzt das d!" },
  { ton: "e",  stufe: 5,  midi: 52, merkspruch: "Im 3. Zwischenraum liegt das e!" },
  { ton: "f",  stufe: 6,  midi: 53, merkspruch: "Auf der 4. Linie – genau zwischen den zwei Punkten des Bassschlüssels – liegt das f!" },
  { ton: "g",  stufe: 7,  midi: 55, merkspruch: "Im obersten (4.) Zwischenraum wohnt das g!" },
  { ton: "a",  stufe: 8,  midi: 57, merkspruch: "Ganz oben auf der 5. Notenlinie liegt das a!" },
  { ton: "h",  stufe: 9,  midi: 59, merkspruch: "Direkt über der 5. Notenlinie sitzt das h!" },
  { ton: "c'", stufe: 10, midi: 60, merkspruch: "Auf der ersten Hilfslinie über dem System liegt das eingestrichene c'!" }
);

function mischeZufallKap8(liste) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function baueKap8Klaviatur(handlerName) {
  return `<div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-top:10px;">
    ${BASS_NOTEN.map((n) => `
      <button type="button" class="answer-btn" style="min-width:54px; padding:16px 10px; font-size:20px; background:#ffffff; border:2px solid #0284c7; color:#0c4a6e;"
        onclick="${handlerName}('${n.ton.replace("'", "\\'")}', ${n.midi})">${n.ton}</button>
    `).join("")}
  </div>`;
}

function starteKap8Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) starteKap8AnkerToene();
  if (nummer === 2) starteKap8FuenfFingerRaum();
  if (nummer === 3) starteKap8NoteAufKlavier();
  if (nummer === 4) starteKap8BassMelodien();
  if (nummer === 5) starteKap8Boss();
}

// 8.1 Anker-Töne im Bass (f – a – c') (10 Runden)
function starteKap8AnkerToene() {
  const anker = BASS_NOTEN.filter((n) => Array.of("f", "a", "c'").includes(n.ton));
  const runden = mischeZufallKap8(Array.of(
    anker.at(0), anker.at(1), anker.at(2),
    anker.at(0), anker.at(1), anker.at(2),
    anker.at(0), anker.at(2), anker.at(1), anker.at(0)
  ));
  let idx = 0;

  const render = (hinweis = "Welcher der 3 Anker-Töne (f, a oder c') steht hier im Bassschlüssel?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap8_1", 160, "Bass-Anker-Profi!", "f, a und c' im Bassschlüssel erkennst du jetzt sofort!");
      return;
    }
    const ziel = runden.at(idx);
    const buttonsHTML = mischeZufallKap8(Array.of("f", "a", "c'")).map((t) => `
      <button class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:24px;"
              onclick="checkKap8Anker('${t.replace("'", "\\'")}')">${t}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>8.1 Anker-Töne im Bass (f – a – c')</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap8-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(3, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap8-noten-box", {
      schluessel: "bass",
      noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }),
      zeigeSpickzettel: false
    });
  };

  window.checkKap8Anker = (wahl) => {
    const ziel = runden.at(idx);
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) {
      idx++;
      render("Goldrichtig! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render(`Merkspruch: ${ziel.merkspruch}`);
    }
  };
  render();
}

// 8.2 Notennamen lesen im Bass (f bis c') (10 Runden)
function starteKap8FuenfFingerRaum() {
  const raum = BASS_NOTEN.filter((n) => n.stufe >= 6 && n.stufe <= 10);
  const runden = mischeZufallKap8(Array.of(0, 1, 2, 3, 4, 0, 2, 4, 1, 3));
  let idx = 0;

  const render = (hinweis = "Wie heisst diese Note im Bassschlüssel (f bis c')?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap8_2", 180, "Bass-Lese-Profi!", "Du liest alle Noten von f bis c' im Bassschlüssel flüssig!");
      return;
    }
    const ziel = raum.at(runden.at(idx));
    const buttonsHTML = mischeZufallKap8(raum).map((n) => `
      <button class="answer-btn" style="background:#f0f9ff; border-color:#0284c7; color:#0c4a6e; font-size:22px;"
              onclick="checkKap8Raum('${n.ton.replace("'", "\\'")}')">${n.ton}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>8.2 Notennamen lesen (f bis c')</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap8-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">${buttonsHTML}</div>
      </div>`;
    renderNotenSystem("kap8-noten-box", {
      schluessel: "bass",
      noten: Array.of({ stufe: ziel.stufe, farbe: "#0284c7" }),
      zeigeSpickzettel: false
    });
  };

  window.checkKap8Raum = (wahl) => {
    const ziel = raum.at(runden.at(idx));
    klavierAudio.spieleMidi(ziel.midi);
    if (wahl === ziel.ton) {
      idx++;
      render("Perfekt gelesen! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      render(`Tipp: ${ziel.merkspruch}`);
    }
  };
  render();
}
// 8.3 Bass-Note auf dem Klavier finden (c bis c') (10 Runden)
function starteKap8NoteAufKlavier() {
  const runden = mischeZufallKap8(Array.of(0, 1, 2, 3, 4, 5, 6, 7, 3, 0));
  let idx = 0;

  const render = (hinweis = "Lies die Bass-Note oben und tippe die passende Taste an!") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap8_3", 200, "Bass-Tasten-Entdecker!", "Du setzt alle Bass-Noten von c bis c' direkt auf dem Klavier um!");
      return;
    }
    const ziel = BASS_NOTEN.at(runden.at(idx));

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>8.3 Bass-Note auf dem Klavier</span><span>${idx + 1} / ${runden.length}</span></div>
        <div id="kap8-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="margin-top:8px;">
          ${baueKap8Klaviatur("checkKap8KlavierTaste")}
        </div>
      </div>`;
    renderNotenSystem("kap8-noten-box", {
      schluessel: "bass",
      noten: Array.of({ stufe: ziel.stufe, farbe: "#0369a1" }),
      zeigeSpickzettel: false
    });
  };

  window.checkKap8KlavierTaste = (tonName, midi) => {
    const ziel = BASS_NOTEN.at(runden.at(idx));
    klavierAudio.spieleMidi(midi);
    if (tonName === ziel.ton) {
      idx++;
      render(`Genau richtig – das ist ${ziel.ton}! ✅`);
    } else {
      klavierAudio.spieleQuietsch();
      render(`Das war ${tonName}. ${ziel.merkspruch}`);
    }
  };
  render();
}

// 8.4 Kleine Bass-Melodien für die linke Hand spielen (10 Melodie-Motive)
function starteKap8BassMelodien() {
  const melodien = Array.of(
    { titel: "1. Alle meine Entchen (Bass)", tipp: "Starte auf dem tiefen c!", toene: Array.of("c", "d", "e", "f", "g") },
    { titel: "2. Hänschen klein (Bass)", tipp: "Starte auf dem g (4. Zwischenraum)!", toene: Array.of("g", "e", "e", "f", "d", "d") },
    { titel: "3. Bruder Jakob (Bass)", tipp: "Starte auf c und gehe hoch bis e!", toene: Array.of("c", "d", "e", "c") },
    { titel: "4. Kuckuck ruft (Bass)", tipp: "Springe vom g zum e!", toene: Array.of("g", "e", "g", "e") },
    { titel: "5. Abwärts vom c' (Daumen)", tipp: "Starte oben auf der Hilfslinie c'!", toene: Array.of("c'", "h", "a", "g", "f") },
    { titel: "6. Aufwärts zum c'", tipp: "Starte auf der f-Linie (Schlüsselton)!", toene: Array.of("f", "g", "a", "h", "c'") },
    { titel: "7. Dreiklang-Sprung unten", tipp: "Hüpfe von c über e zum g!", toene: Array.of("c", "e", "g", "e", "c") },
    { titel: "8. Dreiklang-Sprung oben", tipp: "Starte auf der f-Linie!", toene: Array.of("f", "a", "c'", "a", "f") },
    { titel: "9. Weihnachtsmann-Anfang", tipp: "Von c hoch zum g und a!", toene: Array.of("c", "c", "g", "g", "a", "a", "g") },
    { titel: "10. Oktav-Finale (c bis c')", tipp: "Von ganz unten (c) bis ganz oben (c')!", toene: Array.of("c", "e", "g", "c'") }
  );
  let mIdx = 0;
  let schritt = 0;

  const render = (hinweis = "") => {
    if (mIdx >= melodien.length) {
      abschliessenSpiel("kap8_4", 230, "Bass-Melodie-Künstler!", "Du hast alle 10 Bass-Melodien sicher nach Noten gespielt!");
      return;
    }
    const mel = melodien.at(mIdx);
    const svgNoten = mel.toene.map((t, i) => {
      const info = BASS_NOTEN.find((b) => b.ton === t);
      return {
        stufe: info.stufe,
        farbe: i < schritt ? "#16a34a" : i === schritt ? "#f59e0b" : "#94a3b8"
      };
    });

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>8.4 ${mel.titel}</span><span>${mIdx + 1} / ${melodien.length}</span></div>
        <div id="kap8-noten-box" style="margin:10px 0;"></div>
        <p class="quiz-hint">${hinweis || mel.tipp}</p>
        <div style="margin-top:8px;">
          ${baueKap8Klaviatur("checkKap8MelodieTaste")}
        </div>
      </div>`;
    renderNotenSystem("kap8-noten-box", {
      schluessel: "bass",
      noten: svgNoten,
      zeigeSpickzettel: false
    });
  };

  window.checkKap8MelodieTaste = (tonName, midi) => {
    const mel = melodien.at(mIdx);
    const zielTon = mel.toene.at(schritt);
    klavierAudio.spieleMidi(midi);
    if (tonName === zielTon) {
      schritt++;
      if (schritt >= mel.toene.length) {
        mIdx++;
        schritt = 0;
        render("Melodie geschafft! Weiter zur nächsten! ✅");
      } else {
        render(`Super (${tonName})! Jetzt die orange Note spielen.`);
      }
    } else {
      klavierAudio.spieleQuietsch();
      render(`Das war ${tonName}. Gesucht ist die orange Note!`);
    }
  };
  render();
}

// 8.5 Boss-Challenge: Schwarze-Tasten-Detektiv (10 gemischte Runden)
function starteKap9Boss() {
  const aufgaben = mischeZufallKap9(Array.of(
    { typ: "fehlt", fehlend: "fis", frage: "🕵️ Detektiv-Rätsel: Vier schwarze Tasten leuchten – welcher Name fehlt auf der dunklen Taste?" },
    { typ: "fehlt", fehlend: "cis", frage: "🕵️ Detektiv-Rätsel: Welche Zwillings-Taste ist noch unbeschriftet?" },
    { typ: "fehlt", fehlend: "ais", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt ganz rechts bei den Drillingen?" },
    { typ: "fehlt", fehlend: "dis", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt direkt links neben E?" },
    { typ: "fehlt", fehlend: "gis", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt mitten in den Drillingen?" },
    { typ: "taste", ziel: "fis", frage: "⚡ Schnell-Check: Tippe das «fis» an!" },
    { typ: "taste", ziel: "ais", frage: "⚡ Schnell-Check: Tippe das «ais» an!" },
    { typ: "taste", ziel: "cis", frage: "⚡ Schnell-Check: Tippe das «cis» an!" },
    { typ: "taste", ziel: "gis", frage: "⚡ Schnell-Check: Tippe das «gis» an!" },
    { typ: "taste", ziel: "dis", frage: "⚡ Boss-Finale: Tippe das «dis» an!" }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap9_5", 250, "Schwarze-Tasten-Profi! 🏆", "Du beherrschst alle 5 schwarzen Tasten und das Kreuz (♯) meisterhaft!");
      return;
    }
    const akt = aufgaben.at(idx);
    const feedbackBanner = hinweis
      ? `<div style="font-weight:800; color:#059669; margin:4px 0;">${hinweis}</div>`
      : "";
    if (akt.typ === "fehlt") {
      const labels = {};
      KAP9_SCHWARZE.forEach((s) => {
        labels[s.name] = s.name === akt.fehlend ? "?" : s.name;
      });
      const btns = mischeZufallKap9(KAP9_SCHWARZE).map((s) => `
        <button type="button" class="answer-btn" style="background:${s.farbe}; border-color:#ffffff; color:#ffffff; font-size:20px;"
                onclick="checkKap9BossName('${s.name}', ${s.midi})">${s.name}</button>`).join("");

      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>9.5 Schwarze-Tasten-Detektiv (Boss)</span><span>${idx + 1} / ${aufgaben.length}</span></div>
          ${feedbackBanner}
          <p class="quiz-hint">${akt.frage}</p>
          ${baueKap9KlangKlaviatur({ labelsAufSchwarz: labels })}
          <div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">${btns}</div>
        </div>`;
    } else {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>9.5 Schwarze-Tasten-Detektiv (Boss)</span><span>${idx + 1} / ${aufgaben.length}</span></div>
          ${feedbackBanner}
          <p class="quiz-hint">${akt.frage}</p>
          ${baueKap9KlangKlaviatur({ onSchwarzClick: "checkKap9BossName" })}
        </div>`;
    }
  };

  window.checkKap9BossName = (tonName, midi) => {
    const akt = aufgaben.at(idx);
    const gesucht = akt.fehlend || akt.ziel;
    klavierAudio.spieleMidi(midi, 0.55);
    if (tonName === gesucht) {
      idx++;
      render("Detektiv-Punkt geholt! ✅");
    } else {
      klavierAudio.spieleQuietsch();
      const info = KAP9_SCHWARZE.find((s) => s.name === gesucht);
      render(`Fast! Gesucht war ${gesucht} (${info.stamm} + ♯, ${info.gruppe}).`);
    }
  };
  render();
}
