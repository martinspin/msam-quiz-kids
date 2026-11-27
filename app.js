// =========================================================
// APP.JS (TEIL 1 VON 6): KAPITEL_DATEN (Stufe 1)
// =========================================================

const KAPITEL_DATEN = Array.of(
  {
    id: 0,
    stufe: 1,
    titel: "1. Gehör & Klang-Entdecker",
    icon: "👂",
    farbe: "#f59e0b",
    beschreibung: "Hoch oder tief, gleich oder verschieden, Melodie-Richtung & Staccato/Legato!",
    spiele: Array.of(
      { id: "kap0_2", titel: "1.1 Hoch oder tief?", punkte: 100, startFn: "starteKap0Spiel(1)" },
      { id: "kap0_3", titel: "1.2 Gleich oder verschieden?", punkte: 100, startFn: "starteKap0Spiel(2)" },
      { id: "kap0_4", titel: "1.3 Steigt oder fällt die Melodie?", punkte: 120, startFn: "starteKap0Spiel(3)" },
      { id: "kap0_5", titel: "1.4 Staccato oder Legato?", punkte: 140, startFn: "starteKap0Spiel(4)" },
      { id: "kap0_boss", titel: "1.5 Boss-Challenge: Gehör-Entdecker", punkte: 220, startFn: "starteKap0Spiel(5)" }
    )
  },
  {
    id: 1,
    stufe: 1,
    titel: "2. Die 7 Stammtöne",
    icon: "🔤",
    farbe: "#e11d48",
    beschreibung: "C, D, E, F, G, A, H – lerne das musikalische Alphabet vorwärts und rückwärts!",
    spiele: Array.of(
      { id: "kap1_1", titel: "2.1 Ordne die Töne", punkte: 120, startFn: "starteKap1Spiel(1)" },
      { id: "kap1_2", titel: "2.2 Stammton oder nicht?", punkte: 120, startFn: "starteKap1Spiel(2)" },
      { id: "kap1_3", titel: "2.3 Finde den Nachbarn", punkte: 140, startFn: "starteKap1Spiel(3)" },
      { id: "kap1_4", titel: "2.4 Lücken-Detektiv", punkte: 140, startFn: "starteKap1Spiel(4)" },
      { id: "kap1_6", titel: "2.5 Stammtöne-Meister", punkte: 200, startFn: "starteKap1Spiel(6)" }
    )
  },
  {
    id: 2,
    stufe: 1,
    titel: "3. Klaviatur-Entdecker",
    icon: "🎹",
    farbe: "#d97706",
    beschreibung: "Zwillinge, Drillinge und alle weissen Tasten – werde zum echten Tasten-Profi!",
    spiele: Array.of(
      { id: "kap2_1", titel: "3.1 Zwillinge & Drillinge", punkte: 120, startFn: "starteKap2Spiel(1)" },
      { id: "kap2_2", titel: "3.2 C – D – E an den Zwillingen", punkte: 140, startFn: "starteKap2Spiel(2)" },
      { id: "kap2_3", titel: "3.3 F – G – A – H an den Drillingen", punkte: 140, startFn: "starteKap2Spiel(3)" },
      { id: "kap2_4", titel: "3.4 Welche Taste leuchtet?", punkte: 150, startFn: "starteKap2Spiel(4)" },
      { id: "kap2_6", titel: "3.5 Klaviertasten-Meister", punkte: 250, startFn: "starteKap2Spiel(6)" }
    )
  },
  {
    id: 4,
    stufe: 1,
    titel: "4. Noten lesen lernen",
    icon: "🎼",
    farbe: "#4f46e5",
    beschreibung: "Linien, Zwischenräume, Schritte & Sprünge im Notensystem!",
    spiele: Array.of(
      { id: "kap4_1", titel: "4.1 Linie oder Zwischenraum?", punkte: 120, startFn: "starteKap4Spiel(1)" },
      { id: "kap4_2", titel: "4.2 Höher, tiefer oder gleich?", punkte: 140, startFn: "starteKap4Spiel(2)" },
      { id: "kap4_3", titel: "4.3 Schritte & Sprünge", punkte: 150, startFn: "starteKap4Spiel(3)" },
      { id: "kap4_4", titel: "4.4 Melodie-Verlauf lesen", punkte: 180, startFn: "starteKap4Spiel(4)" },
      { id: "kap4_5", titel: "4.5 Noten-Detektiv Boss", punkte: 250, startFn: "starteKap4Spiel(5)" }
    )
  },
  {
    id: 5,
    stufe: 1,
    titel: "5. Rhythmus & Notenwerte",
    icon: "🥁",
    farbe: "#16a34a",
    beschreibung: "da, bon-bon, kau-gum-mi, gum-mi-bärch-en und der Live-Tap-Groove!",
    spiele: Array.of(
      { id: "kap5_1", titel: "5.1 Süssigkeiten-Notenwerte", punkte: 100, startFn: "starteKap5Spiel(1)" },
      { id: "kap5_2", titel: "5.2 Schläge zusammenzählen", punkte: 120, startFn: "starteKap5Spiel(2)" },
      { id: "kap5_3", titel: "5.3 Live-Tap-Groove: da & sch", punkte: 140, startFn: "starteKap5Spiel(3)" },
      { id: "kap5_4", titel: "5.4 Live-Tap-Groove: Lange Noten", punkte: 160, startFn: "starteKap5Spiel(4)" },
      { id: "kap5_5", titel: "5.5 Boss-Challenge: Rhythmus-Entdecker", punkte: 200, startFn: "starteKap5Spiel(5)" }
    )
  },
  {
    id: 6,
    stufe: 1,
    titel: "6. Violinschlüssel & Notennamen",
    icon: "🎼",
    farbe: "#7c3aed",
    beschreibung: "Die 3 Anker-Töne C–E–G, Noten von C bis A lesen und erste Lieder spielen!",
    spiele: Array.of(
      { id: "kap6_1", titel: "6.1 Die 3 Anker-Töne (C – E – G)", punkte: 150, startFn: "starteKap6Spiel(1)" },
      { id: "kap6_2", titel: "6.2 Notennamen lesen (C bis A)", punkte: 170, startFn: "starteKap6Spiel(2)" },
      { id: "kap6_3", titel: "6.3 Note auf dem Klavier finden", punkte: 190, startFn: "starteKap6Spiel(3)" },
      { id: "kap6_4", titel: "6.4 Kinderlieder nach Noten spielen", punkte: 230, startFn: "starteKap6Spiel(4)" },
      { id: "kap6_5", titel: "6.5 Violinschlüssel-Meister", punkte: 280, startFn: "starteKap6Spiel(5)" }
    )
  },
  // =========================================================
  // APP.JS (TEIL 2 VON 6): KAPITEL_DATEN (Stufe 2)
  // =========================================================
  {
    id: 7,
    stufe: 2,
    titel: "Kapitel 7: Hörübung – Halbton & Ganzton",
    icon: "👂",
    farbe: "#06b6d4",
    beschreibung: "Kleine und große Tonschritte genau heraushören",
    spiele: Array.of(
      { id: "kap7_1", titel: "7.1 Die Klang-Lupe", punkte: 100, startFn: "starteKap7Spiel(1)" },
      { id: "kap7_2", titel: "7.2 Halbton oder Ganzton?", punkte: 120, startFn: "starteKap7Spiel(2)" },
      { id: "kap7_3", titel: "7.3 Nach oben oder unten?", punkte: 130, startFn: "starteKap7Spiel(3)" },
      { id: "kap7_4", titel: "7.4 Melodie-Treppe", punkte: 150, startFn: "starteKap7Spiel(4)" },
      { id: "kap7_5", titel: "7.5 Halbton-Versteck", punkte: 170, startFn: "starteKap7Spiel(5)" },
      { id: "kap7_6", titel: "7.6 Boss-Challenge: Ohren-Profi", punkte: 200, startFn: "starteKap7Spiel(6)" }
    )
  },
  {
    id: 8,
    stufe: 2,
    titel: "Kapitel 8: Tonnamen mit Kreuz (♯)",
    icon: "♯",
    farbe: "#f59e0b",
    beschreibung: "Theorie: Aus F wird Fis – wie das Kreuz die Namen verändert",
    spiele: Array.of(
      { id: "kap8_1", titel: "8.1 Die Zauber-Endung „-is“", punkte: 100, startFn: "starteKap8Spiel(1)" },
      { id: "kap8_2", titel: "8.2 Die „-is“ Wort-Fabrik", punkte: 120, startFn: "starteKap8Spiel(2)" },
      { id: "kap8_3", titel: "8.3 Sortier-Maschine", punkte: 130, startFn: "starteKap8Spiel(3)" },
      { id: "kap8_4", titel: "8.4 Paare-Memory", punkte: 150, startFn: "starteKap8Spiel(4)" },
      { id: "kap8_5", titel: "8.5 Kreuz-Detektiv", punkte: 150, startFn: "starteKap8Spiel(5)" },
      { id: "kap8_6", titel: "8.6 Meister-Übersetzer", punkte: 200, startFn: "starteKap8Spiel(6)" }
    )
  },
  {
    id: 9,
    stufe: 2,
    titel: "Kapitel 9: Schwarze Tasten & Kreuz",
    icon: "🎹",
    farbe: "#3b82f6",
    beschreibung: "Tastatur: Cis, Dis, Fis, Gis und Ais auf dem Klavier finden",
    spiele: Array.of(
      { id: "kap9_1", titel: "9.1 Zwillinge & Drillinge", punkte: 100, startFn: "starteKap9Spiel(1)" },
      { id: "kap9_2", titel: "9.2 Schwarze Tasten finden", punkte: 120, startFn: "starteKap9Spiel(2)" },
      { id: "kap9_3", titel: "9.3 Halbton hoch zum Kreuz", punkte: 130, startFn: "starteKap9Spiel(3)" },
      { id: "kap9_4", titel: "9.4 Tasten-Detektiv", punkte: 150, startFn: "starteKap9Spiel(4)" },
      { id: "kap9_5", titel: "9.5 Kreuztöne spielen", punkte: 150, startFn: "starteKap9Spiel(5)" },
      { id: "kap9_6", titel: "9.6 Tasten-Meister", punkte: 200, startFn: "starteKap9Spiel(6)" }
    )
  },
  {
    id: 10,
    stufe: 2,
    titel: "Kapitel 10: Kreuz im Violinschlüssel",
    icon: "𝄞",
    farbe: "#8b5cf6",
    beschreibung: "Notation: Versetzungszeichen ♯ vor der Note (gilt 1 Takt lang)",
    spiele: Array.of(
      { id: "kap10_1", titel: "10.1 Das ♯ vor der Note", punkte: 100, startFn: "starteKap10Spiel(1)" },
      { id: "kap10_2", titel: "10.2 Kreuz-Platzierer", punkte: 120, startFn: "starteKap10Spiel(2)" },
      { id: "kap10_3", titel: "10.3 Die Taktstrich-Mauer", punkte: 130, startFn: "starteKap10Spiel(3)" },
      { id: "kap10_4", titel: "10.4 Takt-Detektiv", punkte: 150, startFn: "starteKap10Spiel(4)" },
      { id: "kap10_5", titel: "10.5 Noten & Tasten verbinden", punkte: 150, startFn: "starteKap10Spiel(5)" },
      { id: "kap10_6", titel: "10.6 Meister-Melodien", punkte: 200, startFn: "starteKap10Spiel(6)" }
    )
  },
  {
    id: 11,
    stufe: 2,
    titel: "Kapitel 11: Rhythmik – Achtel (lo-li) & Notenwerte",
    icon: "🥁",
    farbe: "#ec4899",
    beschreibung: "Süssigkeiten-Rhythmen mit lo-li, da, bon-bon & Pop-Band spielen",
    spiele: Array.of(
      { id: "kap11_1", titel: "11.1 Süssigkeiten-Notenwerte: lo-li", punkte: 100, startFn: "starteKap11Spiel(1)" },
      { id: "kap11_2", titel: "11.2 Schläge zusammenzählen", punkte: 120, startFn: "starteKap11Spiel(2)" },
      { id: "kap11_3", titel: "11.3 Live-Tap-Groove: da & lo-li", punkte: 130, startFn: "starteKap11Spiel(3)" },
      { id: "kap11_4", titel: "11.4 Live-Tap-Groove: Lange Noten & sch", punkte: 150, startFn: "starteKap11Spiel(4)" },
      { id: "kap11_5", titel: "11.5 Rhythmus-Entdecker (Hören)", punkte: 150, startFn: "starteKap11Spiel(5)" },
      { id: "kap11_6", titel: "11.6 Trommel-Meister", punkte: 200, startFn: "starteKap11Spiel(6)" }
    )
  },
  {
    id: 12,
    stufe: 2,
    titel: "Kapitel 12: Stufe-2-Spielewelt",
    icon: "🎲",
    farbe: "#10b981",
    beschreibung: "Spiel: Memory, Schatzsuche & Rätselspaß zu allem aus Stufe 2",
    spiele: Array.of(
      { id: "kap12_1", titel: "12.1 Klang-Memory", punkte: 100, startFn: "starteKap12Spiel(1)" },
      { id: "kap12_2", titel: "12.2 Noten- & Tasten-Memory", punkte: 120, startFn: "starteKap12Spiel(2)" },
      { id: "kap12_3", titel: "12.3 Der Kreuz-Schatz", punkte: 130, startFn: "starteKap12Spiel(3)" },
      { id: "kap12_4", titel: "12.4 Rhythmus-Domino", punkte: 150, startFn: "starteKap12Spiel(4)" },
      { id: "kap12_5", titel: "12.5 Blitz-Sortierer", punkte: 150, startFn: "starteKap12Spiel(5)" },
      { id: "kap12_6", titel: "12.6 Großes Stufe-2-Finale", punkte: 250, startFn: "starteKap12Spiel(6)" }
    )
  },



  {
    id: 13,
    stufe: 3,
    titel: "Kapitel 13: Gehörübung – Ausdruck & Dynamik",
    icon: "🔊",
    farbe: "#f59e0b",
    beschreibung: "Laut und leise heraushören: p, mf, f, crescendo & decrescendo",
    spiele: Array.of(
      { id: "kap13_1", titel: "13.1 Piano (p) oder Forte (f)?", punkte: 100, startFn: "starteKap13Spiel(1)" },
      { id: "kap13_2", titel: "13.2 Leise, mittel, laut (p – mf – f)", punkte: 120, startFn: "starteKap13Spiel(2)" },
      { id: "kap13_3", titel: "13.3 Crescendo & Decrescendo", punkte: 140, startFn: "starteKap13Spiel(3)" },
      { id: "kap13_4", titel: "13.4 Ausdrucks-Detektiv", punkte: 160, startFn: "starteKap13Spiel(4)" },
      { id: "kap13_5", titel: "13.5 Dynamik-Meister (Boss)", punkte: 200, startFn: "starteKap13Spiel(5)" }
    )
  },
  {
    id: 14,
    stufe: 3,
    titel: "Kapitel 14: Bassschlüssel (f bis d')",
    icon: "𝄢",
    farbe: "#0284c7",
    beschreibung: "Der F-Schlüssel & der Bass-Schneemann (f – a – c') bis zum Hut d'!",
    spiele: Array.of(
      { id: "kap14_1", titel: "14.1 Der Bass-Schneemann (f – a – c')", punkte: 100, startFn: "starteKap14Spiel(1)" },
      { id: "kap14_2", titel: "14.2 Die Schneemann-Lücken (g & h)", punkte: 120, startFn: "starteKap14Spiel(2)" },
      { id: "kap14_3", titel: "14.3 Der Schneemann-Hut (d') & alle 6 Töne", punkte: 140, startFn: "starteKap14Spiel(3)" },
      { id: "kap14_4", titel: "14.4 Bass-Note auf dem Klavier finden", punkte: 160, startFn: "starteKap14Spiel(4)" },
      { id: "kap14_5", titel: "14.5 Linke-Hand-Melodien (f bis d')", punkte: 180, startFn: "starteKap14Spiel(5)" },
      { id: "kap14_6", titel: "14.6 Boss-Challenge: Bassschlüssel-Meister", punkte: 220, startFn: "starteKap14Spiel(6)" }
    )
  },
  
  {
    id: 15,
    stufe: 3,
    titel: "Kapitel 15: ♭-Töne – Schreibweise & Tastatur",
    icon: "♭",
    farbe: "#0d9488",
    beschreibung: "Aus D wird Des, aus H wird B – und wo liegen die ♭-Töne auf dem Klavier?",
    spiele: Array.of(
      { id: "kap15_1", titel: "15.1 Die Zauber-Endung „-es“ & H → B", punkte: 100, startFn: "starteKap15Spiel(1)" },
      { id: "kap15_2", titel: "15.2 Die ♭-Wort-Fabrik", punkte: 120, startFn: "starteKap15Spiel(2)" },
      { id: "kap15_3", titel: "15.3 Halbton-Fahrstuhl & ♭-Schatzsuche", punkte: 140, startFn: "starteKap15Spiel(3)" },
      { id: "kap15_4", titel: "15.4 ♭-Kärtchen auf Tasten ziehen", punkte: 160, startFn: "starteKap15Spiel(4)" },
      { id: "kap15_5", titel: "15.5 Geheime Zwillinge (♯ = ♭)", punkte: 180, startFn: "starteKap15Spiel(5)" },
      { id: "kap15_6", titel: "15.6 Boss-Challenge: ♭-Tasten-Meister", punkte: 220, startFn: "starteKap15Spiel(6)" }
    )
  },
   {
    id: 16,
    stufe: 3,
    titel: "Kapitel 16: Relatives Lesen & Vorzeichen (♯, ♭, ♮)",
    icon: "♮",
    farbe: "#4f46e5",
    beschreibung: "Ohne Notenschlüssel von einer Startnote aus weiterlesen – mit Kreuz, Be und Auflösungszeichen!",
    spiele: Array.of(
      { id: "kap16_1", titel: "16.1 Das Auflösungszeichen (♮) verstehen", punkte: 100, startFn: "starteKap16Spiel(1)" },
      { id: "kap16_2", titel: "16.2 Relativ wandern ohne Notenschlüssel", punkte: 120, startFn: "starteKap16Spiel(2)" },
      { id: "kap16_3", titel: "16.3 Relativ lesen mit ♯ und ♭", punkte: 150, startFn: "starteKap16Spiel(3)" },
      { id: "kap16_4", titel: "16.4 Takt-Detektiv: Gilt es noch oder löst ♮ auf?", punkte: 170, startFn: "starteKap16Spiel(4)" },
      { id: "kap16_5", titel: "16.5 Relativ lesen & auf dem Klavier spielen", punkte: 190, startFn: "starteKap16Spiel(5)" },
      { id: "kap16_6", titel: "16.6 Boss-Challenge: Vorzeichen- & Relativ-Meister", punkte: 230, startFn: "starteKap16Spiel(6)" }
    )
  },
  {
    id: 17,
    stufe: 3,
    titel: "Kapitel 17: Rhythmik – da-a-li, 3/8 & 6/8 (scho-ko-la ko-ko-na)",
    icon: "🥁",
    farbe: "#d97706",
    beschreibung: "Hüpf-Rhythmus (da-a-li), punktierte Viertelpause, 3/8 (scho-ko-la), 6/8 (scho-ko-la ko-ko-na) & Funk-Band!",
    spiele: Array.of(
      { id: "kap17_1", titel: "17.1 Süssigkeiten-Notenwerte: da-a-li & scho-ko-la", punkte: 110, startFn: "starteKap17Spiel(1)" },
      { id: "kap17_2", titel: "17.2 Schläge & Achtel zusammenzählen", punkte: 130, startFn: "starteKap17Spiel(2)" },
      { id: "kap17_3", titel: "17.3 Live-Tap-Groove: Funky da-a-li (4/4)", punkte: 150, startFn: "starteKap17Spiel(3)" },
      { id: "kap17_4", titel: "17.4 Live-Tap-Groove: 3/8 & 6/8 Schaukel-Funk", punkte: 170, startFn: "starteKap17Spiel(4)" },
      { id: "kap17_5", titel: "17.5 Rhythmus-Entdecker (Hören)", punkte: 180, startFn: "starteKap17Spiel(5)" },
      { id: "kap17_6", titel: "17.6 Boss-Challenge: Funk-Rhythmus-Meister", punkte: 230, startFn: "starteKap17Spiel(6)" }
    )
  },
  {
    id: 18,
    stufe: 3,
    titel: "Kapitel 18: Großes Stufe-3-Abenteuer (Action-Finale)",
    icon: "🏆",
    farbe: "#7c3aed",
    beschreibung: "Piraten-Schatzsuche, Flappy-Notenflug, Super-Mario-Parcours, Dynamik-Rakete, Vorzeichen-Ritter & Drachen-Boss!",
    spiele: Array.of(
      { id: "kap18_1", titel: "18.1 Piraten-Schatzsuche (Stufe-3-Inselkarte)", punkte: 140, startFn: "starteKap18Spiel(1)" },
      { id: "kap18_2", titel: "18.2 Noten-Flieger (Flappy-Schlucht)", punkte: 160, startFn: "starteKap18Spiel(2)" },
      { id: "kap18_3", titel: "18.3 Super-Mario-Noten-Parcours (Jump & Run)", punkte: 180, startFn: "starteKap18Spiel(3)" },
      { id: "kap18_4", titel: "18.4 Dynamik-Rakete (Steinway-Hör-Flug)", punkte: 190, startFn: "starteKap18Spiel(4)" },
      { id: "kap18_5", titel: "18.5 Vorzeichen-Ritter (♯, ♭ & ♮ Zugbrücken)", punkte: 200, startFn: "starteKap18Spiel(5)" },
      { id: "kap18_6", titel: "18.6 Boss-Challenge: Drachen-Finale & Stufe-3-Diplom", punkte: 260, startFn: "starteKap18Spiel(6)" }
    )
  }

);
// =========================================================
// APP.JS (TEIL 3 VON 6): Fortschritts-Speicher & Startseite-Kopf
// =========================================================

