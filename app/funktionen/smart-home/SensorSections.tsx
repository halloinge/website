
import ExternalLink from "@/app/components/ExternalLink";
import { getTranslation } from "@/lib/i18n-server";
import Image from "next/image";
import { BroadcastIcon, DoorOpenIcon, ThermometerSimpleIcon, DropIcon, SunIcon, PillIcon } from "@phosphor-icons/react/ssr";
import styles from "./sensoren.module.css";

const sensorTypes = [
  { number: "01", icon: BroadcastIcon, title: "Präsenz & Bewegung", signal: "Ist jemand im Raum oder am Sitzplatz?", use: "Passende Momente für Erinnerungen erkennen. Radar kann auch weitgehend still sitzende Menschen erfassen." },
  { number: "02", icon: DoorOpenIcon, title: "Türen & Fenster", signal: "Offen oder geschlossen?", use: "Auf ein lange offenes Fenster hinweisen. Mit Präsenzsensoren lassen sich Alltagssituationen besser einordnen." },
  { number: "03", icon: ThermometerSimpleIcon, title: "Temperatur & Raumluft", signal: "Wie ist das Raumklima?", use: "Bei passenden Messwerten ans Lüften erinnern oder auf einen ausgekühlten Raum aufmerksam machen." },
  { number: "04", icon: DropIcon, title: "Wasser & Leckagen", signal: "Wurde Wasser am Sensor erkannt?", use: "Eine konkrete Warnung anzeigen, zum Beispiel: „Unter der Spüle wurde Wasser erkannt.“" },
  { number: "05", icon: SunIcon, title: "Helligkeit", signal: "Wie hell ist es im Raum?", use: "Home Assistant schaltet Licht nur dann ein, wenn es wirklich gebraucht wird." },
  { number: "06", icon: PillIcon, title: "Kontakte an Alltagsgegenständen", signal: "Wurde etwas geöffnet?", use: "Eine geöffnete Medikamentenbox kann zusätzlichen Kontext liefern. Sie bestätigt keine Medikamenteneinnahme." },
];

const roles = [
  { task: "Sensoren verbinden und Raumzonen einrichten", ha: "Verbindung, Kalibrierung und Gerätezuordnung", omat: "Die benötigten Räume und Zustände auswählen" },
  { task: "Anwesenheit und Messwerte aufbereiten", ha: "Kurze Erkennungslücken abfangen, Zeitpunkte und Ausfälle melden", omat: "Nur aktuelle, freigegebene Zustände berücksichtigen" },
  { task: "Licht und Geräte automatisch steuern", ha: "Wohnungsregeln lokal ausführen, auch ohne Hallo Inge", omat: "Freigegebene Bedienung einfach zugänglich machen" },
  { task: "Geplant für Erinnerungen und Gespräche", ha: "Den passenden Kontext liefern", omat: "Ruhezeiten, Anrufe, persönliche Routinen und Häufigkeit beachten" },
  { task: "Geplant für Antworten auf Erinnerungen", ha: "Weiterhin den tatsächlichen Zustand melden", omat: "Antwort speichern, Angebot verschieben oder verfallen lassen" },
  { task: "Warnungen und geplante Familiennachrichten", ha: "Technische Warnbedingungen und vereinbarte Alarmwege", omat: "Warnung erklären; persönliche Check-ins nach vereinbarten Regeln begleiten" },
];

