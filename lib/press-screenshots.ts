export const pressMockups = [
  {
    file: "hallo-inge-tablet.png",
    title: "Geräte-App auf dem Tablet",
    alt: "Tablet im Querformat mit acht großen, beschrifteten Symbolen im Hauptmenü von Hallo Inge.",
    width: 2824,
    height: 1802,
  },
  {
    file: "hallo-inge-smartphone.png",
    title: "Companion App auf dem Smartphone",
    alt: "Smartphone mit der Ansicht „Heute“ der App für Angehörige, dem Gerätestatus und drei Terminen.",
    width: 1362,
    height: 2956,
  },
] as const;

export const pressScreenshots = [
  {
    app: "Geräte-App",
    icon: "hallo-inge-device",
    width: 2560,
    height: 1600,
    images: [
      {
        file: "hallo-inge-device-hauptmenue.png",
        title: "Hauptmenü",
        alt: "Acht große Symbole mit Beschriftungen für Anrufe, Fotos, Wetter, Radio, Kalender, Musizieren, Malen und Uhr.",
      },
      {
        file: "hallo-inge-device-kalender.png",
        title: "Kalender",
        alt: "Tageskalender mit Uhrzeiten und Orten für einen Spaziergang, ein Kaffeetreffen und einen Familienanruf.",
      },
      {
        file: "hallo-inge-device-glockenspiel.png",
        title: "Glockenspiel",
        alt: "Acht große Klangstäbe mit Notennamen zum Musizieren auf dem Tablet.",
      },
    ],
  },
  {
    app: "Companion App",
    icon: "hallo-inge-companion",
    width: 1170,
    height: 2532,
    images: [
      {
        file: "hallo-inge-companion-heute.png",
        title: "Tagesübersicht",
        alt: "Die Ansicht „Heute“ zeigt den Gerätestatus, Tasten für Anrufe und Nachrichten sowie drei Termine.",
      },
      {
        file: "hallo-inge-companion-apps.png",
        title: "Apps verwalten",
        alt: "App-Verwaltung mit Suche, Einstellungen für das Hauptmenü und einer Liste der installierten Apps.",
      },
      {
        file: "hallo-inge-companion-nachricht.png",
        title: "Nachricht verfassen",
        alt: "Textfeld mit einem Gruß an die Großmutter, Farbauswahl und Vorschau der Nachricht.",
      },
    ],
  },
] as const;
