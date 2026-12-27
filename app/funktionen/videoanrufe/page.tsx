import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import ChevronArrow from "@/app/components/ChevronArrow";
import Image from "next/image";
import { RelatedLinks, TopicPage } from "../../TopicPage";
import styles from "./videoanrufe.module.css";

export async function generateMetadata() {
  return pageMetadata({
  title: "Videoanrufe",
  description: "Mit vertrauten Menschen sprechen, gemeinsam aktiv sein und bei Bedarf Hilfe erhalten – Videoanrufe mit Hallo Inge einfach erklärt.",
});
}

export default async function Page() {
  const { t } = await getTranslation();
  return (
    <TopicPage title="Einander sehen. <part0>Am Alltag teilhaben.</part0>" intro="Mit Hallo Inge sind vertraute Menschen nur einen Videoanruf entfernt. Einfach ins Gespräch kommen, zusammen musizieren oder sich bei Bedarf am Tablet helfen lassen." parent={{ href: "/funktionen", title: "Funktionen" }}>
      <div className={styles.content}>
        <figure className={styles.hero}>
          <Image src="/videochat/videochat-gemeinsam.webp" alt={t("Ein älteres Paar spricht am Küchentisch per Videoanruf mit Tochter und Enkelkind.")} width={1536} height={1024} sizes="(max-width: 1310px) 90vw, 1180px" preload />
          <figcaption>{t("Ein vertrautes Gesicht. Ein gemeinsamer Moment.")}</figcaption>
        </figure>
        <nav className={styles.navigation} aria-label={t("Auf dieser Seite")}>
          <span>{t("Videoanrufe mit Hallo Inge")}</span>
          <a href="#anrufen"><span>01</span>  {t("Einfach anrufen")}<ChevronArrow /></a>
          <a href="#gemeinsam"><span>02</span>  {t("Gemeinsam aktiv")}<ChevronArrow /></a>
          <a href="#unterstuetzung"><span>03</span>  {t("Hilfe erhalten")}<ChevronArrow /></a>
        </nav>
        <section id="anrufen" className={styles.section} aria-labelledby="anrufen-title">
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{t("01 / Einfach anrufen")}</p>
            <h2 id="anrufen-title">{t("Eine vertraute Handlung genügt.")}</h2>
            <p>{t("Der Lieblingskontakt kann als einzige große Aktion auf dem Tablet erscheinen. Auch ein externer Knopf kann den Anruf starten – ohne Kontaktliste und ohne Menü.")}</p>
            <div className={styles.note}><h3>{t("Anrufe annehmen")}</h3><p>{t("Auf Wunsch nimmt Hallo Inge eingehende Anrufe nach 30 Sekunden automatisch an.")}</p></div>
          </div>
          <figure className={styles.figure}>
            <Image src="/videochat/videochat-ein-knopf.webp" alt={t("Eine ältere Frau startet einen Videoanruf mit einem externen Knopf neben ihrem Tablet.")} width={1536} height={1024} sizes="(max-width: 760px) 90vw, 55vw" />
            <figcaption>{t("Einmal drücken und miteinander sprechen.")}</figcaption>
          </figure>
          <figure className={`${styles.figure} ${styles.detail}`}>
            <Image src="/videochat/videochat-tablet-nahaufnahme.webp" alt={t("Nahaufnahme des Videoanrufs auf einem Tablet mit Hallo Inge.")} width={1536} height={1024} sizes="(max-width: 760px) 90vw, 240px" />
            <figcaption><strong>{t("Das Gespräch im Mittelpunkt")}</strong><span>{t("Großes Videobild, kleine Selbstansicht und eindeutiges Auflegen halten die Bedienung übersichtlich.")}</span></figcaption>
          </figure>
        </section>
        <section id="gemeinsam" className={`${styles.section} ${styles.activity}`} aria-labelledby="gemeinsam-title">
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{t("02 / Gemeinsam aktiv")}</p>
            <h2 id="gemeinsam-title">{t("Mehr als ein Gespräch.")}</h2>
            <p>{t("Gemeinsam musizieren oder auf Foto-Schatzsuche gehen: Der Videochat läuft klein weiter, während beide dieselbe Aktivität erleben.")}</p>
            <p>{t("Spielzüge und Töne kommen live auf beiden Seiten an. So wird aus einem Anruf gemeinsame Zeit.")}</p>
          </div>
          <figure className={styles.figure}>
            <Image src="/videochat/videochat-gemeinsam-musizieren.webp" alt={t("Eine ältere Frau musiziert während eines Videoanrufs gemeinsam mit ihrem Enkel.")} width={1536} height={1024} sizes="(max-width: 760px) 90vw, 55vw" />
            <figcaption>{t("Zusammen spielen, ausprobieren und lachen.")}</figcaption>
          </figure>
        </section>
        <section id="unterstuetzung" className={styles.section} aria-labelledby="hilfe-title">
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{t("03 / Hilfe erhalten")}</p>
            <h2 id="hilfe-title">{t("Zusammen den nächsten Schritt finden.")}</h2>
            <p>{t("Wenn am Tablet etwas unklar ist, kann Hallo Inge den Bildschirm im Gespräch teilen. Angehörige sehen, worum es geht, und können direkt unterstützen.")}</p>
            <div className={styles.note}><h3>{t("Fernsteuerung nur mit Freigabe")}</h3><p>{t("Erst wenn die Fernsteuerung am Tablet erlaubt wird, kann ein Angehöriger live tippen, scrollen oder den nächsten Schritt öffnen.")}</p></div>
          </div>
          <ol className={styles.steps}>
            <li><span>1</span><div><h3>{t("Im Gespräch bleiben")}</h3><p>{t("Die Unterstützung findet während des Videoanrufs statt.")}</p></div></li>
            <li><span>2</span><div><h3>{t("Bildschirm teilen")}</h3><p>{t("Gemeinsam auf dieselbe Oberfläche schauen.")}</p></div></li>
            <li><span>3</span><div><h3>{t("Fernsteuerung erlauben")}</h3><p>{t("Bei Bedarf die Bedienung für Angehörige freigeben.")}</p></div></li>
          </ol>
        </section>
      </div>
      <RelatedLinks items={[
        { href: "/bedienung", title: "Bedienung vereinfachen", text: "Wie sich Hallo Inge an vertraute Handlungen und individuelle Fähigkeiten anpassen lässt." },
        { href: "/angehoerige", title: "Für Angehörige", text: "Hallo Inge begleiten und im Alltag aus der Ferne unterstützen." },
      ]} />
    </TopicPage>
  );
}
