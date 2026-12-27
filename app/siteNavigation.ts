export const siteNavigation = [
  { href: "/", title: "Startseite", text: "Hallo Inge kennenlernen und die Bedienung ausprobieren." },
  { href: "/bedienung", title: "Bedienung", text: "Oberfläche, Auswahl und Zubehör passend einrichten." },
  { href: "/funktionen", title: "Apps & Funktionen", text: "Videoanrufe, Fotos, Radio und Unterstützung im Alltag." },
  { href: "/apps", title: "App-Store", text: "Die Apps für dein Gerät mit Hallo Inge kennenlernen.", keywords: "Appstore Erweiterungen Marktplatz" },
  { href: "/roadmap", title: "Roadmap", text: "Tests, Pilotbetrieb, erster Release und Ideen für die nächsten Versionen." },
  { href: "/angehoerige", title: "Für Angehörige", text: "Inhalte und Einstellungen aus der Ferne vorbereiten." },
  { href: "/geraete", title: "Geräte", text: "Tablets, Touchscreens, Fernseher und unterstützte Plattformen." },
  { href: "/installation", title: "Installieren", text: "Hallo Inge installieren, herunterladen und einrichten." },
  { href: "/docs", title: "Dokumentation", text: "Anleitungen, technische Grundlagen und häufige Fragen." },
];

export const functionNavigation = [
  { href: "/funktionen", title: "Alle Apps & Funktionen", text: "Die ganze Auswahl mit Einblicken in die Apps." },
  ...siteNavigation.filter((item) => item.href === "/bedienung" || item.href === "/angehoerige"),
  { href: "/funktionen/videoanrufe", title: "Videoanrufe", text: "Anrufen, gemeinsam spielen und unterstützen." },
  { href: "/funktionen/fotos-musik-radio", title: "Fotos, Musik & Radio", text: "Vertraute Medien und gemeinsame Aktivitäten." },
  { href: "/funktionen/gesundheit-alltag", title: "Gesundheit & Alltag", text: "Termine, Erinnerungen und Tagesabläufe." },
  { href: "/funktionen/smart-home", title: "Smart Home & Sensoren", text: "Geräte bedienen und Sensoren mit Home Assistant nutzen." },
  { href: "/funktionen/vergleich", title: "Gerätekonzepte vergleichen", text: "Hallo Inge und weitere Senioren-Tablet-Angebote." },
];

export const legacyDestinations: Record<string, string> = {
  alltag: "/bedienung#anpassung",
  videoanrufe: "/funktionen/videoanrufe",
  "smart-home": "/funktionen/smart-home",
  datenschutz: "/betrieb#datenschutz",
  fragen: "/docs#fragen",
  funktionen: "/funktionen#funktionen",
  projekt: "/betrieb#projekt",
  vergleich: "/funktionen/vergleich#vergleich",
};
