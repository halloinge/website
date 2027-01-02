"use client";

import { Trans, useTranslation } from "react-i18next";
import TabletDemo from "./tablet/TabletDemo";
import shared from "./HomePage.module.css";
import Underline from "@/app/components/Underline";
import styles from "./HomeHero.module.css";

export default function HomeHero({ heading: Heading = "h1" }: { heading?: "h1" | "h2" }) {
  const { t, i18n } = useTranslation();
  return (
    <section className={`${shared.page} ${styles.shore}`} aria-labelledby="home-headline">
      <div className={`${styles.intro} ${shared.wrap}`}>
        <Heading className={styles.title} id="home-headline">
          <Trans
            t={t}
            i18n={i18n}
            i18nKey="Das offene <part0>Senioren-Tablet.</part0>"
            components={{ part0: <Underline /> }}
          />
        </Heading>
        <p>
          <strong>{t("Ein Senioren-Tablet, das sich dir anpasst.")}</strong>{" "}
          {t("Deine Angehörigen richten das Tablet vom Handy aus genau so ein, wie du es brauchst.")}
        </p>
        <TabletDemo />
      </div>
    </section>
  );
}
