import ChevronArrow from "./ChevronArrow";
import { getTranslation } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import site from "../Site.module.css";
import styles from "./NextStep.module.css";

type Props = { id?: string; title: string; href: string; action: string };

export default async function NextStep({ id, title, href, action }: Props) {
  const { t } = await getTranslation();
  return (
    <section className={styles.step} id={id}>
      <div>
        <h2>{t(title)}</h2>
        {href.startsWith("https://") ? (
          <a className={site.primary} href={href} target="_blank" rel="noreferrer">
            {t(action)} <ChevronArrow variant="button" />
          </a>
        ) : (
          <Link className={site.primary} href={href}>
            {t(action)} <ChevronArrow variant="button" />
          </Link>
        )}
      </div>
    </section>
  );
}
