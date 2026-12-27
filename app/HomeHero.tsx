"use client";

import Image from "next/image";
import site from "./Site.module.css";
import { useEffect, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  ArrowLeftIcon,
  BatteryFullIcon,
  PhoneDisconnectIcon,
  SquareIcon,
  SquaresFourIcon,
  WifiHighIcon,
} from "@phosphor-icons/react";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "./LocaleLink";
import { showcaseById } from "./showcaseApps";
import { menuIconSource } from "./apps/AppIcon";
import shared from "./HomePage.module.css";
import styles from "./HomeHero.module.css";

const apps = [
  ["anrufen", "call"],
  ["fotos", "photos"],
  ["radio", "radio"],
  ["kalender", "calendar"],
  ["wetter", "weather"],
  ["musik", "spotify"],
  ["bewegung", "movement"],
  ["malen", "painting"],
].map(([id, icon]) => ({ ...showcaseById[id], icon: menuIconSource(icon) }));

function ThreeTiles() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      {[1.5, 9.5, 17.5].map((x) => (
        <rect key={x} x={x} y="6" width="5" height="12" rx="1" />
      ))}
    </svg>
  );
}

const modes = [
  { count: 1, title: "Ein Knopf", icon: SquareIcon },
  { count: 3, title: "Drei Favoriten", icon: ThreeTiles },
  { count: apps.length, title: "Alle Apps", icon: SquaresFourIcon },
];

function TabletDemo() {
  const { t } = useTranslation();
  const [count, setCount] = useState(apps.length);
  const [active, setActive] = useState<(typeof apps)[number] | null>(null);
  const lastTile = useRef<HTMLButtonElement | null>(null);
  const returnButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (active) returnButton.current?.focus({ preventScroll: true });
    else lastTile.current?.focus({ preventScroll: true });
  }, [active]);

  return (
    <>
      <div
        className={`${shared.controls} ${styles.choice}`}
        role="group"
        aria-label={t("Ansicht des Tablets")}
        id="einblicke"
      >
        {modes.map(({ count: size, title, icon: Icon }) => (
          <button
            type="button"
            key={size}
            aria-pressed={count === size}
            onClick={() => {
              lastTile.current = null;
              setActive(null);
              setCount(size);
            }}
          >
            <Icon aria-hidden="true" />
            {t(title)}
          </button>
        ))}
      </div>
      <div className={styles.mock}>
        <div aria-hidden="true" className={styles.scribble}>
          {t("Probier’s aus!")}
          <svg
            viewBox="0 0 128 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 4c0 25 25 49 47 33 14-10-2-26-10-10-9 22 42 39 76 17M98 41l23 2-13 18" />
          </svg>
        </div>
        <div className={styles.hardware}>
          <div
            className={styles.display}
            role="group"
            aria-label={t("Interaktive Tablet-Vorschau")}
            onKeyDown={(event) => {
              if (event.key === "Escape") setActive(null);
            }}
          >
            <div className={styles.desk} data-count={count} hidden={!!active}>
              <div className={styles.status}>
                {t("Guten Morgen, Inge!")}
                <span aria-hidden="true">
                  10:32 <WifiHighIcon />
                  <BatteryFullIcon />
                </span>
              </div>
              <div className={styles.tiles}>
                {apps.slice(0, count).map((app) => (
                  <button
                    type="button"
                    key={app.id}
                    onClick={(event) => {
                      lastTile.current = event.currentTarget;
                      setActive(app);
                    }}
                  >
                    <Image src={app.icon} alt="" width={112} height={112} loading="eager" />
                    {count === 1 ? t("Anna anrufen") : t(app.name)}
                  </button>
                ))}
              </div>
            </div>
            {active &&
              (count === 1 ? (
                <div className={styles.pretend}>
                  <span role="status">{t("Beispielanruf")}</span>
                  <strong>Anna</strong>
                  <button
                    ref={returnButton}
                    type="button"
                    className={styles.hangup}
                    onClick={() => setActive(null)}
                  >
                    <PhoneDisconnectIcon aria-hidden="true" />
                    {t("Auflegen")}
                  </button>
                </div>
              ) : (
                <div className={styles.gallery}>
                  <Image
                    src={active.tabletImage}
                    alt={t(active.tabletAlt)}
                    width={1440}
                    height={900}
                    loading="eager"
                    unoptimized
                    id="preview-screen"
                  />
                  <button
                    ref={returnButton}
                    type="button"
                    className={styles.back}
                    aria-label={t("Zurück zum App-Menü")}
                    aria-describedby="preview-screen"
                    onClick={() => setActive(null)}
                  >
                    <ArrowLeftIcon aria-hidden="true" />
                    {t("Menü")}
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}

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
            components={{ part0: <span /> }}
          />
        </Heading>
        <p>
          {t("Mit Hallo Inge entscheidest du, was auf deinem Tablet zu sehen ist.")}
          <br /> {t("Ein einziger Anrufknopf, deine Favoriten oder das ganze Menü.")}
        </p>
        <TabletDemo />
        <Link className={site.textLink} href="/funktionen">
          {t("Alle Funktionen ansehen")}
          <ChevronArrow />
        </Link>
      </div>
    </section>
  );
}
