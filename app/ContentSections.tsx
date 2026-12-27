
import FaqItem from "./components/FaqItem";
import { Trans } from "react-i18next/TransWithoutContext";
import Link from "./LocaleLink";
import ChevronArrow from "./components/ChevronArrow";
import { relayGuide } from "./installation/methods";
import { getTranslation } from "@/lib/i18n-server";
import Image from "next/image";
import { AndroidLogoIcon } from "@phosphor-icons/react/ssr";
import { supportedDevices } from "./deviceData";
export { supportedDevices } from "./deviceData";
export { LifestyleSection, SmartHomeSection, EcosystemSection } from "./HomeContentSections";
import {
  BrowserIcon,
  CpuIcon,
  DesktopIcon,
  GitForkIcon,
  HardDrivesIcon,
  HandTapIcon,
  HouseLineIcon,
  LockKeyIcon,
  PencilSimpleIcon,
  PlugsConnectedIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  TextAaIcon,
  UserGearIcon,
} from "@phosphor-icons/react/ssr";
import AppShowcaseCarousel from "./AppShowcaseCarousel";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg
    aria-hidden="true"
    className="size-4"
    fill="none"
    viewBox="0 0 20 20"
  >
    <path
      d={diagonal ? "M5 15 15 5M7 5h8v8" : "M3 10h14m-5-5 5 5-5 5"}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
    />
  </svg>
);

const principles = [
  {
    number: "01",
    title: "Lesbare Oberfläche",
    text: "Gut lesbare Schrift, starke Kontraste, große Flächen und verständliche Wege ohne unnötige Menüs.",
    icon: TextAaIcon,
  },
  {
    number: "02",
    title: "Individuelle Auswahl",
    text: "Vom einzigen Knopf bis zum vollen Tablet: Du stellst genau die Bedienung ein, die heute gebraucht wird.",
    icon: SlidersHorizontalIcon,
  },
  {
    number: "03",
    title: "Unterschiedliche Geräte",
    text: "Hallo Inge ist Open Source, modular aufgebaut und nicht an ein bestimmtes Tablet oder einen Hersteller gebunden.",
    icon: ShareNetworkIcon,
  },
];

const platforms = [
  {
    title: "Im Browser",
    text: "Direkt auf geeigneten Tablets, All-in-One-PCs und anderen Geräten mit einem modernen Browser.",
    meta: "Web",
    icon: BrowserIcon,
  },
  {
    title: "Auf Android",
    text: "Als eigene Tablet-App im Vollbild – mit Kamera, Mikrofon und geräteeigener Helligkeitssteuerung.",
    meta: "Tablet",
    icon: AndroidLogoIcon,
  },
  {
    title: "Auf dem Desktop",
    text: "Installierbar für Windows, macOS und Linux – für vorhandene Rechner, Touchscreens und größere Displays.",
    meta: "Desktop",
    icon: DesktopIcon,
  },
  {
    title: "Auf Raspberry Pi",
    text: "Als feste, selbst betriebene Station im Kioskmodus – ideal für individuelle Hardware-Projekte.",
    meta: "ARM64",
    icon: CpuIcon,
  },
];

export { featureGroups } from "./featureGroups";
import { featureGroups } from "./featureGroups";

const openSourcePoints = [
  {
    number: "01",
    title: "Selbst betreiben",
    text: "Hallo Inge kann auf eigener Infrastruktur oder in einer passenden Cloud laufen.",
    icon: HardDrivesIcon,
  },
  {
    number: "02",
    title: "Frei anpassen",
    text: "Texte, Funktionen, Geräte und Integrationen lassen sich an den echten Bedarf anpassen.",
    icon: PencilSimpleIcon,
  },
  {
    number: "03",
    title: "Gemeinsam erweitern",
    text: "Neue Ideen können ergänzt, geprüft und mit anderen geteilt werden.",
    icon: GitForkIcon,
  },
];

const privacyPoints = [
  {
    title: "Deine Infrastruktur",
    text: "Zu Hause, in der Einrichtung oder in einer Cloud deiner Wahl: Du bestimmst, wo Hallo Inge läuft und wo deine Daten gespeichert werden.",
    icon: HouseLineIcon,
  },
  {
    title: "Deine Zugriffe",
    text: "Du vergibst Zugänge, verwaltest Berechtigungen und entscheidest selbst, wer auf persönliche Inhalte zugreifen darf.",
    icon: LockKeyIcon,
  },
  {
    title: "Deine Verbindungen",
    text: "Externe Dienste sind optional. Du entscheidest bewusst, welche Anbieter du verbindest und welche Daten Hallo Inge mit ihnen austauscht.",
    icon: PlugsConnectedIcon,
  },
];

