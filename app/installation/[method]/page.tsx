import { Trans } from "react-i18next/TransWithoutContext";
import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedLinks, TopicPage } from "../../TopicPage";
import AppDownloads from "../AppDownloads";
import BalenaGuide from "../BalenaGuide";
import DeviceSetup from "../DeviceSetup";
import LatitudeNextSteps from "../LatitudeNextSteps";
import InstallationGuide from "../InstallationGuide";
import { installationMethods } from "../methods";

type Props = { params: Promise<{ method: string }> };
export const revalidate = 300;
export function generateStaticParams() {
  return installationMethods.map(({ slug }) => ({ method: slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { method } = await params;
  const entry = installationMethods.find(({ slug }) => slug === method);
  const { t } = await getTranslation();
  return entry ? pageMetadata({ title: t("Hallo Inge mit {{platform}} installieren", { platform: entry.title }), description: entry.text }) : {};
}
export default async function Page({ params }: Props) {
  const { t, i18n } = await getTranslation();
  const { method } = await params;
  const entry = installationMethods.find(({ slug }) => slug === method);
  if (!entry) notFound();
  return <TopicPage parent={{ href: "/installation", title: "Installation & Downloads" }} title="Hallo Inge mit <part0>{{platform}}</part0> installieren" values={{ platform: entry.title }} intro={entry.text}>
    {entry.slug === "balena" ? <BalenaGuide /> : entry.slug === "dokploy" || entry.slug === "coolify" ? <section>
      <p className="section-label">{t("Auf dem eigenen Server")}</p>
      <h2><Trans i18n={i18n} t={t} i18nKey="Docker mit {{value0}}" values={{ value0: t(entry.title) }} /></h2>
      <p className="installation-intro">{t("Die Konfiguration startet die Geräte-App und den YOLO-Dienst. Die Companion API wird separat angebunden.")}</p>
      <p className="installation-status">{t("Eine fertige One-click-Vorlage ist noch nicht veröffentlicht. Mit den folgenden Einstellungen lässt sich der vorhandene Docker-Aufbau direkt einrichten.")}</p>
      <InstallationGuide platform={entry.slug} />
    </section> : <AppDownloads platform={entry.slug} />}
    {entry.slug === "balena" ? <LatitudeNextSteps /> : <DeviceSetup />}
    <RelatedLinks items={[{ href: "/installation", title: "Alle Installationsmethoden", text: "Eine andere Plattform oder einen eigenen Server auswählen." }]} />
  </TopicPage>;
}
