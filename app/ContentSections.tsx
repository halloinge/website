
import ExternalLink from "@/app/components/ExternalLink";
import FaqItem from "./components/FaqItem";
import Link from "./LocaleLink";
import { getTranslation } from "@/lib/i18n-server";
import { repositoryUrl } from "@/lib/github";
import Image from "next/image";
import { screenshotPath } from "@/app/screenshots";
import ChevronArrow from "./components/ChevronArrow";
import site from "./Site.module.css";
import { supportedDevices } from "./deviceData";
export { supportedDevices } from "./deviceData";
export { LifestyleSection, SmartHomeSection, EcosystemSection } from "./HomeContentSections";
import {
  HouseLineIcon,
  LockKeyIcon,
  PlugsConnectedIcon,
} from "@phosphor-icons/react/ssr";
import AppShowcaseCarousel from "./AppShowcaseCarousel";

export { featureGroups } from "./featureGroups";
import { featureGroups } from "./featureGroups";

const privacyPoints = [
  {
    title: "Wo liegen meine Daten?",
    text: "Beim USB-Start liegen Profil und Fotos auf dem Stick, bei Android auf dem Tablet. Ein gekoppeltes Handy kann sie verwalten. Desktop und Browser verwenden den verbundenen Server.",
    icon: HouseLineIcon,
  },
  {
    title: "Wer hat Zugriff?",
    text: "Ein Anrufkontakt kann dich anrufen. Wer dein Profil verwaltet, kann auch Termine und Fotos ändern. Bildschirm und Fernsteuerung gibst du im Anruf einzeln frei. Mit dem Auflegen endet die Freigabe.",
    icon: LockKeyIcon,
  },
  {
    title: "Welche Dienste sind optional?",
    text: "Für Wetter, Spotify und KI-Funktionen kannst du externe Dienste verbinden. Für die dabei übertragenen Daten gelten auch die Datenschutzregeln der jeweiligen Anbieter.",
    icon: PlugsConnectedIcon,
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
    href: repositoryUrl,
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

export async function VideochatSection() {
  const { t, language } = await getTranslation();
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
                  src={screenshotPath("/screenshots/omat-menue.webp", language)}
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
  return (
    <section className="platform-section" id="geraete" aria-label={t("Gerätebeispiele")}>
      <div className="supported-device-grid">
        {supportedDevices.map((device, index) => (
          <article className="supported-device" key={device.title}>
            <h2>{t(device.title)}</h2>
            <div className="supported-device-image">
              <Image
                src={device.image}
                alt={t(device.alt)}
                loading={index === 0 ? "eager" : "lazy"}
                fill
                sizes="(max-width: 600px) 90vw, 45vw"
              />
            </div>
            <p>{t(device.text)}</p>
            <Link href={device.href} className={site.textLink}>
              {t(device.action)} <ChevronArrow />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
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
                      <ExternalLink href={product.href}>
                        {t(product.name)}
                      </ExternalLink>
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
              <h2>{t("Eigenbetrieb und betreute Angebote")}</h2>
              <p>
                {t("Bei Hallo Inge besorgst du das Gerät selbst und kümmerst dich um Einrichtung und Betrieb. Wenn du dabei Hilfe brauchst, achte beim Vergleich darauf, wer die Einrichtung übernimmt und später Fragen beantwortet.")}</p>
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
        <div className="privacy-promise">
          <div className="privacy-points">
            {privacyPoints.map((point) => {
              const PrivacyIcon = point.icon;

              return (
                <article key={point.title}>
                  <PrivacyIcon aria-hidden="true" weight="regular" />
                  <h2>{t(point.title)}</h2>
                  <p>{t(point.text)}</p>
                </article>
              );
            })}
          </div>
        </div>

        <Link href="/datenschutz" className="text-link">{t("Datenschutzerklärung für diese Website")}</Link>
      </section>);
}

export async function OpenSourceSection() {
  const { t } = await getTranslation();
  return (
    <section className="open-source-section" id="open-source">
      <div className="open-source-title">
        <h2>{t("Quellcode prüfen und anpassen")}</h2>
        <p>{t("Auf GitHub kannst du nachlesen, wie Hallo Inge funktioniert, eine eigene Version erstellen und Änderungen vorschlagen.")}</p>
        <ExternalLink id="projekt" className={site.textLink} href={repositoryUrl}>
          {t("Zum GitHub-Projekt")}
        </ExternalLink>
      </div>
    </section>
  );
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
