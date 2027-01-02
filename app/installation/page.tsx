import {
  AndroidLogoIcon,
  AppleLogoIcon,
  CubeIcon,
  DeviceTabletIcon,
  HardDrivesIcon,
  LinuxLogoIcon,
  ShareNetworkIcon,
  StackIcon,
  WindowsLogoIcon,
} from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import LinkCard from "../components/LinkCard";
import { TopicPage } from "../TopicPage";
import { installationMethods, relayGuide } from "./methods";
import { ready as builderReady } from "@/lib/image-builder/core";
import UniversalSetup from "./UniversalSetup";
import InstallationHashRedirect from "./InstallationHashRedirect";
import styles from "./installation.module.css";

const intro =
  "Wähle dein Gerät oder verbinde dein Handy mit einem eingerichteten Tablet.";

export async function generateMetadata() {
  return pageMetadata({ title: "Installation & Downloads", description: intro });
}

const icons = {
  windows: WindowsLogoIcon,
  macos: AppleLogoIcon,
  android: AndroidLogoIcon,
  linux: LinuxLogoIcon,
  dokploy: StackIcon,
  coolify: CubeIcon,
};
const serverMethods = installationMethods.filter((method) => method.group === "server");
const appMethods = installationMethods.filter((method) => method.group === "device" && method.slug !== "balena");
const balena = installationMethods.find((method) => method.slug === "balena");

export default async function Page() {
  const [{ t }, builder] = await Promise.all([getTranslation(), builderReady()]);
  return (
    <TopicPage title="Hallo Inge <part0>einrichten</part0>" intro={intro}>
      <InstallationHashRedirect />
      <nav className={styles.jump} aria-label={t("Einrichtung auswählen")}>
        <a href="#usb">Dell Latitude 7320 Detachable</a>
        <a href="#downloads">{t("Anderes Gerät")}</a>
        <a href="#companion">{t("Handy verbinden")}</a>
      </nav>
      <UniversalSetup />
      <section id="downloads" className={styles.experimental} aria-labelledby="experimental-title">
        <h2 id="experimental-title">{t("App installieren")}</h2>
        <nav className={styles.systems} aria-label={t("App herunterladen")}>
          {appMethods.map(({ slug, title }) => {
            const Icon = icons[slug];
            return (
              <Link href={`/installation/${slug}`} key={slug}>
                <Icon size={30} weight="duotone" aria-hidden="true" />
                {t(title)}
                <ChevronArrow />
              </Link>
            );
          })}
        </nav>
        <details id="docker" className={styles.option}>
          <summary>
            <HardDrivesIcon size={28} weight="duotone" aria-hidden="true" />
            {t("Eigenen Server einrichten")}
          </summary>
          <div className={styles.instructions}>
            <p>
              {t(
                "Bei der Standardinstallation läuft Hallo Inge auf dem Tablet. Für den Fernzugriff kannst du den Dienst von Hallo Inge nutzen oder einen eigenen Server einrichten.",
              )}
            </p>
            <p>
              {t(
                "Du hast schon eine Relay-Adresse? Wähle beim Einrichten des Fernzugriffs „Eigenes Relay“. Gib Adresse und Einmalcode ein. Scanne dann den QR-Code mit der Handykamera.",
              )}
            </p>
          </div>
          <div className={styles.grid}>
            <LinkCard
              href={relayGuide.href}
              icon={<ShareNetworkIcon size={34} weight="duotone" />}
              label={t(relayGuide.label)}
              title={t(relayGuide.title)}
              text={t(relayGuide.text)}
              action={t("Zur Anleitung auf Englisch")}
            />
            {serverMethods.map((method) => {
              const Icon = icons[method.slug];
              return (
                <LinkCard
                  key={method.slug}
                  href={`/installation/${method.slug}`}
                  icon={<Icon size={34} weight="duotone" />}
                  label={t(method.label)}
                  title={t(method.title)}
                  text={t(method.text)}
                  action={t("Zur Anleitung")}
                />
              );
            })}
          </div>
        </details>
        {balena && (
          <details id="balena-os" className={styles.option}>
            <summary>
              <DeviceTabletIcon size={28} weight="duotone" aria-hidden="true" />
              {builder ? t("balenaOS für Dell · löscht die interne Festplatte") : t("balenaOS manuell installieren · löscht die interne Festplatte")}
            </summary>
            <div className={styles.instructions}>
              <p>{t(balena.text)}</p>
              <Link href={builder ? "/installation/balena" : "/installation/balena/manuell"}>
                {t("Zur Anleitung")} <ChevronArrow />
              </Link>
            </div>
          </details>
        )}
      </section>
    </TopicPage>
  );
}