export default async function SensorSections() {
  const { t } = await getTranslation();
  return (
      <div className={styles.page}>
        <section id="sensoren" className={styles.section} aria-labelledby="vielfalt-title">
          <div id="sensorvielfalt" className={styles.statRow}>
            <div className={styles.stat}><figure className={styles.photo}><Image src="/smart-home/sensorvielfalt.png" alt={t("Beispielhafte Bewegungs-, Tür-, Temperatur- und Wassersensoren auf einer hellen Oberfläche.")} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 32vw" /></figure></div>
            <div><h2 id="vielfalt-title">{t("Was messen die Sensoren?")}</h2><p>{t("Es kommt auf den Messwert an. Ein Fensterkontakt meldet etwa „offen“ oder „geschlossen“. Du kannst Sensoren verschiedener Hersteller kombinieren, wenn Home Assistant ihre Werte lesen kann.")}</p></div>
          </div>
          <div className={styles.sensorGrid}>{sensorTypes.map((sensor) => {
            const SensorIcon = sensor.icon;
            return <article key={sensor.number}><div className={styles.sensorHeading}><SensorIcon aria-hidden="true" className={styles.sensorIcon} weight="regular" /><span className={styles.number}>{t(sensor.number)}</span></div><h3>{t(sensor.title)}</h3><p className={styles.signal}>{t(sensor.signal)}</p><p>{t(sensor.use)}</p></article>;
          })}</div>
        </section>

        <section id="alltag" className={styles.section} aria-labelledby="alltag-title">
          <h2 id="alltag-title">{t("Zwei Beispiele aus dem Alltag")}</h2>
          <div className={styles.stories}>
            <article className={styles.story}>
              <span className={styles.tag}>{t("Home-Assistant-Automation")}</span><h3>{t("Nachts den Weg finden.")}</h3><p>{t("Die Bettzone wird verlassen und es ist dunkel. Home Assistant schaltet ein gedimmtes Orientierungslicht ein. Dafür ist keine Ansprache durch Hallo Inge nötig.")}</p>
              <figure className={styles.photo}><Image src="/sensoren/nachtlicht-flur.webp" alt={t("Illustrative Szene: Eine ältere Person geht nachts durch einen Flur mit warmem Licht auf Bodenhöhe.")} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 43vw" /><figcaption>{t("Die Lichtregel läuft in Home Assistant. KI-generierte Beispielszene.")}</figcaption></figure>
            </article>
            <article className={`${styles.story} ${styles.movement}`}>
              <span className={styles.tag}>{t("Idee für Hallo Inge")}</span><h3>{t("Eine Bewegungspause vorschlagen")}</h3><p>{t("Wenn jemand länger auf dem Sofa sitzt, könnte Hallo Inge eine Pause vorschlagen. Das wäre nur sinnvoll, wenn die Person das möchte und gerade kein Anruf läuft.")}</p>
              <div className={styles.conversation} aria-label={t("Beispiel einer künftigen Ansprache, keine bedienbare Oberfläche")}><span>{t("Hallo Inge könnte fragen")}</span><blockquote>{t("„Hast du Lust auf eine kleine Bewegungspause?“")}</blockquote><p>{t("Mögliche Antworten: „Gerne“, „Später“ oder „Heute nicht“.")}</p></div>
              <p>{t("Bei „Später“ könnte Hallo Inge noch einmal fragen, sofern die Person noch dort ist. Anwesenheit allein sagt nichts darüber aus, ob jemand Hilfe braucht.")}</p>
            </article>
          </div>
        </section>

        <section id="zusammenspiel" className={styles.section} aria-labelledby="rollen-title">
          <h2 id="rollen-title">{t("Wer übernimmt was?")}</h2>
          <div className={styles.tableScroll} role="region" aria-label={t("Aufgaben von Home Assistant und Hallo Inge im Vergleich")} tabIndex={0}><table><caption>{t("Aufgabenverteilung für die bestehende Anbindung und den geplanten Ausbau")}</caption><thead><tr><th scope="col">{t("Aufgabe")}</th><th scope="col">{t("Home Assistant")}</th><th scope="col">{t("Hallo Inge")}</th></tr></thead><tbody>{roles.map((role) => <tr key={role.task}><th scope="row">{t(role.task)}</th><td>{t(role.ha)}</td><td>{t(role.omat)}</td></tr>)}</tbody></table></div>
        </section>

        <section id="einrichtung" className={styles.section} aria-labelledby="start-title">
          <h2 id="start-title">{t("Einen Sensor einrichten")}</h2>
          <ol className={styles.steps}>
            <li><h3>{t("Sensor in Home Assistant einrichten")}</h3><p>{t("Verbindung prüfen, Raum zuordnen und die Erkennung im echten Alltag testen. Beim Aqara FP2 werden Raumzonen in der Aqara-App eingerichtet; die Anbindung an Home Assistant erfolgt über „HomeKit Device“.")}</p></li>
            <li><h3>{t("Benötigte Zustände für Hallo Inge freigeben")}</h3><p>{t("Verbinde Home Assistant mit Hallo Inge und wähle Sensoren, Warnungen und Schalter aus. Die Zugangsdaten bleiben auf dem Server von Hallo Inge. Aktiviere dann „Zuhause“ in der App für Angehörige.")}</p></li>
            <li><h3>{t("Eine sinnvolle Funktion auswählen")}</h3><p>{t("Zum Einstieg eignen sich eine Sensoranzeige oder ein Nachtlicht über Home Assistant. Für künftige persönliche Angebote werden Zeitfenster und Wiederholungsgrenzen gemeinsam festgelegt.")}</p></li>
            <li><h3>{t("Im Alltag prüfen und anpassen")}</h3><p>{t("Erkennungslücken, unpassende Hinweise und die Wünsche der Person berücksichtigen. Erst dann weitere Räume und Abläufe ergänzen.")}</p></li>
          </ol>
        </section>

        <section id="fragen" className={styles.section} aria-labelledby="fragen-title">
          <h2 id="fragen-title">{t("Häufige Fragen")}</h2>
          <div className={styles.faq}>
            <details><summary>{t("Kann ich wirklich jeden Home-Assistant-Sensor verwenden?")}</summary><p>{t("Herstellerübergreifend ja, sofern die benötigte Funktion in Home Assistant als unterstützter Sensorzustand verfügbar ist und in Hallo Inge freigegeben wird. Hallo Inge unterstützt derzeit die Anzeige von Sensoren und binären Sensoren. Eine Geräteintegration bedeutet nicht automatisch, dass jede Spezialfunktion des Geräts verfügbar ist.")}</p></details>
            <details><summary>{t("Was bleibt lokal und welche Daten braucht Hallo Inge?")}</summary><p>{t("Mit lokal angebundenen Sensoren kann Home Assistant die Wohnungsregeln vor Ort ausführen. Manche Geräteintegrationen benötigen Herstellerdienste. Für Hallo Inge genügen gezielt freigegebene Zustände und Zeitpunkte; ein vollständiges Bewegungsprofil ist für die beschriebenen Angebote nicht erforderlich. Sprachdienste von Hallo Inge oder Angehörigenmeldungen können zusätzliche Verbindungen benötigen.")}</p></details>
            <details><summary>{t("Kann ein Präsenzsensor einen Hausnotruf ersetzen?")}</summary><p>{t("Nein. Anwesenheit bestätigt weder die Identität noch das Befinden einer Person. Auch die unterstützende Sturzerkennung des FP2 kann Ereignisse übersehen oder falsch melden. Montage, Betriebsmodus und die Verfügbarkeit des Sturzsignals in Home Assistant müssen am konkreten Gerät geprüft werden.")} <ExternalLink href="https://www.aqara.com/en/product/presence-sensor-fp2/faq/">{t("Herstellerhinweise zur Sturzerkennung")}</ExternalLink></p></details>
          </div>
          <p className={styles.sources}>{t("Weiterlesen:")} <ExternalLink href="https://www.home-assistant.io/integrations/">{t("Home-Assistant-Integrationen")}</ExternalLink> · <ExternalLink href="https://www.home-assistant.io/integrations/homekit_controller/">{t("HomeKit Device")}</ExternalLink> · <ExternalLink href="https://www.home-assistant.io/integrations/alert/">{t("Warnungen")}</ExternalLink> · <ExternalLink href="https://www.home-assistant.io/docs/automation/trigger/">{t("Automationen und Zeitbedingungen")}</ExternalLink></p>
        </section>
      </div>
  );
}
