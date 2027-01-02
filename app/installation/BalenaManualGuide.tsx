import ExternalLink from "@/app/components/ExternalLink";
import Link from "@/app/LocaleLink";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import { repositoryUrl as repo } from "@/lib/github";

const hardwareDocs = `${repo}/blob/main/deviceapp/electron/balena`;
const dellManual = "https://www.dell.com/support/manuals/en-us/latitude-13-7320-detachable-laptop/latitude_7320_sm";
const biosDefaults = [
  ["Boot Configuration → Boot Sequence", "UEFI", "Startmodus prüfen."],
  ["Integrated Devices → USB/Thunderbolt Configuration → Enable External USB Ports", "Ein / Enabled", "USB-Anschlüsse freigeben."],
  ["Integrated Devices → USB/Thunderbolt Configuration → Enable USB Boot Support", "Ein / Enabled", "Installationsstick starten können."],
  ["Storage → Storage Interface → Port Enablement → M.2 PCIe SSD", "Ein / Enabled", "Interne SSD verfügbar halten."],
  ["Integrated Devices → Camera → Enable Camera", "Ein / Enabled", "Interne Kameras freigeben."],
  ["Integrated Devices → Audio → Enable Audio", "Ein / Enabled", "Audiocontroller und angebotene Unteroptionen aktivieren."],
  ["Connection → Wireless Device Enable → WLAN / Bluetooth", "Ein / Enabled", "WLAN und Bluetooth-Zubehör ermöglichen."],
  ["Integrated Devices → Unobtrusive Mode", "Aus / Disabled", "Keine Unterdrückung von Licht und Ton."],
];

