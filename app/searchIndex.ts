import type { TFunction } from "i18next";
import { discussionsUrl } from "@/lib/github";
import { featureGroups } from "./featureGroups";
import { apps, categories } from "./apps/catalog";
import { installationMethods, relayGuide } from "./installation/methods";
import { siteNavigation } from "./siteNavigation";

import type { SearchEntry } from "./search";
export const searchEntries: SearchEntry[] = [
  { title: "GitHub Discussions", text: "Stelle Fragen, teile Ideen und zeig der Community, wie du Hallo Inge nutzt.", href: discussionsUrl, category: "Open Source", keywords: "Forum Hilfe Feedback" },
  { title: "Hallo Inge Universal herunterladen und USB-Stick vorbereiten", text: "Für dein Dell Latitude 7320 Detachable brauchst du einen Computer und einen leeren USB-Stick ab 16 GB. Der Stick sollte USB-C haben oder über einen Adapter passen.", href: "/installation#usb", category: "Anleitung", keywords: "Standardinstallation Download balenaEtcher USB-Stick img.gz F12" },
  { title: "Hallo Inge Universal einrichten", text: "Starte ohne WLAN, Konto oder PIN. Dein Handy kannst du später verbinden.", href: "/installation#tablet", category: "Anleitung", keywords: "Standardinstallation USB Dell Latitude 7320" },
  { title: "Handy verbinden", text: "Verbinde das Tablet mit dem WLAN. Öffne „Einstellungen → Fernzugriff“ und tippe auf „Fernzugriff einrichten“.", href: "/installation#companion", category: "Anleitung", keywords: "Companion App QR-Code web.halloinge.com" },
  { title: relayGuide.title, text: relayGuide.text, href: relayGuide.href, category: "Dokumentation", keywords: "Relay selbst hosten Self-hosted Relay Docker Compose Fernzugriff Connect SniTun DNS" },
  { title: "API-Referenz", text: "Englische Referenz für Companion API, device app, Authentifizierung und WebSockets.", href: "/docs/api", category: "Dokumentation", keywords: "API OpenAPI Schnittstellen Entwickler" },
  { title: "Balena auf dem Dell-Tablet installieren", text: "Dell Latitude 7320 Detachable mit balenaOS einrichten: USB-Stick, UEFI, Kiosk für Hallo Inge sowie Audio- und Kameratreiber.", href: "/installation/balena", category: "Anleitung", keywords: "USB-Image Onboarding 8.0.9 Firmware 16 GB Balenainstallation balenaCloud Etcher Generic x86_64 GPT amd64 BIOS F12 Secure Boot SoundWire IPU6" },
  { title: "Hallo Inge Image Builder", text: "Ein Latitude-USB-Image mit deinem eigenen Balena-Konto erstellen.", href: "/installation/image-builder", category: "Anleitung", keywords: "Balena API-Key eigenes Konto USB Image Builder Firmware" },
  ...installationMethods.filter((method) => method.slug !== "balena").map((method) => ({ title: "Hallo Inge mit {{platform}} installieren", values: { platform: method.title }, text: method.text, href: `/installation/${method.slug}`, category: "Anleitung", keywords: method.label })),
  ...siteNavigation.map((page) => ({ ...page, category: "Seite", keywords: page.href === "/geraete" ? "Android Amazon Fire Windows Tablet Touchscreen Fernseher Raspberry Pi Browser Desktop Linux macOS Surface Controller" : page.href === "/installation" ? "Getting started Installation Download Einrichten Setup One-click Installer Windows Mac Linux Android" : page.keywords })),
  ...apps.map(app => ({
    title: app.name, text: app.summary, href: `/apps/${app.id}`,
    category: "App-Store", keywords: categories[app.category],
  })),
  { title: "Unsere Hardware", text: "Dell Latitude 7320 Detachable mit Holzstandfuß, Lautsprechern, Zigbee und Weitwinkelkamera.", href: "/hardware", category: "Geräte", keywords: "USB Kamera Tablet Windows Hallo Inge Aufbau" },
  { title: "Geeignete Geräte", text: "Android und Amazon Fire, Windows-Tablets, Touchscreens über 20 Zoll und Fernseher mit verschiedenen Controllern.", href: "/geraete#geraete", category: "Geräte", keywords: "Surface 50 Euro Seniorenheim spielen Controller" },
  { title: "Bedienung anpassen", text: "Von einer einzelnen Aktion bis zum vollständigen Menü. Ansichten ausprobieren.", href: "/bedienung#anpassung", category: "Bedienung", keywords: "Knopf Taste Drehrad Schrift Oberfläche" },
  { title: "Companion App", text: "Kontakte, Fotos und Einstellungen aus der Ferne verwalten.", href: "/angehoerige#companion", category: "Für Angehörige", keywords: "Angehörige Fernsteuerung Smartphone Laptop" },
  { title: "Videoanrufe", text: "Anrufen, gemeinsam spielen und den Bildschirm teilen.", href: "/funktionen/videoanrufe", category: "Anleitung" },
  { title: "Smart Home & Sensoren", text: "Geräte bedienen, Sensorzustände anzeigen und Alltagshilfe mit Home Assistant einrichten.", href: "/funktionen/smart-home", category: "Anleitung", keywords: "Zigbee Bewegung Wasser Tür Präsenz Temperatur Heizung Licht Rollläden Sensoren Alltagshilfe" },
  { title: "Betrieb & Datenschutz", text: "Selbsthosting, Zugriffsrechte, externe Dienste und Datenflüsse.", href: "/betrieb#datenschutz", category: "Betrieb", keywords: "Server Infrastruktur Cloud Daten" },
  { title: "Open Source", text: "Quellcode prüfen, Hallo Inge anpassen und gemeinsam erweitern.", href: "/betrieb#open-source", category: "Betrieb", keywords: "GitHub Gerätezwang selbst betreiben Community" },
  { title: "Häufige Fragen", text: "Antworten zu Einrichtung, Nutzung und Voraussetzungen.", href: "/docs#fragen", category: "Dokumentation", keywords: "FAQ Hilfe" },
  { title: "Gerätekonzepte vergleichen", text: "Hallo Inge, enna, Media4Care und emporiaTABLET im Vergleich.", href: "/funktionen/vergleich", category: "Apps & Funktionen" },
  ...featureGroups.flatMap((group, index) => group.items.map(([title, text]) => ({ title, text, href: title === "Fotos aus der Familie" || index === 2 ? "/funktionen/fotos-musik-radio" : index === 1 ? "/funktionen/gesundheit-alltag" : `/funktionen?bereich=${index}#gruppe-${index}`, category: group.title }))),
];

export function translatedSearchEntries(t: TFunction): SearchEntry[] {
  return searchEntries.map(entry => ({
    ...entry,
    title: t(entry.title, entry.values ?? {}),
    text: t(entry.text),
    category: t(entry.category),
    keywords: entry.keywords ? t(entry.keywords) : undefined,
  }));
}
