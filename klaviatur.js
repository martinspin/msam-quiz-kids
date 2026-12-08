// =========================================================
// KLAVIATUR.JS – Interaktive Klaviatur (dynamischer Umfang + c'-Anker)
// =========================================================

function baueKlaviatur(containerId, optionen = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.style.width = "100%";
  container.style.display = "block";

  const highlightMidis = optionen.highlightMidis || Array.of();
  const zeigeNotennamen = Boolean(optionen.zeigeNotennamen);
  const onKeyClick = optionen.onKeyClick || function () {};

  let startMidi = optionen.startMidi !== undefined ? optionen.startMidi : 48;
  let endMidi = optionen.endMidi !== undefined ? optionen.endMidi : 72;

  const hatHighlights = highlightMidis.length > 0;
  const minHighlight = hatHighlights ? Math.min(...highlightMidis) : 60;
  const maxHighlight = hatHighlights ? Math.max(...highlightMidis) : 72;

  const aktiveStartFn =
    (typeof window !== "undefined" && window._msamHerzen && window._msamHerzen.startFn) || "";

  const brauchtGrossenUmfang =
    aktiveStartFn.startsWith("starteKap18") ||
    aktiveStartFn.startsWith("starteKap20") ||
    aktiveStartFn.startsWith("starteKap24") ||
    aktiveStartFn.startsWith("starteKap29") ||
    aktiveStartFn.startsWith("starteKap31") ||
    aktiveStartFn.startsWith("starteKap32") ||
    aktiveStartFn.startsWith("starteKap38") ||
    aktiveStartFn.startsWith("starteKap39") ||
    aktiveStartFn.startsWith("starteKap40") ||
    aktiveStartFn.startsWith("starteKap41") ||
    aktiveStartFn.startsWith("starteKap45") ||
    aktiveStartFn.startsWith("starteKap46") ||
    aktiveStartFn.startsWith("starteKap51");

  if (aktiveStartFn.startsWith("starteKap14")) {
    startMidi = 48; // kleines c
    endMidi = 62;   // eingestrichenes d' (Bassschlüssel f bis d')
  } else if (!brauchtGrossenUmfang && (!hatHighlights || (minHighlight >= 60 && maxHighlight <= 72))) {
    startMidi = 60; // c'
    endMidi = 72;   // c''
  }

  const schwarzeReste = Array.of(1, 3, 6, 8, 10);
  const notenNamen = Array.of("C", "Cis", "D", "Dis", "E", "F", "Fis", "G", "Gis", "A", "Ais", "H");

  const weisseMidis = Array.of();
  for (let m = startMidi; m <= endMidi; m++) {
    if (!schwarzeReste.includes(m % 12)) {
      weisseMidis.push(m);
    }
  }

  const anzahlWeiss = weisseMidis.length;
  const wrapper = document.createElement("div");
  wrapper.style.cssText = `
    position: relative;
    display: flex;
    width: 100%;
    height: 165px;
    background: #1e293b;
    padding: 5px;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.15);
    user-select: none;
    box-sizing: border-box;
  `;

  weisseMidis.forEach((midi, index) => {
    const leuchtet = highlightMidis.includes(midi);
    const istSchlossC = midi === 60;

    const taste = document.createElement("div");
    taste.style.cssText = `
      flex: 1;
      height: 100%;
      background: ${leuchtet ? "linear-gradient(180deg, #fde047 0%, #f59e0b 100%)" : "linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)"};
      border: ${leuchtet ? "3px solid #ea580c" : "1px solid #94a3b8"};
      border-radius: 0 0 8px 8px;
      margin: 0 1px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      padding-bottom: 8px;
      box-shadow: ${leuchtet ? "0 0 16px rgba(245, 158, 11, 0.95)" : "none"};
      cursor: pointer;
      box-sizing: border-box;
      position: relative;
      z-index: 1;
    `;

    if (zeigeNotennamen) {
      const label = istSchlossC ? "c'" : notenNamen.at(midi % 12);
      taste.innerHTML = `<span style="font-size:13px; font-weight:800; color:${istSchlossC ? "#e11d48" : "#475569"};">${label}</span>`;
    } else if (istSchlossC) {
      taste.innerHTML = `<span style="font-size:11px; font-weight:900; color:#e11d48; background:#ffe4e6; border:1px solid #fda4af; border-radius:999px; padding:1px 6px; line-height:1.2;" title="Mittleres c'">c'</span>`;
    }

    taste.onclick = () => onKeyClick(midi);
    wrapper.appendChild(taste);

    // Schwarze Taste oberhalb der weissen Tasten
    const naechsteMidi = midi + 1;
    if (naechsteMidi <= endMidi && schwarzeReste.includes(naechsteMidi % 12)) {
      const bLeuchtet = highlightMidis.includes(naechsteMidi);
      const bTaste = document.createElement("div");
      const breiteProzent = 100 / anzahlWeiss;
      const linksProzent = (index + 0.68) * breiteProzent;
      const bBreiteProzent = breiteProzent * 0.62;

      bTaste.style.cssText = `
        position: absolute;
        top: 5px;
        left: calc(${linksProzent}% + 2px);
        width: calc(${bBreiteProzent}% - 4px);
        height: 58%;
        background: ${bLeuchtet ? "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)" : "linear-gradient(180deg, #334155 0%, #0f172a 100%)"};
        border: ${bLeuchtet ? "3px solid #fde047" : "1px solid #020617"};
        border-radius: 0 0 6px 6px;
        box-shadow: ${bLeuchtet ? "0 0 18px rgba(56, 189, 248, 1)" : "0 3px 6px rgba(0, 0, 0, 0.4)"};
        cursor: pointer;
        z-index: 2;
        box-sizing: border-box;
      `;

      bTaste.onclick = (e) => {
        e.stopPropagation();
        onKeyClick(naechsteMidi);
      };
      wrapper.appendChild(bTaste);
    }
  });

  container.innerHTML = "";
  container.appendChild(wrapper);
}

