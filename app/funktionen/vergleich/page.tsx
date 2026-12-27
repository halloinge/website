import { pageMetadata } from "@/lib/i18n-server";

import { ComparisonSection } from "../../ContentSections";
import { TopicPage } from "../../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Vergleich",
    description:
      "Einordnung von Hallo Inge, enna, Media4Care und emporiaTABLET nach Gerätekonzept, Betrieb und Funktionsumfang. Die Angaben sind eine Orientierung und kein unabhängiger Produkttest.",
  });
}

export default async function Page() {
  return (
    <TopicPage
      parent={{ href: "/funktionen", title: "Apps & Funktionen" }}
      title="Senioren-Tablets <part0>im Vergleich</part0>"
      intro="Einordnung von Hallo Inge, enna, Media4Care und emporiaTABLET nach Gerätekonzept, Betrieb und Funktionsumfang. Die Angaben sind eine Orientierung und kein unabhängiger Produkttest."
    >
      <ComparisonSection />
    </TopicPage>
  );
}