const companionViews = [
  {
    label: "Für Betreuungspersonen",
    title: "Inhalte und Einstellungen verwalten",
    text: "Du richtest Hallo Inge bequem aus der Ferne ein und passt alles jederzeit an – ohne am Senioren-Tablet komplizierte Menüs öffnen zu müssen.",
    items: [
      "Kontakte, Fotos und Medien verwalten",
      "Termine, Routinen und Medikationspläne einrichten",
      "Apps auswählen, ausblenden und sortieren",
      "Externe Knöpfe, Drehregler und Bluetooth-Audio einrichten",
    ],
    icon: UserGearIcon,
  },
  {
    label: "Für die Person am Gerät",
    title: "Vorbereitete Funktionen nutzen",
    text: "Auf dem Tablet mit Hallo Inge kommt nur das an, was wirklich gebraucht wird. Alles ist vorbereitet, verständlich und mit wenigen Berührungen erreichbar.",
    items: [
      "Große, eindeutige Schaltflächen",
      "Nur persönlich freigegebene Funktionen",
      "Keine komplizierten Einstellungen",
      "Änderungen erscheinen automatisch",
    ],
    icon: HandTapIcon,
  },
];

const questions = [
  {
    question: "Was macht Hallo Inge zu einem Senioren-Tablet?",
    answer:
      "Hallo Inge reduziert Komplexität: große Schrift, starke Kontraste, eindeutige Bedienelemente und nur die Funktionen, die eine Person wirklich nutzt. Das Menü wird nicht für alle gleich, sondern individuell zusammengestellt.",
  },
  {
    question: "Wer richtet Hallo Inge ein?",
    answer:
      "Du übernimmst die Einrichtung und alle laufenden Anpassungen über die Companion App. Deine Oma muss keine Systemeinstellungen suchen oder Apps verwalten. Auf ihrem Tablet sieht sie nur die vorbereitete, besonders einfache Oberfläche.",
  },
  {
    question: "Wie einfach kann die Bedienung sein?",
    answer:
      "So einfach wie ein einziger Knopf: Hallo Inge kann nur eine große Lieblingsaktion zeigen, etwa einen Anruf. Auch eine externe Taste mit Drehrad lässt sich passend belegen. Wenn später mehr gewünscht ist, wächst die Oberfläche Schritt für Schritt bis zum vollwertigen Tablet mit.",
  },
  {
    question: "Auf welchen Geräten läuft Hallo Inge?",
    answer:
      "Vom günstigen Amazon Fire-Tablet mit Android-basiertem Fire OS (rund 50 € als Preisbeispiel) über Windows-Tablets wie Microsoft Surface bis zu großen Tablets über 20 Zoll: Hallo Inge lässt sich auf kompatiblen Geräten nutzen. Auch ein Fernseher mit angeschlossenem Rechner oder Raspberry Pi und kompatiblem Controller ist möglich. Die Web-Oberfläche läuft in einem modernen Browser; zusätzlich gibt es Installationswege für Android, Windows, macOS, Linux und Raspberry Pi. Welche Funktionen verfügbar sind, hängt vom Gerät und der Plattform ab.",
  },
  {
    question: "Müssen alle Funktionen sichtbar sein?",
    answer:
      "Nein. Apps können pro Person aktiviert, ausgeblendet und sortiert werden. So kann Hallo Inge als sehr einfaches Telefon mit Fotos starten und später um Kalender, Medien, Bewegung oder Assistenzfunktionen wachsen.",
  },
  {
    question: "Was bedeutet Open Source bei Hallo Inge?",
    answer:
      "Der Quellcode ist offen einsehbar und kann weiterentwickelt werden. Einrichtungen, Familien und Entwickler:innen können Hallo Inge selbst betreiben, an eigene Abläufe anpassen und um neue Integrationen ergänzen.",
  },
  {
    question: "Ersetzt Hallo Inge medizinische Betreuung oder einen Hausnotruf?",
    answer:
      "Nein. Erinnerungen, Einnahme- und Sturzerkennung sind unterstützende Funktionen. Sie ersetzen weder medizinische Beratung noch ein zertifiziertes Notrufsystem oder persönliche Betreuung.",
  },
];

const comparisonProducts = [
  {
    name: "Hallo Inge",
    type: "Open Source",
    href: "https://github.com/halloinge/halloinge",
    featured: false,
  },
  {
    name: "enna",
    type: "Komplettpaket",
    href: "https://enna.care/",
    featured: false,
  },
  {
    name: "Media4Care",
    type: "Mietmodell",
    href: "https://www.media4care.de/betreuung-zuhause/senioren-tablet/",
    featured: false,
  },
  {
    name: "emporiaTABLET",
    type: "Einmalkauf",
    href: "https://www.emporiamobile.com/products/emporiatablet",
    featured: false,
  },
];

