import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../../LocaleLink";
import { RelatedLinks } from "../../TopicPage";
import ChevronArrow from "../../components/ChevronArrow";
import { showcaseById } from "../../showcaseApps";
import AppIcon from "../AppIcon";
import { apps, categories, sources } from "../catalog";
import Demo from "./Demo";
import site from "../../Site.module.css";
import styles from "./detail.module.css";

type Props = { params: Promise<{ id: string }> };

async function findApp(params: Props["params"]) {
  const { id } = await params;
  return apps.find(item => item.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const app = await findApp(params);
  return pageMetadata({ title: app.name, description: app.summary });
}

export default async function Page({ params }: Props) {
  const app = await findApp(params);
  const { t } = await getTranslation();
  const preview = app.preview && showcaseById[app.preview];
  const related = apps.filter(item => item.id !== app.id && item.category === app.category).slice(0, 3);
  const github = app.source === "github";

  return (
    <main id="main-content" className={styles.page}>
      <Link className={site.textLink} href="/apps">
        <ArrowLeftIcon aria-hidden="true" size={20} /> {t("App-Store")}
      </Link>
      <article className={styles.layout}>
        <div>
          <header>
            <AppIcon app={app} />
            <div>
              <p>{t(categories[app.category])} · {t(sources[app.source ?? "builtin"])}</p>
              <h1>{t(app.name)}</h1>
            </div>
          </header>
          <p className={styles.lead}>{t(app.summary)}</p>
          <p>{t(app.detail)}</p>
          {app.category === "health" && (
            <p className={styles.note}>{t("Bitte nur mit Testdaten ausprobieren. Hallo Inge ersetzt weder medizinische Beratung noch ein Notrufsystem.")}</p>
          )}
          <Link className={site.textLink} href="/roadmap">{t("Stand der Entwicklung")} <ChevronArrow /></Link>
        </div>

        {preview && (
          <figure className={styles.preview}>
            <Image src={preview.tabletImage} alt={t(preview.tabletAlt)} width={1440} height={900} unoptimized />
            <Image src={preview.companionImage} alt={t(preview.companionAlt)} width={430} height={932} unoptimized />
          </figure>
        )}
        {app.source && <Demo id={app.id} />}
        <section className={styles.setup}>
          <h2>{t(app.source ? "In der Companion App installieren" : "Im Hauptmenü anzeigen")}</h2>
          {app.source ? (
            <ol>
              <li>{t("Wähle als Gruppenadmin die Person in der Companion App aus und öffne „Apps → App-Store“.")}</li>
              {github ? (
                <li>
                  {t("Wähle „Aus GitHub installieren“ und prüfe das Release von")}{" "}
                  <a href="https://github.com/Utzel-Butzel/omat-wasserglaeser">Utzel-Butzel/omat-wasserglaeser</a>.{" "}
                  {t("Vergleiche den Fingerabdruck über einen unabhängigen Kanal mit dem des Herausgebers.")}
                </li>
              ) : (
                <li>{t("Wähle im Katalog bei „{{name}}“ die Option „Installieren“.", { name: app.name })}</li>
              )}
              <li>{t("Prüfe Herkunft und Rechte, wähle die gekoppelten Geräte aus und bestätige die Installation.")}</li>
            </ol>
          ) : (
            <p>{t("Wähle in der Companion App die Person aus. Öffne „Apps → Hauptmenü“, blende „{{name}}“ ein und speichere die Reihenfolge.", { name: t(app.name) })}</p>
          )}
          <Link className={site.textLink} href="/installation#companion">
            {t("Companion App einrichten")} <ChevronArrow />
          </Link>
        </section>
      </article>
      <h2>{t("Weitere Apps in dieser Kategorie")}</h2>
      <RelatedLinks items={related.map(item => ({ title: item.name, text: item.summary, href: `/apps/${item.id}` }))} />
    </main>
  );
}
