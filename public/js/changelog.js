// Neuigkeiten. Neuer Eintrag = neues Objekt GANZ OBEN (id eindeutig, z. B. Datum);
// danach sehen alle das Fenster einmal wieder. Nur Einträge mit coolen Neuerungen aufnehmen.
const CHANGELOG = [
  {
    id: '2026-12-04-jahre',
    title: 'Neu: Bestenliste nach Jahren',
    items: [
      ['📅', 'Jahreswertung', 'Die Bestenliste zeigt jetzt das laufende Jahr und startet am 1. Januar wieder bei 0. Oben wählst du „Kompletter Zeitraum“, 2026 und/oder 2027 – mehrere Jahre zusammen werden addiert.'],
      ['🏅', 'Alte Punkte bleiben', 'Deine Punkte aus früheren Jahren siehst du weiterhin: einfach das Jahr antippen. Dein Level zählt wie bisher alle Punkte.'],
    ],
  },
  {
    id: '2026-12-03',
    title: 'Neu: Bußgelder in der StVO',
    items: [
      ['🚔', 'Tatbestandsnummern und Bußgelder', 'Unter jedem Paragraphen der StVO steht jetzt „Tatbestände & Bußgelder“: Tatbestandsnummer (TBNR), Regelsatz in Euro, Punkte und Fahrverbot – aus dem Katalog des Kraftfahrt-Bundesamts, Stand 08.10.2026.'],
    ],
  },
  {
    id: '2026-11-29',
    title: 'Neu: Pecha Kucha',
    items: [
      ['⏱️', 'Pecha-Kucha-Präsentation', 'Beim Anlegen einer Präsentation wählst du jetzt „Normal“ oder „Pecha Kucha“: 20 Folien mit Überschrift oben und Bild darunter.'],
      ['👆', 'Klick = nächste Folie', 'In der Präsentation zeigt jeder Klick auf den Bildschirm die nächste Folie.'],
    ],
  },
  {
    id: '2026-11-28',
    title: 'Neu: Prüfung repressiv',
    items: [
      ['🔎', 'Prüfung repressiv', 'Im Fach Eingriffsrecht gibt es neben der präventiven jetzt auch die repressive Prüfung: Sachverhalt oben, darunter alle Prüfungspunkte zum Ausfüllen und Einklappen.'],
    ],
  },
  {
    id: '2026-11-27',
    title: 'Neu: Prüfung präventiv zum Ausfüllen',
    items: [
      ['🛡️', 'Prüfung in der Learnworld', 'Im Fach Eingriffsrecht startest du mit „🛡️ Prüfung präventiv“ ein Dokument: oben der Sachverhalt, darunter alle Prüfungspunkte als Überschriften, unter die du deine Prüfung schreibst.'],
      ['▾', 'Ein- und ausklappen', 'Vor jeder Überschrift in einem Dokument steht jetzt ein Pfeil – tippen klappt den Abschnitt darunter zu oder auf.'],
    ],
  },
  {
    id: '2026-11-26',
    title: 'Bestenliste: mehrere Fächer zusammen',
    items: [
      ['🏆', 'Fächer kombinieren', 'In der Bestenliste kannst du jetzt mehrere Fächer antippen – die Punkte werden zusammengerechnet.'],
      ['⚖️', 'Rechtsfächer', 'Mit „Rechtsfächer“ wählst du Eingriffs-, Straf-, Staats-, Beamten- und Verkehrsrecht auf einmal.'],
    ],
  },
  {
    id: '2026-11-25',
    title: 'Neu: Übungen für Gutachten',
    items: [
      ['🧩', 'Prüfungsschemata üben', 'Reihenfolge herstellen, Lücken ergänzen oder das ganze Schema aus dem Kopf aufschreiben – für den Prüfungsaufbau präventiv, repressiv und den Gutachtenstil.'],
      ['✍️', 'Musterformulierungen', 'Lücken in den Musterabsätzen füllen, Bausteine ordnen oder selbst formulieren und mit dem Muster vergleichen.'],
      ['🎯', 'In der Learnworld', 'Die Übungen stehen im Fach unter „🎯 Übungen“.'],
    ],
  },
  {
    id: '2026-11-24',
    title: 'Learnworld: Ordner und Kacheln',
    items: [
      ['📁', 'Ordner und Dateien als Kacheln', 'In jedem Fach siehst du deine Unterlagen als Kacheln mit Ordner- und Datei-Symbolen. Ordner kannst du anlegen, umbenennen und verschachteln.'],
      ['↔️', 'Sortieren', 'Dateien auf einen Ordner ziehen oder über „⋯“ in einen Ordner verschieben. Oben zeigt eine Brotkrumenleiste, wo du bist.'],
    ],
  },
  {
    id: '2026-11-23',
    title: 'Learnworld: jede Datei hinzufügen',
    items: [
      ['📎', 'Dateien hinzufügen', 'In einem Fach kannst du jetzt beliebige Dateien auswählen – auch mehrere auf einmal. Die App erkennt selbst, was es ist: PDF, Word, PowerPoint, OpenDocument, Text, Markdown, HTML oder ein Bild.'],
      ['📄', 'Wird zum Dokument', 'Aus jeder Datei entsteht ein bearbeitbares Dokument mit Überschriften, Listen und Absätzen. Bei PDF und PowerPoint wird der Text übernommen.'],
    ],
  },
  {
    id: '2026-11-22',
    title: 'Neu: Learnworld',
    items: [
      ['🎓', 'Deine Rechtsfächer', 'Auf der Startseite gibt es jetzt „Learnworld“ mit Eingriffsrecht, Strafrecht, Staatsrecht, Beamtenrecht und Verkehrsrecht.'],
      ['📄', 'Unterlagen ablegen', 'Lege Mitschriften aus den Vorlesungen im passenden Fach ab – neu schreiben, Word-Datei importieren oder ein vorhandenes Dokument zuordnen.'],
      ['🧠', 'Lernsets erstellen lassen', 'Bei einem Dokument „Lernset erstellen lassen“ wählen. Das fertige Lernset erscheint im Fach und bei „Lernen“.'],
    ],
  },
  {
    id: '2026-11-21',
    title: 'Gesetze: nebeneinander lesen und Zurück',
    items: [
      ['⫼', 'Zwei Paragraphen nebeneinander', 'Über „⫼ Nebeneinander“ öffnet sich rechts ein zweites Fenster – mit eigenem Gesetz, Suche und Blättern. Verweise aus dem linken Text öffnen sich rechts daneben.'],
      ['↩', 'Zurück-Knopf', 'Wenn du über einen Verweis, ein Inhaltsverzeichnis oder deine Favoriten zu einem anderen Paragraphen springst, bringt dich „↩ Zurück“ zum vorherigen Paragraphen – links wie rechts.'],
    ],
  },
  {
    id: '2026-11-20',
    title: 'Neu: Gesetz in Dokumente einfügen',
    items: [
      ['⚖️', 'Gesetz-Picker', 'Im Dokument am rechten Rand auf den Pfeil tippen: Flyout-Menü → „Gesetz einfügen“. Gesetz und Paragraph wählen, mit den Schiebereglern nur die gewünschten Sätze auswählen und als Zitat mit Quellenangabe einfügen.'],
      ['📚', 'Deine Gesetze', 'Es erscheinen genau die Gesetze, die du in deiner Bibliothek eingeblendet hast – in deiner Reihenfolge.'],
    ],
  },
  {
    id: '2026-11-19',
    title: 'Neu: Mit dem Pencil im Gesetz markieren',
    items: [
      ['✏️', 'Im Gesetzestext schreiben', 'Bei jedem Paragraphen auf „✏️ Pencil“ tippen und mit Stift oder Marker direkt über dem Text markieren, unterstreichen und Anmerkungen an den Rand schreiben.'],
      ['📝', 'Kommentare', 'Dazu gibt es weiterhin Notizen zum Paragraphen und zu markierten Stellen – tippen oder mit Scribble schreiben.'],
      ['💾', 'Gespeichert', 'Deine Handschrift bleibt bei dem Paragraphen und liegt auf allen deinen Geräten. Der Tab „📝 Notizen“ listet alle Paragraphen mit Handschrift.'],
    ],
  },
  {
    id: '2026-11-18',
    title: 'Neu: Mit dem Apple Pencil in Dokumenten schreiben',
    items: [
      ['✏️', 'Überall auf dem Blatt schreiben', 'Im Dokument auf „✏️ Pencil“ tippen: Stift, Marker und Radierer, fünf Farben, drei Stärken. Der Stift zeichnet, der Finger scrollt wie gewohnt.'],
      ['🔒', 'Schreibmodus', 'Schaltet das Scrollen und Tippen mit dem Finger ab, damit der Handballen nichts stört – nur der Stift wirkt.'],
      ['📎', 'Bleibt am Text', 'Die Handschrift hängt an ihrer Textzeile und wandert mit, wenn du oben etwas einfügst. Im PDF ist sie mit drin.'],
    ],
  },
  {
    id: '2026-11-17',
    title: 'Neu: Offline nutzen',
    items: [
      ['📴', 'Gesetze und Lernsets ohne Internet', 'Unter Profil → „📴 Offline nutzen“ lädst du Gesetze und Lernsets vor – dann kannst du sie im Zug oder ohne Netz lesen und lernen.'],
      ['🔄', 'Fortschritt geht nicht verloren', 'Was du offline lernst, wird gespeichert und automatisch gesendet, sobald du wieder online bist.'],
      ['ℹ️', 'Was weiter Internet braucht', 'Quiz spielen, Battles, Folien, Dokumente sowie neue Markierungen und Favoriten.'],
    ],
  },
  {
    id: '2026-11-16',
    title: 'Neu: Markierungen und Notizen in den Gesetzen',
    items: [
      ['🖍️', 'Text markieren', 'Wörter im Gesetzestext auswählen und eine Farbe antippen – gelb, grün, blau oder rosa. Ein Tipp auf die Markierung öffnet Farbe, Notiz und Löschen.'],
      ['📝', 'Notizen', 'Zu jeder Markierung und zu jedem Paragraphen kannst du eine eigene Notiz schreiben. Alles ist privat und liegt auf allen deinen Geräten.'],
      ['📋', 'Übersicht', 'Der Tab „📝 Notizen“ zeigt alle deine Markierungen und Notizen nach Gesetz sortiert.'],
    ],
  },
  {
    id: '2026-11-15',
    title: 'Neu: Fehler in Lernsets melden',
    items: [
      ['🚩', 'Fehler melden', 'Beim Lernen unter der Karte auf „🚩 Fehler in dieser Karte melden“ tippen: Tippfehler, inhaltlich falsch oder Sonstiges.'],
      ['📋', 'Für Ersteller', 'Im Bearbeiten-Fenster steht die Liste der gemeldeten Fehler: zur Karte springen, korrigieren, abhaken oder verwerfen. In „Lernen“ zeigt ein 🚩 offene Meldungen an.'],
    ],
  },
  {
    id: '2026-11-14',
    title: 'Mehr Gesetze und deine eigene Bibliothek',
    items: [
      ['⚖️', '14 neue Gesetze', 'VwVG NRW, LBG NRW, StVG, FeV, VersG, WaffG, BtMG, JGG, GVG, VwGO, VwVfG, BeamtStG, BDSG und AufenthG.'],
      ['⚙️', 'Deine Bibliothek', 'Mit „⚙️ Bibliothek“ blendest du Gesetze aus, die du nicht brauchst, und sortierst die Leiste nach deinem Geschmack. Die Einstellung gilt auf allen deinen Geräten.'],
    ],
  },
  {
    id: '2026-11-13',
    title: 'Neu: Quiz per KI importieren',
    items: [
      ['🤖', 'Quiz aus einer KI übernehmen', 'Im Quiz-Editor auf „🤖 Import“ tippen, die Anleitung kopieren, einer KI geben (Thema und Anzahl ergänzen) und deren Antwort einfügen.'],
      ['✅', 'Prüfung vor dem Übernehmen', 'Die Seite zeigt, wie viele Fragen erkannt wurden und was fehlerhaft ist – erst „Übernehmen“ legt die Fragen an.'],
    ],
  },
  {
    id: '2026-11-12',
    title: 'Neu: Word-Dateien in Dokumenten',
    items: [
      ['📥', 'Word-Datei importieren', 'In der Dokumentenliste „📥 Word-Datei importieren“ wählen – aus der .docx wird ein neues, bearbeitbares Dokument mit Überschriften, Listen, Tabellen, Links und Bildern.'],
      ['➕', 'In ein Dokument einfügen', 'Im Editor fügt „📥 Word“ den Inhalt einer .docx an der Cursorstelle ein.'],
    ],
  },
  {
    id: '2026-11-11',
    title: 'Neu: Favoriten bei den Gesetzen',
    items: [
      ['⭐', 'Paragraphen merken', 'Bei jedem Paragraphen oben rechts auf „☆ Merken“ tippen.'],
      ['📋', 'Eigene Übersicht', 'Der Tab „⭐ Favoriten“ zeigt alle markierten Paragraphen, nach Gesetz sortiert – ein Tipp öffnet sie.'],
    ],
  },
  {
    id: '2026-11-10',
    title: 'Neu: Dokumente',
    items: [
      ['📝', 'Texte wie in Word', 'Überschriften, Listen, Tabellen, Bilder, Links und Farben – alles wird automatisch gespeichert.'],
      ['🖨️', 'Als PDF speichern', '„📄 PDF“ speichert das Dokument als PDF-Datei (auch auf dem iPad), „🖨️“ öffnet den Druckdialog.'],
    ],
  },
  {
    id: '2026-11-09',
    title: 'Neu: Rechtschreibprüfung bei Lernsets',
    items: [
      ['🔎', 'Tippfehler werden gemeldet', 'Beim Schreiben von Karten markiert die Seite verdächtige Wörter unter dem Feld und schlägt die richtige Schreibweise vor – ein Tipp übernimmt sie.'],
      ['⚖️', 'Kennt Fachwörter', 'Begriffe wie „Gefahrenabwehr“ oder „Ordnungsbehörde“ kennt die Prüfung aus den Gesetzestexten und meldet sie nicht fälschlich.'],
      ['📱', 'Weniger Handy-Autokorrektur', 'Die Kartenfelder schalten die Autokorrektur der Tastatur aus, und auf dem Handy gibt es einen Tipp, sie in den Tastatur-Einstellungen ganz abzuschalten.'],
    ],
  },
  {
    id: '2026-11-08',
    title: 'Neu: Text in Folien einzeln formatieren',
    items: [
      ['🖋️', 'Wörter einzeln formatieren', 'Markiere im Textfeld ein Wort oder einen Satz: Eine Leiste erscheint mit Fett, Kursiv, Unterstrichen, Farbe und Schriftgröße – nur für die Auswahl.'],
      ['⌨️', 'Tastenkürzel', 'Strg+B, Strg+I und Strg+U (am Mac Cmd) gelten für den markierten Text.'],
      ['📥', 'PowerPoint behält die Formatierung', 'Beim Import bleiben fette, kursive, farbige und größere Wörter erhalten.'],
    ],
  },
  {
    id: '2026-11-07',
    title: 'Neu: PowerPoint-Dateien importieren',
    items: [
      ['📥', 'PowerPoint hochladen', 'Unter „Folien“ eine .pptx-Datei wählen: Sie wird in eine eigene Präsentation umgewandelt, die du direkt bearbeiten kannst.'],
      ['🧩', 'Was übernommen wird', 'Texte mit Schrift, Größe und Farbe, Aufzählungen, Formen, Bilder, Tabellen, Hintergründe und deine Notizen.'],
      ['➕', 'Auch in bestehende Präsentationen', 'Im Editor fügt „📥 PowerPoint“ die Folien einer Datei hinter der aktuellen Folie ein.'],
    ],
  },
  {
    id: '2026-11-06',
    title: 'Neu: Präsentationen gemeinsam bearbeiten und teilen',
    items: [
      ['👥', 'Gleichzeitig arbeiten', 'Lade Freunde zu deiner Präsentation ein. Ihr bearbeitet Folien und Elemente zur selben Zeit, Änderungen erscheinen nach wenigen Sekunden bei allen.'],
      ['👀', 'Du siehst, wer wo ist', 'Oben zeigen Profilbilder, wer mitarbeitet. Elemente, an denen jemand gerade arbeitet, sind farbig markiert.'],
      ['🔗', 'Link zum Ansehen', 'Teile eine Präsentation per Link: Jeder kann sie ansehen und präsentieren, ohne Konto und ohne etwas zu ändern. Den Link kannst du jederzeit beenden.'],
      ['🤝', 'Mit mir geteilt', 'Präsentationen, zu denen du eingeladen wurdest, stehen in deiner Liste unter „Mit mir geteilt“.'],
    ],
  },
  {
    id: '2026-11-05',
    title: 'Neu: Folien, Gesetze und eine neue Startseite',
    items: [
      ['🖥️', 'Folien', 'Erstelle Präsentationen für die Vorlesung: fertige Blöcke (Überschriften, Text, Listen, Buttons, Bildplatzhalter, Tabellen), Präsentationsmodus und PDF-Export.'],
      ['⚖️', 'Gesetze', 'PolG NRW, OBG NRW, StGB, StPO, OWiG, StVO, StVZO, GG und BGB zum Nachlesen – mit Zahlenübersicht, Suche und anklickbaren Verweisen.'],
      ['🏠', 'Schnellauswahl', 'Auf der Startseite wählst du links, was du erstellen willst, und rechts, was du ansehen willst.'],
    ],
  },
  {
    id: '2026-11-04',
    title: 'Neu: Mehrfachauswahl und Umfragen',
    items: [
      ['☑️', 'Mehrere Antworten richtig', 'Im Editor kannst du pro Frage „Mehrere Antworten gleichzeitig wählbar“ ankreuzen. Spieler sehen den Hinweis, tippen alle richtigen an und geben ab.'],
      ['🎯', 'Teilpunkte', 'Wer nur einen Teil richtig hat, bekommt anteilig Punkte; falsche Kreuze ziehen ab. Serie und Bonus gibt es nur bei komplett richtig.'],
      ['📊', 'Umfragen', 'Beim Erstellen „Umfrage“ wählen: kein richtig oder falsch, keine Punkte. Am Ende zeigt ein Diagramm alle Ergebnisse, zum Drüberreden.'],
      ['🗂️', 'Ergebnisse bleiben', 'Jede Umfrage wird gespeichert – unter „Quiz“ findest du sie über „📊 Ergebnisse“.'],
    ],
  },
  {
    id: '2026-11-03',
    title: 'Neu: Lernsets gemeinsam bearbeiten',
    items: [
      ['👥', 'Freunde einladen', 'Im Lernset-Editor lädst du Freunde zum gemeinsamen Bearbeiten ein. Das Set erscheint dann auch bei ihnen unter „Lernen“.'],
      ['⚡', 'Gleichzeitig arbeiten', 'Mehrere können zugleich Karten schreiben: Änderungen speichern sich automatisch und erscheinen bei allen nach wenigen Sekunden.'],
      ['🔒', 'Eine Karte, eine Person', 'Wer eine Karte bearbeitet, sperrt sie kurz („Anna bearbeitet“). Alle anderen Karten bleiben frei.'],
    ],
  },
  {
    id: '2026-11-02',
    title: 'Neu: Quiz läuft von selbst',
    items: [
      ['⏩', 'Automatischer Ablauf', 'Nach dem Start läuft das Quiz allein weiter: Frage, Auflösung, Rangliste, nächste Frage – ohne dass der Host klicken muss.'],
      ['⏱️', 'Rangliste ca. 4 Sekunden', 'Der Zwischenstand bleibt etwa 4 Sekunden stehen, die Auflösung der Antwort 5 Sekunden. „Weiter in … s“ zeigt den Countdown.'],
      ['🎛️', 'Jederzeit eingreifen', 'Der Schalter „Automatik“ oben beim Host stellt es aus; „Sofort weiter“ überspringt die Wartezeit.'],
    ],
  },
  {
    id: '2026-11-01',
    title: 'Animationen sind immer an',
    items: [
      ['🎬', 'Jetzt auf jedem Gerät', 'Schwebende Namen, Konfetti, Reaktionen und die animierte Rangliste laufen jetzt standardmäßig immer – auch im Edge auf Windows.'],
      ['⚙️', 'Einstellbar', 'Unter Profil → Animationen kannst du sie ausschalten oder der Einstellung deines Geräts folgen lassen.'],
      ['🔤', 'Umlaute im Nutzernamen', 'Nutzernamen dürfen jetzt Umlaute wie ä, ö, ü und ß enthalten.'],
    ],
  },
  {
    id: '2026-10-30',
    title: 'Neu: Lernen bringt Level',
    items: [
      ['⬆️', 'Lernpunkte zählen fürs Level', 'Deine Lernpunkte werden jetzt zu den Quizpunkten addiert – so steigst du auch durchs Üben im Level auf.'],
      ['🏆', 'Bestenliste bleibt Quiz', 'In der Bestenliste zählen weiterhin nur die Quizpunkte.'],
    ],
  },
  {
    id: '2026-10-29',
    title: 'Neu: Spielerprofile',
    items: [
      ['👤', 'Profile ansehen', 'Tippe auf einen Namen oder ein Bild – in der Bestenliste, bei Freunden, im Battle oder im Quiz-Editor – und sieh das Profil des Spielers.'],
      ['📊', 'Alle Infos', 'Level, Punkte, Platz, Punkte pro Fach, Erfolge, Battle-Bilanz und zuletzt gespielte Quiz.'],
      ['➕', 'Direkt befreunden', 'Auf dem Profil schickst du eine Freundschaftsanfrage oder nimmst eine an.'],
    ],
  },
  {
    id: '2026-10-28',
    title: 'Neu: Lernpunkte',
    items: [
      ['🧠', 'Punkte fürs Üben', 'Beim Lernen mit Karteikarten, Lückentext, „Aus dem Kopf“ und „Tippen“ sammelst du jetzt Lernpunkte.'],
      ['🔒', 'Nicht in der Bestenliste', 'Lernpunkte sind nur für dich: Du findest sie im Profil mit den letzten 7 Tagen und den Lernarten.'],
      ['🌙', 'Hell & Dunkel', 'Neu: der Schalter oben rechts wechselt zwischen hellem und dunklem Modus.'],
    ],
  },
  {
    id: '2026-10-27',
    title: 'Neu: Lobby-Reaktionen',
    items: [
      ['🫧', 'Schwebende Namen', 'In der Warteschlange schweben alle Teilnehmer als Blasen über den Host-Bildschirm.'],
      ['🔥', 'Reaktionen', 'Wer wartet, kann dem Host-Bildschirm 👋 🔥 😂 🎉 schicken – sie steigen bei der Person auf.'],
      ['ℹ️', 'Infoleiste', 'Oben stehen kompakt Teilnehmerzahl, Modus, Fragen, Fach und ob das Quiz zählt.'],
    ],
  },
  {
    id: '2026-10-26b',
    title: 'Neu: Profilbild',
    items: [
      ['📷', 'Dein eigenes Bild', 'Tippe auf dein Profilbild unter „Profil“ und mach ein Foto oder wähle eins aus der Galerie.'],
      ['👀', 'Überall sichtbar', 'Freunde sehen dein Bild in der Bestenliste, in der Freundesliste und im Battle.'],
    ],
  },
  {
    id: '2026-10-26',
    title: 'Neu: Battle',
    items: [
      ['⚔️', 'Gegen einen Freund spielen', 'Fordere unter „Lernen“ bei einem Lernset einen Freund zum Lückentext-Battle heraus.'],
      ['⏱️', 'Gleichzeitig, schnell und genau', 'Ihr füllt in 5 Runden dieselben Lücken aus. Jede richtige Lücke zählt, wer alles richtig hat, bekommt einen Tempo-Bonus.'],
      ['🏆', 'Sieg & Revanche', 'Am Ende siehst du das Ergebnis jeder Runde – und kannst direkt Revanche fordern.'],
    ],
  },
  {
    id: '2026-10-25c',
    title: 'Neu: Gleichzeitig bearbeiten',
    items: [
      ['⚡', 'Live zusammen arbeiten', 'Mehrere Freunde können dasselbe Quiz gleichzeitig bearbeiten. Änderungen speichern sich automatisch und erscheinen bei allen nach wenigen Sekunden.'],
      ['🔒', 'Eine Frage, eine Person', 'Wer eine Frage bearbeitet, sperrt sie kurz für die anderen („Anna bearbeitet“). So überschreibt sich niemand.'],
      ['🟢', 'Wer ist dabei?', 'Oben siehst du, wer gerade im Quiz ist und an welcher Frage.'],
    ],
  },
  {
    id: '2026-10-25b',
    title: 'Neu: Freunde',
    items: [
      ['#️⃣', 'Deine ID', 'Jeder hat jetzt eine fünfstellige ID wie #12345. Du findest sie unter Profil → Freunde.'],
      ['🔎', 'Freunde finden', 'Such nach Namen oder ID – passende Spieler werden beim Tippen vorgeschlagen. Eine Anfrage wird erst mit „Annehmen“ zur Freundschaft.'],
      ['👥', 'Zum Quiz einladen', 'Freunde kannst du im Quiz-Editor zum gemeinsamen Bearbeiten einladen.'],
    ],
  },
  {
    id: '2026-10-25',
    title: 'Neu: Gemeinsam an Quiz arbeiten',
    items: [
      ['👥', 'Freunde einladen', 'Im Quiz-Editor unter „Zusammen bearbeiten“ lädst du Freunde per Nutzername ein. Sie sehen das Quiz dann unter „Quiz“.'],
      ['✏️', 'Gemeinsam bearbeiten und starten', 'Eingeladene können Fragen ändern und das Quiz starten. Löschen und Einladen bleibt beim Besitzer.'],
      ['🛡️', 'Nichts geht verloren', 'Haben zwei gleichzeitig gespeichert, fragt die App nach, bevor sie etwas überschreibt.'],
    ],
  },
  {
    id: '2026-10-24e',
    title: 'Neu: Tippen',
    items: [
      ['⌨️', 'Definition abtippen', 'Neue Lernart: Tippe die Definition Wort für Wort ab. Weißt du nicht weiter, deckt „Nächstes Wort“ (oder Enter) das nächste Wort auf – danach tippst du einfach weiter.'],
      ['🔴', 'Fehler direkt korrigieren', 'Falsche Wörter werden rot markiert. Ein Klick darauf ersetzt sie durch das richtige Wort.'],
    ],
  },
  {
    id: '2026-10-24d',
    title: 'Neu: Lernen mit den Ohren',
    items: [
      ['🎧', 'Hören', 'Neue Lernart: Begriffe und Definitionen werden nacheinander vorgelesen – ideal für unterwegs. Tempo und Stimme sind wählbar.'],
      ['🎙️', 'Natürliche Stimme', 'Wähle unter „Stimme“ die natürlich klingende Open-Source-Stimme Thorsten. Sie wird einmal geladen (ca. 60 MB, am besten im WLAN) und läuft dann direkt auf deinem Gerät.'],
      ['🔊', 'Vorlesen', 'Bei Karteikarten und im Lückentext lässt sich die Lösung per Knopf anhören.'],
    ],
  },
  {
    id: '2026-10-24b',
    title: 'Neu: Lernen',
    items: [
      ['📚', 'Lernsets', 'Lege Begriffe mit ihren Definitionen an – oder füge ganze Passagen aus deinem Skript auf einmal ein.'],
      ['🃏', 'Karteikarten', 'Begriff ansehen, Definition aufdecken, bewerten. Sicheres kommt seltener, Unsicheres öfter.'],
      ['✏️', 'Lückentext', 'Lange Definitionen Schritt für Schritt auswendig lernen: Lücken entstehen automatisch bei den wichtigen Begriffen, Füllwörter wie „der“ oder „von“ bleiben stehen.'],
      ['🧠', 'Aus dem Kopf', 'Schreib die Definition komplett auf – fehlende Wörter werden markiert.'],
      ['🌍', 'Teilen', 'Lernsets lassen sich für den Kurs freigeben und kopieren.'],
    ],
  },
  {
    id: '2026-10-23',
    title: 'Neues Design & Level',
    items: [
      ['🎨', 'Frisches Design', 'Neuer Look mit weichen Farben, runden Karten und bunter Navigation.'],
      ['🏅', 'Level & Tage-Serie', 'Alle 2.000 Punkte steigst du ein Level auf. Spiel an aufeinanderfolgenden Tagen für eine Serie 🔥.'],
      ['📈', 'Aufsteiger-Anzeige', 'Home zeigt deine Punkte von heute, deinen Platz und ob du in der Bestenliste aufgestiegen bist.'],
      ['👥', 'Teammodus & Streak-Bonus', 'Zwei Teams mit Geist-Spieler und Bonuspunkte für Antwortserien.'],
      ['🏆', 'Erfolge & Bestenliste', '14 Erfolge zum Sammeln und eine Bestenliste insgesamt und pro Fach.'],
    ],
  },
];

function showChangelog() {
  const latest = CHANGELOG[0];
  try { if (localStorage.getItem('changelog-seen') === latest.id) return; } catch {}
  const box = document.createElement('div');
  box.className = 'changelog-backdrop';
  box.innerHTML = `
    <div class="changelog card" role="dialog" aria-modal="true" aria-labelledby="changelog-title">
      <button type="button" class="changelog-x" aria-label="Schließen">✕</button>
      <span class="tag">✨ Neu</span>
      <h2 id="changelog-title">${escapeHtml(latest.title)}</h2>
      <ul>${latest.items.map(([icon, name, text]) => `
        <li><span class="changelog-icon" aria-hidden="true">${icon}</span>
          <div><strong>${escapeHtml(name)}</strong><br><span class="muted">${escapeHtml(text)}</span></div></li>`).join('')}
      </ul>
      <button type="button" class="primary changelog-ok">Los geht’s!</button>
    </div>`;
  const close = () => {
    try { localStorage.setItem('changelog-seen', latest.id); } catch {}
    box.remove();
  };
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.changelog-x, .changelog-ok')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });
  document.body.appendChild(box);
  box.querySelector('.changelog-ok').focus();
}