const comparisonCriteria = [
  {
    label: "Preis",
    values: [
      {
        lead: "0 € Softwarelizenz",
        detail:
          "Vorhandene Hardware kann weitergenutzt werden. Hardware, Hosting und optionale Dienste kosten separat.",
      },
      {
        lead: "39,90 € / Monat",
        detail:
          "Selbstzahlerpreis inklusive Tablet und Dock. Mit bewilligtem Pflegekassenzuschuss zum Hausnotruf 9,90 € monatlich.",
      },
      {
        lead: "ab 33,16 € / Monat",
        detail:
          "Mietpaket inklusive Android-Tablet, Apps, Familienportal, Versicherung und Service.",
      },
      {
        lead: "299,99 € einmalig",
        detail:
          "Regulärer Herstellerpreis; zuletzt 219 € im Angebot und ausverkauft. Mobilfunktarif separat.",
      },
    ],
  },
  {
    label: "Bedienung",
    values: [
      {
        lead: "Individuell konfigurierbar",
        detail:
          "Vom einzelnen Knopf bis zum großen Menü; Touch, Sprache, externe Tasten und Drehregler.",
      },
      {
        lead: "Karten statt Menüs",
        detail:
          "Physische Karten werden auf das Dock gelegt und starten direkt die hinterlegte Funktion.",
      },
      {
        lead: "Geführte Touch-Oberfläche",
        detail:
          "Große Flächen und eine übersichtliche, speziell für Senior:innen entwickelte Navigation.",
      },
      {
        lead: "Vereinfachtes Android",
        detail:
          "Große Bedienfelder und klare Menüstruktur, ergänzt um klassische Android-Apps.",
      },
    ],
  },
  {
    label: "Hardware",
    values: [
      {
        lead: "Frei wählbar",
        detail:
          "Browser, Android, Windows, macOS, Linux oder Raspberry Pi – auch auf vorhandenen Geräten.",
      },
      {
        lead: "Gerätepaket inklusive",
        detail:
          "Vorkonfiguriertes 11-Zoll-Samsung-Tablet, enna Dock und Starter-Karten.",
      },
      {
        lead: "Tablet im Mietpaket",
        detail:
          "Android-Tablet mit Schutzhülle und Stand; die Software kann auch auf einem eigenen Tablet laufen.",
      },
      {
        lead: "Festes 10,1-Zoll-Gerät",
        detail:
          "Android 11, WLAN, LTE, Kameras und ein Standfuß, der zugleich als Ladestation dient.",
      },
    ],
  },
  {
    label: "Familie aus der Ferne",
    values: [
      {
        lead: "Umfassende Companion App",
        detail:
          "Kontakte, Fotos, Termine, Routinen, Funktionen und Geräteeinstellungen aus der Ferne verwalten.",
      },
      {
        lead: "Familien-App",
        detail:
          "Inhalte, Termine und Kontakte vorbereiten sowie per Fernzugriff unterstützen.",
      },
      {
        lead: "App und Familienportal",
        detail:
          "Fotos, Nachrichten, Videoanrufe und Check-ins mit Angehörigen organisieren.",
      },
      {
        lead: "Am Gerät eingerichtet",
        detail:
          "Auf der Produktseite ist kein vergleichbares Fernverwaltungsportal für Angehörige ausgewiesen.",
      },
    ],
  },
  {
    label: "Kontakt",
    values: [
      {
        lead: "Video, Fotos und Hinweise",
        detail:
          "Videoanrufe mit bis zu acht Personen, optionale Auto-Annahme und persönliche Familiengalerie.",
      },
      {
        lead: "Video, Fotos und Sprache",
        detail:
          "HD-Videoanrufe, gemeinsame Fotoalben und Sprachnachrichten im geschützten Familienbereich.",
      },
      {
        lead: "Ein-Klick-Videoanrufe",
        detail:
          "Mit optionaler Auto-Annahme sowie Fotos und Nachrichten zwischen Tablet und Familie.",
      },
      {
        lead: "WhatsApp und Telefonie",
        detail:
          "WhatsApp, E-Mail und VoLTE über die vertraute Android-Umgebung.",
      },
    ],
  },
  {
    label: "Alltag & Freude",
    values: [
      {
        lead: "Modular auswählbar",
        detail:
          "Kalender, Routinen, Radio, Spotify, YouTube, Malen, Musik, Bewegung und persönliche Quizze.",
      },
      {
        lead: "Kuratierte Kartenwelt",
        detail:
          "Kalender, Erinnerungen, Spiele, Wetter, Radio, Live-TV, Hörbücher, Podcasts und Filme.",
      },
      {
        lead: "Betreuungsinhalte inklusive",
        detail:
          "Spiele, Rätsel, Gehirnjogging, Musik, Bewegungsvideos und ein kuratierter Web-Bereich.",
      },
      {
        lead: "Offene Android-Nutzung",
        detail:
          "Internet, Fotos, E-Mail, YouTube und weitere Apps statt einer kuratierten Betreuungswelt.",
      },
    ],
  },
  {
    label: "Assistenz & Gesundheit",
    values: [
      {
        lead: "Optionale Integrationen",
        detail:
          "Medikationsplan, Einnahmeerinnerung, optionale Einnahme- und Sturzerkennung, Check-ins, Smart Home und ANABOX.",
      },
      {
        lead: "Erinnerung plus Hausnotruf",
        detail:
          "Medikamentenerinnerungen, Pflegekoordination und optional ein angebundener 24/7-Hausnotruf.",
      },
      {
        lead: "Check-ins und Aktivierung",
        detail:
          "Rückfragen an Senior:innen, Erinnerungen sowie körperliche und kognitive Aktivierungsangebote.",
      },
      {
        lead: "Allgemeines Tablet",
        detail:
          "Der Schwerpunkt liegt auf einfacher Android-Nutzung; vergleichbare Assistenzfunktionen werden nicht ausgewiesen.",
      },
    ],
  },
  {
    label: "Systemfreiheit",
    values: [
      {
        lead: "Offener Quellcode",
        detail:
          "Selbst hostbar, erweiterbar und nicht an ein bestimmtes Gerät oder einen einzelnen Anbieter gebunden.",
      },
      {
        lead: "Betreutes Anbietersystem",
        detail:
          "Sofort einsatzbereit und mit Service, dafür an enna Hardware, App und Mitgliedschaft gekoppelt.",
      },
      {
        lead: "Betreutes Anbietersystem",
        detail:
          "Service und Inhalte aus einer Hand; das Komplettpaket bleibt an den Mietvertrag gebunden.",
      },
      {
        lead: "Eigenständiges Kaufgerät",
        detail:
          "Ohne Service-Abo nutzbar, aber an Modell, Android-Version und Herstelleroberfläche gebunden.",
      },
    ],
  },
];

