import Image from "next/image";
import {
  ArrowDownIcon, ArrowDownRightIcon, ArrowUpIcon, CaretDownIcon, CaretRightIcon, ClipboardTextIcon, CheckCircleIcon,
  CircleHalfIcon, CircleIcon, ClockIcon,
} from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import { TopicPage, RelatedLinks } from "../TopicPage";
import { candidateVersion, ideas as features, practiceGroups, stages, testLabels, type Feature, type Stage } from "./milestones";
import PracticeChecklist from "./PracticeChecklist";
import styles from "./roadmap.module.css";

export async function generateMetadata() {
  return pageMetadata({
    title: "Roadmap",
    description: "So weit ist die Testversion von Hallo Inge. Für jede Funktion findest du das Testergebnis und die noch offenen Schritte am Gerät.",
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

const showImplementation = features.some(feature => feature.remaining);
const verified = features.filter(feature => feature.test.kind === "verified");
const pending = features.length - verified.length;
const groups = practiceGroups.map(({ features: ids, ...group }) => ({
  ...group,
  tasks: ids.map(id => {
    const feature = features.find(item => item.id === id);
    if (!feature || feature.test.kind === "verified") throw new Error("Missing practice task " + id);
    return { id, title: feature.title, detail: feature.test.detail, result: feature.test.result };
  }),
}));

async function Status({ feature }: { feature: Feature }) {
  const { t } = await getTranslation();
  const Implementation = feature.remaining ? CircleHalfIcon : CheckCircleIcon;
  const verified = feature.test.kind === "verified";
  const Test = verified ? CheckCircleIcon : ClockIcon;

  return (
    <span className={styles.status}>
      {showImplementation && <span className={feature.remaining ? styles.partial : styles.done}>
        <Implementation size={17} weight="fill" aria-hidden="true" />
        {t(feature.remaining ? "Teilweise umgesetzt" : "Umgesetzt")}
      </span>}
      <span className={verified ? styles.done : styles.pending}>
        <Test size={17} weight="bold" aria-hidden="true" />
        {t(testLabels[feature.test.kind])}
      </span>
    </span>
  );
}

async function Timeline({ entries, isFeatureList = false }: { entries: (Stage | Feature)[]; isFeatureList?: boolean }) {
  const { t, href } = await getTranslation();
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
                      <p><strong className={styles.done}>{t("Lokal geprüft")}</strong>{t(feature.test.result)}</p>
                    )}
                    <p>
                      {feature.test.kind === "verified"
                        ? <strong className={styles.done}>{t("Bereits getestet")}</strong>
                        : <strong className={styles.pending}>{t("Das kannst du selbst testen")}</strong>}
                      {t(feature.test.detail)}
                    </p>
                    {feature.test.kind !== "verified" && (
                      <a href={href("/roadmap?view=practice#" + feature.id)}>
                        {t("In der Checkliste öffnen")} <ChevronArrow />
                      </a>
                    )}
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

export default async function Page({ searchParams }: {
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const { t, href } = await getTranslation();
  const { view } = await searchParams;
  const practice = view === "practice";
  const browser = view === "browser";
  const entries = browser ? verified : features;
  const phases = Map.groupBy(entries, feature => feature.label);
  const completed = checks.filter(check => check.done).length;
  return (
    <TopicPage
      title="Hallo Inge <part0>Roadmap</part0>"
      intro="Alle aufgeführten Funktionen sind in der Testversion enthalten. Hallo Inge ist noch nicht für den allgemeinen Einsatz freigegeben. Bitte verwende nur Testdaten."
    >
      <section id="outlook" aria-labelledby="outlook-title" className={`${styles.layout} ${styles.outlook}`}>
        <header className={styles.intro}>
          <div>
            <time className={styles.label} dateTime="2026-12-27">{t("Stand 27. Dezember 2026")}</time>
            <h2 id="outlook-title">{practice ? t("Deine Praxis-Checkliste") : t("Stand der Tests")}</h2>
            {/* A full navigation keeps the server-rendered view and its fragment in sync when revisiting a cached URL. */}
            <nav aria-label={t("Ansicht wählen")} className={styles.counts}>
              <a href={href("/roadmap#outlook")} aria-current={!practice && !browser ? "page" : undefined}>
                <CheckCircleIcon className={styles.done} size={21} weight="fill" aria-hidden />
                <span>{t("Alle Funktionen")}</span><b>{features.length}</b><CaretRightIcon size={16} aria-hidden />
              </a>
              <a href={href("/roadmap?view=browser#outlook")} aria-current={browser ? "page" : undefined}>
                <CheckCircleIcon className={styles.done} size={21} weight="bold" aria-hidden />
                <span>{t("Im Browser geprüft")}</span><b>{verified.length}</b><CaretRightIcon size={16} aria-hidden />
              </a>
              <a href={href("/roadmap?view=practice#outlook")} aria-current={practice ? "page" : undefined}>
                <ClipboardTextIcon className={styles.pending} size={21} weight="bold" aria-hidden />
                <span>{t("Selbst testen")}</span><b>{pending}</b><CaretRightIcon size={16} aria-hidden />
              </a>
            </nav>
            <p>{practice
              ? t("Nutze ein Testkonto. Deine Häkchen bleiben in diesem Browser und ändern den öffentlichen Teststand nicht.")
              : browser
                ? t("Diese Abläufe haben wir im Browser oder Emulator abgeschlossen. Die Freigabe für den Pilotbetrieb wird separat geprüft.")
                : t("Bei {{count}} Funktionen stehen noch Tests mit Geräten, Diensten oder Testpersonen aus. Die Versionsnummern sind vorläufig.", { count: pending })}</p>
            <nav aria-label={practice ? t("Zu den Testgruppen") : t("Zu den Versionen")} className={styles.phases}>
              {practice ? groups.map((group, index) => (
                <a key={group.id} href={"#" + group.id}>
                  <span>{index + 1}. {t(group.title)}</span>
                  <span>{group.tasks.length}</span>
                  <ArrowDownRightIcon size={18} aria-hidden />
                </a>
              )) : Array.from(phases, ([label, items]) => (
                <a key={label} href={"#" + items[0].id}>
                  <span>{t(label)}</span>
                  <span>{items[0].version}{items.at(-1)?.version !== items[0].version && " – " + items.at(-1)?.version}</span>
                  <ArrowDownRightIcon size={18} aria-hidden />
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
        {practice ? <PracticeChecklist groups={groups} /> : <Timeline entries={entries} isFeatureList />}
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
          <a className={styles.jump} href={href("/roadmap#outlook")}>
            {t("Zurück zu den Funktionen")} <ArrowUpIcon size={20} aria-hidden="true" />
          </a>
        </aside>
        <Timeline entries={stages} />
      </section>
      <RelatedLinks items={[
        { href: "/apps", title: "Anwendungen", text: "Apps suchen und zum Startmenü hinzufügen." },
        { href: "/angehoerige", title: "Für Angehörige", text: "Inhalte und Einstellungen aus der Ferne vorbereiten." },
        { href: "/geraete", title: "Geräte", text: "Tablets, Touchscreens, Fernseher und unterstützte Plattformen." },
      ]} />
    </TopicPage>
  );
}
