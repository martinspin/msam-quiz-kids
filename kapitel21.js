// =========================================================
// KAPITEL 21: Die Dur-Tonleiter (C-Dur, G-Dur & F-Dur)
// =========================================================

const K21_C = Array.of({ n: "c’", s: -2, m: 60 }, { n: "d’", s: -1, m: 62 }, { n: "e’", s: 0, m: 64 }, { n: "f’", s: 1, m: 65 }, { n: "g’", s: 2, m: 67 }, { n: "a’", s: 3, m: 69 }, { n: "h’", s: 4, m: 71 }, { n: "c’’", s: 5, m: 72 });
const K21_G = Array.of({ n: "g’", s: 2, m: 67 }, { n: "a’", s: 3, m: 69 }, { n: "h’", s: 4, m: 71 }, { n: "c’’", s: 5, m: 72 }, { n: "d’’", s: 6, m: 74 }, { n: "e’’", s: 7, m: 76 }, { n: "fis’’", s: 8, m: 78, vz: "#" }, { n: "g’’", s: 9, m: 79 });
const K21_F = Array.of({ n: "f’", s: 1, m: 65 }, { n: "g’", s: 2, m: 67 }, { n: "a’", s: 3, m: 69 }, { n: "b’", s: 4, m: 70, vz: "b" }, { n: "c’’", s: 5, m: 72 }, { n: "d’’", s: 6, m: 74 }, { n: "e’’", s: 7, m: 76 }, { n: "f’’", s: 8, m: 77 });
const K21_PLAN = Array.of("G", "G", "H", "G", "G", "G", "H");

function spieleK21(m, d = 0.5) {
  if (typeof klavierAudio === "undefined") return;
  if (klavierAudio.spieleMidi) klavierAudio.spieleMidi(m, d);
  else if (klavierAudio.spieleTon) klavierAudio.spieleTon(m, d);
  else if (klavierAudio.playNote) klavierAudio.playNote(m, d);
}

function spieleLeiterK21(toene) {
  let zeit = 0;
  toene.forEach((m, k) => {
    const lang = k === 3 || k === toene.length - 1;
    setTimeout(() => spieleK21(m, lang ? 1.15 : 0.55), zeit);
    zeit += k === 3 ? 1050 : 600;
  });
}

function notenK21(id, l, akt = -1, col = "#2563eb") {
  renderNotenSystem(id, {
    schluessel: "violin",
    noten: l.map((t, i) => ({ stufe: t.s, kreuz: t.vz === "#", be: t.vz === "b", farbe: i === akt ? col : "#1e293b", mitHals: true }))
  });
}

const KAP21_INTROS = {
  1: {
    titel: "21.1 Gehör-Check: Der Tetrachord (4er-Baustein) (G – G – H)",
    icon: "🎧",
    farbe: "#2563eb",
    text: "Jede Dur-Tonleiter startet mit einem fröhlichen <b>Tetrachord (4er-Baustein)</b> aus zwei Ganztonschritten und einem kleinen Halbtonschritt am Ende (<b>G – G – H</b>): Aufwärts landet der 4. Ton weich auf der Spitze – abwärts rutscht dieser <b>Gleitton (4 → 3)</b> sanft einen Halbton hinunter!",
    merksatz: "💡 <b>Hör-Tipp:</b> Achte auf die <b>gelbe 4</b>: Stimmt der winzige Halbtonschritt zwischen <b>3 und 4</b>, klingt es sofort fröhlich nach Dur!",
    leiter: K21_C.slice(0, 4),
    toene: Array.of(60, 62, 64, 65)
  },
  2: {
    titel: "21.2 Die Tonleiter-Treppe (Bauplan 4 + 4)",
    icon: "🪜",
    farbe: "#0284c7",
    text: "Eine ganze Dur-Tonleiter aus 8 Tönen besteht aus <b>zwei gleichen Tetrachorden (4er-Bausteinen) (G – G – H)</b>, die in der Mitte durch eine <b>Ganzton-Brücke (G)</b> verbunden sind!",
    merksatz: "💡 <b>Geheimformel:</b> <b>G – G – H</b> (1. Baustein) + <b>G</b> (Brücke 4→5) + <b>G – G – H</b> (2. Baustein) → Halbtonschritte liegen immer bei <b>3–4</b> und <b>7–8</b>!",
    leiter: K21_C,
    toene: Array.of(60, 62, 64, 65, 67, 69, 71, 72)
  },
  3: {
    titel: "21.3 C-Dur: Zwei fertige Tetrachorde (4er-Bausteine) ohne Vorzeichen",
    icon: "🎹",
    farbe: "#0d9488",
    text: "In <b>C-Dur</b> passen alle weissen Tasten von <b>c’ bis c’’</b> ganz ohne Vorzeichen! Der <b>1. Baustein</b> ist <code>c’–d’–e’–f’</code> (Gleitton <b>f’</b>) und der <b>2. Baustein</b> ist <code>g’–a’–h’–c’’</code> (Leitton <b>h’</b>).",
    merksatz: "💡 <b>C-Dur-Kompass:</b> Die <b>blaue Trennlinie</b> auf der Klaviatur teilt deine 8 Tasten genau in den 1. und den 2. Tetrachord (4er-Baustein)!",
    leiter: K21_C,
    toene: Array.of(60, 62, 64, 65, 67, 69, 71, 72)
  },
  4: {
    titel: "21.4 G-Dur &amp; das Kreuz (#) für Fis",
    icon: "⚡",
    farbe: "#dc2626",
    text: "Starten wir auf <b>g’</b>, ist der 1. Baustein (<code>g’–a’–h’–c’’</code>) schon fertig! Oben im 2. Baustein braucht der Leitton aber ein <b>Kreuz (#)</b>, damit aus <code>f’’</code> die schwarze Taste <b>fis’’</b> wird und strahlend ins Ziel <b>g’’</b> zieht!",
    merksatz: "💡 <b>Vorzeichen-Trick:</b> Erst lernst du <b>fis’’</b> mit dem <b>#</b> direkt vor der Note (Teil A) – danach als <b>Generalvorzeichen</b> ganz vorne am Schlüssel (Teil B)!",
    leiter: K21_G,
    toene: Array.of(67, 69, 71, 72, 74, 76, 78, 79)
  },
  5: {
    titel: "21.5 F-Dur &amp; das Be (♭) für B",
    icon: "🛝",
    farbe: "#7c3aed",
    text: "Starten wir auf <b>f’</b>, ist der obere 2. Baustein (<code>c’’–d’’–e’’–f’’</code>) schon fertig! Unten im 1. Baustein braucht der 4. Ton ein <b>Be (♭)</b>, damit aus <code>h’</code> die schwarze Taste <b>b’</b> wird und weich auf <b>a’</b> herunterrutscht!",
    merksatz: "💡 <b>F-Dur-Merksatz:</b> <b>F-Dur hat ein Be (♭)</b> – dadurch wird jedes <b>h’</b> automatisch zum tiefen <b>b’</b>!",
    leiter: K21_F,
    toene: Array.of(65, 67, 69, 70, 72, 74, 76, 77)
  },
  6: {
    titel: "21.6 Boss-Challenge: Tonleiter-Champion! 🏆",
    icon: "🏆",
    farbe: "#e11d48",
    text: "Im grossen Tonleiter-Finale beweist du dein Wissen über <b>C-Dur, G-Dur und F-Dur</b> in <b>10 Quiz-Runden</b> mit <b>3 Herzen ❤️❤️❤️</b>!",
    merksatz: "💡 <b>Champion-Spickzettel:</b> C-Dur = <b>0 Vorzeichen</b> • G-Dur = <b>1 ♯ (Fis)</b> • F-Dur = <b>1 ♭ (B)</b> • Halbtonschritte immer <b>3–4 &amp; 7–8</b>!",
    leiter: K21_C,
    toene: Array.of(60, 62, 64, 65, 67, 69, 71, 72)
  }
};

