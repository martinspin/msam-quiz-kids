// =========================================================
// KAPITEL 9: Schwarze Tasten & Kreuz (♯) – Kreativ-Edition
// =========================================================

const KAP9_SCHWARZE = Array.of(
  { name: "cis", stamm: "C", stammMidi: 60, midi: 61, left: 8.5, farbe: "#f59e0b", gruppe: "Zwillinge (2er-Gruppe)" },
  { name: "dis", stamm: "D", stammMidi: 62, midi: 63, left: 21,  farbe: "#ec4899", gruppe: "Zwillinge (2er-Gruppe)" },
  { name: "fis", stamm: "F", stammMidi: 65, midi: 66, left: 46,  farbe: "#10b981", gruppe: "Drillinge (3er-Gruppe)" },
  { name: "gis", stamm: "G", stammMidi: 67, midi: 68, left: 58.5,farbe: "#3b82f6", gruppe: "Drillinge (3er-Gruppe)" },
  { name: "ais", stamm: "A", stammMidi: 69, midi: 70, left: 71,  farbe: "#8b5cf6", gruppe: "Drillinge (3er-Gruppe)" }
);

function mischeZufallKap9(arr) {
  const kopie = arr.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}
const KAP9_INTROS = {
  1: {
    titel: "9.1 Das Zauber-Kreuz (♯) & Halbton-Fahrstuhl",
    icon: "🛗",
    farbe: "#f59e0b",
    text: "Ein <b>Kreuz (♯)</b> schiebt einen Ton um einen <b>halben Ton nach rechts</b> auf die direkt benachbarte schwarze Taste – aus <b>C</b> wird <b>cis</b>, aus <b>F</b> wird <b>fis</b>! Ohne Kreuz fährt der Fahrstuhl wieder einen halben Ton zurück nach unten.",
    merksatz: "💡 <b>Profi-Tipp:</b> Tippe auf die Tasten der Klaviatur unten und vergleiche weisse und schwarze Tasten direkt miteinander!",
    markierte: Array.of("cis", "fis"),
    labels: { cis: "cis", fis: "fis" }
  },
  2: {
    titel: "9.2 Zauber-Kreuz (+ ♯) & Edelstein-Schatzsuche",
    icon: "💎",
    farbe: "#10b981",
    text: "Auf der Klaviatur bilden die schwarzen Tasten immer abwechselnd eine <b>2er-Gruppe (Zwillinge: cis, dis)</b> und eine <b>3er-Gruppe (Drillinge: fis, gis, ais)</b>. Jede schwarze Taste liegt genau rechts oberhalb ihres Stammtons!",
    merksatz: "💡 <b>Merkhilfe:</b> Links bei den <b>Zwillingen</b> wohnt <b>cis</b> (rechts neben C) – links bei den <b>Drillingen</b> wohnt <b>fis</b> (rechts neben F)!",
    markierte: Array.of("cis", "dis", "fis", "gis", "ais"),
    labels: { cis: "cis", dis: "dis", fis: "fis", gis: "gis", ais: "ais" }
  },
  3: {
    titel: "9.3 Kärtchen auf schwarze Tasten ziehen",
    icon: "🏷️",
    farbe: "#0284c7",
    text: "Jetzt beschriftest du die Klaviatur selbst! Schnapp dir ein Namenskärtchen und ziehe es auf die passende schwarze Taste (oder tippe zuerst das Kärtchen und dann die Taste an).",
    merksatz: "💡 <b>Profi-Tipp:</b> Schau zuerst auf den weissen Stammton links unter der schwarzen Taste: <b>D → dis</b>, <b>G → gis</b>, <b>A → ais</b>!",
    markierte: Array.of("dis", "gis", "ais"),
    labels: { cis: "cis", dis: "?", fis: "fis", gis: "?", ais: "?" }
  },
  4: {
    titel: "9.4 Ohrwurm-Melodien mit schwarzen Tasten",
    icon: "🎶",
    farbe: "#8b5cf6",
    text: "Mit den schwarzen Tasten klingen bekannte Melodien erst richtig spannend – zum Beispiel der berühmte Halbton-Wechsel <b>E – dis – E</b> aus <i>«Für Elise»</i> oder geheimnisvolle Agenten-Melodien!",
    merksatz: "💡 <b>Profi-Tipp:</b> Die gesuchte Taste leuchtet jeweils farbig auf – du kannst dir die Melodie jederzeit vorspielen lassen!",
    markierte: Array.of("dis", "fis", "gis"),
    labels: { dis: "dis", fis: "fis", gis: "gis" }
  },
  5: {
    titel: "9.5 Boss-Challenge: Schwarze-Tasten-Detektiv",
    icon: "👑",
    farbe: "#e11d48",
    text: "Im grossen Kapitel-Finale wartet ein <b>10-Runden-Mix</b> auf dich: Finde fehlende Namen («?») in der Tasten-Reihe und tippe gesuchte schwarze Tasten blitzschnell an!",
    merksatz: "💡 <b>Boss-Tipp:</b> Zwillinge = <b>cis, dis</b> • Drillinge = <b>fis, gis, ais</b>!",
    markierte: Array.of("cis", "dis", "fis", "gis", "ais"),
    labels: { cis: "cis", dis: "dis", fis: "fis", gis: "gis", ais: "ais" }
  }
};