export async function ShowcaseSection() {
  const { t } = await getTranslation();
  return (<section className="product-showcase" id="einblicke">
        <div className="product-showcase-heading section-shell">
          <p className="section-label">{t("Direkt aus der Anwendung")}</p>
          <div>
            <h2>{t("Auf dem Tablet und am Handy")}</h2>
            <p>
              {t("Wähle eine App und sieh dir an, was auf dem Tablet erscheint und was Angehörige am Handy einstellen können.")}</p>
          </div>
        </div>
        <AppShowcaseCarousel />
      </section>);
}

export async function TabletDetailSection() {
  const { t } = await getTranslation();
  return (<section
        className="tablet-detail-story"
        aria-labelledby="tablet-detail-title"
      >
        <figure className="tablet-detail-image">
          <Image
            src="/editorial/tablet-wetter-nahaufnahme.webp"
            alt={t("Nahaufnahme eines handelsüblichen Tablets mit der gut lesbaren Wetteransicht von Hallo Inge.")}
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 62vw"
          />
        </figure>
        <div className="tablet-detail-copy">
          <p className="section-label">{t("Ganz nah")}</p>
          <h2 id="tablet-detail-title">{t("Ein Tablet. Keine Spezialhardware.")}</h2>
          <p>
            {t("Hallo Inge läuft auf einem handelsüblichen 10-Zoll-Tablet. Die vertraute Technik bleibt, nur die Bedienung wird ruhiger, größer und klarer.")}</p>
          <span>{t("10 Zoll · Touch · Browser oder Android")}</span>
        </div>
      </section>);
}

