// =========================================================
// HERZEN.JS – Zentrales 3-Herzen-System & Anti-Drücker-Schutz
// =========================================================

(function () {
  const MAX_HERZEN = 3;
  const KLICK_SPERRE_MS = 750; // 0,75 Sek. Sperre gegen wildes Durchklicken

  const state = {
    aktiv: false,
    herzen: MAX_HERZEN,
    letzteStartFn: null,
    letztesKapitelId: null,
    gesperrtBis: 0,
    letzterFehlerZeitpunkt: 0
  };

  const FEHLER_MUSTER =
    /(^|\s|[^\wäöüÄÖÜß])(❌|✗|✖|leider falsch|nicht ganz|falsch|daneben|ups|versuch es|nicht richtig|nicht korrekt|knapp daneben|das war nichts)/i;

  const ROT_MUSTER =
    /(#dc2626|#ef4444|#e11d48|#b91c1c|#fee2e2|#fecaca|#fda4af|rgb\(\s*220\s*,\s*38|rgb\(\s*239\s*,\s*68|rgb\(\s*225\s*,\s*29|rgb\(\s*254\s*,\s*226|red)/i;

  // 1. Startfunktion & Kapitel merken + Anti-Drücker-Sperre
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;

      const onclickAttr = btn.getAttribute("onclick") || "";
      if (onclickAttr.startsWith("starteKap")) {
        state.letzteStartFn = onclickAttr;
        state.aktiv = true;
        state.herzen = MAX_HERZEN;
        state.gesperrtBis = 0;
        state.letzterFehlerZeitpunkt = 0;

        if (typeof KAPITEL_DATEN !== "undefined") {
          const gef = KAPITEL_DATEN.find((k) =>
            k.spiele.some((s) => s.startFn === onclickAttr)
          );
          if (gef) state.letztesKapitelId = gef.id;
        }
        setTimeout(aktualisiereHerzLeiste, 40);
        return;
      }

      // Anti-Drücker-Sperre bei Quiz-Antworten innerhalb eines laufenden Spiels
      if (state.aktiv && state.herzen > 0) {
        const istNav =
          onclickAttr.startsWith("zeige") ||
          onclickAttr.startsWith("starteKap") ||
          onclickAttr.startsWith("toggleMsam") ||
          btn.classList.contains("btn-ghost");

        if (!istNav) {
          const jetzt = Date.now();
          if (jetzt < state.gesperrtBis) {
            e.stopImmediatePropagation();
            e.preventDefault();
            return;
          }
          state.gesperrtBis = jetzt + KLICK_SPERRE_MS;
        }
      }
    },
    true
  );

  // 2. Zentrale Funktion zum Abziehen eines Herzens (mit Schutz vor Doppelabzug)
  function zieheHerzAb() {
    if (!state.aktiv || state.herzen <= 0) return;

    const jetzt = Date.now();
    if (jetzt - state.letzterFehlerZeitpunkt < 1100) return;

    state.letzterFehlerZeitpunkt = jetzt;
    state.herzen -= 1;
    aktualisiereHerzLeiste();

    // Kurzes Wackeln der Herzleiste als visuelles Signal
    const bar = document.getElementById("msam-herzen-bar");
    if (bar && bar.animate) {
      bar.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-6px)" },
          { transform: "translateX(6px)" },
          { transform: "translateX(-4px)" },
          { transform: "translateX(0)" }
        ],
        { duration: 300 }
      );
    }

    if (state.herzen <= 0) {
      setTimeout(zeigeGameOverBildschirm, 750);
    }
  }

  // 3. Auch direkt an Fehler-Sounds in audio.js andocken (falls vorhanden)
  function hookAudioFehler() {
    const kandidaten = ["playFehler", "spieleFehler", "playWrong", "playError", "soundFehler"];
    kandidaten.forEach((fnName) => {
      if (typeof window[fnName] === "function" && !window[fnName]._msamHooked) {
        const orig = window[fnName];
        window[fnName] = function (...args) {
          zieheHerzAb();
          return orig.apply(this, args);
        };
        window[fnName]._msamHooked = true;
      }
    });
  }

  // 4. Herz-Leiste oben im Spielbereich einfügen oder aktualisieren
  function aktualisiereHerzLeiste() {
    const main = document.getElementById("main-content");
    if (!main || !state.aktiv) return;

    const text = main.innerText || "";
    if (
      text.includes("Wähle eine Stufe und ein Kapitel aus") ||
      text.includes("Thema & Profi-Tipps") ||
      text.includes("gesammelt!")
    ) {
      state.aktiv = false;
      return;
    }

    // Spiele überspringen, die bereits ein eigenes 3-Herzen-System haben
    if (text.includes("❤️❤️❤️") && !document.getElementById("msam-herzen-bar")) {
      state.aktiv = false;
      return;
    }

    let bar = document.getElementById("msam-herzen-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "msam-herzen-bar";
      bar.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #ffffff;
        border: 2px solid #fecdd3;
        border-radius: 14px;
        padding: 10px 16px;
        margin-bottom: 14px;
        box-shadow: 0 3px 10px rgba(225, 29, 72, 0.08);
      `;
      main.insertBefore(bar, main.firstChild);
    }

    const herzenAnzeige =
      "❤️".repeat(Math.max(0, state.herzen)) +
      "🖤".repeat(Math.max(0, MAX_HERZEN - state.herzen));

    bar.innerHTML = `
      <div style="font-size:14px; font-weight:800; color:#334155;">
        🛡️ Leben im Spiel
      </div>
      <div style="font-size:22px; letter-spacing:3px;" title="Noch ${state.herzen} von ${MAX_HERZEN} Leben">
        ${herzenAnzeige}
      </div>
    `;
  }

  // 5. Erkennt Fehler über DOM-Änderungen (Text, Klassen, rote Styles)
  function pruefeAufFehler(mutations) {
    if (!state.aktiv || state.herzen <= 0) return;

    for (const m of mutations) {
      // A) Klassen-Änderung (.wrong, .falsch, .incorrect, .error)
      if (m.type === "attributes" && m.attributeName === "class") {
        const cls = (m.target.className || "").toString().toLowerCase();
        if (/\b(wrong|falsch|incorrect|error)\b/.test(cls)) {
          zieheHerzAb();
          return;
        }
      }

      // B) Inline-Style-Änderung (z. B. Button wird rot gefärbt)
      if (m.type === "attributes" && m.attributeName === "style") {
        if (m.target.id === "msam-herzen-bar") continue;
        const st = (m.target.getAttribute("style") || "").toLowerCase();
        if (ROT_MUSTER.test(st)) {
          zieheHerzAb();
          return;
        }
      }

      // C) Text-Änderung in bestehender Feedback-Box
      if (m.type === "characterData") {
        const el = m.target.parentElement;
        if (!el || el.closest("#msam-herzen-bar")) continue;
        const txt = (el.innerText || m.target.nodeValue || "").trim();
        if (txt.length > 0 && txt.length < 220 && FEHLER_MUSTER.test(txt)) {
          zieheHerzAb();
          return;
        }
      }

      // D) Neu eingefügte Elemente mit Fehlertext oder rotem Stil
      if (m.type === "childList" && m.addedNodes.length > 0) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 3) {
            const txt = (node.nodeValue || "").trim();
            if (txt.length > 0 && txt.length < 220 && FEHLER_MUSTER.test(txt)) {
              zieheHerzAb();
              return;
            }
            continue;
          }
          if (node.nodeType !== 1 || node.id === "msam-herzen-bar") continue;

          const txt = (node.innerText || "").trim();
          const st = (node.getAttribute("style") || "").toLowerCase();
          const cls = (node.className || "").toString().toLowerCase();

          if (/\b(wrong|falsch|incorrect|error)\b/.test(cls)) {
            zieheHerzAb();
            return;
          }
          if (txt.length > 0 && txt.length < 220 && !txt.includes("❤️")) {
            if (FEHLER_MUSTER.test(txt) || ROT_MUSTER.test(st)) {
              zieheHerzAb();
              return;
            }
          }
        }
      }
    }
  }

  // 6. Game-Over-Bildschirm bei 0 Herzen
  function zeigeGameOverBildschirm() {
    state.aktiv = false;
    const main = document.getElementById("main-content");
    if (!main) return;

    const neustartBtn = state.letzteStartFn
      ? `<button type="button" class="btn-primary" style="background:#e11d48;" onclick="${state.letzteStartFn}">🔄 Spiel neu starten</button>`
      : "";

    const kapitelBtn =
      state.letztesKapitelId !== null
        ? `<button type="button" class="btn-ghost" onclick="zeigeKapitel(${state.letztesKapitelId})">← Zurück zum Kapitel</button>`
        : `<button type="button" class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>`;

    main.innerHTML = `
      <div class="card" style="text-align:center; padding:36px 24px; border-top:6px solid #e11d48;">
        <div style="font-size:48px; letter-spacing:4px; margin-bottom:10px;">🖤🖤🖤</div>
        <h2 style="color:#0f172a; margin-bottom:8px;">Alle 3 Herzen verbraucht!</h2>
        <p class="quiz-hint" style="max-width:440px; margin:0 auto 22px;">
          Schau dir die Aufgabe in Ruhe an – wildes Durchklicken klappt hier nicht. Starte das Spiel jetzt noch einmal neu!
        </p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
          ${neustartBtn}
          ${kapitelBtn}
        </div>
      </div>
    `;
  }

  // 7. Beobachter starten
  function initialisiereWaechter() {
    hookAudioFehler();
    const main = document.getElementById("main-content");
    if (!main) return;

    const observer = new MutationObserver((mutations) => {
      if (state.aktiv && !document.getElementById("msam-herzen-bar")) {
        aktualisiereHerzLeiste();
      }
      pruefeAufFehler(mutations);
    });

    observer.observe(main, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "style"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialisiereWaechter);
  } else {
    initialisiereWaechter();
  }
})();