function zeigeKap9Intro(nr, startFn) {
  const info = KAP9_INTROS[nr];
  if (!info) {
    startFn();
    return;
  }

  document.getElementById("main-content").innerHTML = `
    <div style="margin-bottom:14px;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(9)">← Zurück zum Kapitel</button>
    </div>
    <div class="card" style="border-top:6px solid ${info.farbe}; text-align:center; padding:26px 22px;">
      <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
      <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
      <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
      <div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e293b; max-width:560px; margin:0 auto 14px;">
        ${info.merksatz}
      </div>
      ${baueKap9KlangKlaviatur({ markierteSchwarze: info.markierte, labelsAufSchwarz: info.labels })}
      <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px; margin-top:12px;" id="btn-kap9-intro-start">
        Alles klar, los geht’s! ▶
      </button>
    </div>`;

  document.getElementById("btn-kap9-intro-start").onclick = () => startFn();
}

function starteKap9Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap9Intro(1, starteKap9KreuzRegel);
  if (nummer === 2) zeigeKap9Intro(2, starteKap9ZauberUndSchatz);
  if (nummer === 3) zeigeKap9Intro(3, starteKap9KaertchenZiehen);
  if (nummer === 4) zeigeKap9Intro(4, starteKap9OhrwurmMelodien);
  if (nummer === 5 || nummer === 6) zeigeKap9Intro(5, starteKap9Boss);
}


