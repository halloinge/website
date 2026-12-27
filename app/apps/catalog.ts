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
  id: string;
  name: string;
  category: keyof typeof categories;
  summary: string;
  detail: string;
  preview?: string;
  source?: Exclude<keyof typeof sources, "builtin">;
};

// The bundled apps use the device menu IDs. Hallo Inge's two catalog packages
// and the GitHub example have separate, URL-friendly slugs.
export const apps: StoreApp[] = [
  {
    id: "call", category: "family", name: "Anrufen", preview: "anrufen",
    summary: "Videoanrufe mit vertrauten Menschen",
    detail: "Wähle die Kontakte in der Companion App aus. Auf dem Tablet genügt ein Tipp auf das Foto. Für Videoanrufe brauchen beide Seiten Kamera und Mikrofon.",
  },
  {
    id: "radio", category: "media", name: "Radio", preview: "radio",
    summary: "Lieblingssender direkt einschalten",
    detail: "Stelle eine kurze Senderliste zusammen. Auf dem Gerät startet der gewünschte Sender mit einem Tipp. Zum Hören braucht Hallo Inge eine Internetverbindung.",
  },
  {
    id: "calendar", category: "daily", name: "Kalender", preview: "kalender",
    summary: "Termine und Erinnerungen im Blick",
    detail: "Trage den nächsten Besuch mit Uhrzeit und Ort ein. Du kannst auch einen Kalender im ICS-Format einbinden und festlegen, wann Hallo Inge erinnert.",
  },
  {
    id: "weather", category: "daily", name: "Wetter", preview: "wetter",
    summary: "Temperatur und Tagesverlauf vor Ort",
    detail: "Hinterlege den Ort in der Companion App. So lässt sich schon beim Frühstück nachsehen, ob am Nachmittag Regen angesagt ist.",
  },
  {
    id: "photos", category: "family", name: "Fotoalbum", preview: "fotos",
    summary: "Familienfotos als Album oder Diashow",
    detail: "Lade Fotos in der Companion App hoch und ergänze eine Bildunterschrift. Auf dem Tablet kannst du durch das Album blättern oder eine Diashow starten.",
  },
  {
    id: "painting", category: "play", name: "Malen", preview: "malen",
    summary: "Frei zeichnen und Motive ausmalen",
    detail: "Wähle eine Vorlage oder beginne mit einer leeren Fläche. Beim Videoanruf könnt ihr auch zusammen malen und das fertige Bild speichern.",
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
    id: "music-making", category: "play", name: "Musizieren",
    summary: "Klavier, Glockenspiel und Trommeln",
    detail: "Tippe auf die farbigen Tasten, um ein Instrument zu spielen. Während eines Videoanrufs könnt ihr euch mit zwei Instrumenten begleiten.",
  },
  {
    id: "spotify", category: "media", name: "Musik", preview: "musik",
    summary: "Ausgewählte Spotify-Playlists abspielen",
    detail: "Füge in der Companion App Links zu Spotify-Playlists hinzu. Auf dem Tablet erscheinen sie mit Titel und Cover. Die Wiedergabe erfolgt über Spotify.",
  },
  {
    id: "youtube", category: "media", name: "Filme",
    summary: "Videos und Playlists von YouTube",
    detail: "Stelle einzelne Videos oder ganze Playlists für das Gerät zusammen. Die Wiedergabe über YouTube benötigt eine Internetverbindung.",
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
    detail: "Bereite in der Companion App Bilder und passende Fragen vor. Auf dem Tablet erscheint ein Foto mit den möglichen Antworten.",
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
    id: "movement", category: "health", name: "Bewegung", preview: "bewegung",
    summary: "Angeleitete Übungen im Sitzen und Stehen",
    detail: "Wähle in der Companion App Übungen, Dauer und Intensität aus. Das Tablet zeigt die einzelnen Schritte und gibt Hinweise dazu.",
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
    id: "reader", category: "daily", name: "Lesen & Lupe",
    summary: "Texte mit der Kamera vergrößern",
    detail: "Halte einen Brief vor die Kamera. In der vergrößerten Ansicht kannst du einzelne Abschnitte genauer ansehen.",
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
    detail: "Die Tagesansicht zeigt die Einträge aus dem hinterlegten Plan. Änderungen am Plan erfolgen in der Companion App.",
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
    detail: "Wähle am Gerät ein vorbereitetes Szenario aus. Für kameragestützte Abläufe benötigt Hallo Inge eine eingerichtete Kamera.",
  },
];
