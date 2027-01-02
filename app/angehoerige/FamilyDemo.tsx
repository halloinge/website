"use client";

import Image from "next/image";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  BatteryFullIcon, CalendarBlankIcon, CheckIcon, ImagesIcon, RadioIcon, WifiHighIcon,
} from "@phosphor-icons/react";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import tablet from "../tablet/TabletDemo.module.css";
import Underline from "@/app/components/Underline";
import styles from "./demo.module.css";

const examples = {
  photos: {
    title: "Fotos", icon: ImagesIcon, screen: "Fotoalbum",
    hint: "Probier’s aus. Wähle ein Foto und schau, wie es auf dem Tablet ankommt.",
    items: [
      { title: "Sonntag am See", src: "/lifestyle/omat-hero-familienfoto.webp" },
      { title: "Kater Felix", src: "/tablet/katze.webp" },
      { title: "Im Garten", src: "/tablet/blumengarten.webp" },
    ],
  },
  calendar: {
    title: "Termine", icon: CalendarBlankIcon, screen: "Freitag, 18. Juni",
    hint: "Wähle die Termine für den Tagesplan auf dem Tablet aus.",
    items: [
      { title: "Spaziergang", time: "11:00", place: "Stadtpark" },
      { title: "Kaffee mit Anna", time: "15:30", place: "Auf der Terrasse" },
      { title: "Familienanruf", time: "18:00", place: "Wohnzimmer" },
    ],
  },
  radio: {
    title: "Radio", icon: RadioIcon, screen: "Lieblingssender",
    hint: "Wähle die Lieblingssender aus. Jeder bekommt eine große Taste auf dem Tablet.",
    items: [
      { title: "Deutschlandfunk", src: "/tablet/radio/deutschlandfunk.svg" },
      { title: "DLF Kultur", src: "/tablet/radio/deutschlandfunk-kultur.svg" },
      { title: "WDR 2", src: "/tablet/radio/wdr-2.svg" },
    ],
  },
};

type Topic = keyof typeof examples;

export default function FamilyDemo({ first }: { first: boolean }) {
  const { t, i18n } = useTranslation();
  const Title = first ? "h1" : "h2";
  const [topic, setTopic] = useState<Topic>("photos");
  const [choices, setChoices] = useState({ photos: [0], calendar: [0, 1], radio: [0, 2] });
  const selected = choices[topic];
  const example = examples[topic];
  const photo = examples.photos.items[choices.photos[0]];

  function choose(index: number) {
    const next = selected.includes(index) ? selected.filter(i => i !== index) : [...selected, index];
    setChoices({ ...choices, [topic]: topic === "photos" ? [index] : next });
  }

  return (
    <section id="fernzugriff" aria-labelledby="demo-title" className={styles.demo} data-first={first}>
      <Title id="demo-title">
        <Trans t={t} i18n={i18n} i18nKey="Vom Handy <part0>aufs Tablet.</part0>" components={{ part0: <Underline /> }} />
      </Title>
      <div role="group" aria-label={t("Beispiel für die Familien-App")} className={styles.switcher}>
        {(Object.keys(examples) as Topic[]).map(id => {
          const { title, icon: Icon } = examples[id];
          return (
            <button type="button" key={id} aria-pressed={id === topic} onClick={() => setTopic(id)}>
              <Icon size={21} aria-hidden /> {t(title)}
            </button>
          );
        })}
      </div>
      <p className={styles.hint} aria-live="polite">{t(example.hint)}</p>

      <div className={styles.pair} data-topic={topic}>
        <div className={styles.phone} role="group" aria-label={t("Auf dem Handy")}>
          <div className={styles.status} aria-hidden="true">
            9:41 <WifiHighIcon weight="bold" /><BatteryFullIcon weight="fill" />
          </div>
          <strong>{t(example.screen)}</strong>
          <div className={styles.options}>
            {example.items.map((item, index) => (
              <button type="button" key={item.title} onClick={() => choose(index)}
                aria-pressed={selected.includes(index)}>
                {"src" in item
                  ? <Image src={item.src} alt="" width={240} height={120} sizes="200px" />
                  : <time>{item.time}</time>}
                <span>{topic === "radio" ? item.title : t(item.title)}</span>
                <CheckIcon weight="bold" aria-hidden />
              </button>
            ))}
          </div>
        </div>
        <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 135 80" fill="none"
          stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5">
          <path d="M5 45C29 8 74 9 69 36c-5 25-43 21-33-1C47 10 95 16 127 52m-30-6 31 8-7-28" />
        </svg>
        <div className={tablet.hardware} role="group" aria-label={t("Auf dem Tablet")}>
          <div className={tablet.display} role="status" aria-atomic="true">
            {topic === "photos" ? (
              <figure className={styles.memory} key={photo.src}>
                <Image src={photo.src} alt="" fill sizes="(max-width: 760px) 90vw, 660px" loading={first ? "eager" : "lazy"} />
                <figcaption>{t(photo.title)}</figcaption>
              </figure>
            ) : (
              <div className={styles.screen}>
                <strong>{t(example.screen)}</strong>
                {!selected.length && <p>{t(topic === "calendar" ? "Keine Termine" : "Keine Sender ausgewählt")}</p>}
                {topic === "calendar" ? (
                  <ul className={styles.agenda}>
                    {examples.calendar.items.map(({ title, time, place }, i) => selected.includes(i) && (
                      <li key={title}><time>{time}</time><span>{t(title)}<small>{t(place)}</small></span></li>
                    ))}
                  </ul>
                ) : (
                  <ul className={styles.stations}>
                    {examples.radio.items.map(({ title, src }, i) => selected.includes(i) && (
                      <li key={title}><Image src={src} alt="" width={140} height={140} />{title}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {first && <a className={site.primary} href="#companion">{t("Handy verbinden")} <ChevronArrow variant="button" /></a>}
    </section>
  );
}
