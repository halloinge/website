import { DeviceTabletIcon, QrCodeIcon, ShareNetworkIcon } from "@phosphor-icons/react/ssr";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import styles from "./installation.module.css";

export default async function UniversalSetup() {
  const { t, i18n } = await getTranslation();
  return (
    <section id="companion" className={styles.standard} aria-labelledby="universal-title">
      <div className={styles.panel}>
        <p className="section-label">{t("Standardinstallation · Hallo Inge Universal")}</p>
        <h2 id="universal-title">{t("Am Tablet starten, später das Handy verbinden")}</h2>
        <ol className={styles.steps}>
          <li>
            <DeviceTabletIcon aria-hidden="true" size={32} weight="duotone" />
            <h3>{t("Profil anlegen")}</h3>
            <p>{t("Wähle „Am Gerät“ und gib einen Vornamen oder Spitznamen ein. Du brauchst weder WLAN noch Konto oder PIN.")}</p>
          </li>
          <li>
            <ShareNetworkIcon aria-hidden="true" size={32} weight="duotone" />
            <h3>{t("Fernzugriff einschalten")}</h3>
            <p>{t("Für den Zugriff von unterwegs verbindest du das Tablet mit dem Internet. Öffne „Einstellungen → Fernzugriff“ und aktiviere das Hallo-Inge-Relay mit dem Aufkleber oder Einmalcode.")}</p>
          </li>
          <li>
            <QrCodeIcon aria-hidden="true" size={32} weight="duotone" />
            <h3>{t("Handy verbinden")}</h3>
            <p>
              <Trans t={t} i18n={i18n}
                i18nKey="Scanne auf <part0>web.halloinge.com</part0> den QR-Code vom Tablet. Bestätige am Tablet, dass beide Zahlen übereinstimmen. Erst jetzt legst du am Handy ein Konto an."
                components={{ part0: <a href="https://web.halloinge.com/" /> }} />
            </p>
          </li>
        </ol>
        <div className={styles.actions}>
          <Link href="/angehoerige#fernzugriff">{t("Fernzugriff für Angehörige")} <ChevronArrow /></Link>
          <a href="#docker">{t("Eigenes Relay betreiben")} <ChevronArrow /></a>
        </div>
        <details className={styles.usb}>
          <summary>{t("Wie starte ich Hallo Inge Universal auf dem Dell-Tablet?")}</summary>
          <p>{t("Für das Dell Latitude 7320 Detachable brauchst du ein vorbereitetes Universal-USB-Laufwerk. Die aktuelle Version ist hier noch nicht als Download verfügbar. Der balenaCloud Image Builder erstellt eine andere Variante, die die interne SSD überschreibt.")}</p>
          <p>{t("Schließe das Laufwerk, das Netzteil und eine Tastatur an. Drücke beim Einschalten F12 und wähle den USB-Eintrag im UEFI-Menü. Lass das Laufwerk eingesteckt. Es enthält das System und später auch dein Profil.")}</p>
        </details>
      </div>
    </section>
  );
}
