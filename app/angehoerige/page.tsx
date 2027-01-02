import { UsersThreeIcon } from "@phosphor-icons/react/ssr";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import { RelatedLinks } from "../TopicPage";
import site from "../Site.module.css";
import Everyday from "./Everyday";
import GuidedCall from "./GuidedCall";
import Pairing from "./Pairing";
import Underline from "@/app/components/Underline";
import styles from "./family.module.css";

export async function generateMetadata() {
  return pageMetadata({
    title: "Für Angehörige",
    description: "Übernimm eine Bitte, teile den Einkauf oder zeige im Videoanruf, wo jemand tippen kann. So verbindest du dein Handy mit dem Tablet deiner Familie.",
  });
}

export default async function Page() {
  const { t, i18n } = await getTranslation();
  return (
    <main id="main-content" className={styles.page}>
      <Everyday />
      <GuidedCall />
      <section id="companion" className={styles.setup} aria-labelledby="setup-title">
        <div>
          <p className={styles.label}>
            <UsersThreeIcon weight="duotone" size={24} aria-hidden />
            {t("App für Angehörige")}
          </p>
          <h2 id="setup-title">
            <Trans t={t} i18n={i18n} i18nKey="Handy und Tablet <part0>verbinden.</part0>" components={{ part0: <Underline /> }} />
          </h2>
          <p className={styles.intro}>
            {t("Legt für die Einrichtung beide Geräte nebeneinander. Wenn mehrere von euch mithelfen, verbindet jede Person ihr eigenes Handy.")}
          </p>
          <Link href="/installation" className={site.textLink}>
            {t("Hallo Inge zuerst installieren")} <ChevronArrow />
          </Link>
        </div>
        <Pairing />
      </section>
      <RelatedLinks
        items={[
          { href: "/bedienung", title: "Bedienung anpassen", text: "Von einem Knopf bis zum vollständigen Menü." },
          {
            href: "/funktionen/videoanrufe#unterstuetzung",
            title: "Im Videoanruf helfen",
            text: "Bildschirm teilen und die Fernsteuerung erlauben.",
          },
          { href: "/betrieb#datenschutz", title: "Wer hat Zugriff?", text: "Speicherort und Freigaben prüfen." },
        ]}
      />
    </main>
  );
}