function speicherSchluessel() {
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  return profil && profil.id ? `msam_quizkids_stand_${profil.id}` : "klavierEntdeckerFortschritt";
}

window._msamMemoryStand = window._msamMemoryStand || { sterne: 0, erledigt: [] };

function ladeFortschritt() {
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const schluessel = Array.of(
    "klavierEntdeckerFortschritt",
    profil && profil.id ? `msam_quizkids_stand_${profil.id}` : null
  ).filter(Boolean);

  let besteSterne = Number(window._msamMemoryStand.sterne) || 0;
  const erledigtSet = new Set(window._msamMemoryStand.erledigt || []);

  schluessel.forEach((key) => {
    try {
      const roh = localStorage.getItem(key);
      if (roh) {
        const parsed = JSON.parse(roh);
        if ((Number(parsed.sterne) || 0) > besteSterne) {
          besteSterne = Number(parsed.sterne) || 0;
        }
        if (Array.isArray(parsed.erledigt)) {
          parsed.erledigt.forEach((id) => erledigtSet.add(id));
        }
      }
    } catch (e) {}
  });

  const ergebnis = { sterne: besteSterne, erledigt: Array.from(erledigtSet) };
  window._msamMemoryStand = ergebnis;
  return ergebnis;
}

function speichereFortschritt(daten) {
  const merged = ladeFortschritt();
  const finaleSterne = Math.max(Number(daten.sterne) || 0, merged.sterne);
  const finaleErledigt = Array.from(new Set([...merged.erledigt, ...(daten.erledigt || [])]));
  const sichererStand = { sterne: finaleSterne, erledigt: finaleErledigt };

  window._msamMemoryStand = sichererStand;

  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const schluessel = Array.of(
    "klavierEntdeckerFortschritt",
    profil && profil.id ? `msam_quizkids_stand_${profil.id}` : null
  ).filter(Boolean);

  schluessel.forEach((key) => {
    try {
      localStorage.setItem(key, JSON.stringify(sichererStand));
    } catch (e) {}
  });

  aktualisiereSterneAnzeige();

  if (typeof synchronisiereFortschrittMitCloud === "function") {
    synchronisiereFortschrittMitCloud(sichererStand).catch((err) => {
      console.warn("Cloud-Sync wird beim nächsten Schritt wiederholt:", err);
    });
  }
}

