"use client";

import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import Screenshots from "./apps/[id]/Screenshots";
import { screenshotPath } from "@/app/screenshots";
import site from "./Site.module.css";
import ChevronArrow from "@/app/components/ChevronArrow";
import { CalendarBlankIcon, ImageIcon, RadioIcon } from "@phosphor-icons/react";
import Link from "./LocaleLink";
import Underline from "@/app/components/Underline";
import styles from "./HomePage.module.css";

const examples = [
  {
    id: "photos",
    tabletAlt: "Das Tablet zeigt das Foto „Unser Ausflug zum See“ im Fotoalbum.",
    phoneAlt: "Im Fotoalbum auf dem Handy ist der Ausflug zum See mit Bild und Beschreibung zu sehen.",
    label: "Fotos",
    icon: ImageIcon,
    title: "Das neue Bild im Album.",
    text: "Füge vom Handy ein Foto hinzu. Auf dem Tablet lässt es sich in voller Größe anschauen.",
  },
  {
    id: "calendar",
    tabletAlt: "Der Tagesplan auf dem Tablet mit Spaziergang, Kaffee mit Anna und Familienanruf.",
    phoneAlt: "Auf dem Handy ist für Freitag um 15:30 Uhr der Termin „Kaffee mit Anna“ geöffnet.",
    label: "Termine",
    icon: CalendarBlankIcon,
    title: "Freitag, halb vier.",
    text: "Trag den Besuch auf deinem Handy ein. Auf dem Tablet steht dann, wann du zum Kaffee kommst.",
  },
  {
    id: "radio",
    tabletAlt: "Auf dem Tablet stehen Deutschlandfunk, DLF Kultur und WDR 2 zur Auswahl.",
    phoneAlt: "Die drei Radiosender lassen sich am Handy umsortieren.",
    label: "Radio",
    icon: RadioIcon,
    title: "Nur die Lieblingssender.",
    text: "Wähle die Sender am Handy aus. Auf dem Tablet genügt ein Fingertipp auf den Sendernamen.",
  },
];

export function HomeCompanion() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(examples[0].id);
  const { id, label, title, text, tabletAlt, phoneAlt } = examples.find(example => example.id === selected) ?? examples[0];
  const screen = (device: "tablet" | "phone") =>
    screenshotPath(`/screenshots/familie/${id}-${device}.webp`, i18n.language);
  return (
    <section className={styles.together} id="companion" aria-labelledby="family-title">
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <h2 id="family-title">
            <Trans
              t={t}
              i18n={i18n}
              i18nKey="Deine Familie kann <part0>mithelfen.</part0>"
              components={{ part0: <Underline /> }}
            />
          </h2>
          <p>
            {t(
              "Auf Wunsch richten Angehörige Hallo Inge vom eigenen Handy aus ein."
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
                key={item.id}
                aria-pressed={selected === item.id}
                onClick={() => setSelected(item.id)}
              >
                <item.icon size={22} aria-hidden="true" />
                {t(item.label)}
              </button>
            ))}
          </div>
          <Link className={site.textLink} href="/demo">
            {t("Begleit-App ausprobieren")} <ChevronArrow />
          </Link>
          <Link className={site.textLink} href="/angehoerige">
            {t("So hilfst du vom Handy aus")}
            <ChevronArrow />
          </Link>
        </div>
        <div className={styles.examples}>
          <Screenshots
            framed
            name={t(label)}
            zoomLabels={{ tablet: t("Bei Oma oder Opa"), phone: t("Bei der Familie") }}
            tablet={{ src: screen("tablet"), alt: t(tabletAlt), width: 1520, height: 950 }}
            phone={{ src: screen("phone"), alt: t(phoneAlt), width: 860, height: 1864 }}
          />
          <div className={styles.explain} aria-live="polite" aria-atomic="true">
            <h3>{t(title)}</h3>
            <p>{t(text)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
