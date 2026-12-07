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

  // 1. Spielstart erkennen & Anti-Drücker-Sperre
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
        setTimeout(aktualisiereHerzLeiste, 30);
        return;
      }

      // Anti-Drücker-Sperre bei Antwort-Buttons während eines laufenden Spiels
      if (state.aktiv && state.herzen > 0) {
        const istNavOderAudio =
          onclickAttr.startsWith("zeige") ||
          onclickAttr.startsWith("starteKap") ||
          onclickAttr.startsWith("toggleMsam") ||
          onclickAttr.startsWith("replay") ||
          onclickAttr.includes("IntroPlay") ||
          btn.classList.contains("btn-ghost");

        if (!istNavOderAudio) {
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

  // 2. Zentrale Funktion zum Abziehen eines Herzens
  function zieheHerzAb() {
    if (!state.aktiv || state.herzen <= 0) return;

    const jetzt = Date.now();
    if (jetzt - state.letzterFehlerZeitpunkt < 700) return;

    state.letzterFehlerZeitpunkt = jetzt;
    state.herzen -= 1;
    aktualisiereHerzLeiste();

    const bar = document.getElementById("msam-herzen-bar");
    if (bar && bar.animate) {
      bar.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-7px)" },
          { transform: "translateX(7px)" },
          { transform: "translateX(-4px)" },
          { transform: "translateX(0)" }
        ],
        { duration: 320 }
      );
    }

    if (state.herzen <= 0) {
      setTimeout(zeigeGameOverBildschirm, 650);
    }
  }

  // 3. Direkt an klavierAudio.spieleQuietsch() andocken!
  function verknuepfeQuietschSound() {
    if (
      typeof klavierAudio !== "undefined" &&
      typeof klavierAudio.spieleQuietsch === "function" &&
      !klavierAudio.spieleQuietsch._msamHerzenHooked
    ) {
      const originalQuietsch = klavierAudio.spieleQuietsch.bind(klavierAudio);
      klavierAudio.spieleQuietsch = function (...args) {
        zieheHerzAb();
        return originalQuietsch(...args);
      };
      klavierAudio.spieleQuietsch._msamHerzenHooked = true;
    }
  }

  // 4. Herz-Leiste oben im Spielbereich einfügen / aktuell halten
  function aktualisiereHerzLeiste() {
    const main = document.getElementById("main-content");
    if (!main || !state.aktiv) return;

    // Prüfen, ob wir wieder auf der Startseite, Kapitel-Übersicht oder beim Abschlussbildschirm sind
    const istStartseite = !!main.querySelector(".hero-box");
    const istAbschluss =
      (main.innerText || "").includes("gesammelt!") &&
      !!main.querySelector("button[onclick^='zeigeKapitel']");

    if (istStartseite || istAbschluss) {
      state.aktiv = false;
      return;
    }

    // Spiele überspringen, die bereits ein eigenes 3-Herzen-System im Code haben
    const textOhneBar = (main.innerText || "").replace(/❤️|🖤/g, "");
    if (
      (main.innerHTML || "").includes("❤️❤️❤️") &&
      !document.getElementById("msam-herzen-bar")
    ) {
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

  // 5. Fallback für Kapitel, die rote Fehlertexte statt Quietsch-Ton nutzen
  const FEHLER_TEXT_MUSTER =
    /(^|\s|[^\wäöüÄÖÜß])(❌|✗|✖|leider falsch|nicht ganz|falsch|daneben|nicht richtig|nicht korrekt)/i;

  function pruefeZusatzFehler(mutations) {
    if (!state.aktiv || state.herzen <= 0) return;

    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "class") {
        const cls = (m.target.className || "").toString().toLowerCase();
        if (/\b(wrong|falsch|incorrect|error)\b/.test(cls)) {
          zieheHerzAb();
          return;
        }
      }
      if (m.type === "childList" && m.addedNodes.length > 0) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1 || node.id === "msam-herzen-bar") continue;
          const txt = (node.innerText || "").trim();
          if (txt.length > 0 && txt.length < 200 && FEHLER_TEXT_MUSTER.test(txt)) {
            zieheHerzAb();
            return;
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

  // 7. Initialisieren
  function initialisiereWaechter() {
    verknuepfeQuietschSound();
    const main = document.getElementById("main-content");
    if (!main) return;

    const observer = new MutationObserver((mutations) => {
      verknuepfeQuietschSound();
      if (state.aktiv && !document.getElementById("msam-herzen-bar")) {
        aktualisiereHerzLeiste();
      }
      pruefeZusatzFehler(mutations);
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
