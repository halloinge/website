"use client";

import { useTranslation } from "react-i18next";
import { palette, spacing } from "@/lib/design-system";
import CoreComponents from "./CoreComponents";
import OmatMark from "../OmatMark";
import HomeHero from "../HomeHero";
import styles from "./guide.module.css";

const sections = [
  ["farben", "Farbpalette"], ["schrift", "Typografie"], ["abstand", "Abstände"], ["kernkomponenten", "Kernkomponenten"], ["bausteine", "Startseiten-Hero"],
] as const;

export default function DesignGuide() {
  const { t } = useTranslation();

  return (
    <main className={styles.guide} id="main-content">
      <div className={styles.wrap}>
        <header className={styles.intro}>
          <div>
            <h1>{t("Designsystem")}</h1>
            <p>{t("Farben, Schrift und Bausteine der Website von Hallo Inge. Hier siehst du, wie sie auf einer Seite zusammenspielen.")}</p>
          </div>
          <figure className={styles.brand}>
            <div className={styles.signature} aria-label="Hallo Inge">
              <OmatMark />Hallo Inge
            </div>
            <figcaption>{t("Wortbildmarke auf Seeblau")}</figcaption>
          </figure>
        </header>
        <nav className={styles.index} aria-label={t("Abschnitte im Designsystem")}>
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{t(label)} <span aria-hidden="true">↓</span></a>)}
        </nav>
        <section className={styles.section} id="farben">
          <h2>{t("Farbpalette")}</h2>
          <ul className={styles.palette}>
            {palette.map(({ token, value, name, use }) => (
              <li key={token}>
                <div className={styles.swatch} style={{ backgroundColor: `var(${token})` }} />
                <div className={styles.swatchTitle}><strong>{t(name)}</strong><code>{value.toUpperCase()}</code></div>
                <p>{t(use)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.section} id="schrift">
          <h2>{t("Typografie")}</h2>
          <p className={styles.lede}>{t("Die Website verwendet Geist. Große Überschriften stehen eng, längere Texte bekommen mehr Zeilenabstand.")}</p>
          <dl className={styles.type}>
            <div><dt>{t("Seitentitel")}</dt><dd className={styles.display}>{t("Das offene Senioren-Tablet.")}</dd></div>
            <div><dt>{t("Abschnittstitel")}</dt><dd className={styles.subhead}>{t("Für Angehörige")}</dd></div>
            <div><dt>{t("Fließtext")}</dt><dd className={styles.bodyText}>{t("Die Familie anrufen, Fotos anschauen oder Radio hören. Auf deinem Tablet findest du deine Lieblingsfunktionen mit einem Fingertipp.")}</dd></div>
            <div><dt>{t("Abschnittslabel")}</dt><dd className="section-label">{t("Einblicke in die Apps")}</dd></div>
          </dl>
        </section>
        <section className={styles.section} id="abstand">
          <h2>{t("Abstände")}</h2>
          <p className={styles.lede}>{t("Kleine Abstände verbinden Symbol und Text. Größere Abstände trennen Gruppen und Seitenabschnitte.")}</p>
          <ul className={styles.ruler}>
            {spacing.map(size => <li key={size}><div aria-hidden="true" style={{ width: `var(--space-${size})` }} /><code>{size} px</code></li>)}
          </ul>
        </section>
        <CoreComponents />
        <section className={styles.section} id="bausteine">
          <h2>{t("Startseiten-Hero")}</h2>
          <p className={styles.lede}>{t("Vor der Seeillustration lässt sich das Tablet mit einem Knopf, drei Favoriten oder allen Apps ausprobieren.")}</p>
        </section>
      </div>
      <div className={styles.example}><HomeHero heading="h2" /></div>
    </main>
  );
}
