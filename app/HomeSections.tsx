"use client";

import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import Image from "next/image";
import site from "./Site.module.css";
import ChevronArrow from "@/app/components/ChevronArrow";
import { CalendarBlankIcon, ImageIcon, RadioIcon } from "@phosphor-icons/react";
import Link from "./LocaleLink";
import { showcaseById } from "./showcaseApps";
import styles from "./HomePage.module.css";

const examples = [
  {
    app: showcaseById.kalender,
    label: "Termine",
    icon: CalendarBlankIcon,
    title: "Freitag, halb vier.",
    text: "Trag den Besuch auf deinem Handy ein. Auf dem Tablet steht dann, wann du zum Kaffee kommst.",
    // This detailed view shows 15:30, matching the tablet calendar.
    phone: "/screenshots/companion-kalender.webp",
    phoneAlt: "In der App für Angehörige ist Kaffee mit Anna um 15:30 Uhr eingetragen.",
  },
  {
    app: showcaseById.radio,
    label: "Radio",
    icon: RadioIcon,
    title: "Nur die Lieblingssender.",
    text: "Wähle die Sender am Handy aus. Auf dem Tablet genügt ein Fingertipp auf den Sendernamen.",
  },
  {
    app: showcaseById.fotos,
    label: "Fotos",
    icon: ImageIcon,
    title: "Das neue Bild im Album.",
    text: "Füge vom Handy ein Foto hinzu. Auf dem Tablet lässt es sich in voller Größe anschauen.",
  },
];

export function HomeCompanion() {
  const { t, i18n } = useTranslation();
  const [example, setExample] = useState(examples[0]);
  const { app, title, text, phone, phoneAlt } = example;
  return (
    <section className={styles.together} id="companion" aria-labelledby="family-title">
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <h2 id="family-title">
            <Trans
              t={t}
              i18n={i18n}
              i18nKey="Deine Familie kann <part0>mithelfen.</part0>"
              components={{ part0: <span /> }}
            />
          </h2>
          <p>
            {t(
              "Auf Wunsch richten Angehörige Hallo Inge vom eigenen Handy aus ein. Hier siehst du beide Geräte nebeneinander."
            )}
          </p>
          <div
            className={`${styles.controls} ${styles.caseButtons}`}
            role="group"
            aria-label={t("Beispiel für die Familien-App")}
          >
            {examples.map((item) => (
              <button
                type="button"
                key={item.app.id}
                aria-pressed={example === item}
                onClick={() => setExample(item)}
              >
                <item.icon size={22} aria-hidden="true" />
                {t(item.label)}
              </button>
            ))}
          </div>
          <Link className={site.textLink} href="/angehoerige">
            {t("Zur App für Angehörige")}
            <ChevronArrow />
          </Link>
        </div>
        <figure className={styles.examples} aria-live="polite" aria-atomic="true">
          <div className={styles.pairedScreens}>
            <Image
              className={styles.screenTablet}
              src={app.tabletImage}
              alt={t(app.tabletAlt)}
              width={1440}
              height={900}
              unoptimized
            />
            <Image
              className={styles.screenPhone}
              src={phone ?? app.companionImage}
              alt={t(phoneAlt ?? app.companionAlt)}
              width={430}
              height={932}
              unoptimized
            />
          </div>
          <figcaption className={styles.explain}>
            <h3>{t(title)}</h3>
            <p>{t(text)}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
