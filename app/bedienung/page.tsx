import { pageMetadata } from "@/lib/i18n-server";

import LivingRoom from "./LivingRoom";
import AdaptabilityPlayground from "../AdaptabilityPlayground";
import { RelatedLinks, TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Bedienung",
    description:
      "Hallo Inge an die Person anpassen: von einer einzelnen Aktion bis zum vollständigen Menü, mit großen Bedienelementen und geeigneter Hardware.",
  });
}

export default async function Page({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const tv = (await searchParams).demo === "tv";
  return (
    <TopicPage
      parent={{ href: "/funktionen", title: "Apps & Funktionen" }}
      title="Das <part0>Startmenü</part0> anpassen"
      intro="Wähle ein Beispiel. Du kannst einen Kontakt direkt anrufen oder mehrere Apps ins Menü legen."
    >
      <AdaptabilityPlayground photoExamples />
      <LivingRoom key={tv ? "tv" : "tablet"} tvStart={tv} />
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
            text: "Sieh dir die Apps auf dem Tablet und dem Handy an.",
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
