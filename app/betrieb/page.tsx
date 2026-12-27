import { pageMetadata } from "@/lib/i18n-server";
import { repositoryUrl } from "@/lib/github";

import NextStep from "../components/NextStep";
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
      title="Betrieb, Datenschutz & <part0>Open Source</part0>"
      intro="Du kannst Hallo Inge auf deinem eigenen Server betreiben. Du legst fest, wer Zugriff hat und welche Dienste du verbindest."
    >
      <PrivacySection />
      <OpenSourceSection />
      <NextStep
        id="projekt"
        title="Quellcode und Dokumentation"
        href={repositoryUrl}
        action="Zum GitHub-Projekt"
      />
      <RelatedLinks
        items={[
          { href: "/docs", title: "Dokumentation", text: "Technische Anleitungen und häufige Fragen." },
          {
            href: "/installation#docker",
            title: "Server einrichten",
            text: "Den vorhandenen Docker-Aufbau installieren.",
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
