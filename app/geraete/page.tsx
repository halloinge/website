import Link from "../LocaleLink";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";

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
  const { t } = await getTranslation();
  return (
    <TopicPage
      title="Welches <part0>Gerät</part0> passt?"
      intro="Das Dell Latitude 7320 Detachable kann direkt vom USB-Stick starten. Für andere Geräte wählst du die passende App. Auf dem iPad kannst du die Bedienung im Browser ausprobieren."
    >
      <Link className="text-link" href="/installation#usb">{t("Dell per USB einrichten")}</Link>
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
