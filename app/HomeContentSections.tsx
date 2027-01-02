"use client";
import { ExternalLinkIcon, newTabProps } from "@/app/components/ExternalLink";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import {
  HandTapIcon,
  SlidersHorizontalIcon,
  WifiHighIcon,
} from "@phosphor-icons/react";

const smartHomeBenefits = [
  {
    number: "01",
    title: "Licht und Rollläden",
    text: "Tippe auf die Taste für das Flurlicht oder fahre die Rollläden herunter.",
    icon: HandTapIcon,
  },
  {
    number: "02",
    title: "Einstellungen ändern",
    text: "Deine Familie kann die Einstellungen vom Handy aus ändern.",
    icon: WifiHighIcon,
  },
  {
    number: "03",
    title: "Schalter sortieren",
    text: "Wähle die Geräte für das Tablet aus und setze häufig genutzte Schalter nach oben.",
    icon: SlidersHorizontalIcon,
  },
];

const lifestyleMoments = [
  {
    src: "/lifestyle/hauptmenue-am-kuechentisch.webp",
    width: 1536,
    height: 1024,
    alt: "Eine ältere Frau bedient das persönliche Hauptmenü von Hallo Inge auf einem Tablet an ihrem Küchentisch.",
    title: "Selbstständig starten.",
    text: "Das persönliche Hauptmenü zeigt nur die Funktionen, die im Alltag wirklich gebraucht werden.",
  },
  {
    src: "/lifestyle/radio-im-wohnzimmer.webp",
    width: 1536,
    height: 1024,
    alt: "Ein älterer Mann wählt auf seinem Tablet im Wohnzimmer einen Radiosender und stellt die Lautstärke ein.",
    title: "Radio ohne Suchen.",
    text: "Vertraute Sender und die Lautstärke bleiben mit großen Bedienelementen direkt erreichbar.",
  },
  {
    src: "/lifestyle/kalender-gemeinsam-pruefen.webp",
    width: 1535,
    height: 1024,
    alt: "Eine ältere Frau und ihre Tochter betrachten gemeinsam den Tageskalender auf einem Tablet vor ihnen.",
    title: "Termine gemeinsam im Blick.",
    text: "Der Tagesplan ist sofort verständlich und lässt sich bei Bedarf zusammen durchgehen.",
  },
];

export function LifestyleSection() {
  const { t } = useTranslation();
  return (<section className="lifestyle-section" id="alltag">
        <div className="lifestyle-heading section-shell">
          <div>
            <h2>{t("Beispiele aus dem Alltag")}</h2>
            <p>
              {t("Ob Tagesplanung, Radio oder eine kleine Aktivität: Hallo Inge passt in vertraute Abläufe und bleibt dabei ruhig, klar und gut bedienbar.")}</p>
          </div>
        </div>

        <div className="lifestyle-story">
          {lifestyleMoments.slice(0, 1).map((moment) => (
            <figure
              className="lifestyle-card lifestyle-card-lead"
              key={moment.src}
            >
              <div className="lifestyle-image">
                <Image
                  src={moment.src}
                  alt={t(moment.alt)}
                  width={moment.width}
                  height={moment.height}
                  sizes="(max-width: 900px) 90vw, 62vw"
                />
              </div>
              <figcaption>
                <span>01</span>
                <div>
                  <strong>{t(moment.title)}</strong>
                  <p>{t(moment.text)}</p>
                </div>
              </figcaption>
            </figure>
          ))}

          <div className="lifestyle-supporting">
            {lifestyleMoments.slice(1).map((moment, index) => (
              <figure className="lifestyle-card" key={moment.src}>
                <div className="lifestyle-image">
                  <Image
                    src={moment.src}
                    alt={t(moment.alt)}
                    width={moment.width}
                    height={moment.height}
                    sizes="(max-width: 900px) 90vw, 43vw"
                  />
                </div>
                <figcaption>
                  <span>{t(String(index + 2).padStart(2, "0"))}</span>
                  <div>
                    <strong>{t(moment.title)}</strong>
                    <p>{t(moment.text)}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>);
}

export function SmartHomeSection({ className = "" }: { className?: string }) {
  const { t } = useTranslation();
  return (<section
        className={`smart-home-section ${className}`}
        id="smart-home"
        aria-labelledby="smart-home-title"
      >
        <div className="smart-home-heading section-shell">
          <h2 id="smart-home-title">{t("Geräte bedienen")}</h2>
        </div>

        <div className="smart-home-experience">
          <Image
            src="/images/home-assistant-deviceapp-mockup.png"
            alt={t("Beispiel einer einfachen Smart-Home-Ansicht auf dem Tablet mit Hallo Inge")}
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ display: "block", width: "100%", height: "auto", borderRadius: 24 }}
          />

          <ol className="smart-home-benefits">
            {smartHomeBenefits.map((benefit) => {
              const BenefitIcon = benefit.icon;

              return (
                <li key={benefit.number}>
                  <span>{t(benefit.number)}</span>
                  <BenefitIcon
                    aria-hidden="true"
                    className="smart-home-benefit-icon"
                    weight="thin"
                  />
                  <div>
                    <h3>{t(benefit.title)}</h3>
                    <p>{t(benefit.text)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

      </section>);
}

export function EcosystemSection() {
  const { t } = useTranslation();
  return (<section
        className="open-ecosystem"
        aria-labelledby="open-ecosystem-title"
      >
        <div className="open-ecosystem-copy">
          <p className="section-label">{t("Weiterführende Organisationen")}</p>
          <h2 id="open-ecosystem-title">
            {t("Privatsphäre und offene Software")}</h2>
          <p>
            {t("Hallo Inge ist ein Projekt der Open Home Foundation und der Polyxo Studios GmbH. Es ist komplett Open Source.")}</p>
        </div>

        <div className="open-ecosystem-logos">
          <a
            className="ecosystem-logo ecosystem-logo-ohf"
            href="https://www.openhomefoundation.org/"
            {...newTabProps}
          >
            <span className="ecosystem-logo-kicker">{t("Open Home Foundation")}</span>
            <Image
              src="/brands/open-home-foundation.svg"
              alt={t("Open Home Foundation")}
              width={1578}
              height={356}
              sizes="(max-width: 900px) 82vw, 39vw"
            />
            <span className="ecosystem-logo-caption">
              {t("Privatsphäre · Wahlfreiheit · Nachhaltigkeit")}<ExternalLinkIcon />
            </span>
          </a>

          <a
            className="ecosystem-logo ecosystem-logo-osi"
            href="https://opensource.org/"
            {...newTabProps}
          >
            <span className="ecosystem-logo-kicker">{t("Offener Quellcode")}</span>
            <Image
              src="/brands/open-source-initiative.png"
              alt={t("Open Source Initiative")}
              width={1488}
              height={720}
              sizes="(max-width: 900px) 78vw, 31vw"
            />
            <span className="ecosystem-logo-caption">
              {t("Nachvollziehbar · Anpassbar · Erweiterbar")}<ExternalLinkIcon />
            </span>
          </a>
        </div>

      </section>);
}
