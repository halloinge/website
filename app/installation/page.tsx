import {
  AndroidLogoIcon, AppleLogoIcon, CubeIcon, DesktopIcon, DeviceTabletIcon,
  HardDrivesIcon, LinuxLogoIcon, ShareNetworkIcon, StackIcon, WindowsLogoIcon,
} from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import LinkCard from "../components/LinkCard";
import { TopicPage } from "../TopicPage";
import { installationMethods, relayGuide } from "./methods";
import UniversalSetup from "./UniversalSetup";
import InstallationHashRedirect from "./InstallationHashRedirect";
import styles from "./installation.module.css";

const intro = "Für dein Dell Latitude 7320 Detachable brauchst du einen Computer und einen leeren USB-Stick ab 16 GB. Der Stick sollte USB-C haben oder über einen Adapter passen.";

export async function generateMetadata() {
  return pageMetadata({ title: "Installation & Downloads", description: intro });
}

const icons = {
  balena: DeviceTabletIcon, windows: WindowsLogoIcon, macos: AppleLogoIcon,
  android: AndroidLogoIcon, linux: LinuxLogoIcon, dokploy: StackIcon, coolify: CubeIcon,
};
const groups = [
  { id: "device", anchor: "downloads", title: "Weitere Apps und Downloads", icon: DesktopIcon },
  { id: "server", anchor: "docker", title: "Hallo Inge selbst hosten", icon: HardDrivesIcon },
];

export default async function Page() {
  const { t } = await getTranslation();
  return (
    <TopicPage title="Hallo Inge <part0>einrichten</part0>" intro={intro}>
      <InstallationHashRedirect />
      <UniversalSetup />
      {groups.map(({ id, anchor, title, icon: GroupIcon }) => (
        <details id={anchor} key={id} className={styles.option}>
          <summary>
            <GroupIcon size={28} weight="duotone" aria-hidden="true" />
            {t(title)}
          </summary>
          {id === "server" && (
            <div className={styles.instructions}>
              <p>{t("Bei der Standardinstallation läuft Hallo Inge auf dem Tablet. Für den Fernzugriff kannst du den Dienst von Hallo Inge nutzen oder einen eigenen Server einrichten.")}</p>
              <p>{t("Du hast schon eine Relay-Adresse? Wähle beim Einrichten des Fernzugriffs „Eigenes Relay“. Gib Adresse und Einmalcode ein. Scanne dann den QR-Code mit der Handykamera.")}</p>
            </div>
          )}
          <div className={styles.grid}>
            {id === "server" && (
              <LinkCard href={relayGuide.href} icon={<ShareNetworkIcon size={34} weight="duotone" />}
                label={t(relayGuide.label)} title={t(relayGuide.title)}
                text={t(relayGuide.text)} action={t("Zur Anleitung auf Englisch")} />
            )}
            {installationMethods.filter((method) => method.group === id).map((method) => {
              const Icon = icons[method.slug];
              return <LinkCard key={method.slug} href={`/installation/${method.slug}`}
                icon={<Icon size={34} weight="duotone" />} label={t(method.label)} title={t(method.title)}
                text={t(method.text)} action={t("Zur Anleitung")} />;
            })}
          </div>
        </details>
      ))}
    </TopicPage>
  );
}
