import {
  BookOpenTextIcon, CalendarHeartIcon, CardsIcon, ChartBarIcon, ChatCircleTextIcon,
  ChatTeardropTextIcon, CheckIcon, CoffeeIcon, CookingPotIcon, CouchIcon, CursorClickIcon,
  DevicesIcon, FilmSlateIcon, FlagCheckeredIcon, HandHeartIcon, HandTapIcon, HeadphonesIcon,
  HouseLineIcon, ImagesSquareIcon, MapTrifoldIcon, MoonStarsIcon, NewspaperClippingIcon,
  NewspaperIcon, PersonSimpleTaiChiIcon, PuzzlePieceIcon, ScreencastIcon, SimCardIcon,
  SubtitlesIcon, SunHorizonIcon, TelevisionIcon, TelevisionSimpleIcon, UserCirclePlusIcon,
  UserSquareIcon, UsersFourIcon, UsersThreeIcon, VideoCameraIcon, WifiHighIcon, WrenchIcon,
} from "@phosphor-icons/react/ssr";

export type Stage = {
  version: string;
  id: string;
  icon: typeof CheckIcon;
  label: string;
  title: string;
  text: string;
  items: string[];
  link?: { href: string; title: string };
};

const releaseVersion = "v0.1.0";
export const candidateVersion = `${releaseVersion} RC`;

export const stages: Stage[] = [
  {
    id: "candidate", version: candidateVersion, icon: CheckIcon, label: "Erreicht",
    title: "Erste Testversion",
    text: "Der Release-Kandidat für Hallo Inge 0.1.0 hat die ersten lokalen Tests bestanden.",
    items: [
      "Testkonten anlegen und Geräte koppeln",
      "Änderungen zwischen Tablet und Companion App übertragen",
      "Anrufe zwischen gekoppelten Geräten vermitteln",
    ],
  },
  {
    id: "testing", version: candidateVersion, icon: WrenchIcon, label: "Jetzt",
    title: "Tests vor dem Pilotbetrieb",
    text: "Wir testen mit erfundenen Daten. Für echte Patientendaten ist Hallo Inge noch nicht freigegeben.",
    items: [
      "Zugriffe und Einwilligungen mit getrennten Konten prüfen",
      "Einrichtung und Erinnerungen auf echten Geräten testen",
      "Netzausfälle und die Rückkehr zur vorherigen Version proben",
    ],
    link: { href: "/betrieb#datenschutz", title: "Mehr zum Datenschutz" },
  },
  {
    id: "pilot", version: releaseVersion, icon: UsersThreeIcon, label: "Als Nächstes",
    title: "Pilot mit einem Gerät",
    text: "Sobald alle sieben Prüfungen bestanden sind, startet eine Testgruppe mit einem festen Gerät und der Companion App im Browser.",
    items: [
      "Einen Termin in der Companion App eintragen und ändern",
      "Prüfen, ob die Erinnerung zur richtigen Zeit auf dem Gerät erscheint",
      "Den Termin am Gerät bestätigen und die Rückmeldung in der Companion App prüfen",
    ],
  },
  {
    id: "release", version: releaseVersion, icon: FlagCheckeredIcon, label: "Erster Release",
    title: "Hallo Inge für alle freigeben",
    text: "Vor der Freigabe werten wir den Pilotbetrieb aus. Ein Termin steht noch nicht fest.",
    items: [
      "Die Startzeit auf dem Tablet und auf langsameren Handys messen",
      "Die Bedienung mit großer Schrift und einem Screenreader testen",
      "Anrufe und Synchronisation nach einem Neustart überprüfen",
    ],
  },
];

// Sources: docs/roadmap.md and docs/roadmap-praxis.md in AvatarMediKi, 27 December 2026.
// Implementation and verification are independent of the proposed versions.
export const testLabels = {
  device: "Gerätetest offen",
  call: "Anruftest offen",
  practice: "Praxistest offen",
  provider: "Anbietertest offen",
  verified: "Im Browser getestet",
} as const;

export type Feature = Stage & {
  /** A documented gap means the original scope is only partly implemented. */
  remaining?: string;
  test:
    | { kind: "verified"; detail: string; result?: never }
    | { kind: Exclude<keyof typeof testLabels, "verified">; detail: string; result: string };
};

