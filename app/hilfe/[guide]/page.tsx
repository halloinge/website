import { notFound } from "next/navigation";
import { loader } from "fumadocs-core/source";
import { help } from "@/.source/server";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../../LocaleLink";
import { TopicPage } from "../../TopicPage";
import styles from "./guide.module.css";

const guides = loader({ baseUrl: "/hilfe", source: help.toFumadocsSource() });
type Props = { params: Promise<{ guide: string }> };

async function getGuide({ params }: Props) {
  const { language } = await getTranslation();
  const page = guides.getPage([language, (await params).guide]);
  if (!page) notFound();
  return page.data;
}

export async function generateMetadata(props: Props) {
  const { title, description } = await getGuide(props);
  return pageMetadata({ title, description });
}

export default async function Page(props: Props) {
  const { t } = await getTranslation();
  const { body: Body, title, description, toc } = await getGuide(props);
  const parent = { title: "Hilfe", href: "/hilfe" };
  return (
    <TopicPage title={title} intro={description ?? ""} parent={parent}>
      <div className={styles.guide}>
        <nav aria-label={t("Auf dieser Seite")}>
          <strong>{t("Auf dieser Seite")}</strong>
          {toc.filter(({ depth }) => depth === 2).map(item => (
            <a key={item.url} href={item.url}>{item.title}</a>
          ))}
        </nav>
        <article>
          <Body components={{
            a: ({ href, ...props }) => <Link href={href ?? "#"} {...props} />,
            table: props => <div className={styles.table}><table {...props} /></div>,
          }} />
          <Link className={styles.back} href={parent.href}>{t("Zurück zur Hilfe")}</Link>
        </article>
      </div>
    </TopicPage>
  );
}
