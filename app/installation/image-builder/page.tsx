import { pageMetadata } from "@/lib/i18n-server";
import { TopicPage } from "@/app/TopicPage";
import ImageBuilder from "./ImageBuilder";
export async function generateMetadata() {
  return pageMetadata({
    title: "Hallo Inge Image Builder",
    description: "Ein Latitude-USB-Image mit deinem eigenen Balena-Konto erstellen.",
  });
}
export default async function Page() {
  return (
    <TopicPage
      parent={{ href: "/installation/balena", title: "balenaOS" }}
      title="Dein Image für Hallo Inge. <part0>Dein Balena-Konto.</part0>"
      intro="Erstelle ein USB-Installationsimage für dein Dell Latitude 7320 Detachable. Kiosk, Treiber und WLAN-Einrichtung werden für deine Flotte vorbereitet."
    >
      <ImageBuilder />
    </TopicPage>
  );
}
