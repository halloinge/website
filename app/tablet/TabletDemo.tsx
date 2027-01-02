"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PhoneIcon, SquareIcon, SquaresFourIcon } from "@phosphor-icons/react";
import ChevronArrow from "../components/ChevronArrow";
import Link from "../LocaleLink";
import site from "../Site.module.css";
import shared from "../HomePage.module.css";
import { Calendar, Calls, Photos, Weather } from "./Everyday";
import { Movement, Music, Painting } from "./Activities";
import Radio from "./Radio";
import styles from "./TabletDemo.module.css";

const apps = [
  { icon: "call", label: "Anrufen", Screen: Calls },
  { icon: "photos", label: "Fotoalbum", Screen: Photos },
  { icon: "radio", label: "Radio", Screen: Radio },
  { icon: "calendar", label: "Kalender", Screen: Calendar },
  { icon: "weather", label: "Wetter", Screen: Weather },
  { icon: "music-making", label: "Musizieren", Screen: Music },
  { icon: "movement", label: "Bewegung", Screen: Movement },
  { icon: "painting", label: "Malen", Screen: Painting },
];

function ThreeTiles() {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      {[1.5, 9.5, 17.5].map(x => <rect key={x} x={x} y="6" width="5" height="12" rx="1" />)}
    </svg>
  );
}

const modes = [
  { count: 1, title: "Ein Knopf", icon: SquareIcon },
  { count: 3, title: "Drei Favoriten", icon: ThreeTiles },
  { count: apps.length, title: "Mehr Apps", icon: SquaresFourIcon },
];

export default function TabletDemo() {
  const { t } = useTranslation();
  const [count, setCount] = useState(apps.length);
  const [active, setActive] = useState<(typeof apps)[number] | null>(null);
  const [called, setCalled] = useState(false);
  const lastTile = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!active) lastTile.current?.focus({ preventScroll: true });
  }, [active]);

  function close() {
    setActive(null);
  }

  return (
    <>
      <div className={`${shared.controls} ${styles.choice}`} role="group" aria-label={t("Ansicht des Tablets")} id="einblicke">
        {modes.map(({ count: size, title, icon: Icon }) => (
          <button type="button" key={size} aria-pressed={count === size} onClick={() => {
            lastTile.current = null;
            close();
            setCalled(false);
            setCount(size);
          }}>
            <Icon aria-hidden="true" />
            {t(title)}
          </button>
        ))}
      </div>
      <div className={styles.mock}>
        <div aria-hidden="true" className={styles.scribble}>
          {t("Probier’s aus!")}
          <svg viewBox="0 0 128 70" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 4c0 25 25 49 47 33 14-10-2-26-10-10-9 22 42 39 76 17M98 41l23 2-13 18" />
          </svg>
        </div>
        <div className={styles.hardware}>
          <div className={styles.display} role="group" aria-label={t("Interaktive Tablet-Vorschau")}
            onKeyDown={event => {
              if (event.key === "Escape") close();
            }}
          >
            <div className={styles.tiles} data-count={count} hidden={!!active}>
              {apps.slice(0, count).map(app => (
                <button type="button" key={app.icon} onClick={event => {
                  lastTile.current = event.currentTarget;
                  setActive(app);
                  setCalled(false);
                }}>
                  {count === 1 ? (
                    <>
                      <Image src="/tablet/anna.webp" width={860} height={860} alt="" unoptimized />
                      <span><PhoneIcon weight="fill" aria-hidden />{t("Anna anrufen")}</span>
                    </>
                  ) : (
                    <>
                      <Image src={`/tablet/icons/${app.icon}.webp`} width={360} height={360} alt="" unoptimized loading="eager" />
                      {t(app.label)}
                    </>
                  )}
                </button>
              ))}
            </div>
            {active && <active.Screen onBack={close} direct={count === 1} onHangUp={() => {
              setCalled(true);
              close();
            }} />}
          </div>
        </div>
      </div>
      <Link className={site.textLink} href={called ? "/hilfe#kontakte" : "/geraete"}>
        {t(called ? "Anruf einrichten" : "Passende Geräte finden")} <ChevronArrow />
      </Link>
    </>
  );
}
