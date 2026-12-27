import { pageMetadata } from "@/lib/i18n-server";

import NextStep from "../components/NextStep";
import { DevicesSection } from "../ContentSections";
import { RelatedLinks, TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Geräte & Plattformen",
    description:
      "Hallo Inge auf Android- und Windows-Tablets, großen Touchscreens, Fernsehern, Desktop-Systemen oder einem Raspberry Pi nutzen.",
  });
}

export default async function Page() {
  return (
    <TopicPage
      parent={{ href: "/funktionen", title: "Apps & Funktionen" }}
      title="Geräte & <part0>Plattformen</part0>"
      intro="Vielleicht hast du das passende Gerät schon zu Hause. Hier siehst du, wie Hallo Inge auf dem Tablet, am Computer und auf dem Fernseher aussieht."
    >
      <DevicesSection />
      <NextStep title="Passendes Gerät gefunden?" href="/installation" action="Hallo Inge einrichten" />
      <RelatedLinks
        items={[
          {
            href: "/hardware",
            title: "Der Aufbau mit Hallo Inge",
            text: "Das angepasste Dell-Tablet mit Holzstandfuß und Kamera.",
          },
          {
            href: "/funktionen/vergleich",
            title: "Gerätekonzepte vergleichen",
            text: "Hallo Inge und weitere Senioren-Tablet-Angebote.",
          },
          {
            href: "/bedienung",
            title: "Bedienung anpassen",
            text: "Oberfläche und Zubehör passend auswählen.",
          },
        ]}
      />
    </TopicPage>
  );
}
