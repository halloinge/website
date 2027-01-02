import { ArrowClockwiseIcon, XIcon } from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import styles from "./demo.module.css";

export async function generateMetadata() {
  return pageMetadata({
    title: "Begleit-App ausprobieren",
    description: "Teste die App für Angehörige mit der Familie Sommer. Du brauchst weder ein Konto noch ein Tablet.",
  });
}

export default async function Demo() {
  const { language, t } = await getTranslation();
  return <main className={styles.demo} id="main-content">
    <header>
      <h1>{t("Hallo Inge Demo")}</h1>
      <p>{t("Nur Beispieldaten verwenden. Beim Neustart gehen deine Änderungen verloren.")}</p>
      <a href={language === "de" ? "/de/demo" : "/demo"} aria-label={t("Demo neu starten")} title={t("Demo neu starten")}>
        <ArrowClockwiseIcon size={22} aria-hidden /><span>{t("Neu starten")}</span>
      </a>
      <Link href="/angehoerige" aria-label={t("Demo beenden")} title={t("Demo beenden")}>
        <XIcon size={22} aria-hidden /><span>{t("Demo beenden")}</span>
      </Link>
    </header>
    <iframe src={`/companion-demo/index.html?lang=${language}`} title={t("Hallo Inge Begleit-App")}
      sandbox="allow-scripts allow-same-origin" allow="camera 'none'; microphone 'none'; geolocation 'none'"
      referrerPolicy="no-referrer" />
  </main>;
}
