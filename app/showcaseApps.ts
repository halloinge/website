export type ShowcaseApp = {
  id: string;
  name: string;
  shortName?: string;
  eyebrow: string;
  title: string;
  summary: string;
  tabletText: string;
  companionText: string;
  tabletImage: string;
  companionImage: string;
  tabletAlt: string;
  companionAlt: string;
};

export const showcaseApps: ShowcaseApp[] = [
  {
    id: "wetter",
    name: "Wetter",
    eyebrow: "Ein Blick genügt",
    title: "Das Wetter – groß, ruhig und verständlich.",
    summary:
      "Auf dem Tablet bleiben Temperatur und Wetterlage sofort erfassbar. In der Companion App wird dafür nur der passende Ort hinterlegt.",
    tabletText: "Temperatur, Wetterlage und Tagesverlauf ohne Kleingedrucktes.",
    companionText: "Wähle am Handy den Ort für die Wetteranzeige.",
    tabletImage: "/screenshots/omat-wetter.webp",
    companionImage: "/screenshots/companion-einfach-wetter.webp",
    tabletAlt: "Die Wetter-App von Hallo Inge auf dem Tablet mit 23 Grad und leicht bewölktem Himmel in Leipzig.",
    companionAlt: "Die Companion App auf einem Smartphone mit der Wettereinstellung für Leipzig.",
  },
  {
    id: "radio",
    name: "Radio",
    eyebrow: "Lieblingssender bereit",
    title: "Radio hören ohne Sendersuche.",
    summary:
      "Die gewünschten Sender stehen als große Kacheln bereit. Auswahl und Reihenfolge lassen sich bequem in der Companion App pflegen.",
    tabletText: "Eindeutige Senderkacheln, große Ziele und ein klarer Rückweg.",
    companionText: "Sender auswählen, sortieren und regionale Vorschläge ergänzen.",
    tabletImage: "/screenshots/omat-radio.webp",
    companionImage: "/screenshots/companion-einfach-radio.webp",
    tabletAlt: "Die Radio-App von Hallo Inge mit großen Kacheln für Deutschlandfunk, DLF Kultur und WDR 2.",
    companionAlt: "Die Companion App mit Deutschlandfunk und WDR 2 als ausgewählten Sendern.",
  },
  {
    id: "musik",
    name: "Musik",
    eyebrow: "Vertraute Musik",
    title: "Lieblingsmusik mit einem Fingertipp.",
    summary:
      "Hallo Inge zeigt nur die freigegebenen Spotify-Playlists. So bleibt die Auswahl überschaubar, während Angehörige sie jederzeit anpassen können.",
    tabletText: "Wenige vertraute Playlists mit Cover und gut lesbarem Namen.",
    companionText: "Playlist-Links hinzufügen, benennen und in die richtige Reihenfolge bringen.",
    tabletImage: "/screenshots/omat-musik.webp",
    companionImage: "/screenshots/companion-einfach-musik.webp",
    tabletAlt: "Die Musik-App von Hallo Inge mit drei großen Spotify-Playlist-Kacheln.",
    companionAlt: "Die Companion App mit der Playlist Lieblingslieder.",
  },
  {
    id: "kalender",
    name: "Kalender",
    shortName: "Termine",
    eyebrow: "Der Tag im Blick",
    title: "Termine dort, wo sie gebraucht werden.",
    summary:
      "Heute anstehende Termine erscheinen mit Zeit, Ort und Erinnerung. In der Companion App lassen sie sich vollständig vorbereiten.",
    tabletText: "Tagesübersicht mit großen Uhrzeiten und klaren Erinnerungen.",
    companionText: "Termine, Orte und Vorlauf pflegen oder einen ICS-Kalender anbinden.",
    tabletImage: "/screenshots/omat-kalender.webp",
    companionImage: "/screenshots/companion-einfach-kalender.webp",
    tabletAlt: "Der Kalender von Hallo Inge mit den Terminen Kaffee mit Anna und Spaziergang mit Thomas.",
    companionAlt: "In der App für Angehörige ist Kaffee mit Anna um 15:30 Uhr eingetragen.",
  },
  {
    id: "bewegung",
    name: "Bewegung",
    eyebrow: "Sanft aktiv bleiben",
    title: "Bewegung, die sich an den Menschen anpasst.",
    summary:
      "Der Bewegungscoach zeigt jede Übung auf dem Tablet. Am Handy kannst du die Sprachansagen und das Sprechtempo einstellen.",
    tabletText: "Große Übungskarten, Sprachhinweise und gut sichtbare Sicherheitshinweise.",
    companionText: "Sprachansagen, Sprechtempo und Übungstöne einstellen.",
    tabletImage: "/screenshots/omat-bewegung.webp",
    companionImage: "/screenshots/companion-einfach-bewegung.webp",
    tabletAlt: "Der Bewegungscoach von Hallo Inge mit drei einfachen Übungen und großen Startflächen.",
    companionAlt: "In der App für Angehörige sind die Sprachansagen eingeschaltet und das Sprechtempo ist auf „Ruhig“ gestellt.",
  },
  {
    id: "malen",
    name: "Malen",
    eyebrow: "Einfach kreativ",
    title: "Malen ohne Werkzeugleiste und Menüs.",
    summary:
      "Große Farben und Flächen laden direkt zum Ausmalen ein. Über die Companion App wird die Anwendung sichtbar gemacht und passend einsortiert.",
    tabletText: "Farbe antippen, Fläche berühren – mehr muss niemand wissen.",
    companionText: "Malen im Hauptmenü aktivieren und an die gewünschte Stelle schieben.",
    tabletImage: "/screenshots/omat-malen.webp",
    companionImage: "/screenshots/companion-einfach-malen.webp",
    tabletAlt: "Die Mal-App von Hallo Inge mit einer bunt ausgemalten Blume und großer Farbauswahl.",
    companionAlt: "In der Companion App ist Malen für das Tablet eingeschaltet.",
  },
  {
    id: "fotos",
    name: "Fotos",
    eyebrow: "Erinnerungen teilen",
    title: "Persönliche Fotos füllen den Bildschirm.",
    summary:
      "Auf dem Tablet steht das Bild im Mittelpunkt. In der Companion App laden Angehörige neue Erinnerungen hoch und steuern die Diashow.",
    tabletText: "Durch die Bilder blättern und einen kurzen Gruß aufnehmen.",
    companionText: "Fotos hinzufügen, beschriften und die automatische Wiedergabe einstellen.",
    tabletImage: "/screenshots/omat-fotos.webp",
    companionImage: "/screenshots/companion-einfach-fotos.webp",
    tabletAlt: "Die Fotogalerie von Hallo Inge mit einem großen Foto eines herbstlichen Bergsees.",
    companionAlt: "Die App für Angehörige zeigt das Foto „Bergsee im Herbst“ und die Taste „Beschreibung bearbeiten“.",
  },
  {
    id: "anrufen",
    name: "Anrufen",
    eyebrow: "Verbindung leicht gemacht",
    title: "Vertraute Menschen direkt erreichen.",
    summary:
      "Foto und Name reichen für den Anruf. Die Companion App verwaltet die verfügbaren Kontakte, ohne das Tablet komplizierter zu machen.",
    tabletText: "Große Kontaktkarten zeigen Foto und Namen. Ein Tipp startet den Videoanruf.",
    companionText: "Kontakte auswählen, sortieren und Telefonkontakte ergänzen.",
    tabletImage: "/screenshots/omat-anrufen.webp",
    companionImage: "/screenshots/companion-einfach-anrufen.webp",
    tabletAlt: "Die Anruf-App von Hallo Inge mit großen Fotokarten für Anna, Thomas und Ingrid.",
    companionAlt: "Die Companion App mit Anna und Thomas als Kontakte.",
  },
];

// Keep the full appointment list visible in the paired phone and tablet previews.
export const showcaseById = Object.fromEntries(showcaseApps.map(app => [
  app.id,
  app.id === "kalender" ? {
    ...app,
    companionImage: "/screenshots/companion-kalender.webp",
  } : app,
]));
