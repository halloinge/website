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
  test: { kind: keyof typeof testLabels; detail: string; result?: string };
};

export const ideas: Feature[] = [
  {
    id: "offline", version: "v0.2.0", icon: WifiHighIcon, label: "Erste Updates",
    title: "Wenn das WLAN ausfällt",
    text: "Der letzte Tagesplan und ausgewählte Fotos bleiben bis zu 24 Stunden offline verfügbar. Nach einem Neustart klappt das nur, wenn die Geräte-App lokal installiert ist. Die Android-Version mit Webzugriff braucht zum Start eine Verbindung.",
    test: {
      kind: "device",
      result: "Ein gespeichertes Foto und ein vorgemerktes Herz überstanden zwei Browserneustarts ohne Serververbindung. Nach der Rückkehr ins Netz kam das Herz genau einmal an.",
      detail: "Das Tablet ohne WLAN neu starten, das Foto öffnen und ein Herz senden. Nach dem Verbinden muss es genau einmal in der Familien-App erscheinen.",
    },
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
    test: {
      kind: "practice",
      result: "Nach dem Verschieben zeigte die Tablet-Ansicht im Browser das richtige Kontaktfoto, die Tageszeit und die neue Uhrzeit für Berlin. Der alte Termin verschwand.",
      detail: "Am gekoppelten Tablet einen Besuch verschieben lassen. Foto und Ortszeit prüfen und darauf achten, dass zur alten Zeit keine Erinnerung kommt.",
    },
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
      result: "Nach einer Minute ohne Eingabe sendete die App ein Signal zum Ausschalten. Bei einem simulierten Anruf folgte das Signal zum Aufwecken.",
      detail: "Auf jedem Tablet prüfen, ob der Bildschirm tatsächlich ausgeht, bei einem Anruf aufwacht und sich per Berührung bedienen lässt.",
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
    test: {
      kind: "device",
      result: "Im Browser zeigte der Rückblick im eingestellten Zeitfenster zwei Termine und ein Foto. Vor und nach dem Zeitfenster sowie während der simulierten Nachtruhe blieb er aus.",
      detail: "Das Tablet zur Startzeit auf der Startseite lassen. Während des Rückblicks anrufen und prüfen, ob der Anruf Vorrang hat. Mit Nachtruhe wiederholen.",
    },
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
    test: {
      kind: "call",
      result: "Zwei Browser spielten einen Testfilm im laufenden Videoanruf ab. Trotz gedrosseltem Download auf einer Seite blieben Start, Pause, Zehn-Sekunden-Sprung und Wiederholung synchron.",
      detail: "Dasselbe Video über WLAN und Mobilfunk ansehen. Auf beiden Geräten Start, Pause und Zurückspringen vergleichen, auch bei schwachem Empfang.",
    },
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
    test: {
      kind: "practice",
      result: "Bei 48 Fotos haben wir einen kurzen Netzausfall und eine verlorene Serverantwort simuliert. Alle Bilder kamen genau einmal an. Auch die umgekehrte Reihenfolge im Album stimmte.",
      detail: "Bei einem größeren Upload das WLAN länger ausschalten. Nach dem Verbinden nur fehlende Bilder erneut senden. Anzahl und Reihenfolge im Album prüfen.",
    },
    items: [
      "In der Companion App mehrere Alben anlegen und die Bilder darin sortieren",
      "Für jedes Album wählen, ob die Bilder automatisch wechseln oder man selbst blättert",
      "Den Fortschritt je Datei sehen und bei Verbindungsfehlern bis zu zwei automatische Wiederholungen nutzen",
    ],
    link: { href: "/apps/photos", title: "Zum Fotoalbum" },
  },
  {
    id: "controls", version: "v0.7.0", icon: HandTapIcon, label: "Nächste Schritte",
    title: "Mit Stimme und vier Tasten",
    text: "Die Foto-App lässt sich per Stimme öffnen und anschließend mit vier Tasten bedienen.",
    test: {
      kind: "device",
      result: "Beim Wechsel zwischen vier Tasten im Browser entsprach der Text für die simulierte Sprachausgabe jeweils der ausgewählten Taste.",
      detail: "Mit echten Tasten und lokaler deutscher Stimme vorwärts und rückwärts navigieren. Ansage und Auswahl auch nach schnellem Wechsel vergleichen.",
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
      result: "Die Druckvorschau erzeugte für vier Fototasten eine A4-Seite. Jedes Bildfeld war im Layout 65 Millimeter breit.",
      detail: "In Originalgröße ausdrucken, auf die Tasten legen und jede Belegung am Gerät auslösen. Bild und Aktion müssen zusammenpassen.",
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
    text: "Wer beim Anruf ein Wort verpasst, kann den letzten Satz als Untertitel mitlesen. Das Gerät braucht dafür ein passendes Sprachmodell.",
    test: {
      kind: "call",
      result: "Bei simulierter Spracherkennung sahen beide Seiten den Untertitelstatus. Der erkannte Text blieb lokal und verschwand beim Beenden.",
      detail: "Die lokale deutsche Spracherkennung antwortete im Testbrowser nicht. Mit installiertem Sprachpaket in Ruhe und bei Hintergrundgeräuschen prüfen, ob die Gegenseite richtig verstanden wird.",
    },
    items: [
      "Untertitel während des Gesprächs mit einem Tipp einschalten",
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
      result: "Die lokale Texterkennung las denselben digitalen Musterbrief in drei Schriftgrößen mit unterschiedlichem Kontrast fehlerfrei.",
      detail: "Gedruckte Briefe mit der eingebauten Kamera bei unterschiedlichem Licht erfassen. Beim Vorlesen auf die markierte Zeile achten.",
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
      result: "Der Datenaustausch zwischen Handy und Empfänger lief mit simuliertem Bluetooth und WLAN.",
      detail: "Am Raspberry Pi den Code mit einem Android-Handy scannen, WLAN-Daten über Bluetooth übertragen und den Wechsel ins neue Netz bestätigen.",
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
      result: "Einladungen funktionierten auf simuliertem iPhone und iPad mit iOS 27.3 und im Android-14-Emulator.",
      detail: "Auf echten Geräten Profilwechsel, Kamera und Ton, Push-Zustellung und ein Update mit bestehender Anmeldung prüfen. Die Apps sind noch nicht für die Stores freigegeben.",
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
      result: "Die Rückkehr zur Einladung wurde mit simulierten Anmeldeanbietern getestet.",
      detail: "Eine Einladung mit einem echten Apple-Konto und eine weitere mit einem Google-Konto öffnen. Nach der Anmeldung müssen jeweils die richtige Familie und das richtige Profil erscheinen.",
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
      result: "Im automatischen Test nahm nur die passende Kontaktkarte einen Anruf an.",
      detail: "Am Fernseher Kartenleser und HDMI-Wechsel prüfen. Nach dem Auflegen soll der Fernseher zum Programm oder in den Standby zurückkehren.",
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
      result: "Im lokalen Browseranruf ersetzte ein künstliches Testbild die Kamera. Nach dem Beenden sah die Gegenseite wieder das Kamerabild.",
      detail: "Auf iPhone und Android die Freigabe versuchen. Browser und Ergebnis festhalten. Falls die Freigabe möglich ist, nach dem Beenden die Rückkehr zur Kamera prüfen.",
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
    test: {
      kind: "device",
      result: "Freigeben, Entziehen und Löschen funktionierten im Browser. Die geöffnete Übersicht sperrte sich nach zwei Minuten und leerte das PIN-Feld.",
      detail: "Am Gerät die automatische Sperre abwarten. Danach erneut öffnen und im Teilen-Menü prüfen, dass nur Tageszahlen angeboten werden. Den Versand abbrechen.",
    },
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
      result: "Zwei Familienkonten und das gekoppelte Geräteprofil sahen dieselben drei Zutaten auf der Einkaufsliste. Auch beim doppelten Senden entstand jeder Eintrag nur einmal.",
      detail: "Zu zweit ein Rezept nachbacken. Die Liste an beiden Geräten vergleichen und prüfen, ob Lautstärke, Pausen und Wiederholung der gesprochenen Schritte passen.",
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
      result: "Zwei Testkonten gestalteten eine Ausgabe. Eine ältere Fassung konnte neuere Änderungen nicht überschreiben. Beide Seiten kamen in der Familienpost an. Der PDF-Ausdruck hatte zwei A4-Seiten mit 22 Punkt großem Text.",
      detail: "Die Ausgabe am Tablet vor und zurück blättern und auf Papier drucken. Lesbarkeit, Seitenumbrüche und abgeschnittene Bilder prüfen.",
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
      result: "Die Einkaufsliste war nur für das freigegebene Geräteprofil erreichbar. Nach dem Entzug wurde auch ein bereits vorbereiteter Schreibzugriff abgewiesen.",
      detail: "Familien die Vorschau ohne Hilfestellung zeigen. Erkennen sie zusätzliche Rechte bei einem Update und können sie die Freigabe ablehnen?",
    },
    items: [
      "Vorlagen für eigene Karten, Spiele und Listen bereitstellen",
      "Weitere Community-Apps mit interaktiven Beispielen im App-Store vorstellen",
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
      result: "Acht Karten passten in der Druckvorschau auf eine A4-Seite. Jede Testkarte maß im Layout 54 × 85,6 Millimeter.",
      detail: "In Originalgröße drucken, NFC-Aufkleber zuordnen und jede Karte auflegen. Beim Abnehmen muss die vorherige Ansicht wieder erscheinen.",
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
      result: "Die Senderlisten für Das Erste und ZDF enthielten fünf beziehungsweise zwei Varianten des Videostreams.",
      detail: "Beide Sender auf Tablet und Fernseher starten. Bild und Ton prüfen und mit einem zweiten Tastendruck zur vorherigen Ansicht zurückkehren.",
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
      result: "Die Medienadressen für aktuelle Folgen von ARD, ZDF und MDR waren erreichbar. Ein lokaler Testfilm ließ sich an der gespeicherten Stelle fortsetzen, sofern der Server Teilabrufe unterstützte.",
      detail: "Bei allen drei Sendern eine Folge beginnen und unterbrechen. Nach Erscheinen der nächsten Folge die ältere fortsetzen und Bild, Ton und Position prüfen.",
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
      result: "Vier aktuelle MDR-Meldungen liefen mit 6, 12 und 20 Sekunden pro Seite. Die Pause hielt die Meldung fest. Vor- und Zurückblättern führte wieder zur richtigen Nachricht.",
      detail: "Eine Person am Tablet selbst das Lesetempo wählen lassen. Kann sie die Meldung zu Ende lesen und nach einer Pause wiederfinden?",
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
    test: {
      kind: "call",
      result: "Alle drei Übungen liefen in zwei Browsern synchron. Während Start, Pause, Zurückspulen und Wiederholen empfingen beide Seiten weiter Testbild und Testton des Anrufs.",
      detail: "Auf zwei Geräten gemeinsam üben. Prüfen, ob man die andere Person während aller drei Übungen sieht und versteht und nach dem Schließen verbunden bleibt.",
    },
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
      result: "Nach dem Stoppen und Neuladen im Browser setzte die Testaufnahme an der gespeicherten Stelle bei 2,66 Sekunden wieder ein.",
      detail: "Die Karte mitten im Kapitel abnehmen. Das Gerät neu starten, dieselbe Karte auflegen und die Stelle vergleichen.",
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
    test: {
      kind: "device",
      result: "Im Browser ließ sich ein Gruß mit Testkamera aufnehmen und vorab ansehen. Vor der Versandzeit war er gesperrt. Nach einer Netzpause spielte ihn nur das berechtigte Geräteprofil ab.",
      detail: "Auf dem Handy mit Ton aufnehmen und eine Uhrzeit festlegen. Das Tablet über diesen Zeitpunkt hinaus offline lassen. Nach dem Verbinden die Familienpost öffnen und Bild und Ton prüfen.",
    },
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
      result: "Bei simuliertem SIM-Empfang wartete ein 2,8 MB großes Video im Datensparmodus. Mit gemeldetem WLAN wurde es geladen.",
      detail: "Je einen Anruf mit SIM-Tablet und mobilem Router führen. Empfang und Datenverbrauch prüfen. Der Router kann wie gewöhnliches WLAN erscheinen.",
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
      result: "Bei der moderierten Runde empfingen alle drei Browser Bild und Ton von beiden anderen. Nach dem Austritt einer Person blieben die übrigen verbunden. Kamera und Mikrofon waren simuliert.",
      detail: "Eine Runde auf drei echten Geräten moderieren. Beim Beitreten und Verlassen auf Verständlichkeit, Echo und flüssiges Bild achten.",
    },
    items: [
      "Ein gemeinsames Wochenprogramm für die Einrichtung zusammenstellen",
      "Einladungen automatisch im persönlichen Kalender anzeigen und mit einer Taste teilnehmen",
      "Für jedes Treffen einen von allen freigegebenen Videokontakt als Moderation einladen",
    ],
    link: { href: "/apps/activation", title: "Ideen zum Mitmachen ansehen" },
  },
];
