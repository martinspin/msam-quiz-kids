// =========================================================
// STUFEN-DUELLE GEGEN DEN COMPUTER (ALLE 8 STUFEN)
// =========================================================

let duellTimer = null;

function stoppeDuellTimer() {
  if (duellTimer) {
    clearInterval(duellTimer);
    duellTimer = null;
  }
}

const STUFEN_DUELL_CONFIG = Array.of(
  { stufe: 1, titel: "🐎 Stufe 1: Musik-Pferderennen gegen Blitz-Huf", gegner: "Blitz-Huf", spielerIcon: "🐎", gegnerIcon: "🦄", farbe: "#16a34a", bg: "linear-gradient(180deg, #dcfce7 0%, #bbf7d0 100%)" },
  { stufe: 2, titel: "🐸 Stufe 2: Frosch-Hüpfen gegen Quak-Bot", gegner: "Quak-Bot", spielerIcon: "🐸", gegnerIcon: "🤖", farbe: "#0284c7", bg: "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%)" },
  { stufe: 3, titel: "🐢 Stufe 3: Schildkröten-Sprint gegen Turbo-Panzer", gegner: "Turbo-Panzer", spielerIcon: "🐢", gegnerIcon: "🦾", farbe: "#0d9488", bg: "linear-gradient(180deg, #ccfbf1 0%, #99f6e4 100%)" },
  { stufe: 4, titel: "🐬 Stufe 4: Delfin-Wellenreiten gegen Sonar-Bot", gegner: "Sonar-Bot", spielerIcon: "🐬", gegnerIcon: "🛸", farbe: "#2563eb", bg: "linear-gradient(180deg, #dbeafe 0%, #bfdbfe 100%)" },
  { stufe: 5, titel: "🦅 Stufe 5: Adler-Gipfelflug gegen Sturm-Schwinge", gegner: "Sturm-Schwinge", spielerIcon: "🦅", gegnerIcon: "⚡", farbe: "#7c3aed", bg: "linear-gradient(180deg, #ede9fe 0%, #ddd6fe 100%)" },
  { stufe: 6, titel: "🦊 Stufe 6: Fuchs-Fährtenjagd gegen Schlau-Bot", gegner: "Schlau-Bot", spielerIcon: "🦊", gegnerIcon: "🧠", farbe: "#ea580c", bg: "linear-gradient(180deg, #ffedd5 0%, #fed7aa 100%)" },
  { stufe: 7, titel: "🐉 Stufe 7: Drachen-Wolkenritt gegen Funken-Flug", gegner: "Funken-Flug", spielerIcon: "🐉", gegnerIcon: "🔥", farbe: "#dc2626", bg: "linear-gradient(180deg, #fee2e2 0%, #fecaca 100%)" },
  { stufe: 8, titel: "🦁 Stufe 8: Meister-Löwen-Finale gegen Maestro-Bot", gegner: "Maestro-Bot", spielerIcon: "🦁", gegnerIcon: "👑", farbe: "#d97706", bg: "linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)" }
);

function starteStufenDuell(stufenNummer) {
  stoppeDuellTimer();
  const nr = Math.min(8, Math.max(1, Number(stufenNummer) || 1));
  starteRundenDuell(nr);
}

