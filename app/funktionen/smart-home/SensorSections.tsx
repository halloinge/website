
import { getTranslation } from "@/lib/i18n-server";
import Image from "next/image";
import { BroadcastIcon, DoorOpenIcon, ThermometerSimpleIcon, DropIcon, SunIcon, PillIcon, ChatCircleIcon } from "@phosphor-icons/react/ssr";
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
  { task: "Erinnerungen und Gespräche anbieten", ha: "Den passenden Kontext liefern", omat: "Ruhezeiten, Anrufe, persönliche Routinen und Häufigkeit beachten" },
  { task: "Antworten und „Später“ verarbeiten", ha: "Weiterhin den tatsächlichen Zustand melden", omat: "Antwort speichern, Angebot verschieben oder verfallen lassen" },
  { task: "Warnungen und Angehörigenmeldungen", ha: "Technische Warnbedingungen und vereinbarte Alarmwege", omat: "Warnung erklären; persönliche Check-ins nach vereinbarten Regeln begleiten" },
];

export default async function SensorSections() {
  const { t } = await getTranslation();
  return (
      <div className={styles.page}>
        <div id="sensoren" className={styles.hero}>
          <figure className={styles.photo}>
            <Image src="/sensoren/wohnzimmer-praesenz.webp" alt={t("Illustrative Szene: Eine ältere Frau liest auf dem Sofa; an der Wand befindet sich ein unauffälliger Präsenzsensor.")} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 56vw" />
          </figure>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{t("Sensoren & Alltagshilfe")}</span>
            <h2>{t("Weniger Handgriffe.")}<br />{t("Passendere Unterstützung.")}</h2>
            <p>{t("Ein sanftes Licht auf dem nächtlichen Weg. Eine Erinnerung, wenn jemand wieder am Tisch sitzt. Ein freundliches Angebot nach einer längeren Ruhephase.")}</p>
            <p>{t("Entscheidend ist das Zusammenspiel: Die Wohnung reagiert auf Signale. Hallo Inge berücksichtigt persönliche Wünsche.")}</p>
            <a className={styles.textLink} href="#zusammenspiel">{t("So teilen sich beide die Aufgaben")}<span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <aside className={styles.status} aria-label={t("Aktueller Funktionsumfang")}>
          <strong>{t("Was heute schon geht")}</strong>
          <p>{t("Hallo Inge kann ausgewählte Sensorzustände und Warnungen aus Home Assistant anzeigen sowie freigegebene Lichter, Szenen und Rollläden bedienen. Die hier beschriebenen sensorbasierten Gespräche, Erinnerungen und Angehörigenmeldungen sind ein Ausbaukonzept. Sie werden nicht allein durch das Anschließen eines Sensors aktiviert.")}</p>
        </aside>

        <section id="sensorvielfalt" className={styles.section} aria-labelledby="vielfalt-title">
          <div className={styles.statRow}>
            <div className={styles.stat}><figure className={styles.photo}><Image src="/smart-home/sensorvielfalt.png" alt={t("Beispielhafte Bewegungs-, Tür-, Temperatur- und Wassersensoren auf einer hellen Oberfläche.")} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 32vw" /></figure></div>
            <div><span className={styles.eyebrow}>{t("Viele Hersteller. Eine Verbindung.")}</span><h2 id="vielfalt-title">{t("Die passenden Sensoren frei wählen.")}</h2><p>{t("Die Auswahl ist nicht auf Aqara begrenzt. Grundsätzlich kommen Sensoren aller Hersteller infrage, die Home Assistant unterstützt und die dort die benötigten Messwerte oder Zustände bereitstellen. Diese können für Hallo Inge gezielt freigegeben werden.")}</p><a className={styles.textLink} href="https://www.home-assistant.io/integrations/">{t("Kompatible Geräte und Integrationen ansehen ↗")}</a></div>
          </div>
          <div className={styles.sensorGrid}>{sensorTypes.map((sensor) => {
            const SensorIcon = sensor.icon;
            return <article key={sensor.number}><div className={styles.sensorHeading}><SensorIcon aria-hidden="true" className={styles.sensorIcon} weight="regular" /><span className={styles.number}>{t(sensor.number)}</span></div><h3>{t(sensor.title)}</h3><p className={styles.signal}>{t(sensor.signal)}</p><p>{t(sensor.use)}</p></article>;
          })}</div>
        </section>

        <section id="alltag" className={styles.section} aria-labelledby="alltag-title">
          <span className={styles.eyebrow}>{t("So könnte es sich im Alltag anfühlen")}</span><h2 id="alltag-title">{t("Kleine Signale. Konkrete Hilfe.")}</h2>
          <div className={styles.stories}>
            <article className={styles.story}>
              <span className={styles.tag}>{t("Home-Assistant-Automation")}</span><h3>{t("Nachts den Weg finden.")}</h3><p>{t("Die Bettzone wird verlassen und es ist dunkel. Home Assistant schaltet ein gedimmtes Orientierungslicht ein. Dafür ist keine Ansprache durch Hallo Inge nötig.")}</p>
              <figure className={styles.photo}><Image src="/sensoren/nachtlicht-flur.webp" alt={t("Illustrative Szene: Eine ältere Person geht nachts durch einen Flur mit warmem Licht auf Bodenhöhe.")} width={1536} height={1024} sizes="(max-width: 800px) 90vw, 43vw" /><figcaption>{t("Die Lichtregel läuft in Home Assistant. KI-generierte Beispielszene.")}</figcaption></figure>
            </article>
            <article className={`${styles.story} ${styles.movement}`}>
              <span className={styles.tag}>{t("Idee für Hallo Inge")}</span><h3>{t("Eine Pause gemeinsam gestalten.")}</h3><p>{t("Die Sofazone ist länger belegt. Hallo Inge könnte prüfen, ob eine Bewegungspause gewünscht ist, die Uhrzeit passt und gerade kein Anruf läuft.")}</p>
              <div className={styles.conversation} aria-label={t("Beispiel einer künftigen Ansprache, keine bedienbare Oberfläche")}><span>{t("Hallo Inge könnte fragen")}</span><blockquote>{t("„Hast du Lust auf eine kleine Bewegungspause?“")}</blockquote><p>{t("Mögliche Antworten: „Gerne“, „Später“ oder „Heute nicht“.")}</p></div>
              <p>{t("Ein „Später“ wird berücksichtigt. Verlässt die Person inzwischen die Zone, kann das wartende Angebot verfallen. Anwesenheit allein sagt nichts darüber aus, ob jemand Hilfe braucht.")}</p>
            </article>
          </div>
          <div className={styles.miniStories}>
            <article><span className={styles.tag}>{t("Idee für Hallo Inge")}</span><h3>{t("Erinnern, wenn es passt.")}</h3><p>{t("Am Esstisch ist wieder jemand anwesend. Eine noch offene Alltagserinnerung könnte dann angeboten werden. Medizinisch vorgegebene Einnahmezeiten bleiben maßgeblich.")}</p></article>
            <article><span className={styles.tag}>{t("Bereits als Warnanzeige möglich")}</span><h3>{t("Verständlich auf Wasser hinweisen.")}</h3><p>{t("Home Assistant meldet eine aktive Leckwarnung. Hallo Inge zeigt den Hinweis an. Eine Bestätigung quittiert die Meldung; sie erklärt das Leck nicht für behoben.")}</p></article>
          </div>
        </section>

        <section id="zusammenspiel" className={styles.section} aria-labelledby="rollen-title">
          <span className={styles.eyebrow}>{t("Klare Aufgabenverteilung")}</span><h2 id="rollen-title">{t("Home Assistant kennt die Wohnung.")}<br />{t("Hallo Inge berücksichtigt den Menschen.")}</h2>
          <ol className={styles.flow} aria-label={t("Vom Sensor zur Unterstützung")}><li><BroadcastIcon aria-hidden="true" className={styles.flowIcon} /><span>{t("01 / Sensoren")}</span><strong>{t("Wahrnehmen")}</strong><p>{t("Präsenz, Temperatur, Licht oder ein geöffnetes Fenster.")}</p></li><li><Image className={styles.flowIcon} src="/brands/home-assistant/logomark.svg" alt="" width={36} height={36} /><span>{t("02 / Home Assistant")}</span><strong>{t("Einordnen & steuern")}</strong><p>{t("Signale aufbereiten, Wohnungsregeln ausführen, Warnzustände melden.")}</p></li><li><ChatCircleIcon aria-hidden="true" className={styles.flowIcon} /><span>{t("03 / Hallo Inge")}</span><strong>{t("Erklären & begleiten")}</strong><p>{t("Zustände verständlich zeigen. Künftig passende Gespräche anbieten.")}</p></li></ol>
          <div className={styles.tableScroll} role="region" aria-label={t("Aufgaben von Home Assistant und Hallo Inge im Vergleich")} tabIndex={0}><table><caption>{t("Aufgabenverteilung für die bestehende Anbindung und den geplanten Ausbau")}</caption><thead><tr><th scope="col">{t("Aufgabe")}</th><th scope="col">{t("Home Assistant")}</th><th scope="col">{t("Hallo Inge")}</th></tr></thead><tbody>{roles.map((role) => <tr key={role.task}><th scope="row">{t(role.task)}</th><td>{t(role.ha)}</td><td>{t(role.omat)}</td></tr>)}</tbody></table></div>
          <div className={styles.twoColumns}><article><h3>{t("Am Gerät mit Hallo Inge")}</h3><p>{t("Hier erscheinen Hinweise und Fragen. Eine gemeinsame Abstimmung der Ansprachen soll laufende Gespräche, Termine und Medikamentenabläufe berücksichtigen. Antworten, Verschiebungen und erledigte Angebote werden gespeichert.")}</p></article><article><h3>{t("In der companion app")}</h3><p>{t("Hier werden persönliche Routinen bereits eingerichtet. Für den Ausbau sollen auch Sensorzuordnungen, Ruhezeiten, die Häufigkeit von Angeboten und vereinbarte Angehörigenmeldungen verwaltet werden.")}</p></article></div>
        </section>

        <section id="einrichtung" className={styles.section} aria-labelledby="start-title">
          <span className={styles.eyebrow}>{t("Mit einem Raum beginnen")}</span><h2 id="start-title">{t("Vom Sensor zum passenden Alltag.")}</h2>
          <ol className={styles.steps}>
            <li><h3>{t("Sensor in Home Assistant einrichten")}</h3><p>{t("Verbindung prüfen, Raum zuordnen und die Erkennung im echten Alltag testen. Beim Aqara FP2 werden Raumzonen in der Aqara-App eingerichtet; die Anbindung an Home Assistant erfolgt über „HomeKit Device“.")}</p></li>
            <li><h3>{t("Benötigte Zustände für Hallo Inge freigeben")}</h3><p>{t("Home Assistant mit Hallo Inge verbinden und gezielt Sensoren, Warnungen und Bedienaktionen auswählen. Die Zugangsdaten bleiben im Server für Hallo Inge. „Zuhause“ wird anschließend in der companion app für die Person aktiviert.")}</p></li>
            <li><h3>{t("Eine sinnvolle Funktion auswählen")}</h3><p>{t("Zum Einstieg eignen sich eine Sensoranzeige oder ein Nachtlicht über Home Assistant. Für künftige persönliche Angebote werden Zeitfenster und Wiederholungsgrenzen gemeinsam festgelegt.")}</p></li>
            <li><h3>{t("Im Alltag prüfen und anpassen")}</h3><p>{t("Erkennungslücken, unpassende Hinweise und die Wünsche der Person berücksichtigen. Erst dann weitere Räume und Abläufe ergänzen.")}</p></li>
          </ol>
        </section>

        <section id="fragen" className={styles.section} aria-labelledby="fragen-title">
          <span className={styles.eyebrow}>{t("Gut zu wissen")}</span><h2 id="fragen-title">{t("Offen für viele Sensoren. Klar bei den Grenzen.")}</h2>
          <div className={styles.faq}>
            <details><summary>{t("Kann ich wirklich jeden Home-Assistant-Sensor verwenden?")}</summary><p>{t("Herstellerübergreifend ja, sofern die benötigte Funktion in Home Assistant als unterstützter Sensorzustand verfügbar ist und in Hallo Inge freigegeben wird. Hallo Inge unterstützt derzeit die Anzeige von Sensoren und binären Sensoren. Eine Geräteintegration bedeutet nicht automatisch, dass jede Spezialfunktion des Geräts verfügbar ist.")}</p></details>
            <details><summary>{t("Was bleibt lokal und welche Daten braucht Hallo Inge?")}</summary><p>{t("Mit lokal angebundenen Sensoren kann Home Assistant die Wohnungsregeln vor Ort ausführen. Manche Geräteintegrationen benötigen Herstellerdienste. Für Hallo Inge genügen gezielt freigegebene Zustände und Zeitpunkte; ein vollständiges Bewegungsprofil ist für die beschriebenen Angebote nicht erforderlich. Sprachdienste von Hallo Inge oder Angehörigenmeldungen können zusätzliche Verbindungen benötigen.")}</p></details>
            <details><summary>{t("Kann ein Präsenzsensor einen Hausnotruf ersetzen?")}</summary><p>{t("Nein. Anwesenheit bestätigt weder die Identität noch das Befinden einer Person. Auch die unterstützende Sturzerkennung des FP2 kann Ereignisse übersehen oder falsch melden. Montage, Betriebsmodus und die Verfügbarkeit des Sturzsignals in Home Assistant müssen am konkreten Gerät geprüft werden.")}<a href="https://www.aqara.com/en/product/presence-sensor-fp2/faq/">{t("Herstellerhinweise zur Sturzerkennung ↗")}</a></p></details>
          </div>
          <p className={styles.sources}>{t("Weiterlesen:")}<a href="https://www.home-assistant.io/integrations/">{t("Home-Assistant-Integrationen")}</a> · <a href="https://www.home-assistant.io/integrations/homekit_controller/">{t("HomeKit Device")}</a> · <a href="https://www.home-assistant.io/integrations/alert/">{t("Warnungen")}</a> · <a href="https://www.home-assistant.io/docs/automation/trigger/">{t("Automationen und Zeitbedingungen")}</a></p>
        </section>
      </div>
  );
}