function speichereFortschritt(daten) {
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const schluessel = Array.of(
    "klavierEntdeckerFortschritt",
    profil && profil.id ? `msam_quizkids_stand_${profil.id}` : null
  ).filter(Boolean);

  schluessel.forEach((key) => {
    try {
      localStorage.setItem(key, JSON.stringify(daten));
    } catch (e) {}
  });
  aktualisiereSterneAnzeige();
}

function aktualisiereSterneAnzeige() {
  const el = document.getElementById("star-count");
  if (el) el.textContent = ladeFortschritt().sterne;
}

function toggleMsamStufe(nr) {
  const inhalt = document.getElementById(`stufe-inhalt-${nr}`);
  const pfeil = document.getElementById(`stufe-pfeil-${nr}`);
  if (!inhalt) return;
  const istGeradeOffen = inhalt.style.display !== "none";
  inhalt.style.display = istGeradeOffen ? "none" : "block";
  if (pfeil) pfeil.textContent = istGeradeOffen ? "▶" : "▼";
}

function zeigeStartseite() {
  if (typeof appMusik !== "undefined" && typeof appMusik.resumeWennAktiv === "function") {
    appMusik.resumeWennAktiv();
  }
  if (typeof ladeMsamProfil === "function" && !ladeMsamProfil()) {
    zeigeMsamAnmeldung(false);
    return;
  }
  aktualisiereSterneAnzeige();
  const daten = ladeFortschritt();
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const begruessung = profil
    ? `Hallo ${profil.vorname}! 🎹`
    : `Willkommen bei <span style="text-transform:lowercase;">msam quiz kids</span>! 🎹`;

  const stufenMeta = Array.of(
    { nr: 1, titel: "Stufe 1 · Einsteiger-Kids", untertitel: "Gehör, Stammtöne, Klaviatur, Violinschlüssel (c'–g') & Rhythmus", farbe: "#e11d48", duellTitel: "🐎 Musik-Pferderennen gegen Blitz-Huf" },
    { nr: 2, titel: "Stufe 2 · Entdecker-Kids", untertitel: "Halbton & Ganzton, Kreuz (♯), Taktstrich-Mauer & Achtel (lo-li)", farbe: "#7c3aed", duellTitel: "🐸 Frosch-Hüpfen gegen Quak-Bot" },
    { nr: 3, titel: "Stufe 3 · Bass-, Dynamik- & Vorzeichen-Entdecker", untertitel: "Bassschlüssel, Dynamik, ♯ & ♭, punktierte Noten & 6/8-Takt", farbe: "#0d9488", duellTitel: "🐢 Schildkröten-Sprint gegen Turbo-Panzer" },
    { nr: 4, titel: "Stufe 4 · Tonleiter-Surfer", untertitel: "Halbton- & Ganztonschritte, Oktave & erste Dur-Tonleitern", farbe: "#2563eb", duellTitel: "🐬 Delfin-Wellenreiten gegen Sonar-Bot" },
    { nr: 5, titel: "Stufe 5 · Intervall-Flieger", untertitel: "Prime bis Oktave hören & bestimmen, Dynamik & Tempozeichen", farbe: "#6d28d9", duellTitel: "🦅 Adler-Gipfelflug gegen Sturm-Schwinge" },
    { nr: 6, titel: "Stufe 6 · Vorzeichen-Füchse", untertitel: "Quintenzirkel mit Kreuzen (♯) & Bes (♭), Moll-Parallelen", farbe: "#ea580c", duellTitel: "🦊 Fuchs-Fährtenjagd gegen Schlau-Bot" },
    { nr: 7, titel: "Stufe 7 · Akkord-Bändiger", untertitel: "Dur- & Moll-Dreiklänge, Umkehrungen & Begleitmuster", farbe: "#dc2626", duellTitel: "🐉 Drachen-Wolkenritt gegen Funken-Flug" },
    { nr: 8, titel: "Stufe 8 · Musik-Meister:innen", untertitel: "Kadenzen, Formenlehre, Gehör-Mix & grosses Abschluss-Finale", farbe: "#d97706", duellTitel: "🦁 Meister-Löwen-Finale gegen Maestro-Bot" }
  );
  // =========================================================
  // APP.JS (TEIL 4 VON 6): Stufen-Karten & Duell-Leiste
  // =========================================================

  let ersteAktiveGefunden = false;

  const stufenHTML = stufenMeta.map((st) => {
    const stufenKapitel = KAPITEL_DATEN.filter((k) => (k.stufe || 1) === st.nr);
    const gesamtSpiele = stufenKapitel.reduce((sum, k) => sum + k.spiele.length, 0);
    const erledigtSpiele = stufenKapitel.reduce(
      (sum, k) => sum + k.spiele.filter((s) => daten.erledigt.includes(s.id)).length,
      0
    );

    const istFertig = gesamtSpiele > 0 && erledigtSpiele >= gesamtSpiele;
    let istOffen = false;
    if (!istFertig && !ersteAktiveGefunden) {
      istOffen = true;
      ersteAktiveGefunden = true;
    }

    const statusBadge = istFertig
      ? `<span style="background:#dcfce7; border:2px solid #16a34a; border-radius:999px; padding:4px 12px; font-size:13px; font-weight:800; color:#15803d;">✅ Geschafft</span>`
      : `<span style="background:#ffffff; border:2px solid #cbd5e1; border-radius:999px; padding:4px 12px; font-size:13px; font-weight:800; color:#334155;">${erledigtSpiele} / ${gesamtSpiele} ⭐</span>`;

    const kartenHTML = stufenKapitel.map((kap) => {
      const erledigtAnzahl = kap.spiele.filter((s) => daten.erledigt.includes(s.id)).length;
      return `
        <div class="chapter-card" style="border-top: 6px solid ${kap.farbe}; cursor:pointer;"
             onclick="zeigeKapitel(${kap.id})">
          <div class="chapter-icon">${kap.icon}</div>
          <h3>${kap.titel}</h3>
          <p>${kap.beschreibung}</p>
          <div class="chapter-progress">${erledigtAnzahl} / ${kap.spiele.length} Spiele gemeistert</div>
        </div>`;
    }).join("");

    const duellLeisteHTML = istFertig
      ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:14px 20px; background:linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border-top:2px solid #c4b5fd; flex-wrap:wrap;">
          <div>
            <div style="font-size:15px; font-weight:900; color:#5b21b6;">⚔️ Stufen-Duell freigeschaltet: ${st.duellTitel}</div>
            <div style="font-size:12px; color:#6d28d9;">Tritt jetzt gegen den Computer an (+15 Bonus-⭐)!</div>
          </div>
          <button type="button" class="btn-primary" style="background:#7c3aed; flex-shrink:0;" onclick="starteStufenDuell(${st.nr})">Duell starten! 🚀</button>
        </div>`
      : `<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 20px; background:#f8fafc; border-top:1px dashed #cbd5e1; color:#64748b; flex-wrap:wrap;">
          <div style="font-size:14px; font-weight:700;">🔒 Stufen-Duell: ${st.duellTitel} <span style="font-weight:400; font-size:12px;">(wird freigeschaltet, sobald alle Spiele dieser Stufe geschafft sind)</span></div>
        </div>`;

    return `
      <div style="margin-bottom: 18px; border-radius: 18px; overflow: hidden; border: 2px solid #e2e8f0; background: #ffffff; box-shadow: 0 4px 14px rgba(0,0,0,0.04);">
        <button type="button" onclick="toggleMsamStufe(${st.nr})"
                style="width:100%; display:flex; justify-content:space-between; align-items:center; padding:16px 20px; background:${istFertig ? "#f0fdf4" : "#f8fafc"}; border:none; border-left:8px solid ${istFertig ? "#16a34a" : st.farbe}; cursor:pointer; text-align:left; gap:12px;">
          <div>
            <div style="font-size:19px; font-weight:900; color:#0f172a;">${st.titel}</div>
            <div style="font-size:13px; color:#475569; margin-top:2px;">${st.untertitel}</div>
          </div>
          <div style="display:flex; align-items:center; gap:12px; flex-shrink:0;">
            ${statusBadge}
            <span id="stufe-pfeil-${st.nr}" style="font-size:16px; font-weight:900; color:#475569;">${istOffen ? "▼" : "▶"}</span>
          </div>
        </button>
        <div id="stufe-inhalt-${st.nr}" style="display:${istOffen ? "block" : "none"}; padding:16px;">
          <div class="chapters-grid">${kartenHTML}</div>
        </div>
        ${duellLeisteHTML}
      </div>`;
  }).join("");

  document.getElementById("main-content").innerHTML = `
    <div class="hero-box">
      <div style="font-size:13px; font-weight:800; color:#e11d48; text-transform:lowercase; margin-bottom:4px;">
        musikschule appenzeller mittelland
      </div>
      <h1>${begruessung}</h1>
      <p>Wähle eine Stufe und ein Kapitel aus, um Sterne zu sammeln!</p>
      ${typeof baueMsamStatusLeiste === "function" ? baueMsamStatusLeiste() : ""}
    </div>
    ${stufenHTML}
    ${baueMsamDiplomBox(daten, profil)}`;
}
// =========================================================
// APP.JS (TEIL 5 VON 6): Stufen-Diplome (1–8) & PDF-Druck
// =========================================================

const MSAM_DIPLOM_STUFEN = {
  1: {
    titel: "Stufe 1 (Einsteiger-Kids)",
    fach: "Musiklehre, Gehörbildung, Klaviatur, Notenlesen und Rhythmus",
    farbe: "#d97706",
    bgKarte: "linear-gradient(180deg, #fffbeb 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #fffbeb 0%, #ffffff 50%, #fef3c7 100%)",
    linie: "#fde68a",
    emoji: "🎓🏆🎹"
  },
  2: {
    titel: "Stufe 2 (Entdecker-Kids)",
    fach: "Gehörbildung (Halb- & Ganztonschritte), Kreuz-Vorzeichen (♯), schwarzen Tasten und Achtel-Rhythmen",
    farbe: "#7c3aed",
    bgKarte: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 50%, #ede9fe 100%)",
    linie: "#ddd6fe",
    emoji: "🎓🏆🐸"
  },
  3: {
    titel: "Stufe 3 (Rhythmus-Profis)",
    fach: "Auflösungszeichen (♮), punktierten Noten, Taktarten und Pausenwerten",
    farbe: "#0d9488",
    bgKarte: "linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #f0fdfa 0%, #ffffff 50%, #ccfbf1 100%)",
    linie: "#99f6e4",
    emoji: "🎓🏆🐢"
  },
  4: {
    titel: "Stufe 4 (Tonleiter-Surfer)",
    fach: "Halbton- & Ganztonschritten, Oktaven und ersten Dur-Tonleitern",
    farbe: "#2563eb",
    bgKarte: "linear-gradient(180deg, #eff6ff 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #eff6ff 0%, #ffffff 50%, #dbeafe 100%)",
    linie: "#bfdbfe",
    emoji: "🎓🏆🐬"
  },
  5: {
    titel: "Stufe 5 (Intervall-Flieger)",
    fach: "Intervallen von Prime bis Oktave, Dynamik und Tempozeichen",
    farbe: "#6d28d9",
    bgKarte: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 50%, #ede9fe 100%)",
    linie: "#ddd6fe",
    emoji: "🎓🏆🦅"
  },
  6: {
    titel: "Stufe 6 (Vorzeichen-Füchse)",
    fach: "dem Quintenzirkel mit Kreuzen (♯) & Bes (♭) und Moll-Parallelen",
    farbe: "#ea580c",
    bgKarte: "linear-gradient(180deg, #fff7ed 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #fff7ed 0%, #ffffff 50%, #ffedd5 100%)",
    linie: "#fed7aa",
    emoji: "🎓🏆🦊"
  },
  7: {
    titel: "Stufe 7 (Akkord-Bändiger)",
    fach: "Dur- & Moll-Dreiklängen, Umkehrungen und Begleitmustern",
    farbe: "#dc2626",
    bgKarte: "linear-gradient(180deg, #fef2f2 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #fef2f2 0%, #ffffff 50%, #fee2e2 100%)",
    linie: "#fecaca",
    emoji: "🎓🏆🐉"
  },
  8: {
    titel: "Stufe 8 (Musik-Meister:innen)",
    fach: "Kadenzen, Formenlehre, Gehör-Mix und dem grossen Abschluss-Finale",
    farbe: "#d97706",
    bgKarte: "linear-gradient(180deg, #fffbeb 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #fffbeb 0%, #ffffff 50%, #fef3c7 100%)",
    linie: "#fde68a",
    emoji: "🎓🏆🦁"
  }
};

function druckeMsamDiplom(name, sterne, stufeNr = 1) {
  const nr = Number(stufeNr) || 1;
  const info = MSAM_DIPLOM_STUFEN[nr] || MSAM_DIPLOM_STUFEN;
  const datum = new Date().toLocaleDateString("de-CH", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const fenster = window.open("", "_blank", "width=900,height=680");
  if (!fenster) {
    window.print();
    return;
  }
  fenster.document.write(`<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <title>Musik-Diplom Stufe ${nr} – ${name}</title>
  <style>
    @page { size: A4 landscape; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #fffbeb;
      color: #0f172a;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 20px;
    }
    .urkunde {
      width: 100%;
      max-width: 980px;
      background: ${info.bgUrkunde};
      border: 8px double ${info.farbe};
      border-radius: 24px;
      padding: 44px 48px;
      text-align: center;
      box-shadow: 0 12px 35px rgba(15, 23, 42, 0.12);
    }
    .schule {
      font-size: 16px;
      font-weight: 800;
      color: #e11d48;
      letter-spacing: 0.6px;
      margin-bottom: 10px;
    }
    .emoji { font-size: 58px; margin: 8px 0; }
    h1 {
      font-size: 40px;
      font-weight: 900;
      color: ${info.farbe};
      margin: 6px 0 18px;
    }
    .sub { font-size: 18px; color: #475569; }
    .name {
      font-size: 38px;
      font-weight: 900;
      color: #0f172a;
      margin: 14px auto;
      padding: 8px 28px;
      border-bottom: 3px solid ${info.farbe};
      display: inline-block;
    }
    .text {
      font-size: 19px;
      line-height: 1.6;
      color: #334155;
      max-width: 680px;
      margin: 14px auto 28px;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: 36px;
      padding-top: 18px;
      border-top: 1px solid ${info.linie};
      font-size: 15px;
      color: #64748b;
    }
    .sig { text-align: center; min-width: 220px; }
    .sig-line { border-top: 1.5px solid #94a3b8; margin-bottom: 6px; }
  </style>
</head>
<body>
  <div class="urkunde">
    <div class="schule">🎶 musikschule appenzeller mittelland · msam quiz kids</div>
    <div class="emoji">${info.emoji}</div>
    <h1>Offizielles Musik-Diplom</h1>
    <div class="sub">Hiermit wird feierlich bestätigt, dass</div>
    <div class="name">${name}</div>
    <div class="text">
      die <strong>${info.titel}</strong> in ${info.fach} erfolgreich gemeistert und dabei stolze
      <strong>${sterne} ⭐</strong> gesammelt hat!
    </div>
    <div class="footer">
      <div class="sig">
        <div style="font-weight:700; color:#0f172a; margin-bottom:4px;">${datum}</div>
        <div class="sig-line"></div>
        <div>Datum</div>
      </div>
      <div style="font-size:36px;">🌟</div>
      <div class="sig">
        <div style="font-weight:700; color:#e11d48; margin-bottom:4px;">msam quiz kids</div>
        <div class="sig-line"></div>
        <div>musikschule appenzeller mittelland</div>
      </div>
    </div>
  </div>
  <script>
    window.onload = function() {
      setTimeout(function() { window.print(); }, 250);
    };
  </script>
</body>
</html>`);
  fenster.document.close();
}
// =========================================================
// APP.JS (TEIL 6 VON 6): Diplom-Box, Kapitelansicht & Abschluss
// =========================================================

function baueMsamDiplomBox(daten, profil) {
  const name = profil ? `${profil.vorname} ${profil.nachname || ""}`.trim() : "Klavier-Entdecker/in";
  const sichererName = name.replace(/'/g, "\\'").replace(/"/g, "&quot;");

  const fertigeStufen = Array.of(1, 2, 3, 4, 5, 6, 7, 8).filter((nr) => {
    const kap = KAPITEL_DATEN.filter((k) => (k.stufe || 1) === nr);
    const gesamt = kap.reduce((sum, k) => sum + k.spiele.length, 0);
    const erledigt = kap.reduce(
      (sum, k) => sum + k.spiele.filter((s) => daten.erledigt.includes(s.id)).length,
      0
    );
    return gesamt > 0 && erledigt >= gesamt;
  });

  if (fertigeStufen.length === 0) {
    return `
      <div class="card" style="margin-top:20px; text-align:center; border:2px dashed #cbd5e1; background:#f8fafc;">
        <div style="font-size:34px;">🎓</div>
        <h3 style="margin:6px 0;">Dein musikschule appenzeller mittelland Diplom</h3>
        <p style="font-size:14px; color:#64748b; max-width:460px; margin:6px auto 0;">
          Meistere alle Spiele einer Stufe, um dein persönliches Musik-Diplom freizuschalten und auszudrucken!
        </p>
      </div>`;
  }

  return fertigeStufen.map((nr) => {
    const d = MSAM_DIPLOM_STUFEN[nr] || MSAM_DIPLOM_STUFEN;
    return `
      <div id="msam-diplom-karte-${nr}" class="card" style="margin-top:22px; text-align:center; border:4px double ${d.farbe}; background:${d.bgKarte}; padding:28px 20px;">
        <div style="font-size:13px; font-weight:800; color:#e11d48; text-transform:lowercase; letter-spacing:0.5px;">
          musikschule appenzeller mittelland · msam quiz kids
        </div>
        <div style="font-size:46px; margin:8px 0;">${d.emoji}</div>
        <h2 style="font-size:24px; color:${d.farbe}; margin:4px 0;">Offizielles Musik-Diplom · Stufe ${nr}</h2>
        <p style="font-size:15px; color:#475569; margin:8px 0;">Hiermit wird bestätigt, dass</p>
        <div style="font-size:26px; font-weight:900; color:#0f172a; margin:6px 0;">${name}</div>
        <p style="font-size:15px; color:#334155; max-width:520px; margin:8px auto;">
          die <strong>${d.titel}</strong> in ${d.fach} erfolgreich gemeistert und dabei stolze
          <strong>${daten.sterne} ⭐</strong> gesammelt hat!
        </p>
        <div style="margin-top:16px;">
          <button class="btn-primary" style="background:${d.farbe};" onclick="druckeMsamDiplom('${sichererName}', ${daten.sterne}, ${nr})">🖨️ Diplom Stufe ${nr} drucken / als PDF speichern</button>
        </div>
      </div>`;
  }).join("");
}

function zeigeKapitel(kapitelId) {
  const kap = KAPITEL_DATEN.find((k) => k.id === kapitelId);
  if (!kap) {
    zeigeStartseite();
    return;
  }
  const daten = ladeFortschritt();
  const spieleHTML = kap.spiele.map((sp) => {
    const istFertig = daten.erledigt.includes(sp.id);
    return `
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; gap:14px; margin-bottom:12px; border-left:6px solid ${istFertig ? "#16a34a" : kap.farbe};">
        <div>
          <div style="font-size:17px; font-weight:800; color:#0f172a;">
            ${istFertig ? "✅" : "🎯"} ${sp.titel}
          </div>
          <div style="font-size:13px; color:#64748b; margin-top:2px;">
            Belohnung: +${sp.punkte} ⭐
          </div>
        </div>
        <button type="button" class="btn-primary" style="background:${istFertig ? "#16a34a" : kap.farbe}; flex-shrink:0;" onclick="${sp.startFn}">
          ${istFertig ? "Nochmal spielen" : "Starten ▶"}
        </button>
      </div>`;
  }).join("");

  document.getElementById("main-content").innerHTML = `
    <div style="margin-bottom:16px;">
      <button type="button" class="btn-ghost" onclick="zeigeStartseite()">← Zurück zur Übersicht</button>
    </div>
    <div class="hero-box" style="border-top:6px solid ${kap.farbe};">
      <div style="font-size:42px; margin-bottom:6px;">${kap.icon}</div>
      <h1>${kap.titel}</h1>
      <p>${kap.beschreibung}</p>
    </div>
    ${spieleHTML}`;
}

function starteKapitelKonfetti() {
  const farben = Array.of("#f59e0b", "#10b981", "#3b82f6", "#ec4899", "#8b5cf6", "#ef4444");
  for (let i = 0; i < 42; i++) {
    const teil = document.createElement("div");
    teil.style.position = "fixed";
    teil.style.left = `${Math.random() * 100}vw`;
    teil.style.top = "-14px";
    teil.style.width = "10px";
    teil.style.height = "10px";
    teil.style.borderRadius = i % 2 === 0 ? "50%" : "2px";
    teil.style.background = farben[i % farben.length];
    teil.style.zIndex = "9999";
    teil.style.pointerEvents = "none";
    teil.style.transition = `transform ${1.6 + Math.random() * 1.4}s ease-in, opacity 2.6s ease-out`;
    document.body.appendChild(teil);
    requestAnimationFrame(() => {
      teil.style.transform = `translateY(${window.innerHeight + 40}px) rotate(${Math.random() * 720}deg)`;
      teil.style.opacity = "0";
    });
    setTimeout(() => teil.remove(), 3100);
  }
}

function abschliessenSpiel(spielId, punkte, titel, text) {
  const daten = ladeFortschritt();
  const neu = !daten.erledigt.includes(spielId);
  if (neu) {
    daten.erledigt.push(spielId);
    daten.sterne += punkte;
  } else {
    daten.sterne += Math.round(punkte / 4);
  }
  speichereFortschritt(daten);

  let kapId = 0;
  let kapStufe = 1;
  let kapitelKomplett = false;
  let istLetztesKapitelDerStufe = false;

  KAPITEL_DATEN.forEach((k) => {
    if (k.spiele.some((s) => s.id === spielId)) {
      kapId = k.id;
      kapStufe = k.stufe;
      kapitelKomplett = k.spiele.every((s) => daten.erledigt.includes(s.id));
      const stufenKapitel = KAPITEL_DATEN.filter((x) => x.stufe === k.stufe);
      istLetztesKapitelDerStufe = stufenKapitel.length >= 6 && stufenKapitel[stufenKapitel.length - 1].id === k.id;
    }
  });

  if (kapitelKomplett) {
    try {
      const fanfareAudio = new Audio("sounds/fanfare.mp3");
      fanfareAudio.volume = 0.85;
      fanfareAudio.play().catch(() => {});
    } catch (e) {}
    starteKapitelKonfetti();
  }

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center; padding:34px;">
      <div style="font-size:56px; margin-bottom:8px;">${kapitelKomplett ? "🎉🏆🎉" : "🏆"}</div>
      <h2>${titel}</h2>
      <p class="quiz-hint" style="margin:10px 0 18px;">${text}</p>
      ${kapitelKomplett ? `<div style="font-size:18px; font-weight:800; color:#16a34a; margin-bottom:10px;">🌟 Kapitel komplett geschafft! 🌟</div>` : ""}
      <div style="font-size:20px; font-weight:900; color:#d97706; margin-bottom:22px;">
        +${neu ? punkte : Math.round(punkte / 4)} ⭐ gesammelt!
      </div>
      <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        ${kapitelKomplett && istLetztesKapitelDerStufe ? `<button class="btn-primary" style="background:#7c3aed;" onclick="starteStufenDuell(${kapStufe})">⚔️ Stufen-Duell gegen Computer!</button>` : ""}
        <button class="btn-primary" onclick="zeigeKapitel(${kapId})">Weiter im Kapitel</button>
        <button class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>
      </div>
    </div>`;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", zeigeStartseite);
} else {
  zeigeStartseite();
}
function vergroessereVorzeichen() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const knoten = [];
  let n;
  while ((n = walker.nextNode())) {
    if (/[♯♭♮]/.test(n.nodeValue) && !n.parentElement.classList.contains("vz-gross")) {
      knoten.push(n);
    }
  }
  knoten.forEach((t) => {
    const span = document.createElement("span");
    span.innerHTML = t.nodeValue.replace(/([♯♭♮])/g, '<span class="vz-gross">$1</span>');
    t.parentNode.replaceChild(span, t);
  });
}
new MutationObserver(vergroessereVorzeichen).observe(document.body, { childList: true, subtree: true });
vergroessereVorzeichen();