function baueKap9KlangKlaviatur(opts = {}) {
  const {
    onSchwarzClick = "",
    onWeissClick = "",
    markierteWeisse = "",
    markierteSchwarze = Array.of(),
    labelsAufSchwarz = {},
    dropModus = false
  } = opts;

  const weisse = Array.of(
    { name: "C", midi: 60 },
    { name: "D", midi: 62 },
    { name: "E", midi: 64 },
    { name: "F", midi: 65 },
    { name: "G", midi: 67 },
    { name: "A", midi: 69 },
    { name: "H", midi: 71 },
    { name: "C'", midi: 72 }
  );

  const wHtml = weisse.map((w) => {
    const aktiv = markierteWeisse === w.name;
    const clickAttr = onWeissClick
      ? `${onWeissClick}('${w.name}', ${w.midi})`
      : `klavierAudio.spieleMidi(${w.midi}, 0.55)`;
    return `
      <button type="button" onclick="${clickAttr}"
        style="flex:1; height:165px; background:${aktiv ? "#dbeafe" : "#ffffff"};
               border:2px solid ${aktiv ? "#2563eb" : "#94a3b8"}; border-radius:0 0 12px 12px;
               display:flex; flex-direction:column; align-items:center; justify-content:flex-end; padding-bottom:10px;
               font-weight:800; font-size:17px; color:${aktiv ? "#1d4ed8" : "#475569"}; cursor:pointer;
               box-shadow:${aktiv ? "inset 0 0 0 3px rgba(37,99,235,0.25)" : "0 3px 0 #cbd5e1"};">
        ${aktiv ? `<span style="font-size:15px; background:#2563eb; color:#fff; border-radius:8px; padding:2px 6px; margin-bottom:6px;">+ ♯</span>` : ""}
        <span>${w.name}</span>
      </button>`;
  }).join("");

  const sHtml = KAP9_SCHWARZE.map((s) => {
    const istMarkiert = markierteSchwarze.includes(s.name);
    const labelText = labelsAufSchwarz[s.name] || "";
    const clickAttr = onSchwarzClick
      ? `${onSchwarzClick}('${s.name}', ${s.midi})`
      : `klavierAudio.spieleMidi(${s.midi}, 0.55)`;
    const dropAttrs = dropModus
      ? `ondragover="event.preventDefault(); this.style.transform='scale(1.06)';"
         ondragleave="this.style.transform='scale(1)';"
         ondrop="kap9DropAufTaste(event, '${s.name}', ${s.midi})"`
      : "";
    return `
      <button type="button" onclick="${clickAttr}" ${dropAttrs}
        style="position:absolute; top:0; left:${s.left}%; width:8.8%; height:104px;
               background:${istMarkiert ? s.farbe : labelText ? "#0f172a" : "#1e293b"};
               border:3px solid ${istMarkiert ? "#ffffff" : dropModus ? "#f59e0b" : "#0f172a"};
               box-shadow:${istMarkiert ? `0 0 0 4px ${s.farbe}, 0 6px 14px rgba(0,0,0,0.3)` : "0 4px 8px rgba(0,0,0,0.35)"};
               border-radius:0 0 10px 10px; cursor:pointer; z-index:3;
               display:flex; flex-direction:column; align-items:center; justify-content:flex-end; padding-bottom:8px;
               color:#ffffff; font-weight:900; font-size:14px; transition:transform 0.12s;">
        ${labelText ? `<span style="background:rgba(255,255,255,0.22); padding:2px 5px; border-radius:6px;">${labelText}</span>` : ""}
        ${istMarkiert && !labelText ? `<span style="width:14px; height:14px; border-radius:50%; background:#fff; display:block;"></span>` : ""}
      </button>`;
  }).join("");

  return `<div style="position:relative; display:flex; max-width:540px; margin:12px auto; user-select:none;">${wHtml}${sHtml}</div>`;
}
// 9.1 Hörbare Merkkarte & Halbton-Fahrstuhl (10 Runden)
function starteKap9KreuzRegel() {
  const fahrstuhlRunden = mischeZufallKap9(Array.of(
    { ton1: "C", midi1: 60, ton2: "cis", midi2: 61, richtung: "hoch", frage: "Hör genau hin: C ➡️ cis! Was hat das Kreuz (♯) gemacht?" },
    { ton1: "F", midi1: 65, ton2: "fis", midi2: 66, richtung: "hoch", frage: "Hör genau hin: F ➡️ fis! Wohin fährt der Ton-Fahrstuhl?" },
    { ton1: "fis", midi1: 66, ton2: "F", midi2: 65, richtung: "runter", frage: "Achtung! Hör genau hin: fis ➡️ F! Ging es hoch oder runter?" },
    { ton1: "G", midi1: 67, ton2: "gis", midi2: 68, richtung: "hoch", frage: "G ➡️ gis: Wie verändert das Kreuz (♯) den Ton G?" },
    { ton1: "cis", midi1: 61, ton2: "C", midi2: 60, richtung: "runter", frage: "Hör-Check: cis ➡️ C! Ging es einen halben Ton hoch oder runter?" },
    { ton1: "D", midi1: 62, ton2: "dis", midi2: 63, richtung: "hoch", frage: "D ➡️ dis: Nach rechts auf die schwarze Taste fährt der Ton..." },
    { ton1: "A", midi1: 69, ton2: "ais", midi2: 70, richtung: "hoch", frage: "A ➡️ ais: Wohin schiebt das Kreuz (♯) den Ton A?" },
    { ton1: "gis", midi1: 68, ton2: "G", midi2: 67, richtung: "runter", frage: "gis ➡️ G: Fährt der Ton-Fahrstuhl hoch oder runter?" },
    { ton1: "dis", midi1: 63, ton2: "D", midi2: 62, richtung: "runter", frage: "Hör-Check: dis ➡️ D! Fährt der Ton-Fahrstuhl hoch oder runter?" },
    { ton1: "ais", midi1: 70, ton2: "A", midi2: 69, richtung: "runter", frage: "Hör-Check: ais ➡️ A! Ging es einen halben Ton hoch oder runter?" }
  ));
  let idx = 0;

  const spielePaar = (r) => {
    klavierAudio.spieleMidi(r.midi1, 0.45);
    setTimeout(() => klavierAudio.spieleMidi(r.midi2, 0.55), 480);
  };

  const zeigeMerkkarte = () => {
    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.1 Das Zauber-Kreuz (♯)</span><span>Ausprobieren!</span></div>
        <div style="font-size:46px; font-weight:900; color:#b45309; margin:2px 0;">♯</div>
        <h3 style="margin:4px 0 8px;">Tippe auf die Tasten und hör den Halbton-Sprung!</h3>
        ${baueKap9KlangKlaviatur({ markierteWeisse: "C", markierteSchwarze: Array.of("cis", "fis") })}
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin:10px 0;">
          <button type="button" class="answer-btn" style="background:#dbeafe; border-color:#2563eb; color:#1e3a8a; font-size:16px;"
                  onclick="klavierAudio.spieleMidi(60,0.45); setTimeout(()=>klavierAudio.spieleMidi(61,0.55),450);">🔊 C ➡️ cis anhören</button>
          <button type="button" class="answer-btn" style="background:#d1fae5; border-color:#059669; color:#065f46; font-size:16px;"
                  onclick="klavierAudio.spieleMidi(65,0.45); setTimeout(()=>klavierAudio.spieleMidi(66,0.55),450);">🔊 F ➡️ fis anhören</button>
        </div>
        <div style="background:#fffbeb; border:2px solid #f59e0b; border-radius:14px; padding:12px; max-width:540px; margin:8px auto; text-align:left; font-size:15px; line-height:1.5; color:#78350f;">
          <div>⬆️ <strong>Halber Ton höher:</strong> Das Kreuz (♯) macht den Ton um einen <strong>halben Ton höher</strong> (eine Taste nach rechts).</div>
          <div style="margin-top:4px;">✨ <strong>«-is» anhängen:</strong> C ➡️ <strong>cis</strong> • D ➡️ <strong>dis</strong> • F ➡️ <strong>fis</strong> • G ➡️ <strong>gis</strong> • A ➡️ <strong>ais</strong></div>
        </div>
        <button type="button" class="answer-btn" style="background:#f59e0b; border-color:#b45309; color:#fff; font-size:19px; padding:14px 28px; margin-top:8px;"
                onclick="starteKap9_1Fahrstuhl()">Los geht's zum Halbton-Fahrstuhl! 🚀</button>
      </div>`;
  };

  const render = (hinweis = "") => {
    if (idx >= fahrstuhlRunden.length) {
      abschliessenSpiel("kap9_1", 150, "Halbton-Meister!", "Du hörst und erkennst jeden Halbtonschritt mit Kreuz (♯)!");
      return;
    }
    const r = fahrstuhlRunden.at(idx);
    const btnsHTML = `
      <button type="button" class="answer-btn" style="background:#dcfce7; border-color:#16a34a; color:#14532d; font-size:19px;" onclick="checkKap9_1('hoch')">⬆️ Halber Ton höher (Kreuz ♯)</button>
      <button type="button" class="answer-btn" style="background:#fee2e2; border-color:#dc2626; color:#7f1d1d; font-size:19px;" onclick="checkKap9_1('runter')">⬇️ Halber Ton tiefer</button>`;

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.1 Halbton-Fahrstuhl (♯)</span><span>${idx + 1} / ${fahrstuhlRunden.length}</span></div>
        <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:17px; padding:10px 20px; margin:6px 0;"
                onclick="spieleKap9FahrstuhlNochmal()">🔊 Ton-Paar nochmal hören (${r.ton1} ➡️ ${r.ton2})</button>
        ${baueKap9KlangKlaviatur({
          markierteWeisse: r.ton1.length <= 2 && r.ton1 === r.ton1.toUpperCase() ? r.ton1 : r.ton2,
          markierteSchwarze: Array.of(r.ton1, r.ton2).filter((t) => t.endsWith("is"))
        })}
        <p class="quiz-hint">${hinweis || r.frage}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">${btnsHTML}</div>
      </div>`;
  };

  window.spieleKap9FahrstuhlNochmal = () => spielePaar(fahrstuhlRunden.at(idx));
  window.starteKap9_1Fahrstuhl = () => {
    render();
    spielePaar(fahrstuhlRunden.at(0));
  };
  window.checkKap9_1 = (wahl) => {
    const r = fahrstuhlRunden.at(idx);
    if (wahl === r.richtung) {
      idx++;
      render("Volltreffer! ✅");
      if (idx < fahrstuhlRunden.length) spielePaar(fahrstuhlRunden.at(idx));
    } else {
      klavierAudio.spieleQuietsch();
      render("Hör nochmal hin: Geht der zweite Ton nach rechts (höher) oder nach links (tiefer)?");
      spielePaar(r);
    }
  };
  zeigeMerkkarte();
}

