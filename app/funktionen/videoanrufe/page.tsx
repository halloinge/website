import Image from "next/image";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "../../LocaleLink";
import { RelatedLinks, TopicPage } from "../../TopicPage";
import site from "../../Site.module.css";
import styles from "./videoanrufe.module.css";

const intro =
  "Für einen Videoanruf braucht ihr beide eine Kamera und ein Mikrofon. Die Kontakte wählt ihr in der App für Angehörige aus.";

export async function generateMetadata() {
  return pageMetadata({ title: "Videoanrufe", description: intro });
}

export default async function Page() {
  const { t } = await getTranslation();
  return (
    <TopicPage
      title="Per Video <part0>anrufen</part0>"
      intro={intro}
      parent={{ href: "/funktionen", title: "Funktionen" }}
    >
      <div className={styles.content}>
        <section id="anrufen" className={styles.section} aria-labelledby="anrufen-title">
          <div className={styles.copy}>
            <h2 id="anrufen-title">{t("Tippe auf ein Foto, um anzurufen")}</h2>
            <p>
              {t(
                "In „Anrufen“ siehst du die Fotos deiner Kontakte. Rufst du meistens dieselbe Person an? Dann reicht eine einzige Taste im Startmenü oder ein Knopf neben dem Tablet.",
              )}
            </p>
            <Link href="/bedienung#wohnzimmer" className={site.textLink}>
              {t("Anruf in der Demo testen")} <ChevronArrow />
            </Link>
            <div className={styles.note}>
              <h3>{t("Automatische Anrufannahme")}</h3>
              <p>{t("Auf Wunsch nimmt Hallo Inge eingehende Anrufe nach 30 Sekunden automatisch an.")}</p>
            </div>
          </div>
          <Image
            className={styles.photo}
            src="/videochat/videochat-gemeinsam.webp"
            alt={t("Ein älteres Paar spricht am Küchentisch per Videoanruf mit Tochter und Enkelkind.")}
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 90vw, 52vw"
            preload
          />
        </section>
        <section id="gemeinsam" className={styles.section} aria-labelledby="gemeinsam-title">
          <div className={styles.copy}>
            <h2 id="gemeinsam-title">{t("Während des Gesprächs zusammen spielen")}</h2>
            <p>
              {t(
                "Spielt zusammen auf dem Glockenspiel oder geht auf Foto-Schatzsuche. Ihr hört die Töne und seht die Spielzüge des anderen direkt. Das Videobild bleibt in einem kleinen Fenster sichtbar.",
              )}
            </p>
            <Link href="/apps/music-making" className={site.textLink}>
              {t("Zum Glockenspiel")} <ChevronArrow />
            </Link>
          </div>
          <Image
            className={styles.photo}
            src="/videochat/videochat-gemeinsam-musizieren.webp"
            alt={t("Eine ältere Frau musiziert während eines Videoanrufs gemeinsam mit ihrem Enkel.")}
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 90vw, 52vw"
          />
        </section>
        <section id="unterstuetzung" className={styles.section} aria-labelledby="hilfe-title">
          <div className={styles.copy}>
            <h2 id="hilfe-title">{t("Hilfe am Bildschirm")}</h2>
            <p>
              {t(
                "Du findest eine Einstellung nicht? Im Videoanruf kannst du zeigen, was auf deinem Tablet zu sehen ist.",
              )}
            </p>
          </div>
          <dl className={styles.permissions}>
            <dt>{t("Bildschirm teilen")}</dt>
            <dd>{t("Die andere Person sieht deinen Bildschirm und kann dir sagen, wo du tippen musst.")}</dd>
            <dt>{t("Fernsteuerung erlauben")}</dt>
            <dd>
              {t(
                "Erst mit deiner zweiten Freigabe kann die andere Person tippen und scrollen. Legst du auf, enden beide Freigaben.",
              )}
            </dd>
          </dl>
        </section>
      </div>
      <RelatedLinks
        items={[
          { href: "/apps/call", title: "Anrufen einrichten", text: "Die Anruf-App im Startmenü anzeigen." },
          { href: "/angehoerige", title: "Für Angehörige", text: "Das Tablet vom Handy aus einrichten." },
        ]}
      />
    </TopicPage>
  );
}
