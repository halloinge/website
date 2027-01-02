"use client";

import ExternalLink from "@/app/components/ExternalLink";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { appIcons } from "@/lib/brand";
import { palette, spacing } from "@/lib/design-system";
import ChevronLink from "../components/ChevronLink";
import CoreComponents from "./CoreComponents";
import OmatMark from "../OmatMark";
import HomeHero from "../HomeHero";
import styles from "./guide.module.css";

const sections = [
  ["logo", "Logo und App-Icons"],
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
            <p>{t("Das Logo von Hallo Inge, die beiden App-Icons und die Gestaltung der Website auf einen Blick.")}</p>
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
        <section className={styles.section} id="logo">
          <h2>{t("Logo und App-Icons")}</h2>
          <p className={styles.lede}>{t("Das handgeschriebene „Hi“ ist ein Gruß und verbindet die Anfangsbuchstaben von Hallo Inge. In der Wortbildmarke steht es links neben dem Namen in Geist.")}</p>
          <ul className={styles.icons}>
            {appIcons.map(({ name, file, gradient, usage, catalog }) => (
              <li key={file}>
                <Image src={`/presse/${file}.svg`} alt="" width={112} height={112} />
                <div>
                  <h3>{t(name)}</h3>
                  <code>{gradient.join(" → ")}</code>
                  <p>{t(usage)}</p>
                  <ExternalLink className="text-link" href={catalog}>{t("Zum Designsystem der {{app}}", { app: t(name) })}</ExternalLink>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.lede}>{t("Der Verlauf läuft von links oben nach rechts unten. Das weiße „Hi“ behält seine Form und seinen Abstand zum Rand. Die App-Icons sind quadratisch, die Rundung übernimmt das Betriebssystem.")}</p>
          <ChevronLink href="/presse" variant="text">{t("Logo und Icons als SVG und PNG herunterladen")}</ChevronLink>
        </section>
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
