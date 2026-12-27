import { TopicPage } from "@/app/TopicPage";
import { pageMetadata } from "@/lib/i18n-server";
import BalenaManualGuide from "../../BalenaManualGuide";

export async function generateMetadata() {
  return pageMetadata({ title: "balenaOS und Treiber selbst einrichten", description: "Manuelle Installation von Hallo Inge für technische Betreuung und fortgeschrittene Nutzer." });
}

export default async function Page() {
  return <TopicPage parent={{ href: "/installation/balena", title: "Zur USB-Anleitung" }} title="balenaOS und Treiber <part0>selbst einrichten</part0>" intro="Manuelle Installation von Hallo Inge für technische Betreuung und fortgeschrittene Nutzer.">
    <BalenaManualGuide />
  </TopicPage>;
}
