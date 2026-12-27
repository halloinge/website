import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import LinkCard from "../components/LinkCard";
import { AndroidLogoIcon, AppleLogoIcon, CubeIcon, LinuxLogoIcon, StackIcon, DeviceTabletIcon, ShareNetworkIcon, WindowsLogoIcon } from "@phosphor-icons/react/ssr";
import { TopicPage } from "../TopicPage";
import { installationMethods, relayGuide } from "./methods";
import UniversalSetup from "./UniversalSetup";
import InstallationHashRedirect from "./InstallationHashRedirect";
import styles from "./installation.module.css";

export async function generateMetadata() {
  return pageMetadata({
    title: "Installation & Downloads",
    description: "Richte Hallo Inge mit lokaler API auf dem Tablet ein. Für den Fernzugriff kannst du das Hallo-Inge-Relay oder ein eigenes Relay nutzen.",
  });
}

const icons = { balena: DeviceTabletIcon, windows: WindowsLogoIcon, macos: AppleLogoIcon, android: AndroidLogoIcon, linux: LinuxLogoIcon, dokploy: StackIcon, coolify: CubeIcon };
const groups = [
  { id: "device", anchor: "downloads", label: "Weitere Installationswege", title: "Apps und Downloads", text: "Du möchtest ein anderes System nutzen? Hier findest du die passenden Apps und die Anleitung für den balenaCloud-Kiosk." },
  { id: "server", anchor: "docker", label: "Auf deinem eigenen Server", title: "Hallo Inge selbst hosten", text: "Für die Standardinstallation brauchst du keinen eigenen Server. Wenn du selbst hosten möchtest, kannst du nur das Relay betreiben oder die Geräte-App mit Dokploy oder Coolify auf einen Server verlagern." },
];

export default async function Page() {
  const { t } = await getTranslation();
  return <TopicPage title="Hallo Inge <part0>installieren</part0>" intro="Bei der Standardinstallation laufen die Geräte-App, die Companion App und ihre API direkt auf dem Tablet. Für den Fernzugriff leitet ein Relay die verschlüsselte Verbindung vom Handy zum Tablet weiter.">
    <InstallationHashRedirect />
    <UniversalSetup />
    {groups.map((group) => <section id={group.anchor} key={group.id} aria-labelledby={`heading-${group.id}`}>
      <p className="section-label">{t(group.label)}</p>
      <h2 id={`heading-${group.id}`}>{t(group.title)}</h2>
      <p className="installation-intro">{t(group.text)}</p>
      <div className={styles.grid}>
        {group.id === "server" && <LinkCard href={relayGuide.href}
          icon={<ShareNetworkIcon size={34} weight="duotone" />}
          label={t(relayGuide.label)} title={t(relayGuide.title)}
          text={t(relayGuide.text)} action={t("Zur Anleitung auf Englisch")} />}
        {installationMethods.filter((method) => method.group === group.id).map((method) => {
          const Icon = icons[method.slug];
          return <LinkCard key={method.slug} href={`/installation/${method.slug}`}
            icon={<Icon size={34} weight="duotone" />} label={t(method.label)} title={t(method.title)}
            text={t(method.text)} action={t("Zur Anleitung")} />;
        })}
      </div>
    </section>)}
  </TopicPage>;
}
