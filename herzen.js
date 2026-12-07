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

  // Startfunktion & Kapitel automatisch merken, wenn ein Spiel gestartet wird
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const onclickAttr = btn.getAttribute("onclick") || "";
    if (onclickAttr.startsWith("starteKap")) {
      state.letzteStartFn = onclickAttr;
      state.aktiv = true;
      state.herzen = MAX_HERZEN;
      state.gesperrtBis = 0;

      // Passendes Kapitel heraussuchen für den Zurück-Button
      if (typeof KAPITEL_DATEN !== "undefined") {
        const gef = KAPITEL_DATEN.find((k) =>
          k.spiele.some((s) => s.startFn === onclickAttr)
        );
        if (gef) state.letztesKapitelId = gef.id;
      }
      setTimeout(aktualisiereHerzLeiste, 40);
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
        // Kurze Abkühlzeit nach jedem Antwortversuch
        state.gesperrtBis = jetzt + KLICK_SPERRE_MS;
      }
    }
  }, true);

  // Herz-Leiste oben im Spielbereich einfügen oder aktualisieren
  function aktualisiereHerzLeiste() {
    const main = document.getElementById("main-content");
    if (!main || !state.aktiv) return;

    // Nicht anzeigen auf Startseite, Kapitelübersicht oder Abschlussbildschirm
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

  // Prüft auf rote Fehlermeldungen oder falsche Antwort-Klassen im DOM
  function pruefeAufFehler(mutations) {
    if (!state.aktiv || state.herzen <= 0) return;

    const jetzt = Date.now();
    // Verhindert doppelten Herzabzug bei derselben Fehlermeldung
    if (jetzt - state.letzterFehlerZeitpunkt < 900) return;

    let fehlerGefunden = false;

    for (const m of mutations) {
      // 1. Prüfung auf typische Fehler-Klassen (.wrong, .falsch, .error)
      if (m.type === "attributes" && m.attributeName === "class") {
        const cls = (m.target.className || "").toString().toLowerCase();
        if (/\b(wrong|falsch|incorrect|error)\b/.test(cls)) {
          fehlerGefunden = true;
          break;
        }
      }

      // 2. Prüfung auf neu eingeblendete rote Feedback-Texte
      if (m.type === "childList" && m.addedNodes.length > 0) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          const txt = (node.innerText || "").trim();
          const styleAttr = (node.getAttribute("style") || "").toLowerCase();
          const hatRotTon =
            styleAttr.includes("#dc2626") ||
            styleAttr.includes("#ef4444") ||
            styleAttr.includes("#e11d48") ||
            styleAttr.includes("#b91c1c") ||
            styleAttr.includes("red");

          const istFehlerText =
            /^(❌|✗|leider falsch|nicht ganz|falsch|daneben|ups|versuch es nochmal)/i.test(txt) ||
            (hatRotTon && txt.length > 0 && txt.length < 180 && !txt.includes("❤️"));

          if (istFehlerText) {
            fehlerGefunden = true;
            break;
          }
        }
      }
      if (fehlerGefunden) break;
    }

    if (fehlerGefunden) {
      state.letzterFehlerZeitpunkt = jetzt;
      state.herzen -= 1;
      aktualisiereHerzLeiste();

      if (state.herzen <= 0) {
        setTimeout(zeigeGameOverBildschirm, 650);
      }
    }
  }

  // Game-Over-Bildschirm bei 0 Herzen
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

  // Beobachtet den Hauptbereich auf Spielwechsel und Fehleranzeigen
  function initialisiereWaechter() {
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
      attributes: true,
      attributeFilter: ["class"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialisiereWaechter);
  } else {
    initialisiereWaechter();
  }
})();
