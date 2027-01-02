import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import ChevronLink from "@/app/components/ChevronLink";
import Image from "next/image";
import { CameraIcon, SpeakerHighIcon, UsbIcon, BroadcastIcon, TreeIcon } from "@phosphor-icons/react/ssr";
import { TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Unsere Hardware",
    description:
      "Dell Latitude 7320 Detachable für Hallo Inge: mit Holzstandfuß, Lautsprechern, USB-Anpassungen, Zigbee und aufgesetzter Weitwinkelkamera.",
  });
}
const adaptations = [
  { title: "Holzstandfuß", text: "Ein fester Platz für das Tablet auf dem Tisch.", icon: TreeIcon },
  {
    title: "Weitwinkelkamera",
    text: "Oben aufgesetzt für Videoanrufe und einen weiteren Bildausschnitt.",
    icon: CameraIcon,
  },
  {
    title: "Lautsprecher",
    text: "Zusätzliche Lautsprecher für Gespräche, Radio und Musik.",
    icon: SpeakerHighIcon,
  },
  { title: "USB-Anpassungen", text: "Anschlüsse für die ergänzte Ausstattung.", icon: UsbIcon },
  { title: "Zigbee", text: "Anbindung kompatibler Sensoren über Home Assistant.", icon: BroadcastIcon },
];

export default async function Page() {
  const { t } = await getTranslation();
  return (
    <TopicPage
      title="Unsere <part0>Hardware</part0>"
      intro="Für Videoanrufe am Tisch haben wir ein Dell-Tablet mit Standfuß, Lautsprechern und einer Weitwinkelkamera ausgestattet."
    >
      <section className="hardware-product" aria-labelledby="hardware-title">
        <figure className="hardware-figure">
          <Image
            src="/devices/omat-client-dialog.png"
            alt={t("Videoanruf über Hallo Inge auf einem Tablet mit Holzstandfuß und aufgesetzter Kamera.")}
            width={1448}
            height={1086}
            sizes="(max-width: 800px) 90vw, 52vw"
            preload
          />
        </figure>
        <div className="hardware-description">
          <h2 id="hardware-title">
            {t("Dell Latitude")}
            <br />
            {t("7320 Detachable")}
          </h2>
          <p>
            {t(
              "Auf diesem Modell kannst du Hallo Inge vom USB-Stick starten. Die interne Festplatte bleibt dabei unverändert.",
            )}
          </p>
          <ChevronLink href="/installation#usb">{t("USB-Stick vorbereiten")}</ChevronLink>
          <p>
            {t("Für balenaOS gibt es eine eigene Anleitung. Die Installation löscht die interne Festplatte.")}
            <br />
            <ChevronLink variant="text" href="/installation/balena">
              {t("Balena installieren")}
            </ChevronLink>
          </p>
        </div>
      </section>
      <section className="hardware-everyday" aria-labelledby="hardware-everyday-title">
        <div className="hardware-everyday-heading">
          <h2 id="hardware-everyday-title">{t("Videoanrufe am Tisch")}</h2>
          <p>
            {t("Der Holzfuß hält das Tablet aufrecht. Die Kamera erfasst auch die Person, die neben dir sitzt.")}
          </p>
        </div>
        <div className="hardware-everyday-grid">
          <figure>
            <Image
              src="/devices/omat-videoanruf-wohnzimmer.png"
              alt={t("Tablet mit Hallo Inge auf einem Holztisch in einem ruhigen Wohnzimmer.")}
              width={1456}
              height={1092}
              sizes="(max-width: 800px) 90vw, 56vw"
            />
          </figure>
          <figure>
            <Image
              src="/devices/omat-videoanruf-am-tisch.png"
              alt={t("Eine ältere Frau führt am Esstisch einen Videoanruf über das Tablet mit Hallo Inge.")}
              width={1456}
              height={1092}
              sizes="(max-width: 800px) 90vw, 34vw"
            />
          </figure>
        </div>
      </section>
      <section aria-labelledby="adaptations-title">
        <h2 id="adaptations-title">{t("Die Anpassungen")}</h2>
        <div className="hardware-adaptations">
          {adaptations.map(({ title, text, icon: Icon }) => (
            <article key={title}>
              <Icon size={30} weight="light" aria-hidden="true" />
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </article>
          ))}
        </div>
      </section>
      <aside className="hardware-note">
        <p>
          {t("Du hast bereits ein Tablet? Hallo Inge lässt sich auch auf anderer kompatibler Hardware nutzen.")}
        </p>
        <ChevronLink variant="text" href="/geraete">
          {t("Gerätebeispiele ansehen")}
        </ChevronLink>
      </aside>
    </TopicPage>
  );
}
