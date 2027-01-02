import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedLinks, TopicPage } from "../../TopicPage";
import { hostedPairingAvailable } from "../availability";
import AppDownloads from "../AppDownloads";
import { getAppDownloads } from "../downloads";
import Link from "../../LocaleLink";
import { ready as builderReady } from "@/lib/image-builder/core";
import BalenaGuide from "../BalenaGuide";
import DeviceSetup from "../DeviceSetup";
import LatitudeNextSteps from "../LatitudeNextSteps";
import InstallationGuide from "../InstallationGuide";
import { installationMethods } from "../methods";
import styles from "../installation.module.css";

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
  const parent = { href: "/installation#downloads", title: "Installation & Downloads" };
  const desktop = entry.group === "device" && entry.slug !== "balena" && entry.slug !== "android";
  const [downloads, pairing] = await Promise.all([
    entry.group === "device" && entry.slug !== "balena" ? getAppDownloads(entry.slug) : null,
    entry.group === "device" ? hostedPairingAvailable(entry.slug === "android") : true,
  ]);
  const alternatives = (
    <RelatedLinks items={[{ href: "/installation", title: "Alle Installationsmethoden", text: "Eine andere Plattform oder einen eigenen Server auswählen." }]} />
  );
  const builderOnline = entry.slug === "balena" && await builderReady();
  if (downloads && !downloads.some(app => app.links.some(link => link.available))) {
    return (
      <TopicPage
        parent={parent}
        title="Hallo Inge auf <part0>{{platform}}</part0>"
        values={{ platform: entry.title }}
        intro="Der Download ist gerade nicht verfügbar."
      >
        <div id="downloads" className={styles.browserApp}>
          <Link className={styles.download} href="/bedienung#wohnzimmer">{t("Anruf in der Demo testen")}</Link>
        </div>
        {alternatives}
      </TopicPage>
    );
  }
  return <TopicPage parent={parent} title="Hallo Inge mit <part0>{{platform}}</part0> installieren" values={{ platform: entry.title }} intro={entry.text}>
    {entry.slug === "android" && !pairing && <p className="installation-status">
      {t("Die Verbindung zum Handy ist gerade nicht verfügbar. Wähle „Direkt am Gerät“ und verbinde dein Handy später.")}
    </p>}
    {(desktop || (builderOnline && !pairing)) && <p className="installation-status">
      {pairing ? t("Die Desktop-App verbindet sich mit omat.wirewire.de.") : t("Die Kopplung über omat.wirewire.de ist gerade nicht erreichbar. Die App lässt sich mit einem eigenen Server verwenden.")}
    </p>}
    {entry.slug === "balena" ? <BalenaGuide available={builderOnline} /> : entry.slug === "dokploy" || entry.slug === "coolify" ? <section>
      <p className="section-label">{t("Auf dem eigenen Server")}</p>
      <h2><Trans i18n={i18n} t={t} i18nKey="Docker mit {{value0}}" values={{ value0: t(entry.title) }} /></h2>
      <p className="installation-intro">{t("Die Konfiguration startet die Geräte-App und den YOLO-Dienst. Die Companion API wird separat angebunden.")}</p>
      <p className="installation-status">{t("Eine fertige One-click-Vorlage ist noch nicht veröffentlicht. Mit den folgenden Einstellungen lässt sich der vorhandene Docker-Aufbau direkt einrichten.")}</p>
      <InstallationGuide platform={entry.slug} />
    </section> : downloads && <AppDownloads apps={downloads} />}
    {entry.slug === "balena" ? (builderOnline && pairing && <LatitudeNextSteps />) : (entry.slug === "android" || (desktop && pairing)) && <DeviceSetup android={entry.slug === "android"} />}
    {alternatives}
  </TopicPage>;
}
