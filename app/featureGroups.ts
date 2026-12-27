import { UsersThreeIcon, HeartbeatIcon, MusicNotesIcon, WrenchIcon } from '@phosphor-icons/react/ssr';
export const featureGroups = [
  {
    label: "Verbindung",
    title: "Familie & Kommunikation",
    icon: UsersThreeIcon,
    items: [
      [
        "Videoanrufe",
        "Vertraute Kontakte mit einem großen, eindeutigen Bedienelement anrufen.",
      ],
      [
        "Automatische Anrufannahme",
        "Optional nimmt Hallo Inge einen eingehenden Videoanruf nach einer Wartezeit an.",
      ],
      [
        "Gruppengespräche",
        "Videoanrufe lassen sich zu einer Konferenz mit bis zu acht Personen erweitern.",
      ],
      [
        "Fotos aus der Familie",
        "Persönliche Bilder erscheinen übersichtlich in einer eigenen, leicht bedienbaren Galerie.",
      ],
      [
        "Kontakte & Versorger",
        "Angehörige, Ärzt:innen, Pflege und weitere Ansprechpersonen bleiben schnell erreichbar.",
      ],
      [
        "WhatsApp",
        "In der Desktop-App kann WhatsApp als geschützter eigener Bereich eingebunden werden.",
      ],
      [
        "Hinweise & Mitteilungen",
        "Wichtige Informationen können gut sichtbar auf dem Gerät angezeigt werden.",
      ],
      [
        "KI-Sprachdialog",
        "Mit Hallo Inge sprechen, Fragen stellen und Funktionen auf Wunsch per Stimme öffnen und bedienen.",
      ],
    ],
  },
  {
    label: "Unterstützung",
    title: "Gesundheit & Alltag",
    icon: HeartbeatIcon,
    items: [
      [
        "Medikationsplan",
        "Die geplanten Medikamente und Einnahmezeiten des Tages klar im Blick behalten.",
      ],
      [
        "Einnahmeerinnerungen",
        "Hallo Inge erinnert zur richtigen Zeit und führt ruhig durch die Medikamenteneinnahme.",
      ],
      [
        "KI-gestützte Einnahmeerkennung",
        "Optional kann die Kamera die Einnahme begleiten und den Vorgang dokumentieren.",
      ],
      [
        "Sturzerkennung",
        "Eine optionale kamerabasierte Erkennung kann auf mögliche Sturzsituationen hinweisen.",
      ],
      [
        "Persönlicher Kalender",
        "Termine, Erinnerungen und externe Kalenderfeeds erscheinen in einer einfachen Tagesansicht.",
      ],
      [
        "Tagesroutinen & Check-ins",
        "Wiederkehrende Fragen und Aufgaben unterstützen dabei, den Tag selbstständig zu strukturieren.",
      ],
      [
        "Aktivierung",
        "Individuell geplante Impulse regen zum Erzählen, Erinnern und Mitmachen an.",
      ],
      [
        "Bewegungscoach",
        "Sanfte, verständlich erklärte Übungen fördern Bewegung im Sitzen oder Stehen.",
      ],
      [
        "Biografiearbeit",
        "Persönliche Themen und Erinnerungen schaffen Gesprächsanlässe und Orientierung.",
      ],
      [
        "Wetter & Uhr",
        "Aktuelle Wetterinformationen, Uhrzeit und Tagesbezug in besonders klarer Darstellung.",
      ],
      [
        "Smart Home",
        "Lichter, Szenen und Rollläden steuern sowie Sensorzustände und Warnungen anzeigen.",
      ],
      [
        "ANABOX-Anbindung",
        "Unterstützung für den smarten Medikamentenkalender und kompatible ANABOX-Geräte.",
      ],
    ],
  },
  {
    label: "Freude",
    title: "Medien & Beschäftigung",
    icon: MusicNotesIcon,
    items: [
      ["Radio", "Ausgewählte Radiosender mit großen, einfachen Abspielknöpfen hören."],
      [
        "Musik mit Spotify",
        "Vorbereitete Playlists ohne die Komplexität der normalen Spotify-Oberfläche abspielen.",
      ],
      [
        "Filme mit YouTube",
        "Freigegebene Videos und Playlists ansehen oder in einem betreuten Rahmen suchen.",
      ],
      [
        "Gemeinsam musizieren",
        "Klavier, Glockenspiel und Trommeln allein oder synchron während eines Videoanrufs spielen.",
      ],
      [
        "Malen & Ausmalen",
        "Frei zeichnen, Motive ausmalen, neue Vorlagen erzeugen und Bilder als PNG speichern.",
      ],
      [
        "Persönliches Bilderquiz",
        "Mit vertrauten Fotos spielerisch Erinnerungen wecken und Gespräche beginnen.",
      ],
      [
        "Foto-Schatzsuche",
        "Kleine Fotoaufgaben verbinden Bewegung, Aufmerksamkeit und spielerische Entdeckung.",
      ],
    ],
  },
  {
    label: "Freiheit",
    title: "Anpassung & Betrieb",
    icon: WrenchIcon,
    items: [
      [
        "Persönliches Startmenü",
        "Apps einzeln ein- oder ausblenden und in die passende Reihenfolge bringen.",
      ],
      [
        "Fernkonfiguration",
        "Du richtest Inhalte, Kontakte, Funktionen und Geräteoptionen vollständig über die Companion App ein.",
      ],
      [
        "Mehrere Bedienwege",
        "Touch, Sprache sowie externe Tasten und Drehregler können passend belegt und miteinander kombiniert werden.",
      ],
      [
        "WLAN-Einrichtung",
        "Auf unterstützter Hardware kann das Netzwerk direkt in der seniorengerechten Oberfläche gewählt werden.",
      ],
      [
        "Helligkeitssteuerung",
        "Die Bildschirmhelligkeit lässt sich am Gerät oder aus der Ferne anpassen.",
      ],
      [
        "Bluetooth-Audio",
        "Auf Raspberry Pi können Lautsprecher aus der Ferne gefunden, verbunden und ausgewählt werden.",
      ],
      [
        "Vollbild- & Kioskmodus",
        "Hallo Inge bleibt im Vordergrund und schützt vor versehentlichen Ausflügen in komplizierte Systemmenüs.",
      ],
      [
        "Automatische Updates",
        "Unterstützte Desktop-Installationen halten sich selbst aktuell und warten auf einen ruhigen Moment.",
      ],
      [
        "Offline-taugliche Routinen",
        "Bereits synchronisierte Termine und Routinen bleiben verfügbar; Antworten werden später übertragen.",
      ],
      [
        "Selbst hostbar",
        "Hallo Inge kann per Container auf eigener Infrastruktur, einem Raspberry Pi oder einem Server betrieben werden.",
      ],
      [
        "Open Source & erweiterbar",
        "Quellcode, Oberfläche und Integrationen können geprüft und an neue Anforderungen angepasst werden.",
      ],
    ],
  },
];
