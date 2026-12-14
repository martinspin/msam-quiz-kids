// =========================================================
// KLAVIATUR.JS – Interaktive Klaviatur (für alle 50 Kapitel)
// =========================================================

function istTastenSuchAufgabe() {
  const main = document.getElementById("main-content");
  if (!main) return false;
  const text = (main.innerText || "").toLowerCase();
  return (
    text.includes("welche taste") ||
    text.includes("wo liegt") ||
    text.includes("finde ") ||
    text.includes("tippe ") ||
    text.includes("drücke ") ||
    text.includes("spiele ") ||
    text.includes("anklicken") ||
    text.includes("auf dem klavier")
  );
}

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
    aktiveStartFn.startsWith("starteKap28") ||
    aktiveStartFn.startsWith("starteKap29") ||
    aktiveStartFn.startsWith("starteKap31") ||
    aktiveStartFn.startsWith("starteKap32") ||
    aktiveStartFn.startsWith("starteKap36") ||
    aktiveStartFn.startsWith("starteKap38") ||
    aktiveStartFn.startsWith("starteKap39") ||
    aktiveStartFn.startsWith("starteKap40") ||
    aktiveStartFn.startsWith("starteKap41") ||
    aktiveStartFn.startsWith("starteKap45") ||
    aktiveStartFn.startsWith("starteKap46") ||
    aktiveStartFn.startsWith("starteKap51");

  if (aktiveStartFn.startsWith("starteKap14")) {
    startMidi = 48; // kleines c
    endMidi = 64;   // eingestrichenes d'
  } else if (!brauchtGrossenUmfang && (!hatHighlights || (minHighlight >= 60 && maxHighlight <= 72))) {
    startMidi = 60; // c'
    endMidi = 72;   // c''
  }

  const kapMatch = aktiveStartFn.match(/^starteKap(\d+)/);
  const kapNr = kapMatch ? parseInt(kapMatch[1], 10) : (window._aktivesKapitelId ?? 0);
  const verbergeCAnker =
    kapNr >= 7 ||
    aktiveStartFn.startsWith("starteKap2Spiel") ||
    aktiveStartFn.startsWith("starteKap6") ||
    istTastenSuchAufgabe();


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
  wrapper.className = "msam-klaviatur-wrapper";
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

    if (zeigeNotennamen && !verbergeCAnker) {
      const label = istSchlossC ? "c'" : notenNamen.at(midi % 12);
      taste.innerHTML = `<span style="font-size:13px; font-weight:800; color:${istSchlossC ? "#e11d48" : "#475569"};">${label}</span>`;
    } else if (zeigeNotennamen && verbergeCAnker) {
      const label = notenNamen.at(midi % 12);
      taste.innerHTML = `<span style="font-size:13px; font-weight:800; color:#475569;">${label}</span>`;
    } else if (istSchlossC && !verbergeCAnker) {
      taste.innerHTML = `<span style="font-size:11px; font-weight:900; color:#e11d48; background:#ffe4e6; border:1px solid #fda4af; border-radius:999px; padding:1px 6px; line-height:1.2; pointer-events:none;">c'</span>`;
    }

    taste.onclick = () => onKeyClick(midi);
    wrapper.appendChild(taste);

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
// Automatischer Umwandler: Ersetzt alte SVG-Klaviaturen durch baueKlaviatur()
// =========================================================
(function () {
  function ersetzeAlteSvgKlaviaturen() {
    const main = document.getElementById("main-content");
    if (!main) return;

    main.querySelectorAll("svg").forEach((svg) => {
      if (svg.dataset.msamErsetzt === "1") return;
      if (svg.querySelector("[ondrop]")) return;

      const weisseRects = Array.from(svg.querySelectorAll('rect[fill="#ffffff"], rect[fill="#fef08a"]'));
      if (weisseRects.length < 5) return;

      const alleRects = Array.from(svg.querySelectorAll("rect[onclick]"));
      const midis = alleRects
        .map((r) => {
          const m = (r.getAttribute("onclick") || "").match(/\b(4[89]|5\d|6\d|7[0-9]|8[0-4])\b/);
          return m ? parseInt(m[1], 10) : null;
        })
        .filter((n) => n !== null);

      if (midis.length < 5) return;

      svg.dataset.msamErsetzt = "1";
      const startMidi = Math.min(...midis);
      const endMidi = Math.max(...midis);

      const handlerMap = new Map();
      alleRects.forEach((r) => {
        const oc = r.getAttribute("onclick") || "";
        const m = oc.match(/\b(4[89]|5\d|6\d|7[0-9]|8[0-4])\b/);
        if (m) handlerMap.set(parseInt(m[1], 10), () => r.dispatchEvent(new MouseEvent("click")));
      });

      const box = document.createElement("div");
      box.id = "auto-klaviatur-" + Math.random().toString(36).slice(2, 8);
      box.style.margin = "12px auto";
      svg.style.display = "none";
      svg.parentNode.insertBefore(box, svg);

      baueKlaviatur(box.id, {
        startMidi,
        endMidi,
        onKeyClick: (midi) => {
          const fn = handlerMap.get(midi);
          if (fn) fn();
          else if (typeof klavierAudio !== "undefined") klavierAudio.spieleMidi(midi, 0.5);
        }
      });
    });
  }

  new MutationObserver(ersetzeAlteSvgKlaviaturen).observe(document.body, {
    childList: true,
    subtree: true
  });
  setInterval(ersetzeAlteSvgKlaviaturen, 200);
})();
