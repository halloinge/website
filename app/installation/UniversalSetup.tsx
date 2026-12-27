import { DeviceMobileIcon, DownloadSimpleIcon, UsbIcon } from "@phosphor-icons/react/ssr";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import { getUsbImage } from "@/lib/usb-image";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import styles from "./installation.module.css";

export default async function UniversalSetup() {
  const [{ t, i18n, language }, image] = await Promise.all([getTranslation(), getUsbImage()]);
  return (
    <>
      <section id="usb" className={styles.standard} aria-labelledby="usb-title">
        <h2 id="usb-title">
          <UsbIcon aria-hidden="true" size={36} weight="duotone" />
          {t("USB-Stick vorbereiten")}
        </h2>
        <div className={styles.actions}>
          {image ? (
            <a className={styles.download} href="/api/downloads/usb" download>
              <DownloadSimpleIcon size={24} weight="bold" aria-hidden="true" />
              {t("Hallo Inge herunterladen")}
              <span>{t("{{size}} GB", { size: (image.size / 1e9).toLocaleString(language, { maximumFractionDigits: 2 }) })}</span>
            </a>
          ) : <p>{t("Die USB-Datei ist hier derzeit nicht verfügbar.")}</p>}
          <a className={styles.etcher} href="https://etcher.balena.io/" target="_blank" rel="noopener noreferrer">
            {t("balenaEtcher herunterladen")} <span aria-hidden="true">↗</span>
          </a>
        </div>
        {image?.legacy && (
          <p className={styles.preview}>{t("Testversion mit älterer Einrichtung. Der Start am Dell ist noch ungeprüft. Bitte nur mit Testdaten verwenden.")}</p>
        )}
        <ol className={styles.steps}>
          <li>
            <h3>{t("Datei auswählen")}</h3>
            <p><Trans t={t} i18n={i18n}
              i18nKey="Öffne balenaEtcher am Computer. Klicke auf <strong>Flash from file</strong> und wähle die Hallo-Inge-Datei aus. Du musst sie nicht entpacken." /></p>
          </li>
          <li>
            <h3>{t("USB-Stick beschreiben")}</h3>
            <p><Trans t={t} i18n={i18n}
              i18nKey="Wähle den Stick unter <strong>Select target</strong>. <strong>Alle Daten darauf werden gelöscht.</strong> Klicke auf <strong>Flash!</strong> und warte auf die Prüfung. Wirf den Stick danach sicher aus." /></p>
          </li>
          <li>
            <h3>{t("Tablet starten")}</h3>
            <p><Trans t={t} i18n={i18n}
              i18nKey="Schließe Stick und Netzteil an. Schalte das Tablet ein. Halte beim Dell-Logo die <strong>Lauter-Taste</strong> gedrückt oder drücke mehrmals <strong>F12</strong> auf der Tastatur. Wähle den USB-Stick." /></p>
            <a className={styles.menuPhoto} href="/installation/latitude/boot-menu-retouched.png" target="_blank" rel="noopener noreferrer">
              {t("Startmenü ansehen")} <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ol>
        <p className={styles.reminder}>
          <Trans t={t} i18n={i18n}
            i18nKey="<strong>Lass den USB-Stick eingesteckt.</strong> Hallo Inge läuft direkt vom Stick und speichert dort dein Profil. Die Festplatte im Tablet bleibt unverändert." />
        </p>
      </section>

      <section id="tablet" className={styles.profile} aria-labelledby="tablet-title">
        <h2 id="tablet-title">{t("Am Tablet einrichten")}</h2>
        {image?.legacy && (
          <p><Trans t={t} i18n={i18n}
            i18nKey="Wähle in der USB-Testversion <strong>Ohne WLAN am Gerät einrichten</strong>. Lege das lokale Konto und ein Testprofil direkt am Tablet an." /></p>
        )}
        <p><Trans t={t} i18n={i18n}
          i18nKey="Siehst du <strong>Am Gerät</strong>? Tippe darauf, gib einen Vornamen ein und wähle <strong>Einrichtung abschließen</strong> und dann <strong>Inge öffnen</strong>. Das geht ohne WLAN, Konto oder PIN." /></p>
      </section>

      <details className={styles.option} id="companion">
        <summary>
          <DeviceMobileIcon aria-hidden="true" size={28} weight="duotone" />
          {t("Handy verbinden")}
        </summary>
        <div className={styles.instructions}>
          <ol>
            <li>
              {t("Verbinde das Tablet mit dem WLAN. Öffne „Einstellungen → Fernzugriff“ und tippe auf „Fernzugriff einrichten“.")}
              {image?.legacy && <p>{t("In der USB-Testversion wählst du stattdessen beim Neustart „Fernzugriff ändern“.")}</p>}
            </li>
            <li>{t("Lass „Hallo Inge“ ausgewählt. Scanne mit dem Tablet den QR-Aufkleber oder gib den Einmalcode ein. Tippe auf „Fernzugriff aktivieren“.")}</li>
            <li>
              <Trans t={t} i18n={i18n}
                i18nKey="Scanne jetzt mit der Handykamera den QR-Code auf dem Tablet. Das geht auch auf <part0>web.halloinge.com</part0>."
                components={{ part0: <a href="https://web.halloinge.com/" /> }} />
            </li>
            <li>{t("Vergleiche die Zahlen auf beiden Geräten. Stimmen sie überein, bestätige am Tablet. Melde dich auf dem Handy an oder lege ein Konto an.")}</li>
          </ol>
          <Link href="/angehoerige#fernzugriff">{t("Was kann ich vom Handy aus machen?")} <ChevronArrow /></Link>
        </div>
      </details>
    </>
  );
}
