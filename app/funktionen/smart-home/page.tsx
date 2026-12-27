import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import { SmartHomeSection } from "../../ContentSections";
import { RelatedLinks, TopicPage } from "../../TopicPage";
import styles from "./smart-home.module.css";
import sensorStyles from "./sensoren.module.css";
import SensorSections from "./SensorSections";
import IntegrationAdvantages from "./IntegrationAdvantages";
import Image from "next/image";
import { WarningCircleIcon, DropIcon } from "@phosphor-icons/react/ssr";

export async function generateMetadata() {
  return pageMetadata({
  title: "Smart Home & Sensoren",
  description: "Home Assistant mit Hallo Inge nutzen: Geräte einfach bedienen, Sensorzustände anzeigen und Unterstützung im Alltag passend einrichten.",
});
}

export default async function Page() {
  const { t } = await getTranslation();
  return (
    <TopicPage title="Smart Home & <part0>Sensoren</part0>" intro="Ist das Fenster noch offen? Brennt im Flur noch Licht? Mit Home Assistant kannst du auf dem Tablet nachsehen und Geräte bedienen." parent={{ href: "/funktionen", title: "Funktionen" }}>
      <nav className={sensorStyles.anchors} aria-label={t("Auf dieser Seite")}>
        <a href="#offenes-system">{t("Offen & erweiterbar")}</a>
        <a href="#smart-home">{t("Geräte bedienen")}</a>
        <a href="#sensoren">{t("Sensoren & Alltagshilfe")}</a>
        <a href="#sensorvielfalt">{t("Sensorvielfalt")}</a>
        <a href="#alltag">{t("Im Alltag")}</a>
        <a href="#zusammenspiel">{t("Wer übernimmt was?")}</a>
        <a href="#einrichtung">{t("Einrichtung")}</a>
        <a href="#fragen">{t("Häufige Fragen")}</a>
      </nav>
      <IntegrationAdvantages />
      <div className={styles.everydayExamples}>
        <article>
          <figure>
            <Image src="/smart-home/herd-an.png" alt={t("Eine Herdplatte glüht noch in einer unbenutzten Küche.")} width={1536} height={1024} sizes="(max-width: 700px) 90vw, 45vw" />
          </figure>
          <div className={styles.exampleCopy}>
            <WarningCircleIcon aria-hidden="true" weight="regular" />
            <div><h2>{t("Der Herd ist noch an.")}</h2><p>{t("Ein möglicher Hinweis, bevor es im Alltag untergeht. Voraussetzung sind ein geeignetes Herd-Zustandssignal und eine entsprechend eingerichtete Warnregel in Home Assistant.")}</p><span>{t("Beispielszenario · separat einzurichten")}</span></div>
          </div>
        </article>
        <article>
          <figure>
            <Image src="/smart-home/wasser-unter-spuele.png" alt={t("Ein Wassersensor liegt neben einer kleinen Leckage unter der Küchenspüle.")} width={1536} height={1024} sizes="(max-width: 700px) 90vw, 45vw" />
          </figure>
          <div className={styles.exampleCopy}>
            <DropIcon aria-hidden="true" weight="regular" />
            <div><h2>{t("Wasser unter der Spüle.")}</h2><p>{t("Ein Lecksensor erkennt Wasser dort, wo es nicht hingehört. Eine freigegebene Warnung aus Home Assistant kann Hallo Inge verständlich anzeigen.")}</p><span>{t("Sensor erkennt · Hallo Inge zeigt den Hinweis")}</span></div>
          </div>
        </article>
      </div>
      <SmartHomeSection className={styles.homeAssistant} showBrandLogo />
      <SensorSections />
      <RelatedLinks items={[
        { href: "/angehoerige", title: "Begleitung durch Angehörige", text: "Persönliche Inhalte und Routinen verwalten." },
        { href: "/betrieb", title: "Betrieb & Datenschutz", text: "Verbindungen, Zugriffe und eigener Betrieb." },
      ]} />
    </TopicPage>
  );
}