export default async function BalenaManualGuide() {
  const { t, i18n } = await getTranslation();
  return <section id="balena" aria-label={t("balenaOS und Treiber selbst einrichten")}>
      <p>{t("Die folgende Anleitung beschreibt die manuelle Einrichtung mit dem älteren dokumentierten Teststand. Bei Verwendung des vorbereiteten USB-Images sind diese Schritte nicht erforderlich.")}</p>
    <ol className="docker-steps">
      <li>
        <h3>{t("Tablet und Zubehör vorbereiten")}</h3>
        <p>{t("Du brauchst das Dell Latitude 7320 Detachable am Netzteil, eine angeschlossene Tastatur, einen ausreichend großen USB-Stick für das balenaOS-Image und gegebenenfalls einen USB-C-Adapter. Auf einem zweiten Computer werden das Image und der Code von Hallo Inge vorbereitet. Halte WLAN-Zugangsdaten bereit oder nutze einen kompatiblen USB-Ethernet-Adapter.")}</p>
        <p>{t("Für andere Latitude-Modelle sind insbesondere die internen Audio- und Kameratreiber separat zu prüfen. Kläre die Verfügbarkeit passender Treiberpakete vor dem Löschen von Windows.")}</p>
      </li>
      <li>
        <h3>{t("Fleet anlegen und Image herunterladen")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="Im <part0>balenaCloud-Dashboard</part0> eine eigene Fleet für dieses Tablet anlegen. Als Gerätetyp <part1>Generic x86_64 (GPT)</part1> wählen. Über <part2>Add device</part2> das balenaOS-Image mit WLAN-Zugang oder Ethernet konfigurieren und herunterladen." components={{ part0: <ExternalLink className="text-link" href="https://dashboard.balena-cloud.com/" />, part1: <strong />, part2: <strong /> }} /></p>
        <dl className="installation-settings">
          <div><dt>{t("Gerätetyp")}</dt><dd>{t("Generic x86_64 (GPT)")}</dd></div>
          <div><dt>{t("Architektur")}</dt><dd>{t("amd64 / x86_64")}</dd></div>
          <div><dt>{t("Dokumentierter Teststand")}</dt><dd>{t("balenaOS 8.0.4")}</dd></div>
          <div><dt>{t("Kernel der Dell-Treiber")}</dt><dd><code>6.18.6-yocto-standard</code></dd></div>
        </dl>
        <p>{t("Die im Projekt „Hallo Inge“ dokumentierten Dell-Treiber passen exakt zu diesem Teststand. Ein neueres balenaOS benötigt erneut geprüfte, zum Kernel passende Pakete. Falls 8.0.4 nicht angeboten wird, zuerst die Treiber für die verfügbare Version klären.")}</p>
        <p>{t("Die folgenden Schritte beschreiben die Installation ohne Secure Boot und Festplattenverschlüsselung. Die entsprechende Secure-Boot-Option beim Erstellen des Images ausgeschaltet lassen.")}</p>
      </li>
      <li>
        <h3 id="dell-bios">{t("Im Dell-BIOS Secure Boot ausschalten")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="Bei unserer Installation auf dem Dell Latitude 7320 Detachable musste im BIOS nur <part0>Secure Boot ausgeschaltet</part0> werden. Die übrigen Einstellungen waren bereits passend gesetzt." components={{ part0: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Mit Tastatur:</part0> Tablet einschalten und sofort mehrfach <part1>F2</part1> drücken. Alternativ über <part2>F12 → BIOS Setup</part2> gehen. Bei einem bereits gestarteten Betriebssystem neu starten und erneut versuchen." components={{ part0: <strong />, part1: <strong />, part2: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Ohne Tastatur:</part0> Beim Dell-Logo die Lauter-Taste gedrückt halten. Im erscheinenden F12-Menü mit Lauter <part1>BIOS Setup</part1> auswählen und mit Leiser bestätigen. Das beschreibt Dell im <part2>Zugang ohne Tastatur</part2>." components={{ part0: <strong />, part1: <strong />, part2: <ExternalLink className="text-link" href={`${dellManual}/entering-bios-without-keyboard?guid=guid-afef30db-83ee-42e2-a0d4-8a1baa76d9f7&lang=en-us`} /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="Unter <part0>Boot Configuration → Secure Boot → Enable Secure Boot</part0> auf <part1>Aus / Disabled</part1> stellen. Mit <part2>Apply Changes / Apply</part2> speichern und das BIOS über <part3>Exit</part3> verlassen. Die Beschriftung kann je nach BIOS-Version variieren." components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong /> }} /></p>
        <p><Link className="text-link" href="/installation/balena#dell-battery">{t("Ladeeinstellung für dauerhaften Netzbetrieb einrichten")}</Link></p>
        <details className="installation-extra">
          <summary>{t("Weitere BIOS-Einstellungen: Standardwerte prüfen")}</summary>
          <p>{t("Diese Werte müssen für die Installation und die Nutzung der Gerätefunktionen stimmen. Bei unserem Tablet waren sie bereits richtig voreingestellt, sodass keine weiteren Änderungen nötig waren. Bei einem zuvor anders eingerichteten Gerät die Werte mit der Tabelle vergleichen und nur Abweichungen korrigieren.")}</p>
          <p><Trans i18n={i18n} t={t} i18nKey="Die Menüpfade entsprechen dem <part0>Dell-Servicehandbuch</part0>. Je nach BIOS-Version und Ausstattung können einzelne Punkte anders angeordnet sein oder fehlen." components={{ part0: <ExternalLink className="text-link" href={`${dellManual}/system-setup-options?guid=guid-4ae4a0df-e9bc-4a7c-ab96-b1810a5dc9cd&lang=en-us`} /> }} /></p>
          <table className="dell-bios-table">
            <caption>{t("Bereits passende BIOS-Standardwerte unseres Tablets")}</caption>
            <thead><tr><th scope="col">{t("Menüpfad")}</th><th scope="col">{t("Sollwert")}</th></tr></thead>
            <tbody>{biosDefaults.map(([path, value, reason]) => <tr key={path}><th scope="row">{t(path)}</th><td><strong>{t(value)}</strong><span>{t(reason)}</span></td></tr>)}</tbody>
          </table>
          <p><Trans i18n={i18n} t={t} i18nKey="Falls du etwas geändert hast, mit <part0>Apply Changes / Apply</part0> speichern und über <part1>Exit</part1> verlassen. Für diese Einrichtung müssen weder TPM noch Secure-Boot-Schlüssel gelöscht werden. Auch die BIOS-Funktion zum Löschen des Laufwerks wird nicht benötigt." components={{ part0: <strong />, part1: <strong /> }} /></p>
        </details>
        <details className="installation-extra">
          <summary>{t("Nur bei Problemen oder besonderen Anforderungen")}</summary>
          <p>{t("Die folgenden Anpassungen waren bei unserer Installation nicht nötig. Sie dienen der Fehlerbehebung oder einem optionalen Startverhalten.")}</p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>SSD-Betriebsmodus:</part0> Unter <part1>Storage → SATA/NVMe Operation</part1> den aktuellen Wert notieren. Wird die SSD vom Balena-Installer nicht erkannt, für die Neuinstallation den angebotenen <part2>AHCI/NVMe</part2>- beziehungsweise <part3>AHCI</part3>-Modus prüfen. Dell empfiehlt AHCI für Linux-Installationen; die Übertragung auf diesen Balena-Aufbau ist ein Fehlerbehebungsschritt, keine am Tablet belegte Pflichtänderung. Ein unter RAID eingerichtetes Windows kann nach dem Wechsel nicht mehr starten. Deshalb erst nach der Sicherung umstellen. <part4>Dell-Hinweise zu Linux und AHCI</part4>" components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong />, part4: <ExternalLink className="text-link" href="https://www.dell.com/support/kbdoc/en-us/000131655/how-to-install-ubuntu-linux-on-your-dell-pc" /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>USB-Stick fehlt im Bootmenü:</part0> Zuerst direkt am Tablet anschließen. Unter <part1>Pre-boot Behavior → Fastboot</part1> gegebenenfalls <part2>Thorough</part2> wählen. Für einen Stick an einem Thunderbolt-Dock zusätzlich <part3>Enable Thunderbolt Boot Support</part3> prüfen. Das folgt Dells <part4>Hinweisen zum USB-C-Start</part4>; die dort genannten zusätzlichen Legacy-Optionen sind für dieses UEFI-Image nicht erforderlich." components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong />, part4: <ExternalLink className="text-link" href="https://www.dell.com/support/kbdoc/en-us/000131221/how-to-boot-to-an-external-device-using-usb-type-c-connection" /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Optional für den festen Standplatz:</part0> <part1>System Management → AC Behavior → Wake on AC</part1> einschalten, wenn das Tablet beim Anlegen der Netzversorgung starten soll. Das Verhalten einmal am aufgebauten Gerät prüfen." components={{ part0: <strong />, part1: <strong /> }} /></p>
        </details>
      </li>
      <li>
        <h3>{t("USB-Stick schreiben und Dell starten")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="Das Image mit <part0>balenaEtcher</part0> auf den USB-Stick schreiben und die Prüfung abwarten. Secure Boot muss wie im vorherigen Schritt ausgeschaltet und die Änderung gespeichert sein." components={{ part0: <ExternalLink className="text-link" href="https://etcher.balena.io/" /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="Andere externe Datenträger abziehen. Den Installationsstick anschließen, beim Dell-Logo mit <part0>F12</part0> das einmalige Bootmenü öffnen und den UEFI-Eintrag des Sticks auswählen. Ab jetzt kann die interne SSD automatisch überschrieben werden." components={{ part0: <strong /> }} /></p>
        <p>{t("Die Installation bis zum selbstständigen Ausschalten abwarten. Erst dann den Stick entfernen und das Tablet erneut einschalten. Es sollte anschließend im balenaCloud-Dashboard online erscheinen.")}</p>
      </li>
      <li>
        <h3>{t("Kiosk für Hallo Inge bereitstellen")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="Auf dem zweiten Computer Git und die <part0>balena CLI</part0> installieren. Das Repository klonen und im Hauptverzeichnis die Fleet prüfen:" components={{ part0: <ExternalLink className="text-link" href="https://github.com/balena-io/balena-cli/blob/master/INSTALL.md" /> }} /></p>
        <div className="installation-code"><pre><code>{`git clone ${repo}.git
cd halloinge
balena login
balena fleets`}</code></pre></div>
        <p><Trans i18n={i18n} t={t} i18nKey="Den Platzhalter <part0>DEINE-FLEET</part0> durch den Slug deiner Fleet ersetzen und den Code übertragen. Ein Fleet-Push aktualisiert alle Geräte, die dort dem neuesten Release folgen." components={{ part0: <code /> }} /></p>
        <div className="installation-code"><pre><code>balena push DEINE-FLEET</code></pre></div>
        <p><Trans i18n={i18n} t={t} i18nKey="Verwendet wird die <part0>docker-compose.yml</part0> im Hauptverzeichnis. Sie baut den Dienst <part1>next-pwa</part1> aus <part2>deviceapp/electron/</part2>. Im Dashboard warten, bis der Release geladen ist und der Dienst läuft." components={{ part0: <code />, part1: <code />, part2: <code /> }} /></p>
      </li>
      <li>
        <h3>{t("Serveradresse einstellen")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="In den Gerätevariablen für den Dienst <part0>next-pwa</part0> die gewünschte Adresse von Hallo Inge setzen. Für den vorhandenen Server für Hallo Inge:" components={{ part0: <code /> }} /></p>
        <div className="installation-code"><pre><code>{`KIOSK_URL=https://omat.wirewire.de/
KIOSK_DEBUG_GUI=1`}</code></pre></div>
        <p><Trans i18n={i18n} t={t} i18nKey="Für einen eigenen Server dessen HTTPS-Adresse einsetzen. API-Schlüssel und andere Serverzugänge bleiben auf dem Server. Nach dem Neustart des Dienstes öffnet sich Hallo Inge im Vollbild. Das lokale <part0>Menü</part0> unten rechts bietet WLAN und Diagnosefunktionen. Sobald der Kiosk installiert ist, steht bei fehlender Verbindung auch die Offline-WLAN-Einrichtung zur Verfügung." components={{ part0: <strong /> }} /></p>
      </li>
      <li>
        <h3>{t("Interne Audiogeräte und Kameras einrichten")}</h3>
        <p>{t("Ein frisch installiertes balenaOS und der Kiosk allein reichen für die internen Dell-Geräte nicht aus. SoundWire-Audio benötigt geprüfte Kernelmodule sowie passende SOF-Firmware und Topologie. Die IPU6-Kameras benötigen eigene Kernelmodule, Firmware und das Intel-Kamerapaket mit dem passenden Dell-Profil.")}</p>
        <p><Trans i18n={i18n} t={t} i18nKey="Die Pakete werden durch die technische Betreuung im persistenten <part0>/data/hardware/</part0> des Kiosk-Containers bereitgestellt. Sie müssen zu Modell, Architektur und laufendem Kernel passen; beim Start werden sie geprüft. Die genauen Bau- und Installationsschritte stehen in den Projektanleitungen:" components={{ part0: <code /> }} /></p>
        <div className="installation-actions">
          <ExternalLink className="text-link" href={`${hardwareDocs}/AUDIO-MODULES.md`}>{t("SoundWire-Audio einrichten")}</ExternalLink>
          <ExternalLink className="text-link" href={`${hardwareDocs}/CAMERA.md`}>{t("Front- und Rückkamera einrichten")}</ExternalLink>
        </div>
        <p>{t("Das Audiopaket wird separat aus bereits geprüften Modulen vorbereitet; ein vollständiger Treiberautomatismus ist nicht enthalten. Vor einem balenaOS-Update die vorhandenen Pakete sichern und Ersatz für den neuen Kernel prüfen. Als Alternative lassen sich kompatible USB-Audiogeräte und USB-Kameras verwenden.")}</p>
        <details className="installation-extra">
          <summary>{t("Technische Einrichtung: Welche Pakete kommen wohin?")}</summary>
          <p><Trans i18n={i18n} t={t} i18nKey="Im balenaCloud-Dashboard das richtige Tablet öffnen und für das Terminal den Dienst <part0>next-pwa</part0> auswählen. Die folgenden Prüfungen und Vorbereitungskommandos gehören in diesen Container. Sie werden erst ausgeführt, wenn die jeweils genannten Quelldateien von der technischen Betreuung dorthin übertragen wurden." components={{ part0: <strong /> }} /></p>
          <div className="installation-code"><pre><code>{`uname -m
uname -r
cat /sys/class/dmi/id/product_name`}</code></pre></div>
          <p><Trans i18n={i18n} t={t} i18nKey="Für den dokumentierten Treibersatz werden <part0>x86_64</part0>, <part1>6.18.6-yocto-standard</part1> und <part2>Latitude 7320 Detachable</part2> erwartet. Bei Abweichungen passende Pakete erstellen lassen." components={{ part0: <code />, part1: <code />, part2: <code /> }} /></p>
          <p><Trans i18n={i18n} t={t} i18nKey="<part0>Audio:</part0> Den geprüften Modulbaum für genau diesen Kernel nach <part1>/tmp/compiled-modules</part1> übertragen. Für die Vorbereitung muss <part2>nm</part2> aus dem Paket <part3>binutils</part3> im Container verfügbar sein. Dann ausführen:" components={{ part0: <strong />, part1: <code />, part2: <code />, part3: <code /> }} /></p>
          <div className="installation-code"><pre><code>{`mkdir -p /data/hardware
node /app/balena/prepare-audio-modules.cjs /tmp/compiled-modules /data/hardware/audio`}</code></pre></div>
          <p><Trans i18n={i18n} t={t} i18nKey="Zusätzlich müssen über Balenas Firmware-Einbindung die passende SOF-Firmware <part0>intel/sof/sof-tgl.ri</part0> und die Topologie <part1>intel/sof-tplg/sof-tgl-rt711-l0-rt1316-l1-mono-rt714-l3.tplg</part1> vorhanden sein. Das Vorbereitungskommando baut oder beschafft diese Dateien nicht. Im dokumentierten Gerät stammen sie aus der separat bereitgestellten SOF-2.2.6-Installation." components={{ part0: <code />, part1: <code /> }} /></p>
          <p><Trans i18n={i18n} t={t} i18nKey="<part0>Kameramodule:</part0> Das nach der Kamera-Anleitung gebaute Archiv in den Container übertragen und so entpacken, dass die Module unter <part1>/tmp/dell-camera/modules</part1> liegen. Danach:" components={{ part0: <strong />, part1: <code /> }} /></p>
          <div className="installation-code"><pre><code>node /app/balena/prepare-camera-modules.cjs /tmp/dell-camera/modules /data/hardware/camera</code></pre></div>
          <p><Trans i18n={i18n} t={t} i18nKey="<part0>Intel-Bildverarbeitung:</part0> Das Intel-Laufzeitpaket nach der verlinkten Kamera-Anleitung bauen und mit den geprüften Profilen aus dem Dell-Paket <part1>FFKRK A02</part1> ergänzen. Für die Rückkamera vor der Übertragung zusätzlich den dort beschriebenen Rückkamera-Konfigurationsschritt ausführen. Den fertigen Ordner nach <part2>/tmp/omat-intel-camera</part2> übertragen und vorbereiten:" components={{ part0: <strong />, part1: <strong />, part2: <code /> }} /></p>
          <div className="installation-code"><pre><code>node /app/balena/prepare-intel-camera.cjs /tmp/omat-intel-camera /data/hardware/intel-camera</code></pre></div>
          <p><Trans i18n={i18n} t={t} i18nKey="Auch die IPU6-Firmware <part0>intel/ipu/ipu6_fw.bin.xz</part0> muss über die Firmware-Einbindung verfügbar sein. Das Dell-Windows-Treiberpaket wird unter balenaOS nicht als EXE installiert; die Bauanleitung verwendet daraus die passenden Kamera-Abstimmungsdaten." components={{ part0: <code /> }} /></p>
          <p><Trans i18n={i18n} t={t} i18nKey="Die drei Vorbereitungskommandos lehnen vorhandene Zielordner ab. Für einen Austausch zuerst die bisherigen Pakete separat sichern und die Ablösung nach der jeweiligen Projektanleitung durchführen. Anschließend das Tablet über balenaCloud neu starten und die Dienstprotokolle auf abgelehnte Pakete oder fehlende Firmware prüfen. Die Pakete bleiben im <part0>settings</part0>-Volume erhalten; eine Neuinstallation der SSD löscht sie." components={{ part0: <code /> }} /></p>
        </details>
      </li>
      <li>
        <h3>{t("Funktionen prüfen und Gerät koppeln")}</h3>
        <p><Trans i18n={i18n} t={t} i18nKey="Unter <part0>Menü → Dashboard</part0> die tatsächlich verwendeten Geräte auswählen und einzeln prüfen:" components={{ part0: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Lautsprecher:</part0> Unter <part1>Audioausgabe</part1> den Eintrag des internen Ausgangs beziehungsweise des angeschlossenen USB-Lautsprechers suchen, bei Bedarf mit <part2>Audiogeräte suchen</part2> aktualisieren. Beim internen Ausgang unter <part3>Anschluss (Lautsprecher / Kopfhörer)</part3> den Lautsprecher-Port wählen. Mit niedriger Ausgangslautstärke beginnen und <part4>Links</part4>, <part5>Rechts</part5> und <part6>Stereo</part6> anhören. Ein angezeigter Stereo-Ausgang allein bestätigt noch nicht, dass beide physischen Dell-Lautsprecher funktionieren; das ist im bisherigen Teststand nicht vollständig bestätigt." components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong />, part4: <strong />, part5: <strong />, part6: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Mikrofon:</part0> Unter <part1>Mikrofon auswählen</part1> den internen SoundWire-Eingang oder das gewünschte USB-Mikrofon wählen. <part2>Pegel anzeigen</part2> drücken, beim Sprechen den Pegel beobachten und den Regler <part3>Mikrofonpegel</part3> passend einstellen. Mit <part4>3 Sekunden aufnehmen</part4> eine Aufnahme samt Wiedergabe testen. Einen angebotenen <part5>Mikrofon-Boost</part5> nur bei zu leisem Signal schrittweise erhöhen." components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong />, part4: <strong />, part5: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Kamera:</part0> Unter <part1>Kamera auswählen</part1> für Gespräche vor dem Bildschirm <part2>OMAT Frontkamera</part2> wählen und <part3>Kamera starten</part3> drücken. Die optionale <part4>OMAT Rückkamera</part4> zeigt die andere Seite des Tablets; eine aufgesetzte USB-Weitwinkelkamera wird separat ausgewählt. Mit dem vollständigen Intel-Paket sind beide internen Kameras für 1080p bei 30 Bildern pro Sekunde dokumentiert. Ohne dieses Paket kann die Frontkamera mit dem Software-Fallback bei 720p laufen. Kamera erst nach sichtbarem Vorschaubild als eingerichtet betrachten." components={{ part0: <strong />, part1: <strong />, part2: <strong />, part3: <strong />, part4: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="<part0>Standby und Neustart:</part0> Helligkeit und Lautstärketasten testen. Ein kurzer Druck auf die Einschalttaste versetzt den eingerichteten Kiosk in Standby; erneut drücken weckt ihn auf. Währenddessen darf balenaCloud das Tablet als offline anzeigen. Nach dem Aufwecken WLAN, Ton und Kamera erneut prüfen. Vollständiges Ausschalten erfolgt über <part1>Menü → Aus</part1>. Nach einem Kaltstart muss Hallo Inge wieder erscheinen." components={{ part0: <strong />, part1: <strong /> }} /></p>
        <p><Trans i18n={i18n} t={t} i18nKey="Danach das Gerät mit der Companion App koppeln und einen vollständigen Videoanruf testen. Mit <part0>KIOSK_DEBUG_GUI=0</part0> lässt sich das Diagnosemenü anschließend ausblenden; die Offline-WLAN-Einrichtung bleibt verfügbar." components={{ part0: <code /> }} /></p>
      </li>
    </ol>
    <details className="installation-extra">
      <summary>{t("Hilfe bei Start, Netzwerk und Treibern")}</summary>
      <p><Trans i18n={i18n} t={t} i18nKey="<part0>USB-Stick startet nicht:</part0> Die <part1>Dell-BIOS-Einstellungen</part1> prüfen, den Stick direkt anschließen und den UEFI-Eintrag im F12-Menü wählen. Den Stick bei Bedarf erneut mit Etcher schreiben." components={{ part0: <strong />, part1: <a className="text-link" href="#dell-bios" /> }} /></p>
      <p><Trans i18n={i18n} t={t} i18nKey="<part0>Installer findet keine SSD:</part0> Im BIOS prüfen, ob die M.2-SSD angezeigt und freigegeben wird. Danach den oben beschriebenen SATA/NVMe-Betriebsmodus kontrollieren." components={{ part0: <strong /> }} /></p>
      <p><Trans i18n={i18n} t={t} i18nKey="<part0>Tablet bleibt in balenaCloud offline:</part0> WLAN-Daten des Images prüfen oder Ethernet anschließen. Die WLAN-Oberfläche von Hallo Inge steht erst nach dem ersten erfolgreichen Kiosk-Download bereit." components={{ part0: <strong /> }} /></p>
      <p><Trans i18n={i18n} t={t} i18nKey="<part0>Hallo Inge lädt nicht:</part0> Internetverbindung, <part1>KIOSK_URL</part1> und Dienstprotokolle von <part2>next-pwa</part2> kontrollieren. Die Serveradresse muss vom Tablet erreichbar sein." components={{ part0: <strong />, part1: <code />, part2: <code /> }} /></p>
      <p><Trans i18n={i18n} t={t} i18nKey="<part0>Kein Ton oder Kamerabild:</part0> Ausgewähltes Gerät und Treiberprotokolle kontrollieren. Fehlende oder nach einem OS-Update unpassende Dell-Pakete werden nicht geladen. Der Diagnoseknopf für USB-Kameratreiber repariert keine interne IPU6-Kamera." components={{ part0: <strong /> }} /></p>
    </details>
  </section>;
}
