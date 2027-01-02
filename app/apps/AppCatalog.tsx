"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Trans, useTranslation } from "react-i18next";
import { ArrowRightIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import { appKeywords, searchSite } from "../search";
import AppIcon from "./AppIcon";
import { apps, categories, sources } from "./catalog";
import Underline from "@/app/components/Underline";
import styles from "./store.module.css";

const filters = { all: "Alle", ...categories, extras: "Erweiterungen" };
const highlights = [
  { id: "photos", title: "Fotos vom Handy schicken", image: "/lifestyle/fotoalbum-ostsee.webp", objectPosition: "75% top" },
  { id: "music-making", title: "Im Duett spielen", image: "/videochat/videochat-gemeinsam-musizieren.webp" },
];

export default function AppCatalog() {
  const { t } = useTranslation();
  const params = useSearchParams();
  const input = useRef<HTMLInputElement>(null);
  const query = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const active = Object.hasOwn(filters, category) ? category : "all";
  const filtered = active !== "all" || !!query.trim();

  function update(search: string, filter: string) {
    const url = new URL(window.location.href);
    if (search) url.searchParams.set("q", search);
    else url.searchParams.delete("q");
    if (filter !== "all") url.searchParams.set("category", filter);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
  }

  const selection = new URLSearchParams();
  if (query.trim()) selection.set("q", query);
  if (active !== "all") selection.set("category", active);

  const entries = apps
    .filter(app => active === "all" || active === app.category || (active === "extras" && app.source))
    .map(app => ({
      app, title: t(app.name), text: t(app.summary), category: t(categories[app.category]),
      keywords: [t(sources[app.source ?? "builtin"]), app.source && t(filters.extras), app.name, app.id, appKeywords(app.id)].join(" "),
      href: `/apps/${app.id}`,
    }));
  const results = query.trim() ? searchSite(query, entries) : entries;

  return (
    <main className={styles.store} id="main-content">
      <header className={styles.heading}>
        <h1><Trans i18nKey="<part0>Anwendungen</part0> für Hallo Inge" components={{ part0: <Underline /> }} /></h1>
        <div className={styles.search} role="search">
          <MagnifyingGlassIcon size={24} aria-hidden="true" />
          <input
            ref={input}
            aria-label={t("Apps durchsuchen")}
            placeholder={t("Apps durchsuchen")}
            type="search"
            maxLength={100}
            value={query}
            onChange={event => update(event.target.value, active)}
          />
          {query && (
            <button type="button" aria-label={t("Suche löschen")} onClick={() => {
              update("", active);
              input.current?.focus();
            }}>
              <XIcon size={20} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {!filtered && (
        <section className={styles.highlights} aria-label={t("Im Fokus")}>
          {highlights.map(({ id, title, image, objectPosition }) => {
            const app = apps.find(item => item.id === id)!;
            return (
              <Link key={id} href={`/apps/${id}`}>
                <Image src={image} alt="" fill unoptimized loading="eager" style={{ objectPosition }} />
                <span><AppIcon app={app} />{t(app.name)}</span>
                <h2>{t(title)}</h2>
                <ArrowRightIcon size={24} aria-hidden="true" />
              </Link>
            );
          })}
        </section>
      )}

      <div className={styles.filters} role="group" aria-label={t("App-Kategorien")}>
        {Object.entries(filters).map(([id, label]) => (
          <button type="button" key={id} aria-pressed={active === id} onClick={() => update(query, id)}>
            {t(label)}
          </button>
        ))}
      </div>
      <div className={styles.resultBar}>
        <span role="status">{t(results.length === 1 ? "1 App" : "{{total}} Apps", { total: results.length })}</span>
        {filtered && (
          <button type="button" onClick={() => { update("", "all"); input.current?.focus(); }}>
            {t("Alle Apps anzeigen")}
          </button>
        )}
      </div>
      {results.length ? (
        Object.entries(categories).map(([id, label]) => {
          const items = results.filter(({ app }) => app.category === id);
          if (!items.length) return null;
          return (
            <section className={styles.category} key={id} aria-labelledby={`category-${id}`}>
              <h2 id={`category-${id}`}>{t(label)}</h2>
              <ul className={styles.grid}>
                {items.map(({ app, href, title, text }) => (
                  <li key={href} id={`app-${app.id}`}>
                    <Link href={filtered ? `${href}?${selection}` : href}>
                      <AppIcon app={app} />
                      <div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                        {app.source && <small>{t(sources[app.source])}</small>}
                      </div>
                      <ChevronArrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      ) : (
        <p className={styles.empty}>{t("Keine passende App gefunden. Ändere den Suchbegriff oder die Kategorie.")}</p>
      )}
      <aside className={styles.help}>
        <h2>{t("Wie kommen die Apps aufs Gerät?")}</h2>
        <p>{t("Wähle in der App für Angehörige unter „Tablet“ das Profil aus. Tippe auf „Hinzufügen“, um den Katalog zu öffnen. Unter „Hauptmenü“ änderst du die Reihenfolge.")}</p>
        <Link href="/installation#companion">{t("Handy verbinden")} <ChevronArrow /></Link>
      </aside>
    </main>
  );
}
