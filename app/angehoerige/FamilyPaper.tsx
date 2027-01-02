"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  ArrowLeftIcon, ArrowRightIcon, NewspaperClippingIcon, PencilSimpleIcon, XIcon,
} from "@phosphor-icons/react";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import Underline from "@/app/components/Underline";
import s from "./paper.module.css";

const stories = [
  {
    title: "Barfuß bis zur Seebrücke",
    text: "Opa und ich haben heute am Strand nach Bernstein gesucht. Wir haben keinen gefunden, aber dafür einen Stein, der aussieht wie ein Herz. Den bringe ich dir mit!",
    author: "Lea",
    image: "/lifestyle/fotoalbum-ostsee.webp",
    alt: "Ein Mädchen und sein Großvater schauen aufs Meer.",
  },
  {
    title: "Der erste Kaffee im Garten",
    text: "Endlich blüht wieder alles. Ich habe die Bank unter den Apfelbaum gestellt, genau an deinen Lieblingsplatz. Am Samstag trinken wir dort zusammen Kaffee.",
    author: "Thomas",
    image: "/tablet/blumengarten.webp",
    alt: "Bunte Blumen im Garten.",
  },
  {
    title: "Felix ist wieder da",
    text: "Wir haben den halben Vormittag nach ihm gesucht. Und wo war er? Im Wäschekorb, tief in die frisch gewaschenen Handtücher gekuschelt.",
    author: "Anna",
    image: "/tablet/katze.webp",
    alt: "Kater Felix mit blauen Augen.",
  },
];

const otherApps = [
  { id: "video-greetings", title: "Videogrüße", text: "Ein Geburtstagsgruß, der morgens auf dem Tablet ankommt." },
  { id: "send-greeting", title: "Gruß senden", text: "Inge antwortet mit ihrer Stimme oder einem kurzen Video." },
  { id: "memory-map", title: "Erinnerungskarte", text: "Hinter jedem Ort steckt eine Geschichte, die ihr selbst einsprecht." },
];

type Draft = { title: string; text: string; photo: number };

export default function FamilyPaper() {
  const { t, i18n } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLElement>(null);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState<Draft | null>(null);
  const pages = stories.length + (draft ? 1 : 0);
  const personal = page === stories.length ? draft : null;
  const story = stories[personal?.photo ?? page];

  return (
    <>
      <section id="fernzugriff" aria-labelledby="paper-title" className={s.hero}>
        <div className={s.intro}>
          <p className={s.label}><NewspaperClippingIcon size={25} aria-hidden />{t("Die Familienzeitung")}</p>
          <h1 id="paper-title">
            <Trans t={t} i18n={i18n} i18nKey="Was gibt’s Neues <part0>bei euch?</part0>" components={{ part0: <Underline /> }} />
          </h1>
          <p className={s.description}>
            {t("Ihr schreibt am Handy, was diese Woche bei euch los war. Inge liest eure Familienzeitung auf dem Tablet, Seite für Seite.")}
          </p>
          <div className={s.actions}>
            <button type="button" className={site.primary} onClick={() => dialog.current?.showModal()}>
              <PencilSimpleIcon size={20} aria-hidden />
              {t(draft ? "Beitrag bearbeiten" : "Beitrag schreiben")}
            </button>
            <a href="#companion" className={site.textLink}>{t("Handy verbinden")} <ChevronArrow /></a>
          </div>
          <small>{t("Dein Entwurf bleibt in dieser Vorschau.")}</small>
        </div>

        <div className={s.edition}>
          <article ref={paper} className={s.paper} aria-live="polite" aria-atomic="true">
            <header>
              <span>{t("Sonntagsausgabe")}</span>
              <strong>{t("Familienpost")}</strong>
              <span>{t("Nr. 12")}</span>
            </header>
            <Image src={story.image} width={1200} height={680} alt={t(story.alt)}
              sizes="(max-width: 860px) 90vw, 46vw" loading="eager" />
            <h2>{personal?.title ?? t(story.title)}</h2>
            <p>{personal?.text ?? t(story.text)}</p>
            <footer>
              <span>{personal ? t("Von dir") : t("Von {{name}}", { name: story.author })}</span>
              {t("Seite {{page}} von {{pages}}", { page: page + 1, pages })}
            </footer>
          </article>
          <div className={s.browse} role="group" aria-label={t("Zeitung durchblättern")}>
            <button type="button" aria-label={t("Voriger Beitrag")} onClick={() => setPage((page + pages - 1) % pages)}>
              <ArrowLeftIcon aria-hidden />
            </button>
            {Array.from({ length: pages }, (_, index) => (
              <button key={index} type="button" aria-label={t("Seite {{page}}", { page: index + 1 })}
                aria-pressed={page === index} onClick={() => setPage(index)} />
            ))}
            <button type="button" aria-label={t("Nächster Beitrag")} onClick={() => setPage((page + 1) % pages)}>
              <ArrowRightIcon aria-hidden />
            </button>
          </div>
        </div>
      </section>

      <dialog ref={dialog} className={s.editor} aria-labelledby="write-title">
        <form onSubmit={event => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          setDraft({
            title: String(fields.get("title")).trim(),
            text: String(fields.get("text")).trim(),
            photo: Number(fields.get("photo")),
          });
          setPage(stories.length);
          dialog.current?.close();
          paper.current?.scrollIntoView({ block: "nearest" });
        }}>
          <div>
            <h2 id="write-title">{t("Dein Beitrag")}</h2>
            <button type="button" aria-label={t("Schließen")} onClick={() => dialog.current?.close()}><XIcon aria-hidden /></button>
          </div>
          <label>{t("Überschrift")}
            <input name="title" placeholder={t("Unser Sonntagsausflug")} maxLength={46} required pattern=".*\S.*" />
          </label>
          <label>{t("Ein paar Zeilen für Inge")}
            <textarea name="text" maxLength={210} rows={4} required
              onChange={event => event.target.setCustomValidity(event.target.value.trim() ? "" : t("Schreib ein paar Worte."))} />
          </label>
          <fieldset>
            <legend>{t("Bild auswählen")}</legend>
            {stories.map(({ image, alt }, i) => (
              <label key={image}>
                <input type="radio" name="photo" value={i} defaultChecked={i === 0} />
                <Image src={image} alt={t(alt)} width={140} height={92} />
              </label>
            ))}
          </fieldset>
          <button type="submit" className={site.primary}>{t("In der Vorschau lesen")} <ArrowRightIcon aria-hidden /></button>
          <p>{t("Beim Neuladen verschwindet dein Beitrag. Es wird nichts verschickt.")}</p>
        </form>
      </dialog>
      <section className={s.more}>
        <h2>{t("Noch mehr Post für die Familie")}</h2>
        <div>
          {otherApps.map(({ id, title, text }) => (
            <Link key={id} href={"/apps/" + id}>
              <Image width={58} height={58} alt="" src={"/menu-icons/" + id + ".png"} />
              <span>{t(title)} <ChevronArrow /></span>
              <p>{t(text)}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