// 9.2 Zauber-Kreuz (+ ♯) & Edelstein-Schatzsuche (10 Runden)
function starteKap9ZauberUndSchatz() {
  const runden = mischeZufallKap9(Array.of(
    { modus: "zauber", stamm: "F", ziel: "fis", frage: "Zauber-Kreuz auf F! Tippe die verwandelte schwarze Taste rechts daneben an!" },
    { modus: "zauber", stamm: "C", ziel: "cis", frage: "Zauber-Kreuz auf C! Welche schwarze Taste entsteht mit + ♯?" },
    { modus: "zauber", stamm: "G", ziel: "gis", frage: "Zauber-Kreuz auf G! Tippe G + ♯ (= gis) an!" },
    { modus: "zauber", stamm: "D", ziel: "dis", frage: "Zauber-Kreuz auf D! Tippe D + ♯ (= dis) an!" },
    { modus: "zauber", stamm: "A", ziel: "ais", frage: "Zauber-Kreuz auf A! Tippe A + ♯ (= ais) an!" },
    { modus: "schatz", ziel: "fis", frage: "💎 Schatzsuche: Wo versteckt sich das «fis»?" },
    { modus: "schatz", ziel: "cis", frage: "💎 Schatzsuche: Wo versteckt sich das «cis»?" },
    { modus: "schatz", ziel: "ais", frage: "💎 Schatzsuche: Wo versteckt sich das «ais»?" },
    { modus: "schatz", ziel: "dis", frage: "💎 Schatzsuche: Wo versteckt sich das «dis»?" },
    { modus: "schatz", ziel: "gis", frage: "💎 Schatzsuche: Wo versteckt sich das «gis»?" }
  ));
  let idx = 0;
  let letzterFund = "";
  let gesperrt = false;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap9_2", 180, "Schwarze-Tasten-Entdecker!", "Alle 10 Edelsteine gefunden – du kennst alle 5 schwarzen Tasten!");
      return;
    }
    const r = runden.at(idx);
    const edelsteine = runden.map((_, i) => i < idx ? "💎" : "▫️").join(" ");
    const labels = letzterFund ? { [letzterFund]: "💎 " + letzterFund } : {};

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.2 Zauber-Kreuz & Schatzsuche</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:22px; letter-spacing:2px; margin:6px 0; background:#f8fafc; border-radius:12px; padding:6px;">${edelsteine}</div>
        ${hinweis ? `<div style="font-weight:800; color:#059669; margin-top:4px;">${hinweis}</div>` : ""}
        <p class="quiz-hint" style="font-size:19px; margin-top:4px;">${r.frage}</p>
        ${baueKap9KlangKlaviatur({
          onSchwarzClick: "checkKap9_2Schwarz",
          markierteWeisse: r.modus === "zauber" ? r.stamm : "",
          markierteSchwarze: letzterFund ? Array.of(letzterFund) : Array.of(),
          labelsAufSchwarz: labels
        })}
      </div>`;
  };

  window.checkKap9_2Schwarz = (tonName, midi) => {
    if (gesperrt) return;
    const r = runden.at(idx);
    klavierAudio.spieleMidi(midi, 0.55);
    if (tonName === r.ziel) {
      gesperrt = true;
      letzterFund = tonName;
      render(`💎 Edelstein gefunden! Das war ${tonName}!`);
      setTimeout(() => {
        letzterFund = "";
        gesperrt = false;
        idx++;
        render();
      }, 1800);
    } else {
      letzterFund = "";
      klavierAudio.spieleQuietsch();
      const info = KAP9_SCHWARZE.find((s) => s.name === r.ziel);
      render(`❌ Das war ${tonName}. Gesucht ist ${r.ziel} (${info.stamm} + ♯, ${info.gruppe})!`);
    }
  };
  render();
}

// 9.3 Kärtchen auf die schwarzen Tasten ziehen (stabil über alle 5 Runden auf dem iPad)
function starteKap9KaertchenZiehen() {
  const aufgaben = mischeZufallKap9(Array.of(
    Array.of("cis", "fis"),
    Array.of("dis", "gis"),
    Array.of("cis", "dis", "ais"),
    Array.of("fis", "gis", "ais"),
    Array.of("cis", "dis", "fis", "gis", "ais")
  ));
  let rundeIdx = 0;
  let geloest = {};
  let ausgewaehltesKaertchen = "";

  const render = (hinweis = "Ziehe ein Kärtchen mit dem Finger auf die schwarze Taste (oder tippe Kärtchen & Taste nacheinander an)!") => {
    if (rundeIdx >= aufgaben.length) {
      abschliessenSpiel("kap9_3", 210, "Tasten-Beschrifter-Profi! 🏷️", "Alle 5 schwarzen Tasten sitzen wie angegossen!");
      return;
    }
    const zielListe = aufgaben.at(rundeIdx);
    const offene = zielListe.filter((t) => !geloest[t]);

    const kaertchenHTML = mischeZufallKap9(offene).map((t) => {
      const info = KAP9_SCHWARZE.find((s) => s.name === t);
      const istAktiv = ausgewaehltesKaertchen === t;
      return `
        <div ontouchstart="event.preventDefault()"
             onpointerdown="kap9StartFingerZiehen(event, '${t}', '${info.farbe}')"
             style="padding:12px 22px; border-radius:14px; background:${info.farbe}; color:#ffffff;
                    font-weight:900; font-size:22px; cursor:grab; touch-action:none;
                    -webkit-user-select:none; user-select:none; -webkit-touch-callout:none;
                    border:3px solid ${istAktiv ? "#0f172a" : "#ffffff"};
                    transform:${istAktiv ? "scale(1.1)" : "scale(1)"};
                    box-shadow:0 4px 10px rgba(0,0,0,0.2);">
          🏷️ ${t}
        </div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.3 Kärtchen auf Tasten ziehen</span><span>Runde ${rundeIdx + 1} / ${aufgaben.length}</span></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; min-height:62px; margin:10px 0;">
          ${kaertchenHTML}
        </div>
        <div id="kap9-drop-kb-wrap">
          ${baueKap9KlangKlaviatur({
            onSchwarzClick: "kap9KlickAufDropTaste",
            markierteSchwarze: Object.keys(geloest),
            labelsAufSchwarz: geloest,
            dropModus: true
          })}
        </div>
      </div>`;

    const wrap = document.getElementById("kap9-drop-kb-wrap");
    if (wrap) {
      wrap.querySelectorAll("button").forEach((btn) => {
        const oc = btn.getAttribute("onclick") || "";
        const m = oc.match(/kap9KlickAufDropTaste\('([^']+)',\s*(\d+)\)/);
        if (m) {
          btn.dataset.kap9Ton = m[1];
          btn.dataset.kap9Midi = m[2];
        }
      });
    }
  };

  const pruefeZuordnung = (kaertchen, tasteName, midi) => {
    if (!kaertchen) {
      klavierAudio.spieleMidi(midi, 0.45);
      render("Schnapp dir zuerst oben ein buntes Namenskärtchen! 🏷️");
      return;
    }
    if (kaertchen === tasteName) {
      klavierAudio.spieleMidi(midi, 0.6);
      geloest[tasteName] = tasteName;
      ausgewaehltesKaertchen = "";
      const zielListe = aufgaben.at(rundeIdx);
      if (zielListe.every((t) => geloest[t])) {
        setTimeout(() => {
          rundeIdx++;
          geloest = {};
          render("Runde komplett! Nächste Kärtchen warten! 🎉");
        }, 550);
        render(`Perfekt! ${tasteName} sitzt! ✅`);
      } else {
        render(`Klasse! ${tasteName} ist eingerastet! ✅`);
      }
    } else {
      klavierAudio.spieleQuietsch();
      const info = KAP9_SCHWARZE.find((s) => s.name === kaertchen);
      render(`Das war ${tasteName}. Das Kärtchen «${kaertchen}» gehört rechts neben ${info.stamm}!`);
    }
  };

  window.kap9StartFingerZiehen = (ev, ton, farbe) => {
    if (ev.button && ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();

    // Alte schwebende Kärtchen sicher aufräumen
    document.querySelectorAll(".kap9-drag-geist").forEach((el) => el.remove());

    ausgewaehltesKaertchen = ton;
    const quellEl = ev.currentTarget;
    const pointerId = ev.pointerId;
    if (quellEl && quellEl.setPointerCapture) {
      try { quellEl.setPointerCapture(pointerId); } catch (e) {}
    }

    const startX = ev.clientX;
    const startY = ev.clientY;
    let bewegt = false;
    let geist = null;

    const onMove = (moveEv) => {
      if (moveEv.pointerId !== pointerId) return;
      const dx = moveEv.clientX - startX;
      const dy = moveEv.clientY - startY;
      if (!bewegt && Math.hypot(dx, dy) > 6) {
        bewegt = true;
        geist = document.createElement("div");
        geist.className = "kap9-drag-geist";
        geist.textContent = "🏷️ " + ton;
        geist.style.cssText = `
          position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none;
          padding: 12px 22px; border-radius: 14px; background: ${farbe}; color: #fff;
          font-weight: 900; font-size: 22px; border: 3px solid #0f172a;
          box-shadow: 0 10px 24px rgba(0,0,0,0.35); transform: translate(-50%, -50%) scale(1.08);
        `;
        document.body.appendChild(geist);
      }
      if (geist) {
        geist.style.left = moveEv.clientX + "px";
        geist.style.top = moveEv.clientY + "px";
      }
    };

    const onEnd = (upEv) => {
      if (upEv.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
      if (geist) geist.remove();

      if (!bewegt) {
        render(`Kärtchen «${ton}» gewählt – tippe jetzt die passende schwarze Taste an!`);
        return;
      }

      const zielEl = document.elementFromPoint(upEv.clientX, upEv.clientY);
      const tasteBtn = zielEl && zielEl.closest("button[data-kap9-ton]");
      if (tasteBtn) {
        pruefeZuordnung(ton, tasteBtn.dataset.kap9Ton, parseInt(tasteBtn.dataset.kap9Midi, 10));
      } else {
        render(`Kärtchen «${ton}» direkt über einer schwarzen Taste loslassen!`);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
  };

  window.kap9WaehleKaertchen = (ton, neuZeichnen) => {
    ausgewaehltesKaertchen = ton;
    if (neuZeichnen) render(`Kärtchen «${ton}» gewählt – tippe jetzt die passende schwarze Taste an!`);
  };
  window.kap9DropAufTaste = (ev, tasteName, midi) => {
    ev.preventDefault();
    const gezogen = ev.dataTransfer.getData("text/plain") || ausgewaehltesKaertchen;
    pruefeZuordnung(gezogen, tasteName, midi);
  };
  window.kap9KlickAufDropTaste = (tasteName, midi) => {
    pruefeZuordnung(ausgewaehltesKaertchen, tasteName, midi);
  };
  render();
}


// 9.4 Ohrwurm-Melodien mit schwarzen Tasten spielen (8 Melodien)
function starteKap9OhrwurmMelodien() {
  const melodien = Array.of(
    { titel: "1. Für Elise (Wippe)", tipp: "Spiele E – dis – E – dis – E!", toene: Array.of("E", "dis", "E", "dis", "E") },
    { titel: "2. Pink-Panther-Schleicher", tipp: "Schleiche von dis zu E und von fis zu G!", toene: Array.of("dis", "E", "fis", "G") },
    { titel: "3. Alle meine Entchen (mit fis & gis)", tipp: "Starte auf D: D – E – fis – G – A!", toene: Array.of("D", "E", "fis", "G", "A") },
    { titel: "4. Hänschen klein (mit cis)", tipp: "Starte auf A: A – fis – fis – G – E – E!", toene: Array.of("A", "fis", "fis", "G", "E", "E") },
    { titel: "5. Morgen kommt der Weihnachtsmann", tipp: "Starte auf D: D – D – A – A – H – H – A!", toene: Array.of("D", "D", "A", "A", "H", "H", "A") },
    { titel: "6. Geheimes Agenten-Motiv", tipp: "Spiele C – cis – D – dis – E!", toene: Array.of("C", "cis", "D", "dis", "E") },
    { titel: "7. Fis-Dur-Dreiklang", tipp: "Hüpfe über 3 schwarze Tasten: fis – ais – cis!", toene: Array.of("fis", "ais", "cis", "ais", "fis") },
    { titel: "8. Sternen-Finale auf schwarzen Tasten", tipp: "Spiele cis – dis – fis – gis – ais!", toene: Array.of("cis", "dis", "fis", "gis", "ais") }
  );
  const midiMap = { C: 60, cis: 61, D: 62, dis: 63, E: 64, F: 65, fis: 66, G: 67, gis: 68, A: 69, ais: 70, H: 71, "C'": 72 };
  let mIdx = 0;
  let schritt = 0;

  const spieleVor = (mel) => {
    mel.toene.forEach((t, i) => {
      setTimeout(() => klavierAudio.spieleMidi(midiMap[t], 0.42), i * 380);
    });
  };

  const render = (hinweis = "") => {
    if (mIdx >= melodien.length) {
      abschliessenSpiel("kap9_4", 230, "Ohrwurm-Virtuose! 🎶", "Du spielst bekannte Melodien mit schwarzen Tasten wie ein Profi!");
      return;
    }
    const mel = melodien.at(mIdx);
    const zielTon = mel.toene.at(schritt);
    const perlenHTML = mel.toene.map((t, i) => {
      const done = i < schritt;
      const akt = i === schritt;
      const istSchwarz = t.endsWith("is");
      return `<span style="padding:6px 12px; border-radius:10px; font-weight:800; font-size:17px;
                           background:${done ? "#16a34a" : akt ? "#f59e0b" : istSchwarz ? "#1e293b" : "#e2e8f0"};
                           color:${done || akt || istSchwarz ? "#ffffff" : "#334155"};
                           border:2px solid ${akt ? "#b45309" : "transparent"};">${t}</span>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.4 ${mel.titel}</span><span>${mIdx + 1} / ${melodien.length}</span></div>
        <div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin:10px 0;">${perlenHTML}</div>
        <button type="button" class="answer-btn" style="background:#e0f2fe; border-color:#0284c7; color:#0c4a6e; font-size:15px; padding:8px 16px;"
                onclick="kap9MelodieVorspielen()">🔊 Melodie anhören</button>
        <p class="quiz-hint">${hinweis || mel.tipp}</p>
        ${baueKap9KlangKlaviatur({
          onSchwarzClick: "kap9MelodieTaste",
          onWeissClick: "kap9MelodieTaste",
          markierteWeisse: !zielTon.endsWith("is") ? zielTon : "",
          markierteSchwarze: zielTon.endsWith("is") ? Array.of(zielTon) : Array.of()
        })}
      </div>`;
  };

  window.kap9MelodieVorspielen = () => spieleVor(melodien.at(mIdx));
  window.kap9MelodieTaste = (tonName, midi) => {
    const mel = melodien.at(mIdx);
    const zielTon = mel.toene.at(schritt);
    klavierAudio.spieleMidi(midi, 0.5);
    if (tonName === zielTon) {
      schritt++;
      if (schritt >= mel.toene.length) {
        mIdx++;
        schritt = 0;
        render("Ohrwurm gemeistert! Weiter zum nächsten! 🎉");
      } else {
        render(`Super (${tonName})! Jetzt die nächste leuchtende Taste!`);
      }
    } else {
      klavierAudio.spieleQuietsch();
      render(`Das war ${tonName}. Gesucht ist gerade «${zielTon}»!`);
    }
  };
  render();
}

// 9.5 Boss-Challenge: Schwarze-Tasten-Detektiv (10 gemischte Runden)
function starteKap9Boss() {
  const aufgaben = mischeZufallKap9(Array.of(
    { typ: "fehlt", fehlend: "fis", frage: "🕵️ Detektiv-Rätsel: Vier schwarze Tasten sind beschriftet – welcher Name fehlt beim «?»?" },
    { typ: "fehlt", fehlend: "cis", frage: "🕵️ Detektiv-Rätsel: Welche Zwillings-Taste trägt noch das «?»?" },
    { typ: "fehlt", fehlend: "ais", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt ganz rechts beim «?»?" },
    { typ: "fehlt", fehlend: "dis", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt direkt links neben E beim «?»?" },
    { typ: "fehlt", fehlend: "gis", frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt mitten in den Drillingen beim «?»?" },
    { typ: "taste", ziel: "fis", frage: "⚡ Schnell-Check: Tippe das «fis» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "ais", frage: "⚡ Schnell-Check: Tippe das «ais» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "cis", frage: "⚡ Schnell-Check: Tippe das «cis» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "gis", frage: "⚡ Schnell-Check: Tippe das «gis» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "dis", frage: "⚡ Boss-Finale: Tippe das «dis» direkt auf der Klaviatur an!" }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap9_6", 250, "Schwarze-Tasten-Profi! 🏆", "Du beherrschst alle 5 schwarzen Tasten und das Kreuz (♯) meisterhaft!");
      return;
    }
    const akt = aufgaben.at(idx);
    const istFehlt = akt.typ === "fehlt";
    const labels = {};
    if (istFehlt) {
      KAP9_SCHWARZE.forEach((s) => { labels[s.name] = s.name === akt.fehlend ? "?" : s.name; });
    }
    const btns = istFehlt ? `<div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">` +
      mischeZufallKap9(KAP9_SCHWARZE).map((s) =>
        `<button type="button" class="answer-btn" style="background:${s.farbe}; border-color:#ffffff; color:#ffffff; font-size:20px;" onclick="checkKap9BossName('${s.name}', ${s.midi})">${s.name}</button>`
      ).join("") + `</div>` : "";

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>9.5 Schwarze-Tasten-Detektiv (Boss)</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        ${hinweis ? `<div style="font-weight:800; color:#059669; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${akt.frage}</p>
        ${baueKap9KlangKlaviatur({ labelsAufSchwarz: labels, onSchwarzClick: "checkKap9BossName" })}
        ${btns}
      </div>`;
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
