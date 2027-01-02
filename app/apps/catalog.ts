import type { AppId } from "./previews";

export const categories = {
  family: "Familie",
  daily: "Alltag",
  media: "Medien",
  play: "Spiel & Kreativität",
  health: "Gesundheit",
} as const;

export const sources = {
  builtin: "Mitgeliefert",
  official: "Offizieller Katalog",
  community: "Community-Katalog",
  github: "Community · GitHub",
} as const;

export type StoreApp = {
  id: AppId;
  name: string;
  category: keyof typeof categories;
  summary: string;
  detail: string;
  source?: Exclude<keyof typeof sources, "builtin">;
};

// The bundled apps use the device menu IDs. Hallo Inge's two catalog packages
// and the GitHub example have separate, URL-friendly slugs.
export const apps: StoreApp[] = [
  {
    id: "call", category: "family", name: "Anrufen",
    summary: "Videoanrufe mit vertrauten Menschen",
    detail: "Wähle die Kontakte in der Companion App aus. Auf dem Tablet genügt ein Tipp auf das Foto. Für Videoanrufe brauchen beide Seiten Kamera und Mikrofon.",
  },
  {
    id: "radio", category: "media", name: "Radio",
    summary: "Lieblingssender direkt einschalten",
    detail: "Stelle eine kurze Senderliste zusammen. Auf dem Gerät startet der gewünschte Sender mit einem Tipp. Zum Hören braucht Hallo Inge eine Internetverbindung.",
  },
  {
    id: "calendar", category: "daily", name: "Kalender",
    summary: "Termine und Erinnerungen im Blick",
    detail: "Trage den nächsten Besuch mit Uhrzeit und Ort ein. Du kannst auch einen Kalender im ICS-Format einbinden und festlegen, wann Hallo Inge erinnert.",
  },
  {
    id: "weather", category: "daily", name: "Wetter",
    summary: "Temperatur und Tagesverlauf vor Ort",
    detail: "Hinterlege den Ort in der Companion App. So lässt sich schon beim Frühstück nachsehen, ob am Nachmittag Regen angesagt ist.",
  },
  {
    id: "photos", category: "family", name: "Fotoalbum",
    summary: "Familienfotos als Album oder Diashow",
    detail: "Lade Fotos in der Companion App hoch und ergänze eine Bildunterschrift. Auf dem Tablet kannst du durch das Album blättern oder eine Diashow starten.",
  },
  {
    id: "morning", category: "daily", name: "Guten Morgen",
    summary: "Mit Wetter, Terminen und Grüßen in den Tag starten",
    detail: "Was steht heute an? Das Tablet zeigt den Wetterbericht, Termine und Grüße der Familie. Am Handy wählst du die Inhalte und auf Wunsch eine feste Startzeit aus.",
  },
  {
    id: "video-greetings", category: "family", name: "Videogrüße",
    summary: "Kurze Videos von der Familie ansehen",
    detail: "Nimm am Handy einen Gruß von bis zu 30 Sekunden auf. Du kannst ihn sofort schicken oder für später einplanen, etwa für den Geburtstagsmorgen.",
  },
  {
    id: "send-greeting", category: "family", name: "Gruß senden",
    summary: "Eine Nachricht aufnehmen und verschicken",
    detail: "Wähle am Tablet einen Videokontakt aus. Nimm einen Gruß als Sprachnachricht, Foto oder Video auf und schau ihn dir vor dem Senden noch einmal an.",
  },
  {
    id: "family-paper", category: "family", name: "Familienzeitung",
    summary: "Familiengeschichten mit Fotos und Texten teilen",
    detail: "Schreib am Handy zum Beispiel ein paar Zeilen über den Ausflug am Sonntag und wähle ein Foto aus dem Album. Nach der Freigabe lässt sich die Ausgabe am Tablet Seite für Seite lesen.",
  },
  {
    id: "painting", category: "play", name: "Malen",
    summary: "Frei zeichnen und Motive ausmalen",
    detail: "Wähle eine Vorlage oder beginne mit einer leeren Fläche. Beim Videoanruf könnt ihr auch zusammen malen und das fertige Bild speichern.",
  },
  {
    id: "kitchen", category: "daily", name: "Küchenhilfe",
    summary: "Rezepte Schritt für Schritt nachkochen",
    detail: "Das Tablet zeigt die Zutaten und führt durch die einzelnen Schritte. Wenn etwas köcheln muss, lässt sich direkt im Rezept ein Timer starten. Eigene Rezepte ergänzt du am Handy.",
  },
  {
    id: "tv-guide", category: "media", name: "Fernsehprogramm",
    summary: "Sendungen finden und sich daran erinnern lassen",
    detail: "Was läuft jetzt, was kommt später? Wähle am Handy Lieblingssender, Live-TV und Beiträge aus der Mediathek aus. Am Tablet kannst du im Programm blättern und dir Sendungen vormerken.",
  },
  {
    id: "audiobooks", category: "media", name: "Hörbücher",
    summary: "Geschichten hören und an der letzten Stelle fortsetzen",
    detail: "Wähle ein Hörbuch aus dem Regal und stelle bei Bedarf den Einschlaftimer. Am Handy kannst du eigene Kapitel und Titelbilder hinzufügen. Für die drei mitgelieferten Geschichten brauchst du Internet und die eingerichtete Sprachausgabe.",
  },
  {
    id: "family-games", category: "play", name: "Familienspiele",
    summary: "Mit der Familie spielen und später weitermachen",
    detail: "Startet am Handy eine Bootssuche, ein Themenquiz, ein Bilderquiz oder eine Runde „Paare finden“. Ihr spielt abwechselnd am Tablet und am Handy und könnt zwischendurch pausieren.",
  },
  {
    id: "shopping-list", category: "daily", name: "Einkaufsliste", source: "community",
    summary: "Einkäufe gemeinsam planen und abhaken",
    detail: "Auf dem Tablet kannst du Einträge wie Milch oder Brot hinzufügen. In der Companion App können Angehörige die Liste ergänzen und beim Einkauf abhaken.",
  },
  {
    id: "story-cards", category: "family", name: "Erzählkarten", source: "official",
    summary: "Fragen, die zum Erzählen einladen",
    detail: "Blättert auf beiden Geräten durch drei Karten zu Urlaub, Garten und Küche. Die App zeigt nur Texte an und speichert keine Antworten.",
  },
  {
    id: "water", category: "daily", name: "Wassergläser", source: "github",
    summary: "Getrunkene Gläser zusammen zählen",
    detail: "Beide Geräte können ein Glas hinzufügen. Der Zähler läuft, bis ihn jemand in der Companion App zurücksetzt. Die App braucht Hallo Inge mit SDK 2 und einen freigegebenen Docker-Runner.",
  },
  {
    id: "everyday-requests", category: "daily", name: "Alltagsbitten",
    summary: "Um ein Getränk, Gesellschaft oder einen Rückruf bitten",
    detail: "Ein Tipp auf dem Tablet schickt eine Bitte an ausgewählte Kontakte. Am Handy kannst du eigene Texte ergänzen und festlegen, wer die Bitten erhält. Für Notrufe ist die App ungeeignet.",
  },
  {
    id: "day-review", category: "family", name: "Tagesrückblick",
    summary: "Fotos, Grüße und Termine als Diashow ansehen",
    detail: "Was war heute schön? Wähle am Handy aus, welche Bilder, Textgrüße und Termine im Rückblick erscheinen. Die Diashow lässt sich am Tablet öffnen oder zu einer festen Uhrzeit starten.",
  },
  {
    id: "memory-map", category: "family", name: "Erinnerungskarte",
    summary: "Vertraute Orte auf einer Karte wiederfinden",
    detail: "Markiere am Handy einen Ort und füge ein Foto und eine gesprochene Erinnerung hinzu. Auf dem Tablet lässt sich die Geschichte direkt von der Karte aus anhören.",
  },
  {
    id: "music-making", category: "play", name: "Musizieren",
    summary: "Klavier, Glockenspiel und Trommeln",
    detail: "Tippe auf die farbigen Tasten, um ein Instrument zu spielen. Während eines Videoanrufs könnt ihr euch mit zwei Instrumenten begleiten.",
  },
  {
    id: "spotify", category: "media", name: "Musik",
    summary: "Ausgewählte Spotify-Playlists abspielen",
    detail: "Füge in der Companion App Links zu Spotify-Playlists hinzu. Auf dem Tablet erscheinen sie mit Titel und Cover. Die Wiedergabe erfolgt über Spotify.",
  },
  {
    id: "youtube", category: "media", name: "Filme",
    summary: "Videos und Playlists von YouTube",
    detail: "Stelle einzelne Videos oder ganze Playlists für das Gerät zusammen. Die Wiedergabe über YouTube benötigt eine Internetverbindung.",
  },
  {
    id: "podcasts", category: "media", name: "Podcasts",
    summary: "Geschichte, Astronomie und Forschung zum Anhören",
    detail: "Wähle „Kalenderblatt“, „Sternzeit“ oder „Wissenschaft im Brennpunkt“ aus. Die Folgen kommen vom Deutschlandfunk und brauchen eine Internetverbindung.",
  },
  {
    id: "news", category: "media", name: "Nachrichten",
    summary: "Schlagzeilen aus ausgewählten Quellen",
    detail: "Wähle Nachrichtenquellen in der Companion App. Auf dem Gerät kannst du die Meldungen durchblättern und einen Artikel öffnen.",
  },
  {
    id: "photo-hunt", category: "play", name: "Foto-Schatzsuche",
    summary: "Mit der Kamera kleine Aufgaben lösen",
    detail: "Wählt in der Companion App eine Fotoaufgabe aus und sucht das passende Motiv. Für die Aufnahme braucht das Gerät Zugriff auf die Kamera.",
  },
  {
    id: "picture-quiz", category: "play", name: "Bilderquiz",
    summary: "Rätsel mit vertrauten Fotos lösen",
    detail: "Wähle am Handy ein Foto aus und ergänze eine Frage und die Auflösung. Am Tablet könnt ihr erst in Ruhe raten und dann die Antwort einblenden.",
  },
  {
    id: "word-guess", category: "play", name: "Wortraten",
    summary: "Buchstabe für Buchstabe zum Lösungswort",
    detail: "Wähle einzelne Buchstaben und decke das gesuchte Wort auf. Bei einem Videoanruf könnt ihr gemeinsam raten.",
  },
  {
    id: "sudoku", category: "play", name: "Sudoku",
    summary: "Zahlenrätsel allein oder zu zweit",
    detail: "Fülle die freien Felder im Zahlenraster aus. Während eines Videoanrufs könnt ihr dasselbe Rätsel gemeinsam lösen.",
  },
  {
    id: "mahjong", category: "play", name: "Mahjong",
    summary: "Gleiche Steine auf mehreren Ebenen finden",
    detail: "Tippe zwei gleiche, frei liegende Steine an, um sie wegzunehmen. So werden nach und nach weitere Steine frei. Wenn du nicht weiterkommst, hilft ein Tipp.",
  },
  {
    id: "pairs", category: "play", name: "Paare finden",
    summary: "Kartenpaare mit Motiven oder Familienfotos finden",
    detail: "Decke zwei Karten auf und merke dir, wo die Motive liegen. Du kannst mit drei oder sechs Paaren spielen oder Bilder aus dem Fotoalbum verwenden.",
  },
  {
    id: "solitaire", category: "play", name: "Solitär",
    summary: "Spielkarten vom Ass an nach Farben sortieren",
    detail: "Tippe zuerst auf eine Karte und dann auf ihren Zielstapel. Lege für jede Spielfarbe einen Stapel an, vom Ass bis zum König.",
  },
  {
    id: "arithmetic", category: "play", name: "Kopfrechnen",
    summary: "Kopfrechnen mit den vier Grundrechenarten",
    detail: "Beginne mit Plus und Minus bis 20 oder übe alle vier Rechenarten bis 100. In jeder Runde löst du zehn Aufgaben und wählst jeweils eine von drei Antworten.",
  },
  {
    id: "estimate", category: "play", name: "Schätzen",
    summary: "Die Anzahl bunter Bälle schätzen",
    detail: "Wie viele Bälle sind zu sehen? Wähle eine von drei Zahlen und zähle anschließend nach. Vor jeder Runde entscheidest du, ob du mit wenigen oder vielen Bällen üben möchtest.",
  },
  {
    id: "flags", category: "play", name: "Flaggenraten",
    summary: "Länder an ihren Flaggen erkennen",
    detail: "Zu welchem Land gehört die Flagge? Entscheide vor der Runde, ob du aus zwei oder vier Ländern wählen möchtest. Für die sechs Fragen gibt es kein Zeitlimit.",
  },
  {
    id: "knowledge", category: "play", name: "Wissensquiz",
    summary: "Fragen zu Natur, Küche, Reisen und Freizeit lösen",
    detail: "Wähle ein Thema und beantworte sechs Fragen im eigenen Tempo. Die Fragen sind schon auf dem Tablet, sodass ihr sofort loslegen könnt.",
  },
  {
    id: "proverbs", category: "play", name: "Sprichwörter",
    summary: "Bekannte Sprichwörter vervollständigen",
    detail: "Das Tablet zeigt den Anfang eines Sprichworts. Wähle die passende Fortsetzung aus zwei oder vier Vorschlägen. Vielleicht fällt euch noch eine andere Redensart dazu ein.",
  },
  {
    id: "seek", category: "play", name: "Suchbilder",
    summary: "Versteckte Dinge im Garten und im Hafen suchen",
    detail: "Wähle eine Szene und suche zum Beispiel das Vogelhaus im Garten. Tippe auf den Gegenstand im Bild. Bei Bedarf hilft ein Hinweis bei der Suche.",
  },
  {
    id: "sound-play", category: "play", name: "Geräusche",
    summary: "Alltagsgeräusche anhören und erraten",
    detail: "Wie klingt eine Fahrradklingel, wie eine Dampflok? Spiele sechs Geräusche einzeln ab oder starte eine Raterunde und ordne den Ton dem passenden Bild zu.",
  },
  {
    id: "word-groups", category: "play", name: "Wortgruppen",
    summary: "Wörter nach gemeinsamen Themen ordnen",
    detail: "Was haben Elbe, Rhein und Donau gemeinsam? Wähle zusammengehörige Wörter aus dem Feld. Du kannst mit drei Gruppen zu je drei Wörtern beginnen und später mit vier Gruppen spielen.",
  },
  {
    id: "movement", category: "health", name: "Bewegung",
    summary: "Angeleitete Übungen im Sitzen und Stehen",
    detail: "Wähle am Tablet eine Übung aus und folge den einzelnen Schritten. In der App für Angehörige stellst du die Sprachansagen und das Sprechtempo ein.",
  },
  {
    id: "activation", category: "play", name: "Aktivierung",
    summary: "Ideen zum Mitmachen und Erinnern",
    detail: "Stelle kurze Aufgaben und Gesprächsimpulse zusammen. Auf dem Gerät lassen sie sich einzeln und im eigenen Tempo durchgehen.",
  },
  {
    id: "biography", category: "family", name: "Biografiearbeit",
    summary: "Über vertraute Orte und Erlebnisse sprechen",
    detail: "Lege persönliche Themen in der Companion App an. Auf dem Tablet laden sie dazu ein, etwa über die Schulzeit oder einen früheren Wohnort zu erzählen.",
  },
  {
    id: "whatsapp", category: "family", name: "WhatsApp",
    summary: "WhatsApp Web in der Desktop-App öffnen",
    detail: "Verknüpfe WhatsApp über dein Smartphone. Die Kachel erscheint nur in einer Desktop-App von Hallo Inge mit WhatsApp-Unterstützung.",
  },
  {
    id: "providers", category: "family", name: "Meine Versorger",
    summary: "Kontakte zu Praxis, Pflege und Apotheke",
    detail: "Hinterlege Ansprechpersonen und Kontaktdaten in der Companion App. Auf dem Gerät stehen sie in einer eigenen Übersicht bereit.",
  },
  {
    id: "home-assistant", category: "daily", name: "Zuhause",
    summary: "Licht und Szenen mit Home Assistant steuern",
    detail: "Verbinde deine Home-Assistant-Instanz und wähle aus, welche Schalter, Szenen und Sensoren auf dem Tablet erscheinen.",
  },
  {
    id: "outfit", category: "daily", name: "Was ziehe ich an?",
    summary: "Kleidung passend zum Wetter auswählen",
    detail: "Reicht ein Pullover oder braucht es eine Regenjacke? Das Tablet zeigt, welche Kleidung zum Wetter passt. Den Ort stellst du am Handy für beide Wetteransichten ein.",
  },
  {
    id: "departures", category: "daily", name: "Abfahrtsmonitor",
    summary: "Die nächsten Busse und Bahnen im Blick",
    detail: "Wähle am Handy die Haltestelle in deiner Nähe aus. Auf dem Tablet siehst du die Linie, das Ziel und die Minuten bis zur Abfahrt. Wenn verfügbar, erscheinen aktuelle Prognosen.",
  },
  {
    id: "meal-plan", category: "daily", name: "Speiseplan",
    summary: "Mahlzeiten und Essenszeiten der Einrichtung ansehen",
    detail: "Verbinde am Handy den Speisekalender der Einrichtung über einen ICS-Link. Das Tablet zeigt die Gerichte nach Tagen sortiert, mit Uhrzeit und Speisesaal, sofern angegeben.",
  },
  {
    id: "instructions", category: "daily", name: "Meine Anleitungen",
    summary: "Eigene Anleitungen mit Bildern und Ton erstellen",
    detail: "Wie funktioniert die Kaffeemaschine zu Hause? Halte am Handy jeden Handgriff als eigenen Schritt fest. Fotos und gesprochene Hinweise helfen beim Nachmachen am Tablet.",
  },
  {
    id: "reader", category: "daily", name: "Lesen & Lupe",
    summary: "Texte mit der Kamera vergrößern",
    detail: "Halte einen Brief vor die Kamera. Auf dem Tablet kannst du den Text vergrößern oder vorlesen lassen. Zum Teilen mit Angehörigen nutze „Scannen“.",
  },
  {
    id: "scanner", category: "daily", name: "Scannen",
    summary: "Dokumente mit der Kamera erfassen",
    detail: "Richte die Kamera auf eine Seite und prüfe die Aufnahme auf dem Bildschirm. Die Dokumenteinstellungen findest du in der Companion App.",
  },
  {
    id: "clock", category: "daily", name: "Uhr",
    summary: "Die Uhrzeit in großer Schrift",
    detail: "Öffne die Uhr über das Hauptmenü. Die Anzeige lässt sich in den Uhreinstellungen der Companion App anpassen.",
  },
  {
    id: "brightness", category: "daily", name: "Helligkeit",
    summary: "Den Bildschirm heller oder dunkler stellen",
    detail: "Passe die Anzeige direkt am Gerät an. Ob sich die Helligkeit des Bildschirms regeln lässt, hängt von der Hardware ab.",
  },
  {
    id: "guide", category: "daily", name: "Anleitung",
    summary: "Die Bedienung Schritt für Schritt lernen",
    detail: "Die gesprochene Anleitung erklärt, wie du eine App öffnest, weiterblätterst und zum Hauptmenü zurückkehrst. Sie passt sich der gewählten Tippgeste an.",
  },
  {
    id: "medication-plan", category: "health", name: "Medikationsplan",
    summary: "Medikamente und Einnahmezeiten ansehen",
    detail: "Die Tagesansicht zeigt die Einträge aus dem hinterlegten Plan. Bei einer Verbindung mit ANABOX smart pflegst du den Plan dort. In der App für Angehörige kannst du ihn einsehen.",
  },
  {
    id: "medication-station", category: "health", name: "Medikamente stellen",
    summary: "Packungen und Fächer im Blick behalten",
    detail: "Die Kameraansicht hilft, Packungen und Fächer beim Vorbereiten zuzuordnen. Dafür müssen die Kamera und die Bereiche für die Fächer eingerichtet sein.",
  },
  {
    id: "medication-intake", category: "health", name: "Einnahmeerkennung",
    summary: "Einnahmetermine mit der Kamera begleiten",
    detail: "Die optionale Kameraerkennung dokumentiert Beobachtungen zu einem Termin. Eine eigene Rückmeldung und das Kameraergebnis bleiben getrennt.",
  },
  {
    id: "gait", category: "health", name: "Ganganalyse",
    summary: "Eine Gehstrecke mit der Kamera erfassen",
    detail: "Die App führt durch eine kurze Aufnahme und zeigt die Auswertung auf dem Gerät. Die Kamera muss den Gehbereich erfassen können.",
  },
  {
    id: "fall-detection", category: "health", name: "Sturzerkennung",
    summary: "Hinweise auf mögliche Stürze",
    detail: "Die optionale Funktion wertet Kamerabilder auf mögliche Sturzsituationen aus. Sie kann Ereignisse übersehen oder falsch einordnen und ersetzt keinen Notruf.",
  },
  {
    id: "assistant", category: "health", name: "Szenarien",
    summary: "Assistenzfunktionen einzeln ausprobieren",
    detail: "Im Wartungsmodus kannst du am Gerät ein vorbereitetes Szenario auswählen. Für kameragestützte Abläufe benötigt Hallo Inge eine eingerichtete Kamera.",
  },
];
