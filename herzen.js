// =========================================================
// HERZEN.JS – 3-Herzen-System, Anti-Drücker & Anti-Spicker
// =========================================================

(function () {
  const STANDARD_HERZEN = 3;
  const BOSS_HERZEN = 1;
  const KLICK_SPERRE_MS = 750;

  window._msamHerzen = {
    aktiv: false,
    maxLeben: STANDARD_HERZEN,
    leben: STANDARD_HERZEN,
    istBoss: false,
    startFn: "",
    kapitelId: null,
    gesperrtBis: 0,
    letzterAbzug: 0
  };

  // Prüft, ob es das letzte Spiel eines Kapitels ist oder "Boss / Finale / Meister" heisst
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

  // Entfernt verräterische Erklärungen in Klammern aus Antwort-Buttons und strafft Hinweise
  function bereinigeSpickerImSpiel() {
    const main = document.getElementById("main-content");
    if (!main || !window._msamHerzen.aktiv) return;

    // Nicht auf der Intro-Karte eingreifen (dort stehen die Erklärungen absichtlich)
    const istIntro = !!main.querySelector('button[onclick*="IntroGo"]');
    if (istIntro) return;

    // 1. Antwort-Buttons von erklärenden Klammern befreien: z.B. "Staccato (kurz & hüpfend)" -> "Staccato"
    main.querySelectorAll(".answer-btn").forEach((btn) => {
      if (btn.dataset.msamBereinigt === "1") return;
      const orig = btn.innerHTML;
      // Klammerzusätze am Ende wie " (kurz & hüpfend)" oder " (Treppe rauf)" entfernen
      const ohneKlammer = orig.replace(/\s*\([^)]{4,}\)\s*$/g, "").trim();
      if (ohneKlammer && ohneKlammer !== orig) {
        btn.innerHTML = ohneKlammer;
      }
      btn.dataset.msamBereinigt = "1";
    });

    // 2. Verräterische Fragetexte neutralisieren, wenn sie die Lösungswörter schon verraten
    main.querySelectorAll(".quiz-hint").forEach((hint) => {
      if (hint.dataset.msamBereinigt === "1") return;
      const txt = (hint.innerText || "").trim();
      // Wenn es kein Fehler-Tipp nach einer falschen Antwort ist, sondern die eigentliche Frage mit Erklärung:
      const istFehlerTipp = /^(tipp:|hör nochmal|hör auf|schau dir|leider|nicht ganz|falsch)/i.test(txt);
      if (!istFehlerTipp && (txt.includes("(") || txt.length > 75)) {
        hint.innerText = "Wähle die richtige Antwort:";
      }
      hint.dataset.msamBereinigt = "1";
    });
  }

  // 1. Spielstart erkennen & Klick-Sperre gegen wildes Durchklicken
  document.addEventListener(
    "click",
    function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;

      const onclickCode = btn.getAttribute("onclick") || "";

      if (onclickCode.startsWith("starteKap")) {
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

        const bossModus = pruefeObBoss(onclickCode, gefSpiel, gefKapitel);
        const startLeben = bossModus ? BOSS_HERZEN : STANDARD_HERZEN;

        window._msamHerzen.aktiv = true;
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

      // Anti-Drücker-Sperre bei Antwort-Buttons
      const h = window._msamHerzen;
      if (h.aktiv && h.leben > 0) {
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

  // 2. Ein Herz abziehen
  window.msamHerzAbziehen = function () {
    const h = window._msamHerzen;
    if (!h.aktiv || h.leben <= 0) return;

    const jetzt = Date.now();
    if (jetzt - h.letzterAbzug < 500) return;
    h.letzterAbzug = jetzt;

    h.leben = h.leben - 1;
    zeichneHerzLeiste();

    if (h.leben <= 0) {
      setTimeout(zeigeGameOver, 650);
    }
  };

  // 3. Herzleiste oben in #main-content einbauen / aktualisieren
  function zeichneHerzLeiste() {
    const h = window._msamHerzen;
    const main = document.getElementById("main-content");
    if (!main || !h.aktiv) return;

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

    const alterBar = document.getElementById("msam-herzen-bar");
    if (!alterBar && (main.innerHTML || "").includes("❤️❤️❤️")) {
      h.aktiv = false;
      return;
    }

    let bar = alterBar;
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

  // 4. Game Over Bildschirm bei 0 Leben
  function zeigeGameOver() {
    const h = window._msamHerzen;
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

  // 5. Dauer-Wächter (alle 120ms)
  setInterval(function () {
    if (
      typeof klavierAudio !== "undefined" &&
      typeof klavierAudio.spieleQuietsch === "function" &&
      !klavierAudio.spieleQuietsch._hatHerzHook
    ) {
      const orig = klavierAudio.spieleQuietsch.bind(klavierAudio);
      klavierAudio.spieleQuietsch = function () {
        window.msamHerzAbziehen();
        return orig.apply(this, arguments);
      };
      klavierAudio.spieleQuietsch._hatHerzHook = true;
    }

    if (window._msamHerzen.aktiv) {
      if (!document.getElementById("msam-herzen-bar")) {
        zeichneHerzLeiste();
      }
      bereinigeSpickerImSpiel();
    }
  }, 120);
})();
