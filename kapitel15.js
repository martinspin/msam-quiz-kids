// =========================================================
// KAPITEL 15: ♭-Töne – Schreibweise & Tastatur
// =========================================================

const KAP15_SCHWARZE = Array.of(
  { name: "des", stamm: "D", stammMidi: 62, kreuz: "cis", midi: 61, gruppe: "2er-Gruppe (links)", farbe: "#0d9488", xIdx: 0 },
  { name: "es",  stamm: "E", stammMidi: 64, kreuz: "dis", midi: 63, gruppe: "2er-Gruppe (rechts)", farbe: "#0284c7", xIdx: 1 },
  { name: "ges", stamm: "G", stammMidi: 67, kreuz: "fis", midi: 66, gruppe: "3er-Gruppe (links)", farbe: "#7c3aed", xIdx: 3 },
  { name: "as",  stamm: "A", stammMidi: 69, kreuz: "gis", midi: 68, gruppe: "3er-Gruppe (Mitte)", farbe: "#db2777", xIdx: 4 },
  { name: "b",   stamm: "H", stammMidi: 71, kreuz: "ais", midi: 70, gruppe: "3er-Gruppe (rechts)", farbe: "#ea580c", xIdx: 5 }
);

function mischeZufallKap15(liste) {
  const kopie = liste.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function setzeKap15SchwarzLabels(containerId, labelsByMidi = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const schwarzeTasten = Array.from(container.querySelectorAll(".msam-klaviatur-wrapper > div")).filter(
    (el) => el.style.position === "absolute"
  );
  KAP15_SCHWARZE.forEach((s, idx) => {
    const taste = schwarzeTasten.at(idx);
    const text = labelsByMidi[s.midi];
    if (!taste || !text) return;
    taste.style.display = "flex";
    taste.style.alignItems = "flex-end";
    taste.style.justifyContent = "center";
    taste.style.paddingBottom = "8px";
    taste.innerHTML = `<span style="font-size:12px; font-weight:900; color:#ffffff; pointer-events:none;">${text}</span>`;
  });
}

function renderKap15Klaviatur(containerId, opts = {}) {
  const {
    highlightMidis = Array.of(),
    zeigeNotennamen = false,
    labelsByMidi = {},
    onSchwarzClick = null
  } = opts;

  baueKlaviatur(containerId, {
    startMidi: 60,
    endMidi: 72,
    highlightMidis,
    zeigeNotennamen,
    onKeyClick: (midi) => {
      const schwarz = KAP15_SCHWARZE.find((s) => s.midi === midi);
      if (schwarz && onSchwarzClick) {
        onSchwarzClick(schwarz.name, midi);
      } else if (typeof klavierAudio !== "undefined") {
        klavierAudio.spieleMidi(midi, 0.5);
      }
    }
  });
  setzeKap15SchwarzLabels(containerId, labelsByMidi);
}

function baueKap15DropKlaviatur(markierteSchwarze = Array.of(), labelsAufSchwarz = {}) {
  const weisse = Array.of(
    { ton: "C", midi: 60 }, { ton: "D", midi: 62 }, { ton: "E", midi: 64 },
    { ton: "F", midi: 65 }, { ton: "G", midi: 67 }, { ton: "A", midi: 69 },
    { ton: "H", midi: 71 }, { ton: "C'", midi: 72 }
  );
  const wBreite = 58, wHoehe = 175, gesamtBreite = weisse.length * wBreite;

  const wSVG = weisse.map((w, i) => `
    <rect x="${i * wBreite}" y="0" width="${wBreite}" height="${wHoehe}" rx="0" ry="7"
          fill="#ffffff" stroke="#1e293b" stroke-width="2"
          style="cursor:pointer;" onclick="klavierAudio.spieleMidi(${w.midi}, 0.5)" />
    <text x="${i * wBreite + wBreite / 2}" y="${wHoehe - 14}" text-anchor="middle"
          font-size="16" font-weight="800" fill="#475569" pointer-events="none">${w.ton}</text>`).join("");

  const sSVG = KAP15_SCHWARZE.map((s) => {
    const sx = (s.xIdx + 1) * wBreite - 18;
    const istMarkiert = markierteSchwarze.includes(s.name);
    const label = labelsAufSchwarz[s.name] || "";
    return `
      <rect x="${sx}" y="0" width="36" height="108" rx="0" ry="6"
            fill="${istMarkiert ? s.farbe : "#0f172a"}" stroke="${istMarkiert ? "#ffffff" : "#020617"}" stroke-width="2"
            style="cursor:pointer; transition:all 0.12s ease;"
            onclick="kap15KlickAufDropTaste('${s.name}', ${s.midi})"
            ondragover="event.preventDefault()"
            ondragenter="this.setAttribute('x', ${sx - 6}); this.setAttribute('width', '48'); this.setAttribute('height', '122'); this.setAttribute('stroke', '#facc15'); this.setAttribute('stroke-width', '4');"
            ondragleave="this.setAttribute('x', ${sx}); this.setAttribute('width', '36'); this.setAttribute('height', '108'); this.setAttribute('stroke', '${istMarkiert ? "#ffffff" : "#020617"}'); this.setAttribute('stroke-width', '2');"
            ondrop="this.setAttribute('x', ${sx}); this.setAttribute('width', '36'); this.setAttribute('height', '108'); kap15DropAufTaste(event, '${s.name}', ${s.midi});" />
      ${label ? `<text x="${sx + 18}" y="88" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff" pointer-events="none">${label}</text>` : ""}`;
  }).join("");

  return `
    <svg viewBox="0 0 ${gesamtBreite} ${wHoehe}" style="width:100%; max-width:480px; height:auto; display:block; margin:12px auto; border-radius:10px; box-shadow:0 4px 12px rgba(15,23,42,0.12); user-select:none;">
      ${wSVG}${sSVG}
    </svg>`;
}
function zeigeKap15Erklaerung(onWeiter) {
  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center;">
      <div class="quiz-meta"><span>Geheimnis des Be (♭)</span><span>Merkkarte ♭</span></div>
      <h2 style="color:#0f766e; margin:4px 0;">Das ♭ zieht einen halben Ton nach links!</h2>
      <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:8px 0;">
        <img src="flat.svg" alt="Be" style="height:54px;" />
        <div style="background:#f0fdfa; border:2px solid #0d9488; border-radius:14px; padding:10px 14px; text-align:left; font-size:15px; line-height:1.55; color:#134e4a;">
          <div>⬅️ <strong>Fahrstuhl nach unten:</strong> Das <strong>♭</strong> macht einen Ton um einen <strong>halben Ton tiefer</strong> (auf dem Klavier: eine Taste nach <strong>links</strong>).</div>
          <div>✨ <strong>Die Endung „-es“:</strong> Aus <strong>D → Des</strong>, <strong>G → Ges</strong>. Bei <strong>E</strong> und <strong>A</strong> fällt das doppelte e weg: <strong>Es</strong> und <strong>As</strong>!</div>
          <div>👑 <strong>Königs-Ausnahme H:</strong> Aus <strong>H + ♭</strong> wird kein Hes, sondern einfach <strong>B</strong>!</div>
        </div>
      </div>
      <div id="kap15-merk-klaviatur" style="max-width:480px; margin:12px auto;"></div>
      <p style="font-size:13px; color:#64748b; margin:2px 0 8px;">Tippe die Tasten oben ruhig einmal zum Anhören an!</p>
      <button type="button" class="btn-primary" style="background:#0d9488;" id="kap15-ok">Verstanden, los geht's! 🚀</button>
    </div>`;

  renderKap15Klaviatur("kap15-merk-klaviatur", {
    highlightMidis: Array.of(61, 63, 66, 68, 70),
    zeigeNotennamen: true,
    labelsByMidi: { 61: "des", 63: "es", 66: "ges", 68: "as", 70: "b" }
  });
  document.getElementById("kap15-ok").onclick = onWeiter;
}

const KAP15_INTROS = {
  1: { titel: "15.1 Das Be (♭) entdecken", icon: "♭", farbe: "#0d9488", text: "Ein <b>Be (♭)</b> vor einer Note funktioniert genau umgekehrt zum Kreuz: Es schiebt den Stammton um einen <b>Halbton nach links (tiefer)</b> auf die schwarze Taste!", merksatz: "💡 <b>Richtungs-Merkhilfe:</b> <b>♭</b> sieht aus wie ein kleiner Bauch nach links → immer <b>einen Schritt nach links (tiefer)</b>!" },
  2: { titel: "15.2 Die ♭-Wort-Fabrik", icon: "🏭", farbe: "#0f766e", text: "Mit einem <b>♭</b> bekommen die Stammtöne die Endung <b>«-es»</b> (oder nur <b>«-s»</b> bei Vokalen): Aus D wird <b>Des</b>, aus G wird <b>Ges</b>, aus E wird <b>Es</b> und aus A wird <b>As</b>.", merksatz: "💡 <b>Achtung Spezial-Ausnahme:</b> Aus <b>H + ♭</b> wird nicht «Hes», sondern einfach nur <b>B</b>!" },
  3: { titel: "15.3 Halbton-Fahrstuhl &amp; ♭-Schatzsuche", icon: "💎", farbe: "#0284c7", text: "Gehe auf der Klaviatur immer von der weissen Stamm-Taste einen halben Ton nach links: Links neben D liegt <b>des</b>, links neben E liegt <b>es</b>, und vor G, A, H liegen <b>ges, as, b</b>!", merksatz: "💡 <b>Gruppen-Trick:</b> Zwillinge = <b>des, es</b> • Drillinge = <b>ges, as, b</b>!" },
  4: { titel: "15.4 ♭-Kärtchen auf Tasten ziehen", icon: "🏷️", farbe: "#7c3aed", text: "Ziehe jedes bunte <b>♭-Kärtchen</b> auf die genau passende schwarze Taste (oder tippe zuerst das Kärtchen und danach die Taste an).", merksatz: "💡 <b>Schnell-Check:</b> Schau immer auf die weisse Taste <b>rechts</b> neben der schwarzen Taste – von ihr hat sie ihren Namen!" },
  5: { titel: "15.5 Geheime Zwillinge (♯ = ♭)", icon: "👯", farbe: "#d97706", text: "Jede schwarze Taste hat <b>zwei Geheimnamen</b>: Von links erhöht trägt sie ein <b>♯</b>, von rechts erniedrigt trägt sie ein <b>♭</b>!", merksatz: "💡 <b>Alle 5 Zwillingspaare:</b> <b>cis = des</b> • <b>dis = es</b> • <b>fis = ges</b> • <b>gis = as</b> • <b>ais = b</b>!" },
  6: { titel: "15.6 Boss-Challenge: ♭-Tasten-Meister", icon: "🏆", farbe: "#e11d48", text: "Im grossen ♭-Finale löst du <b>10 gemischte Detektiv-Rätsel und Schnell-Checks</b> rund um <b>des, es, ges, as</b> und <b>b</b>!", merksatz: "💡 <b>Meister-Regel:</b> Alle 5 ♭-Namen auswendig: <b>Des – Es – Ges – As – B</b>!" }
};

function zeigeKap15Intro(nr, startFn) {
  const info = KAP15_INTROS[nr];
  if (!info) { startFn(); return; }
  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;"><button type="button" class="btn-ghost" onclick="zeigeKapitel(15)">← Zurück zum Kapitel</button></div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#f0fdfa; border:2px solid #99f6e4; border-radius:14px; padding:12px 16px; font-size:14px; color:#134e4a; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap15-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;
  document.getElementById("btn-kap15-intro-start").onclick = () => startFn();
}

function starteKap15Spiel(nummer) {
  if (typeof appMusik !== "undefined") appMusik.stop();
  if (nummer === 1) zeigeKap15Erklaerung(() => starteKap15Regeln());
  if (nummer === 2) starteKap15WortFabrik();
  if (nummer === 3) starteKap15FahrstuhlUndSchatz();
  if (nummer === 4) starteKap15KaertchenZiehen();
  if (nummer === 5) starteKap15Zwillinge();
  if (nummer === 6) starteKap15Boss();
}

function starteKap15Regeln() {
  const fragen = mischeZufallKap15(Array.of(
    { f: "In welche Richtung schiebt das ♭ einen Ton auf dem Klavier?", ok: "links", opt: Array.of("links|⬅️ Einen halben Ton nach links (tiefer)", "rechts|➡️ Einen halben Ton nach rechts (höher)") },
    { f: "Welche Silbe hängt das ♭ normalerweise an den Tonnamen an?", ok: "es", opt: Array.of("es|✨ -es (z. B. Des, Ges)", "is|⚡ -is (z. B. Dis, Gis)") },
    { f: "Was passiert bei E + ♭ (damit kein doppeltes e entsteht)?", ok: "Es", opt: Array.of("Es|✅ Es (nur ein e!)", "Ees|❌ Ees") },
    { f: "Was passiert bei A + ♭?", ok: "As", opt: Array.of("As|✅ As", "Aes|❌ Aes") },
    { f: "Welche besondere Ausnahme gilt bei H + ♭?", ok: "B", opt: Array.of("B|👑 Es wird zu B!", "Hes|❌ Es wird zu Hes") },
    { f: "Aus welchem Stammton entsteht das «Des»?", ok: "D", opt: Array.of("D|D + ♭ = Des", "E|E + ♭ = Es", "C|C") },
    { f: "Aus welchem Stammton entsteht das «B»?", ok: "H", opt: Array.of("H|H + ♭ = B", "B|B", "A|A + ♭ = As") },
    { f: "Welcher Name stimmt für G + ♭?", ok: "Ges", opt: Array.of("Ges|✅ Ges", "Gis|❌ Gis (das wäre G + ♯)") }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= fragen.length) {
      abschliessenSpiel("kap15_1", 100, "♭-Regel-Profi! ✨", "Du kennst die Zauber-Endung -es und die H→B-Ausnahme auswendig!");
      return;
    }
    const q = fragen.at(idx);
    const btns = mischeZufallKap15(q.opt).map((e) => {
      const [v, l] = e.split("|");
      return `<button type="button" class="answer-btn" style="background:#ccfbf1; border-color:#0d9488; color:#134e4a;" onclick="checkKap15_1('${v}')">${l}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.1 Die Zauber-Endung „-es“ &amp; H → B</span><span>${idx + 1} / ${fragen.length}</span></div>
        ${hinweis ? `<div style="font-weight:800; color:#dc2626; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint" style="margin-top:8px;">${q.f}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; max-width:440px; margin:14px auto 0;">${btns}</div>
      </div>`;
  };

  window.checkKap15_1 = (wahl) => {
    if (wahl === fragen.at(idx).ok) { klavierAudio.spieleMidi(67, 0.35); idx++; render(""); }
    else { klavierAudio.spieleQuietsch(); render("Nicht ganz – schau noch einmal auf die Regel und probier es gleich nochmal!"); }
  };
  render();
}
// 15.2 Die ♭-Wort-Fabrik
function starteKap15WortFabrik() {
  const runden = mischeZufallKap15(Array.of(
    { start: "D", ok: "Des", opt: Array.of("Des", "Dis", "D", "Es") },
    { start: "E", ok: "Es",  opt: Array.of("Es", "Ees", "Des", "B") },
    { start: "G", ok: "Ges", opt: Array.of("Ges", "Gis", "As", "Des") },
    { start: "A", ok: "As",  opt: Array.of("As", "Aes", "Es", "B") },
    { start: "H", ok: "B",   opt: Array.of("B", "Hes", "Bes", "As") },
    { start: "D", ok: "Des", opt: Array.of("Des", "B", "Ges", "As") },
    { start: "H", ok: "B",   opt: Array.of("B", "Hes", "Es", "Des") },
    { start: "E", ok: "Es",  opt: Array.of("Es", "Ees", "As", "Ges") },
    { start: "A", ok: "As",  opt: Array.of("As", "Aes", "Ges", "Des") },
    { start: "G", ok: "Ges", opt: Array.of("Ges", "Gis", "Des", "Es") }
  ));
  let idx = 0;

  const render = (hinweis = "Schicke den Ton durch die ♭-Maschine! Welcher Name kommt heraus?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_2", 120, "♭-Wort-Fabrik-Meister! 🏭", "Alle Buchstaben-Regeln (Des, Es, Ges, As, B) laufen wie geschmiert!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap15(r.opt).map((o) =>
      `<button type="button" class="answer-btn" style="background:#f0fdfa; border-color:#0d9488; color:#134e4a; font-size:22px;" onclick="checkKap15_2('${o}')">${o}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.2 Die ♭-Wort-Fabrik</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="display:flex; justify-content:center; align-items:center; gap:14px; margin:16px 0; font-size:34px; font-weight:900; color:#0f766e;">
          <span style="background:#ccfbf1; padding:10px 22px; border-radius:14px; border:2px solid #0d9488;">${r.start}</span>
          <span>+</span>
          <img src="flat.svg" alt="Be" style="height:46px;" />
          <span>=</span>
          <span style="background:#fef3c7; padding:10px 22px; border-radius:14px; border:2px dashed #f59e0b; color:#b45309;">?</span>
        </div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(4, 1fr); margin-top:14px;">${btns}</div>
      </div>`;
  };

  window.checkKap15_2 = (wahl) => {
    const r = runden.at(idx);
    if (wahl === r.ok) { klavierAudio.spieleMidi(69, 0.35); idx++; render("Volltreffer! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Nicht ganz! Aus ${r.start} + ♭ wird «${r.ok}»!`); }
  };
  render();
}

// 15.3 Halbton-Fahrstuhl nach unten & ♭-Schatzsuche
function starteKap15FahrstuhlUndSchatz() {
  const runden = mischeZufallKap15(Array.of(
    { modus: "zauber", stammMidi: 62, ziel: "des", frage: "♭-Zauber auf D! Tippe die schwarze Taste einen halben Ton tiefer (links) an!" },
    { modus: "zauber", stammMidi: 64, ziel: "es",  frage: "♭-Zauber auf E! Welche schwarze Taste liegt direkt links neben E?" },
    { modus: "zauber", stammMidi: 67, ziel: "ges", frage: "♭-Zauber auf G! Tippe G + ♭ (= ges) links daneben an!" },
    { modus: "zauber", stammMidi: 69, ziel: "as",  frage: "♭-Zauber auf A! Tippe A + ♭ (= as) links daneben an!" },
    { modus: "zauber", stammMidi: 71, ziel: "b",   frage: "♭-Zauber auf H! Tippe H + ♭ (= b) links daneben an!" },
    { modus: "schatz", ziel: "des", frage: "💎 Schatzsuche: Wo versteckt sich das «des»?" },
    { modus: "schatz", ziel: "es",  frage: "💎 Schatzsuche: Wo versteckt sich das «es»?" },
    { modus: "schatz", ziel: "ges", frage: "💎 Schatzsuche: Wo versteckt sich das «ges»?" },
    { modus: "schatz", ziel: "as",  frage: "💎 Schatzsuche: Wo versteckt sich das «as»?" },
    { modus: "schatz", ziel: "b",   frage: "💎 Schatzsuche: Wo versteckt sich das «b»?" }
  ));
  let idx = 0, letzterFund = "", gesperrt = false;

  const render = (hinweis = "") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_3", 140, "♭-Tasten-Entdecker! 💎", "Du findest alle 5 ♭-Töne (des, es, ges, as, b) blitzschnell!");
      return;
    }
    const r = runden.at(idx);
    const edelsteine = runden.map((_, i) => i < idx ? "💎" : "▫️").join(" ");
    const fundInfo = KAP15_SCHWARZE.find((s) => s.name === letzterFund);
    const highlights = Array.of();
    if (r.modus === "zauber") highlights.push(r.stammMidi);
    if (fundInfo) highlights.push(fundInfo.midi);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.3 Halbton-Fahrstuhl &amp; ♭-Schatzsuche</span><span>${idx + 1} / ${runden.length}</span></div>
        <div style="font-size:22px; letter-spacing:2px; margin:6px 0; background:#f8fafc; border-radius:12px; padding:6px;">${edelsteine}</div>
        ${hinweis ? `<div style="font-weight:800; color:#0d9488; margin-top:4px;">${hinweis}</div>` : ""}
        <p class="quiz-hint" style="font-size:19px; margin-top:4px;">${r.frage}</p>
        <div id="kap15-3-klaviatur" style="max-width:480px; margin:12px auto;"></div>
      </div>`;

    renderKap15Klaviatur("kap15-3-klaviatur", {
      highlightMidis: highlights,
      zeigeNotennamen: true,
      labelsByMidi: fundInfo ? { [fundInfo.midi]: "💎 " + fundInfo.name } : {},
      onSchwarzClick: (tonName, midi) => {
        if (gesperrt) return;
        klavierAudio.spieleMidi(midi, 0.55);
        if (tonName === r.ziel) {
          gesperrt = true;
          letzterFund = tonName;
          render(`💎 Gefunden! Das ist ${tonName}!`);
          setTimeout(() => { letzterFund = ""; gesperrt = false; idx++; render(); }, 1300);
        } else {
          klavierAudio.spieleQuietsch();
          const info = KAP15_SCHWARZE.find((s) => s.name === r.ziel);
          render(`❌ Das war ${tonName}. Gesucht ist ${r.ziel} (links neben ${info.stamm}, ${info.gruppe})!`);
        }
      }
    });
  };
  render();
}
// 15.4 ♭-Kärtchen auf die schwarzen Tasten ziehen
function starteKap15KaertchenZiehen() {
  const aufgaben = mischeZufallKap15(Array.of(
    Array.of("des", "ges"), Array.of("es", "as"),
    Array.of("des", "es", "b"), Array.of("ges", "as", "b"),
    Array.of("des", "es", "ges", "as", "b")
  ));
  let rundeIdx = 0, geloest = {}, ausgewaehlt = "";

  const render = (hinweis = "Ziehe ein ♭-Kärtchen auf die passende schwarze Taste (oder tippe erst Kärtchen, dann Taste)!") => {
    if (rundeIdx >= aufgaben.length) {
      abschliessenSpiel("kap15_4", 160, "♭-Beschrifter-Profi! 🏷️", "Alle 5 ♭-Töne sitzen exakt auf der richtigen schwarzen Taste!");
      return;
    }
    const offene = aufgaben.at(rundeIdx).filter((t) => !geloest[t]);
    const kaertchenHTML = mischeZufallKap15(offene).map((t) => {
      const info = KAP15_SCHWARZE.find((s) => s.name === t);
      const istAktiv = ausgewaehlt === t;
      return `
        <div draggable="true"
             ondragstart="event.dataTransfer.setData('text/plain', '${t}'); kap15WaehleKaertchen('${t}', false);"
             onclick="kap15WaehleKaertchen('${t}', true)"
             style="padding:12px 22px; border-radius:14px; background:${info.farbe}; color:#ffffff;
                    font-weight:900; font-size:22px; cursor:grab; user-select:none;
                    border:3px solid ${istAktiv ? "#0f172a" : "#ffffff"};
                    transform:${istAktiv ? "scale(1.1)" : "scale(1)"};">🏷️ ${t}</div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.4 ♭-Kärtchen auf Tasten ziehen</span><span>Runde ${rundeIdx + 1} / ${aufgaben.length}</span></div>
        <p class="quiz-hint">${hinweis}</p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; min-height:62px; margin:10px 0;">${kaertchenHTML}</div>
        ${baueKap15DropKlaviatur(Object.keys(geloest), geloest)}
      </div>`;
  };

  const pruefeZuordnung = (kaertchen, tasteName, midi) => {
    if (!kaertchen) { klavierAudio.spieleMidi(midi, 0.45); render("Wähle zuerst oben ein buntes ♭-Kärtchen aus! 🏷️"); return; }
    if (kaertchen === tasteName) {
      klavierAudio.spieleMidi(midi, 0.6);
      geloest[tasteName] = tasteName;
      ausgewaehlt = "";
      if (aufgaben.at(rundeIdx).every((t) => geloest[t])) {
        setTimeout(() => { rundeIdx++; geloest = {}; render("Runde komplett! Weiter geht's! 🎉"); }, 550);
        render(`Perfekt! ${tasteName} sitzt! ✅`);
      } else render(`Klasse! ${tasteName} ist eingerastet! ✅`);
    } else {
      klavierAudio.spieleQuietsch();
      const info = KAP15_SCHWARZE.find((s) => s.name === kaertchen);
      render(`Das war ${tasteName}. Das Kärtchen «${kaertchen}» liegt links neben ${info.stamm}!`);
    }
  };

  window.kap15WaehleKaertchen = (ton, neu) => { ausgewaehlt = ton; if (neu) render(`Kärtchen «${ton}» gewählt – tippe jetzt die schwarze Taste an!`); };
  window.kap15DropAufTaste = (ev, tasteName, midi) => { ev.preventDefault(); pruefeZuordnung(ev.dataTransfer.getData("text/plain") || ausgewaehlt, tasteName, midi); };
  window.kap15KlickAufDropTaste = (tasteName, midi) => pruefeZuordnung(ausgewaehlt, tasteName, midi);
  render();
}

// 15.5 Geheime Zwillinge (♯ = ♭)
function starteKap15Zwillinge() {
  const runden = mischeZufallKap15(Array.of(
    { kreuz: "cis", be: "des", midi: 61 }, { kreuz: "dis", be: "es",  midi: 63 },
    { kreuz: "fis", be: "ges", midi: 66 }, { kreuz: "gis", be: "as",  midi: 68 },
    { kreuz: "ais", be: "b",   midi: 70 }, { kreuz: "cis", be: "des", midi: 61 },
    { kreuz: "fis", be: "ges", midi: 66 }, { kreuz: "ais", be: "b",   midi: 70 },
    { kreuz: "dis", be: "es",  midi: 63 }, { kreuz: "gis", be: "as",  midi: 68 }
  ));
  let idx = 0;

  const render = (hinweis = "Dieselbe schwarze Taste hat zwei Namen! Welcher ♭-Name gehört zu diesem ♯-Ton?") => {
    if (idx >= runden.length) {
      abschliessenSpiel("kap15_5", 180, "Zwillings-Detektiv! 👯", "cis=des, dis=es, fis=ges, gis=as, ais=b – du durchschaust alle Geheimnamen!");
      return;
    }
    const r = runden.at(idx);
    const btns = mischeZufallKap15(KAP15_SCHWARZE).map((s) =>
      `<button type="button" class="answer-btn" style="background:#ccfbf1; border-color:#0d9488; color:#134e4a; font-size:21px;" onclick="checkKap15_5('${s.name}', ${s.midi})">${s.name}</button>`
    ).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.5 Geheime Zwillinge (♯ = ♭)</span><span>${idx + 1} / ${runden.length}</span></div>
        <h2 style="color:#0f766e; margin:6px 0;">${r.kreuz} (♯) = ? (♭)</h2>
        <div id="kap15-5-klaviatur" style="max-width:480px; margin:12px auto;"></div>
        <p class="quiz-hint">${hinweis}</p>
        <div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">${btns}</div>
      </div>`;

    renderKap15Klaviatur("kap15-5-klaviatur", {
      highlightMidis: Array.of(r.midi),
      zeigeNotennamen: true,
      labelsByMidi: { [r.midi]: r.kreuz }
    });
  };

  window.checkKap15_5 = (wahl, midi) => {
    const r = runden.at(idx);
    klavierAudio.spieleMidi(midi, 0.5);
    if (wahl === r.be) { idx++; render("Stimmt genau! ✅"); }
    else { klavierAudio.spieleQuietsch(); render(`Schau auf die markierte Taste: ${r.kreuz} heisst mit ♭ «${r.be}»!`); }
  };
  render();
}

// 15.6 Boss-Challenge: ♭-Tasten-Meister
function starteKap15Boss() {
  const aufgaben = mischeZufallKap15(Array.of(
    { typ: "fehlt", fehlend: "ges", frage: "🕵️ Detektiv-Rätsel: Welcher ♭-Name fehlt beim «?»?" },
    { typ: "fehlt", fehlend: "des", frage: "🕵️ Detektiv-Rätsel: Welche Zwillings-Taste trägt noch das «?»?" },
    { typ: "fehlt", fehlend: "b",   frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt ganz rechts beim «?»?" },
    { typ: "fehlt", fehlend: "es",  frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt direkt links neben E beim «?»?" },
    { typ: "fehlt", fehlend: "as",  frage: "🕵️ Detektiv-Rätsel: Welche Taste fehlt mitten in den Drillingen beim «?»?" },
    { typ: "taste", ziel: "ges", frage: "⚡ Schnell-Check: Tippe das «ges» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "b",   frage: "⚡ Schnell-Check: Tippe das «b» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "des", frage: "⚡ Schnell-Check: Tippe das «des» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "as",  frage: "⚡ Schnell-Check: Tippe das «as» direkt auf der Klaviatur an!" },
    { typ: "taste", ziel: "es",  frage: "⚡ Boss-Finale: Tippe das «es» direkt auf der Klaviatur an!" }
  ));
  let idx = 0;

  const render = (hinweis = "") => {
    if (idx >= aufgaben.length) {
      abschliessenSpiel("kap15_6", 220, "♭-Tasten-Meister! 🏆", "Du beherrschst alle 5 ♭-Töne (Schreibweise & Tastatur) wie ein Profi!");
      return;
    }
    const akt = aufgaben.at(idx);
    const istFehlt = akt.typ === "fehlt";
    const labelsByMidi = {};
    if (istFehlt) KAP15_SCHWARZE.forEach((s) => { labelsByMidi[s.midi] = s.name === akt.fehlend ? "?" : s.name; });

    const btns = istFehlt ? `<div class="answer-grid" style="grid-template-columns:repeat(5, 1fr); margin-top:14px;">` +
      mischeZufallKap15(KAP15_SCHWARZE).map((s) =>
        `<button type="button" class="answer-btn" style="background:${s.farbe}; border-color:#ffffff; color:#ffffff; font-size:20px;" onclick="checkKap15Boss('${s.name}', ${s.midi})">${s.name}</button>`
      ).join("") + `</div>` : "";

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>15.6 Boss-Challenge: ♭-Tasten-Meister</span><span>${idx + 1} / ${aufgaben.length}</span></div>
        ${hinweis ? `<div style="font-weight:800; color:#0d9488; margin:4px 0;">${hinweis}</div>` : ""}
        <p class="quiz-hint">${akt.frage}</p>
        <div id="kap15-boss-klaviatur" style="max-width:480px; margin:12px auto;"></div>
        ${btns}
      </div>`;

    renderKap15Klaviatur("kap15-boss-klaviatur", {
      zeigeNotennamen: true,
      labelsByMidi,
      onSchwarzClick: (tonName, midi) => window.checkKap15Boss(tonName, midi)
    });
  };

  window.checkKap15Boss = (tonName, midi) => {
    const akt = aufgaben.at(idx);
    const gesucht = akt.fehlend || akt.ziel;
    klavierAudio.spieleMidi(midi, 0.55);
    if (tonName === gesucht) { idx++; render("Boss-Punkt geholt! ✅"); }
    else {
      klavierAudio.spieleQuietsch();
      const info = KAP15_SCHWARZE.find((s) => s.name === gesucht);
      render(`Fast! Gesucht war ${gesucht} (${info.stamm} + ♭, ${info.gruppe}).`);
    }
  };
  render();
}
