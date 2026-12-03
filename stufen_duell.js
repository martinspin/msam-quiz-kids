// =========================================================
// STUFEN-DUELLE GEGEN DEN COMPUTER (ALLE 8 STUFEN)
// =========================================================

let duellTimer = null;

function stoppeDuellTimer() {
  if (duellTimer) {
    clearInterval(duellTimer);
    duellTimer = null;
  }
}

const STUFEN_DUELL_CONFIG = Array.of(
  { stufe: 1, titel: "🐎 Stufe 1: Musik-Pferderennen gegen Blitz-Huf", gegner: "Blitz-Huf", spielerIcon: "🐎", gegnerIcon: "🦄", farbe: "#16a34a", bg: "linear-gradient(180deg, #dcfce7 0%, #bbf7d0 100%)" },
  { stufe: 2, titel: "🐸 Stufe 2: Frosch-Hüpfen gegen Quak-Bot", gegner: "Quak-Bot", spielerIcon: "🐸", gegnerIcon: "🤖", farbe: "#0284c7", bg: "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%)" },
  { stufe: 3, titel: "🐢 Stufe 3: Schildkröten-Sprint gegen Turbo-Panzer", gegner: "Turbo-Panzer", spielerIcon: "🐢", gegnerIcon: "🦾", farbe: "#0d9488", bg: "linear-gradient(180deg, #ccfbf1 0%, #99f6e4 100%)" },
  { stufe: 4, titel: "🐬 Stufe 4: Delfin-Wellenreiten gegen Sonar-Bot", gegner: "Sonar-Bot", spielerIcon: "🐬", gegnerIcon: "🛸", farbe: "#2563eb", bg: "linear-gradient(180deg, #dbeafe 0%, #bfdbfe 100%)" },
  { stufe: 5, titel: "🦅 Stufe 5: Adler-Gipfelflug gegen Sturm-Schwinge", gegner: "Sturm-Schwinge", spielerIcon: "🦅", gegnerIcon: "⚡", farbe: "#7c3aed", bg: "linear-gradient(180deg, #ede9fe 0%, #ddd6fe 100%)" },
  { stufe: 6, titel: "🦊 Stufe 6: Fuchs-Fährtenjagd gegen Schlau-Bot", gegner: "Schlau-Bot", spielerIcon: "🦊", gegnerIcon: "🧠", farbe: "#ea580c", bg: "linear-gradient(180deg, #ffedd5 0%, #fed7aa 100%)" },
  { stufe: 7, titel: "🐉 Stufe 7: Drachen-Wolkenritt gegen Funken-Flug", gegner: "Funken-Flug", spielerIcon: "🐉", gegnerIcon: "🔥", farbe: "#dc2626", bg: "linear-gradient(180deg, #fee2e2 0%, #fecaca 100%)" },
  { stufe: 8, titel: "🦁 Stufe 8: Meister-Löwen-Finale gegen Maestro-Bot", gegner: "Maestro-Bot", spielerIcon: "🦁", gegnerIcon: "👑", farbe: "#d97706", bg: "linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)" }
);