function zeigeKap21Intro(nr, startFn) {
  const info = KAP21_INTROS[nr];
  if (!info) { startFn(); return; }

  document.getElementById("main-content").innerHTML = `
    <div style="max-width:780px; margin:0 auto; padding:14px 14px 0;">
      <button type="button" class="btn-ghost" onclick="zeigeKapitel(21)">← Zurück zum Kapitel</button>
    </div>
    <div style="max-width:780px; margin:0 auto; padding:14px; text-align:center;">
      <div class="card" style="border-top:6px solid ${info.farbe}; padding:26px 22px;">
        <div style="font-size:46px; margin-bottom:6px;">${info.icon}</div>
        <h2 style="margin-bottom:10px; color:#0f172a;">${info.titel}</h2>
        <div id="kap21-intro-noten" style="margin:6px 0;"></div>
        <div style="margin:6px 0 12px;">
          <button type="button" class="btn-ghost" id="btn-kap21-intro-hoeren">🔊 Beispiel anhören</button>
        </div>
        <p style="font-size:16px; line-height:1.55; color:#334155; max-width:560px; margin:0 auto 14px;">${info.text}</p>
        <div style="background:#eff6ff; border:2px solid #bfdbfe; border-radius:14px; padding:12px 16px; font-size:14px; color:#1e3a8a; max-width:560px; margin:0 auto 16px;">${info.merksatz}</div>
        <button type="button" class="btn-primary" style="background:${info.farbe}; font-size:17px; padding:12px 28px;" id="btn-kap21-intro-start">Alles klar, los geht’s! ▶</button>
      </div>
    </div>`;

  notenK21("kap21-intro-noten", info.leiter, -1, info.farbe);
  document.getElementById("btn-kap21-intro-hoeren").onclick = () => spieleLeiterK21(info.toene);
  document.getElementById("btn-kap21-intro-start").onclick = () => startFn();
}
// 21.1 Gehör-Check: 5x Tetrachord (4er-Baustein) aufwärts & 5x Gleitton (4→3) abwärts
function starteKap21Hoeren(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(1, () => starteKap21Hoeren(true)); return; }

  const runden = Array.of(
    { ab: false, ok: true, m: Array.of(60, 62, 64, 65), t: "Fröhliches Dur (G-G-H) – der 4. Ton landet weich auf der Spitze!" },
    { ab: false, ok: false, m: Array.of(60, 62, 63, 65), t: "Der 3. Ton war zu tief und klang traurig!" },
    { ab: false, ok: false, m: Array.of(60, 62, 64, 66), t: "Der 4. Ton lag zu hoch und klang zu spitz!" },
    { ab: false, ok: false, m: Array.of(60, 61, 63, 65), t: "Der 2. Ton ist schon am Start zu tief abgestürzt!" },
    { ab: false, ok: true, m: Array.of(67, 69, 71, 72), t: "Strahlendes Dur (G-G-H)!" },
    { ab: true, ok: true, m: Array.of(65, 64, 62, 60), t: "Weich gerutscht! Der Gleitton (4) gleitet sanft auf den 3. Ton!" },
    { ab: true, ok: false, m: Array.of(66, 64, 62, 60), t: "Der 4. Ton lag zu hoch und hat nicht weich gerutscht!" },
    { ab: true, ok: true, m: Array.of(72, 71, 69, 67), t: "Perfekt! Der Gleitton (4) rutscht einen winzigen Halbton auf die 3!" },
    { ab: true, ok: false, m: Array.of(65, 63, 62, 60), t: "Der 3. Ton war zu tief – da stolpert die Rutsche!" },
    { ab: true, ok: true, m: Array.of(70, 69, 67, 65), t: "Super! Auch in F-Dur rutscht der Gleitton (4) weich auf die 3!" }
  );
  let i = 0;

  const spieleLangsam = () => {
    const r = runden.at(i);
    r.m.forEach((m, k) => {
      setTimeout(() => {
        spieleK21(m, k === 3 ? 1.1 : 0.65);
        const stufe = r.ab ? 4 - k : k + 1;
        document.querySelectorAll(".k21-dot").forEach((p) => {
          const n = Number(p.dataset.n);
          p.style.background = n === stufe ? (n === 4 ? "#f59e0b" : "#2563eb") : (n === 4 ? "#fef3c7" : "#e2e8f0");
        });
      }, k * 700);
    });
  };

  const show = (fb = "") => {
    if (i >= 10) return abschliessenSpiel("kap21_1", 100, "Tetrachord (4er-Baustein)-Profi! 🎧⭐", "Du hörst sofort, ob der Tetrachord (4er-Baustein) (G-G-H) und der Gleitton (4→3) stimmen!");
    const r = runden.at(i);
    const ziele = r.ab ? Array.of(4, 3, 2, 1) : Array.of(1, 2, 3, 4);
    const dots = ziele.map((n) => `<span class="k21-dot" data-n="${n}" style="width:32px; height:32px; line-height:32px; border-radius:999px; background:${n === 4 ? "#fef3c7" : "#e2e8f0"}; border:${n === 4 ? "2px solid #f59e0b" : "none"}; font-weight:900; font-size:15px; display:inline-block;">${n}</span>`).join("");
    const titel = r.ab ? "⬇️ Abwärts: Rutscht der Gleitton (4) weich auf (3)?" : "⬆️ Aufwärts: Klingt der Tetrachord (4er-Baustein) fröhlich nach Dur?";

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>21.1 Gehör-Check (Tetrachord (4er-Baustein))</span><span>${i + 1} / 10</span></div>
        <h2>${titel} 🎧</h2>
        <div style="display:flex; justify-content:center; gap:10px; margin:12px 0;">${dots}</div>
        <button type="button" class="btn-primary" style="background:#2563eb; margin:8px auto;" onclick="k21Play1()">🔊 Langsam nochmals hören</button>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || (r.ab ? "Achte auf die gelbe 4: Sie rutscht einen winzigen Halbton zur 3!" : "Hör auf alle 4 Töne (G - G - H)!")}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:8px;">
          <button type="button" class="answer-btn" onclick="k21A1(true)">☀️ Ja, echtes Dur!</button>
          <button type="button" class="answer-btn" onclick="k21A1(false)">🤨 Nein, klingt fremd!</button>
        </div>
      </div>`;
    setTimeout(spieleLangsam, 300);
  };

  window.k21Play1 = spieleLangsam;
  window.k21A1 = (w) => {
    const r = runden.at(i);
    if (w === r.ok) { i++; show(r.t + " ✅"); }
    else { klavierAudio?.spieleQuietsch?.(); show("Hör nochmal hin: " + r.t + " ❌"); }
  };
  show();
}
// 21.2 Die Tonleiter-Treppe (Erst entdecken, dann 10 Runden)
function starteKap21Bauplan(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(2, () => starteKap21Bauplan(true)); return; }

  const fragen = Array.of(
    { s: 0, block: "1. Baustein (unten)", p: "1. → 2. Ton (c’ → d’)", t: "G", info: "Zwischen c’ und d’ liegt cis’ → Ganzton (G)!" },
    { s: 1, block: "1. Baustein (unten)", p: "2. → 3. Ton (d’ → e’)", t: "G", info: "Zwischen d’ und e’ liegt dis’ → Ganzton (G)!" },
    { s: 2, block: "1. Baustein (unten)", p: "3. → 4. Ton (e’ → f’ – Gleitton!)", t: "H", info: "Keine schwarze Taste! Der Gleitton (4) liegt nur einen Halbton (H) über der 3!" },
    { s: 3, block: "Die Brücke in der Mitte", p: "4. → 5. Ton (f’ → g’)", t: "G", info: "Ein Ganzton (G) verbindet den 1. und den 2. Tetrachord (4er-Baustein) wie eine Brücke!" },
    { s: 4, block: "2. Baustein (oben)", p: "5. → 6. Ton (g’ → a’)", t: "G", info: "Der 2. Baustein startet genau gleich wie der 1. → Ganzton (G)!" },
    { s: 5, block: "2. Baustein (oben)", p: "6. → 7. Ton (a’ → h’)", t: "G", info: "Auch der zweite Schritt im 2. Baustein ist ein Ganzton (G)!" },
    { s: 6, block: "2. Baustein (oben)", p: "7. → 8. Ton (h’ → c’’ – Leitton!)", t: "H", info: "Der Leitton (7) liegt nur einen Halbton (H) unter dem Zielton (8)!" },
    { s: 3, block: "Baukasten-Check", p: "Was liegt genau zwischen den zwei en (4er-Bausteinen) (4. → 5. Ton)?", t: "G", info: "Immer eine Ganzton-Brücke (G)!" },
    { s: 2, block: "Gleitton-Check", p: "Wie gross ist der Schritt unter dem Gleitton (3. → 4. Ton)?", t: "H", info: "Ein winziger Halbton (H), damit der Gleitton (4) weich auf die 3 rutscht!" },
    { s: 6, block: "Leitton-Check", p: "Wie gross ist der Schritt vom Leitton ins Ziel (7. → 8. Ton)?", t: "H", info: "Ein winziger Halbton (H), damit der Leitton (7) stark ins Ziel (8) zieht!" }
  );
  let i = -1;
  const spieleFolge = spieleLeiterK21;

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>21.2 Erst entdecken</span><span>Bauplan der Dur-Tonleiter</span></div>
          <h2>So ist jede Dur-Tonleiter gebaut 🪜✨</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Eine Dur-Tonleiter hat 8 Töne und besteht aus <strong>zwei gleichen Tetrachord (4er-Baustein)en</strong> mit einer <strong>Ganzton-Brücke (G)</strong> genau in der Mitte:
          </p>
          <div style="background:#f8fafc; border:2px solid #cbd5e1; border-radius:12px; padding:10px; margin:8px 0; font-weight:900; font-size:15px;">
            1. Baustein (1–4): <span style="color:#2563eb;">G – G – H</span> &nbsp;|&nbsp; Brücke (4→5): <span style="color:#0f172a;">G</span> &nbsp;|&nbsp; 2. Baustein (5–8): <span style="color:#2563eb;">G – G – H</span>
          </div>
          <p style="font-size:14px; line-height:1.5; margin:8px 0;">
            🥾 <strong>G = Ganzton</strong> (eine Taste liegt dazwischen)<br>
            👟 <strong>H = Halbton</strong> (direkte Nachbartaste – beim <strong>Gleitton 3–4</strong> und <strong>Leitton 7–8</strong>!)
          </p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:10px 0;">
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo2(0)">🔊 1. Baustein (c’–f’)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo2(1)">🔊 2. Baustein (g’–c’’)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo2(2)">🪜 Ganze Leiter hören</button>
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k21Start2()">Alles klar – Treppe bauen! ▶️</button>
        </div>`;
      return;
    }

    if (i >= 10) return abschliessenSpiel("kap21_2", 100, "Treppen-Baumeister:in! 🪜✨", "Du kennst den Bauplan aus zwei en (4er-Bausteinen) (G-G-H) und der Ganzton-Brücke!");
    const akt = fragen.at(i);
    const bar = K21_PLAN.map((b, k) => {
      const aktiv = k === akt.s;
      const offen = i < 7 && k < i;
      const bg = aktiv ? "#fef08a" : (k === 3 ? "#dbeafe" : (offen && b === "H" ? "#fecdd3" : "#e2e8f0"));
      const brd = aktiv ? "#ca8a04" : (k === 3 ? "#2563eb" : "#94a3b8");
      const lbl = aktiv ? "?" : (offen ? b : (k === 3 ? "Brücke" : `${k + 1}→${k + 2}`));
      return `<div style="flex:1; padding:7px 2px; border-radius:8px; background:${bg}; border:2px solid ${brd}; font-weight:900; font-size:12px;">${lbl}</div>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>21.2 Tonleiter-Treppe</span><span>${i + 1} / 10</span></div>
        <h2>${akt.block}: Ganzton (G) oder Halbton (H)? 🪜</h2>
        <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:900; color:#475569; margin-top:6px;">
          <span>◀ 1. Baustein (G-G-H) ▶</span><span>Brücke</span><span>◀ 2. Baustein (G-G-H) ▶</span>
        </div>
        <div style="display:flex; gap:4px; margin:6px 0 10px;">${bar}</div>
        <p style="font-size:17px; font-weight:900; margin:6px 0;">${akt.p}</p>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Zwei gleiche Tetrachorde (4er-Bausteine) (G-G-H) + Ganzton-Brücke (G) in der Mitte!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:8px;">
          <button type="button" class="answer-btn" onclick="k21A2('G')">🥾 Ganzton (G)</button>
          <button type="button" class="answer-btn" onclick="k21A2('H')">👟 Halbton (H)</button>
        </div>
      </div>`;
  };

  window.k21Demo2 = (nr) => {
    if (nr === 0) spieleFolge(Array.of(60, 62, 64, 65));
    else if (nr === 1) spieleFolge(Array.of(67, 69, 71, 72));
    else spieleFolge(Array.of(60, 62, 64, 65, 67, 69, 71, 72));
  };
  window.k21Start2 = () => { i = 0; show(); };
  window.k21A2 = (w) => {
    const akt = fragen.at(i);
    if (w === akt.t) {
      spieleK21(w === "G" ? 62 : 65, 0.35);
      i++;
      show(akt.info + " ✅");
    } else {
      klavierAudio?.spieleQuietsch?.();
      show("Nicht ganz: " + akt.info + " ❌");
    }
  };
  show();
}
// 21.3 C-Dur (Zwei fertige Tetrachorde (4er-Bausteine)
function starteKap21CDur(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(3, () => starteKap21CDur(true)); return; }

  const aufg = Array.of(
    { z: 0, txt: "Startton im 1. Baustein (c’)" },
    { z: 3, txt: "Der Gleitton im 1. Baustein (4. Ton: f’)" },
    { z: 2, txt: "Ziel vom Gleitton im 1. Baustein (3. Ton: e’)" },
    { z: 4, txt: "Start im 2. Baustein nach der Brücke (5. Ton: g’)" },
    { z: 6, txt: "Der Leitton im 2. Baustein (7. Ton: h’)" },
    { z: 7, txt: "Der Zielton ganz oben im 2. Baustein (8. Ton: c’’)" },
    { z: 1, txt: "2. Ton im 1. Baustein (d’)" },
    { z: 5, txt: "6. Ton im 2. Baustein (a’)" },
    { z: 3, txt: "Nochmal der Gleitton (4. Ton: f’)" },
    { z: 6, txt: "Nochmal der Leitton (7. Ton: h’)" }
  );
  let i = 0;

  const show = (fb = "") => {
    if (i >= 10) return abschliessenSpiel("kap21_3", 120, "C-Dur-Meister:in! 🎹☀️", "Du kennst beide Tetrachorde (4er-Bausteine) von C-Dur (inkl. Gleitton f’ und Leitton h’) auswendig!");
    const akt = aufg.at(i);
    const baustein = akt.z < 4 ? "1. Baustein (c’ – d’ – e’ – f’)" : "2. Baustein (g’ – a’ – h’ – c’’)";
    const keys = K21_C.map((t, k) => `<button type="button" onclick="k21A3(${t.m})" style="flex:1; height:112px; background:${k < 4 ? "#ffffff" : "#f8fafc"}; border:2px solid ${k === 3 ? "#f59e0b" : "#334155"}; border-right:${k === 3 ? "4px solid #2563eb" : "2px solid #334155"}; border-radius:0 0 10px 10px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:6px; font-weight:900; font-size:15px; color:#1e293b; cursor:pointer;">${(k === 0 || k === 7) ? t.n : ""}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>21.3 C-Dur (2 Bausteine)</span><span>${i + 1} / 10</span></div>
        <h2>${akt.txt} 🎹</h2>
        <div style="font-size:13px; font-weight:900; color:#2563eb; margin:4px 0;">${baustein}</div>
        <div id="k21-n3" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Die blaue Linie trennt den 1. und den 2. Tetrachord (4er-Baustein)!"}</p>
        <div style="display:flex; gap:4px; max-width:440px; margin:8px auto;">${keys}</div>
      </div>`;
    notenK21("k21-n3", K21_C, akt.z, "#2563eb");
  };

  window.k21A3 = (m) => {
    const zielTon = K21_C.at(aufg.at(i).z);
    if (m === zielTon.m) {
      spieleK21(m, 0.6);
      i++;
      show(`Super, ${zielTon.n}! ✅`);
    } else {
      spieleK21(m, 0.25);
      show("Knapp daneben – schau auf den 1. und 2. Baustein! ❌");
    }
  };
  show();
}
// 21.4 G-Dur (Teil A: # vor Note, Teil B: Generalvorzeichen)
function starteKap21GDur(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(4, () => starteKap21GDur(true)); return; }

  const aufg = Array.of(
    { z: 0, txt: "Teil A: Start in G-Dur (1. Baustein: g’)" },
    { z: 3, txt: "Teil A: Gleitton im fertigen 1. Baustein (c’’)" },
    { z: 6, txt: "Teil A: Leitton mit # direkt vor der Note → fis’’!" },
    { z: 7, txt: "Teil A: Zielton ganz oben (g’’)" },
    { z: 6, txt: "Teil A: Nochmal der Leitton fis’’ mit # vor der Note!" },
    { z: 6, gv: true, txt: "Teil B (Generalvorzeichen #): Achtung – wie heisst der 7. Ton jetzt?" },
    { z: 4, gv: true, txt: "Teil B: Start im 2. Baustein (d’’)" },
    { z: 6, gv: true, txt: "Teil B: Das # steht vorne am Schlüssel – spiele fis’’!" },
    { z: 5, gv: true, txt: "Teil B: 6. Ton im 2. Baustein (e’’)" },
    { z: 7, gv: true, txt: "Teil B: Schluss-Ton von G-Dur (g’’)" }
  );
  const tasten = Array.of(
    { n: "g’", m: 67 }, { n: "a’", m: 69 }, { n: "h’", m: 71 },
    { n: "c’’", m: 72, trenn: true }, { n: "d’’", m: 74 }, { n: "e’’", m: 76 },
    { n: "f’’", m: 77, ers: true }, { n: "fis’’", m: 78, sw: true }, { n: "g’’", m: 79 }
  );

  let i = -1;
  let gvErklaert = false;

  const zeichneG = (id, aktIdx, mitGv) => {
    renderNotenSystem(id, {
      schluessel: "violin",
      tonart: mitGv ? "G" : "",
      noten: K21_G.map((t, k) => ({
        stufe: t.s,
        kreuz: !mitGv && t.vz === "#",
        farbe: k === aktIdx ? "#dc2626" : "#1e293b",
        mitHals: true
      }))
    });
  };

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>21.4 Teil A: Entdecken</span><span>Warum braucht G-Dur ein #?</span></div>
          <h2>Das Geheimnis von G-Dur &amp; dem Kreuz (#) ⚡</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Wir nehmen den <strong>2. Baustein von C-Dur</strong> (<code>g’–a’–h’–c’’</code>) als Start für <strong>G-Dur</strong> – der passt schon perfekt (<code>G–G–H</code>)!
          </p>
          <div style="background:#fef2f2; border:2px solid #fca5a5; border-radius:12px; padding:10px; margin:8px 0; font-size:14px; line-height:1.5;">
            Oben im 2. Baustein (<code>d’’–e’’–f’’–g’’</code>) liegt <code>f’’</code> zu tief.<br>
            Mit dem <strong>Kreuz (#)</strong> wird daraus die schwarze Taste <strong><code>fis’’</code></strong> – der <strong>Leitton</strong> zieht strahlend ins Ziel <code>g’’</code>!
          </div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:10px 0;">
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo4(0)">🤨 Ohne # hören (f’’ stolpert)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo4(1)">☀️ Mit # hören (fis’’ strahlt!)</button>
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k21Start4()">Los geht’s mit Teil A! ▶️</button>
        </div>`;
      return;
    }

    if (i === 5 && !gvErklaert) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>21.4 Teil B: Neuer Trick!</span><span>Generalvorzeichen am Anfang</span></div>
          <h2>Abkürzung: Das Generalvorzeichen (#) 🎼✨</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            In einem ganzen G-Dur-Lied müsste man das <strong>#</strong> ständig vor jedes <code>f</code> schreiben. Das wäre viel Arbeit!
          </p>
          <div style="background:#eff6ff; border:2px solid #93c5fd; border-radius:12px; padding:10px; margin:8px 0; font-size:14px; line-height:1.5;">
            Darum setzt man <strong>ein einziges Kreuz (#) ganz vorne</strong> direkt hinter den Violinschlüssel auf die oberste Linie (<code>f’’</code>).<br>
            <strong>Merke:</strong> Steht das <strong>#</strong> vorne am Schlüssel, wird <strong>jedes f automatisch zu fis</strong> – auch wenn vor der Note selbst kein # mehr steht!
          </div>
          <div id="k21-n4-demo" style="margin:6px 0;"></div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k21Start4B()">Verstanden – Teil B spielen! ▶️</button>
        </div>`;
      zeichneG("k21-n4-demo", 6, true);
      return;
    }

    if (i >= 10) return abschliessenSpiel("kap21_4", 120, "G-Dur & Vorzeichen-Profi! ⚡🎼", "Du kennst sowohl das # vor der Note als auch das Generalvorzeichen von G-Dur am Zeilenanfang!");
    const akt = aufg.at(i);
    const keys = tasten.map((t) => {
      const bg = t.sw ? "#0f172a" : (t.ers ? "#e2e8f0" : "#fff");
      const col = t.sw ? "#fef08a" : (t.ers ? "#94a3b8" : "#1e293b");
      const brd = t.ers ? "#cbd5e1" : "#334155";
      return `<button type="button" onclick="k21A4(${t.m})" style="flex:1; height:${t.sw ? "90px" : "114px"}; background:${bg}; color:${col}; border:2px solid ${brd}; border-right:${t.trenn ? "4px solid #2563eb" : `2px solid ${brd}`}; border-radius:0 0 10px 10px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:6px; font-weight:900; font-size:12px; cursor:pointer;">${t.n}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>21.4 G-Dur (${akt.gv ? "Generalvorzeichen #" : "# vor Note"})</span><span>${i + 1} / 10</span></div>
        <h2>${akt.txt} ⚡</h2>
        <div id="k21-n4" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || (akt.gv ? "Schau ganz nach links: Das # am Schlüssel verwandelt jedes f in fis’’!" : "Im 2. Baustein braucht G-Dur die schwarze Taste fis’’ (#)!")}</p>
        <div style="display:flex; gap:3px; max-width:460px; margin:8px auto; align-items:flex-start;">${keys}</div>
      </div>`;
    zeichneG("k21-n4", akt.z, Boolean(akt.gv));
  };

  window.k21Demo4 = (nr) => {
    if (nr === 0) spieleLeiterK21(Array.of(67, 69, 71, 72, 74, 76, 77, 79));
    else spieleLeiterK21(Array.of(67, 69, 71, 72, 74, 76, 78, 79));
  };
  window.k21Start4 = () => { i = 0; show(); };
  window.k21Start4B = () => { gvErklaert = true; show(); };
  window.k21A4 = (m) => {
    const akt = aufg.at(i);
    const zielTon = K21_G.at(akt.z);
    if (m === zielTon.m) {
      spieleK21(m, 0.6);
      i++;
      show(m === 78 ? (akt.gv ? "Genau! Das # vorne am Schlüssel macht aus f’’ automatisch fis’’! 🎼✅" : "Volltreffer fis’’! ⚡✅") : `Richtig, ${zielTon.n}! ✅`);
    } else {
      spieleK21(m, 0.25);
      show(m === 77 ? (akt.gv ? "Achtung: Vorne am Schlüssel steht ein # – darum wird f’’ zu fis’’! ⚠️" : "Oh, f’’ liegt zu tief – G-Dur braucht fis’’ (#)! ⚠️") : "Knapp daneben – versuch’s nochmal! ❌");
    }
  };
  show();
}
// 21.5 F-Dur (Teil A: ♭ vor Note, Teil B: Generalvorzeichen)
function starteKap21FDur(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(5, () => starteKap21FDur(true)); return; }

  const aufg = Array.of(
    { z: 0, txt: "Teil A: Start in F-Dur (1. Baustein: f’)" },
    { z: 2, txt: "Teil A: 3. Ton im 1. Baustein (a’)" },
    { z: 3, txt: "Teil A: Gleitton mit ♭ direkt vor der Note → b’!" },
    { z: 6, txt: "Teil A: Leitton im fertigen 2. Baustein (e’’)" },
    { z: 3, txt: "Teil A: Nochmal der Gleitton b’ mit ♭ vor der Note!" },
    { z: 3, gv: true, txt: "Teil B (Generalvorzeichen ♭): Achtung – wie heisst der 4. Ton jetzt?" },
    { z: 4, gv: true, txt: "Teil B: Start im 2. Baustein nach der Brücke (c’’)" },
    { z: 3, gv: true, txt: "Teil B: Das ♭ steht vorne am Schlüssel – spiele b’!" },
    { z: 1, gv: true, txt: "Teil B: 2. Ton im 1. Baustein (g’)" },
    { z: 7, gv: true, txt: "Teil B: Schluss-Ton von F-Dur (f’’)" }
  );
  const tasten = Array.of(
    { n: "f’", m: 65 }, { n: "g’", m: 67 }, { n: "a’", m: 69 },
    { n: "b’", m: 70, sw: true, trenn: true }, { n: "h’", m: 71, ers: true },
    { n: "c’’", m: 72 }, { n: "d’’", m: 74 }, { n: "e’’", m: 76 }, { n: "f’’", m: 77 }
  );

  let i = -1;
  let gvErklaert = false;

  const zeichneF = (id, aktIdx, mitGv) => {
    renderNotenSystem(id, {
      schluessel: "violin",
      tonart: mitGv ? "F" : "",
      noten: K21_F.map((t, k) => ({
        stufe: t.s,
        be: !mitGv && t.vz === "b",
        farbe: k === aktIdx ? "#7c3aed" : "#1e293b",
        mitHals: true
      }))
    });
  };

  const show = (fb = "") => {
    if (i === -1) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>21.5 Teil A: Entdecken</span><span>Warum braucht F-Dur ein ♭?</span></div>
          <h2>Das Geheimnis von F-Dur &amp; dem Be (♭) 🛝</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Diesmal wandert der <strong>1. Baustein von C-Dur</strong> (<code>c’’–d’’–e’’–f’’</code>) nach oben in <strong>F-Dur</strong> – der 2. Baustein passt also schon perfekt (<code>G–G–H</code>)!
          </p>
          <div style="background:#f5f3ff; border:2px solid #c4b5fd; border-radius:12px; padding:10px; margin:8px 0; font-size:14px; line-height:1.5;">
            Unten im 1. Baustein (<code>f’–g’–a’–h’</code>) liegt <code>h’</code> einen Halbton zu hoch.<br>
            Mit dem <strong>Be (♭)</strong> wird daraus die schwarze Taste <strong><code>b’</code></strong> – der <strong>Gleitton</strong> rutscht weich auf <code>a’</code> herunter!
          </div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin:10px 0;">
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo5(0)">🤨 Ohne ♭ hören (h’ zu spitz)</button>
            <button type="button" class="answer-btn" style="padding:8px 12px;" onclick="k21Demo5(1)">☀️ Mit ♭ hören (b’ rutscht weich!)</button>
          </div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k21Start5()">Los geht’s mit Teil A! ▶️</button>
        </div>`;
      return;
    }

    if (i === 5 && !gvErklaert) {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center;">
          <div class="quiz-meta"><span>21.5 Teil B: Neuer Trick!</span><span>Generalvorzeichen am Anfang</span></div>
          <h2>Abkürzung: Das Generalvorzeichen (♭) 🎼✨</h2>
          <p style="font-size:15px; line-height:1.5; margin:8px 0;">
            Auch in einem ganzen F-Dur-Lied schreibt man das <strong>♭</strong> nicht vor jedes einzelne <code>h</code>!
          </p>
          <div style="background:#f5f3ff; border:2px solid #c4b5fd; border-radius:12px; padding:10px; margin:8px 0; font-size:14px; line-height:1.5;">
            Darum setzt man <strong>ein einziges Be (♭) ganz vorne</strong> direkt hinter den Violinschlüssel auf die mittlere Linie (<code>h’</code>).<br>
            <strong>Merke:</strong> Steht das <strong>♭</strong> vorne am Schlüssel, wird <strong>jedes h automatisch zu b</strong> – auch wenn vor der Note selbst kein ♭ mehr steht!
          </div>
          <div id="k21-n5-demo" style="margin:6px 0;"></div>
          <button type="button" class="btn-primary" style="margin-top:8px;" onclick="k21Start5B()">Verstanden – Teil B spielen! ▶️</button>
        </div>`;
      zeichneF("k21-n5-demo", 3, true);
      return;
    }

    if (i >= 10) return abschliessenSpiel("kap21_5", 130, "F-Dur & Vorzeichen-Profi! 🛝🎼", "Du kennst sowohl das ♭ vor der Note als auch das Generalvorzeichen von F-Dur am Zeilenanfang!");
    const akt = aufg.at(i);
    const keys = tasten.map((t) => {
      const bg = t.sw ? "#0f172a" : (t.ers ? "#e2e8f0" : "#fff");
      const col = t.sw ? "#fef08a" : (t.ers ? "#94a3b8" : "#1e293b");
      const brd = t.ers ? "#cbd5e1" : "#334155";
      return `<button type="button" onclick="k21A5(${t.m})" style="flex:1; height:${t.sw ? "90px" : "114px"}; background:${bg}; color:${col}; border:2px solid ${brd}; border-right:${t.trenn ? "4px solid #2563eb" : `2px solid ${brd}`}; border-radius:0 0 10px 10px; display:flex; align-items:flex-end; justify-content:center; padding-bottom:6px; font-weight:900; font-size:12px; cursor:pointer;">${t.n}</button>`;
    }).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>21.5 F-Dur (${akt.gv ? "Generalvorzeichen ♭" : "♭ vor Note"})</span><span>${i + 1} / 10</span></div>
        <h2>${akt.txt} 🛝</h2>
        <div id="k21-n5" style="margin:6px 0;"></div>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || (akt.gv ? "Schau ganz nach links: Das ♭ am Schlüssel verwandelt jedes h in b’!" : "Im 1. Baustein braucht F-Dur die schwarze Taste b’ (♭)!")}</p>
        <div style="display:flex; gap:3px; max-width:460px; margin:8px auto; align-items:flex-start;">${keys}</div>
      </div>`;
    zeichneF("k21-n5", akt.z, Boolean(akt.gv));
  };

  window.k21Demo5 = (nr) => {
    if (nr === 0) spieleLeiterK21(Array.of(77, 76, 74, 72, 71, 69, 67, 65));
    else spieleLeiterK21(Array.of(77, 76, 74, 72, 70, 69, 67, 65));
  };
  window.k21Start5 = () => { i = 0; show(); };
  window.k21Start5B = () => { gvErklaert = true; show(); };
  window.k21A5 = (m) => {
    const akt = aufg.at(i);
    const zielTon = K21_F.at(akt.z);
    if (m === zielTon.m) {
      spieleK21(m, 0.6);
      i++;
      show(m === 70 ? (akt.gv ? "Genau! Das ♭ vorne am Schlüssel macht aus h’ automatisch b’! 🎼✅" : "Volltreffer b’! 🛝✅") : `Richtig, ${zielTon.n}! ✅`);
    } else {
      spieleK21(m, 0.25);
      show(m === 71 ? (akt.gv ? "Achtung: Vorne am Schlüssel steht ein ♭ – darum wird h’ zu b’! ⚠️" : "Oh, h’ ist zu hoch – F-Dur braucht b’ (♭)! ⚠️") : "Knapp daneben – versuch’s nochmal! ❌");
    }
  };
  show();
}
// 21.6 Tonleiter-Champion (C-Dur, G-Dur & F-Dur)
function starteKap21Mix(skipIntro = false) {
  if (!skipIntro) { zeigeKap21Intro(6, () => starteKap21Mix(true)); return; }

  const fragen = Array.of(
    { q: "Wie lautet der geheime Bauplan für einen Tetrachord (4er-Baustein) in Dur?", o: Array.of("G - G - H", "G - H - G", "H - G - G"), ok: "G - G - H" },
    { q: "Was verbindet die zwei Tetrachorde (4er-Bausteine) genau in der Mitte (4. → 5. Ton)?", o: Array.of("Eine Ganzton-Brücke (G)", "Ein Halbtonschritt (H)", "Eine Pause"), ok: "Eine Ganzton-Brücke (G)" },
    { q: "Welche Dur-Tonleiter kommt ganz ohne Vorzeichen aus?", o: Array.of("C-Dur", "G-Dur", "F-Dur"), ok: "C-Dur" },
    { q: "Welches Vorzeichen braucht G-Dur, damit der Leitton (7 → 8) stimmt?", o: Array.of("1 Kreuz (#) für Fis", "1 Be (♭) für B", "Gar keines"), ok: "1 Kreuz (#) für Fis" },
    { q: "Welches Vorzeichen braucht F-Dur, damit der Gleitton (4 → 3) weich rutscht?", o: Array.of("1 Be (♭) für B", "1 Kreuz (#) für Fis", "Gar keines"), ok: "1 Be (♭) für B" },
    { q: "Welcher Ton ist in G-Dur der Leitton, der zum Zielton g’’ hochzieht?", o: Array.of("fis’’", "f’’", "e’’"), ok: "fis’’" },
    { q: "Welcher Ton ist in F-Dur der Gleitton, der weich auf a’ herunterrutscht?", o: Array.of("b’", "h’", "g’"), ok: "b’" },
    { q: "Zwischen welchen Stufen liegen in jeder Dur-Tonleiter die zwei Halbtonschritte?", o: Array.of("3.–4. und 7.–8.", "1.–2. und 5.–6.", "2.–3. und 6.–7."), ok: "3.–4. und 7.–8." },
    { q: "Welcher Baustein von C-Dur ist in G-Dur schon fertig?", o: Array.of("Der 1. Baustein (g’–a’–h’–c’’)", "Keiner", "Nur der allererste Ton"), ok: "Der 1. Baustein (g’–a’–h’–c’’)" },
    { q: "Welcher Baustein von C-Dur ist in F-Dur schon fertig?", o: Array.of("Der 2. Baustein (c’’–d’’–e’’–f’’)", "Keiner", "Nur der letzte Ton"), ok: "Der 2. Baustein (c’’–d’’–e’’–f’’)" }
  );
  let i = 0;
  let hp = 3;

  const show = (fb = "") => {
    if (hp <= 0) {
      document.getElementById("main-content").innerHTML = `<div class="card" style="text-align:center; padding:24px;"><div style="font-size:48px;">💔</div><h2>Knapp am Champion-Pokal vorbei!</h2><button type="button" class="btn-primary" onclick="starteKap21Mix(true)">Nochmal versuchen</button></div>`;
      return;
    }
    if (i >= 10) return abschliessenSpiel("kap21_6", 150, "Tonleiter-Champion! 🏆🎼", "10 von 10! Du beherrschst C-Dur, G-Dur & F-Dur mit dem Tetrachord (4er-Baustein) G-G-H, Gleitton und Leitton!");
    const akt = fragen.at(i);
    const herzen = "❤️".repeat(hp) + "🤍".repeat(3 - hp);
    const btns = akt.o.map((o) => `<button type="button" class="answer-btn" onclick="k21A6('${o}')">${o}</button>`).join("");

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>🏆 Champion ${i + 1} / 10</span><span>${herzen}</span></div>
        <h2>${akt.q}</h2>
        <p class="quiz-hint" style="font-weight:800; min-height:22px;">${fb || "Wähle die richtige Antwort!"}</p>
        <div class="answer-grid" style="grid-template-columns:1fr; margin-top:8px;">${btns}</div>
      </div>`;
  };

  window.k21A6 = (w) => {
    if (w === fragen.at(i).ok) {
      spieleK21(i % 2 === 0 ? 72 : 79, 0.35);
      i++;
      show("Meisterhaft! ✅");
    } else {
      hp--;
      klavierAudio?.spieleQuietsch?.();
      show("Nicht ganz! (-1 Herz) ❌");
    }
  };
  show();
}
