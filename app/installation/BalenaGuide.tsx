import LatitudeUsbGuide from "./LatitudeUsbGuide";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "@/app/LocaleLink";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./LatitudeUsbGuide.module.css";

export default async function BalenaGuide() {
  const { t } = await getTranslation();
  return <section id="balena" aria-label={t("Installation auf dem Dell Latitude 7320 Detachable")}>
    <LatitudeUsbGuide />
    <p className={styles.manualLink}><Link href="/installation/balena/manuell">{t("Für Fortgeschrittene: balenaOS und Treiber selbst einrichten")} <ChevronArrow /></Link></p>
  </section>;
}
