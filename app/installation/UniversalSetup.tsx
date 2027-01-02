import ExternalLink, { newTabProps } from "@/app/components/ExternalLink";
import { DeviceMobileIcon, DownloadSimpleIcon, UsbIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import { getUsbImage } from "@/lib/usb-image";
import Link from "../LocaleLink";
import { activationAvailable, activationUrl } from "./availability";
import { contact } from "@/lib/contact";
import ChevronArrow from "../components/ChevronArrow";
import styles from "./installation.module.css";

export default async function UniversalSetup() {
  const [{ t, i18n, language }, image, email] = await Promise.all([getTranslation(), getUsbImage(), activationAvailable()]);
  return (
    <>
      {image ? (
      <section id="usb" className={styles.standard} aria-labelledby="usb-title">
        <div className={styles.overview}>
          <div>
            <p className={`section-label ${styles.label}`}>
              <UsbIcon aria-hidden="true" size={24} weight="duotone" />
              {t("Standardinstallation per USB-Stick")}
            </p>
            <h2 id="usb-title">{t("Dell Latitude 7320 Detachable")}</h2>
            <p>{t("Windows bleibt erhalten. Bereite am Computer einen leeren USB-C-Stick ab 16 GB vor. Der Stick wird gelöscht.")}</p>
            <div className={styles.actions}>
                <a className={styles.download} href="/api/downloads/usb" download>
                  <DownloadSimpleIcon size={24} weight="bold" aria-hidden="true" />
                  {t("Hallo Inge herunterladen")}
                  <span>{t("{{size}} GB", { size: (image.size / 1e9).toLocaleString(language, { maximumFractionDigits: 2 }) })}</span>
                </a>
              <ExternalLink className={styles.etcher} href="https://etcher.balena.io/">
                {t("balenaEtcher herunterladen")}
              </ExternalLink>
            </div>
          </div>
          <Image
            src="/presse/mockups/hallo-inge-tablet.png"
            width={2824}
            height={1802}
            loading="eager"
            sizes="(max-width: 840px) 1px, (max-width: 1410px) 31vw, 410px"
            alt={t("Tablet im Querformat mit acht großen, beschrifteten Symbolen im Hauptmenü von Hallo Inge.")}
          />
        </div>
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
      ) : (
        <section id="usb" className={styles.standard}>
          <h2>Dell Latitude 7320 Detachable</h2>
          <p>{t("Die USB-Datei ist hier derzeit nicht verfügbar.")}</p>
          <Link href="/installation/windows">{t("Hallo Inge unter Windows einrichten")} <ChevronArrow /></Link>
        </section>
      )}

      {image && <section id="tablet" className={styles.profile} aria-labelledby="tablet-title">
        <h2 id="tablet-title">{t("Am Tablet einrichten")}</h2>
        <p>
          <Trans
            t={t}
            i18n={i18n}
            i18nKey={image?.legacy
              ? "Wähle <strong>Ohne WLAN am Gerät einrichten</strong> und lege das lokale Konto und ein Profil an."
              : "Wähle <strong>Direkt am Gerät</strong>, gib einen Vornamen ein und tippe auf <strong>Inge starten</strong>."}
          />
        </p>
      </section>}

      <details className={styles.option} id="companion">
        <summary>
          <DeviceMobileIcon aria-hidden="true" size={28} weight="duotone" />
          {t("Handy verbinden")}
        </summary>
        <div className={styles.instructions}>
          <p><strong>Android</strong> · <Link href="/installation/android#companion">{t("Handy verbinden")}</Link>
          </p>
          <h3>{t("Dell mit USB-Stick")}</h3>
          <div className={styles.choice}>
            <p><strong>{t("Nur zu Hause")}</strong> · {image?.legacy
              ? t("Verbinde beide Geräte mit demselben WLAN. Wähle „Nur lokal“ und dann „Handy verbinden“. Überspringe keine Zertifikatswarnung.")
              : t("Verbinde beide Geräte mit demselben WLAN. Wähle am Tablet unter „Einstellungen → Fernzugriff“ die Option „Handy im Heimnetz verbinden“.")}</p>
            <p><strong>{t("Auch von unterwegs")}</strong> · {image?.legacy
              ? t("Wähle beim Neustart „Fernzugriff ändern“, verbinde das Tablet mit dem WLAN und wähle „Hallo Inge“.")
              : t("Öffne „Einstellungen → Fernzugriff → Fernzugriff einrichten“ und wähle „Hallo Inge“.")}
              {" "}<Trans t={t} i18n={i18n}
                i18nKey={email
                  ? "<part0>Code per E-Mail anfordern</part0> oder vorhandenen Code verwenden. Gib ihn am Tablet ein und wähle „Fernzugriff aktivieren“."
                  : "Gib deinen Einmalcode ein und wähle „Fernzugriff aktivieren“. Fehlt dir der Code, kannst du <part0>beim Support nachfragen</part0>."}
                components={{ part0: email ? <ExternalLink href={activationUrl} /> : <a href={"mailto:" + contact.email} {...newTabProps} /> }} />
            </p>
          </div>
          <ol>
            <li>{t("Scanne mit dem Handy den QR-Code auf dem Tablet.")}</li>
            <li>{t("Vergleiche die Zahlen auf beiden Geräten. Stimmen sie überein, bestätige am Tablet. Melde dich auf dem Handy an oder lege ein Konto an.")}</li>
          </ol>
          <Link href="/hilfe/family-setup#make-the-home-screen-personal">{t("Kontakt anlegen und ersten Anruf starten")} <ChevronArrow /></Link>
        </div>
      </details>
    </>
  );
}