export const ideas: Feature[] = [
  {
    id: "offline", version: "v0.2.0", icon: WifiHighIcon, label: "Erste Updates",
    title: "Wenn das WLAN ausfällt",
    text: "Der letzte Tagesplan und ausgewählte Fotos bleiben bis zu 24 Stunden offline verfügbar. Nach einem Neustart klappt das nur, wenn die Geräte-App lokal installiert ist. Die Android-Version mit Webzugriff braucht zum Start eine Verbindung.",
    test: { kind: "verified", detail: "Im Android-Emulator war das gespeicherte Foto nach einem Neustart im Flugmodus sichtbar. Das offline gesendete Herz erschien nach dem Verbinden genau einmal am richtigen Bild in der Familienpost. Die Geräte-App lief über einen lokalen Server." },
    items: [
      "Den letzten Tagesplan und ausgewählte Fotos auch ohne Internet anzeigen",
      "In der Companion App zeigen, wann das Tablet zuletzt Änderungen empfangen hat",
      "Offline bestätigte Erinnerungen nach der Rückkehr ins Netz genau einmal übertragen",
      "Herzen für Fotos und Absagen einzelner Videorunden offline speichern, zurücknehmen und bei der nächsten Verbindung senden",
    ],
    link: { href: "/apps/calendar", title: "Kalender ansehen" },
  },
  {
    id: "family-help", version: "v0.3.0", icon: HandHeartIcon, label: "Erste Updates",
    title: "Mit einem Tipp um Hilfe bitten",
    text: "„Kann mir jemand ein Glas Wasser bringen?“ Ein Tipp genügt, um ausgewählte Angehörige um Hilfe zu bitten. Das ersetzt keinen Notruf.",
    test: { kind: "verified", detail: "Bei allen vier Arten von Bitten konnte nur eine von zwei Personen die Aufgabe übernehmen. Beide sahen, wer sich kümmert und wann die Aufgabe erledigt war. Ein drittes Konto ohne Zugriff sah die Bitte nicht." },
    items: [
      "Um einen Rückruf, etwas zu trinken, Gesellschaft oder Hilfe im Alltag bitten",
      "Gemeinsam festlegen, wer die Bitten erhält",
      "Offene Bitten auf der Startseite der Companion App übernehmen und am Tablet sehen, wer sich kümmert",
      "Eine Bitte zurücknehmen oder als erledigt markieren",
    ],
    link: { href: "/angehoerige#companion", title: "So hilft die Companion App" },
  },
  {
    id: "visits", version: "v0.4.0", icon: CalendarHeartIcon, label: "Erste Updates",
    title: "Wer kommt heute vorbei?",
    text: "„Kommt Leo vor oder nach dem Mittagessen?“ Im Tagesplan steht die Tageszeit neben seinem Foto.",
    test: { kind: "verified", detail: "Im iPad-Simulator wechselte der Besuch mit Kontaktfoto von 17.30 auf 18.15 Uhr Berliner Zeit. Bei der Prüfung beider Erinnerungszeiten wurde nur noch die neue gemeldet." },
    items: [
      "Beim Eintragen eines Besuchs ein Kontaktfoto auswählen",
      "Neben der Uhrzeit auch „nach dem Mittagessen“ oder „am Abend“ anzeigen",
      "Wenn sich ein Besuch verschiebt, die neue Uhrzeit hervorheben",
    ],
    link: { href: "/apps/calendar", title: "Zum Kalender" },
  },
  {
    id: "night", version: "v0.5.0", icon: MoonStarsIcon, label: "Erste Updates",
    title: "Nachts bleibt das Tablet dunkel",
    text: "Zur Schlafenszeit pausiert die Diashow. Wer nachts auf das Tablet tippt, sieht auf Wunsch kurz eine gedimmte Uhr.",
    test: {
      kind: "device",
      result: "Die simulierte Anzeige ging nach einer Minute aus, wachte beim Anruf auf und ging nach dem Auflegen wieder aus. Ein Tipp zeigte 15 Sekunden lang die Uhr, ein zweiter gab die Bedienung frei.",
      detail: "Aktiviere die Nachtruhe und warte auf jedem Tablet eine Minute ohne Eingabe. Geht das Display aus? Rufe an, lege auf und prüfe, ob das Tablet aufwacht und sich anschließend auch per Berührung bedienen lässt.",
    },
    items: [
      "Für Werktage und Wochenenden eigene Ruhezeiten einstellen",
      "Die Diashow pausieren und den Bildschirm ganz ausschalten, wenn das Gerät es unterstützt",
      "Auf Wunsch mit einem Tipp kurz eine gedimmte Uhr einblenden",
    ],
    link: { href: "/apps/brightness", title: "Helligkeit anpassen" },
  },
  {
    id: "day-review", version: "v0.5.0", icon: SunHorizonIcon, label: "Erste Updates",
    title: "Der automatische Tagesrückblick",
    text: "Nach dem Abendessen zeigt der Rückblick auf Wunsch Mias neues Foto und erinnert an den Besuch am nächsten Morgen.",
    test: { kind: "verified", detail: "In der gebauten Geräte-App startete der Rückblick um 15 Uhr auf der freien Startseite. Ein simulierter Anruf bekam Vorrang. Nach dem Ablehnen ließ sich der Rückblick wieder bedienen. Mit aktiver Nachtruhe blieb er aus." },
    items: [
      "Den Tag auf Wunsch jeden Abend automatisch zusammenfassen",
      "Auswählen, ob Fotos, Grüße und Termine im Rückblick erscheinen",
      "Uhrzeit und Anzeigedauer in der Companion App festlegen",
    ],
    link: { href: "/apps/calendar", title: "Zum Kalender" },
  },
  {
    id: "family-time", version: "v0.6.0", icon: ChatCircleTextIcon, label: "Nächste Schritte",
    title: "Vom Foto zum gemeinsamen Spiel",
    text: "Im Einzelanruf können beide Seiten dasselbe Familienfoto oder Video anschauen. Die Person in der Companion App steuert die Wiedergabe.",
    test: { kind: "verified", detail: "Zwei Chrome-Fenster spielten das Familienvideo bei gedrosseltem Download ab. Nach einem um gut vier Sekunden verzögerten Start per Tipp lagen beide weniger als eine Zehntelsekunde auseinander. Pause, zehn Sekunden zurück und Wiederholen funktionierten. Der Test bei schwachem Empfang steht unter „Ohne WLAN über Mobilfunk anrufen“ noch aus." },
    items: [
      "Direkt auf ein Foto mit einem Herz oder einem kurzen Sprachgruß antworten",
      "Fotos oder Videos mit einem Tipp im laufenden Videoanruf zeigen",
      "Das Video vom Handy aus für beide starten, pausieren oder zurückspulen",
      "Aus ausgewählten Familienfotos ein gemeinsames Bilderquiz zusammenstellen",
    ],
    link: { href: "/apps/picture-quiz", title: "Bilderquiz kennenlernen" },
  },
  {
    id: "photo-albums", version: "v0.6.0", icon: ImagesSquareIcon, label: "Nächste Schritte",
    title: "Fotoalben zum Blättern oder als Diashow",
    text: "Die Urlaubsbilder wechseln automatisch. Im Album mit den Klassenfotos blätterst du selbst. Bis zu 16 Alben sind möglich.",
    test: { kind: "verified", detail: "Beim Übertragen von 60 Fotos simulierten wir 14 Sekunden ohne Netz und eine verlorene Serverantwort. Danach zeigte das Tablet im Browsertest jedes Foto genau einmal und in der richtigen Reihenfolge." },
    items: [
      "In der Companion App mehrere Alben anlegen und die Bilder darin sortieren",
      "Für jedes Album wählen, ob die Bilder automatisch wechseln oder man selbst blättert",
      "Den Fortschritt je Datei sehen. Wenn der Browser einen Netzausfall meldet, wartet der Upload bis zu einer Minute auf die Verbindung.",
    ],
    link: { href: "/apps/photos", title: "Zum Fotoalbum" },
  },
  {
    id: "controls", version: "v0.7.0", icon: HandTapIcon, label: "Nächste Schritte",
    title: "Mit Stimme und vier Tasten",
    text: "Die Foto-App lässt sich per Stimme öffnen und anschließend mit vier Tasten bedienen.",
    test: {
      kind: "device",
      result: "Alle sechs geprüften Ansagen passten zur Auswahl. Bei neun schnellen Eingaben mit simulierten Tasten wurde nur die letzte Auswahl angesagt. Die Wiederholung startete die richtige Ansage neu.",
      detail: "Wechsle mit den echten Tasten vor und zurück, auch mehrmals schnell hintereinander. Fordere die Ansage erneut an. Ist sie gut zu hören und passt sie zur letzten Auswahl?",
    },
    items: [
      "Eine App per Sprache öffnen und mit vier Tasten weiterbedienen",
      "Auf Wunsch vorlesen, welche Schaltfläche gerade ausgewählt ist",
      "Persönliche Einstellungen für Schrift, Ansagen und Tasten gemeinsam speichern",
    ],
    link: { href: "/bedienung#anpassung", title: "Bedienung ausprobieren" },
  },
  {
    id: "photo-buttons", version: "v0.7.0", icon: UserSquareIcon, label: "Nächste Schritte",
    title: "Fototasten für die Lieblingsaktionen",
    text: "Ein Druck auf Annas Foto ruft sie an. Die Taste daneben startet den Lieblingssender. Alle vier Tasten lassen sich frei belegen.",
    test: {
      kind: "device",
      result: "Vier Testbilder lösten die zugeordneten Aktionen für Anruf, Radio, Fotos und Fernsehen aus. Die vier Felder waren im A4-Druckbogen jeweils 65 mm breit. Der Seitenrand beträgt 12 mm.",
      detail: "Drucke die vier Bilder auf A4 bei 100 % ohne Seitenanpassung. Miss die Breite, lege jedes Bild auf die passende Taste und löse alle vier Aktionen aus. Prüfe Sitz und Zuordnung.",
    },
    items: [
      "In der Companion App jeder Taste ein Foto, einen Namen und eine Aktion zuweisen",
      "Einen Kontakt anrufen, ein Fotoalbum öffnen oder einen bestimmten Radiosender einschalten",
      "Die Belegung am Bildschirm ausprobieren und passende Bilder für externe Tasten ausdrucken",
    ],
    link: { href: "/bedienung#anpassung", title: "Bedienung ausprobieren" },
  },
  {
    id: "captions", version: "v0.8.0", icon: SubtitlesIcon, label: "Nächste Schritte",
    title: "Beim Videoanruf mitlesen",
    text: "Du kannst mitlesen, was die andere Person auf Deutsch sagt. Die Erkennung läuft auf deinem Gerät und kann Wörter verwechseln.",
    test: {
      kind: "call",
      result: "In vier lokalen Videoanrufen erschien nur der Text der Gegenseite. Die ersten Wörter kamen nach rund 1 bis 1,4 Sekunden. Namen, Zeiten und Verneinungen stimmten am Satzende, einzelne andere Wörter waren falsch. Nach dem Auflegen verschwand der Text.",
      detail: "Aktiviere im Einzelanruf die deutschen Untertitel. Sprecht abwechselnd in Ruhe und mit Hintergrundgeräuschen. Prüft auf beiden Seiten Status, Lesbarkeit, Verzögerung, Namen, Uhrzeiten und Verneinungen. Erscheint nur die Gegenseite und verschwindet der Text nach dem Auflegen?",
    },
    items: [
      "Im Anruf „Untertitel“ wählen und beim ersten Mal mit „Deutsch laden“ etwa 50 MB herunterladen",
      "Schriftgröße und Kontrast direkt im Anruf ändern",
      "Beiden Seiten anzeigen, wann Untertitel aktiv sind, und das Gesprächsprotokoll nicht speichern",
    ],
    link: { href: "/funktionen/videoanrufe", title: "Videoanrufe kennenlernen" },
  },
  {
    id: "letters", version: "v0.9.0", icon: BookOpenTextIcon, label: "Nächste Schritte",
    title: "Briefe vorlesen lassen",
    text: "Die Lupe erkennt gedruckten Text direkt auf dem Tablet. Ein Tipp auf einen Absatz startet das Vorlesen.",
    test: {
      kind: "device",
      result: "Eine simulierte Kamera erfasste zwei Musterbriefe mit je zwei Kontraststufen. Alle vier Texte wurden erkannt. Im Test mit simulierter Sprachausgabe stimmten zwölf Satzmarkierungen und vier Wiederholungen.",
      detail: "Lies mit der eingebauten Kamera verschiedene Musterbriefe bei Tageslicht und bei schwächerem Licht ein. Folge beim Zuhören der Markierung und wiederhole einen Satz. Stimmen Text, Stimme und Markierung überein?",
    },
    items: [
      "Eine Seite mit der Kamera erfassen und einen Absatz antippen",
      "Das Lesetempo ändern oder den letzten Satz wiederholen",
      "Den Text direkt auf dem Tablet erkennen und die Aufnahme beim Schließen verwerfen",
    ],
    link: { href: "/apps/reader", title: "Lesen & Lupe ansehen" },
  },
  {
    id: "setup", version: "v1.0.0", icon: HouseLineIcon, label: "Einrichtung & Geräte",
    title: "Vom Auspacken zum ersten Anruf",
    text: "Der Leitfaden begleitet die Familie bis zum Probeanruf. Für die WLAN-Einrichtung am Raspberry Pi gibt es einen QR-Code für Android-Handys mit Web Bluetooth.",
    test: {
      kind: "device",
      result: "Der QR-Code ließ sich erzeugen und lesen. Im Test mit simuliertem Bluetooth und WLAN übernahm der Raspberry-Pi-Empfänger die WPA3-Daten nach Bestätigung. Nach einem simulierten Neustart verband er sich wieder.",
      detail: "Scanne den QR-Code am Raspberry Pi mit einem Android-Handy. Übertrage die WLAN-Daten über Bluetooth und bestätige den Wechsel. Starte den Pi neu und prüfe, ob er im neuen Netz erreichbar bleibt.",
    },
    items: [
      "Tablet und Handy Schritt für Schritt koppeln und das erste Kontaktfoto auswählen",
      "Das WLAN-Passwort per Bluetooth vom Android-Handy übertragen oder am Gerät eingeben",
      "Im Probeanruf Bild und Ton prüfen und das Auflegen üben, ohne jemanden anzurufen",
      "Die Einrichtung nach einer Pause an derselben Stelle fortsetzen",
    ],
    link: { href: "/apps/guide", title: "Zur Anleitung auf dem Gerät" },
  },
  {
    id: "platforms", version: "v1.1.0", icon: DevicesIcon, label: "Einrichtung & Geräte",
    title: "Mehr Tablets und die Apps fürs Handy",
    text: "Auf einem zweiten Tablet bleiben die Apps in der gewohnten Reihenfolge. In der Companion App können Angehörige Einladungen öffnen und auf Wunsch einen Hinweis bekommen, wenn jemand um einen Rückruf oder Hilfe bittet.",
    test: {
      kind: "device",
      result: "Im Android-Emulator blieb die Anmeldung nach dem Update erhalten. Nach dem Neustart war das erste Profil aktiv. Der Profilwechsel sowie die simulierten Kamera- und Tonspuren funktionierten. Auf dem iPad-Simulator gelangen Einladung, Rückkehr aus dem Hintergrund und Drehung. Simulierte Mitteilungen öffneten das berechtigte Profil.",
      detail: "Aktualisiere die angemeldete App auf echten Geräten mit iOS und Android. Wechsle das Profil und teste Kamera und Mikrofon. Sende einen Rückrufwunsch und eine Alltagsbitte. Prüfe in der App und auf dem Sperrbildschirm, wer den Hinweis erhält und ob Antippen die richtige Anfrage öffnet. Die Apps sind noch nicht für die Stores freigegeben.",
    },
    items: [
      "Kamera, Ton und externe Tasten am Tablet prüfen",
      "Ein zweites Gerät mit demselben Profil verbinden",
      "Beim Gerätewechsel die gewohnte Reihenfolge der Apps übernehmen",
      "Ergebnisse je Modell und Version in diesem Browser festhalten",
      "Einladungslinks bei geöffneter und geschlossener App nutzen",
      "Benachrichtigungen für Rückrufe und Alltagsbitten pro Anmeldung ein- oder ausschalten",
    ],
    link: { href: "/geraete", title: "Geräte vergleichen" },
  },
  {
    id: "family-profile", version: "v1.1.0", icon: UserCirclePlusIcon, label: "Einrichtung & Geräte",
    title: "Einladung öffnen und Profil gestalten",
    text: "Lea fügt ihre Einladung in der Companion App ein und gestaltet ihr Kontaktbild mit Farben und Stichworten. Die Anmeldung mit Apple oder Google ist optional.",
    test: {
      kind: "provider",
      result: "Zwei Einladungen führten nach simulierter Anmeldung mit Apple und Google jeweils zur richtigen Familie und zum richtigen Profil. Eine im zweiten Tab eingelöste Einladung ließ sich nicht erneut annehmen.",
      detail: "Öffne zwei verschiedene Einladungen, eine mit einem echten Apple-Konto und eine mit einem Google-Konto. Prüfe nach jeder Anmeldung den Familiennamen und das ausgewählte Profil.",
    },
    items: [
      "Den Einladungscode aus einer Nachricht übernehmen und mit dem vollständigen Link der Gruppe beitreten",
      "Mit Apple oder Google anmelden, wenn der Anbieter eingerichtet ist",
      "Einen Avatar auf dem Gerät mit Stichworten und Farben gestalten",
    ],
    link: { href: "/angehoerige#companion", title: "Die Companion App kennenlernen" },
  },
  {
    id: "omat-tv", version: "v1.1.0", icon: TelevisionSimpleIcon, label: "Einrichtung & Geräte",
    title: "Hallo Inge TV schaltet für den Anruf um",
    text: "Bei einem Anruf kann die TV-Box über HDMI-CEC zum Gespräch wechseln und anschließend zum Fernsehprogramm zurückkehren.",
    test: {
      kind: "device",
      result: "In zwölf simulierten Abläufen für HDMI, TV-Programm und Standby nahm nur die richtige Karte den Anruf an. Die TV-Box sendete nach dem Auflegen die passenden Befehle und respektierte eine manuelle Quellenwahl.",
      detail: "Aktiviere HDMI-CEC. Rufe einmal bei laufendem Programm und einmal im Standby an. Die fremde Karte darf nicht abheben. Nimm mit der passenden Karte an und lege auf. Kehren Bild und Ton zur vorherigen Quelle oder der Fernseher in den Standby zurück?",
    },
    items: [
      "Einen Raspberry Pi als TV-Box anschließen und die TV-Steuerung Schritt für Schritt einrichten und testen",
      "Auf Wunsch den Fernseher einschalten und bei einem Anruf zum passenden HDMI-Eingang wechseln",
      "Anrufe per Fernbedienung, Drehregler oder mit der NFC-Karte der anrufenden Person annehmen",
      "Nach dem Auflegen zur letzten Quelle zurückkehren oder den Fernseher ausschalten, wenn er vorher aus war",
    ],
    link: { href: "/geraete#geraete", title: "Hallo Inge auf dem Fernseher ansehen" },
  },
  {
    id: "pointer", version: "v1.2.0", icon: CursorClickIcon, label: "Einrichtung & Geräte",
    title: "Zeig mir, wo ich tippen muss",
    text: "Ein Angehöriger markiert im freigegebenen Browserfenster eine Stelle mit einem Kreis. Wer vor dem Tablet sitzt, tippt selbst.",
    test: { kind: "verified", detail: "In einem lokalen Videoanruf trafen 15 Markierungen auf fünf Bildschirmgrößen die gewählte Stelle. Klicks auf die schwarzen Ränder blieben wirkungslos. Nach dem Widerruf erschienen keine weiteren Markierungen." },
    items: [
      "Das Zeigen während eines Gesprächs am Tablet erlauben",
      "Eine Stelle kurz hervorheben, ohne die Taste auszulösen",
      "Die Markierung mit einem Tipp ausblenden und die Freigabe beim Auflegen beenden",
    ],
    link: { href: "/funktionen/videoanrufe#unterstuetzung", title: "Hilfe im Videoanruf ansehen" },
  },
  {
    id: "share-screen", version: "v1.2.0", icon: ScreencastIcon, label: "Einrichtung & Geräte",
    title: "Vom Handy aus den Bildschirm teilen",
    text: "Im Einzelanruf kann Lea den Weg zur Familienfeier auf einer Karte zeigen. Während der Freigabe ersetzt der Bildschirm ihr Kamerabild.",
    test: {
      kind: "call",
      result: "Am Computer gelang der Wechsel von der Kamera zum Testbild und zurück. Nach 45 Sekunden ohne Antwort war ein neuer Versuch möglich. Chrome 113 im Android-Emulator bot keine Freigabe an. Im iPhone-Simulator blieb die Auswahl in Safari offen.",
      detail: "Notiere auf iPhone und Android den Browser. Teile ein unpersönliches Testbild, stoppe die Freigabe und prüfe das Kamerabild auf der Gegenseite. Notiere fehlende Unterstützung getrennt. Versuche es nach 45 Sekunden ohne Antwort erneut.",
    },
    items: [
      "Den Bildschirm im Einzelanruf aus einem unterstützten Browser freigeben",
      "Auf beiden Geräten sichtbar machen, wessen Bildschirm geteilt wird",
      "Die Freigabe jederzeit stoppen und beim Auflegen automatisch beenden",
    ],
    link: { href: "/funktionen/videoanrufe#unterstuetzung", title: "Hilfe im Videoanruf ansehen" },
  },
  {
    id: "assistant-usage", version: "v1.2.0", icon: ChartBarIcon, label: "Einrichtung & Geräte",
    title: "Wie oft nutze ich den Sprachassistenten?",
    text: "Die freiwillige Übersicht am Gerät zeigt für jeden der letzten 30 Tage, wie oft der Sprachassistent genutzt wurde. Gesprächsinhalte bleiben außen vor.",
    test: { kind: "verified", detail: "Im iPad-Simulator öffnete sich das Teilen-Menü. Übergeben wurden nur Überschrift und Tageszahlen. Wir brachen den Versand ab. Nach zwei Minuten waren die Zahlen gesperrt und das PIN-Feld leer." },
    items: [
      "Die Nutzung des KI-Sprachassistenten für die letzten 30 Tage zusammenfassen",
      "Die Gespräche pro Tag zählen und die Inhalte privat halten",
      "Die Zahlen über das Gerätemenü teilen oder durch Ausschalten der Statistik löschen",
      "Videokontakten mit einer eigenen PIN Leserechte am Gerät geben und wieder entziehen",
    ],
    link: { href: "/betrieb#datenschutz", title: "Mehr zum Datenschutz" },
  },
  {
    id: "recipes", version: "v1.3.0", icon: CookingPotIcon, label: "Familie & Community",
    title: "Vom Rezept zur Einkaufsliste",
    text: "Für den Apfelkuchen fehlen noch zwei Zutaten. Sie lassen sich direkt aus dem Rezept auf die freigegebene Einkaufsliste setzen.",
    test: {
      kind: "practice",
      result: "Nach dem Abwählen einer Zutat zeigten beide Ansichten dieselben zwei Zutaten. Die Vorlesefunktion pausierte die Testaufnahme und setzte sie an derselben Stelle fort. Auch Wiederholen und Schrittwechsel funktionierten.",
      detail: "Gib die Einkaufsliste frei und backt zu zweit nach einem Rezept. Vergleicht die ausgewählten Zutaten auf beiden Geräten. Sind die Schritte beim Arbeiten gut zu hören und lassen sie sich pausieren, fortsetzen und wiederholen?",
    },
    items: [
      "Ein Rezept mit Foto und gesprochenen Tipps aus der Familie anlegen",
      "Fehlende Zutaten auswählen und gemeinsam zur Einkaufsliste hinzufügen",
      "Beim Backen jeden Schritt einzeln anzeigen oder vorlesen lassen",
    ],
    link: { href: "/apps/shopping-list", title: "Einkaufsliste ansehen" },
  },
  {
    id: "family-paper", version: "v1.4.0", icon: NewspaperClippingIcon, label: "Familie & Community",
    title: "Die Familienzeitung zum Frühstück",
    text: "Das erste Tor beim Fußball, die Tomaten vom Balkon und ein Urlaubsgruß kommen in eine gemeinsame Ausgabe mit bis zu zwölf Beiträgen.",
    test: {
      kind: "practice",
      result: "Zwei Browserprofile erstellten je einen Beitrag. Nach der Veröffentlichung ließ sich am simulierten Tablet vor- und zurückblättern. Beide Beiträge passten mit Bild und 22-Punkt-Schrift auf je eine A4-Seite mit 12 mm Rand.",
      detail: "Erstellt zu zweit je einen Beitrag mit Bild und veröffentlicht die Ausgabe. Blättert am Tablet in beide Richtungen. Druckt auf A4 bei 100 % und prüft Lesbarkeit, Bildränder und Seitenumbrüche.",
    },
    items: [
      "Über die Woche Fotos und kurze Beiträge für die nächste Ausgabe sammeln",
      "Gemeinsam die Titelseite gestalten und vor dem Teilen eine Vorschau ansehen",
      "Die fertige Ausgabe auf dem Tablet durchblättern oder in großer Schrift ausdrucken",
    ],
    link: { href: "/apps/photos", title: "Zum Fotoalbum" },
  },
  {
    id: "memory-map", version: "v1.5.0", icon: MapTrifoldIcon, label: "Familie & Community",
    title: "Eine Landkarte voller Erinnerungen",
    text: "Ein Tipp auf das frühere Zuhause öffnet ein Foto und eine kurze Aufnahme mit der Geschichte dazu.",
    test: { kind: "verified", detail: "Nach dem Widerruf verschwand die geöffnete Geschichte beim nächsten Abruf nach rund 20 Sekunden. Das Foto verschwand und die laufende Aufnahme stoppte. Ein zweites Profil hatte keinen Zugriff." },
    items: [
      "Einen Ort von Hand auf der Karte markieren",
      "Ein Foto ergänzen und eine kurze Erinnerung dazu einsprechen",
      "Je Geschichte Kontakte auswählen und den Zugriff für das gesamte Geräteprofil erlauben",
    ],
    link: { href: "/apps/biography", title: "Biografiearbeit kennenlernen" },
  },
  {
    id: "community", version: "v1.6.0", icon: PuzzlePieceIcon, label: "Familie & Community",
    title: "Neue Apps aus der Community",
    text: "Vier Vorlagen lassen sich vor dem Übernehmen ausprobieren. Bei einem Update zeigt Hallo Inge, welche Zugriffsrechte neu hinzukommen.",
    test: {
      kind: "practice",
      result: "In der Handy- und Desktopansicht zeigte die Vorschau die zusätzlichen Rechte. Nach „Update ablehnen“ blieben die bisherige Version und ihre Rechte auch nach dem Neuladen erhalten.",
      detail: "Zeige einer Testperson die Vorschau und ein Update mit zusätzlichen Rechten. Kann sie die Änderungen ohne Hilfe erklären und das Update ablehnen? Lade die Seite neu und prüfe, dass keine zusätzlichen Rechte aktiv sind.",
    },
    items: [
      "Vorlagen für eigene Karten, Spiele und Listen bereitstellen",
      "Unter „Anwendungen“ weitere Community-Apps mit interaktiven Beispielen vorstellen",
      "Bei einem Update hervorheben, welche Berechtigungen neu dazukommen",
    ],
    link: { href: "/apps?category=extras", title: "Erweiterungen ausprobieren" },
  },
  {
    id: "feedback", version: "v1.6.0", icon: ChatTeardropTextIcon, label: "Familie & Community",
    title: "Fehler melden und Ideen vorschlagen",
    text: "Wenn ein Foto fehlt oder eine Taste schwer zu finden ist, kannst du in der Companion App eine Nachricht vorbereiten. Du verschickst sie selbst über dein E-Mail-Programm.",
    test: { kind: "verified", detail: "In Handy- und Desktopansicht stimmten Empfänger, Betreff und Nachricht für Ideen und Fehlermeldungen mit der Vorschau überein. Umlaute und Zeilenumbrüche blieben erhalten. Es wurde keine E-Mail verschickt." },
    items: [
      "Direkt in der Companion App zwischen Fehlermeldung und Wunsch wählen",
      "Beschreiben, was passiert ist oder was im Alltag helfen würde",
      "Vor dem Absenden prüfen, welche Angaben an uns gehen",
    ],
  },
  {
    id: "omat-cards", version: "v1.7.0", icon: CardsIcon, label: "Im Wohnzimmer",
    title: "Hallo Inge Cards für Anrufe, Musik und Apps",
    text: "Eine Karte mit dem Foto der Tochter startet einen Anruf, sobald sie auf dem NFC-Leser liegt. Nimmt man sie herunter, endet das Gespräch.",
    test: {
      kind: "device",
      result: "Acht Karten öffneten am simulierten Leser jeweils einmal die richtige Ansicht. Beim Abnehmen kehrte die App zurück. Unbekannte Karten lösten nichts aus. Alle acht Vorlagen passten mit 54 × 85,6 mm auf eine A4-Seite.",
      detail: "Drucke die Karten auf A4 bei 100 %, klebe die NFC-Aufkleber auf und ordne jede Karte einzeln zu. Lege sie auf den ACR122U. Startet die richtige Aktion und erscheint beim Abnehmen die vorherige Ansicht?",
    },
    items: [
      "Eigene Karten mit Fotos und großer Beschriftung in der Companion App gestalten und ausdrucken",
      "NFC-Karten und Aufkleber mit einem ACR122U-Leser unter Linux verwenden",
      "Jeder Karte einen Kontakt, ein Familienalbum, Musik, einen Radiosender oder eine App zuordnen",
      "Beim Abnehmen der Karte die Aktion beenden und zur vorherigen Ansicht zurückkehren",
    ],
    link: { href: "/apps", title: "Apps für die Karten entdecken" },
  },
  {
    id: "living-room-demo", version: "v1.7.0", icon: CouchIcon, label: "Im Wohnzimmer",
    title: "Interaktive Wohnzimmer-Demo",
    text: "Im virtuellen Wohnzimmer kannst du vor der Auswahl von Zubehör selbst ausprobieren, wie sich Tablet und Fernseher bedienen lassen.",
    test: { kind: "verified", detail: "Die deutsche und die englische Demo wurden im Browser getestet. Die Tasten, Karten und Anrufe sind simuliert." },
    items: [
      "In einem virtuellen Wohnzimmer zwischen Tablet und Fernseher wechseln",
      "Denselben Probeanruf per Touch, Sprache, Drehregler, Fototaste oder NFC-Karte starten",
      "Eine Karte auf den virtuellen Leser legen und beim Abnehmen sehen, wie das Fernsehprogramm zurückkehrt",
    ],
    link: { href: "/bedienung#wohnzimmer", title: "Wohnzimmer-Demo ausprobieren" },
  },
  {
    id: "live-tv", version: "v1.8.0", icon: TelevisionIcon, label: "Im Wohnzimmer",
    title: "Live-TV mit einer Taste",
    text: "Ein Druck auf das Senderlogo startet das Liveprogramm von Das Erste oder ZDF. Beide Sender lassen sich auch auf Fototasten legen.",
    test: {
      kind: "device",
      result: "In acht Versuchen bei Tablet- und TV-Größe starteten beide Sendertasten ein lokales Testbild mit Prüfton. Dieselbe Taste stoppte die Wiedergabe und öffnete die vorherige Ansicht. Die echten Programme stehen noch aus.",
      detail: "Starte Das Erste und ZDF jeweils auf dem Tablet und dem Fernseher. Prüfe Bild und Ton bei jedem Sender. Drücke dieselbe Taste erneut und vergleiche die Ansicht mit dem Ausgangspunkt.",
    },
    items: [
      "Lieblingssender wie Das Erste und ZDF in der Companion App auswählen",
      "Einen Sender auf eine Kachel oder eine Fototaste legen und das Livebild sofort starten",
      "Mit derselben Taste die Wiedergabe beenden und zur vorherigen Ansicht zurückkehren",
    ],
    link: { href: "/geraete#geraete", title: "Hallo Inge auf dem Fernseher ansehen" },
  },
  {
    id: "tv-library", version: "v1.8.0", icon: FilmSlateIcon, label: "Im Wohnzimmer",
    title: "Die neueste Folge aus der Mediathek",
    text: "Neben der neuesten Ausgabe bleibt eine angefangene Folge mit Lesezeichen sichtbar, solange der Sender sie anbietet.",
    test: {
      kind: "provider",
      result: "Für ARD, ZDF und MDR blieben je zwei lokale Testfolgen auch nach erneutem Laden auswählbar. Nach dem Anspielen der neuen Folge setzte die ältere mit Bild und Ton höchstens 8 Millisekunden neben der gespeicherten Stelle fort.",
      detail: "Starte bei ARD, ZDF und MDR je eine Folge und notiere beim Stoppen die Zeit. Spiele die nächste Folge an, sobald sie erscheint. Sind beide noch auswählbar? Setze die alte Folge fort und prüfe Bild, Ton und Position.",
    },
    items: [
      "In der Companion App zwischen zwei Ausgaben der tagesschau, heute journal und heute journal update wählen",
      "Bis zu sechs eigene HTTPS-Links zu MP4- oder WebM-Videos als Kacheln hinterlegen",
      "Die Kachel automatisch aktualisieren, sobald eine neue Folge erscheint",
      "Eine angefangene Folge an derselben Stelle fortsetzen, auch wenn schon eine neue da ist",
      "Nach Titel oder Sendereihe suchen und bis zu acht weitere Reihen aus den Mediatheken auswählen",
    ],
    link: { href: "/apps/youtube", title: "Filme und Playlists ansehen" },
  },
  {
    id: "local-news", version: "v1.8.0", icon: NewspaperIcon, label: "Im Wohnzimmer",
    title: "Die Lokalzeitung als Diashow",
    text: "Wann öffnet das Freibad? Die Diashow zeigt Überschriften und Kurztexte einer ausgewählten Lokalzeitung in großer Schrift.",
    test: {
      kind: "practice",
      result: "Bei drei Bildschirmgrößen und mit bis zu 115 % Textgröße funktionierten 6, 12 und 20 Sekunden pro Meldung. Nach einer 30-sekündigen Pause und dem Zurückblättern war die richtige Meldung sichtbar.",
      detail: "Lass eine Person am Tablet selbst das Lesetempo wählen, eine Meldung pausieren, weiterblättern und zurückkehren. Kann sie den Beitrag in Ruhe zu Ende lesen und ohne Hilfe wiederfinden?",
    },
    items: [
      "Eine verfügbare Lokalzeitung in der Companion App auswählen",
      "Die Diashow über eine eigene Taste starten und das Lesetempo einstellen",
      "Bei einer Meldung anhalten oder zur vorherigen Nachricht zurückblättern",
    ],
    link: { href: "/apps/news", title: "Zur Nachrichten-App" },
  },
  {
    id: "coffee", version: "v1.9.0", icon: CoffeeIcon, label: "Im Wohnzimmer",
    title: "Mittwochs zur digitalen Kaffeerunde",
    text: "Vier Freunde treffen sich mittwochs um drei. Die Videorunde lässt sich für 4, 8, 12, 26 oder 52 Wochen eintragen. Eine Absage betrifft nur den gewählten Termin.",
    test: { kind: "verified", detail: "Drei Browser nahmen mit Testbild und Testton an der Kaffeerunde teil. Absage und erneute Zusage erschienen nach jeweils rund 30 Sekunden in beiden offenen Gästekalendern. Der Folgetermin blieb unverändert." },
    items: [
      "Einen wiederkehrenden Termin mit einem festen Kreis von Gästen anlegen",
      "Im Kalender der Gäste die Einladung anzeigen und im geöffneten Dashboard an den Termin erinnern",
      "Mit einem Tastendruck anrufen oder eine einzelne Runde absagen und die Absage wieder zurücknehmen",
    ],
    link: { href: "/funktionen/videoanrufe#gemeinsam", title: "Gemeinsame Aktivitäten ansehen" },
  },
  {
    id: "shared-exercises", version: "v1.9.0", icon: PersonSimpleTaiChiIcon, label: "Im Wohnzimmer",
    title: "Im Videoanruf gemeinsam üben",
    text: "Anna und ihr Vater sehen sich im Anruf und machen die Bewegungen aus einem gemeinsam ausgewählten Video nach.",
    test: { kind: "verified", detail: "Bei allen drei Übungen empfingen beide Browser das Bild der Gegenseite und erkannten die gesprochenen Testsätze. Pausieren, Zurückspulen und Wiederholen funktionierten. Nach dem Schließen blieb der Anruf verbunden. Bild und Stimmen waren simuliert. Wie gut ihr euch über die Lautsprecher versteht, müsst ihr am Gerät prüfen." },
    items: [
      "Drei kurze Handübungen oder ein eigenes Video aus der Familienpost auswählen",
      "Das Video auf beiden Geräten gleichzeitig starten, anhalten und wiederholen",
      "Sich auch beim Üben sehen und miteinander sprechen",
    ],
    link: { href: "/apps/movement", title: "Bewegungsübungen ansehen" },
  },
  {
    id: "audiobooks", version: "v1.10.0", icon: HeadphonesIcon, label: "Im Wohnzimmer",
    title: "Hörbücher mit automatischem Lesezeichen",
    text: "Wenn der Einschlaftimer das Hörbuch stoppt, bleibt die letzte Stelle auf dem Gerät gespeichert. Am nächsten Abend geht es dort weiter.",
    test: {
      kind: "device",
      result: "Nach drei Browserstarts setzte das erste Profil die Aufnahme an derselben Stelle in Kapitel 2 fort. Ein zweites Profil startete mit derselben simulierten Karte in Kapitel 1.",
      detail: "Notiere Kapitel und Spielzeit mitten im Hörbuch. Nimm die Karte ab, starte das Gerät neu und lege dieselbe Karte wieder auf. Hörst du im selben Kapitel an der gespeicherten Stelle weiter?",
    },
    items: [
      "Hörbücher mit Titelbild und einer Hörprobe ins persönliche Regal stellen",
      "Beim Pausieren oder Abnehmen der Karte die letzte Hörposition für jedes Buch speichern",
      "Mit einer Taste weiterhören und bei Bedarf zum Kapitelanfang springen oder einen Einschlaftimer stellen",
    ],
    link: { href: "/funktionen/fotos-musik-radio", title: "Medienangebote ansehen" },
  },
  {
    id: "video-greetings", version: "v1.11.0", icon: VideoCameraIcon, label: "In Kontakt bleiben",
    title: "Videogrüße zum Wunschtermin",
    text: "Die Enkel nehmen am Vorabend ein Geburtstagslied auf. Ab der gewählten Uhrzeit erscheint der Gruß beim nächsten Abruf im Album.",
    test: { kind: "verified", detail: "Im Browser ließen sich Aufnahme und Vorschau mit Testkamera und Teststimme prüfen. Der Android-Emulator war zur Versandzeit offline. Nach dem Verbinden erschienen Name und Foto. Bild und Ton starteten erst nach dem Antippen. Ein anderes Profil hatte keinen Zugriff." },
    items: [
      "Ein kurzes Video in der Companion App aufnehmen und vor dem Versenden ansehen",
      "Person, Tag und Uhrzeit auswählen und den Versand bis dahin ändern oder absagen",
      "Am Gerät das Foto des Absenders anzeigen und den Gruß erst auf Wunsch abspielen",
    ],
    link: { href: "/angehoerige#companion", title: "Die Companion App kennenlernen" },
  },
  {
    id: "mobile-data", version: "v1.12.0", icon: SimCardIcon, label: "In Kontakt bleiben",
    title: "Ohne WLAN über Mobilfunk anrufen",
    text: "Wenn das Tablet Mobilfunk erkennt, kann es die Videoqualität reduzieren und große Foto-Downloads bis zur nächsten WLAN-Verbindung verschieben.",
    test: {
      kind: "device",
      result: "Eine simulierte SIM stellte einen Download von 2,2 MB bis zum WLAN zurück. Beim selben sechssekündigen Testclip sank die empfangene Videodatenmenge im Sparmodus von 726 auf 356 kB. Beim gemeinsamen Film lagen die beiden Player höchstens 0,18 Sekunden auseinander.",
      detail: "Rufe mit SIM-Tablet und mobilem Router an. Vergleiche Empfang und Verbrauch. Erkennt das Tablet den Router als WLAN? Öffne im Sparmodus eine große Datei. Vergleiche bei schwachem Empfang das Familienvideo auf beiden Geräten nach Start per Tipp, Pause, Zehn-Sekunden-Sprung und Wiederholung.",
    },
    items: [
      "Den Datensparmodus für die mobile Verbindung einschalten",
      "Beim Einrichten den Empfang prüfen und einen Probeanruf über Mobilfunk starten",
      "Auf Wunsch die Videoqualität anpassen und große Downloads bis zur nächsten WLAN-Verbindung verschieben",
    ],
    link: { href: "/geraete", title: "Geräte vergleichen" },
  },
  {
    id: "omat-treffpunkt", version: "v2.0.0", icon: UsersFourIcon, label: "In Kontakt bleiben",
    title: "Hallo Inge Treffpunkt für Pflegeeinrichtungen",
    text: "Die Einrichtung plant die Woche und lädt zu jedem Treffen bis zu sieben Profile ein. Die Teilnehmenden können sich aus ihrem Zimmer zuschalten.",
    test: {
      kind: "call",
      result: "Drei Browser übertrugen Bild und Testtöne in alle sechs Richtungen. Nachdem eine Person die Runde verlassen hatte, blieben die beiden anderen verbunden.",
      detail: "Starte als Moderator eine Runde mit zwei eingeladenen Geräten in getrennten Räumen. Sprecht reihum. Sehen und verstehen sich alle ohne störendes Echo? Lasst eine Person austreten und prüft, ob die anderen verbunden bleiben.",
    },
    items: [
      "Ein gemeinsames Wochenprogramm für die Einrichtung zusammenstellen",
      "Einladungen automatisch im persönlichen Kalender anzeigen und mit einer Taste teilnehmen",
      "Für jedes Treffen einen von allen freigegebenen Videokontakt als Moderation einladen",
    ],
    link: { href: "/apps/activation", title: "Ideen zum Mitmachen ansehen" },
  },
];

