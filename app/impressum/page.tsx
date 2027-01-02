import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import ContactDetails from "../ContactDetails";
import Link from "../LocaleLink";
import styles from "../legal.module.css";

export async function generateMetadata() {
  return pageMetadata({ title: "Impressum", description: "Anbieter und Kontakt für die Website von Hallo Inge." });
}

export default async function LegalNotice() {
  const { t } = await getTranslation();
  return (
    <main className={styles.legal} id="main-content">
      <h1>{t("Impressum")}</h1>
      <div className={styles.columns}>
        <section>
          <h2>{t("Anbieter und inhaltlich Verantwortlicher")}</h2>
          <ContactDetails />
        </section>
        <section>
          <h2>{t("Zur Website")}</h2>
          <p>{t("Robert Gühne betreibt halloinge.com als Privatperson. Für Fragen zu dieser Website erreichst du ihn per E-Mail oder Post.")}</p>
          <nav aria-label={t("Weiterführende Themen")}>
            <Link href="/presse">{t("Pressekontakt")}</Link>
            <Link href="/datenschutz">{t("Datenschutzerklärung")}</Link>
          </nav>
        </section>
      </div>
    </main>
  );
}
