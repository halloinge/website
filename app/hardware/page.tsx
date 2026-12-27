import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import ChevronLink from "@/app/components/ChevronLink";
import Image from "next/image";
import { CameraIcon, SpeakerHighIcon, UsbIcon, BroadcastIcon, TreeIcon } from "@phosphor-icons/react/ssr";
import { TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({ title: "Unsere Hardware", description: "Dell Latitude 7320 Detachable für Hallo Inge: mit Holzstandfuß, Lautsprechern, USB-Anpassungen, Zigbee und aufgesetzter Weitwinkelkamera." });
}
const adaptations = [
  { title: "Holzstandfuß", text: "Ein fester Platz für das Tablet auf dem Tisch.", icon: TreeIcon },
  { title: "Weitwinkelkamera", text: "Oben aufgesetzt für Videoanrufe und einen weiteren Bildausschnitt.", icon: CameraIcon },
  { title: "Lautsprecher", text: "Zusätzliche Lautsprecher für Gespräche, Radio und Musik.", icon: SpeakerHighIcon },
  { title: "USB-Anpassungen", text: "Anschlüsse für die ergänzte Ausstattung.", icon: UsbIcon },
  { title: "Zigbee", text: "Anbindung kompatibler Sensoren über Home Assistant.", icon: BroadcastIcon },
];

export default async function Page() {
  const { t } = await getTranslation();
  return <TopicPage title="Unsere <part0>Hardware</part0>" intro="Ein Dell-Tablet, ergänzt für den Alltag mit Hallo Inge.">
    <section className="hardware-product" aria-labelledby="hardware-title">
      <figure className="hardware-figure"><Image src="/devices/omat-client-dialog.png" alt={t("Videoanruf über Hallo Inge auf einem Tablet mit Holzstandfuß und aufgesetzter Kamera.")} width={1448} height={1086} sizes="(max-width: 800px) 90vw, 52vw" preload /><figcaption>{t("Hallo Inge auf einem Tablet mit festem Holzstandfuß und aufgesetzter Kamera.")}</figcaption></figure>
      <div className="hardware-description"><p className="section-label">{t("Der Aufbau mit Hallo Inge")}</p><h2 id="hardware-title">{t("Dell Latitude")}<br />{t("7320 Detachable")}</h2><p>{t("Das Windows-Tablet bildet die Basis. Dazu kommen ein Holzstandfuß, Lautsprecher, USB-Anpassungen, Zigbee und eine oben aufgesetzte Weitwinkelkamera.")}</p><ChevronLink href="/installation/balena">{t("Balena installieren")}</ChevronLink></div>
    </section>
    <section className="hardware-everyday" aria-labelledby="hardware-everyday-title">
      <div className="hardware-everyday-heading"><p className="section-label">{t("Im Alltag")}</p><h2 id="hardware-everyday-title">{t("Ein fester Platz für Nähe")}</h2><p>{t("Der Aufbau bleibt stehen, wo Gespräche stattfinden. So ist Hallo Inge bereit, ohne dass das Tablet gehalten oder jedes Mal neu aufgestellt werden muss.")}</p></div>
      <div className="hardware-everyday-grid">
        <figure><Image src="/devices/omat-videoanruf-wohnzimmer.png" alt={t("Tablet mit Hallo Inge auf einem Holztisch in einem ruhigen Wohnzimmer.")} width={1456} height={1092} sizes="(max-width: 800px) 90vw, 56vw" /><figcaption>{t("Bereit am vertrauten Platz im Wohnzimmer.")}</figcaption></figure>
        <figure><Image src="/devices/omat-videoanruf-am-tisch.png" alt={t("Eine ältere Frau führt am Esstisch einen Videoanruf über das Tablet mit Hallo Inge.")} width={1456} height={1092} sizes="(max-width: 800px) 90vw, 34vw" /><figcaption>{t("Videoanrufe am Tisch, ohne das Gerät in der Hand halten zu müssen.")}</figcaption></figure>
      </div>
    </section>
    <section aria-labelledby="adaptations-title"><h2 id="adaptations-title">{t("Die Anpassungen")}</h2><div className="hardware-adaptations">{adaptations.map(({ title, text, icon: Icon }) => <article key={title}><Icon size={30} weight="light" aria-hidden="true" /><h3>{t(title)}</h3><p>{t(text)}</p></article>)}</div></section>
    <aside className="hardware-note"><p>{t("Du hast bereits ein Tablet? Hallo Inge lässt sich auch auf anderer kompatibler Hardware nutzen.")}</p><ChevronLink variant="text" href="/geraete">{t("Gerätebeispiele ansehen")}</ChevronLink></aside>
  </TopicPage>;
}
