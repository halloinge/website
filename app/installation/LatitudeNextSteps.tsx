import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "@/app/LocaleLink";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./LatitudeNextSteps.module.css";

export default async function LatitudeNextSteps() {
  const { t } = await getTranslation();
  return <section id="companion" aria-labelledby="companion-title" className={styles.section}>
    <div className={styles.panel}>
      <header><p className={styles.eyebrow}>{t("Nach der Installation")}</p><h2 id="companion-title">{t("Hallo Inge einrichten")}</h2></header>
      <ol className={styles.cards}>
        <li><span className={styles.number} aria-hidden="true">01</span><h3>{t("Tablet koppeln")}</h3><p>{t("Öffne die App für Angehörige deiner Installation. Wähle „Geräte → Gerät hinzufügen“ und scanne den Code vom Tablet.")}</p></li>
        <li><span className={styles.number} aria-hidden="true">02</span><h3>{t("Kontakte & Apps")}</h3><p>{t("Füge Kontakte und Fotos hinzu und wähle die gewünschten Apps.")}</p></li>
        <li><span className={styles.number} aria-hidden="true">03</span><h3>{t("Ersten Anruf starten")}</h3><p>{t("Startet gemeinsam einen Videoanruf.")}</p></li>
      </ol>
      <div className={styles.actions}><Link className={styles.primary} href="/funktionen">{t("Apps & Funktionen entdecken")} <ChevronArrow /></Link></div>
    </div>
  </section>;
}
