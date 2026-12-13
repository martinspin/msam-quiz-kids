// Zeichnet Violin-, Bass- oder schlüssellose Notensysteme inkl. Hilfslinien, Vorzeichen & Spickzettel
function renderNotenSystem(containerId, config) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const {
    schluessel = "violin", // "violin", "bass" oder "ohne"
    tonart = "",           // "G", "D", "A" (1-3#) oder "F", "B", "Es" (1-3b) für Generalvorzeichen
    noten = [],            // [{ stufe: 2, farbe: "#4f46e5", label: "g'", kreuz: true, mitHals: true, schlaege: 1 }]
    zeigeSpickzettel = false,
    taktstrichNach = null  // Index der Note, nach der ein Taktstrich gezeichnet wird
  } = config;

  const breite = 640;
  const hoehe = 215;
  const mitteY = 108;
  const linienAbstand = 22;

  const yFuerStufe = (stufe) => {
    const abstandZurMitte = (4 - stufe) * (linienAbstand / 2);
    return mitteY + abstandZurMitte;
  };

  let svg = `<svg viewBox="0 0 ${breite} ${hoehe}" style="width:100%; height:auto; background:#fff; border-radius:16px; border:1.5px solid #e2e8f0; display:block;">`;

  // 5 Notenlinien zeichnen (Stufen 0, 2, 4, 6, 8)
  for (let i = 0; i < 5; i++) {
    const stufe = i * 2;
    const y = yFuerStufe(stufe);
    const hervorheben =
      zeigeSpickzettel &&
      ((schluessel === "violin" && stufe === 2) || (schluessel === "bass" && stufe === 6));
    svg += `<line x1="22" y1="${y}" x2="${breite - 22}" y2="${y}" stroke="${hervorheben ? "#f97316" : "#475569"}" stroke-width="${hervorheben ? 3 : 2}" />`;
  }

  // Spickzettel-Ankerpunkte als Geister-Noten einblenden
  if (zeigeSpickzettel) {
    const anker =
      schluessel === "violin"
        ? [
            { stufe: -2, name: "c'", farbe: "#2563eb", x: 116, hilfe: true },
            { stufe: 2, name: "g'", farbe: "#f97316", x: 150, hilfe: false },
            { stufe: 5, name: "c''", farbe: "#9333ea", x: 184, hilfe: false }
          ]
        : [
            { stufe: 3, name: "c", farbe: "#9333ea", x: 116, hilfe: false },
            { stufe: 6, name: "f", farbe: "#f97316", x: 150, hilfe: false },
            { stufe: 10, name: "c'", farbe: "#2563eb", x: 184, hilfe: true }
          ];

    anker.forEach((a) => {
      const ay = yFuerStufe(a.stufe);
      if (a.hilfe) {
        svg += `<line x1="${a.x - 16}" y1="${ay}" x2="${a.x + 16}" y2="${ay}" stroke="${a.farbe}" stroke-width="2.5" opacity="0.7" />`;
      }
      svg += `<ellipse cx="${a.x}" cy="${ay}" rx="11" ry="8.5" transform="rotate(-14 ${a.x} ${ay})" fill="${a.farbe}" fill-opacity="0.22" stroke="${a.farbe}" stroke-width="1.8" />`;
      svg += `<text x="${a.x}" y="${ay + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${a.farbe}">${a.name}</text>`;
    });
  }

  // Notenschlüssel links einbinden (bei "ohne" bleibt er leer!)
  if (schluessel === "violin") {
    svg += `<image href="violin.svg" x="22" y="19" width="81" height="180" preserveAspectRatio="xMidYMid meet" />`;
  } else if (schluessel === "bass") {
    svg += `<image href="bass.svg" x="26" y="64" height="72" />`;
  }

  // Generalvorzeichen direkt hinter dem Notenschlüssel (G, D, A mit sharp.svg & F, B, Es mit flat.svg)
  const kreuzStufen = schluessel === "bass" ? Array.of(6, 3, 7) : Array.of(8, 5, 9); // fis, cis, gis
  const beStufen = schluessel === "bass" ? Array.of(2, 5, 1) : Array.of(4, 7, 3);    // b, es, as

  const kreuzAnzahl = { G: 1, D: 2, A: 3 }[tonart] || 0;
  const beAnzahl = { F: 1, B: 2, Es: 3 }[tonart] || 0;

  for (let i = 0; i < kreuzAnzahl; i++) {
    const gy = yFuerStufe(kreuzStufen[i]);
    svg += `<image href="sharp.svg" x="${103 + i * 22}" y="${gy - 28.5}" width="18" height="57" preserveAspectRatio="xMidYMid meet" />`;
  }
  for (let i = 0; i < beAnzahl; i++) {
    const fy = yFuerStufe(beStufen[i]);
    svg += `<image href="flat.svg" x="${102 + i * 22}" y="${fy - 34}" width="24" height="52" preserveAspectRatio="xMidYMid meet" />`;
  }
  // Spiel-Noten zeichnen
  const vzAnzahl = Math.max(kreuzAnzahl, beAnzahl);
  const linksOffset = zeigeSpickzettel ? 226 : (vzAnzahl > 0 ? 156 + vzAnzahl * 22 : 148);
  const verfuegbar = breite - linksOffset - 60;

  noten.forEach((note, idx) => {
    const x =
      noten.length <= 1
        ? (breite + linksOffset) / 2
        : linksOffset + (verfuegbar / (noten.length - 1)) * idx;
    const y = yFuerStufe(note.stufe);

    const istWeisseNote =
      note.schlaege === 2 ||
      note.schlaege === 4 ||
      Boolean(note.halb) ||
      Boolean(note.ganz) ||
      (note.farbe || "").toLowerCase() === "#ffffff";

    const rahmenFarbe =
      (note.farbe || "").toLowerCase() === "#ffffff" ? "#1e293b" : note.farbe || "#1e293b";

    // Vorzeichen direkt vor der Note
    if (note.kreuz) {
      const kreuzY = typeof note.kreuzStufe === "number" ? yFuerStufe(note.kreuzStufe) : y;
      svg += `<image href="sharp.svg" x="${x - 36}" y="${kreuzY - 28.5}" width="18" height="57" preserveAspectRatio="xMidYMid meet" />`;
    }
    if (note.be) {
      const beY = typeof note.beStufe === "number" ? yFuerStufe(note.beStufe) : y;
      svg += `<image href="flat.svg" x="${x - 38}" y="${beY - 34}" width="24" height="52" preserveAspectRatio="xMidYMid meet" />`;
    }
    if (note.aufloesung) {
      const natY = typeof note.aufloesungStufe === "number" ? yFuerStufe(note.aufloesungStufe) : y;
      svg += `<image href="natural.svg" x="${x - 36}" y="${natY - 28.5}" width="18" height="57" preserveAspectRatio="xMidYMid meet" />`;
    }

    svg += `<g class="nr-note-item" data-idx="${idx}" style="cursor:pointer;">`;

    // Notenhals optional (nicht bei Ganzer Note)
    if (note.mitHals && note.schlaege !== 4 && !note.ganz) {
      if (note.stufe <= 4) {
        svg += `<line x1="${x + 12.5}" y1="${y}" x2="${x + 12.5}" y2="${y - 48}" stroke="${rahmenFarbe}" stroke-width="3" />`;
      } else {
        svg += `<line x1="${x - 12.5}" y1="${y}" x2="${x - 12.5}" y2="${y + 48}" stroke="${rahmenFarbe}" stroke-width="3" />`;
      }
    }

    // Hilfslinien auf geraden Stufen (-2, -4 bzw. 10, 12)
    let hilfslinienSvg = "";
    if ((schluessel === "violin" || schluessel === "bass") && note.stufe <= -2) {
      for (let hStufe = -2; hStufe >= note.stufe; hStufe -= 2) {
        const hy = yFuerStufe(hStufe);
        hilfslinienSvg += `<line x1="${x - 22}" y1="${hy}" x2="${x + 22}" y2="${hy}" stroke="#1e293b" stroke-width="2.5" />`;
      }
    }
    if ((schluessel === "violin" || schluessel === "bass") && note.stufe >= 10) {
      for (let hStufe = 10; hStufe <= note.stufe; hStufe += 2) {
        const hy = yFuerStufe(hStufe);
        hilfslinienSvg += `<line x1="${x - 22}" y1="${hy}" x2="${x + 22}" y2="${hy}" stroke="#1e293b" stroke-width="2.5" />`;
      }
    }

    if (istWeisseNote) {
      // Bei Halben/Ganzen Noten: Linien laufen sichtbar durch den offenen Kopf
      svg += `<ellipse cx="${x}" cy="${y}" rx="14" ry="10.5" transform="rotate(-14 ${x} ${y})" fill="none" stroke="${rahmenFarbe}" stroke-width="3.5" />`;
      svg += hilfslinienSvg;
    } else {
      // Bei dunklen/farbigen Noten: Hilfslinien zuerst, Kopf deckt komplett ab
      svg += hilfslinienSvg;
      svg += `<ellipse cx="${x}" cy="${y}" rx="14" ry="10.5" transform="rotate(-14 ${x} ${y})" fill="${note.farbe}" />`;
    }

    if (note.label) {
      svg += `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="${istWeisseNote ? rahmenFarbe : "#ffffff"}">${note.label}</text>`;
    }
    if (note.akzent) {
      const halsUnten = note.mitHals && note.stufe > 4;
      const ay = halsUnten ? y - 22 : y + 22;
      svg += `<polyline points="${x - 10},${ay - 6} ${x + 10},${ay} ${x - 10},${ay + 6}" fill="none" stroke="${rahmenFarbe}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />`;
    }
    svg += `</g>`;

    // Taktstrich optional
    if (typeof taktstrichNach === "number" && idx === taktstrichNach && noten.length > 1) {
      const tx = x + (verfuegbar / (noten.length - 1)) * 0.5;
      svg += `<line x1="${tx}" y1="${yFuerStufe(8)}" x2="${tx}" y2="${yFuerStufe(0)}" stroke="#dc2626" stroke-width="4" />`;
    }
  });

  // Artikulations-Zeichen (immer am Notenkopf gegenüber vom Hals!)
  if (noten.length > 0 && config.artikulation) {
    const pos = noten.map((n, i) => ({
      x: noten.length <= 1 ? (breite + linksOffset) / 2 : linksOffset + (verfuegbar / (noten.length - 1)) * i,
      y: yFuerStufe(n.stufe),
      halsUnten: n.mitHals && n.stufe > 4
    }));

    if (config.artikulation === "legato" && pos.length >= 2) {
      const p0 = pos.at(0);
      const pEnd = pos.at(-1);
      const alleOben = pos.every((p) => p.halsUnten);
      if (alleOben) {
        const hoechsterY = Math.min(...pos.map((p) => p.y));
        svg += `<path d="M ${p0.x - 6} ${p0.y - 18} Q ${(p0.x + pEnd.x) / 2} ${hoechsterY - 46} ${pEnd.x + 6} ${pEnd.y - 18}" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />`;
      } else {
        const tiefsterY = Math.max(...pos.map((p) => p.y));
        svg += `<path d="M ${p0.x - 6} ${p0.y + 18} Q ${(p0.x + pEnd.x) / 2} ${tiefsterY + 46} ${pEnd.x + 6} ${pEnd.y + 18}" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />`;
      }
    } else if (config.artikulation === "staccato") {
      pos.forEach((p) => {
        const py = p.halsUnten ? p.y - 18 : p.y + 18;
        svg += `<circle cx="${p.x}" cy="${py}" r="4.5" fill="#dc2626" />`;
      });
    } else if (config.artikulation === "tenuto") {
      pos.forEach((p) => {
        const py = p.halsUnten ? p.y - 18 : p.y + 18;
        svg += `<line x1="${p.x - 10}" y1="${py}" x2="${p.x + 10}" y2="${py}" stroke="#0d9488" stroke-width="4" stroke-linecap="round" />`;
      });
    }
  }

  svg += `</svg>`;
  container.innerHTML = svg;
}
