"use client";

import Image from "next/image";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  ArrowCounterClockwiseIcon, CursorClickIcon, EyeIcon, HandTapIcon, PhoneDisconnectIcon,
  ScreencastIcon, VideoCameraIcon,
} from "@phosphor-icons/react";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import Underline from "@/app/components/Underline";
import s from "./guided-call.module.css";

const tiles = [
  { id: "audiobooks", title: "Hörbücher" },
  { id: "video-greetings", title: "Videogrüße" },
  { id: "family-paper", title: "Familienzeitung" },
];

const permissions = [
  { icon: EyeIcon, title: "Mitsehen", body: "Inge teilt ihren Bildschirm im Videoanruf. Nun siehst du, was sie vor sich hat." },
  { icon: CursorClickIcon, title: "Zeigen", body: "Mit Inges Erlaubnis kannst du eine Stelle markieren. Inge tippt selbst." },
  { icon: HandTapIcon, title: "Fernsteuern", body: "Nur mit einer eigenen Freigabe kannst du tippen und scrollen. Beim Auflegen enden alle Freigaben." },
];

export default function GuidedCall() {
  const { t, i18n } = useTranslation();
  const [stage, setStage] = useState<"call" | "screen" | "ended">("call");
  const [marked, setMarked] = useState("");
  const ended = stage === "ended";
  const sharing = stage === "screen";
  const next = () => {
    setStage(sharing ? "ended" : ended ? "call" : "screen");
    setMarked("");
  };
  const hint = ended ? "Der Anruf ist beendet. Die Freigaben sind aus."
    : !sharing ? "Inge sucht den Videogruß ihrer Enkelin. Im Videoanruf kannst du ihr zeigen, wo sie tippen muss."
    : !marked ? "Inge hat das Zeigen erlaubt. Markiere für sie die Taste „Videogrüße“ auf ihrem Bildschirm."
    : marked === "video-greetings" ? "Genau da! Inge sieht den Kreis und öffnet ihre Videogrüße selbst."
    : "Inge sieht deine Markierung. Gesucht ist die Taste „Videogrüße“. Versuch es noch einmal.";

  return (
    <>
      <section id="videoanruf" aria-labelledby="call-title" className={s.hero}>
        <div className={s.copy}>
          <p className={s.label}><VideoCameraIcon size={23} weight="duotone" aria-hidden />{t("Hilfe im Videoanruf")}</p>
          <h2 id="call-title">
            <Trans t={t} i18n={i18n} i18nKey="„Wo muss ich <part0>tippen?“</part0>" components={{ part0: <Underline /> }} />
          </h2>
          <p className={s.hint} role="status">{t(hint)}</p>
          <button type="button" className={s.next} onClick={next}>
            {ended ? <ArrowCounterClockwiseIcon aria-hidden /> : sharing ? <PhoneDisconnectIcon aria-hidden /> : <ScreencastIcon aria-hidden />}
            {t(ended ? "Noch einmal ausprobieren" : sharing ? "Anruf beenden" : "Inges Bildschirm ansehen")}
          </button>
        </div>
        <div className={s.video} role="group" aria-label={t("Videoanruf")}>
          {ended ? (
            <div className={s.end}>
              <PhoneDisconnectIcon weight="fill" aria-hidden />
              <strong>{t("Anruf beendet")}</strong>
              <a href="#companion">{t("Handy verbinden")} <ChevronArrow /></a>
            </div>
          ) : sharing ? (
            <div className={s.share}>
              <p><ScreencastIcon aria-hidden /> {t("Inges Bildschirm")} <small>{t("Zeigen erlaubt")}</small></p>
              <div className={s.tiles}>
                {tiles.map(({ id, title }) => (
                  <button type="button" key={id} onClick={() => setMarked(marked === id ? "" : id)} aria-pressed={marked === id}>
                    <Image src={"/menu-icons/" + id + ".png"} width={144} height={144} alt="" />
                    {t(title)}
                    {marked === id && (
                      <svg aria-hidden viewBox="0 0 170 184" preserveAspectRatio="none" fill="none" stroke="#ffda68" strokeWidth="5" strokeLinecap="round">
                        <path d="M127 13C74 -5 5 23 5 92c0 52 38 86 83 86s77-28 77-89C165 27 119-1 67 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
              <button type="button" className={s.stop} onClick={() => { setStage("call"); setMarked(""); }}>
                {t("Zurück zum Gespräch")}
              </button>
            </div>
          ) : (
            <>
              <Image src="/tablet/ingrid.webp" fill sizes="(max-width: 820px) 90vw, 55vw" className={s.portrait}
                alt={t("Inge lächelt in die Kamera.")} loading="eager" />
              <div className={s.self}>
                <Image src="/tablet/anna.webp" width={180} height={180} alt="" />
                <span>{t("Du")}</span>
              </div>
              <div className={s.bar}>
                <span>Inge</span>
                <button type="button" aria-label={t("Auflegen")} onClick={() => setStage("ended")}>
                  <PhoneDisconnectIcon weight="fill" size={27} aria-hidden />
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      <section className={s.explain}>
        <h2>{t("Inge entscheidet, wie du hilfst.")}</h2>
        <div>
          {permissions.map(({ icon: Icon, title, body }) => (
            <article key={title}>
              <h3><Icon size={26} weight="duotone" aria-hidden /> {t(title)}</h3>
              <p>{t(body)}</p>
            </article>
          ))}
        </div>
        <Link className={site.textLink} href="/funktionen/videoanrufe#unterstuetzung">
          {t("Welche Hilfen verfügbar sind, hängt vom Gerät ab.")} <ChevronArrow />
        </Link>
      </section>
    </>
  );
}
