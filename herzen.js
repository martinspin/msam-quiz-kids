// =========================================================
// HERZEN.JS – 3-Herzen-System, Anti-Drücker & Anti-Spicker
// =========================================================
// iPad-Touch-Schutz: verhindert Kopieren-Menü, Lupe & Text-Markierung beim Drücken & Halten
if (!document.getElementById("msam-ipad-touch-fix")) {
  const st = document.createElement("style");
  st.id = "msam-ipad-touch-fix";
  st.textContent = `
    button, button *, .answer-btn, .answer-btn *, .stamm-card, .msam-klaviatur-wrapper, .msam-klaviatur-wrapper *, [id$="-tap-pad"], [id$="-tap-pad"] *, [onclick], [onpointerdown] {
      -webkit-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
      touch-action: manipulation !important;
    }
    button[onpointerdown], [id$="-tap-pad"] {
      touch-action: none !important;
    }
    #main-content {
      overflow-anchor: none !important;
    }
    #main-content .quiz-hint {
      min-height: 44px !important;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;
  document.head.appendChild(st);

  document.addEventListener("touchstart", function (e) {
    if (e.target.closest('[id$="-tap-pad"], [onpointerdown]')) {
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest('button, [id$="-tap-pad"], .msam-klaviatur-wrapper, [onpointerdown]')) {
      e.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("selectstart", function (e) {
    if (e.target.closest('button, [id$="-tap-pad"], .msam-klaviatur-wrapper, [onpointerdown]')) {
      e.preventDefault();
    }
  }, { passive: false });
}

(function () {
  const STANDARD_HERZEN = 3;
  const BOSS_HERZEN = 1;
  const KLICK_SPERRE_MS = 750;

  window._msamHerzen = {
    aktiv: false,
    maxLeben: STANDARD_HERZEN,
    leben: STANDARD_HERZEN,
    istBoss: false,
    istMemory: false,
    startFn: "",
    kapitelId: null,
    gesperrtBis: 0,
    letzterAbzug: 0
  };

  function pruefeObMemory(onclickCode, gefSpiel, btnText) {
    const titel = gefSpiel && gefSpiel.titel ? gefSpiel.titel : "";
    const text = `${onclickCode} ${titel} ${btnText || ""}`.toLowerCase();
    return text.includes("memory");
  }

  function istMemoryImDOM() {
    const main = document.getElementById("main-content");
    if (!main) return false;
    const kopf = main.querySelector("h1, h2, .k8-badge, .badge, .quiz-meta");
    if (kopf && (kopf.innerText || "").toLowerCase().includes("memory")) {
      return true;
    }
    return false;
  }

  function pruefeObBoss(onclickCode, gefSpiel, gefKapitel) {
    if (gefKapitel && Array.isArray(gefKapitel.spiele) && gefKapitel.spiele.length > 0) {
      const letztesSpiel = gefKapitel.spiele[gefKapitel.spiele.length - 1];
      if (letztesSpiel && letztesSpiel.startFn === onclickCode) {
        return true;
      }
    }
    const text = `${onclickCode} ${gefSpiel ? gefSpiel.titel : ""}`.toLowerCase();
    return (
      text.includes("boss") ||
      text.includes("finale") ||
      text.includes("pruefung") ||
      text.includes("prüfung") ||
      text.includes("meister") ||
      text.includes("champion")
    );
  }

  function bereinigeSpickerImSpiel() {
    const main = document.getElementById("main-content");
    if (!main || !window._msamHerzen.aktiv) return;

    const istIntro = !!main.querySelector('button[onclick*="IntroGo"]');
    if (istIntro) return;

    main.querySelectorAll(".answer-btn").forEach((btn) => {
      if (btn.dataset.msamBereinigt === "1") return;
      const orig = btn.innerHTML;
      const ohneKlammer = orig.replace(/\s*\([^)]{4,}\)\s*$/g, "").trim();
      if (ohneKlammer && ohneKlammer !== orig) {
        btn.innerHTML = ohneKlammer;
      }
      btn.dataset.msamBereinigt = "1";
    });

    main.querySelectorAll(".quiz-hint").forEach((hint) => {
      hint.dataset.msamBereinigt = "1";
    });
  }
  document.addEventListener(
    "click",
    function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;

      const onclickCode = btn.getAttribute("onclick") || "";

      if (onclickCode.startsWith("starteKap")) {
        if (typeof appMusik !== "undefined") appMusik.stop();
        let gefSpiel = null;
        let gefKapitel = null;

        if (typeof KAPITEL_DATEN !== "undefined") {
          for (const k of KAPITEL_DATEN) {
            const sp = k.spiele.find((s) => s.startFn === onclickCode);
            if (sp) {
              gefSpiel = sp;
              gefKapitel = k;
              break;
            }
          }
        }

        if (pruefeObMemory(onclickCode, gefSpiel, btn.innerText)) {
          window._msamHerzen.aktiv = false;
          window._msamHerzen.istMemory = true;
          const alteBar = document.getElementById("msam-herzen-bar");
          if (alteBar) alteBar.remove();
          return;
        }

        const bossModus = pruefeObBoss(onclickCode, gefSpiel, gefKapitel);
        const startLeben = bossModus ? BOSS_HERZEN : STANDARD_HERZEN;

        window._msamHerzen.aktiv = true;
        window._msamHerzen.istMemory = false;
        window._msamHerzen.istBoss = bossModus;
        window._msamHerzen.maxLeben = startLeben;
        window._msamHerzen.leben = startLeben;
        window._msamHerzen.startFn = onclickCode;
        window._msamHerzen.kapitelId = gefKapitel ? gefKapitel.id : null;
        window._msamHerzen.gesperrtBis = 0;
        window._msamHerzen.letzterAbzug = 0;

        setTimeout(() => {
          zeichneHerzLeiste();
          bereinigeSpickerImSpiel();
        }, 20);
        return;
      }

      const h = window._msamHerzen;
      if (h.aktiv && !h.istMemory && h.leben > 0) {
        const istErlaubterButton =
          onclickCode.startsWith("zeige") ||
          onclickCode.startsWith("starteKap") ||
          onclickCode.startsWith("toggleMsam") ||
          onclickCode.startsWith("replay") ||
          onclickCode.includes("IntroPlay") ||
          btn.classList.contains("btn-ghost");

        if (!istErlaubterButton) {
          const jetzt = Date.now();
          if (jetzt < h.gesperrtBis) {
            e.stopImmediatePropagation();
            e.preventDefault();
            return;
          }
          h.gesperrtBis = jetzt + KLICK_SPERRE_MS;
        }
      }
    },
    true
  );

  window.msamHerzAbziehen = function () {
    const h = window._msamHerzen;
    if (!h.aktiv || h.istMemory || istMemoryImDOM() || h.leben <= 0) return;

    const jetzt = Date.now();
    if (jetzt - h.letzterAbzug < 500) return;
    h.letzterAbzug = jetzt;

    h.leben = h.leben - 1;
    zeichneHerzLeiste();

    if (h.leben <= 0) {
      setTimeout(zeigeGameOver, 650);
    }
  };

  function zeichneHerzLeiste() {
    const h = window._msamHerzen;
    const main = document.getElementById("main-content");
    if (!main || !h.aktiv) return;

    if (h.istMemory || istMemoryImDOM()) {
      h.aktiv = false;
      h.istMemory = true;
      const alteBar = document.getElementById("msam-herzen-bar");
      if (alteBar) alteBar.remove();
      return;
    }

    if (main.querySelector(".hero-box")) {
      h.aktiv = false;
      return;
    }
    if (
      (main.innerText || "").includes("gesammelt!") &&
      main.querySelector("button[onclick^='zeigeKapitel']")
    ) {
      h.aktiv = false;
      return;
    }

    main.querySelectorAll(".quiz-meta span").forEach((sp) => {
      if ((sp.textContent || "").includes("❤️") || (sp.textContent || "").includes("🤍")) {
        sp.style.display = "none";
      }
    });

    let bar = document.getElementById("msam-herzen-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "msam-herzen-bar";
      bar.style.cssText = h.istBoss
        ? "display:flex; justify-content:space-between; align-items:center; background:#fffbeb; border:2px solid #f59e0b; border-radius:14px; padding:10px 16px; margin-bottom:14px; box-shadow:0 3px 10px rgba(245,158,11,0.14);"
        : "display:flex; justify-content:space-between; align-items:center; background:#ffffff; border:2px solid #fecdd3; border-radius:14px; padding:10px 16px; margin-bottom:14px; box-shadow:0 3px 10px rgba(225,29,72,0.08);";
      main.insertBefore(bar, main.firstChild);
    }

    const volle = Math.max(0, h.leben);
    const leere = Math.max(0, h.maxLeben - volle);
    const label = h.istBoss
      ? "🏆 Boss-Challenge (nur 1 Leben!)"
      : "🛡️ Leben im Spiel";

    bar.innerHTML = `
      <div style="font-size:14px; font-weight:800; color:${h.istBoss ? "#b45309" : "#334155"};">${label}</div>
      <div style="font-size:22px; letter-spacing:3px;">${"❤️".repeat(volle)}${"🖤".repeat(leere)}</div>
    `;
  }

  function zeigeGameOver() {
    const h = window._msamHerzen;
    if (h.istMemory || istMemoryImDOM()) return;
    h.aktiv = false;
    const main = document.getElementById("main-content");
    if (!main) return;

    const neustart = h.startFn
      ? `<button type="button" class="btn-primary" style="background:#e11d48;" onclick="${h.startFn}">🔄 Spiel neu starten</button>`
      : "";
    const zurueck =
      h.kapitelId !== null
        ? `<button type="button" class="btn-ghost" onclick="zeigeKapitel(${h.kapitelId})">← Zurück zum Kapitel</button>`
        : `<button type="button" class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>`;

    const titel = h.istBoss
      ? "Boss-Challenge nicht geschafft!"
      : "Alle 3 Herzen verbraucht!";
    const text = h.istBoss
      ? "In der Boss-Challenge darf kein Fehler passieren – konzentriere dich gut und starte noch einmal von vorne!"
      : "Schau dir die Aufgabe in Ruhe an – wildes Durchklicken klappt hier nicht. Starte das Spiel jetzt noch einmal neu!";

    main.innerHTML = `
      <div class="card" style="text-align:center; padding:36px 24px; border-top:6px solid #e11d48;">
        <div style="font-size:48px; letter-spacing:4px; margin-bottom:10px;">${"🖤".repeat(h.maxLeben)}</div>
        <h2 style="color:#0f172a; margin-bottom:8px;">${titel}</h2>
        <p class="quiz-hint" style="max-width:440px; margin:0 auto 22px;">
          ${text}
        </p>
        <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
          ${neustart}
          ${zurueck}
        </div>
      </div>
    `;
  }

  let letzterErfolgTs = 0;
  let letzterErfolgText = "";

  function pruefeAutoErfolgUndIntroText() {
    const main = document.getElementById("main-content");
    if (!main) return;

    // 1. In Intros (Kapitel 33–51) alte "3 Herzen"-Hinweise automatisch ausblenden
    const introBtn = document.getElementById("btn-kap" + (window._aktivesKapitelId || "") + "-intro-start") || main.querySelector('[id$="-intro-start"]');
    if (introBtn) {
      main.querySelectorAll("h2, p, div").forEach((el) => {
        if (el.children.length === 0 || el.tagName === "H2" || el.tagName === "P") {
          const html = el.innerHTML;
          if (html.includes("3 Herzen") || html.includes("❤️❤️❤️")) {
            el.innerHTML = html
              .replace(/\s*\(mit 3 Herzen!?\)/gi, "")
              .replace(/\s*mit deinen\s*<b>\s*3 Herzen\s*❤️❤️❤️\s*<\/b>\s*(und)?/gi, " ")
              .replace(/\s*–\s*du hast\s*<b>\s*3 Herzen\s*❤️❤️❤️\s*<\/b>[^<]*/gi, "!");
          }
        }
      });
    }

    // 2. Globaler Bestätigungston (nur ab Kapitel 33, damit Kapitel 0–32 unberührt bleiben)
    const aktKap = window._msamHerzen.kapitelId ?? 0;
    if (!window._msamHerzen.aktiv || aktKap < 33) {
      letzterErfolgText = "";
      return;
    }
    const hints = main.querySelectorAll(".quiz-hint, [id$='-fb']");
    hints.forEach((h) => {
      const txt = (h.textContent || "").trim();
      if (txt.includes("✅") && txt !== letzterErfolgText) {
        letzterErfolgText = txt;
        if (Date.now() - letzterErfolgTs > 350 && typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleErfolg === "function") {
          if (window._artCtx && window._artCtx.state === "running") {
            window._artCtx.suspend().catch(() => {});
            setTimeout(() => { if (window._artCtx) window._artCtx.resume().catch(() => {}); }, 450);
          }
          klavierAudio.spieleErfolg();
        }
      } else if (!txt.includes("✅")) {
        letzterErfolgText = "";
      }
    });


  }

  setInterval(function () {
    if (typeof klavierAudio !== "undefined") {
      if (
        typeof klavierAudio.spieleErfolg === "function" &&
        !klavierAudio.spieleErfolg._hatErfolgHook
      ) {
        const origE = klavierAudio.spieleErfolg.bind(klavierAudio);
        klavierAudio.spieleErfolg = function () {
          letzterErfolgTs = Date.now();
          return origE.apply(this, arguments);
        };
        klavierAudio.spieleErfolg._hatErfolgHook = true;
      }

      if (
        typeof klavierAudio.spieleQuietsch === "function" &&
        !klavierAudio.spieleQuietsch._hatHerzHook
      ) {
        const origQ = klavierAudio.spieleQuietsch.bind(klavierAudio);
        klavierAudio.spieleQuietsch = function () {
          window.msamHerzAbziehen();
          return origQ.apply(this, arguments);
        };
        klavierAudio.spieleQuietsch._hatHerzHook = true;
      }

      if (
        typeof klavierAudio.spieleFehler === "function" &&
        !klavierAudio.spieleFehler._hatHerzHook
      ) {
        const origF = klavierAudio.spieleFehler.bind(klavierAudio);
        klavierAudio.spieleFehler = function () {
          window.msamHerzAbziehen();
          return origF.apply(this, arguments);
        };
        klavierAudio.spieleFehler._hatHerzHook = true;
      }
    }

    pruefeAutoErfolgUndIntroText();

    if (window._msamHerzen.aktiv) {
      if (window._msamHerzen.istMemory || istMemoryImDOM()) {
        window._msamHerzen.aktiv = false;
        window._msamHerzen.istMemory = true;
        const alteBar = document.getElementById("msam-herzen-bar");
        if (alteBar) alteBar.remove();
        return;
      }

      if (!document.getElementById("msam-herzen-bar")) {
        zeichneHerzLeiste();
      }
      bereinigeSpickerImSpiel();
    }
  }, 120);

  const mainBeobachter = new MutationObserver(function () {
    pruefeAutoErfolgUndIntroText();
    if (window._msamHerzen.aktiv && !window._msamHerzen.istMemory) {
      if (!document.getElementById("msam-herzen-bar")) {
        zeichneHerzLeiste();
      }
      bereinigeSpickerImSpiel();
    }
  });

  const starteBeobachter = () => {
    const main = document.getElementById("main-content");
    if (main) mainBeobachter.observe(main, { childList: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", starteBeobachter);
  } else {
    starteBeobachter();
  }
})();