function starteStufenDuell(stufenNummer) {
  stoppeDuellTimer();
  const nr = Math.min(8, Math.max(1, Number(stufenNummer) || 1));
  starteRundenDuell(nr);
}
function starteRundenDuell(stufeNr) {
  const cfg = STUFEN_DUELL_CONFIG.find((c) => c.stufe === stufeNr) || STUFEN_DUELL_CONFIG.at(0);

  const fragenBasis = Array.of(
    // --- STUFE 1 ---
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt HÖHER?", midi1: 60, midi2: 72, antworten: Array.of("1. Ton", "2. Ton"), richtig: 1 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt TIEFER?", midi1: 74, midi2: 62, antworten: Array.of("1. Ton", "2. Ton"), richtig: 1 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt HÖHER?", midi1: 69, midi2: 60, antworten: Array.of("1. Ton", "2. Ton"), richtig: 0 },
    { minStufe: 1, typ: "ton", frage: "Welcher Ton klingt TIEFER?", midi1: 64, midi2: 76, antworten: Array.of("1. Ton", "2. Ton"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegen auf dem Klavier die TIEFEN Töne?", antworten: Array.of("Links auf der Tastatur", "Rechts auf der Tastatur"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegen auf dem Klavier die HOHEN Töne?", antworten: Array.of("Links auf der Tastatur", "Rechts auf der Tastatur"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele schwarze Tasten hat die KLEINE Gruppe?", antworten: Array.of("2 schwarze Tasten", "3 schwarze Tasten"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele schwarze Tasten hat die GROSSE Gruppe?", antworten: Array.of("2 schwarze Tasten", "3 schwarze Tasten"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt LINKS vor den 2 schwarzen Tasten?", antworten: Array.of("Das C", "Das F"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt LINKS vor den 3 schwarzen Tasten?", antworten: Array.of("Das C", "Das F"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie heisst der Stammton direkt nach dem G?", antworten: Array.of("H", "A"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Notenlinien hat ein Notensystem?", antworten: Array.of("4 Linien", "5 Linien"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wo liegt das eingestrichene c' im Violinschlüssel?", antworten: Array.of("Auf einer eigenen Hilfslinie unter dem System", "Auf der obersten Linie"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Welcher Ton liegt auf der 2. Notenlinie (wo der Violinschlüssel startet)?", antworten: Array.of("Das g'", "Das e'"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Ganze Note?", antworten: Array.of("2 Schläge", "4 Schläge"), richtig: 1 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Halbe Note?", antworten: Array.of("2 Schläge", "1 Schlag"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine Viertelnote?", antworten: Array.of("1 Schlag", "4 Schläge"), richtig: 0 },
    { minStufe: 1, typ: "wissen", frage: "Wie viele Schläge dauert eine punktierte Halbe Note (kau-gum-mi)?", antworten: Array.of("3 Schläge", "2 Schläge"), richtig: 0 },

    // --- STUFE 2 ---
    { minStufe: 2, typ: "ton", frage: "Höre genau hin: Ist das ein HALBTON- oder ein GANZTON-Schritt?", midi1: 60, midi2: 61, antworten: Array.of("Halbtonschritt (ganz eng)", "Ganztonschritt"), richtig: 0 },
    { minStufe: 2, typ: "ton", frage: "Höre genau hin: Ist das ein HALBTON- oder ein GANZTON-Schritt?", midi1: 60, midi2: 62, antworten: Array.of("Halbtonschritt", "Ganztonschritt (1 Taste übersprungen)"), richtig: 1 },
    { minStufe: 2, typ: "wissen", frage: "Was ist der KLEINSTE Tonschritt auf dem Klavier (direkt zur Nachbartaste)?", antworten: Array.of("Ein Halbtonschritt", "Ein Ganztonschritt"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Aus wie vielen Halbtonschritten besteht ein Ganztonschritt?", antworten: Array.of("Aus 2 Halbtonschritten", "Aus 3 Halbtonschritten"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Zwischen welchen weissen Tasten liegt KEINE schwarze Taste (natürlicher Halbton)?", antworten: Array.of("Zwischen E–F und H–C", "Zwischen C–D und G–A"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Welche Zauber-Endung hängt ein Kreuz (♯) an den Tonnamen an?", antworten: Array.of("Die Endung -is (z. B. Fis)", "Die Endung -es (z. B. Fes)"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie heisst der Ton, wenn vor einem C ein Kreuz (♯) steht?", antworten: Array.of("Cis", "Dis"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie heisst der Ton, wenn vor einem F ein Kreuz (♯) steht?", antworten: Array.of("Fis", "Gis"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "In welche Richtung schiebt ein Kreuz (♯) den Ton auf dem Klavier?", antworten: Array.of("Einen Halbton nach rechts (höher)", "Einen Halbton nach links (tiefer)"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Welche schwarze Taste liegt direkt rechts neben dem a'?", antworten: Array.of("ais'", "gis'"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie lange gilt ein Versetzungszeichen (♯) vor einer Note?", antworten: Array.of("Bis zum nächsten Taktstrich (1 Takt lang)", "Für das ganze Musikstück"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Was stoppt die Wirkung eines Kreuzes (♯) im Notensystem?", antworten: Array.of("Die Taktstrich-Mauer", "Der Violinschlüssel"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie viele Achtelnoten (lo-li) passen zusammen in einen Viertelschlag?", antworten: Array.of("2 Achtelnoten", "4 Achtelnoten"), richtig: 0 },
    { minStufe: 2, typ: "wissen", frage: "Wie sprechen wir zwei verbundene Achtelnoten in unserer Rhythmus-Sprache?", antworten: Array.of("lo-li", "bon-bon"), richtig: 0 },
    // --- STUFE 3 ---
    { minStufe: 3, typ: "wissen", frage: "Auf welcher Notenlinie liegt das f im Bassschlüssel (zwischen den zwei Punkten)?", antworten: Array.of("Auf der 4. Notenlinie", "Auf der 2. Notenlinie"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie lautet der Bass-Schneemann von den Beinen bis zum Hut?", antworten: Array.of("f – a – c’ – d’", "g – h – d’ – f’"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Welche Note sitzt im Bassschlüssel als Schneemann-Hut ganz oben auf der Hilfslinie?", antworten: Array.of("d’", "f"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Was bedeutet das Dynamik-Zeichen «p» (piano)?", antworten: Array.of("leise spielen", "sehr laut spielen"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Was bedeutet «forte» (f) in der Musik?", antworten: Array.of("laut und kräftig", "ganz leise"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Was zeigt die Dynamik-Gabel «crescendo» (<) an?", antworten: Array.of("immer lauter werden", "immer leiser werden"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Was zeigt die Dynamik-Gabel «decrescendo» (>) an?", antworten: Array.of("immer leiser werden", "immer lauter werden"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "In welche Richtung schiebt ein Be (♭) den Ton auf dem Klavier?", antworten: Array.of("Einen Halbton nach links (tiefer)", "Einen Halbton nach rechts (höher)"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie heisst der Ton H mit einem ♭ davor?", antworten: Array.of("B", "Hes"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie schreibt man den Ton A mit einem ♭ davor?", antworten: Array.of("As", "Aes"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie heisst E mit einem ♭ davor?", antworten: Array.of("Es", "Ees"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie viele Schläge dauert eine punktierte Viertelnote (da-a-li)?", antworten: Array.of("1½ Schläge", "3 Schläge"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie sprechen wir die punktierte Viertelnote zusammen mit einer Achtel («da-a-li …»)?", antworten: Array.of("da-a-li sch", "scho-ko-la"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie sprechen wir 3 Achtelnoten im 3/8-Takt?", antworten: Array.of("scho-ko-la", "bon-bon"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Wie viele Achtelschläge hat ein ganzer 6/8-Takt («scho-ko-la ko-ko-na»)?", antworten: Array.of("6 Achtelschläge", "4 Achtelschläge"), richtig: 0 },
    { minStufe: 3, typ: "wissen", frage: "Relatives Lesen: Startnote ist f. Zwei Schritte höher (Linie zu Linie) liegt …?", antworten: Array.of("a", "g"), richtig: 0 },

    // --- STUFE 4 (Kapitel 19–24) ---
    { minStufe: 4, typ: "wissen", frage: "Wie spielst du Noten mit einem Punkt direkt über oder unter dem Kopf (staccato)?", antworten: Array.of("Kurz und leicht abgesetzt", "Weich und lückenlos gebunden"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Was verlangt ein großer Bindebogen (legato) über oder unter verschiedenen Tönen?", antworten: Array.of("Kurz abstoßen", "Weich und lückenlos gebunden spielen"), richtig: 1 },
    { minStufe: 4, typ: "wissen", frage: "Was bedeutet ein kleiner Querstrich (tenuto) über oder unter dem Notenkopf?", antworten: Array.of("Jeden Ton voll und breit aushalten", "Ganz kurz antippen"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Welcher hohe Ton liegt im Violinschlüssel direkt ÜBER der obersten (5.) Notenlinie?", antworten: Array.of("g'' (g2)", "e'' (e2)"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Welcher hohe Ton sitzt im Violinschlüssel direkt AUF der obersten (5.) Notenlinie?", antworten: Array.of("d'' (d2)", "f'' (f2)"), richtig: 1 },
    { minStufe: 4, typ: "wissen", frage: "Zwischen welchen Stufen liegen in JEDER Dur-Tonleiter die Halbtonschritte?", antworten: Array.of("Zwischen 3–4 und 7–8", "Zwischen 2–3 und 6–7"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Welches Vorzeichen steht direkt am Anfang der G-Dur-Tonleiter?", antworten: Array.of("1 Kreuz (♯) für fis", "1 Be (♭) für b"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Welche drei Töne bilden den C-Dur-Dreiklang (Stufen 1 – 3 – 5)?", antworten: Array.of("c' – e' – g'", "c' – f' – a'"), richtig: 0 },
    { minStufe: 4, typ: "ton", frage: "Hör genau hin! Welches enge Intervall (2 Nachbartöne) erklingt hier?", midi1: 60, midi2: 62, antworten: Array.of("Sekunde (2. Ton)", "Quinte (5. Ton)"), richtig: 0 },
    { minStufe: 4, typ: "ton", frage: "Hör genau hin! Welches harmonische Intervall (Linie zu Linie, 3. Ton) erklingt hier?", midi1: 60, midi2: 64, antworten: Array.of("Terz (3. Ton)", "Oktave (8. Ton)"), richtig: 0 },
    { minStufe: 4, typ: "ton", frage: "Hör genau hin! Welches offene Intervall (5 Stammtöne: c' bis g') sendet das Sonar?", midi1: 60, midi2: 67, antworten: Array.of("Quarte (4. Ton)", "Quinte (5. Ton)"), richtig: 1 },
    { minStufe: 4, typ: "ton", frage: "Beide Töne heißen c – einer tief, einer hoch! Wie heißt dieser 8-Ton-Sprung?", midi1: 60, midi2: 72, antworten: Array.of("Oktave (8. Ton)", "Prime (1. Ton)"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Woran erkennst du 4 Sechzehntelnoten («Scho-ko-la-de») sofort im Notenbild?", antworten: Array.of("An zwei Querbalken oben", "An einem Querbalken oben"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Welches Süßigkeiten-Wort steht für «kurz – kurz – lang» (2 Sechzehntel + 1 Achtel)?", antworten: Array.of("Mar-zi-pan", "Nuss-gip-fel"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Was ergeben der Auftakt am Anfang und der Schlusstakt am Ende immer zusammen?", antworten: Array.of("Genau einen vollständigen Takt", "Zwei vollständige Takte"), richtig: 0 },
    { minStufe: 4, typ: "wissen", frage: "Ein 4/4-Lied startet mit einem Auftakt von 1 Schlag. Wie viele Schläge hat der Schlusstakt?", antworten: Array.of("3 Schläge (1 + 3 = 4)", "4 Schläge"), richtig: 0 },

    // --- STUFE 5 (Kapitel 25–31) ---
    { minStufe: 5, typ: "wissen", frage: "Was bedeutet ein Akzent-Zeichen (>) über oder unter einer Note?", antworten: Array.of("Den Ton ganz leise flüstern", "Diesen einen Ton kräftig betonen"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Welcher weisse Tarn-Partner steckt hinter dem Geheimagenten «eis»?", antworten: Array.of("Der Ton F", "Der Ton E"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Welcher weisse Tarn-Partner steckt hinter dem Geheimagenten «his»?", antworten: Array.of("Der Ton H", "Der Ton C"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Welcher weisse Tarn-Partner steckt hinter dem Geheimagenten «ces»?", antworten: Array.of("Der Ton H", "Der Ton C"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Welcher weisse Tarn-Partner steckt hinter dem Geheimagenten «fes»?", antworten: Array.of("Der Ton F", "Der Ton E"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Welches Generalvorzeichen steht am Anfang der F-Dur-Tonleiter?", antworten: Array.of("1 Be (♭) für b", "1 Kreuz (♯) für fis"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Welches Generalvorzeichen steht am Anfang der G-Dur-Tonleiter?", antworten: Array.of("1 Be (♭) für b", "1 Kreuz (♯) für fis"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Wie heisst der Merkspruch für die 5 Linien im Bassschlüssel (von unten nach oben)?", antworten: Array.of("Gustav Hat Den Frack An", "Alle Clowns Essen Gemüse"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Wie heisst der Merkspruch für die 4 Zwischenräume im Bassschlüssel (von unten nach oben)?", antworten: Array.of("Gustav Hat Den Frack An", "Alle Clowns Essen Gemüse"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Welche tiefe Bass-Note hängt ganz unter der untersten Linie?", antworten: Array.of("Das grosse G", "Das grosse F"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Welche hohe Bass-Note sitzt oben auf der Hilfslinie (Schloss-C)?", antworten: Array.of("Das eingestrichene c’", "Das kleine c"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Wie zählt man 8 Achtel im 4/4-Takt richtig?", antworten: Array.of("1 2 3 4 5 6 7 8", "1 + 2 + 3 + 4 +"), richtig: 1 },
    { minStufe: 5, typ: "wissen", frage: "Auf welchen Zählzeiten klatscht man den Pop- & Rock-Back-Beat?", antworten: Array.of("Auf 2 und 4", "Auf 1 und 3"), richtig: 0 },
    { minStufe: 5, typ: "wissen", frage: "Wo liegt der typische Reggae-Off-Beat im 4/4-Takt?", antworten: Array.of("Immer auf der 1", "Immer auf dem «+» dazwischen"), richtig: 1 },
    { minStufe: 5, typ: "ton", frage: "Hör genau hin: Welcher Ton hat den lauten Donner-Akzent (>)?", midi1: 64, midi2: 72, antworten: Array.of("1. Ton", "2. Ton"), richtig: 1 },
    { minStufe: 5, typ: "ton", frage: "Hör genau hin: Welches Intervall erklingt hier vom Schloss-C aus?", midi1: 60, midi2: 67, antworten: Array.of("Quinte (c’–g’)", "Sekunde (c’–d’)"), richtig: 0 },
    // --- STUFE 6 (Kapitel 32–38) ---
    { minStufe: 6, typ: "wissen", frage: "Wie lautet der Merkspruch für die Kreuz-Tonarten (1 ♯ bis 6 ♯)?", antworten: Array.of("Geh Du Alter Esel Hole Fische", "Frida, Berta, Esther assen Dessert gestern"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Wie lautet der Merkspruch für die Be-Tonarten (1 ♭ bis 6 ♭)?", antworten: Array.of("Geh Du Alter Esel Hole Fische", "Frida, Berta, Esther assen Dessert gestern"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Wo stehen die Tonart-Vorzeichen am Anfang eines Musikstücks?", antworten: Array.of("Direkt nach dem Violinschlüssel", "Ganz am Schluss des Stücks"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Welche 2 Vorzeichen stehen bei D-Dur («Geh Du» = 2 ♯) nach dem Violinschlüssel?", antworten: Array.of("fis und cis", "b und es"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Welche 3 Vorzeichen stehen bei A-Dur («Geh Du Alter» = 3 ♯) nach dem Violinschlüssel?", antworten: Array.of("cis, gis, dis", "fis, cis, gis"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Welche 2 Vorzeichen stehen bei B-Dur («Frida, Berta» = 2 ♭) nach dem Violinschlüssel?", antworten: Array.of("b und es", "es und as"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Welche Tonart hat genau 3 Vorzeichen («Frida, Berta, Esther» = b, es, as)?", antworten: Array.of("B-Dur", "Es-Dur"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Leitton-Regel bei Kreuzen: Welcher Ton (7. Ton) kommt bei D-Dur als neues Kreuz dazu?", antworten: Array.of("cis (1 Halbton unter d)", "gis"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Gleitton-Regel bei Bes: Welcher Ton (4. Ton) kommt bei Es-Dur als neues Be dazu?", antworten: Array.of("des", "as (4. Ton von Es)"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Welche Tonart steht ganz oben auf 12 Uhr im Quintenzirkel (0 Vorzeichen)?", antworten: Array.of("C-Dur", "G-Dur"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Auf welcher Seite des Quintenzirkels liegen die Kreuz-Tonarten (♯: G, D, A...)?", antworten: Array.of("Links (gegen den Uhrzeigersinn)", "Rechts (im Uhrzeigersinn)"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Wie viele Halbtonschritte gehst du vom Dur-Grundton abwärts zur parallelen Moll-Tonart?", antworten: Array.of("3 Halbtonschritte (gleiche Vorzeichen!)", "2 Halbtonschritte"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Wie heisst die parallele Moll-Tonart von C-Dur (beide haben 0 Vorzeichen)?", antworten: Array.of("e-Moll", "a-Moll"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Welche Moll-Tonart hat wie G-Dur genau 1 Kreuz (fis)?", antworten: Array.of("e-Moll", "d-Moll"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Welche Moll-Tonart hat wie F-Dur genau 1 Be (b)?", antworten: Array.of("g-Moll", "d-Moll"), richtig: 1 },
    { minStufe: 6, typ: "wissen", frage: "Welche Achtel-Aufteilung ergibt genau einen vollen 4/4-Takt (8 Achtel)?", antworten: Array.of("3 + 3 + 2 (= 8)", "3 + 2 + 2 (= 7)"), richtig: 0 },
    { minStufe: 6, typ: "wissen", frage: "Welche Zahl fehlt im 4/4-Achtel-Groove «1 + 2 + 2 + ? = 8»?", antworten: Array.of("2", "3"), richtig: 1 },
    // --- STUFE 7 (Kapitel 39–45) ---
    { minStufe: 7, typ: "wissen", frage: "Wie viele Halbtonschritte hat eine kleine Terz (z. B. C – Es)?", antworten: Array.of("3 Halbtonschritte", "4 Halbtonschritte"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Wie viele Halbtonschritte hat eine grosse Terz (z. B. C – E)?", antworten: Array.of("3 Halbtonschritte", "4 Halbtonschritte"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Wie viele Halbtonschritte hat eine reine Quarte (z. B. C – F)?", antworten: Array.of("5 Halbtonschritte", "7 Halbtonschritte"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Wie viele Halbtonschritte hat eine reine Quinte (z. B. C – G)?", antworten: Array.of("6 Halbtonschritte", "7 Halbtonschritte"), richtig: 1 },
    { minStufe: 7, typ: "ton", frage: "Hör genau hin: Klingt hier eine strahlende grosse Terz (4 HT) oder eine sanfte kleine Terz (3 HT)?", midi1: 60, midi2: 63, antworten: Array.of("Kleine Terz (3 HT)", "Grosse Terz (4 HT)"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Aus welchen Terzen besteht ein Dur-Dreiklang von unten nach oben?", antworten: Array.of("Grosse Terz + kleine Terz (4 + 3 HT)", "Kleine Terz + grosse Terz (3 + 4 HT)"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Aus welchen Terzen besteht ein Moll-Dreiklang von unten nach oben?", antworten: Array.of("Grosse Terz + kleine Terz (4 + 3 HT)", "Kleine Terz + grosse Terz (3 + 4 HT)"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Welcher Akkordton liegt bei der 1. Umkehrung (Sextakkord) ganz unten im Bass?", antworten: Array.of("Die Terz", "Die Quinte"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Welcher Akkordton liegt bei der 2. Umkehrung (Quartsextakkord) ganz unten im Bass?", antworten: Array.of("Die Terz", "Die Quinte"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Welche Dur-Tonart hat genau 4 Kreuze (fis, cis, gis, dis)?", antworten: Array.of("E-Dur", "H-Dur"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Welche Dur-Tonart hat genau 4 Bes (b, es, as, des)?", antworten: Array.of("Des-Dur", "As-Dur"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Welche zwei enharmonisch gleichen Tonarten treffen sich unten auf 6 Uhr (6 ♯ = 6 ♭)?", antworten: Array.of("Fis-Dur und Ges-Dur", "E-Dur und As-Dur"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Welche Moll-Tonart ist die Parallele zu E-Dur (ebenfalls 4 Kreuze)?", antworten: Array.of("fis-Moll", "cis-Moll"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Wie viele Achtel stecken insgesamt in der Gruppe «3 + 3 + 2»?", antworten: Array.of("8 Achtel (1 voller 4/4-Takt)", "6 Achtel"), richtig: 0 },
    { minStufe: 7, typ: "wissen", frage: "Wie viele gleichmässige Töne passen bei einer Achtel-Triole (Tri-o-le) auf EINEN Schlag?", antworten: Array.of("2 Töne (lo-li)", "3 Töne (Tri-o-le)"), richtig: 1 },
    { minStufe: 7, typ: "wissen", frage: "Welche kleine Zahl steht bei einer Triole immer über oder unter der 3er-Gruppe?", antworten: Array.of("Eine 3", "Eine 4"), richtig: 0 },
    // --- STUFE 8 (Kapitel 46–51) ---
    { minStufe: 8, typ: "wissen", frage: "Welche Stufen bilden die klassische Hauptkadenz?", antworten: Array.of("I – IV – V – I (Tonika, Subdominante, Dominante, Tonika)", "I – II – III – I"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Wie heisst die IV. Stufe in der Kadenz?", antworten: Array.of("Dominante", "Subdominante"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Wie heisst die V. Stufe in der Kadenz?", antworten: Array.of("Dominante", "Subdominante"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Aus wie vielen Tönen besteht der Dominantseptakkord (V7)?", antworten: Array.of("3 Töne", "4 Töne"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Wohin löst sich der Leitton im Dominantseptakkord (V7) auf?", antworten: Array.of("Einen Halbton aufwärts zum Grundton der Tonika", "Einen Ganzton abwärts"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Wohin löst sich die Septime im Dominantseptakkord (V7) auf?", antworten: Array.of("Eine Quinte aufwärts", "Einen Halbton abwärts zur Terz der Tonika"), richtig: 1 },
    { minStufe: 8, typ: "ton", frage: "Hör genau hin: Klingt hier ein reiner Dur-Dreiklang oder ein spannender V7-Akkord?", midi1: 60, midi2: 67, antworten: Array.of("Reiner Klang ohne Septime", "Dominantseptakkord"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Was ist der kleinste sinnvolle musikalische Baustein?", antworten: Array.of("Ein Motiv", "Ein Rondo"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Welches Schema beschreibt die Rondo-Form?", antworten: Array.of("A – B – C – D", "A – B – A – C – A"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Welches Tempo ist am schnellsten?", antworten: Array.of("Presto", "Adagio"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Was bedeutet «Da Capo al Fine» (D.C. al Fine)?", antworten: Array.of("Sofort aufhören", "Zurück zum Anfang und bis «Fine» spielen"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Was verlangt eine Fermate (𝄐) über einer Note?", antworten: Array.of("Die Note nach Gefühl länger aushalten", "Die Note ganz kurz staccato spielen"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Wo liegen beim Off-Beat die betonten Schläge?", antworten: Array.of("Auf 1 und 3", "Auf den unbetonten «und»-Zeiten"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Wodurch entsteht eine Synkope?", antworten: Array.of("Durch einen vorgezogenen Schwerpunkt auf unbetonter Zeit, der über den nächsten Schlag hält", "Durch ein langsames Tempo"), richtig: 0 },
    { minStufe: 8, typ: "wissen", frage: "Wie viele gleichmässige Schläge passen bei einer Triole (3) auf eine Viertelzeit?", antworten: Array.of("2 Schläge", "3 Schläge («Tri-o-le»)"), richtig: 1 },
    { minStufe: 8, typ: "wissen", frage: "Was bedeutet «cantabile»?", antworten: Array.of("Gesanglich und melodiös", "Abgehackt und trocken"), richtig: 0 }

  );
  const passendeFragen = fragenBasis.filter((f) => f.minStufe === stufeNr);
  const anzahlFragen = 10;
  const fragen = passendeFragen.slice().sort(() => Math.random() - 0.5).slice(0, anzahlFragen);
  let runde = 0;
  let spielerPunkte = 0;
  let botPunkte = 0;
  let sperre = false;

  function spieleTonPaar(m1, m2) {
    if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") {
      klavierAudio.spieleMidi(m1);
      setTimeout(() => klavierAudio.spieleMidi(m2), 550);
    }
  }

  function zeichneRunde(feedback = "", feedbackFarbe = "#475569") {
    const f = fragen[runde];
    const spielerProzent = Math.min(90, Math.round((spielerPunkte / anzahlFragen) * 82) + 6);
    const botProzent = Math.min(90, Math.round((botPunkte / anzahlFragen) * 82) + 6);

    document.getElementById("main-content").innerHTML = `
      <div class="card" style="text-align:center;">
        <div class="quiz-meta"><span>${cfg.titel}</span><span>Runde ${runde + 1} / ${anzahlFragen}</span></div>

        <div style="background:${cfg.bg}; border:2.5px solid ${cfg.farbe}; border-radius:18px; padding:16px 18px; margin:12px 0 18px;">
          <div style="display:flex; justify-content:space-between; font-weight:900; font-size:17px; margin-bottom:8px; color:#1e293b;">
            <span>${cfg.spielerIcon} Du: ${spielerPunkte}</span>
            <span>${cfg.gegnerIcon} ${cfg.gegner}: ${botPunkte}</span>
          </div>

          <div style="position:relative; height:52px; background:rgba(255,255,255,0.8); border-radius:14px; border:2px dashed ${cfg.farbe}; margin-bottom:10px; overflow:visible;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${spielerProzent}%; background:${cfg.farbe}; opacity:0.24; border-radius:12px; transition:width 0.4s;"></div>
            <span style="position:absolute; left:${spielerProzent}%; top:50%; transform:translate(-50%,-50%) scaleX(-1); font-size:40px; line-height:1; transition:left 0.4s;">${cfg.spielerIcon}</span>
            <span style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:34px;">🏁</span>
          </div>

          <div style="position:relative; height:52px; background:rgba(255,255,255,0.8); border-radius:14px; border:2px dashed #94a3b8; overflow:visible;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:${botProzent}%; background:#64748b; opacity:0.24; border-radius:12px; transition:width 0.4s;"></div>
            <span style="position:absolute; left:${botProzent}%; top:50%; transform:translate(-50%,-50%) scaleX(-1); font-size:40px; line-height:1; transition:left 0.4s;">${cfg.gegnerIcon}</span>
            <span style="position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:34px;">🏁</span>
          </div>
        </div>

        <h2 style="margin-bottom:8px;">${f.frage}</h2>
        ${f.typ === "ton" ? `<button type="button" id="duell-hoer-btn" class="btn-ghost" style="margin:8px auto 12px; font-size:17px; padding:10px 20px;">🔊 Töne anhören</button>` : ""}
        <p class="quiz-hint" style="font-weight:700; color:${feedbackFarbe}; min-height:24px;">${feedback || "Tippe schnell auf die richtige Antwort!"}</p>

        <div class="answer-grid" style="grid-template-columns:1fr 1fr; margin-top:14px;">
          ${f.antworten.map((ant, i) => `<button type="button" class="answer-btn duell-ant-btn" data-idx="${i}" style="font-size:18px; padding:16px;">${ant}</button>`).join("")}
        </div>
      </div>`;

    if (f.typ === "ton") {
      spieleTonPaar(f.midi1, f.midi2);
      const hoerBtn = document.getElementById("duell-hoer-btn");
      if (hoerBtn) hoerBtn.onclick = () => spieleTonPaar(f.midi1, f.midi2);
    }

    document.querySelectorAll(".duell-ant-btn").forEach((btn) => {
      btn.onclick = () => {
        if (sperre) return;
        sperre = true;
        const wahl = Number(btn.getAttribute("data-idx"));
        const kindRichtig = wahl === f.richtig;
        const botRichtig = Math.random() < 0.75;
        if (kindRichtig) { spielerPunkte++; if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") klavierAudio.spieleMidi(72); }
        else if (typeof klavierAudio !== "undefined" && typeof klavierAudio.spieleMidi === "function") klavierAudio.spieleMidi(48);
        if (botRichtig) botPunkte++;
        const gesamtFeedback = `${kindRichtig ? "✅ Du: Richtig!" : `❌ Du: Leider falsch (richtig wäre: ${f.antworten.at(f.richtig)})`}  •  ${botRichtig ? `${cfg.gegner}: auch richtig` : `${cfg.gegner}: daneben getippt!`}`;
        runde++;
        if (runde >= anzahlFragen) setTimeout(() => beendeRundenDuell(), 900);
        else setTimeout(() => { sperre = false; zeichneRunde(gesamtFeedback, kindRichtig ? "#16a34a" : "#dc2626"); }, 900);
      };
    });
  }
  function beendeRundenDuell() {
    const gewonnen = spielerPunkte > botPunkte;
    const unentschieden = spielerPunkte === botPunkte;
    if (gewonnen || unentschieden) {
      try { const a = new Audio("sounds/fanfare.mp3"); a.volume = 0.85; a.play().catch(() => {}); } catch (e) {}
      if (typeof starteKapitelKonfetti === "function") starteKapitelKonfetti();
      const daten = ladeFortschritt();
      daten.sterne += 15;
      speichereFortschritt(daten);
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:34px;">
          <div style="font-size:60px; margin-bottom:10px;">🏆${cfg.spielerIcon}🎉</div>
          <h2>${gewonnen ? `SIEG IN STUFE ${stufeNr}!` : "UNENTSCHIEDEN – DU GEWINNST!"}</h2>
          <p class="quiz-hint" style="margin:10px 0 18px;">${gewonnen ? `Stark gemacht! Du hast ${spielerPunkte} zu ${botPunkte} gegen ${cfg.gegner} gewonnen!` : `Spannendes Kopf-an-Kopf-Rennen (${spielerPunkte} zu ${botPunkte}) – der Bonus gehört dir!`}</p>
          <div style="font-size:22px; font-weight:900; color:#d97706; margin-bottom:22px;">+15 Bonus-⭐ gewonnen!</div>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            ${stufeNr === 3 ? `<button class="btn-primary" style="background:#0d9488;" onclick="zeigeStufe3Diplom()">📜 Diplom Stufe 3 öffnen!</button>` : ""}
            ${stufeNr === 4 ? `<button class="btn-primary" style="background:#2563eb;" onclick="zeigeStufe4Diplom()">📜 Diplom Stufe 4 öffnen!</button>` : ""}
            ${stufeNr === 5 ? `<button class="btn-primary" style="background:#7c3aed;" onclick="zeigeStufe5Diplom()">📜 Diplom Stufe 5 öffnen!</button>` : ""}
            ${stufeNr === 6 ? `<button class="btn-primary" style="background:#ea580c;" onclick="zeigeStufe6Diplom()">📜 Diplom Stufe 6 öffnen!</button>` : ""}
            ${stufeNr === 7 ? `<button class="btn-primary" style="background:#dc2626;" onclick="zeigeStufe7Diplom()">📜 Diplom Stufe 7 öffnen!</button>` : ""}
            ${stufeNr === 8 ? `<button class="btn-primary" style="background:#d97706;" onclick="zeigeStufe8Diplom()">📜 Diplom Stufe 8 öffnen!</button>` : ""}

            <button class="btn-primary" onclick="starteRundenDuell(${stufeNr})">Nochmal spielen ${cfg.spielerIcon}</button>
            <button class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>
          </div>
        </div>`;
    } else {
      document.getElementById("main-content").innerHTML = `
        <div class="card" style="text-align:center; padding:34px;">
          <div style="font-size:60px; margin-bottom:10px;">${cfg.gegnerIcon}💨</div>
          <h2>Knapp verloren (${spielerPunkte} : ${botPunkte})!</h2>
          <p class="quiz-hint" style="margin:10px 0 22px;">${cfg.gegner} hatte diesmal einen Treffer mehr. Gleich nochmal – du packst das!</p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn-primary" onclick="starteRundenDuell(${stufeNr})">Revanche starten! ${cfg.spielerIcon}</button>
            <button class="btn-ghost" onclick="zeigeStartseite()">Zur Startseite</button>
          </div>
        </div>`;
    }
  }
  zeichneRunde();
}

function zeigeStufe3Diplom() {
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #0d9488; background:linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🎶🏆</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#0d9488; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 3</h1>
      <div style="font-size:16px; font-weight:800; color:#0f766e;">Bass-, Dynamik- &amp; Vorzeichen-Entdecker</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #0d9488; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#0d9488; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle Kapitel der Stufe 3 gemeistert: Bassschlüssel (f–d’), Dynamik (p–f, crescendo/decrescendo), Be (♭), Relatives Lesen, punktierte Noten &amp; 3/8- / 6/8-Takt!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#0d9488; border-color:#0f766e;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 3); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}

function zeigeStufe4Diplom() {
   const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #2563eb; background:linear-gradient(180deg, #eff6ff 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🐬🏆</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#2563eb; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 4</h1>
      <div style="font-size:16px; font-weight:800; color:#1d4ed8;">Tonleiter-, Intervall- &amp; Sechzehntel-Champion</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #2563eb; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#2563eb; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle Kapitel der Stufe 4 gemeistert: Artikulation (legato, staccato, tenuto), hohe Töne bis g’’, C-Dur &amp; G-Dur, Intervalle (Prime–Oktave), Sechzehntelnoten &amp; Auftakt!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#2563eb; border-color:#1d4ed8;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 4); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}
function zeigeStufe5Diplom() {
   const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #7c3aed; background:linear-gradient(180deg, #f5f3ff 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🦅🏆</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#7c3aed; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 5</h1>
      <div style="font-size:16px; font-weight:800; color:#6d28d9;">Adler-Gipfelflug · Meister:in der Stufe 5</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #7c3aed; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#7c3aed; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle Kapitel der Stufe 5 gemeistert: Akzente (&gt;), alle Geheimagenten (eis, his, ces, fes), C-/F-/G-Dur, erweiterter Bassschlüssel (F–d’) sowie Back-Beats &amp; Off-Beats!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#7c3aed; border-color:#6d28d9;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 5); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}
function zeigeStufe6Diplom() {
  const daten = typeof ladeFortschritt === "function" ? ladeFortschritt() : { sterne: 0 };
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #ea580c; background:linear-gradient(180deg, #fff7ed 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🦊🏆</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#ea580c; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 6</h1>
      <div style="font-size:16px; font-weight:800; color:#c2410c;">Fuchs-Fährtenjagd · Kompass- &amp; Harmonie-Meister:in</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #ea580c; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#ea580c; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle Kapitel der Stufe 6 gemeistert: Dur- &amp; Moll-Dreiklänge, D-Dur &amp; A-Dur (♯), B-Dur &amp; Es-Dur (♭), Quintenzirkel-Kompass, Moll-Parallelen sowie Off-Beats &amp; Synkopen!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#ea580c; border-color:#c2410c;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 6); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}
function zeigeStufe7Diplom() {
  const daten = typeof ladeFortschritt === "function" ? ladeFortschritt() : { sterne: 0 };
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #dc2626; background:linear-gradient(180deg, #fef2f2 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🐉🏆</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#dc2626; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 7</h1>
      <div style="font-size:16px; font-weight:800; color:#b91c1c;">Drachen-Wolkenritt · Akkord- &amp; Rhythmus-Meister:in</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #dc2626; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#dc2626; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle Kapitel der Stufe 7 gemeistert: Intervall-Feinbestimmung, Dur- &amp; Moll-Dreiklänge samt Umkehrungen, den ganzen Quintenzirkel (bis 6 ♯ &amp; 6 ♭), Achtel-Gruppen in Notation &amp; Triolen!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#dc2626; border-color:#b91c1c;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 7); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}
function zeigeStufe8Diplom() {
  const daten = typeof ladeFortschritt === "function" ? ladeFortschritt() : { sterne: 0 };
  const profil = typeof ladeMsamProfil === "function" ? ladeMsamProfil() : null;
  const vorname = profil
    ? `${profil.vorname} ${profil.nachname || ""}`.trim()
    : (localStorage.getItem("klavier_spieler_name") || "");

  document.getElementById("main-content").innerHTML = `
    <div id="msam-diplom-karte" class="card" style="text-align:center; padding:32px 20px; border:4px solid #d97706; background:linear-gradient(180deg, #fffbeb 0%, #ffffff 100%);">
      <div style="font-size:62px; margin-bottom:6px;">🎓🦁👑</div>
      <div style="font-size:14px; font-weight:900; letter-spacing:2px; color:#d97706; text-transform:uppercase;">Offizielles Musikschul-Zertifikat</div>
      <h1 style="margin:8px 0; color:#1e1b4b;">MSAM Musik-Kids Diplom · Stufe 8</h1>
      <div style="font-size:16px; font-weight:800; color:#b45309;">Meister-Löwen-Thron · Musik-Meister:in aller 8 Stufen</div>

      <div style="margin:14px auto; max-width:340px;">
        <input id="diplom-name-input" type="text" value="${vorname}" placeholder="Dein Vorname hier eintippen..."
               oninput="document.getElementById('diplom-name-anzeige').textContent = this.value.trim() || 'Super-Musiker/in'"
               style="width:100%; padding:10px 14px; font-size:18px; font-weight:700; text-align:center; border:2px solid #d97706; border-radius:12px; background:#ffffff; color:#1e1b4b;" />
      </div>

      <div style="font-size:15px; color:#64748b; margin-top:6px;">Verliehen an</div>
      <div id="diplom-name-anzeige" style="font-size:30px; font-weight:900; color:#d97706; margin:4px 0 14px; font-family:Georgia, serif;">
        ${vorname || "Super-Musiker/in"}
      </div>

      <p style="font-size:17px; color:#334155; max-width:480px; margin:0 auto 16px;">
        Herzlichen Glückwunsch! Du hast alle 8 Stufen und damit die gesamte MSAM-Musiklehre gemeistert: Kadenzen (I–IV–V7–I), Formenlehre, Vortrags- &amp; Tempozeichen, Off-Beats, Synkopen &amp; Triolen!
      </p>
      <div class="reward-badge" style="font-size:20px;">Gesamtstand: ${daten.sterne} ⭐</div>
      <div style="margin-top:24px; display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="background:#d97706; border-color:#b45309;" onclick="if (typeof druckeMsamDiplom === 'function') { druckeMsamDiplom(document.getElementById('diplom-name-anzeige').textContent, ${daten.sterne}, 8); } else { window.print(); }">🖨️ Diplom drucken</button>
        <button class="btn-primary" onclick="zeigeStartseite()">Zurück zur Übersicht</button>
      </div>
    </div>`;
}
