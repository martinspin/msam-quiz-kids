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
  },
  // --- STUFE 4 (Kapitel 19–24) ---
    {
    id: 19,
    stufe: 4,
    icon: "🎭",
    farbe: "#2563eb",
    titel: "Kapitel 19: Artikulation & Spielweise (legato, staccato & tenuto)",
    beschreibung: "Das Klang-Labor, Tier-Orchester, Echo-Papagei Koko, Blitz-Detektiv, Live-Dirigent:in & Konzert-Finale!",
    spiele: Array.of(
      { id: "kap19_1", titel: "19.1 Das Klang-Labor ✨", punkte: 120, startFn: "starteKap19HoerBasis()" },
      { id: "kap19_2", titel: "19.2 Tier-Orchester 🐾", punkte: 130, startFn: "starteKap19Zeichen()" },
      { id: "kap19_3", titel: "19.3 Echo-Papagei Koko 🦜", punkte: 150, startFn: "starteKap19HoerTrio()" },
      { id: "kap19_4", titel: "19.4 Blitz-Detektiv ⚡", punkte: 150, startFn: "starteKap19Notenbild()" },
      { id: "kap19_5", titel: "19.5 Live-Dirigent:in 🪄", punkte: 170, startFn: "starteKap19Dirigent()" },
      { id: "kap19_6", titel: "19.6 Konzert-Finale 🏆", punkte: 200, startFn: "starteKap19Mix()" }
    )
  },

  {
    id: 20,
    stufe: 4,
    icon: "🏔️",
    farbe: "#db2777",
    titel: "Kapitel 20: Erweiterter Violinschlüssel (g’ bis g’’)",
    beschreibung: "Gipfel-Seilbahn, UFO-Laser-Abwehr, Klavier-Slalom, Dschungel-Brücke & Gipfel-Drache!",
    spiele: Array.of(
      { id: "kap20_1", titel: "20.1 Gipfel-Seilbahn (Anker g’ – c’’ – e’’ – g’’)", punkte: 160, startFn: "starteKap20Spiel(1)" },
      { id: "kap20_2", titel: "20.2 UFO-Laser-Abwehr (Alle Noten h’ bis g’’)", punkte: 180, startFn: "starteKap20Spiel(2)" },
      { id: "kap20_3", titel: "20.3 Klavier-Slalom (Echtzeit-Tastenrennen)", punkte: 200, startFn: "starteKap20Spiel(3)" },
      { id: "kap20_4", titel: "20.4 Die Dschungel-Brücke (Hohe Melodien bauen)", punkte: 230, startFn: "starteKap20Spiel(4)" },
      { id: "kap20_5", titel: "20.5 Boss-Battle: Gipfel-Drache & Schatztruhe", punkte: 250, startFn: "starteKap20Spiel(5)" }
    )
  },

  {
    id: 21,
    stufe: 4,
    icon: "🪜",
    farbe: "#4f46e5",
    titel: "Kapitel 21: Die Dur-Tonleiter (C-Dur, G-Dur & F-Dur)",
    beschreibung: "Entdecke den geheimen 4er-Baustein G-G-H, höre Gleitton & Leitton und finde heraus, warum G-Dur ein Fis (#) und F-Dur ein B (♭) braucht!",
    spiele: Array.of(
      { id: "kap21_1", titel: "21.1 Gehör-Check: Der 4er-Baustein (G-G-H)", punkte: 100, startFn: "starteKap21Hoeren()" },
      { id: "kap21_2", titel: "21.2 Die Tonleiter-Treppe (G-G-H + Brücke + G-G-H)", punkte: 100, startFn: "starteKap21Bauplan()" },
      { id: "kap21_3", titel: "21.3 C-Dur: Zwei fertige 4er-Bausteine", punkte: 120, startFn: "starteKap21CDur()" },
      { id: "kap21_4", titel: "21.4 G-Dur & der Leitton Fis (#)", punkte: 120, startFn: "starteKap21GDur()" },
      { id: "kap21_5", titel: "21.5 F-Dur & der Gleitton B (♭)", punkte: 130, startFn: "starteKap21FDur()" },
      { id: "kap21_6", titel: "21.6 Tonleiter-Champion (C-Dur, G-Dur & F-Dur)", punkte: 150, startFn: "starteKap21Mix()" }
    )
  },

  
  {
    id: 22,
    stufe: 4,
    icon: "📏",
    farbe: "#0d9488",
    titel: "Kapitel 22: Intervalle (Prime bis Quinte)",
    beschreibung: "Miss den Abstand zwischen zwei Tönen: Prime, Sekunde, Terz, Quarte und Quinte hören und im Notenbild zählen!",
    spiele: Array.of(
      { id: "kap22_1", titel: "22.1 Gehör-Check: Schritt oder Sprung?", punkte: 100, startFn: "starteKap22Hoeren()" },
      { id: "kap22_2", titel: "22.2 Intervalle zählen (1 bis 5: Prime bis Quinte)", punkte: 100, startFn: "starteKap22Zaehlen()" },
      { id: "kap22_3", titel: "22.3 Linien- & Zwischenraum-Trick (Terz & Quinte)", punkte: 120, startFn: "starteKap22Trick()" },
      { id: "kap22_4", titel: "22.4 Intervall-Klangdetektiv (Terz, Quarte, Quinte)", punkte: 120, startFn: "starteKap22Detektiv()" },
      { id: "kap22_5", titel: "22.5 Intervall-Klavier: Spiele den gesuchten Abstand", punkte: 130, startFn: "starteKap22Klavier()" },
      { id: "kap22_6", titel: "22.6 Intervall-Meister (Prime bis Quinte)", punkte: 150, startFn: "starteKap22Mix()" }
    )
  },

  {
    id: 23,
    stufe: 4,
    icon: "🍫",
    farbe: "#0891b2",
    titel: "Kapitel 23: Sechzehntelnoten & Auftakt",
    beschreibung: "Schnelle Süssigkeiten-Rhythmen mit Scho-ko-la-de, Nuss-gip-fel, Mar-zi-pan & Pra-li-ne plus der unvollständige Auftakt!",
    spiele: Array.of(
      { id: "kap23_1", titel: "23.1 Süssigkeiten-Rhythmus: Scho-ko-la-de (4 Sechzehntel)", punkte: 100, startFn: "starteKap23Schokolade()" },
      { id: "kap23_2", titel: "23.2 Nuss-gip-fel, Mar-zi-pan & Pra-li-ne", punkte: 100, startFn: "starteKap23Kombis()" },
      { id: "kap23_3", titel: "23.3 Rhythmus-Gehör: Welche Süssigkeit hörst du?", punkte: 120, startFn: "starteKap23Hoeren()" },
      { id: "kap23_4", titel: "23.4 Der Auftakt: Warum fehlt am Anfang etwas?", punkte: 120, startFn: "starteKap23Auftakt()" },
      { id: "kap23_5", titel: "23.5 Auftakt & Schlusstakt zusammenrechnen", punkte: 130, startFn: "starteKap23Schlusstakt()" },
      { id: "kap23_6", titel: "23.6 Süssigkeiten- & Auftakt-Profi", punkte: 150, startFn: "starteKap23Mix()" }
    )
  },

  {
    id: 24,
    stufe: 4,
    icon: "🐬",
    farbe: "#1d4ed8",
    titel: "Kapitel 24: Stufe-4-Abschluss-Abenteuer",
    beschreibung: "Das grosse Finale von Stufe 4: Artikulation, hoher Violinschlüssel, Dur-Tonleitern, Intervalle & Sechzehntel im Mix!",
    spiele: Array.of(
      { id: "kap24_1", titel: "24.1 Wellen-Sprint: Artikulation & hoher Violinschlüssel", punkte: 120, startFn: "starteKap24Runde1()" },
      { id: "kap24_2", titel: "24.2 Tonleiter-Riff: C-Dur & G-Dur im Turbo", punkte: 120, startFn: "starteKap24Runde2()" },
      { id: "kap24_3", titel: "24.3 Sonar-Radar: Intervalle hören & erkennen", punkte: 130, startFn: "starteKap24Runde3()" },
      { id: "kap24_4", titel: "24.4 Konditorei-Express: Sechzehntel & Auftakt", punkte: 130, startFn: "starteKap24Runde4()" },
      { id: "kap24_5", titel: "24.5 Delfin-Slalom: Alles querbeet", punkte: 140, startFn: "starteKap24Runde5()" },
      { id: "kap24_6", titel: "24.6 Finale: Stufe-4-Meisterprüfung", punkte: 180, startFn: "starteKap24Finale()" }
    )
  },
    // --- STUFE 5 (Kapitel 25–31) ---
  {
    id: 25,
    stufe: 5,
    icon: "⚡",
    farbe: "#ea580c",
    titel: "Kapitel 25: Donner-Echo in der Adler-Schlucht (Akzente >)",
    beschreibung: "Das Donner-Labor, Blitz-Ortung, Gipfel-Geschichten, Aquilas Echo-Radar, Gewitter-Dirigent:in & Schlucht-Finale!",
    spiele: Array.of(
      { id: "kap25_1", titel: "25.1 Das Donner-Labor ⚡", punkte: 120, startFn: "starteKap25Labor()" },
      { id: "kap25_2", titel: "25.2 Wo schlägt der Blitz ein? 🌩️", punkte: 140, startFn: "starteKap25BlitzOrtung()" },
      { id: "kap25_3", titel: "25.3 Gipfel-Geschichten 🐐", punkte: 140, startFn: "starteKap25ZeichenStory()" },
      { id: "kap25_4", titel: "25.4 Aquilas Echo-Radar 📡", punkte: 150, startFn: "starteKap25EchoRadar()" },
      { id: "kap25_5", titel: "25.5 Gewitter-Dirigent:in 🪄", punkte: 170, startFn: "starteKap25Dirigent()" },
      { id: "kap25_6", titel: "25.6 Adler-Schlucht-Finale 🏆", punkte: 200, startFn: "starteKap25Finale()" }
    )
  },
  {
    id: 26,
    stufe: 5,
    icon: "🎭",
    farbe: "#4f46e5",
    titel: "Kapitel 26: Geheimagenten im Tarnanzug (eis, his, ces & fes)",
    beschreibung: "Enttarne die 4 Doppelagenten mit Geheimnamen und finde ihre weissen Tarn-Partner!",
    spiele: Array.of(
      { id: "kap26_1", titel: "26.1 Agenten-Hauptquartier 🕵️", punkte: 120, startFn: "starteKap26Hauptquartier()" },
      { id: "kap26_2", titel: "26.2 Tarnanzug-Scanner 🔍", punkte: 130, startFn: "starteKap26Scanner()" },
      { id: "kap26_3", titel: "26.3 Doppelagenten-Memory 🃏", punkte: 140, startFn: "starteKap26Memory()" },
      { id: "kap26_4", titel: "26.4 Geheimcode-Funkspruch 📻", punkte: 150, startFn: "starteKap26Funkspruch()" },
      { id: "kap26_5", titel: "26.5 Agenten-Verhör 💬", punkte: 160, startFn: "starteKap26Verhoer()" },
      { id: "kap26_6", titel: "26.6 Geheimdienst-Finale 🏆", punkte: 200, startFn: "starteKap26Finale()" }
    )
  },
  {
    id: 27,
    stufe: 5,
    icon: "🎹",
    farbe: "#7c3aed",
    titel: "Kapitel 27: Das verzauberte Tasten-Labyrinth",
    beschreibung: "Öffne die 4 Geheimtüren (eis, his, ces, fes) und meistere alle versetzten & weissen Tasten auf der Klaviatur!",
    spiele: Array.of(
      { id: "kap27_1", titel: "27.1 Die 4 Geheimtüren 🚪", punkte: 120, startFn: "starteKap27Geheimtueren()" },
      { id: "kap27_2", titel: "27.2 Tasten-Fährtenleser 👣", punkte: 140, startFn: "starteKap27Faehrtenleser()" },
      { id: "kap27_3", titel: "27.3 Berggeist-Schalter 👻", punkte: 150, startFn: "starteKap27Berggeist()" },
      { id: "kap27_4", titel: "27.4 Doppelgänger-Jagd 🎯", punkte: 160, startFn: "starteKap27Doppelgaenger()" },
      { id: "kap27_5", titel: "27.5 Gipfel-Tasten-Sprint ⚡", punkte: 180, startFn: "starteKap27Sprint()" },
      { id: "kap27_6", titel: "27.6 Labyrinth-Meisterprüfung 🏆", punkte: 210, startFn: "starteKap27Finale()" }
    )
  },
  {
    id: 28,
    stufe: 5,
    icon: "🗺️",
    farbe: "#0d9488",
    titel: "Kapitel 28: Die drei Schatzkarten (C-, F- & G-Dur)",
    beschreibung: "Knacke die Noten-Codes und getarnten Vorzeichen auf den Schatzkarten von C-, F- und G-Dur!",
    spiele: Array.of(
      { id: "kap28_1", titel: "28.1 Schatzkarte C-Insel 🏝️", punkte: 130, startFn: "starteKap28CInsel()" },
      { id: "kap28_2", titel: "28.2 Schatzkarte F-Wald 🌲", punkte: 140, startFn: "starteKap28FWald()" },
      { id: "kap28_3", titel: "28.3 Schatzkarte G-Gipfel 🏔️", punkte: 140, startFn: "starteKap28GGipfel()" },
      { id: "kap28_4", titel: "28.4 Vorzeichen-Kompass 🧭", punkte: 160, startFn: "starteKap28Kompass()" },
      { id: "kap28_5", titel: "28.5 Tresor-Code knacken 🔐", punkte: 170, startFn: "starteKap28Tresor()" },
      { id: "kap28_6", titel: "28.6 Das grosse Schatz-Finale 🏆", punkte: 210, startFn: "starteKap28Finale()" }
    )
  },
  {
    id: 29,
    stufe: 5,
    icon: "🌋",
    farbe: "#0284c7",
    titel: "Kapitel 29: Abstieg in die Tiefsee-Höhle (Bassschlüssel F bis d’)",
    beschreibung: "Tauche mit dem U-Boot hinab bis zum grossen F und erkunde alle Bass-Noten von F bis d’!",
    spiele: Array.of(
          { id: "kap29_1", titel: "29.1 Merkspruch 1: Gustav Hat Den Frack An 🎩", punkte: 130, startFn: "starteKap29Tauchgang()" },
      { id: "kap29_2", titel: "29.2 Merkspruch 2: Alle Clowns Essen Gemüse 🤡", punkte: 140, startFn: "starteKap29Sonar()" },
      { id: "kap29_3", titel: "29.3 Perlen-Klaviatur (F bis d’) 🎹", punkte: 150, startFn: "starteKap29PerlenKlavier()" },
      { id: "kap29_4", titel: "29.4 Kraken-Versetzungszeichen 🐙", punkte: 160, startFn: "starteKap29Krake()" },
      { id: "kap29_5", titel: "29.5 Schlüssel-Wechsel-Alarm 🚨", punkte: 170, startFn: "starteKap29Wechsel()" },
      { id: "kap29_6", titel: "29.6 Tiefsee-Tempel-Finale 🏆", punkte: 210, startFn: "starteKap29Finale()" }
    )
  },
  {
    id: 30,
    stufe: 5,
    icon: "🥁",
    farbe: "#db2777",
    titel: "Kapitel 30: Gipfel-Party & Reggae-Rakete (Off- & Back-Beats)",
    beschreibung: "Zähle wie ein Profi (1 + 2 + 3 + 4 +), klatsche Back-Beats auf 2 & 4 und zünde die Off-Beat-Rakete auf +!",
    spiele: Array.of(
      { id: "kap30_1", titel: "30.1 Zähl-Akademie (1 + 2 + 3 + 4 +) 🔢", punkte: 130, startFn: "starteKap30ZaehlAkademie()" },
      { id: "kap30_2", titel: "30.2 Back-Beat-Klatsch (2 & 4) 👏", punkte: 150, startFn: "starteKap30BackBeat()" },
      { id: "kap30_3", titel: "30.3 Off-Beat-Reggae-Rakete (+) 🚀", punkte: 160, startFn: "starteKap30OffBeat()" },
      { id: "kap30_4", titel: "30.4 Groove-Detektiv 🎧", punkte: 170, startFn: "starteKap30Detektiv()" },
      { id: "kap30_5", titel: "30.5 Live-Band-Schlagzeuger:in 🥁", punkte: 180, startFn: "starteKap30Band()" },
      { id: "kap30_6", titel: "30.6 Gipfel-Party-Finale 🏆", punkte: 220, startFn: "starteKap30Finale()" }
    )
  },
  {
    id: 31,
    stufe: 5,
    icon: "🦅",
    farbe: "#6d28d9",
    titel: "Kapitel 31: Der grosse Adler-Gipfelflug (Stufe-5-Abenteuer)",
    beschreibung: "Alle Abenteuer der Stufe 5 im rasanten Gipfelflug-Mix – meistere die Prüfung für dein Adler-Diplom!",
    spiele: Array.of(
      { id: "kap31_1", titel: "31.1 Donner-Radar ⚡", punkte: 150, startFn: "starteKap31Donner()" },
      { id: "kap31_2", titel: "31.2 Agenten-Scanner 🕵️", punkte: 150, startFn: "starteKap31Agenten()" },
      { id: "kap31_3", titel: "31.3 Tasten-Labyrinth 🎹", punkte: 160, startFn: "starteKap31Tasten()" },
      { id: "kap31_4", titel: "31.4 Schatzkarten-Code 🗺️", punkte: 160, startFn: "starteKap31Schatz()" },
      { id: "kap31_5", titel: "31.5 Tiefsee- & Groove-Check 🚀", punkte: 180, startFn: "starteKap31TiefseeGroove()" },
      { id: "kap31_6", titel: "31.6 Adler-Meisterprüfung 🏆", punkte: 250, startFn: "starteKap31Finale()" }
    )
  },
  // --- STUFE 6 (Kapitel 32–38) ---
  {
    id: 32,
    stufe: 6,
    icon: "📏",
    farbe: "#ea580c",
    titel: "Kapitel 32: Grosse Sprünge im Fuchs-Wald (Sexte, Septime & Oktave)",
    beschreibung: "Meistere auch die grossen Intervalle (6, 7, 8) mit dem Linien-Lücken-Trick und auf dem Klavier!",
    spiele: Array.of(
      { id: "kap32_1", titel: "32.1 Sprung-Radar: Sexte, Septime & Oktave zählen 📏", punkte: 130, startFn: "starteKap32Zaehlen()" },
      { id: "kap32_2", titel: "32.2 Der Fuchs-Trick: Gleich oder Ungleich? 🦊", punkte: 140, startFn: "starteKap32Trick()" },
      { id: "kap32_3", titel: "32.3 Gehör-Sprung: Sexte, Septime & Oktave hören 👂", punkte: 150, startFn: "starteKap32Hoeren()" },
      { id: "kap32_4", titel: "32.4 Grosse Sprünge auf der Klaviatur spielen 🎹", punkte: 160, startFn: "starteKap32Klavier()" },
      { id: "kap32_5", titel: "32.5 Alle 8 Intervalle (Prime bis Oktave) im Mix 🎯", punkte: 180, startFn: "starteKap32Alle8()" },
      { id: "kap32_6", titel: "32.6 Sprung-Meisterprüfung 🏆", punkte: 210, startFn: "starteKap32Finale()" }
    )
  },
  {
    id: 33,
    stufe: 6,
    icon: "♯",
    farbe: "#d97706",
    titel: "Kapitel 33: Die Kreuz-Fährte (♯) – D-Dur & A-Dur",
    beschreibung: "Entdecke den Kreuz-Merkspruch (Fritz Cäsar Geht…) und knacke D-Dur (2 ♯) & A-Dur (3 ♯)!",
    spiele: Array.of(
      { id: "kap33_1", titel: "33.1 Merkspruch-Karte: Fritz Cäsar Geht… (♯-Reihenfolge) 📜", punkte: 130, startFn: "starteKap33Merkspruch()" },
      { id: "kap33_2", titel: "33.2 D-Dur Spur (2 Kreuze: fis & cis) 🦊", punkte: 140, startFn: "starteKap33DDur()" },
      { id: "kap33_3", titel: "33.3 A-Dur Gipfel (3 Kreuze: fis, cis & gis) 🏔️", punkte: 150, startFn: "starteKap33ADur()" },
      { id: "kap33_4", titel: "33.4 Kreuz-Vorzeichen-Scanner 🔍", punkte: 160, startFn: "starteKap33Scanner()" },
      { id: "kap33_5", titel: "33.5 D-Dur & A-Dur auf dem Klavier spielen 🎹", punkte: 180, startFn: "starteKap33Klavier()" },
      { id: "kap33_6", titel: "33.6 Kreuz-Fährten-Finale 🏆", punkte: 210, startFn: "starteKap33Finale()" }
    )
  },
  {
    id: 34,
    stufe: 6,
    icon: "♭",
    farbe: "#0d9488",
    titel: "Kapitel 34: Die Be-Fährte (♭) – B-Dur & Es-Dur",
    beschreibung: "Lerne den Be-Merkspruch (Berta Erntet Alle…) und meistere B-Dur (2 ♭) & Es-Dur (3 ♭)!",
    spiele: Array.of(
      { id: "kap34_1", titel: "34.1 Merkspruch-Karte: Berta Erntet Alle… (♭-Reihenfolge) 📜", punkte: 130, startFn: "starteKap34Merkspruch()" },
      { id: "kap34_2", titel: "34.2 B-Dur Pfad (2 Bes: b & es) 🌲", punkte: 140, startFn: "starteKap34BDur()" },
      { id: "kap34_3", titel: "34.3 Es-Dur Höhle (3 Bes: b, es & as) 💎", punkte: 150, startFn: "starteKap34EsDur()" },
      { id: "kap34_4", titel: "34.4 Be-Vorzeichen-Scanner 🔍", punkte: 160, startFn: "starteKap34Scanner()" },
      { id: "kap34_5", titel: "34.5 B-Dur & Es-Dur auf dem Klavier spielen 🎹", punkte: 180, startFn: "starteKap34Klavier()" },
      { id: "kap34_6", titel: "34.6 Be-Fährten-Finale 🏆", punkte: 210, startFn: "starteKap34Finale()" }
    )
  },
  {
    id: 35,
    stufe: 6,
    icon: "🧭",
    farbe: "#2563eb",
    titel: "Kapitel 35: Der magische Quintenzirkel-Kompass",
    beschreibung: "Rechts die Kreuze, links die Bes – finde jede Tonart von 0 bis 3 Vorzeichen blitzschnell!",
    spiele: Array.of(
      { id: "kap35_1", titel: "35.1 Quinten-Uhr bauen (C, G, D, A & F, B, Es) 🧭", punkte: 140, startFn: "starteKap35Uhr()" },
      { id: "kap35_2", titel: "35.2 Vorzeichen-Zähler: Wie viele ♯ oder ♭? 🔢", punkte: 150, startFn: "starteKap35Zaehler()" },
      { id: "kap35_3", titel: "35.3 Geheim-Trick: Letztes ♯ hoch / Vorletztes ♭! 🪄", punkte: 160, startFn: "starteKap35Trick()" },
      { id: "kap35_4", titel: "35.4 Notenbild-Kompass: Welche Tonart steht hier? 🎼", punkte: 170, startFn: "starteKap35Notenbild()" },
      { id: "kap35_5", titel: "35.5 Blitz-Sortierer: Kreuz-Welt oder Be-Welt? ⚡", punkte: 180, startFn: "starteKap35Sortierer()" },
      { id: "kap35_6", titel: "35.6 Quintenzirkel-Meisterprüfung 🏆", punkte: 220, startFn: "starteKap35Finale()" }
    )
  },
  {
    id: 36,
    stufe: 6,
    icon: "🎭",
    farbe: "#7c3aed",
    titel: "Kapitel 36: Fröhlich oder traurig? Dur & Moll-Parallelen",
    beschreibung: "Höre den Unterschied zwischen Dur und Moll und finde mit dem 3-Halbtöne-Trick jede Paralleltonart!",
    spiele: Array.of(
      { id: "kap36_1", titel: "36.1 Gehör-Labor: Strahlendes Dur oder sanftes Moll? 👂", punkte: 140, startFn: "starteKap36Hoeren()" },
      { id: "kap36_2", titel: "36.2 Der 3-Halbtöne-Abwärts-Trick (C-Dur ↔ a-Moll) 🪜", punkte: 150, startFn: "starteKap36Trick()" },
      { id: "kap36_3", titel: "36.3 Moll-Parallelen-Memory (G/e, F/d, D/h, B/g) 🃏", punkte: 160, startFn: "starteKap36Memory()" },
      { id: "kap36_4", titel: "36.4 Die natürliche Moll-Tonleiter auf dem Klavier 🎹", punkte: 170, startFn: "starteKap36Klavier()" },
      { id: "kap36_5", titel: "36.5 Dur- oder Moll-Detektiv im Notenbild 🔍", punkte: 180, startFn: "starteKap36Detektiv()" },
      { id: "kap36_6", titel: "36.6 Dur- & Moll-Finale 🏆", punkte: 220, startFn: "starteKap36Finale()" }
    )
  },
  {
    id: 37,
    stufe: 6,
    icon: "🥁",
    farbe: "#db2777",
    titel: "Kapitel 37: Fuchs-Groove-Werkstatt (Echte Achtel-Off-Beats & Synkopen)",
    beschreibung: "Klatsche und höre echte Achtel-Off-Beats (Achtel – Viertel – Achtel) und Synkopen-Rhythmen!",
    spiele: Array.of(
      { id: "kap37_1", titel: "37.1 Der vorgezogene Schlag: Achtel – Viertel – Achtel ⚡", punkte: 140, startFn: "starteKap37Synkope1()" },
      { id: "kap37_2", titel: "37.2 Zähl-Lupe: Wo sitzt der Off-Beat im Takt? 🔢", punkte: 150, startFn: "starteKap37ZaehlLupe()" },
      { id: "kap37_3", titel: "37.3 Live-Tap-Groove: Off-Beat-Achtel mit Space-Taste 🚀", punkte: 160, startFn: "starteKap37LiveTap()" },
      { id: "kap37_4", titel: "37.4 Rhythmus-Gehör: Welchen Off-Beat-Takt hörst du? 👂", punkte: 170, startFn: "starteKap37Hoeren()" },
      { id: "kap37_5", titel: "37.5 Groove-Baukasten: Synkopen-Takte selbst bauen 🧱", punkte: 180, startFn: "starteKap37Baukasten()" },
      { id: "kap37_6", titel: "37.6 Fuchs-Groove-Finale 🏆", punkte: 220, startFn: "starteKap37Finale()" }
    )
  },
  {
    id: 38,
    stufe: 6,
    icon: "🦊",
    farbe: "#c2410c",
    titel: "Kapitel 38: Die grosse Fuchs-Fährtenjagd (Stufe-6-Abenteuer)",
    beschreibung: "Alle Abenteuer der Stufe 6 im grossen Fährten-Mix – meistere die Prüfung für dein Fuchs-Diplom!",
    spiele: Array.of(
      { id: "kap38_1", titel: "38.1 Sprung-Pfad: Sexte, Septime & Oktave 📏", punkte: 150, startFn: "starteKap38Sprung()" },
      { id: "kap38_2", titel: "38.2 Kreuz- & Be-Spuren lesen (bis 3 ♯ / 3 ♭) ♯♭", punkte: 160, startFn: "starteKap38Vorzeichen()" },
      { id: "kap38_3", titel: "38.3 Quintenzirkel-Kompass-Sprint 🧭", punkte: 160, startFn: "starteKap38Kompass()" },
      { id: "kap38_4", titel: "38.4 Dur- & Moll-Parallelen-Check 🎭", punkte: 170, startFn: "starteKap38Moll()" },
      { id: "kap38_5", titel: "38.5 Achtel-Off-Beat-Challenge 🥁", punkte: 180, startFn: "starteKap38Groove()" },
      { id: "kap38_6", titel: "38.6 Fuchs-Meisterprüfung 🏆", punkte: 250, startFn: "starteKap38Finale()" }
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
    { nr: 4, titel: "Stufe 4 · Tonleiter- & Intervall-Surfer", untertitel: "Artikulation, hoher Violinschlüssel (g’–g’’), Dur-Tonleitern, Intervalle & Sechzehntel", farbe: "#2563eb", duellTitel: "🐬 Delfin-Wellenreiten gegen Sonar-Bot" },
    { nr: 5, titel: "Stufe 5 · Adler-Gipfelflug", untertitel: "Akzente (>), Geheimagenten eis/his/ces/fes, Bassschlüssel (F–d’) & Off-Beats", farbe: "#6d28d9", duellTitel: "🦅 Adler-Gipfelflug gegen Sturm-Schwinge" },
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
    titel: "Stufe 3 (Bass-, Dynamik- & Vorzeichen-Entdecker)",
    fach: "Bassschlüssel, Dynamik (p–f), Vorzeichen (♭), relativem Notenlesen, punktierten Noten und dem 3/8- & 6/8-Takt",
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
    titel: "Stufe 5 (Adler-Gipfelflug)",
    fach: "Akzenten (>), allen versetzten Tönen (inkl. eis, his, ces, fes), C-/F-/G-Dur, erweitertem Bassschlüssel (F–d’) sowie Back-Beats & Off-Beats",
    farbe: "#6d28d9",
    bgKarte: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 100%)",
    bgUrkunde: "linear-gradient(180deg, #f5f3ff 0%, #ffffff 50%, #ede9fe 100%)",
    linie: "#ddd6fe",
    emoji: "🎓🏆🦅"
  },
  6: {
    titel: "Stufe 6 (Vorzeichen-Füchse)",
    fach: "grossen Intervallen (Sexte bis Oktave), dem Quintenzirkel mit bis zu 3 Kreuzen (♯) & 3 Bes (♭), Dur- & Moll-Parallelen sowie Achtel-Off-Beats & Synkopen",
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

  const kartenHTML = fertigeStufen.map((nr) => {
    const d = MSAM_DIPLOM_STUFEN[nr] || MSAM_DIPLOM_STUFEN[1];
    return `
      <div id="msam-diplom-karte-${nr}" style="margin-top:16px; text-align:center; border:4px double ${d.farbe}; border-radius:16px; background:${d.bgKarte}; padding:22px 18px;">
        <div style="font-size:12px; font-weight:800; color:#e11d48; text-transform:lowercase; letter-spacing:0.5px;">
          musikschule appenzeller mittelland · msam quiz kids
        </div>
        <div style="font-size:40px; margin:6px 0;">${d.emoji}</div>
        <h3 style="font-size:21px; color:${d.farbe}; margin:4px 0;">Offizielles Musik-Diplom · Stufe ${nr}</h3>
        <p style="font-size:14px; color:#475569; margin:6px 0;">Hiermit wird bestätigt, dass</p>
        <div style="font-size:24px; font-weight:900; color:#0f172a; margin:4px 0;">${name}</div>
        <p style="font-size:14px; color:#334155; max-width:520px; margin:8px auto;">
          die <strong>${d.titel}</strong> in ${d.fach} erfolgreich gemeistert und dabei stolze
          <strong>${daten.sterne} ⭐</strong> gesammelt hat!
        </p>
        <div style="margin-top:14px;">
          <button type="button" class="btn-primary" style="background:${d.farbe};" onclick="druckeMsamDiplom('${sichererName}', ${daten.sterne}, ${nr})">🖨️ Diplom Stufe ${nr} drucken / als PDF speichern</button>
        </div>
      </div>`;
  }).join("");

  return `
    <details class="card" style="margin-top:20px; border:2px solid #f59e0b; background:linear-gradient(180deg, #fffbeb 0%, #ffffff 100%);">
      <summary style="cursor:pointer; font-size:18px; font-weight:900; color:#b45309; display:flex; justify-content:space-between; align-items:center; list-style:none;">
        <span>📁 Meine Musik-Diplome (${fertigeStufen.length} ${fertigeStufen.length === 1 ? "Urkunde" : "Urkunden"})</span>
        <span style="font-size:14px; font-weight:700; color:#d97706;">Ordner öffnen / schliessen ▾</span>
      </summary>
      <div style="margin-top:10px;">
        ${kartenHTML}
      </div>
    </details>`;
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
