import ExternalLink from "@/app/components/ExternalLink";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../../LocaleLink";
import { RelatedLinks } from "../../TopicPage";
import ChevronArrow from "../../components/ChevronArrow";
import { getAppPreview } from "../previews";
import Screenshots from "./Screenshots";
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

export default async function Page({ params, searchParams }: Props & {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;
  const selection = new URLSearchParams();
  if (typeof q === "string" && q.trim()) selection.set("q", q.slice(0, 100));
  if (typeof category === "string" && (category === "extras" || Object.hasOwn(categories, category))) selection.set("category", category);
  const app = await findApp(params);
  const { t, language } = await getTranslation();
  const preview = getAppPreview(app.id, language);
  const related = apps.filter(item => item.id !== app.id && item.category === app.category).slice(0, 3);
  const github = app.source === "github";

  return (
    <main id="main-content" className={styles.page}>
      <Link className={site.textLink} href={selection.size ? `/apps?${selection}#app-${app.id}` : "/apps"}>
        <ArrowLeftIcon aria-hidden="true" size={20} /> {t("Anwendungen")}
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

        <Screenshots
          name={t(app.name)}
          tablet={{ src: preview.tabletImage, alt: t(preview.tabletAlt), width: 1440, height: preview.tabletHeight }}
          phone={{ src: preview.companionImage, alt: t(preview.companionAlt, { name: t(app.name) }), width: 430, height: 932 }}
        />
        {app.source && <Demo id={app.id} />}
        <section className={styles.setup}>
          <h2>{t(app.source ? "In der Companion App installieren" : "Im Hauptmenü anzeigen")}</h2>
          {app.source ? (
            <ol>
              <li>{t("Wähle als Gruppenadmin in der App für Angehörige unter „Tablet“ das Profil aus und tippe auf „Hinzufügen“.")}</li>
              {github ? (
                <li>
                  {t("Öffne „Erweitert · App-Pakete importieren“, wähle „Aus GitHub installieren“ und prüfe das Release von")}{" "}
                  <ExternalLink href="https://github.com/Utzel-Butzel/omat-wasserglaeser">Utzel-Butzel/omat-wasserglaeser</ExternalLink>.{" "}
                  {t("Vergleiche den Fingerabdruck über einen unabhängigen Kanal mit dem des Herausgebers.")}
                </li>
              ) : (
                <li>{t("Wähle im Katalog bei „{{name}}“ die Option „Installieren“.", { name: t(app.name) })}</li>
              )}
              <li>{t("Prüfe Herkunft und Rechte, wähle die gekoppelten Geräte aus und bestätige die Installation.")}</li>
            </ol>
          ) : (
            <p>{t("Wähle in der App für Angehörige unter „Tablet“ das Profil aus. Tippe auf „Hinzufügen“, suche nach „{{name}}“ und füge die App hinzu. Unter „Hauptmenü“ kannst du sie verschieben.", { name: t(app.name) })}</p>
          )}
          <div className={styles.actions}>
            <ExternalLink className={site.textLink} href="https://web.halloinge.com/">{t("App für Angehörige öffnen")}</ExternalLink>
            <Link className={site.textLink} href="/installation#companion">{t("Handy verbinden")} <ChevronArrow /></Link>
          </div>
        </section>
      </article>
      <h2>{t("Weitere Apps in dieser Kategorie")}</h2>
      <RelatedLinks items={related.map(item => ({ title: item.name, text: item.summary, href: `/apps/${item.id}` }))} />
    </main>
  );
}