// Keep the walkthrough in the same order as the five sessions in docs/roadmap-praxis.md.
export const practiceGroups = [
  {
    id: "check-account",
    title: "Konto, Tablet und Netzwerk",
    preparation: "Halte einen Raspberry Pi mit Bluetooth, ein Test-WLAN, Android und ein iPhone oder iPad bereit. Für die Mitteilungen müssen die Apps eingerichtet sein.",
    features: ["setup", "family-profile", "platforms", "night"],
  },
  {
    id: "check-calls",
    title: "Anrufe über zwei Netze",
    preparation: "Nutze WLAN und eine getrennte Mobilfunkverbindung. Testet in verschiedenen Räumen. Für die Gruppenrunde braucht ihr eine dritte Person.",
    features: ["captions", "share-screen", "mobile-data", "omat-treffpunkt"],
  },
  {
    id: "check-family",
    title: "Familienalltag und Verständlichkeit",
    preparation: "Teste zu zweit mit Handy und Tablet. Lass die andere Person die Bedienung zunächst ohne Hilfe ausprobieren. Halte einen Drucker bereit.",
    features: ["recipes", "family-paper", "community", "local-news"],
  },
  {
    id: "check-controls",
    title: "Tasten, Karten und Vorlesen",
    preparation: "Du brauchst die externen Tasten, eine deutsche Stimme, Kamera, Drucker, NFC-Aufkleber und den Kartenleser.",
    features: ["controls", "photo-buttons", "letters", "omat-cards", "audiobooks"],
  },
  {
    id: "check-tv",
    title: "Fernseher und Mediathek",
    preparation: "Verbinde die TV-Box und den Kartenleser. Starte die Mediathekfolgen frühzeitig, damit du später die nächste Folge prüfen kannst.",
    features: ["omat-tv", "live-tv", "tv-library"],
  },
];