export async function PrinciplesSection() {
  const { t } = await getTranslation();
  return (<section className="feature-section">
        <div className="section-shell feature-intro">
          <p className="section-label">{t("Grundlagen der Bedienung")}</p>
          <h2>{t("Lesbarkeit, Auswahl und Anpassung")}</h2>
        </div>
        <div className="feature-grid">
          {principles.map((principle) => {
            const PrincipleIcon = principle.icon;

            return (
              <article key={principle.number}>
                <span>{t(principle.number)}</span>
                <PrincipleIcon
                  aria-hidden="true"
                  className="principle-icon"
                  weight="thin"
                />
                <div>
                  <h3>{t(principle.title)}</h3>
                  <p>{t(principle.text)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>);
}

export async function CompanionSection() {
  const { t } = await getTranslation();
  return (<section className="companion-section" id="companion">
        <div className="companion-heading section-shell">
          <p className="section-label">{t("Verwaltung und Nutzung")}</p>
          <div>
            <h2>{t("Aufgaben in der Companion App")}</h2>
            <p>
              {t("Einstellungen und Verwaltung sind von der Oberfläche am Gerät getrennt. Dadurch können betreuende Personen Funktionen vorbereiten, ohne die tägliche Bedienung zu erweitern.")}</p>
          </div>
        </div>
        <div className="companion-journey">
          <figure>
            <Image
              src="/editorial/companion-unterwegs.webp"
              alt={t("Eine Angehörige nutzt die Hallo Inge Companion App unterwegs im Zug auf ihrem Smartphone.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 64vw"
            />
          </figure>
          <div>
            <p className="companion-story-label">{t("Mobiler Zugriff")}</p>
            <h3>{t("Verwaltung mit dem Smartphone")}</h3>
            <p>
              {t("Mit aktiviertem Fernzugriff kannst du unterwegs Fotos auswählen, Termine vorbereiten oder kurz nach dem Gerät sehen.")}</p>
          </div>
        </div>
        <div className="companion-grid">
          {companionViews.map((view) => {
            const ViewIcon = view.icon;

            return (
              <article key={view.label}>
                <p className="companion-label">{t(view.label)}</p>
                <ViewIcon
                  aria-hidden="true"
                  className="companion-icon"
                  weight="thin"
                />
                <h3>{t(view.title)}</h3>
                <p className="companion-copy">{t(view.text)}</p>
                <ul>
                  {view.items.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>);
}

export async function RemoteSection() {
  const { t, i18n } = await getTranslation();
  return (<section className="remote-story" id="fernzugriff" aria-labelledby="remote-story-title">
        <div className="remote-story-copy">
          <p className="section-label">{t("Fernzugriff")}</p>
          <h2 id="remote-story-title">
            {t("Inhalte aus der Ferne vorbereiten")}</h2>
          <p>
            {t("Die Companion App läuft bei Hallo Inge Universal auf dem Tablet. Damit du unterwegs Fotos und Termine teilen kannst, muss das Tablet eingeschaltet und online sein.")}</p>
          <p>
            <Trans t={t} i18n={i18n}
              i18nKey="Beim Hallo-Inge-Relay kannst du den QR-Code auf <part0>web.halloinge.com</part0> scannen. Nutzt deine Familie ein eigenes Relay, scanne den Code mit der Handykamera und speichere die Geräteadresse als Lesezeichen."
              components={{ part0: <a href="https://web.halloinge.com/" className="text-link" /> }} />
          </p>
          <Link href={relayGuide.href} className="text-link">{t("Eigenes Relay einrichten (Englisch)")} <ChevronArrow /></Link>
        </div>
        <figure className="remote-story-control">
          <Image
            src="/editorial/begleitung-aus-der-ferne.webp"
            alt={t("Eine Angehörige steuert das Gerät mit Hallo Inge aus der Ferne über die Companion App auf einem Laptop.")}
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 62vw"
          />
          <figcaption>{t("Gerät und Inhalte aus der Ferne vorbereiten.")}</figcaption>
        </figure>
        <figure className="remote-story-family">
          <Image
            src="/editorial/familie-teilt-fotos.webp"
            alt={t("Eine Familie wählt in der Companion App Fotos für eine ältere Angehörige aus.")}
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 90vw, 42vw"
          />
          <figcaption>{t("Persönliche Fotos gemeinsam auswählen und teilen.")}</figcaption>
        </figure>
      </section>);
}

export async function VideochatSection() {
  const { t } = await getTranslation();
  return (<section
        className="videochat-section"
        aria-labelledby="videochat-title"
      >
        <div className="videochat-heading section-shell">
          <p className="section-label">{t("Videochat")}</p>
          <div>
            <h2 id="videochat-title">{t("Anrufe, Aktivitäten und Unterstützung")}</h2>
            <p>
              {t("Ein vertrautes Gesicht als einzige Aktion einrichten, den Knopf drücken und sprechen. Während des Videochats bleibt Hallo Inge ruhig und eindeutig – und kann bei Bedarf zum gemeinsamen Spiel oder zur direkten Hilfe werden.")}</p>
          </div>
        </div>

        <ol className="videochat-capabilities">
          <li>
            <div
              aria-hidden="true"
              className="videochat-capability-visual videochat-one-button"
            >
              <span className="videochat-knob">
                <i />
              </span>
              <strong>{t("1× drücken")}</strong>
            </div>
            <div className="videochat-capability-copy">
              <span>{t("Einfach starten")}</span>
              <h3>{t("Anrufe starten und annehmen")}</h3>
              <p>
                {t("Der Lieblingskontakt kann als einzige große Aktion erscheinen und auf einem externen Knopf liegen. Eingehende Anrufe nimmt Hallo Inge auf Wunsch nach 30 Sekunden automatisch an.")}</p>
            </div>
          </li>

          <li>
            <div
              aria-hidden="true"
              className="videochat-capability-visual videochat-shared-game"
            >
              <span className="videochat-live-pill">
                <i />  {t("Live verbunden")}</span>
              <div className="videochat-game-pads">
                <i>{t("C")}</i>
                <i>{t("D")}</i>
                <i>{t("E")}</i>
                <i>{t("G")}</i>
                <i>{t("A")}</i>
                <i>{t("C")}</i>
              </div>
            </div>
            <div className="videochat-capability-copy">
              <span>{t("Gemeinsam aktiv")}</span>
              <h3>{t("Aktivitäten während des Gesprächs")}</h3>
              <p>
                {t("Der Videochat läuft klein weiter, während beide gemeinsam musizieren oder auf Foto-Schatzsuche gehen. Spielzüge und Töne kommen live auf beiden Seiten an.")}</p>
            </div>
          </li>

          <li>
            <div
              aria-hidden="true"
              className="videochat-capability-visual videochat-live-help"
            >
              <div className="videochat-help-screen">
                <Image
                  alt={t("")}
                  fill
                  sizes="(max-width: 900px) 80vw, 28vw"
                  src="/screenshots/omat-menue.webp"
                  unoptimized
                />
              </div>
              <span className="videochat-help-pointer" />
              <span className="videochat-help-status">
                <i />  {t("Fernsteuerung aktiv")}</span>
            </div>
            <div className="videochat-capability-copy">
              <span>{t("Live unterstützen")}</span>
              <h3>{t("Bildschirmfreigabe und Fernsteuerung")}</h3>
              <p>
                {t("Mit Hallo Inge kannst du im Gespräch deinen Bildschirm teilen. Erst wenn am Tablet die Fernsteuerung erlaubt wird, kann ein Angehöriger live tippen, scrollen oder den nächsten Schritt öffnen.")}</p>
            </div>
          </li>
        </ol>

        <div className="videochat-grid">
          <figure className="videochat-card videochat-card-main">
            <Image
              src="/videochat/videochat-gemeinsam.webp"
              alt={t("Ein älteres Paar spricht zu Hause über ein Tablet per Videochat mit Tochter und Enkelkind.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 90vw"
            />
            <figcaption>
              <span>01</span>
              <div>
                <strong>{t("Gemeinsam am Küchentisch")}</strong>
                <p>{t("Vertraute Menschen erscheinen groß und direkt im Blick.")}</p>
              </div>
            </figcaption>
          </figure>

          <figure className="videochat-card videochat-card-close">
            <Image
              src="/videochat/videochat-tablet-nahaufnahme.webp"
              alt={t("Nahaufnahme eines laufenden Videochats mit Hallo Inge auf einem handelsüblichen 10-Zoll-Tablet.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, 54vw"
            />
            <figcaption>
              <span>02</span>
              <div>
                <strong>{t("Das Gespräch im Mittelpunkt")}</strong>
                <p>{t("Großes Videobild, kleine Selbstansicht, eindeutiges Auflegen.")}</p>
              </div>
            </figcaption>
          </figure>

          <figure className="videochat-card videochat-card-family">
            <Image
              src="/videochat/videochat-familie-andere-seite.webp"
              alt={t("Eine Familie zeigt den Großeltern während eines Videochats am Laptop ein selbst gemaltes Bild.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, 38vw"
            />
            <figcaption>
              <span>03</span>
              <div>
                <strong>{t("Familie am anderen Ende")}</strong>
                <p>{t("Auch kleine Alltagsmomente lassen sich unmittelbar teilen.")}</p>
              </div>
            </figcaption>
          </figure>

          <figure className="videochat-card videochat-card-one-button">
            <Image
              src="/videochat/videochat-ein-knopf.webp"
              alt={t("Eine ältere Frau startet am Küchentisch einen Videoanruf über einen einzelnen externen Knopf neben ihrem 10-Zoll-Tablet.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, 38vw"
            />
            <figcaption>
              <span>04</span>
              <div>
                <strong>{t("Eine vertraute Handlung")}</strong>
                <p>{t("Einmal drücken genügt – ohne Kontaktliste und ohne Menü.")}</p>
              </div>
            </figcaption>
          </figure>

          <figure className="videochat-card videochat-card-play">
            <Image
              src="/videochat/videochat-gemeinsam-musizieren.webp"
              alt={t("Eine ältere Frau musiziert während eines Videochats gemeinsam mit ihrem Enkel über die App „Hallo Inge“.")}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, 54vw"
            />
            <figcaption>
              <span>05</span>
              <div>
                <strong>{t("Gemeinsames Musizieren")}</strong>
                <p>{t("Musizieren, suchen und lachen – synchron auf beiden Seiten.")}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>);
}

export async function DevicesSection() {
  const { t } = await getTranslation();
  return (<section className="platform-section" id="geraete" aria-labelledby="platform-title">
        <div className="platform-heading section-shell">
          <p className="section-label">{t("Gerätebeispiele")}</p>
          <div>
            <h2 id="platform-title">{t("Tablets, Touchscreens und Fernseher")}</h2>
          </div>
        </div>
        <div className="supported-device-grid">
          {supportedDevices.map((device, index) => (
            <article className="supported-device" key={device.title}>
              <div className="supported-device-label">
                <span>{t(String(index + 1).padStart(2, "0"))}</span>
                <span>{t(device.label)}</span>
              </div>
              <div className="supported-device-image">
                <Image
                  src={device.image}
                  alt={t(device.alt)}
                  loading={index === 0 ? "eager" : "lazy"}
                  fill
                  style={{ objectPosition: device.imagePosition }}
                  sizes="(max-width: 600px) 90vw, 45vw"
                />
              </div>
              <div className="supported-device-copy">
                <p className="supported-device-highlight">
                  {device.highlightHref ? (
                    <a href={device.highlightHref}>{t(device.highlight)}</a>
                  ) : device.highlight}
                </p>
                <h3>{t(device.title)}</h3>
                <p>{t(device.text)}</p>
              </div>
            </article>
          ))}
        </div>
        <h3 className="platform-options-title">{t("Verfügbare Plattformen")}</h3>
        <div className="platform-grid">
          {platforms.map((platform, index) => {
            const PlatformIcon = platform.icon;

            return (
              <article key={platform.title}>
                <div>
                  <span>{t(String(index + 1).padStart(2, "0"))}</span>
                  <span>{t(platform.meta)}</span>
                </div>
                <PlatformIcon
                  aria-hidden="true"
                  className="platform-icon"
                  weight="thin"
                />
                <div>
                  <h3>{t(platform.title)}</h3>
                  <p>{t(platform.text)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>);
}

export async function CatalogSection({ expandedGroup }: { expandedGroup?: number } = {}) {
  const { t } = await getTranslation();
  return <section className="function-catalog" id="funktionen" aria-labelledby="function-catalog-title">
    <h2 id="function-catalog-title">{t("Funktionsbereiche")}</h2>
    <p>{t("Funktionen lassen sich einzeln auswählen und anordnen.")}</p>
    <div className="function-groups">{featureGroups.map((group, index) => {
      const GroupIcon = group.icon;
      return <details key={`${group.title}-${expandedGroup}`} id={`gruppe-${index}`} open={expandedGroup === index}><summary><GroupIcon aria-hidden="true" size={24} /><span>{t(group.title)}</span><span className="function-count">{group.items.length}  {t("Funktionen")}</span></summary><dl>{group.items.map(([title,text]) => <div key={title}><dt>{t(title)}</dt><dd>{t(text)}</dd></div>)}</dl></details>;
    })}</div>
    <p className="reading-footnote">{t("Der konkrete Funktionsumfang hängt von Hardware, Konfiguration und angebundenen Diensten ab. Assistenzfunktionen ersetzen keine medizinische Betreuung und keinen zertifizierten Hausnotruf.")}</p>
  </section>;
}

export async function ComparisonSection() {
  const { t } = await getTranslation();
  return (<section className="comparison-section" id="vergleich">
        <div className="comparison-heading section-shell">
          <p className="section-label">{t("Hallo Inge im Vergleich")}</p>
          <div>
            <h2>{t("Gerätekonzepte und Leistungsumfang")}</h2>
            <p>
              {t("Die Angebote unterscheiden sich unter anderem darin, ob Hardware, Einrichtung, Betreuung und Software gemeinsam angeboten werden oder getrennt organisiert werden müssen.")}</p>
          </div>
        </div>

        <div className="comparison-table-shell">
          <p className="comparison-scroll-hint">{t("Seitlich wischen für alle Produkte →")}</p>
          <div
            className="comparison-table-wrap"
            role="region"
            aria-label={t("Vergleich von Hallo Inge mit anderen Senioren-Tablets")}
            tabIndex={0}
          >
            <table>
              <caption>
                {t("Funktionen, Gerätekonzept und Preise von vier Senioren-Tablet-Lösungen")}</caption>
              <thead>
                <tr>
                  <th scope="col">{t("Kriterium")}</th>
                  {comparisonProducts.map((product) => (
                    <th
                      className={product.featured ? "is-featured" : undefined}
                      key={product.name}
                      scope="col"
                    >
                      <span className="comparison-product-type">{t(product.type)}</span>
                      <a href={product.href} rel="noreferrer" target="_blank">
                        {t(product.name)} <Arrow diagonal />
                      </a>
                      {product.featured && (
                        <span className="comparison-badge">{t("Unser Ansatz")}</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonCriteria.map((criterion) => (
                  <tr key={criterion.label}>
                    <th scope="row">{t(criterion.label)}</th>
                    {criterion.values.map((value, index) => (
                      <td
                        className={
                          comparisonProducts[index].featured ? "is-featured" : undefined
                        }
                        key={comparisonProducts[index].name}
                      >
                        <strong>{t(value.lead)}</strong>
                        <span>{t(value.detail)}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="comparison-summary">
            <p className="section-label">{t("Einordnung")}</p>
            <div>
              <h3>{t("Eigenbetrieb und betreute Angebote")}</h3>
              <p>
                {t("Bei Hallo Inge werden Hardware, Einrichtung und Betrieb selbst organisiert. Das ermöglicht Anpassungen, setzt aber entsprechende Betreuung voraus. Ein betreutes Komplettpaket kann geeigneter sein, wenn Einrichtung und laufender Service aus einer Hand benötigt werden.")}</p>
            </div>
          </div>

          <p className="comparison-note">
            {t("Stand 4. September 2026. Vergleich nach öffentlich verfügbaren Anbieterangaben, kein unabhängiger Produkttest. Aktionspreise, Verfügbarkeit, Mobilfunk, optionale Dienste und individueller Funktionsumfang können abweichen.")}</p>
        </div>
      </section>);
}

export async function PrivacySection() {
  const { t } = await getTranslation();
  return (<section className="privacy-section" id="datenschutz">
        <div className="privacy-heading section-shell">
          <p className="section-label">{t("Daten und Zugriffe")}</p>
          <div>
            <h2>
              {t("Daten auf eigener Infrastruktur verwalten")}</h2>
            <p>
              {t("Persönliche Fotos, Kontakte, Termine und Einstellungen müssen nicht in einer zentralen Cloud von Hallo Inge liegen. Der Kern von Hallo Inge läuft auf deiner eigenen Infrastruktur.")}</p>
          </div>
        </div>

        <div className="privacy-promise">
          <div className="privacy-promise-mark">
            <ShieldCheckIcon aria-hidden="true" weight="thin" />
            <p>{t("Zugriffe und Datenflüsse bewusst einrichten.")}</p>
          </div>
          <div className="privacy-points">
            {privacyPoints.map((point, index) => {
              const PrivacyIcon = point.icon;

              return (
                <article key={point.title}>
                  <div>
                    <span>{t(String(index + 1).padStart(2, "0"))}</span>
                    <PrivacyIcon aria-hidden="true" weight="thin" />
                  </div>
                  <h3>{t(point.title)}</h3>
                  <p>{t(point.text)}</p>
                </article>
              );
            })}
          </div>
        </div>

        <p className="privacy-note">
          {t("Wenn du optionale Dienste wie KI, Wetter oder Spotify verbindest, gelten für deren Verarbeitung zusätzlich die Datenschutzregeln des jeweiligen Anbieters.")}</p>
      </section>);
}

export async function OpenSourceSection() {
  const { t } = await getTranslation();
  return (<section className="open-source-section" id="open-source">
        <p className="section-label">{t("Open Source, ganz praktisch")}</p>
        <div className="open-source-title">
          <h2>{t("Quellcode prüfen und anpassen")}</h2>
          <p>
            {t("Der offene Quellcode macht Hallo Inge überprüfbar, anpassbar und erweiterbar – für Familien, Einrichtungen, Forschung und eine Community, die digitale Teilhabe gemeinsam weiterdenkt.")}</p>
        </div>
        <div className="open-source-points">
          {openSourcePoints.map((point) => {
            const PointIcon = point.icon;

            return (
              <article key={point.number}>
                <span>{t(point.number)}</span>
                <PointIcon
                  aria-hidden="true"
                  className="open-source-icon"
                  weight="thin"
                />
                <h3>{t(point.title)}</h3>
                <p>{t(point.text)}</p>
              </article>
            );
          })}
        </div>
      </section>);
}

export async function QuestionsSection() {
  const { t } = await getTranslation();
  return (<section className="faq section-shell" id="fragen">
        <div>
          <p className="section-label">{t("Kurz erklärt")}</p>
          <h2>{t("Häufige Fragen")}</h2>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <FaqItem key={item.question} question={t(item.question)} answer={t(item.answer)} />
          ))}
        </div>
      </section>);
}

export async function DeviceLineupSection() {
  const { t } = await getTranslation();
  return (<section className="device-lineup" aria-labelledby="device-lineup-title">
        <div className="device-lineup-heading section-shell">
          <p className="section-label">{t("Auf deiner Hardware")}</p>
          <div>
            <h2 id="device-lineup-title">{t("Gerät vor Ort und Zugang für Angehörige")}</h2>
            <p>
              {t("Am Gerät vor Ort wird Hallo Inge bedient. Smartphone und Laptop ermöglichen den Zugang zur Companion App für Angehörige und Betreuungspersonen.")}</p>
          </div>
        </div>
        <div className="device-lineup-grid">
          <article className="device-context device-context-home">
            <header className="device-context-heading">
              <p>{t("Am Gerät vor Ort")}</p>
              <h3>{t("Das Tablet mit Hallo Inge")}</h3>
              <span>
                {t("Die ruhige, seniorengerechte Oberfläche bleibt direkt am vertrauten Ort.")}</span>
            </header>
            <figure className="device-card device-card-tablet">
              <div className="device-card-image">
                <Image
                  src="/devices/tablet-10-zoll.png"
                  alt={t("Freigestelltes handelsübliches 10-Zoll-Tablet mit dem Hauptmenü von Hallo Inge.")}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 900px) 90vw, 42vw"
                />
              </div>
              <figcaption>
                <span>01</span>
                <div>
                  <strong>{t("Tablet vor Ort")}</strong>
                  <p>{t("Die einfache Oberfläche von Hallo Inge für den täglichen Gebrauch.")}</p>
                </div>
              </figcaption>
            </figure>
          </article>

          <article className="device-context device-context-family">
            <header className="device-context-heading">
              <p>{t("Bei Angehörigen")}</p>
              <h3>{t("Die Companion App")}</h3>
              <span>
                {t("Smartphone und Laptop helfen beim Vorbereiten, Teilen und Verwalten aus der Ferne.")}</span>
            </header>
            <div className="device-companion-grid">
              <figure className="device-card device-card-phone">
                <div className="device-card-image">
                  <Image
                    src="/devices/smartphone-companion.png"
                    alt={t("Freigestelltes Smartphone mit der Hallo Inge Companion App.")}
                    width={853}
                    height={1844}
                    sizes="(max-width: 900px) 70vw, 20vw"
                  />
                </div>
                <figcaption>
                  <span>02</span>
                  <div>
                    <strong>{t("Smartphone unterwegs")}</strong>
                    <p>{t("Die wichtigsten Begleitfunktionen immer griffbereit.")}</p>
                  </div>
                </figcaption>
              </figure>
              <figure className="device-card device-card-laptop">
                <div className="device-card-image">
                  <Image
                    src="/devices/laptop-companion.png"
                    alt={t("Freigestellter Laptop mit der Fernsteuerung der Hallo Inge Companion App.")}
                    width={1438}
                    height={1093}
                    sizes="(max-width: 900px) 90vw, 31vw"
                  />
                </div>
                <figcaption>
                  <span>03</span>
                  <div>
                    <strong>{t("Laptop für den Überblick")}</strong>
                    <p>{t("Inhalte, Einstellungen und Geräte bequem verwalten.")}</p>
                  </div>
                </figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>);
}
