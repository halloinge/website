import ExternalLink from "@/app/components/ExternalLink";
import GuidePhoto from "./GuidePhoto";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "@/app/LocaleLink";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./LatitudeUsbGuide.module.css";

export default async function LatitudeUsbGuide() {
  const { t, i18n } = await getTranslation();
  const strong = { part0: <strong />, part1: <strong />, part2: <strong /> };
  return <div id="latitude-usb" className={styles.guide} aria-labelledby="latitude-usb-title">
    <header className={styles.intro}>
      <h2 id="latitude-usb-title">{t("In fünf Schritten zu Hallo Inge")}</h2>
      <p>{t("Das vorbereitete Image enthält alles, was du brauchst, um zu starten.")}</p>
    </header>
    <div className={styles.preparation}>
      <h3>{t("Das brauchst du")}</h3>
      <ul>
        <li>{t("Dell Latitude 7320 Detachable mit Netzteil")}</li>
        <li>{t("USB-Stick mit mindestens 16 GB")}</li>
        <li>{t("Computer zum Vorbereiten des USB-Sticks")}</li>
        <li>{t("WLAN-Name und Passwort")}</li>
      </ul>
    </div>
    <aside className={styles.warning}>
      <strong>{t("Zuerst Daten sichern")}</strong>
      <p>{t("Windows sowie alle Daten auf Tablet und USB-Stick werden gelöscht. Sichere vorher deine Dateien und gegebenenfalls den BitLocker-Wiederherstellungsschlüssel.")}</p>
    </aside>
    <nav className={styles.jumpLinks} aria-label={t("Installationsschritte")}>
      {[ ["usb-image", "USB-Stick"], ["usb-buttons", "Ohne Tastatur"], ["usb-bios", "Secure Boot"], ["usb-install", "Installieren"], ["usb-finish", "Hallo Inge starten"] ].map(([id, label], index) => <a href={`#${id}`} key={id}><span>{index + 1}</span>{t(label)}</a>)}
    </nav>
    <ol className={styles.steps}>
      <li id="usb-image">
        <div className={styles.stepTitle}><span aria-hidden="true">01</span><h3>{t("USB-Stick vorbereiten")}</h3></div>
        <p><Trans i18n={i18n} t={t} i18nKey="Lade das <part0>Image für Hallo Inge (.img.gz)</part0> für dein Tablet und Balena-Konto im Image Builder herunter." components={strong} /></p>
        <div className={styles.actions}>
          <Link href="/installation/image-builder" className={styles.primaryLink}>{t("Hallo Inge Image Builder öffnen")} <ChevronArrow variant="button" /></Link>
          <ExternalLink href="https://etcher.balena.io/">{t("balenaEtcher herunterladen")}</ExternalLink>
        </div>
        <ol className={styles.instructions}>
          <li>{t("USB-Stick an den zweiten Computer anschließen und balenaEtcher öffnen.")}</li>
          <li><Trans i18n={i18n} t={t} i18nKey="<part0>Flash from file</part0> → IMG.GZ-Datei auswählen. Entpacken ist nicht nötig." components={strong} /></li>
          <li><Trans i18n={i18n} t={t} i18nKey="<part0>Select target</part0> → den richtigen USB-Stick wählen. Dann <part1>Flash!</part1> starten und die Prüfung abwarten." components={strong} /></li>
        </ol>
        <p className={styles.note}>{t("Den fertigen Stick sicher auswerfen.")}</p>
      </li>
      <li id="usb-buttons">
        <div className={styles.stepTitle}><span aria-hidden="true">02</span><h3>{t("BIOS ohne Tastatur öffnen")}</h3></div>
        <ol className={styles.buttonSequence}>
          <li><b>{t("Einschalten")}</b><span>{t("Einschalttaste drücken.")}</span></li>
          <li><b>{t("Lauter gedrückt halten")}</b><span>{t("Beim Dell-Logo halten, bis das Startmenü erscheint.")}</span></li>
          <li><b>{t("BIOS Setup antippen")}</b><span><Trans i18n={i18n} t={t} i18nKey="Auf dem Touchscreen <part0>BIOS SETUP</part0> antippen." components={strong} /></span></li>
        </ol>
        <GuidePhoto src="/installation/latitude/boot-menu-retouched.png" alt={t("Dell-Startmenü mit der Schaltfläche BIOS SETUP unter Pre-Boot Tasks.")} title={t("Hier öffnest du das BIOS")} caption={t("Rechts unter Pre-Boot Tasks auf BIOS SETUP tippen.")} />
      </li>
      <li id="usb-bios">
        <div className={styles.stepTitle}><span aria-hidden="true">03</span><h3>{t("Secure Boot ausschalten")}</h3></div>
        <p><Trans i18n={i18n} t={t} i18nKey="Unter <part0>Boot Configuration → Secure Boot</part0> den Schalter <part1>Enable Secure Boot</part1> auf <part2>OFF</part2> stellen." components={strong} /></p>
        <GuidePhoto src="/installation/latitude/secure-boot-retouched.png" alt={t("Dell-BIOS: Unter Boot Configuration steht Enable Secure Boot auf OFF.")} title={t("Secure Boot: OFF")} caption={t("Boot Configuration öffnen und nach unten zu Secure Boot scrollen.")} />
        <aside id="dell-battery" className={styles.battery} aria-labelledby="battery-title">
          <div className={styles.batteryLabel}>{t("Optional")}</div>
          <h4 id="battery-title">{t("Akku schonen")}</h4>
          <p>{t("Für Tablets, die meist am Netzteil bleiben:")}</p>
          <p><Trans i18n={i18n} t={t} i18nKey="Unter <part0>Power → Battery Configuration</part0> den Modus <part1>Primarily AC Use</part1> wählen." components={strong} /></p>
          <p className={styles.note}>{t("Je nach BIOS-Version heißt der Menüpunkt Power Management → Primary Battery Charge Configuration.")}</p>
        </aside>
        <p><Trans i18n={i18n} t={t} i18nKey="Zum Schluss mit <part0>APPLY CHANGES</part0> speichern und mit <part1>EXIT</part1> das BIOS verlassen." components={strong} /></p>
        <details className={styles.help}>
          <summary>{t("Der USB-Stick erscheint später nicht im Startmenü?")}</summary>
          <p>{t("Unter Integrated Devices → USB/Thunderbolt Configuration müssen Enable External USB Ports und Enable USB Boot Support eingeschaltet sein. Den Stick möglichst direkt oder über einen anderen Adapter anschließen und bei Bedarf erneut mit Etcher schreiben.")}</p>
        </details>
      </li>
      <li id="usb-install">
        <div className={styles.stepTitle}><span aria-hidden="true">04</span><h3>{t("Vom USB-Stick installieren")}</h3></div>
        <p>{t("Tablet ausschalten, Installationsstick anschließen und andere externe Datenträger abziehen. Das Netzteil bleibt angeschlossen.")}</p>
        <aside className={styles.warning}><strong>{t("Achtung: Daten werden gelöscht")}</strong><p>{t("Der Start vom USB-Stick löscht Windows und alle Daten auf dem Tablet automatisch – ohne weitere Rückfrage.")}</p></aside>
        <ol className={styles.instructions}>
          <li><Trans i18n={i18n} t={t} i18nKey="Einschalten und beim Dell-Logo wieder <part0>Lauter gedrückt halten</part0>, bis das F12-Startmenü erscheint." components={strong} /></li>
          <li><Trans i18n={i18n} t={t} i18nKey="Unter <part0>UEFI Boot Devices</part0> den <part1>USB-Stick antippen</part1> (im Foto: <part2>UEFI USB SanDisk 3.2Gen1</part2>)." components={strong} /></li>
          <li><Trans i18n={i18n} t={t} i18nKey="Die Installation läuft automatisch. <part0>Netzteil und Stick angeschlossen lassen</part0>, bis sich das Tablet nach erfolgreicher Installation ausschaltet." components={strong} /></li>
        </ol>
        <GuidePhoto src="/installation/latitude/boot-menu-retouched.png" alt={t("Dell-Startmenü: Links unter UEFI Boot Devices befindet sich der Eintrag UEFI USB SanDisk 3.2Gen1.")} title={t("Jetzt den USB-Stick auswählen")} caption={t("Links den Eintrag UEFI USB antippen, um die Installation zu starten.")} />
      </li>
      <li id="usb-finish">
        <div className={styles.stepTitle}><span aria-hidden="true">05</span><h3>{t("Stick abziehen. Hallo Inge starten.")}</h3></div>
        <ol className={styles.instructions}>
          <li><Trans i18n={i18n} t={t} i18nKey="Am ausgeschalteten Tablet den <part0>USB-Stick entfernen</part0>. Dann wieder einschalten." components={strong} /></li>
          <li><Trans i18n={i18n} t={t} i18nKey="In der WLAN-Einrichtung dein <part0>WLAN auswählen</part0> und das Passwort über die Bildschirmtastatur eingeben." components={strong} /></li>
        </ol>
      </li>
    </ol>
  </div>;
}
