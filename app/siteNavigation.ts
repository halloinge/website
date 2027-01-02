export const siteNavigation = [
  { href: "/", title: "Startseite", text: "Hallo Inge kennenlernen und die Bedienung ausprobieren." },
  { href: "/bedienung", title: "Bedienung", text: "Oberfläche, Auswahl und Zubehör passend einrichten." },
  { href: "/funktionen", title: "Apps & Funktionen", text: "Videoanrufe, Fotos, Radio und Unterstützung im Alltag." },
  { href: "/apps", title: "Anwendungen", text: "Apps suchen und zum Startmenü hinzufügen.", keywords: "Apps Erweiterungen Katalog" },
  { href: "/roadmap", title: "Roadmap", text: "Tests, Pilotbetrieb, erster Release und Ideen für die nächsten Versionen." },
  { href: "/angehoerige", title: "Für Angehörige", text: "Das Tablet vom Handy aus einrichten." },
  { href: "/geraete", title: "Geräte", text: "Tablets, Touchscreens, Fernseher und unterstützte Plattformen." },
  { href: "/installation", title: "Einrichten", text: "Die App installieren oder ein Handy verbinden." },
  { href: "/hilfe", title: "Hilfe", text: "Antworten zu Einrichtung, Fotoalbum und Videoanrufen.", keywords: "Häufige Fragen FAQ Kontakt Support Hilfe bekommen Help troubleshooting" },
  { href: "/docs", title: "Entwickler-Doku", text: "Lokale Entwicklung, Architektur, API-Referenz und Deployment." },
  { href: "/designsystem#logo", title: "Designsystem", text: "Logo, App-Icons, Farben und Schrift von Hallo Inge.", keywords: "Hi Wortbildmarke Verlauf Favicon" },
  { href: "/presse", title: "Presse", text: "Kurztext, Logo, App-Icons, Mockups und Screenshots für die Berichterstattung über Hallo Inge.", keywords: "Pressekontakt Pressepaket Download SVG PNG Tablet Smartphone" },
  { href: "/impressum", title: "Impressum", text: "Anbieter und Kontakt für die Website von Hallo Inge.", keywords: "Robert Gühne Anschrift E-Mail" },
  { href: "/datenschutz", title: "Datenschutzerklärung", text: "Wie die Website und die Hallo Inge Begleit-App Daten verarbeiten und wie du dein Konto löschen kannst.", keywords: "Datenschutz Website Begleit-App Robert Gühne wirewire Cookies Auskunft Widerspruch" },
];

export const functionNavigation = [
  { href: "/funktionen", title: "Alle Funktionen", text: "Die ganze Auswahl mit Einblicken in die Apps." },
  ...siteNavigation.filter((item) => item.href === "/bedienung"),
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
  fragen: "/hilfe",
  funktionen: "/funktionen#funktionen",
  projekt: "/betrieb#projekt",
  vergleich: "/funktionen/vergleich#vergleich",
};
