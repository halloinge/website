import type { ReactNode } from "react";
import ChevronArrow from "@/app/components/ChevronArrow";
import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import Link from "./LocaleLink";
import Underline from "@/app/components/Underline";
import styles from "./TopicPage.module.css";

type TopicLink = { href: string; title: string; text: string };
type TopicProps = {
  title: string;
  values?: Record<string, string>;
  intro: string;
  parent?: Pick<TopicLink, "href" | "title">;
  children: ReactNode;
};

export async function TopicPage({ title, values, intro, parent, children }: TopicProps) {
  const { t, i18n } = await getTranslation();
  return (
    <main id="main-content" className="information-page">
      <header className={styles.topicHeader}>
        {parent && (
          <nav aria-label={t("Brotkrümelnavigation")}>
            <Link href="/">{t("Startseite")}</Link>
            <CaretRightIcon aria-hidden="true" size={14} />
            <Link href={parent.href}>{t(parent.title)}</Link>
          </nav>
        )}
        <h1>
          <Trans t={t} i18n={i18n} i18nKey={title} values={values} components={{ part0: <Underline /> }} />
        </h1>
        <p>{t(intro)}</p>
      </header>
      {children}
    </main>
  );
}

export async function RelatedLinks({ items }: { items: TopicLink[] }) {
  const { t } = await getTranslation();
  return (
    <nav className={styles.related} aria-label={t("Weiterführende Themen")}>
      {items.map((item) => (
        <Link key={item.href} href={item.href} arrow="nested">
          <strong>
            {t(item.title)} <ChevronArrow href={item.href} />
          </strong>
          <span>{t(item.text)}</span>
        </Link>
      ))}
    </nav>
  );
}
