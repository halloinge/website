import Image from "next/image";
import {
  ArrowDownIcon, ArrowDownRightIcon, ArrowUpIcon, CaretDownIcon, CheckCircleIcon,
  CircleHalfIcon, CircleIcon, ClockIcon,
} from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import { TopicPage, RelatedLinks } from "../TopicPage";
import { candidateVersion, ideas as features, stages, testLabels, type Feature, type Stage } from "./milestones";
import styles from "./roadmap.module.css";

export async function generateMetadata() {
  return pageMetadata({
    title: "Roadmap",
    description: "Was in der Testversion von Hallo Inge schon funktioniert, wo noch Funktionen fehlen und welche Tests vor der Freigabe anstehen.",
  });
}

// Public summary of docs/release-plan.md in AvatarMediKi.
const checks = [
  {
    title: "Datenaustausch mit der Companion App", done: true,
    detail: "Änderungen an Terminen und Einstellungen kamen im lokalen Test auf dem gekoppelten Gerät an.",
  },
  {
    title: "Verbindung zum richtigen Server", done: true,
    detail: "Die App ignoriert gespeicherte Testadressen und verbindet sich in der Release-Version mit dem vorgesehenen Server.",
  },
  {
    title: "Zugriffsrechte und Anrufe über zwei Netze",
    detail: "Die Zugriffsrechte haben wir mit getrennten Testkonten geprüft. Noch offen ist ein Anruf über zwei echte Netze mit anschließendem Entzug der Freigabe.",
  },
  {
    title: "Datenschutz und Einwilligung",
    detail: "Wir klären, wer Bilder, Ton und Gesundheitsdaten nutzen darf, wie lange sie gespeichert bleiben und wann sie gelöscht werden.",
  },
  {
    title: "Einrichtung am Handy und Computer",
    detail: "Im Browser haben wir Anmeldung und Einladungen mit Testkonten geprüft. Der gemeinsame Test auf einem echten Handy und einem Computer steht noch aus.",
  },
  {
    title: "Kamera, Ton und Erinnerungen am Gerät",
    detail: "Wir spielen am Testgerät durch, was bei einem Kameraausfall passiert und wie die Erinnerungen ohne WLAN funktionieren.",
  },
  {
    title: "Datensicherung und Wiederherstellung",
    detail: "Die Wiederherstellung mit Testdaten hat funktioniert. Eine reguläre Sicherung und die Rückkehr zur vorherigen Version müssen wir noch prüfen.",
  },
];

const implemented = features.filter(feature => !feature.remaining).length;
const pending = features.filter(feature => feature.test.kind !== "verified").length;

async function Status({ feature }: { feature: Feature }) {
  const { t } = await getTranslation();
  const Implementation = feature.remaining ? CircleHalfIcon : CheckCircleIcon;
  const verified = feature.test.kind === "verified";
  const Test = verified ? CheckCircleIcon : ClockIcon;

  return (
    <span className={styles.status}>
      <span className={feature.remaining ? styles.partial : styles.done}>
        <Implementation size={17} weight="fill" aria-hidden="true" />
        {t(feature.remaining ? "Teilweise umgesetzt" : "Umgesetzt")}
      </span>
      <span className={verified ? styles.done : styles.pending}>
        <Test size={17} weight="bold" aria-hidden="true" />
        {t(testLabels[feature.test.kind])}
      </span>
    </span>
  );
}