function starteRundenDuell(stufeNr) {
  const cfg = STUFEN_DUELL_CONFIG.find((c) => c.stufe === stufeNr) || STUFEN_DUELL_CONFIG.at(0);

  const fragenBasis = Array.of(
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt HÖHER?", midi1: 60, midi2: 72, antworten: Array.of("1. Ton", "2. Ton"), richtig: 1 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt TIEFER?", midi1: 74, midi2: 62, antworten: Array.of("1. Ton", "2. Ton"), richtig: 1 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt HÖHER?", midi1: 69, midi2: 60, antworten: Array.of("1. Ton", "2. Ton"), richtig: 0 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt TIEFER?", midi1: 64, midi2: 76, antworten: Array.of("1. Ton", "2. Ton"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegen auf dem Klavier die TIEFEN Töne?", antworten: Array.of("Links auf der Tastatur", "Rechts auf der Tastatur"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegen auf dem Klavier die HOHEN Töne?", antworten: Array.of("Links auf der Tastatur", "Rechts auf der Tastatur"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele schwarze Tasten hat die KLEINE Gruppe?", antworten: Array.of("2 schwarze Tasten", "3 schwarze Tasten"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele schwarze Tasten hat die GROSSE Gruppe?", antworten: Array.of("2 schwarze Tasten", "3 schwarze Tasten"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt LINKS vor den 2 schwarzen Tasten?", antworten: Array.of("Das C", "Das F"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt LINKS vor den 3 schwarzen Tasten?", antworten: Array.of("Das C", "Das F"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie heisst der Stammton direkt nach dem G?", antworten: Array.of("H", "A"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Notenlinien hat ein Notensystem?", antworten: Array.of("4 Linien", "5 Linien"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegt das eingestrichene c' im Violinschlüssel?", antworten: Array.of("Auf einer eigenen Hilfslinie unter dem System", "Auf der obersten Linie"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt auf der 2. Notenlinie (wo der Violinschlüssel startet)?", antworten: Array.of("Das g'", "Das e'"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Ganze Note?", antworten: Array.of("2 Schläge", "4 Schläge"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Halbe Note?", antworten: Array.of("2 Schläge", "1 Schlag"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Viertelnote?", antworten: Array.of("1 Schlag", "4 Schläge"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine punktierte Halbe Note (kau-gum-mi)?", antworten: Array.of("3 Schläge", "2 Schläge"), richtig: 0 },
      // --- STUFE 2 (Kapitel 7–12: Halbton/Ganzton, Kreuz ♯, -is, Taktstrich-Mauer & Achtel lo-li) ---
    { minStufe: 2, typ: "ton", frage: "Höre genau hin: Ist das ein HALBTON- oder ein GANZTON-Schritt?", midi1: 60, midi2: 61, antworten: Array.of("Halbtonschritt (ganz eng)", "Ganztonschritt"), richtig: 0 },
    { minStufe: 2, typ: "ton", frage: "Höre genau hin: Ist das ein HALBTON- oder ein GANZTON-Schritt?", midi1: 60, midi2: 62, antworten: Array.of("Halbtonschritt", "Ganztonschritt (1 Taste übersprungen)"), richtig: 1 },
    { minStufe: 2, typ: "wissen", frage: "Was ist der KLEINSTE Tonschritt auf dem Klavier (direkt zur Nachbartaste)?", antworten: Array.of("Ein Halbtonschritt", "Ein Ganztonschritt"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Aus wie vielen Halbtonschritten besteht ein Ganztonschritt?", antworten: Array.of("Aus 2 Halbtonschritten", "Aus 3 Halbtonschritten"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Zwischen welchen weissen Tasten liegt KEINE schwarze Taste (natürlicher Halbton)?", antworten: Array.of("Zwischen E–F und H–C", "Zwischen C–D und G–A"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Welche Zauber-Endung hängt ein Kreuz (♯) an den Tonnamen an?", antworten: Array.of("Die Endung -is (z. B. Fis)", "Die Endung -es (z. B. Fes)"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie heisst der Ton, wenn vor einem C ein Kreuz (♯) steht?", antworten: Array.of("Cis", "Dis"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie heisst der Ton, wenn vor einem F ein Kreuz (♯) steht?", antworten: Array.of("Fis", "Gis"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "In welche Richtung schiebt ein Kreuz (♯) den Ton auf dem Klavier?", antworten: Array.of("Einen Halbton nach rechts (höher)", "Einen Halbton nach links (tiefer)"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Welche schwarze Taste liegt direkt rechts neben dem a'?", antworten: Array.of("ais'", "gis'"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie lange gilt ein Versetzungszeichen (♯) vor einer Note?", antworten: Array.of("Bis zum nächsten Taktstrich (1 Takt lang)", "Für das ganze Musikstück"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Was stoppt die Wirkung eines Kreuzes (♯) im Notensystem?", antworten: Array.of("Die Taktstrich-Mauer", "Der Violinschlüssel"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie viele Achtelnoten (lo-li) passen zusammen in einen Viertelschlag?", antworten: Array.of("2 Achtelnoten", "4 Achtelnoten"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie sprechen wir zwei verbundene Achtelnoten in unserer Rhythmus-Sprache?", antworten: Array.of("lo-li", "bon-bon"), richtig: 0 },

  );

  const passendeFragen = fragenBasis.filter((f) => f.minStufe === stufeNr);
  const anzahlFragen = 10;
  const fragen = passendeFragen.slice().sort(() => Math.random() - 0.5).slice(0, anzahlFragen);
  let runde = 0;
  let spielerPunkte = 0;
  let botPunkte = 0;
  let sperre = false;

  function spieleTonPaar(m1, m2) {
    if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") {
      klavierAudio.spieleMidi(m1);
      setTimeout(() => klavierAudio.spieleMidi(m2), 550);
    }
  }

  function zeichneRunde(feedback = "", feedbackFarbe = "#475569") {
    const f = fragen[runde];
    const spielerProzent = Math.min(90, Math.round((spielerPunkte / anzahlFragen) * 82) + 6);
    const botProzent = Math.min(90, Math.round((botPunkte / anzahlFragen) * 82) + 6);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${cfg.titel}</span><span>Runde ${runde + 1} / ${anzahlFragen}</span></div>

        <div style="background:${cfg.bg}; border:2.5px solid ${cfg.farbe}; border-radius:18px; padding:16px 18px; margin:12px 0 18px;">
          <div style="display:flex; justify-content:space-between; font-weight:900; font-size:17px; margin-bottom:8px; color:#1e293b;">
            <span>${cfg.spielerIcon} Du: ${spielerPunkte}</span>
            <span>${cfg.gegnerIcon} ${cfg.gegner}: ${botPunkte}</span>
          </div>

          <div style="position:relative; height:52px; background:rgba(255,255,255,0.8); border-radius:14px; border:2px dashed ${cfg.farbe}; margin-bottom:10px; overflow:visible;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${spielerProzent}%; background:${cfg.farbe}; opacity:0.24; border-radius:12px; transition:width 0.4s;"></div>
            <span style="position:absolute; left:${spielerProzent}%; top:50%; transform:translate(-50%,-50%) scaleX(-1); font-size:40px; line-height:1; transition:left 0.4s;">${cfg.spielerIcon}</span>
            <span style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:34px;">🏁</span>
          </div>

          <div style="position:relative; height:52px; background:rgba(255,255,255,0.8); border-radius:14px; border:2px dashed #94a3b8; overflow:visible;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${botProzent}%; background:#64748b; opacity:0.24; border-radius:12px; transition:width 0.4s;"></div>
            <span style="position:absolute; left:${botProzent}%; top:50%; transform:translate(-50%,-50%) scaleX(-1); font-size:40px; line-height:1; transition:left 0.4s;">${cfg.gegnerIcon}</span>
            <span style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:34px;">🏁</span>
          </div>
        </div>

        <h2 style="margin-bottom:8px;">${f.frage}</h2>
        ${f.typ === "ton" ? `<button type="button" id="duell-hoer-btn" class="btn-ghost" style="margin:8px auto 12px; font-size:17px; padding:10px 20px;">🔊 Töne anhören</button>` : ""}
        <p class="quiz-hint" style="font-weight:700; color:${feedbackFarbe}; min-height:24px;">${feedback || "Tippe schnell auf die richtige Antwort!"}</p>

        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">
          ${f.antworten.map((ant, i) => `<button type="button" class="answer-btn duell-ant-btn" data-idx="${i}" style="font-size:18px; padding:16px;">${ant}</button>`).join("")}
        </div>
      </div>`;

    if (f.typ === "ton") {
      spieleTonPaar(f.midi1, f.midi2);
      const hoerBtn = document.getElementById("duell-hoer-btn");
      if (hoerBtn) hoerBtn.onclick = () => spieleTonPaar(f.midi1, f.midi2);
    }

    document.querySelectorAll(".duell-ant-btn").forEach((btn) => {
      btn.onclick = () => {
        if (sperre) return;
        sperre = true;
        const wahl = Number(btn.getAttribute("data-idx"));
        const kindRichtig = wahl === f.richtig;
        const botRichtig = Math.random() < 0.75;
        if (kindRichtig) { spielerPunkte++; if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") klavierAudio.spieleMidi(72); }
        else if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") klavierAudio.spieleMidi(48);
        if (botRichtig) botPunkte++;
        const gesamtFeedback = `${kindRichtig ? "✅ Du: Richtig!" : `❌ Du: Leider falsch (richtig wäre: ${f.antworten.at(f.richtig)})`}  •  ${botRichtig ? `${cfg.gegner}: auch richtig` : `${cfg.gegner}: daneben getippt!`}`;
        runde++;
        if (runde >= anzahlFragen) setTimeout(() => beendeRundenDuell(), 900);
        else setTimeout(() => { sperre = false; zeichneRunde(gesamtFeedback, kindRichtig ? "#16a34a" : "#dc2626"); }, 900);
      };
    });
  }

  function beendeRundenDuell() {
    const gewonnen = spielerPunkte > botPunkte;
    const unentschieden = spielerPunkte === botPunkte;
    if (gewonnen || unentschieden) {
      try { const a = new Audio("sounds/fanfare.mp3"); a.volume = 0.85; a.play().catch(() => {}); } catch (e) {}
      if (typeof starteKapitelKonfetti === "function") starteKapitelKonfetti();
      const daten = ladeFortschritt();
      daten.sterne += 15;
      speichereFortschritt(daten);
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:34px;">
          <div style="font-size:60px; margin-bottom:10px;">🏆${cfg.spielerIcon}🎉</div>
          <h2>${gewonnen ? `SIEG IN STUFE ${stufeNr}!` : "UNENTSCHIEDEN – DU GEWINNST!"}</h2>
          <p class="quiz-hint" style="margin:10px 0 18px;">${gewonnen ? `Stark gemacht! Du hast ${spielerPunkte} zu ${botPunkte} gegen ${cfg.gegner} gewonnen!` : `Spannendes Kopf-an-Kopf-Rennen (${spielerPunkte} zu ${botPunkte}) – der Bonus gehört dir!`}</p>
          <div style="font-size:22px; font-weight:900; color:#d97706; margin-bottom:22px;">+15 Bonus-⭐ gewonnen!</div>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="starteRundenDuell(${stufeNr})">Nochmal spielen ${cfg.spielerIcon}</button>
            <button class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>
          </div>
        </div>`;
    } else {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:34px;">
          <div style="font-size:60px; margin-bottom:10px;">${cfg.gegnerIcon}💨</div>
          <h2>Knapp verloren (${spielerPunkte} : ${botPunkte})!</h2>
          <p class="quiz-hint" style="margin:10px 0 22px;">${cfg.gegner} hatte diesmal einen Treffer mehr. Gleich nochmal – du packst das!</p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="starteRundenDuell(${stufeNr})">Revanche starten! ${cfg.spielerIcon}</button>
            <button class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>
          </div>
        </div>`;
    }
  }

  zeichneRunde();
}
