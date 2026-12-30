  // =========================================================
  // STUFE 1: Einsteiger-Kids (Kapitel 1–6)
  // =========================================================
  const KAPITEL_DATEN = Array.of(
  {
    id: 0,
    stufe: 1,
    titel: "1. Gehör & Klang-Entdecker",
    icon: "👂",
    farbe: "#f59e0b",
    beschreibung: "Hoch oder tief, gleich oder verschieden, Melodie-Richtungen & Staccato und Legato!",
    intro: {
      text: "In diesem Kapitel spitzt du deine Ohren wie ein echter Klang-Detektiv:",
      punkte: Array.of(
        "<strong>🐦 Hoch oder tief 🐻:</strong> Hohe Töne zwitschern fein wie ein Vogel, tiefe Töne brummen dunkel wie ein Bär.",
        "<strong>👯 Gleich oder verschieden:</strong> Summe den 1. Ton leise mit – bleibt deine Stimme gleich, sind es Ton-Zwillinge.",
        "<strong>🐸 Staccato & Legato 🦢:</strong> Staccato hüpft kurz mit kleinen Pausen, Legato fliesst weich und verbunden."
      )
    },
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
    intro: {
      text: "Die Musik hat ihr eigenes Alphabet – es besteht aus genau <strong>7 Stammtönen</strong>:",
      punkte: Array.of(
        "<strong>🔤 Die Ton-Reihe:</strong> C – D – E – F – G – A – H (danach startet alles wieder von vorne beim C!).",
        "<strong>⚠️ Achtung bei B:</strong> In unserer Musiksprache heisst der 7. Ton <strong>H</strong> (nicht B).",
        "<strong>💡 Tipp:</strong> Übe die 7 Buchstaben wie ein Gedicht vorwärts (C–D–E–F–G–A–H) und rückwärts (H–A–G–F–E–D–C)."
      )
    },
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
    intro: {
      text: "Die schwarzen Tasten helfen dir, auf dem Klavier sofort jede weisse Taste zu finden:",
      punkte: Array.of(
        "<strong>👯 Zwillinge (2 schwarze Tasten):</strong> Links davon liegt immer das <strong>C</strong>, in der Mitte das <strong>D</strong>, rechts das <strong>E</strong>.",
        "<strong>☘️ Drillinge (3 schwarze Tasten):</strong> Links davon liegt immer das <strong>F</strong>, dann folgen <strong>G – A – H</strong>.",
        "<strong>💡 Tipp:</strong> Suche immer zuerst die schwarzen Zweier- oder Dreier-Gruppen – so verläufst du dich nie!"
      )
    },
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
    intro: {
      text: "Noten wohnen in einem Haus mit <strong>5 Linien</strong> und <strong>4 Zwischenräumen</strong>:",
      punkte: Array.of(
        "<strong>🏠 Linie oder Zwischenraum:</strong> Eine Note sitzt entweder genau auf einer Linie oder dazwischen im Zwischenraum.",
        "<strong>🪜 Schritt & Sprung:</strong> Von Linie zu Zwischenraum ist ein <strong>Schritt</strong>. Von Linie zu Linie (oder Raum zu Raum) ist ein <strong>Sprung</strong>.",
        "<strong>💡 Tipp:</strong> Schau immer auf den runden Notenkopf – er zeigt dir, wie hoch oder tief der Ton ist."
      )
    },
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
    intro: {
      text: "Mit unseren <strong>Süssigkeiten-Wörtern</strong> spürst du jeden Rhythmus sofort im Körper:",
      punkte: Array.of(
        "<strong>🍬 Die Notenwerte:</strong> <em>da</em> = 1 Schlag (Viertel), <em>bon-bon</em> = 2 Schläge (Halbe), <em>kau-gum-mi</em> = 3 Schläge, <em>gum-mi-bärch-en</em> = 4 Schläge (Ganze).",
        "<strong>🤫 Pausen:</strong> Bei <em>sch</em> machst du 1 Schlag Pause – dort wird nicht geklatscht!",
        "<strong>💡 Tipp:</strong> Sprich die Silben beim Klatschen oder Tappen laut mit, dann bleibst du automatisch im Takt."
      )
    },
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
    intro: {
      text: "Der <strong>Violinschlüssel</strong> zeigt dir, wie die Noten auf den Linien und Zwischenräumen heissen:",
      punkte: Array.of(
        "<strong>⚓ Die 3 Anker-Töne:</strong> Das <strong>C</strong> hat seinen eigenen kleinen Strich unter dem System, das <strong>E</strong> liegt auf der 1. Linie, das <strong>G</strong> auf der 2. Linie.",
        "<strong>🪜 Nachbarn finden:</strong> Zwischen C und E wohnt das <strong>D</strong>, zwischen E und G das <strong>F</strong>, und über dem G liegt das <strong>A</strong>.",
        "<strong>💡 Tipp:</strong> Merke dir die 3 Anker-Töne <strong>C – E – G</strong> gut – von dort aus findest du alle anderen blitzschnell!"
      )
    },
    spiele: Array.of(
      { id: "kap6_1", titel: "6.1 Die 3 Anker-Töne (C – E – G)", punkte: 150, startFn: "starteKap6Spiel(1)" },
      { id: "kap6_2", titel: "6.2 Notennamen lesen (C bis A)", punkte: 170, startFn: "starteKap6Spiel(2)" },
      { id: "kap6_3", titel: "6.3 Note auf dem Klavier finden", punkte: 190, startFn: "starteKap6Spiel(3)" },
      { id: "kap6_4", titel: "6.4 Kinderlieder nach Noten spielen", punkte: 230, startFn: "starteKap6Spiel(4)" },
      { id: "kap6_5", titel: "6.5 Violinschlüssel-Meister", punkte: 280, startFn: "starteKap6Spiel(5)" }
    )
  },

  // =========================================================
  // STUFE 2: Entdecker-Kids (Kapitel 7–12)
  // =========================================================
  {
    id: 7,
    stufe: 2,
    titel: "Kapitel 7: Hörübung – Halbton & Ganzton",
    icon: "👂",
    farbe: "#06b6d4",
    beschreibung: "Kleine und große Tonschritte genau heraushören",
    intro: {
      text: "Auf dem Klavier gibt es kleine und grosse Tonschritte – sie klingen ganz unterschiedlich:",
      punkte: Array.of(
        "<strong>🪜 Halbtonschritt:</strong> Der kleinste Schritt auf dem Klavier – du gehst direkt zur nächsten Nachbartaste (keine Taste dazwischen).",
        "<strong>🦘 Ganztonschritt:</strong> Besteht aus <strong>2 Halbtonschritten</strong> – zwischen den beiden Tönen liegt genau eine Taste.",
        "<strong>💡 Tipp:</strong> Summe den 1. Ton leise mit: Klebt der 2. Ton ganz eng daran (Halbton) oder macht er einen kleinen Sprung (Ganzton)?"
      )
    },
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
    intro: {
      text: "Das <strong>Kreuz (♯)</strong> ist wie eine kleine Leiter: Es erhöht einen Ton um einen Halbtonschritt nach oben:",
      punkte: Array.of(
        "<strong>✨ Die Zauber-Endung „-is“:</strong> Steht ein Kreuz vor einem Ton, hängen wir einfach <strong>-is</strong> an den Namen an.",
        "<strong>🔤 Beispiele:</strong> Aus <strong>C</strong> wird <strong>Cis</strong>, aus <strong>D</strong> wird <strong>Dis</strong>, aus <strong>F</strong> wird <strong>Fis</strong>, aus <strong>G</strong> wird <strong>Gis</strong>, aus <strong>A</strong> wird <strong>Ais</strong>.",
        "<strong>💡 Tipp:</strong> Denk an eine Leiter (♯) – es geht immer einen Schritt hinauf!"
      )
    },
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
    beschreibung: "Tastatur: cis, dis, fis, gis und ais auf dem Klavier finden & spielen",
    intro: {
      text: "Jetzt findest du die <strong>5 Kreuz-Töne</strong> direkt auf den schwarzen Tasten des Klaviers:",
      punkte: Array.of(
        "<strong>👯 Bei den Zwillingen:</strong> Links liegt <strong>cis</strong> (rechts über C), rechts liegt <strong>dis</strong> (rechts über D).",
        "<strong>☘️ Bei den Drillingen:</strong> Links liegt <strong>fis</strong> (über F), in der Mitte <strong>gis</strong> (über G), rechts <strong>ais</strong> (über A).",
        "<strong>💡 Tipp:</strong> Geh von der weissen Taste einfach einen Halbtonschritt nach <strong>rechts oben</strong> zur schwarzen Taste!"
      )
    },
    spiele: Array.of(
      { id: "kap9_1", titel: "9.1 Das Zauber-Kreuz (♯) & Halbton-Fahrstuhl", punkte: 150, startFn: "starteKap9Spiel(1)" },
      { id: "kap9_2", titel: "9.2 Zauber-Kreuz (+ ♯) & Edelstein-Schatzsuche", punkte: 180, startFn: "starteKap9Spiel(2)" },
      { id: "kap9_3", titel: "9.3 Kärtchen auf schwarze Tasten ziehen", punkte: 210, startFn: "starteKap9Spiel(3)" },
      { id: "kap9_4", titel: "9.4 Ohrwurm-Melodien mit schwarzen Tasten", punkte: 230, startFn: "starteKap9Spiel(4)" },
      { id: "kap9_5", titel: "9.5 Boss-Challenge: Tasten-Meister", punkte: 250, startFn: "starteKap9Spiel(5)" }
    )
  },

  {
    id: 10,
    stufe: 2,
    titel: "Kapitel 10: Kreuz im Violinschlüssel",
    icon: "𝄞",
    farbe: "#8b5cf6",
    beschreibung: "Notation: Versetzungszeichen ♯ vor der Note (gilt 1 Takt lang)",
    intro: {
      text: "In den Noten steht das <strong>Kreuz (♯) immer direkt VOR der Note</strong>, die es verzaubert:",
      punkte: Array.of(
        "<strong>🎯 Gleiche Höhe:</strong> Das Kreuz sitzt auf genau derselben Linie oder im selben Zwischenraum wie der Notenkopf.",
        "<strong>🧱 Die Taktstrich-Mauer:</strong> Ein Versetzungszeichen gilt für alle gleichen Töne <strong>bis zum nächsten Taktstrich</strong> – danach ist der Zauber vorbei!",
        "<strong>💡 Tipp:</strong> Auch wenn wir „Fis“ sagen, wird das ♯ im Notenbild immer <strong>links vor</strong> die Note geschrieben."
      )
    },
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
    intro: {
      text: "Jetzt wird es flink! Zwei <strong>Achtelnoten</strong> teilen sich zusammen einen Schlag:",
      punkte: Array.of(
        "<strong>🍭 Unser neues Wort – lo-li:</strong> Zwei verbundene Achtelnoten sprechen wir als <strong>lo-li</strong> (zusammen 1 Schlag = 2 × ½ Schlag).",
        "<strong>🍬 Alle Werte im Überblick:</strong> <em>lo-li</em> = 1 Schlag (2 Achtel), <em>da</em> = 1 Schlag (Viertel), <em>bon-bon</em> = 2 Schläge (Halbe).",
        "<strong>💡 Tipp:</strong> Klopfe den gleichmässigen Grundschlag mit dem Fuss mit – auf jeden Fusstritt kommen zwei schnelle Silben: <em>lo-li</em>!"
      )
    },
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
    intro: {
      text: "Willkommen in der grossen <strong>Stufe-2-Spielewelt</strong>! Hier wartet dein Abschluss-Abenteuer:",
      punkte: Array.of(
        "<strong>👂 Gehör & Tasten:</strong> Erkenne Halb- und Ganztonschritte und finde alle schwarzen Tasten (Cis bis Ais).",
        "<strong>♯ Noten & Taktstrich:</strong> Denke daran, dass das Kreuz (♯) vor der Note steht und nur bis zum Taktstrich gilt.",
        "<strong>🥁 Achtel-Groove:</strong> Kombiniere <em>lo-li</em>, <em>da</em> und <em>bon-bon</em> sicher im Takt!"
      )
    },
    spiele: Array.of(
      { id: "kap12_1", titel: "12.1 Klang-Memory", punkte: 100, startFn: "starteKap12Spiel(1)" },
      { id: "kap12_2", titel: "12.2 Noten- & Tasten-Memory", punkte: 120, startFn: "starteKap12Spiel(2)" },
      { id: "kap12_3", titel: "12.3 Der Kreuz-Schatz", punkte: 130, startFn: "starteKap12Spiel(3)" },
      { id: "kap12_4", titel: "12.4 Rhythmus-Domino", punkte: 150, startFn: "starteKap12Spiel(4)" },
      { id: "kap12_5", titel: "12.5 Blitz-Sortierer", punkte: 150, startFn: "starteKap12Spiel(5)" },
      { id: "kap12_6", titel: "12.6 Großes Stufe-2-Finale", punkte: 250, startFn: "starteKap12Spiel(6)" }
    )
  },




  // =========================================================
  // STUFE 3 · TEIL 1 (Kapitel 13–15)
  // =========================================================
  {
    id: 13,
    stufe: 3,
    titel: "Kapitel 13: Gehörübung – Ausdruck & Dynamik",
    icon: "🔊",
    farbe: "#f59e0b",
    beschreibung: "Laut und leise heraushören: p, mf, f, crescendo & decrescendo",
    intro: {
      text: "Musik lebt von Lautstärke-Unterschieden – in der Fachsprache nennen wir das <strong>Dynamik</strong>:",
      punkte: Array.of(
        "<strong>🤫 Die Lautstärken:</strong> <strong>p</strong> (<em>piano</em>) = leise, <strong>mf</strong> (<em>mezzoforte</em>) = mittellaut, <strong>f</strong> (<em>forte</em>) = laut.",
        "<strong>📈 Crescendo & Decrescendo 📉:</strong> <em>Crescendo</em> (<) wird allmählich lauter, <em>Decrescendo</em> (>) wird allmählich leiser.",
        "<strong>💡 Tipp:</strong> Schliess beim Hören kurz die Augen – so merkst du sofort, ob die Musik anschwillt oder leiser wird!"
      )
    },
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
    intro: {
      text: "Für die tiefen Töne der linken Hand brauchen wir den <strong>Bassschlüssel (F-Schlüssel)</strong>:",
      punkte: Array.of(
        "<strong>⛄ Der Bass-Schneemann:</strong> Auf der 4. Linie (zwischen den zwei Punkten) liegt das <strong>f</strong>, im 4. Zwischenraum das <strong>a</strong> und darüber das <strong>c'</strong> – zusammen bauen sie unseren Schneemann (<strong>f – a – c'</strong>)!",
        "<strong>🎩 Lücken & Hut:</strong> Zwischen den Kugeln wohnen <strong>g</strong> (4. Raum) und <strong>h</strong> (5. Linie). Ganz oben sitzt der Schneemann-Hut <strong>d'</strong>.",
        "<strong>💡 Tipp:</strong> Die zwei Punkte des Bassschlüssels rahmen immer die <strong>f-Linie</strong> ein – das ist dein sicherer Anker!"
      )
    },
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
    intro: {
      text: "Das <strong>Be (♭)</strong> ist das Gegenteil vom Kreuz: Es senkt einen Ton um einen Halbtonschritt nach unten:",
      punkte: Array.of(
        "<strong>✨ Die Zauber-Endung „-es“:</strong> Wir hängen <strong>-es</strong> (oder <strong>-s</strong>) an: D → <strong>Des</strong>, E → <strong>Es</strong>, G → <strong>Ges</strong>, A → <strong>As</strong>.",
        "<strong>⚠️ Wichtige Ausnahme:</strong> Aus <strong>H</strong> wird mit einem ♭ nicht „Hes“, sondern <strong>B</strong>!",
        "<strong>💡 Tipp:</strong> Auf dem Klavier gehst du für ein ♭ einfach einen Halbtonschritt nach <strong>links oben</strong> auf die schwarze Taste!"
      )
    },
    spiele: Array.of(
      { id: "kap15_1", titel: "15.1 Die Zauber-Endung „-es“ & H → B", punkte: 100, startFn: "starteKap15Spiel(1)" },
      { id: "kap15_2", titel: "15.2 Die ♭-Wort-Fabrik", punkte: 120, startFn: "starteKap15Spiel(2)" },
      { id: "kap15_3", titel: "15.3 Halbton-Fahrstuhl & ♭-Schatzsuche", punkte: 140, startFn: "starteKap15Spiel(3)" },
      { id: "kap15_4", titel: "15.4 ♭-Kärtchen auf Tasten ziehen", punkte: 160, startFn: "starteKap15Spiel(4)" },
      { id: "kap15_5", titel: "15.5 Geheime Zwillinge (♯ = ♭)", punkte: 180, startFn: "starteKap15Spiel(5)" },
      { id: "kap15_6", titel: "15.6 Boss-Challenge: ♭-Tasten-Meister", punkte: 220, startFn: "starteKap15Spiel(6)" }
    )
  },
  // =========================================================
  // STUFE 3 · TEIL 2 (Kapitel 16–18)
  // =========================================================
  {
    id: 16,
    stufe: 3,
    titel: "Kapitel 16: Relatives Lesen & Vorzeichen (♯, ♭, ♮)",
    icon: "♮",
    farbe: "#4f46e5",
    beschreibung: "Ohne Notenschlüssel von einer Startnote aus weiterlesen – mit Kreuz, Be und Auflösungszeichen!",
    intro: {
      text: "Profis lesen Noten oft <strong>relativ</strong> – sie schauen nur, ob es von der Startnote aus schrittweise oder sprungweise weitergeht:",
      punkte: Array.of(
        "<strong>🧭 Relativ wandern:</strong> Geht die nächste Note auf die Nachbarlinie/den Nachbarraum, gehst du im Alphabet 1 Ton weiter (Schritt).",
        "<strong>🛡️ Das Auflösungszeichen (♮):</strong> Es hebt ein vorheriges <strong>♯</strong> oder <strong>♭</strong> sofort wieder auf – der Ton wird wieder ganz normal!",
        "<strong>💡 Tipp:</strong> Denke an die Taktstrich-Mauer: Ohne ♮ gilt ein Versetzungszeichen bis zum Taktstrich, mit ♮ ist sofort Schluss."
      )
    },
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
    intro: {
      text: "Ein <strong>Punkt hinter einer Note</strong> verlängert sie um die Hälfte ihres eigenen Wertes:",
      punkte: Array.of(
        "<strong>🦘 Der Hüpf-Rhythmus:</strong> Eine punktierte Viertelnote + Achtel sprechen wir als <strong>da-a-li</strong> (1½ + ½ = 2 Schläge).",
        "<strong>🍫 3/8- & 6/8-Takt:</strong> Hier zählen wir in schnellen Achtel-Dreiergruppen: <strong>scho-ko-la</strong> (3 Achtel) und <strong>scho-ko-la ko-ko-na</strong> (6 Achtel).",
        "<strong>💡 Tipp:</strong> Spüre beim 6/8-Takt das Schaukeln wie auf einer Schiffschaukel: <em><strong>scho</strong>-ko-la <strong>ko</strong>-ko-na</em>!"
      )
    },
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
    intro: {
      text: "Alle Stationen von <strong>Stufe 3</strong> vereint im grossen Action-Finale:",
      punkte: Array.of(
        "<strong>⛄ Bass & Dynamik:</strong> Denke an den Bass-Schneemann (f–a–c') und unterscheide p, mf und f.",
        "<strong>♭ Vorzeichen-Check:</strong> Bei ♭ geht es einen Halbton nach links (H wird B!), und das ♮ löst alles wieder auf.",
        "<strong>🍫 Schaukel-Groove:</strong> Halte bei <em>da-a-li</em> und <em>scho-ko-la ko-ko-na</em> den Takt – dann besiegst du auch den Drachen-Boss!"
      )
    },
    spiele: Array.of(
      { id: "kap18_1", titel: "18.1 Piraten-Schatzsuche (Stufe-3-Inselkarte)", punkte: 140, startFn: "starteKap18Spiel(1)" },
      { id: "kap18_2", titel: "18.2 Noten-Flieger (Flappy-Schlucht)", punkte: 160, startFn: "starteKap18Spiel(2)" },
      { id: "kap18_3", titel: "18.3 Super-Mario-Noten-Parcours (Jump & Run)", punkte: 180, startFn: "starteKap18Spiel(3)" },
      { id: "kap18_4", titel: "18.4 Dynamik-Rakete (Steinway-Hör-Flug)", punkte: 190, startFn: "starteKap18Spiel(4)" },
      { id: "kap18_5", titel: "18.5 Vorzeichen-Ritter (♯, ♭ & ♮ Zugbrücken)", punkte: 200, startFn: "starteKap18Spiel(5)" },
      { id: "kap18_6", titel: "18.6 Boss-Challenge: Drachen-Finale & Stufe-3-Diplom", punkte: 260, startFn: "starteKap18Spiel(6)" }
    )
  },

    // =========================================================
  // STUFE 4 · TEIL 1 (Kapitel 19–21)
  // =========================================================
  {
    id: 19,
    stufe: 4,
    icon: "🎭",
    farbe: "#2563eb",
    titel: "Kapitel 19: Artikulation & Spielweise (legato, staccato & tenuto)",
    beschreibung: "Das Klang-Labor, Tier-Orchester, Echo-Papagei Koko, Blitz-Detektiv, Live-Dirigent:in & Konzert-Finale!",
    intro: {
      text: "Zeichen an den Noten zeigen dir, wie du einen Ton anspielst:",
      punkte: Array.of(
        "<strong>🦢 Legato & 🐸 Staccato:</strong> Bogen = weich gebunden; Punkt = kurz und hüpfend.",
        "<strong>➖ Tenuto:</strong> Kleiner Strich = den Ton ganz ruhig und voll ausspielen."
      )
    },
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
    intro: {
      text: "Jetzt klettern wir im Violinschlüssel ganz nach oben bis zum hohen <strong>g’’</strong>:",
      punkte: Array.of(
        "<strong>⚓ Deine Anker:</strong> 2. Linie = <strong>g’</strong>, 3. Raum = <strong>c’’</strong>, 4. Raum = <strong>e’’</strong>, über der 5. Linie = <strong>g’’</strong>.",
        "<strong>💡 Tipp:</strong> Orientier dich am hohen <strong>c’’</strong> (3. Zwischenraum) – von dort zählst du rauf oder runter."
      )
    },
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
    intro: {
      text: "Jede Dur-Tonleiter folgt dem geheimen Bauplan <strong>Ganzton – Ganzton – Halbton (G-G-H)</strong>:",
      punkte: Array.of(
        "<strong>🧱 Der Bauplan:</strong> <strong>G-G-H</strong> + Ganzton-Brücke + <strong>G-G-H</strong>.",
        "<strong>♯ & ♭ Tricks:</strong> Damit es passt, braucht <strong>G-Dur</strong> ein <strong>Fis (♯)</strong> und <strong>F-Dur</strong> ein <strong>B (♭)</strong>."
      )
    },
    spiele: Array.of(
      { id: "kap21_1", titel: "21.1 Gehör-Check: Der 4er-Baustein (G-G-H)", punkte: 100, startFn: "starteKap21Hoeren()" },
      { id: "kap21_2", titel: "21.2 Die Tonleiter-Treppe (G-G-H + Brücke + G-G-H)", punkte: 100, startFn: "starteKap21Bauplan()" },
      { id: "kap21_3", titel: "21.3 C-Dur: Zwei fertige 4er-Bausteine", punkte: 120, startFn: "starteKap21CDur()" },
      { id: "kap21_4", titel: "21.4 G-Dur & der Leitton Fis (#)", punkte: 120, startFn: "starteKap21GDur()" },
      { id: "kap21_5", titel: "21.5 F-Dur & der Gleitton B (♭)", punkte: 130, startFn: "starteKap21FDur()" },
      { id: "kap21_6", titel: "21.6 Tonleiter-Champion (C-Dur, G-Dur & F-Dur)", punkte: 150, startFn: "starteKap21Mix()" }
    )
  },
  // =========================================================
  // STUFE 4 · TEIL 2 (Kapitel 22–24)
  // =========================================================
  {
    id: 22,
    stufe: 4,
    icon: "📏",
    farbe: "#0d9488",
    titel: "Kapitel 22: Intervalle (Prime bis Quinte)",
    beschreibung: "Miss den Abstand zwischen zwei Tönen: Prime, Sekunde, Terz, Quarte und Quinte hören und im Notenbild zählen!",
    intro: {
      text: "Ein <strong>Intervall</strong> misst den Abstand zwischen zwei Tönen (den Startton zählst du immer als 1 mit!):",
      punkte: Array.of(
        "<strong>📏 Die Namen:</strong> 1 = Prime, 2 = Sekunde, 3 = Terz, 4 = Quarte, 5 = Quinte.",
        "<strong>👀 Linien-Trick:</strong> Bei Terz (3) und Quinte (5) liegen beide Noten auf Linien ODER beide in Zwischenräumen!"
      )
    },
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
    intro: {
      text: "Jetzt wird es super flink mit <strong>4 Sechzehntelnoten</strong> auf einen Schlag:",
      punkte: Array.of(
        "<strong>🍫 Süssigkeiten-Wort:</strong> 4 Sechzehntel = <em>Scho-ko-la-de</em> (zusammen 1 Schlag).",
        "<strong>🚀 Der Auftakt:</strong> Ein unvollständiger Starttakt – die fehlenden Schläge findest du ganz am Schluss im Schlusstakt!"
      )
    },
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
    intro: {
      text: "Alle Themen von <strong>Stufe 4</strong> vereint im grossen Wellen-Finale:",
      punkte: Array.of(
        "<strong>⚓ Hohe Noten & Artikulation:</strong> Denke an c’’–e’’–g’’ und unterscheide legato, staccato & tenuto.",
        "<strong>🪜 Tonleitern, Intervalle & 16tel:</strong> G-Dur hat Fis (♯), F-Dur hat B (♭), und Auftakt + Schlusstakt ergeben einen vollen Takt!"
      )
    },
    spiele: Array.of(
      { id: "kap24_1", titel: "24.1 Wellen-Sprint: Artikulation & hoher Violinschlüssel", punkte: 120, startFn: "starteKap24Runde1()" },
      { id: "kap24_2", titel: "24.2 Tonleiter-Riff: C-Dur & G-Dur im Turbo", punkte: 120, startFn: "starteKap24Runde2()" },
      { id: "kap24_3", titel: "24.3 Sonar-Radar: Intervalle hören & erkennen", punkte: 130, startFn: "starteKap24Runde3()" },
      { id: "kap24_4", titel: "24.4 Konditorei-Express: Sechzehntel & Auftakt", punkte: 130, startFn: "starteKap24Runde4()" },
      { id: "kap24_5", titel: "24.5 Delfin-Slalom: Alles querbeet", punkte: 140, startFn: "starteKap24Runde5()" },
      { id: "kap24_6", titel: "24.6 Finale: Stufe-4-Meisterprüfung", punkte: 180, startFn: "starteKap24Finale()" }
    )
  },

    // =========================================================
  // STUFE 5 · TEIL 1 (Kapitel 25–27)
  // =========================================================
  {
    id: 25,
    stufe: 5,
    icon: "⚡",
    farbe: "#ea580c",
    titel: "Kapitel 25: Donner-Echo in der Adler-Schlucht (Akzente >)",
    beschreibung: "Das Donner-Labor, Blitz-Ortung, Gipfel-Geschichten, Aquilas Echo-Radar, Gewitter-Dirigent:in & Schlucht-Finale!",
    intro: {
      text: "Ein <strong>Akzent (>)</strong> über oder unter einer Note sorgt für einen kräftigen Donner-Knall:",
      punkte: Array.of(
        "<strong>⚡ Betonung:</strong> Spiele den Ton mit <strong>></strong> deutlich kräftiger und markanter als seine Nachbarn.",
        "<strong>👂 Gehör-Tipp:</strong> Achte auf den einen Ton, der plötzlich aus der Melodie hervorsticht!"
      )
    },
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
    intro: {
      text: "Vier besondere Kreuz- und Be-Töne verstecken sich im <strong>Tarnanzug auf weissen Tasten</strong>:",
      punkte: Array.of(
        "<strong>🕵️ Die 4 Doppelagenten:</strong> <strong>eis</strong> = f, <strong>his</strong> = c, <strong>ces</strong> = h und <strong>fes</strong> = e!",
        "<strong>💡 Tipp:</strong> Auch wenn sie wie eine weisse Taste klingen, stehen im Notenbild trotzdem ♯ oder ♭ davor."
      )
    },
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
    intro: {
      text: "Auf der Klaviatur gehören jetzt <strong>weisse, schwarze und getarnte Tasten</strong> zusammen:",
      punkte: Array.of(
        "<strong>🚪 Die 4 Geheimtüren:</strong> Zwischen E–F und H–C liegt keine schwarze Taste – darum landen <em>eis, his, ces, fes</em> direkt auf der weissen Nachbartaste.",
        "<strong>🎯 Merke:</strong> ♯ geht immer 1 Halbton nach rechts, ♭ immer 1 Halbton nach links."
      )
    },
    spiele: Array.of(
      { id: "kap27_1", titel: "27.1 Die 4 Geheimtüren 🚪", punkte: 120, startFn: "starteKap27Geheimtueren()" },
      { id: "kap27_2", titel: "27.2 Tasten-Fährtenleser 👣", punkte: 140, startFn: "starteKap27Faehrtenleser()" },
      { id: "kap27_3", titel: "27.3 Berggeist-Schalter 👻", punkte: 150, startFn: "starteKap27Berggeist()" },
      { id: "kap27_4", titel: "27.4 Doppelgänger-Jagd 🎯", punkte: 160, startFn: "starteKap27Doppelgaenger()" },
      { id: "kap27_5", titel: "27.5 Gipfel-Tasten-Sprint ⚡", punkte: 180, startFn: "starteKap27Sprint()" },
      { id: "kap27_6", titel: "27.6 Labyrinth-Meisterprüfung 🏆", punkte: 210, startFn: "starteKap27Finale()" }
    )
  },
  // =========================================================
  // STUFE 5 · TEIL 2 (Kapitel 28–31)
  // =========================================================
  {
    id: 28,
    stufe: 5,
    icon: "🗺️",
    farbe: "#0d9488",
    titel: "Kapitel 28: Die drei Schatzkarten (C-, F- & G-Dur)",
    beschreibung: "Knacke die Noten-Codes und getarnten Vorzeichen auf den Schatzkarten von C-, F- und G-Dur!",
    intro: {
      text: "Generalvorzeichen stehen ganz links am Zeilenanfang und gelten für das <strong>ganze Musikstück</strong>:",
      punkte: Array.of(
        "<strong>🗺️ Die 3 Schatzkarten:</strong> <strong>C-Dur</strong> = 0 Vorzeichen, <strong>G-Dur</strong> = 1 ♯ (<em>fis</em>), <strong>F-Dur</strong> = 1 ♭ (<em>b</em>).",
        "<strong>⚠️ Achtung:</strong> Jedes F (in G-Dur) bzw. jedes H (in F-Dur) wird automatisch verzaubert – egal in welcher Höhe!"
      )
    },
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
    intro: {
      text: "Jetzt tauchen wir im <strong>Bassschlüssel</strong> noch tiefer hinab bis zum grossen <strong>F</strong>:",
      punkte: Array.of(
        "<strong>🎩 Linien (unten → oben):</strong> <strong>G – H – D – F – A</strong> (<em>Gustav Hat Den Frack An</em>).",
        "<strong>🤡 Zwischenräume (unten → oben):</strong> <strong>A – C – E – G</strong> (<em>Alle Clowns Essen Gemüse</em>)."
      )
    },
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
    intro: {
      text: "Jetzt bringen wir die Band zum Grooven mit <strong>Back-Beats</strong> und <strong>Off-Beats</strong>:",
      punkte: Array.of(
        "<strong>👏 Back-Beat (2 & 4):</strong> Die Betonung liegt auf den Schlägen <strong>2</strong> und <strong>4</strong> (typisch für Pop & Rock).",
        "<strong>🚀 Off-Beat (+):</strong> Wir zählen <em>1 <strong>+</strong> 2 <strong>+</strong> 3 <strong>+</strong> 4 <strong>+</strong></em> und klatschen genau auf das leichte <strong>„+“</strong> dazwischen!"
      )
    },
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
    intro: {
      text: "Alle Themen von <strong>Stufe 5</strong> vereint im grossen Adler-Gipfelflug:",
      punkte: Array.of(
        "<strong>⚡ & 🕵️ Akzente & Agenten:</strong> Betone <strong>></strong> kräftig und enttarne <em>eis, his, ces & fes</em>.",
        "<strong>🗺️ & 🚀 Schatzkarten, Bass & Groove:</strong> Denke an G-Dur (1 ♯), F-Dur (1 ♭), die Bass-Merksprüche und den Off-Beat auf <strong>„+“</strong>!"
      )
    },
    spiele: Array.of(
      { id: "kap31_1", titel: "31.1 Donner-Radar ⚡", punkte: 150, startFn: "starteKap31Donner()" },
      { id: "kap31_2", titel: "31.2 Agenten-Scanner 🕵️", punkte: 150, startFn: "starteKap31Agenten()" },
      { id: "kap31_3", titel: "31.3 Tasten-Labyrinth 🎹", punkte: 160, startFn: "starteKap31Tasten()" },
      { id: "kap31_4", titel: "31.4 Schatzkarten-Code 🗺️", punkte: 160, startFn: "starteKap31Schatz()" },
      { id: "kap31_5", titel: "31.5 Tiefsee- & Groove-Check 🚀", punkte: 180, startFn: "starteKap31TiefseeGroove()" },
      { id: "kap31_6", titel: "31.6 Adler-Meisterprüfung 🏆", punkte: 250, startFn: "starteKap31Finale()" }
    )
  },

    // =========================================================
  // STUFE 6 · TEIL 1 (Kapitel 32–35)
  // =========================================================
  {
    id: 32,
    stufe: 6,
    icon: "📏",
    farbe: "#ea580c",
    titel: "Kapitel 32: Grosse Sprünge im Fuchs-Wald (Sexte, Septime & Oktave)",
    beschreibung: "Meistere auch die grossen Intervalle (6, 7, 8) mit dem Linien-Lücken-Trick und auf dem Klavier!",
    intro: {
      text: "Jetzt erobern wir auch die grossen Intervalle (Startton immer als 1 mitzählen!):",
      punkte: Array.of(
        "<strong>📏 Die grossen Sprünge:</strong> 6 = <strong>Sexte</strong>, 7 = <strong>Septime</strong>, 8 = <strong>Oktave</strong> (gleicher Tonname eine Etage höher!).",
        "<strong>🦊 Der Fuchs-Trick:</strong> Bei der <strong>Septime (7)</strong> liegen beide Noten gleich (Linie/Linie oder Raum/Raum) – bei <strong>Sexte (6)</strong> und <strong>Oktave (8)</strong> ungleich!"
      )
    },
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
    beschreibung: "Entdecke den Kreuz-Merkspruch (Geh Du Alter Esel Hole Fische) & die Leitton-Regel für D-Dur (2 ♯) & A-Dur (3 ♯)!",
    intro: {
      text: "Mit dem Kreuz-Merkspruch findest du die Reihenfolge aller Kreuze sofort:",
      punkte: Array.of(
        "<strong>📜 Kreuz-Reihenfolge:</strong> <em>Geh Du Alter Esel Hole Fische</em> → die Kreuze kommen in der Reihenfolge <strong>fis – cis – gis – dis – ais – eis</strong>.",
        "<strong>🧭 Leitton-Regel:</strong> Das letzte Kreuz liegt immer <strong>1 Halbton unter</strong> dem Grundton der Dur-Tonart (<strong>D-Dur</strong> = 2 ♯: fis, cis · <strong>A-Dur</strong> = 3 ♯: fis, cis, gis)."
      )
    },
    spiele: Array.of(
      { id: "kap33_1", titel: "33.1 Merkspruch-Karte: Geh Du Alter Esel Hole Fische 📜", punkte: 130, startFn: "starteKap33Merkspruch()" },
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
    beschreibung: "Lerne den Be-Merkspruch (Frida, Berta, Esther assen Dessert gestern) & die Gleitton-Regel für B-Dur (2 ♭) & Es-Dur (3 ♭)!",
    intro: {
      text: "Auch für die <strong>Be-Tonarten (♭)</strong> gibt es einen genialen Merkspruch:",
      punkte: Array.of(
        "<strong>📜 Be-Reihenfolge:</strong> <em>Frida, Berta, Esther assen Dessert gestern</em> → die Bes kommen in der Reihenfolge <strong>b – es – as – des – ges – ces</strong>.",
        "<strong>🧭 Tonart-Trick:</strong> Das <strong>vorletzte ♭</strong> verrät dir direkt den Namen der Dur-Tonart (<strong>B-Dur</strong> = 2 ♭: b, es · <strong>Es-Dur</strong> = 3 ♭: b, es, as)!"
      )
    },
    spiele: Array.of(
      { id: "kap34_1", titel: "34.1 Merkspruch-Karte: Frida, Berta, Esther assen Dessert gestern 📜", punkte: 130, startFn: "starteKap34Merkspruch()" },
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
    beschreibung: "Rechts die Kreuze (Leitton), links die Bes (Gleitton) – finde jede Tonart bis 3 Vorzeichen blitzschnell!",
    intro: {
      text: "Der <strong>Quintenzirkel</strong> ordnet alle Tonarten wie auf einer Uhr im Abstand von 5 Tönen (Quinten):",
      punkte: Array.of(
        "<strong>🕛 12 Uhr (C-Dur):</strong> 0 Vorzeichen – oben in der Mitte.",
        "<strong>➡️ Rechts (♯) & ⬅️ Links (♭):</strong> Nach rechts (G, D, A) kommt je 1 ♯ dazu; nach links (F, B, Es) kommt je 1 ♭ dazu!"
      )
    },
    spiele: Array.of(
      { id: "kap35_1", titel: "35.1 Kompass-Uhr (12 Uhr C · Rechts ♯ · Links ♭) 🧭", punkte: 140, startFn: "starteKap35Uhr()" },
      { id: "kap35_2", titel: "35.2 Vorzeichen-Rechner (Merksprüche anwenden) 🧮", punkte: 150, startFn: "starteKap35Rechner()" },
      { id: "kap35_3", titel: "35.3 Vorzeichen-Detektiv (Notenbild erkennen) 🔍", punkte: 160, startFn: "starteKap35Detektiv()" },
      { id: "kap35_4", titel: "35.4 Quintenzirkel-Finale 🏆", punkte: 200, startFn: "starteKap35Finale()" }
    )
  },
  // =========================================================
  // STUFE 6 · TEIL 2 (Kapitel 36–38)
  // =========================================================
  {
    id: 36,
    stufe: 6,
    icon: "🎭",
    farbe: "#7c3aed",
    titel: "Kapitel 36: Fröhlich oder traurig? Dur & Moll-Parallelen",
    beschreibung: "Höre den Unterschied zwischen Dur und Moll und finde mit dem 3-Halbtöne-Trick jede Paralleltonart!",
    intro: {
      text: "Jede Dur-Tonart hat eine <strong>Moll-Paralleltonart</strong> mit exakt denselben Vorzeichen:",
      punkte: Array.of(
        "<strong>☀️ Dur vs. 🌙 Moll:</strong> Dur klingt hell und strahlend, Moll klingt sanft und nachdenklich.",
        "<strong>🪜 3-Halbtöne-Trick:</strong> Gehe vom Dur-Grundton <strong>3 Halbtonschritte abwärts</strong> – schon landest du auf dem Moll-Partner (z. B. C-Dur → <strong>a-Moll</strong>)!"
      )
    },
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
    titel: "Kapitel 37: Fuchs-Groove-Werkstatt (Achtel-Gruppen 3+3+2, 1+2+2+3 & 3+2+1+2)",
    beschreibung: "Teile 8 Achtel im 4/4-Takt neu auf (3+3+2, 1+2+2+3, 3+2+1+2), höre die Schwerpunkte heraus und klatsche live im Takt mit!",
    intro: {
      text: "Im 4/4-Takt passen <strong>8 Achtel</strong> – wenn wir sie ungleich gruppieren, entsteht ein cooler Groove:",
      punkte: Array.of(
        "<strong>🧱 Ungerade Gruppen:</strong> Statt 2+2+2+2 teilen wir in <strong>3+3+2</strong>, <strong>1+2+2+3</strong> oder <strong>3+2+1+2</strong>.",
        "<strong>🔥 Schwerpunkt-Tipp:</strong> Betone immer die <strong>erste Achtel</strong> jeder neuen Gruppe kräftig!"
      )
    },
    spiele: Array.of(
      { id: "kap37_1", titel: "37.1 Achtel-Bausteine (8 Achtel neu aufteilen) 🧱", punkte: 140, startFn: "starteKap37Zaehlen()" },
      { id: "kap37_2", titel: "37.2 Achtel-Hör-Detektiv: Welches Muster erklingt? 👂", punkte: 150, startFn: "starteKap37Offbeat()" },
      { id: "kap37_3", titel: "37.3 Live-Tap: Der 3 + 3 + 2 Achtel-Groove 🔥", punkte: 160, startFn: "starteKap37Synkope()" },
      { id: "kap37_4", titel: "37.4 Live-Tap: Der 1 + 2 + 2 + 3 Achtel-Groove ⚡", punkte: 170, startFn: "starteKap37Hoeren()" },
      { id: "kap37_5", titel: "37.5 Live-Tap: Der 3 + 2 + 1 + 2 Fuchs-Band-Groove 🦊", punkte: 180, startFn: "starteKap37Baukasten()" },
      { id: "kap37_6", titel: "37.6 Achtel-Groove-Meisterprüfung 🏆", punkte: 220, startFn: "starteKap37Finale()" }
    )
  },
  {
    id: 38,
    stufe: 6,
    icon: "🦊",
    farbe: "#c2410c",
    titel: "Kapitel 38: Die grosse Fuchs-Fährtenjagd (Stufe-6-Abenteuer)",
    beschreibung: "Alle Abenteuer der Stufe 6 im grossen Fährten-Mix – meistere die Prüfung für dein Fuchs-Diplom!",
    intro: {
      text: "Alle Themen von <strong>Stufe 6</strong> vereint in der grossen Fuchs-Fährtenjagd:",
      punkte: Array.of(
        "<strong>📏 & 🧭 Grosse Sprünge & Kompass:</strong> Sexte, Septime, Oktave und alle Tonarten bis 3 ♯ (A-Dur) & 3 ♭ (Es-Dur).",
        "<strong>🎭 & 🥁 Moll & Groove:</strong> Finde den Moll-Partner (3 Halbtöne abwärts) und halte bei 3+3+2 den Takt!"
      )
    },
    spiele: Array.of(
      { id: "kap38_1", titel: "38.1 Sprung-Pfad: Sexte, Septime & Oktave 📏", punkte: 150, startFn: "starteKap38Sprung()" },
      { id: "kap38_2", titel: "38.2 Kreuz- & Be-Spuren lesen (bis 3 ♯ / 3 ♭) ♯♭", punkte: 160, startFn: "starteKap38Vorzeichen()" },
      { id: "kap38_3", titel: "38.3 Quintenzirkel-Kompass-Sprint 🧭", punkte: 160, startFn: "starteKap38Kompass()" },
      { id: "kap38_4", titel: "38.4 Dur- & Moll-Parallelen-Check 🎭", punkte: 170, startFn: "starteKap38Moll()" },
      { id: "kap38_5", titel: "38.5 Achtel-Off-Beat-Challenge 🥁", punkte: 180, startFn: "starteKap38Groove()" },
      { id: "kap38_6", titel: "38.6 Fuchs-Meisterprüfung 🏆", punkte: 250, startFn: "starteKap38Finale()" }
    )
  },

    // =========================================================
  // STUFE 7 · TEIL 1 (Kapitel 39–42)
  // =========================================================
  {
    id: 39,
    stufe: 7,
    icon: "📏",
    farbe: "#dc2626",
    titel: "Kapitel 39: Intervall-Feinbestimmung 1 – Kleine & Grosse Sekunden & Terzen",
    beschreibung: "Zähle Halbtonschritte wie ein Drachen-Scout: kleine Sekunde (1 HT), grosse Sekunde (2 HT), kleine Terz (3 HT) und grosse Terz (4 HT)!",
    intro: {
      text: "Jetzt bestimmen wir Intervalle auf den <strong>Halbtonschritt (HT)</strong> genau:",
      punkte: Array.of(
        "<strong>📏 Sekunden:</strong> <strong>kleine Sekunde</strong> = 1 HT · <strong>grosse Sekunde</strong> = 2 HT.",
        "<strong>🎭 Terzen:</strong> <strong>kleine Terz</strong> = 3 HT (klingt nach Moll) · <strong>grosse Terz</strong> = 4 HT (klingt nach Dur)."
      )
    },
    spiele: Array.of(
      { id: "kap39_1", titel: "39.1 Halbton-Labor: Sekunden & Terzen zählen 🔢", punkte: 140, startFn: "starteKap39Labor()" },
      { id: "kap39_2", titel: "39.2 Noten-Radar: Feinbestimmung im Notenbild 🔍", punkte: 150, startFn: "starteKap39Noten()" },
      { id: "kap39_3", titel: "39.3 Gehör-Duell: Kleine Terz (Moll) vs. Grosse Terz (Dur) 👂", punkte: 160, startFn: "starteKap39Hoeren()" },
      { id: "kap39_4", titel: "39.4 Klaviatur-Sprung: Tasten-Abstände bauen 🎹", punkte: 170, startFn: "starteKap39Tasten()" },
      { id: "kap39_5", titel: "39.5 Drachen-Terzen-Finale 🏆", punkte: 210, startFn: "starteKap39Finale()" }
    )
  },
  {
    id: 40,
    stufe: 7,
    icon: "🎯",
    farbe: "#e11d48",
    titel: "Kapitel 40: Intervall-Feinbestimmung 2 – Reine Intervalle, Sexten & Septimen",
    beschreibung: "Reine Quarte (5 HT), reine Quinte (7 HT), reine Oktave (12 HT) sowie kleine & grosse Sexten (8/9 HT) und Septimen (10/11 HT) sicher erkennen!",
    intro: {
      text: "Alle weiteren Intervalle haben ihre eigene feste Zahl an <strong>Halbtonschritten (HT)</strong>:",
      punkte: Array.of(
        "<strong>🏛️ Reine Intervalle:</strong> <strong>Quarte</strong> = 5 HT · <strong>Quinte</strong> = 7 HT · <strong>Oktave</strong> = 12 HT.",
        "<strong>📐 Sexten & Septimen:</strong> <strong>Sexte</strong> = 8 HT (klein) / 9 HT (gross) · <strong>Septime</strong> = 10 HT (klein) / 11 HT (gross)."
      )
    },
    spiele: Array.of(
      { id: "kap40_1", titel: "40.1 Reine Intervalle: Quarte (5 HT), Quinte (7 HT) & Oktave (12 HT) 🏛️", punkte: 140, startFn: "starteKap40Rein()" },
      { id: "kap40_2", titel: "40.2 Grosse & kleine Sexte (8 vs. 9 HT) und Septime (10 vs. 11 HT) 📐", punkte: 150, startFn: "starteKap40SextSept()" },
      { id: "kap40_3", titel: "40.3 Noten-Detektiv: Alle Intervalle mit Vorzeichen lesen 🎼", punkte: 160, startFn: "starteKap40Noten()" },
      { id: "kap40_4", titel: "40.4 Gehör-Check: Rein, Gross oder Klein? 🎧", punkte: 170, startFn: "starteKap40Hoeren()" },
      { id: "kap40_5", titel: "40.5 Drachen-Intervall-Meisterprüfung 🏆", punkte: 220, startFn: "starteKap40Finale()" }
    )
  },
  {
    id: 41,
    stufe: 7,
    icon: "🎹",
    farbe: "#9333ea",
    titel: "Kapitel 41: Dur- & Moll-Dreiklänge & ihre Umkehrungen",
    beschreibung: "Baue Dur- (4 + 3 HT) und Moll-Dreiklänge (3 + 4 HT) aus Terzen und erkenne Grundstellung, 1. Umkehrung (Sextakkord) & 2. Umkehrung (Quartsextakkord)!",
    intro: {
      text: "Ein <strong>Dreiklang</strong> besteht aus zwei übereinander gestapelten Terzen:",
      punkte: Array.of(
        "<strong>🧱 Dur vs. Moll:</strong> <strong>Dur-Dreiklang</strong> = grosse Terz + kleine Terz (4 + 3 HT) · <strong>Moll-Dreiklang</strong> = kleine Terz + grosse Terz (3 + 4 HT).",
        "<strong>🔄 Umkehrungen:</strong> Liegt der Grundton unten = <em>Grundstellung</em>; wandert er nach oben = <em>1. Umkehrung</em> (Sextakkord) und <em>2. Umkehrung</em> (Quartsextakkord)."
      )
    },
    spiele: Array.of(
      { id: "kap41_1", titel: "41.1 Terz-Schicht-Baukasten: Dur (4+3) vs. Moll (3+4) 🧱", punkte: 140, startFn: "starteKap41TerzBau()" },
      { id: "kap41_2", titel: "41.2 Akkord-Dreher: Grundstellung, 1. & 2. Umkehrung 🔄", punkte: 150, startFn: "starteKap41Umkehrung()" },
      { id: "kap41_3", titel: "41.3 Notenbild-Check: Umkehrungen im Violinschlüssel erkennen 🎼", punkte: 160, startFn: "starteKap41Noten()" },
      { id: "kap41_4", titel: "41.4 Gehör-Check: Strahlendes Dur oder sanftes Moll? 👂", punkte: 170, startFn: "starteKap41Hoeren()" },
      { id: "kap41_5", titel: "41.5 Dreiklangs- & Umkehrungs-Finale 🏆", punkte: 220, startFn: "starteKap41Finale()" }
    )
  },
  {
    id: 42,
    stufe: 7,
    icon: "🧭",
    farbe: "#ea580c",
    titel: "Kapitel 42: Der ganze Quintenzirkel – bis 6 ♯ (E, H, Fis) & 6 ♭ (As, Des, Ges)",
    beschreibung: "Schliesse den Kreis bis ganz unten auf 6 Uhr: E-Dur (4 ♯), H-Dur (5 ♯), Fis-Dur (6 ♯) & As-Dur (4 ♭), Des-Dur (5 ♭), Ges-Dur (6 ♭) samt Moll-Parallelen!",
    intro: {
      text: "Jetzt schliessen wir den <strong>Quintenzirkel</strong> bis ganz unten auf 6 Uhr:",
      punkte: Array.of(
        "<strong>♯ & ♭ bis 6 Vorzeichen:</strong> Rechts folgen <strong>E-Dur (4 ♯)</strong>, <strong>H-Dur (5 ♯)</strong>, <strong>Fis-Dur (6 ♯)</strong> · links folgen <strong>As-Dur (4 ♭)</strong>, <strong>Des-Dur (5 ♭)</strong>, <strong>Ges-Dur (6 ♭)</strong>.",
        "<strong>🕛 6-Uhr-Geheimnis:</strong> Ganz unten treffen sich <strong>Fis-Dur</strong> und <strong>Ges-Dur</strong> auf genau denselben Tasten!"
      )
    },
    spiele: Array.of(
      { id: "kap42_1", titel: "42.1 Kreis schliessen: E, H, Fis (4–6 ♯) & As, Des, Ges (4–6 ♭) 🧭", punkte: 140, startFn: "starteKap42Kompass()" },
      { id: "kap42_2", titel: "42.2 Vorzeichen-Setzer: Alle 4, 5 & 6 Kreuze und Bes lesen ♯♭", punkte: 150, startFn: "starteKap42Vorzeichen()" },
      { id: "kap42_3", titel: "42.3 Moll-Partner-Check: cis-, gis-, dis-Moll & f-, b-, es-Moll 🎭", punkte: 160, startFn: "starteKap42Moll()" },
      { id: "kap42_4", titel: "42.4 Enharmonisches Geheimnis auf 6 Uhr: Fis-Dur = Ges-Dur 🔍", punkte: 170, startFn: "starteKap42Mix()" },
      { id: "kap42_5", titel: "42.5 Drachen-Kompass-Finale (Alle 12 Tonarten!) 🏆", punkte: 220, startFn: "starteKap42Finale()" }
    )
  },
  // =========================================================
  // STUFE 7 · TEIL 2 (Kapitel 43–45)
  // =========================================================
  {
    id: 43,
    stufe: 7,
    icon: "🎶",
    farbe: "#db2777",
    titel: "Kapitel 43: Achtel-Gruppen in echter Notation (3+3+2 & 1+2+2+3)",
    beschreibung: "Lies unregelmässige Achtel-Gruppen (3+3+2, 1+2+2+3, 3+2+1+2) jetzt als echte gebalkte Noten und klatsche live im Takt mit!",
    intro: {
      text: "Die Balken über den Achtelnoten verraten dir sofort, wie der Groove aufgeteilt ist:",
      punkte: Array.of(
        "<strong>🎼 Balken-Blick:</strong> Zähle die zusammengebundenen Notenköpfe pro Balken – so erkennst du sofort <strong>3+3+2</strong> oder <strong>1+2+2+3</strong>!",
        "<strong>🔥 Schwerpunkt-Tipp:</strong> Klatsche immer die erste Note jedes neuen Balkens besonders knackig."
      )
    },
    spiele: Array.of(
      { id: "kap43_1", titel: "43.1 Balken-Detektiv: Achtel-Gruppen im Notenbild erkennen 🎼", punkte: 140, startFn: "starteKap43Balken()" },
      { id: "kap43_2", titel: "43.2 Noten-Zuordnung: Welches Notenbild gehört zum Groove? 👂", punkte: 150, startFn: "starteKap43Zuordnung()" },
      { id: "kap43_3", titel: "43.3 Live-Tap: 3 + 3 + 2 in echter Notation mitklatschen 🔥", punkte: 160, startFn: "starteKap43Tap1()" },
      { id: "kap43_4", titel: "43.4 Live-Tap: 1 + 2 + 2 + 3 in echter Notation mitklatschen ⚡", punkte: 170, startFn: "starteKap43Tap2()" },
      { id: "kap43_5", titel: "43.5 Live-Tap: 3 + 2 + 1 + 2 Drachen-Groove im Takt 🐉", punkte: 180, startFn: "starteKap43Tap3()" },
      { id: "kap43_6", titel: "43.6 Achtel-Notation-Meisterprüfung 🏆", punkte: 220, startFn: "starteKap43Finale()" }
    )
  },
  {
    id: 44,
    stufe: 7,
    icon: "3️⃣",
    farbe: "#0d9488",
    titel: "Kapitel 44: Triolen – Drei auf einen Streich!",
    beschreibung: "Verstehe die Triole (Tri-o-le), unterscheide sie im Notenbild & Gehör von normalen Achteln (lo-li) und klatsche 3 Live-Tap-Grooves im Takt!",
    intro: {
      text: "Eine <strong>Triole</strong> erkennst du an der kleinen <strong>„3“</strong> über oder unter drei verbundenen Achteln:",
      punkte: Array.of(
        "<strong>⏱️ Drei auf einen Streich:</strong> Statt 2 Achteln (<em>lo-li</em>) passen jetzt <strong>3 gleichmässige Noten (<em>Tri-o-le</em>)</strong> auf einen einzigen Schlag!",
        "<strong>💡 Tipp:</strong> Sprich <em><strong>Tri</strong>-o-le</em> ganz gleichmässig auf jeden Fusstritt!"
      )
    },
    spiele: Array.of(
      { id: "kap44_1", titel: "44.1 Triolen-Uhr: Drei auf einen Streich (Tri-o-le) verstehen ⏱️", punkte: 140, startFn: "starteKap44Uhr()" },
      { id: "kap44_2", titel: "44.2 Notenbild & Gehör: Tri-o-le vs. lo-li 🎼", punkte: 150, startFn: "starteKap44Noten()" },
      { id: "kap44_3", titel: "44.3 Live-Tap 1: Tri-o-le & da im Takt mitklatschen 🥁", punkte: 160, startFn: "starteKap44Tap1()" },
      { id: "kap44_4", titel: "44.4 Live-Tap 2: Tri-o-le & lo-li im direkten Wechsel ⚡", punkte: 170, startFn: "starteKap44Tap2()" },
      { id: "kap44_5", titel: "44.5 Live-Tap 3: Drachen-Groove (da, lo-li & Tri-o-le) 🐉", punkte: 180, startFn: "starteKap44Tap3()" },
      { id: "kap44_6", titel: "44.6 Triolen-Meisterprüfung 🏆", punkte: 220, startFn: "starteKap44Finale()" }
    )
  },
  {
    id: 45,
    stufe: 7,
    icon: "🐉",
    farbe: "#b91c1c",
    titel: "Kapitel 45: Der grosse Drachen-Wolkenritt (Stufe-7-Finale)",
    beschreibung: "Das grosse Finale von Stufe 7: Intervall-Feinbestimmung, Dreiklänge & Umkehrungen, E- & As-Dur, Achtel-Notation und Triolen!",
    intro: {
      text: "Alle Themen von <strong>Stufe 7</strong> vereint im grossen Drachen-Wolkenritt:",
      punkte: Array.of(
        "<strong>📏 & 🎹 Intervalle & Dreiklänge:</strong> Zähle Halbtonschritte genau und unterscheide Dur (4+3), Moll (3+4) & Umkehrungen.",
        "<strong>🧭 & 🎶 Kompass & Triolen:</strong> Denke an E-Dur (4 ♯), As-Dur (4 ♭), gebalkte Achtel und die <em>Tri-o-le</em>!"
      )
    },
    spiele: Array.of(
      { id: "kap45_1", titel: "45.1 Intervall-Radar: Halbtonschritte & Feinbestimmung 📏", punkte: 150, startFn: "starteKap45Intervalle()" },
      { id: "kap45_2", titel: "45.2 Akkord-Turm: Dur, Moll & Umkehrungen 🎹", punkte: 160, startFn: "starteKap45Akkorde()" },
      { id: "kap45_3", titel: "45.3 Vier-Vorzeichen-Kompass: E-Dur & As-Dur 🧭", punkte: 160, startFn: "starteKap45Kompass()" },
      { id: "kap45_4", titel: "45.4 Rhythmus-Feuer: Achtel-Gruppen & Triolen 🎶", punkte: 170, startFn: "starteKap45Rhythmus()" },
      { id: "kap45_5", titel: "45.5 Drachen-Meisterprüfung (3 Herzen) 🏆🐉", punkte: 250, startFn: "starteKap45Finale()" }
    )
  },

    // =========================================================
  // STUFE 8 · TEIL 1 (Kapitel 46–48)
  // =========================================================
  {
    id: 46,
    stufe: 8,
    icon: "🏛️",
    farbe: "#d97706",
    titel: "Kapitel 46: Die Hauptstufen & Kadenz (I – IV – V – I)",
    beschreibung: "Entdecke Tonika (I), Subdominante (IV) und Dominante (V) – die drei Säulen jeder Melodie!",
    intro: {
      text: "Fast jedes Lied baut auf den <strong>3 Hauptstufen</strong> einer Tonart auf:",
      punkte: Array.of(
        "<strong>🏛️ Die 3 Säulen:</strong> <strong>I = Tonika</strong> (Zuhause), <strong>IV = Subdominante</strong> (Aufbruch), <strong>V = Dominante</strong> (Spannung).",
        "<strong>🔄 Die Kadenz (I – IV – V – I):</strong> Sie führt von Zuhause weg, baut Spannung auf und kehrt sicher wieder heim."
      )
    },
    spiele: Array.of(
      { id: "kap46_1", titel: "46.1 Die drei Säulen: Tonika (I), Subdominante (IV) & Dominante (V) 🏛️", punkte: 160, startFn: "starteKap46Saeulen()" },
      { id: "kap46_2", titel: "46.2 Kadenz-Baukasten: Akkorde in C-, G- & F-Dur bestimmen 🧱", punkte: 170, startFn: "starteKap46Baukasten()" },
      { id: "kap46_3", titel: "46.3 Gehör-Labor: Zuhause (I), Aufbruch (IV) oder Spannung (V)? 👂", punkte: 180, startFn: "starteKap46Hoeren()" },
      { id: "kap46_4", titel: "46.4 Klaviatur-Kadenz: Hauptstufen auf den Tasten finden 🎹", punkte: 190, startFn: "starteKap46Klavier()" },
      { id: "kap46_5", titel: "46.5 Kadenz-Meisterprüfung 🏆", punkte: 230, startFn: "starteKap46Finale()" }
    )
  },
  {
    id: 47,
    stufe: 8,
    icon: "⚡",
    farbe: "#b45309",
    titel: "Kapitel 47: Dominantseptakkord (V7) & Auflösung",
    beschreibung: "Warum drängt der Dominantseptakkord (V7) mit seinem 4. Ton so stark zurück nach Hause zur Tonika?",
    intro: {
      text: "Setzen wir auf den Dominante-Dreiklang (V) noch eine Terz oben drauf, entsteht der <strong>Dominantseptakkord (V7)</strong>:",
      punkte: Array.of(
        "<strong>⚡ Volle Spannung:</strong> Der 4. Ton (die Septime) reibt sich mit dem Leitton – der Akkord will unbedingt zur Tonika (I)!",
        "<strong>🧲 Die Auflösung:</strong> Der <strong>Leitton</strong> steigt 1 Halbton hinauf zum Grundton, die <strong>Septime</strong> sinkt 1 Schritt abwärts."
      )
    },
    spiele: Array.of(
      { id: "kap47_1", titel: "47.1 Der 4. Ton: Vom Dreiklang (V) zum Septakkord (V7) 🔢", punkte: 160, startFn: "starteKap47Aufbau()" },
      { id: "kap47_2", titel: "47.2 Leitton & Septime: Wohin lösen sich die Spannungstöne auf? 🧲", punkte: 170, startFn: "starteKap47Aufloesung()" },
      { id: "kap47_3", titel: "47.3 Gehör-Duell: Dreiklang oder spannender V7-Akkord? 👂", punkte: 180, startFn: "starteKap47Hoeren()" },
      { id: "kap47_4", titel: "47.4 V7-Meisterprüfung 🏆", punkte: 230, startFn: "starteKap47Finale()" }
    )
  },
  {
    id: 48,
    stufe: 8,
    icon: "🏰",
    farbe: "#ca8a04",
    titel: "Kapitel 48: Musikalische Formenlehre (Motiv, A–B–A & Rondo)",
    beschreibung: "Baue Musik wie ein Architekt: Motiv, Phrase, Liedform (A–B–A), Rondo (A–B–A–C–A) & Kanon!",
    intro: {
      text: "Musikstücke sind wie Bauwerke aus kleineren und grösseren Teilen aufgebaut:",
      punkte: Array.of(
        "<strong>🧱 Bausteine:</strong> Ein kurzes <strong>Motiv</strong> wächst zur <strong>Phrase</strong> und zur <strong>Periode</strong> (Frage & Antwort).",
        "<strong>🏰 Grosse Formen:</strong> <strong>Dreiteilige Liedform</strong> = A – B – A · <strong>Rondo</strong> = A – B – A – C – A (Hauptteil A kehrt immer wieder zurück!)."
      )
    },
    spiele: Array.of(
      { id: "kap48_1", titel: "48.1 Bauplan der Musik: Motiv, Phrase & Periode 🧱", punkte: 160, startFn: "starteKap48Bausteine()" },
      { id: "kap48_2", titel: "48.2 Liedform (A–B–A) & Rondo (A–B–A–C–A) erkennen 🏛️", punkte: 170, startFn: "starteKap48Formen()" },
      { id: "kap48_3", titel: "48.3 Gehör-Architekt: Welcher Formteil erklingt gerade? 👂", punkte: 180, startFn: "starteKap48Hoeren()" },
      { id: "kap48_4", titel: "48.4 Formenlehre-Meisterprüfung 🏆", punkte: 230, startFn: "starteKap48Finale()" }
    )
  },
  // =========================================================
  // STUFE 8 · TEIL 2 (Kapitel 49–51)
  // =========================================================
  {
    id: 49,
    stufe: 8,
    icon: "🎼",
    farbe: "#92400e",
    titel: "Kapitel 49: Tempo-, Vortrags- & Spielanweisungen",
    beschreibung: "Von Largo bis Presto, Fermate, Da Capo al Fine & Dal Segno – alle Zeichen in echten Noten verstehen!",
    intro: {
      text: "Italienische Begriffe und Zeichen zeigen dir Tempo, Ausdruck und den Weg durch das Notenblatt:",
      punkte: Array.of(
        "<strong>🏎️ Tempo (langsam → schnell):</strong> <em>Adagio</em> (ruhig) → <em>Andante</em> (gehend) → <em>Moderato</em> (mässig) → <em>Allegro</em> (schnell) → <em>Presto</em> (sehr schnell).",
        "<strong>🧭 Wegweiser & Ausdruck:</strong> <strong>D.C. al Fine</strong> = zurück zum Anfang bis <em>Fine</em> · <strong>Fermate</strong> = Ton genüsslich länger halten."
      )
    },
    spiele: Array.of(
      { id: "kap49_1", titel: "49.1 Tempo-Tacho: Adagio, Andante, Moderato, Allegro & Presto 🏎️", punkte: 160, startFn: "starteKap49Tempo()" },
      { id: "kap49_2", titel: "49.2 Wegweiser im Notenblatt: Wiederholung, Klammer 1/2, D.C. & Fine 🧭", punkte: 170, startFn: "starteKap49Wegweiser()" },
      { id: "kap49_3", titel: "49.3 Ausdrucks-Lexikon: dolce, cantabile, espressivo & Fermate 🎭", punkte: 180, startFn: "starteKap49Ausdruck()" },
      { id: "kap49_4", titel: "49.4 Vortragszeichen-Meisterprüfung 🏆", punkte: 230, startFn: "starteKap49Finale()" }
    )
  },
  {
    id: 50,
    stufe: 8,
    icon: "🥁",
    farbe: "#b91c1c",
    titel: "Kapitel 50: Rhythmus-Meisterklasse (Off-Beats, Synkopen & Triolen)",
    beschreibung: "Meistere Off-Beats, Synkopen (vorgezogene Schwerpunkte) & Triolen im Notenbild, Gehör und Live-Tap!",
    intro: {
      text: "Eine <strong>Synkope</strong> verschiebt die Betonung auf einen leichten Taktteil – das macht Musik super spannend:",
      punkte: Array.of(
        "<strong>🔥 Synkope erkennen:</strong> Ein Ton startet auf einer leichten Stelle (z. B. auf „+“) und wird über den nächsten schweren Schlag hinweg gehalten oder gebunden.",
        "<strong>🦁 Königs-Tipp:</strong> Halte innerlich den gleichmässigen Puls (1 – 2 – 3 – 4) fest, während deine Hände auf die vorgezogenen Akzente tappen!"
      )
    },
    spiele: Array.of(
      { id: "kap50_1", titel: "50.1 Synkopen & Off-Beats im Notenbild verstehen 🧭", punkte: 170, startFn: "starteKap50Theorie()" },
      { id: "kap50_2", titel: "50.2 Gehör-Radar: Gerader Takt, Off-Beat oder Synkope? 👂", punkte: 180, startFn: "starteKap50Hoeren()" },
      { id: "kap50_3", titel: "50.3 Live-Tap 1: Off-Beat- & Synkopen-Groove im Takt tappen 🔥", punkte: 190, startFn: "starteKap50Tap1()" },
      { id: "kap50_4", titel: "50.4 Live-Tap 2: Königs-Mix (Synkopen, lo-li & Tri-o-le) 🦁", punkte: 200, startFn: "starteKap50Tap2()" },
      { id: "kap50_5", titel: "50.5 Rhythmus-Meisterprüfung 🏆", punkte: 240, startFn: "starteKap50Finale()" }
    )
  },
  {
    id: 51,
    stufe: 8,
    icon: "🦁",
    farbe: "#d97706",
    titel: "Kapitel 51: Der grosse Meister-Löwen-Thron (Abschluss-Finale)",
    beschreibung: "Das krönende Finale aller 8 Stufen: Kadenzen, Formenlehre, Gehör-Mix, Off-Beat/Synkopen-Tap & das grosse Musik-Meister-Diplom!",
    intro: {
      text: "Willkommen zur <strong>krönenden Abschlussprüfung</strong> aller 8 Stufen auf dem Meister-Löwen-Thron:",
      punkte: Array.of(
        "<strong>🏛️ Harmonie & Formen:</strong> Beherrsche die Kadenz (I – IV – V7 – I), Liedform (A–B–A), Rondo und alle Tempo-Zeichen.",
        "<strong>🥁 Rhythmus & Gehör:</strong> Zeige dein ganzes Können bei Synkopen, Triolen und im grossen Gehör-Duell für dein Musik-Meister-Diplom!"
      )
    },
    spiele: Array.of(
      { id: "kap51_1", titel: "51.1 Harmonie- & Kadenz-Prüfung (I – IV – V7 – I) 🏛️", punkte: 180, startFn: "starteKap51Harmonie()" },
      { id: "kap51_2", titel: "51.2 Formen- & Tempo-Expedition 🏰", punkte: 180, startFn: "starteKap51Formen()" },
      { id: "kap51_3", titel: "51.3 Grosses Meister-Gehör-Duell 👂", punkte: 190, startFn: "starteKap51Hoeren()" },
      { id: "kap51_4", titel: "51.4 Rhythmus-Krönung (Live-Tap: Off-Beats, Synkopen & Tri-o-le) 🥁", punkte: 200, startFn: "starteKap51Tap()" },
       { id: "kap51_5", titel: "51.5 Meister-Löwen-Abschlussprüfung (3 Herzen) 🏆🦁", punkte: 300, startFn: "starteKap51Finale()" }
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
  const profilKey = profil && profil.id ? `msam_quizkids_stand_${profil.id}` : "klavierEntdeckerFortschritt";
  const schluessel = Array.from(new Set([profilKey, "klavierEntdeckerFortschritt"]));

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
  const profilKey = profil && profil.id ? `msam_quizkids_stand_${profil.id}` : "klavierEntdeckerFortschritt";

  try {
    localStorage.setItem(profilKey, JSON.stringify(sichererStand));
  } catch (e) {
    try {
      Object.keys(localStorage).forEach((k) => {
        if (k !== "msamSchuelerProfil" && k !== profilKey) {
          localStorage.removeItem(k);
        }
      });
      localStorage.setItem(profilKey, JSON.stringify(sichererStand));
    } catch (e2) {}
  }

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
  const schulUntertitel = (profil?.schule || "music quiz kids").toLowerCase();
  const begruessung = profil
    ? `Hallo ${profil.vorname}! 🎹`
    : `Willkommen bei <span style="text-transform:lowercase;">music quiz kids</span>! 🎹`;

  const stufenMeta = Array.of(
    { nr: 1, titel: "Stufe 1 · Einsteiger-Kids", untertitel: "Gehör, Stammtöne, Klaviatur, Violinschlüssel (c'–g') & Rhythmus", farbe: "#e11d48", duellTitel: "🐎 Musik-Pferderennen gegen Blitz-Huf" },
    { nr: 2, titel: "Stufe 2 · Entdecker-Kids", untertitel: "Halbton & Ganzton, Kreuz (♯), Taktstrich-Mauer & Achtel (lo-li)", farbe: "#7c3aed", duellTitel: "🐸 Frosch-Hüpfen gegen Quak-Bot" },
    { nr: 3, titel: "Stufe 3 · Bass-, Dynamik- & Vorzeichen-Entdecker", untertitel: "Bassschlüssel, Dynamik, ♯ & ♭, punktierte Noten & 6/8-Takt", farbe: "#0d9488", duellTitel: "🐢 Schildkröten-Sprint gegen Turbo-Panzer" },
    { nr: 4, titel: "Stufe 4 · Tonleiter- & Intervall-Surfer", untertitel: "Artikulation, hoher Violinschlüssel (g’–g’’), Dur-Tonleitern, Intervalle & Sechzehntel", farbe: "#2563eb", duellTitel: "🐬 Delfin-Wellenreiten gegen Sonar-Bot" },
    { nr: 5, titel: "Stufe 5 · Adler-Gipfelflug", untertitel: "Akzente (>), Geheimagenten eis/his/ces/fes, Bassschlüssel (F–d’) & Off-Beats", farbe: "#6d28d9", duellTitel: "🦅 Adler-Gipfelflug gegen Sturm-Schwinge" },
    { nr: 6, titel: "Stufe 6 · Vorzeichen-Füchse", untertitel: "Grosse Intervalle (6–8), Quintenzirkel mit Kreuzen (♯) & Bes (♭), Moll-Parallelen & Synkopen", farbe: "#ea580c", duellTitel: "🦊 Fuchs-Fährtenjagd gegen Schlau-Bot" },
    { nr: 7, titel: "Stufe 7 · Drachen-Wolkenritt", untertitel: "Intervall-Feinbestimmung, Dreiklänge & Umkehrungen, E-/As-Dur, Achtel-Notation & Triolen", farbe: "#dc2626", duellTitel: "🐉 Drachen-Wolkenritt gegen Funken-Flug" },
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
      const kapBg = `linear-gradient(90deg, rgba(255,255,255,0.96) 46%, rgba(255,255,255,0.45) 68%, rgba(255,255,255,0.08) 100%), url('img/kapitel${kap.id}.jpg')`;
      return `
        <div class="chapter-card" style="border-top: 6px solid ${kap.farbe}; cursor:pointer; text-align:left; background-color:#ffffff; background-image:${kapBg}; background-size:cover; background-position:right center;"
             onclick="zeigeKapitel(${kap.id})">
          <div style="width:50%; max-width:50%;">
            <h3 style="margin-top:4px;">${kap.titel}</h3>
            <p>${kap.beschreibung}</p>
            <div class="chapter-progress" style="display:inline-block;">${erledigtAnzahl} / ${kap.spiele.length} Spiele gemeistert</div>
          </div>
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
                style="width:100%; min-height:150px; display:flex; justify-content:space-between; align-items:center; padding:28px 24px; background-color:${istFertig ? "#f0fdf4" : "#f8fafc"}; background-image:linear-gradient(90deg, rgba(255,255,255,0.96) 50%, rgba(255,255,255,0.5) 70%, rgba(255,255,255,0.05) 100%), url('img/stufe${st.nr}.jpg'); background-size:cover; background-position:right center; border:none; border-left:8px solid ${istFertig ? "#16a34a" : st.farbe}; cursor:pointer; text-align:left; gap:12px;">
          <div style="max-width:60%;">
            <div style="font-size:21px; font-weight:900; color:#0f172a;">${st.titel}</div>
            <div style="font-size:14px; color:#475569; margin-top:4px;">${st.untertitel}</div>
          </div>
          <div style="display:flex; align-items:center; gap:12px; flex-shrink:0; background:rgba(255,255,255,0.88); padding:6px 12px; border-radius:999px; box-shadow:0 2px 8px rgba(0,0,0,0.06);">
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
        ${schulUntertitel}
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
    fach: "Intervall-Feinbestimmung (reine, grosse & kleine Intervalle), Dur- & Moll-Dreiklängen samt Umkehrungen, E-Dur (4 ♯) & As-Dur (4 ♭) sowie Achtel-Gruppen & Triolen in Notation",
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
  const info = MSAM_DIPLOM_STUFEN[nr] || MSAM_DIPLOM_STUFEN[1];
  const datum = new Date().toLocaleDateString("de-CH", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  const istIPadOderIPhone =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const altesOverlay = document.getElementById("msam-diplom-overlay");
  if (altesOverlay) altesOverlay.remove();

  if (!document.getElementById("msam-diplom-print-style")) {
    const printStyle = document.createElement("style");
    printStyle.id = "msam-diplom-print-style";
    printStyle.textContent = `
      @media print {
        body > *:not(#msam-diplom-overlay) { display: none !important; }
        #msam-diplom-overlay {
          position: static !important;
          background: #ffffff !important;
          padding: 0 !important;
        }
        #msam-diplom-toolbar, #msam-ipad-hinweis { display: none !important; }
      }
    `;
    document.head.appendChild(printStyle);
  }

  const overlay = document.createElement("div");
  overlay.id = "msam-diplom-overlay";
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(15, 23, 42, 0.88);
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
  `;

  const aktionBtnText = istIPadOderIPhone
    ? "📤 Teilen / Drucken / Sichern"
    : "🖨️ Jetzt drucken / als PDF sichern";

  const ipadHinweis = istIPadOderIPhone
    ? `<div id="msam-ipad-hinweis" style="width:100%; max-width:900px; background:#fef3c7; color:#78350f; border:1.5px solid #f59e0b; border-radius:12px; padding:10px 14px; font-size:13px; margin-bottom:12px; text-align:center;">
        💡 <strong>iPad-Tipp:</strong> Tippe oben rechts im Browser auf <strong>Teilen (⬆️) → Drucken</strong> oder mache direkt einen Screenshot der Urkunde.
      </div>`
    : "";

  overlay.innerHTML = `
    <div id="msam-diplom-toolbar" style="width:100%; max-width:900px; display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;">
      <button type="button" id="btn-diplom-schliessen" class="btn-primary" style="background:#334155; font-size:16px; padding:12px 20px;">
        ← Zurück zur App
      </button>
      <button type="button" id="btn-diplom-drucken" class="btn-primary" style="background:${info.farbe}; font-size:16px; padding:12px 20px;">
        ${aktionBtnText}
      </button>
    </div>
    ${ipadHinweis}

    <div style="width:100%; max-width:900px; background:${info.bgUrkunde}; border:8px double ${info.farbe}; border-radius:24px; padding:36px 28px; text-align:center; color:#0f172a; box-shadow:0 16px 40px rgba(0,0,0,0.3);">
      <div style="font-size:15px; font-weight:800; color:#e11d48; letter-spacing:0.6px; margin-bottom:10px; text-transform:lowercase;">
        🎶 ${(ladeMsamProfil()?.schule || "music quiz kids").toLowerCase()} · music quiz kids
      </div>
      <div style="font-size:54px; margin:8px 0;">${info.emoji}</div>
      <h1 style="font-size:34px; font-weight:900; color:${info.farbe}; margin:6px 0 16px;">Offizielles Musik-Diplom</h1>
      <div style="font-size:17px; color:#475569;">Hiermit wird feierlich bestätigt, dass</div>
      <div style="font-size:32px; font-weight:900; color:#0f172a; margin:14px auto; padding:8px 24px; border-bottom:3px solid ${info.farbe}; display:inline-block;">
        ${name}
      </div>
      <div style="font-size:18px; line-height:1.6; color:#334155; max-width:660px; margin:14px auto 26px;">
        die <strong>${info.titel}</strong> in ${info.fach} erfolgreich gemeistert und dabei stolze
        <strong>${sterne} ⭐</strong> gesammelt hat!
      </div>
      <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:32px; padding-top:16px; border-top:1px solid ${info.linie}; font-size:14px; color:#64748b; gap:12px;">
        <div style="text-align:center; min-width:140px;">
          <div style="font-weight:700; color:#0f172a; margin-bottom:4px;">${datum}</div>
          <div style="border-top:1.5px solid #94a3b8; margin-bottom:6px;"></div>
          <div>Datum</div>
        </div>
        <div style="font-size:32px;">🌟</div>
        <div style="text-align:center; min-width:160px;">
          <div style="font-weight:700; color:#e11d48; margin-bottom:4px; text-transform:lowercase;">music quiz kids</div>
          <div style="border-top:1.5px solid #94a3b8; margin-bottom:6px;"></div>
          <div style="text-transform:lowercase;">${(ladeMsamProfil()?.schule || "music quiz kids").toLowerCase()}</div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("btn-diplom-schliessen").onclick = () => overlay.remove();

  document.getElementById("btn-diplom-drucken").onclick = async () => {
    if (istIPadOderIPhone) {
      if (navigator.share) {
        try {
          await navigator.share({
            title: `Musik-Diplom Stufe ${nr} – ${name}`,
            text: `🎉 ${name} hat bei music quiz kids die ${info.titel} mit ${sterne} ⭐ gemeistert!`
          });
          return;
        } catch (e) {}
      }
      alert("💡 Auf dem iPad: Tippe oben in der Chrome-Leiste auf das Teilen-Symbol (⬆️) und wähle «Drucken» oder «In Dateien sichern» – oder mache einen Screenshot der Urkunde.");
    } else {
      window.print();
    }
  };
}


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

  const diplomSchule = (profil?.schule || "music quiz kids").toLowerCase();

  if (fertigeStufen.length === 0) {
    return `
      <div class="card" style="margin-top:20px; text-align:center; border:2px dashed #cbd5e1; background:#f8fafc;">
        <div style="font-size:34px;">🎓</div>
        <h3 style="margin:6px 0;">Dein persönliches Musik-Diplom</h3>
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
          ${diplomSchule} · music quiz kids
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
  if (window._msamMemoryStand && Array.isArray(window._msamMemoryStand.erledigt)) {
    daten.erledigt = Array.from(new Set([...(daten.erledigt || []), ...window._msamMemoryStand.erledigt]));
  }


  let infoBoxHTML = "";
  if (kap.intro) {
    const punkteHTML = (kap.intro.punkte || [])
      .map((p) => `<li style="margin:6px 0; line-height:1.45;">${p}</li>`)
      .join("");
    infoBoxHTML = `
      <div class="card" style="text-align:left; border-top:6px solid ${kap.farbe}; margin-bottom:18px;">
        <div class="quiz-meta"><span>💡 Thema & Profi-Tipps</span><span>${kap.titel}</span></div>
        <p style="font-size:15px; color:#1e293b; margin:8px 0 12px;">${kap.intro.text}</p>
        <ul style="background:#f8fafc; border:1.5px solid ${kap.farbe}; border-radius:14px; padding:12px 16px 12px 32px; margin:0; color:#0f172a; font-size:14.5px;">
          ${punkteHTML}
        </ul>
      </div>`;
  }

  const erledigtAlles = Array.from(new Set([...(daten.erledigt || []), ...((window._msamMemoryStand && window._msamMemoryStand.erledigt) || [])]));
  const spieleHTML = kap.spiele.map((sp) => {
    const istFertig = erledigtAlles.includes(sp.id);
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
    ${infoBoxHTML}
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
  let stufeKomplett = false;

  KAPITEL_DATEN.forEach((k) => {
    if (k.spiele.some((s) => s.id === spielId)) {
      kapId = k.id;
      kapStufe = k.stufe;
      kapitelKomplett = k.spiele.every((s) => daten.erledigt.includes(s.id));
      const stufenKapitel = KAPITEL_DATEN.filter((x) => x.stufe === k.stufe);
      stufeKomplett = stufenKapitel.length > 0 && stufenKapitel.every((x) => x.spiele.every((s) => daten.erledigt.includes(s.id)));
    }
  });

  if (kapitelKomplett) {
    if (typeof starteFanfareUndKonfetti === "function") {
      starteFanfareUndKonfetti(true);
    } else if (typeof starteKapitelKonfetti === "function") {
      starteKapitelKonfetti();
    }
  }

  const profilDiplom = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const diplomName = (profilDiplom ? `${profilDiplom.vorname} ${profilDiplom.nachname || ""}`.trim() : "Klavier-Entdecker/in").replace(/'/g, "\\'").replace(/"/g, "&quot;");
  const diplomBtnHTML = stufeKomplett
    ? (kapStufe >= 3
        ? `<button class="btn-primary" style="background:#0d9488;" onclick="zeigeStufe${kapStufe}Diplom()">📜 Diplom Stufe ${kapStufe} öffnen!</button>`
        : `<button class="btn-primary" style="background:#0d9488;" onclick="druckeMsamDiplom('${diplomName}', ${daten.sterne}, ${kapStufe})">📜 Diplom Stufe ${kapStufe} öffnen!</button>`)
    : "";

  document.getElementById("main-content").innerHTML = `
    <div class="card" style="text-align:center; padding:34px;">
      <div style="font-size:56px; margin-bottom:8px;">${kapitelKomplett ? "🎉🏆🎉" : "🏆"}</div>
      <h2>${titel}</h2>
      <p class="quiz-hint" style="margin:10px 0 18px;">${text}</p>
      ${stufeKomplett ? `<div style="font-size:20px; font-weight:900; color:#2563eb; margin-bottom:8px;">🎓 Ganze Stufe ${kapStufe} gemeistert! 🎓</div>` : (kapitelKomplett ? `<div style="font-size:18px; font-weight:800; color:#16a34a; margin-bottom:10px;">🌟 Kapitel komplett geschafft! 🌟</div>` : "")}
      <div style="font-size:20px; font-weight:900; color:#d97706; margin-bottom:22px;">
        +${neu ? punkte : Math.round(punkte / 4)} ⭐ gesammelt!
      </div>

      <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        ${diplomBtnHTML}
        ${stufeKomplett ? `<button class="btn-primary" style="background:#7c3aed;" onclick="starteStufenDuell(${kapStufe})">⚔️ Freiwilliges Stufen-Duell!</button>` : ""}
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

const starteKap50Theorie = () => starteKap50Notenbild();
const starteKap50Hoeren = () => starteKap50Gehoer();
const starteKap50Tap1 = () => starteKap50LiveTap1();
const starteKap50Tap2 = () => starteKap50LiveTap2();
const starteKap50Finale = () => starteKap50Pruefung();

const bildPosStyle = document.createElement("style");
bildPosStyle.textContent = `
  .chapter-card,
  button[onclick^="toggleMsamStufe"] {
    background-position: right 47% !important;
  }
  button[onclick^="toggleMsamStufe"] {
    min-height: 200px !important;
    padding-top: 38px !important;
    padding-bottom: 38px !important;
  }
`;
document.head.appendChild(bildPosStyle);

// =========================================================
// SERVICE WORKER: Automatisch aktualisieren & alten Cache leeren
// =========================================================
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").then((reg) => {
    reg.update();
  }).catch(() => {});
}

window._msamPwaPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  window._msamPwaPrompt = e;
});

window.installiereMsamPwa = async function () {
  if (window._msamPwaPrompt) {
    window._msamPwaPrompt.prompt();
    await window._msamPwaPrompt.userChoice;
    window._msamPwaPrompt = null;
  } else if (/iphone|ipad|ipod/i.test(window.navigator.userAgent)) {
    alert("📲 So speicherst du music quiz kids auf deinem iPad/iPhone:\n\n1. Tippe im Safari-Browser auf das Teilen-Symbol (Viereck mit Pfeil nach oben ⬆️).\n2. Scrolle nach unten und tippe auf «Zum Home-Bildschirm».\n3. Tippe oben rechts auf «Hinzufügen».");
  } else {
    alert("📲 So installierst du music quiz kids in Chrome:\n\n• Am Computer: Klicke oben rechts in der Adressleiste auf das Installieren-Symbol (⬇️) oder auf die drei Punkte (⋮) → «Speichern und teilen» → «Seite als App installieren...».\n• Auf Android: Tippe oben rechts auf die drei Punkte (⋮) → «App installieren».");
  }
};

// =========================================================
// GLOBALER ZURÜCK-BUTTON IN ALLEN SPIELEN
// =========================================================
window._aktivesKapitelId = null;

const _origZeigeKapitel = zeigeKapitel;
zeigeKapitel = function (kapitelId) {
  window._aktivesKapitelId = kapitelId;
  _origZeigeKapitel(kapitelId);
};

function ergaenzeGlobalenSpielZurueckButton() {
  const main = document.getElementById("main-content");
  if (!main) return;

  const istStartOderUebersicht = main.querySelector(".hero-box") || main.querySelector(".chapters-grid") || (main.innerText || "").includes("gesammelt!");
  const hatSchonZurueck = main.querySelector("[data-global-zurueck]") ||
    Array.from(main.querySelectorAll("button")).some((b) => b.textContent.includes("← Zurück"));

  if (istStartOderUebersicht || hatSchonZurueck) return;
  if (!main.querySelector(".quiz-meta") && !main.querySelector(".card")) return;

  if (typeof appMusik !== "undefined") appMusik.stop();

  const leiste = document.createElement("div");
  leiste.setAttribute("data-global-zurueck", "1");
  leiste.style.cssText = "margin-bottom: 12px; text-align: left;";

  const zielKap = window._aktivesKapitelId;
  leiste.innerHTML = zielKap !== null
    ? `<button type="button" class="btn-ghost" onclick="zeigeKapitel(${zielKap})">← Zurück zum Kapitel</button>`
    : `<button type="button" class="btn-ghost" onclick="zeigeStartseite()">← Zurück zur Übersicht</button>`;

  main.insertBefore(leiste, main.firstChild);
}

const _zurueckObserver = new MutationObserver(() => {
  ergaenzeGlobalenSpielZurueckButton();
});
const _mainEl = document.getElementById("main-content");
if (_mainEl) {
  _zurueckObserver.observe(_mainEl, { childList: true });
}

// =========================================================
// IPAD-CHROME SVG-IMAGE FIX (ohne fetch & ohne kaputte URL)
// =========================================================
(function () {
  function fixSvgImages() {
    const main = document.getElementById("main-content");
    if (!main) return;
    main.querySelectorAll("svg image").forEach((img) => {
      if (img.dataset.iosFixed === "1") return;
      const href = img.getAttribute("href") || img.getAttribute("xlink:href") || "";
      if (!href || href.startsWith("data:")) return;
      img.setAttribute("href", href);
      img.setAttribute("xlink:href", href);
      img.dataset.iosFixed = "1";
    });
  }

  const start = () => {
    const main = document.getElementById("main-content");
    if (!main) return;
    fixSvgImages();
    new MutationObserver(fixSvgImages).observe(main, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();

// =========================================================
// GLOBALER TAP-MARGEN-HELFER (VOR & NACH DEM SCHLAG)
// =========================================================
window.msamPruefeTapMarge = function ({ stepIdx, totalSteps, runde, ziele, lastStepTime, stepMs, margeMs = 280 }) {
  const elapsed = performance.now() - lastStepTime;
  const prevIdx = (stepIdx + totalSteps - 1) % totalSteps;
  const prevRunde = stepIdx === 0 ? runde - 1 : runde;
  const nextIdx = (stepIdx + 1) % totalSteps;
  const nextRunde = stepIdx === totalSteps - 1 ? runde + 1 : runde;

  if (ziele.includes(stepIdx)) {
    return `${runde}-${stepIdx}`;
  }
  if (elapsed <= margeMs && ziele.includes(prevIdx) && prevRunde >= 1) {
    return `${prevRunde}-${prevIdx}`;
  }
  if (stepMs - elapsed <= margeMs && ziele.includes(nextIdx)) {
    return `${nextRunde}-${nextIdx}`;
  }
  return null;
};

