import { pageMetadata } from "@/lib/i18n-server";

import { OpenSourceSection, PrivacySection } from "../ContentSections";
import { RelatedLinks, TopicPage } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({
    title: "Betrieb, Datenschutz & Open Source",
    description:
      "Hallo Inge selbst betreiben, Zugriffe und externe Dienste bewusst verwalten sowie Quellcode und Dokumentation einsehen.",
  });
}

export default async function Page() {
  return (
    <TopicPage
      title="<part0>Open Source</part0> und Datenschutz"
      intro="Je nach Installation läuft Hallo Inge auf deinem Gerät oder einem Server. Der Quellcode ist öffentlich."
    >
      <PrivacySection />
      <OpenSourceSection />
      <RelatedLinks
        items={[
          { href: "/docs", title: "Entwickler-Doku", text: "Lokale Entwicklung, Architektur, API-Referenz und Deployment." },
          {
            href: "/installation#docker",
            title: "Server einrichten",
            text: "Anleitungen für Docker und den Fernzugriff.",
          },
          {
            href: "/funktionen/smart-home",
            title: "Home Assistant",
            text: "Ausgewählte Smart-Home-Funktionen mit Hallo Inge nutzen.",
          },
        ]}
      />
    </TopicPage>
  );
}