async function Timeline({ entries, isFeatureList = false }: { entries: (Stage | Feature)[]; isFeatureList?: boolean }) {
  const { t } = await getTranslation();
  const Heading = isFeatureList ? "h3" : "h2";
  return (
    <ol className={styles.stages}>
      {entries.map((entry, index) => {
        const { id, version, icon: Icon, label, title, text, items, link } = entry;
        const feature = "test" in entry ? entry : null;
        return (
          <li key={id} id={id} aria-current={id === "testing" ? "step" : undefined}>
            <details open={isFeatureList ? index === 0 : id === "testing"}>
              <summary>
                <Heading>
                  <span className={styles.marker}><Icon size={25} aria-hidden="true" /></span>
                  <span className={styles.meta}>
                    <span className={styles.version}>{version}</span>
                    <span className={styles.label}>{t(label)}</span>
                  </span>
                  <span className={styles.title}>{t(title)}</span>
                  {feature && <Status feature={feature} />}
                  <CaretDownIcon className={styles.caret} size={24} aria-hidden="true" />
                </Heading>
              </summary>
              <div className={styles.content}>
                <p>{t(text)}</p>
                <ul>{items.map(item => <li key={item}>{t(item)}</li>)}</ul>
                {feature && (
                  <div className={styles.notes}>
                    {feature.remaining && (
                      <p><strong className={styles.partial}>{t("Was noch fehlt")}</strong>{t(feature.remaining)}</p>
                    )}
                    {feature.test.result && (
                      <p><strong className={styles.done}>{t("Bereits getestet")}</strong>{t(feature.test.result)}</p>
                    )}
                    <p>
                      {feature.test.kind === "verified"
                        ? <strong className={styles.done}>{t("Bereits getestet")}</strong>
                        : <strong className={styles.pending}>{t("Noch zu testen")}</strong>}
                      {t(feature.test.detail)}
                    </p>
                  </div>
                )}
                {link && <Link href={link.href}>{t(link.title)} <ChevronArrow /></Link>}
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}

export default async function Page() {
  const { t } = await getTranslation();
  const phases = Map.groupBy(features, feature => feature.label);
  const completed = checks.filter(check => check.done).length;
  return (
    <TopicPage
      title="Hallo Inge <part0>Roadmap</part0>"
      intro="Hier siehst du, was in der Testversion schon funktioniert und was wir noch prüfen. Für den allgemeinen Einsatz ist Hallo Inge noch nicht freigegeben."
    >
      <section id="outlook" aria-labelledby="outlook-title" className={`${styles.layout} ${styles.outlook}`}>
        <header className={styles.intro}>
          <div>
            <time className={styles.label} dateTime="2026-12-27">{t("Stand 27. Dezember 2026")}</time>
            <h2 id="outlook-title">{t("{{total}} Funktionen", { total: features.length })}</h2>
            <dl className={styles.counts}>
              <div>
                <dt><CheckCircleIcon className={styles.done} size={21} weight="fill" aria-hidden="true" />{t("Umgesetzt")}</dt>
                <dd>{implemented}</dd>
              </div>
              <div>
                <dt><CircleHalfIcon className={styles.partial} size={21} weight="fill" aria-hidden="true" />{t("Teilweise umgesetzt")}</dt>
                <dd>{features.length - implemented}</dd>
              </div>
              <div>
                <dt><ClockIcon className={styles.pending} size={21} weight="bold" aria-hidden="true" />{t("Tests ausstehend")}</dt>
                <dd>{pending}</dd>
              </div>
            </dl>
            <p>{t("Für {{done}} von {{total}} Funktionen ist die Prüfung im Browser abgeschlossen. Klappe eine Funktion auf, um die Ergebnisse und die offenen Schritte zu sehen. Die Versionsnummern sind Vorschläge.", { done: features.length - pending, total: features.length })}</p>
            <nav aria-label={t("Zu den Versionen")} className={styles.phases}>
              {Array.from(phases, ([label, entries]) => (
                <a key={label} href={`#${entries[0].id}`}>
                  <span>{t(label)}</span>
                  <span>{entries[0].version} – {entries.at(-1)?.version}</span>
                  <ArrowDownRightIcon size={18} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <a className={styles.jump} href="#pilot-checks">
              {t("Zu den Prüfungen vor dem Pilotbetrieb")} <ArrowDownIcon size={20} aria-hidden="true" />
            </a>
          </div>
          <Image
            src="/lifestyle/fotos-kommen-an.webp" width={1536} height={1024} unoptimized
            alt={t("Eine Frau schaut sich auf dem Tablet Fotos ihrer Familie an.")}
          />
        </header>
        <Timeline entries={features} isFeatureList />
      </section>
      <section id="pilot-checks" aria-labelledby="pilot-title" className={styles.layout}>
        <aside className={styles.progress}>
          <div className={styles.meta}>
            <span className={styles.version}>{candidateVersion}</span>
          </div>
          <h2 id="pilot-title">{t("Vor dem Pilotbetrieb")}</h2>
          <p>{t("{{done}} von {{total}} Prüfungen bestanden", { done: completed, total: checks.length })}</p>
          <div className={styles.meter} aria-hidden="true">
            {checks.map(check => <span key={check.title} data-done={!!check.done} />)}
          </div>
          <p className={styles.context}>{t("Die sieben Prüfungen beziehen sich auf die erste Testversion. Für die neueren Funktionen steht die Freigabe noch aus.")}</p>
          <ul>
            {checks.map(check => {
              const Icon = check.done ? CheckCircleIcon : CircleIcon;
              return (
                <li key={check.title}>
                  <details>
                    <summary>
                      <Icon weight={check.done ? "fill" : "regular"} size={21} aria-hidden="true" />
                      <span><span className="sr-only">{t(check.done ? "Bestanden" : "Offen")} – </span>{t(check.title)}</span>
                      <CaretDownIcon className={styles.caret} size={17} aria-hidden="true" />
                    </summary>
                    <p>{t(check.detail)}</p>
                  </details>
                </li>
              );
            })}
          </ul>
          <a className={styles.jump} href="#outlook">
            {t("Zurück zu den Funktionen")} <ArrowUpIcon size={20} aria-hidden="true" />
          </a>
        </aside>
        <Timeline entries={stages} />
      </section>
      <RelatedLinks items={[
        { href: "/apps", title: "App-Store", text: "Die Apps für dein Gerät mit Hallo Inge kennenlernen." },
        { href: "/angehoerige", title: "Für Angehörige", text: "Inhalte und Einstellungen aus der Ferne vorbereiten." },
        { href: "/geraete", title: "Geräte", text: "Tablets, Touchscreens, Fernseher und unterstützte Plattformen." },
      ]} />
    </TopicPage>
  );
}
