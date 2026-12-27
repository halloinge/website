import { pageMetadata } from "@/lib/i18n-server";

import { CompanionSection, DeviceLineupSection, RemoteSection } from "../ContentSections";
import { RelatedLinks, TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Für Angehörige",
    description:
      "Hallo Inge mit der Companion App begleiten: Kontakte, Fotos, Termine, Funktionen und Geräte aus der Ferne vorbereiten.",
  });
}

export default async function Page() {
  return (
    <TopicPage
      parent={{ href: "/funktionen", title: "Apps & Funktionen" }}
      title="Begleitung durch <part0>Angehörige</part0>"
      intro="Du kannst vom Handy aus Fotos teilen, Termine eintragen und Kontakte pflegen. Auf dem Tablet sieht deine Familie die Änderungen."
    >
      <CompanionSection />
      <RemoteSection />
      <DeviceLineupSection />
      <RelatedLinks
        items={[
          {
            href: "/bedienung",
            title: "Bedienung anpassen",
            text: "Von einem Knopf bis zum vollständigen Menü.",
          },
          {
            href: "/funktionen/videoanrufe",
            title: "Videoanrufe",
            text: "Anrufen, gemeinsam aktiv sein und bei Bedarf helfen.",
          },
          {
            href: "/installation#companion",
            title: "Companion App einrichten",
            text: "Gerät koppeln und die ersten Inhalte auswählen.",
          },
        ]}
      />
    </TopicPage>
  );
}