// =========================================================
// Universeller Klaviatur-Umwandler & c'-Anker für alle 51 Kapitel
// =========================================================
(function () {
  const NOTEN_NAMEN = ["C", "Cis", "D", "Dis", "E", "F", "Fis", "G", "Gis", "A", "Ais", "H"];

  function pruefeUndErsetzeKapitelKlaviaturen() {
    const main = document.getElementById("main-content");
    if (!main) return;

    const aktiveStartFn =
      (typeof window !== "undefined" && window._msamHerzen && window._msamHerzen.startFn) || "";

    const brauchtZweiOktaven =
      aktiveStartFn.startsWith("starteKap18") ||
      aktiveStartFn.startsWith("starteKap20") ||
      aktiveStartFn.startsWith("starteKap24") ||
      aktiveStartFn.startsWith("starteKap29") ||
      aktiveStartFn.startsWith("starteKap31") ||
      aktiveStartFn.startsWith("starteKap32") ||
      aktiveStartFn.startsWith("starteKap38") ||
      aktiveStartFn.startsWith("starteKap39") ||
      aktiveStartFn.startsWith("starteKap40") ||
      aktiveStartFn.startsWith("starteKap41") ||
      aktiveStartFn.startsWith("starteKap45") ||
      aktiveStartFn.startsWith("starteKap46") ||
      aktiveStartFn.startsWith("starteKap51");

    // 1. Selbstgebaute SVG-Klaviaturen in Kapiteln erkennen und ersetzen
    main.querySelectorAll("svg").forEach((svg) => {
      if (svg.dataset.msamKlaviaturErsetzt === "1") return;
      const ersteTaste = svg.querySelector('rect[onclick*="("]');
      if (!ersteTaste) return;

      const onclickText = ersteTaste.getAttribute("onclick") || "";
      if (!svg.querySelector('rect[fill="#ffffff"]') || !svg.querySelector('rect[fill="#0f172a"]')) {
        return;
      }

      const match = onclickText.match(/^([a-zA-Z0-9_]+)\(([^)]*)\)/);
      if (!match) return;
      const callbackName = match[1];
      const ersterArg = (match[2] || "").split(",")[0].trim();
      const erwartetNurMidi = /^\d+$/.test(ersterArg);

      svg.dataset.msamKlaviaturErsetzt = "1";
      const container = document.createElement("div");
      container.id = "auto-klaviatur-" + Math.random().toString(36).slice(2, 7);
      container.style.cssText = "width: 100%; max-width: 560px; margin: 8px auto; display: block;";

      const parent = svg.parentElement;
      if (parent) {
        parent.style.display = "block";
        parent.style.width = "100%";
        parent.replaceChild(container, svg);
      }

      let autoStart = brauchtZweiOktaven ? 48 : 60;
      let autoEnd = 72;
      if (aktiveStartFn.startsWith("starteKap14")) {
        autoStart = 48; // kleines c
        autoEnd = 62;   // d'
      }

      if (typeof baueKlaviatur === "function") {
        baueKlaviatur(container.id, {
          startMidi: autoStart,
          endMidi: autoEnd,
          onKeyClick: (midi) => {
            const tonName = NOTEN_NAMEN[midi % 12];
            if (typeof window[callbackName] === "function") {
              if (erwartetNurMidi) {
                window[callbackName](midi);
              } else {
                window[callbackName](tonName, midi);
              }
            }
          }
        });
      }
    });

    // 2. Falls ein Kapitel eigene HTML-Buttons mit MIDI 60 hat: c'-Badge ergänzen (ausser Kap. 3)
    if (!aktiveStartFn.startsWith("starteKap2Spiel")) {
      main
        .querySelectorAll('[data-midi="60"], [onclick*="spieleMidi(60"], [onclick*="Taste(60"]')
        .forEach((el) => {
          if (el.dataset.cMarkiert === "1") return;
          el.dataset.cMarkiert = "1";
          const txt = (el.innerText || "").trim();
          if (txt === "c'" || txt === "C") return;

          if (window.getComputedStyle(el).position === "static") {
            el.style.position = "relative";
          }
          const badge = document.createElement("span");
          badge.textContent = "c'";
          badge.style.cssText =
            "position:absolute; bottom:6px; left:50%; transform:translateX(-50%); font-size:11px; font-weight:900; color:#e11d48; background:#ffe4e6; border:1px solid #fda4af; border-radius:999px; padding:1px 6px; line-height:1.2; pointer-events:none; z-index:5;";
          el.appendChild(badge);
        });
    }
  }

  new MutationObserver(pruefeUndErsetzeKapitelKlaviaturen).observe(document.body, {
    childList: true,
    subtree: true
  });
  setInterval(pruefeUndErsetzeKapitelKlaviaturen, 180);
})();
