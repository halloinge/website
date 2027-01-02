"use client";

import Image from "next/image";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  ArrowRightIcon, BatteryFullIcon, CheckCircleIcon, HandHeartIcon,
  ShoppingCartIcon, SunHorizonIcon, WifiHighIcon,
} from "@phosphor-icons/react";
import Link from "../LocaleLink";
import OmatMark from "../OmatMark";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import Underline from "@/app/components/Underline";
import s from "./everyday.module.css";

const tasks = [
  {
    id: "everyday-requests", icon: HandHeartIcon, title: "Eine Bitte übernehmen",
    text: "Inge würde gern spazieren gehen. Übernimm ihre Bitte am Handy. Dann sehen auch die anderen, dass du dich kümmerst.",
    link: "Zu den Alltagsbitten",
  },
  {
    id: "shopping-list", icon: ShoppingCartIcon, title: "Den Einkauf teilen",
    text: "Inge ergänzt die Liste am Tablet. Im Laden hakst du ab, was schon im Korb liegt. Probier es mit den Äpfeln aus.",
    link: "Zur Einkaufsliste",
  },
  {
    id: "morning", icon: SunHorizonIcon, title: "Den Morgen vorbereiten",
    text: "Was möchte Inge beim Frühstück sehen? Wähle aus, womit ihr Morgenprogramm auf dem Tablet beginnt.",
    link: "Zum Morgenprogramm",
  },
];

const requests = [
  { title: "Offene Bitte", info: "Noch niemand hat übernommen.", action: "Bitte übernehmen" },
  { title: "Übernommen", info: "Du kümmerst dich. Thomas und Anna sehen das jetzt auch.", action: "Als erledigt markieren" },
  { title: "Erledigt", info: "Die Bitte ist abgeschlossen.", action: "Noch einmal ausprobieren" },
];

function Request() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const state = requests[step];
  return (
    <div className={s.request}>
      <div role="status" aria-atomic="true">
        <small data-active={step > 0}>{step > 0 && <CheckCircleIcon weight="fill" aria-hidden />}{t(state.title)}</small>
        <strong>{t("„Wer geht mit mir spazieren?“")}</strong>
        <p>{t(state.info)}</p>
      </div>
      <button type="button" className={site.primary} onClick={() => setStep((step + 1) % requests.length)}>
        {t(state.action)}
      </button>
      {step === 1 && <button className={s.release} type="button" onClick={() => setStep(0)}>{t("Wieder freigeben")}</button>}
    </div>
  );
}

function Checklist({ morning }: { morning: boolean }) {
  const { t } = useTranslation();
  const items = morning ? ["Wetter", "Familienpost", "Zitat des Tages", "Rätsel"] : ["Bauernbrot", "Äpfel", "Milch", "Kaffee"];
  const [chosen, setChosen] = useState(morning ? [0, 1, 3] : [0]);
  return (
    <div className={s.list} data-morning={morning}>
      <strong>{t(morning ? "Guten Morgen" : "Einkaufsliste")}</strong>
      {items.map((item, index) => (
        <label key={item}>
          <input type="checkbox" checked={chosen.includes(index)}
            onChange={event => setChosen(event.target.checked ? [...chosen, index] : chosen.filter(i => i !== index))} />
          <span>{t(item)}</span>
        </label>
      ))}
      <p role="status">
        {morning ? t("{{count}} von 4 ausgewählt", { count: chosen.length }) : t("{{count}} von 4 eingekauft", { count: chosen.length })}
      </p>
    </div>
  );
}

export default function Everyday() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(tasks[0]);
  return (
    <section id="fernzugriff" className={s.hero} aria-labelledby="daily-title">
      <div className={s.copy}>
        <p className={s.eyebrow}>{t("App für Angehörige")}</p>
        <h1 id="daily-title">
          <Trans t={t} i18n={i18n} i18nKey="Gemeinsam <part0>für Inge da.</part0>" components={{ part0: <Underline /> }} />
        </h1>
        <div className={s.choices} role="group" aria-label={t("Alltagssituation wählen")}>
          {tasks.map(task => (
            <button type="button" key={task.id} aria-pressed={task === selected}
              onClick={() => setSelected(task)} aria-controls="family-phone">
              <task.icon weight="duotone" size={28} aria-hidden />
              <span>{t(task.title)}</span><ArrowRightIcon size={20} aria-hidden />
              {task === selected && <small>{t(task.text)}</small>}
            </button>
          ))}
        </div>
        <div className={s.actions}>
          <Link className={site.primary} href="/demo">{t("Begleit-App ausprobieren")} <ChevronArrow variant="button" /></Link>
          <a className={site.textLink} href="#companion">{t("Handy verbinden")} <ChevronArrow /></a>
          <Link className={site.textLink} href={"/apps/" + selected.id}>{t(selected.link)} <ChevronArrow /></Link>
        </div>
      </div>
      <div className={s.scene}>
        <Image className={s.photo} src="/lifestyle/fotos-aus-der-ferne.webp" alt={t("Eine Angehörige schaut am Fenster auf ihr Handy.")}
          width={1536} height={1024} sizes="(max-width: 950px) 0px, 58vw" loading="eager" />
        <div id="family-phone" className={s.phone} role="group" aria-label={t("App für Angehörige")}>
          <div className={s.status} aria-hidden="true">9:41 <WifiHighIcon weight="bold" /><BatteryFullIcon weight="fill" /></div>
          <div className={s.brand}><OmatMark />Hallo Inge</div>
          <div className={s.person}>
            <Image src="/tablet/ingrid.webp" alt="" width={100} height={100} loading="eager" />
            <span>Inge <small>{t("Heute, 9:38 Uhr")}</small></span>
          </div>
          <div hidden={selected.id !== "everyday-requests"}><Request /></div>
          <div hidden={selected.id !== "shopping-list"}><Checklist morning={false} /></div>
          <div hidden={selected.id !== "morning"}><Checklist morning /></div>
        </div>
      </div>
    </section>
  );
}
