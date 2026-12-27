import { pageMetadata } from "@/lib/i18n-server";

import LivingRoom from "./LivingRoom";
import AdaptabilityPlayground from "../AdaptabilityPlayground";
import { PrinciplesSection, TabletDetailSection } from "../ContentSections";
import { RelatedLinks, TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Bedienung",
    description:
      "Hallo Inge an die Person anpassen: von einer einzelnen Aktion bis zum vollständigen Menü, mit großen Bedienelementen und geeigneter Hardware.",
  });
}

export default async function Page() {
  return (
    <TopicPage
      parent={{ href: "/funktionen", title: "Apps & Funktionen" }}
      title="Bedienung, die sich <part0>anpasst</part0>"
      intro="Ein Knopf zum Anrufen oder Platz für alle Lieblingsapps? Probiere aus, welche Ansicht zu dir passt."
    >
      <AdaptabilityPlayground photoExamples />
      <LivingRoom />
      <TabletDetailSection />
      <PrinciplesSection />
      <RelatedLinks
        items={[
          {
            href: "/angehoerige",
            title: "Für Angehörige",
            text: "Inhalte und Einstellungen aus der Ferne vorbereiten.",
          },
          {
            href: "/funktionen",
            title: "Apps & Funktionen",
            text: "Die verfügbaren Funktionsbereiche kennenlernen.",
          },
          {
            href: "/geraete",
            title: "Geräte & Plattformen",
            text: "Geeignete Tablets, Touchscreens und Systeme vergleichen.",
          },
        ]}
      />
    </TopicPage>
  );
}
