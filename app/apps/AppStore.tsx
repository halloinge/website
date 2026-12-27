"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Trans, useTranslation } from "react-i18next";
import { ArrowRightIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import { searchSite } from "../search";
import AppIcon from "./AppIcon";
import { apps, categories, sources } from "./catalog";
import styles from "./store.module.css";

const filters = { all: "Alle", ...categories, extras: "Erweiterungen" };
const highlights = [
  { id: "photos", title: "Erinnerungen teilen", image: "/lifestyle/omat-hero-familienfoto.webp" },
  { id: "music-making", title: "Im Duett spielen", image: "/videochat/videochat-gemeinsam-musizieren.webp" },
];

export default function AppStore() {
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

  const entries = apps
    .filter(app => active === "all" || active === app.category || (active === "extras" && app.source))
    .map(app => ({
      app, title: t(app.name), text: t(app.summary), category: t(categories[app.category]),
      keywords: [t(sources[app.source ?? "builtin"]), app.source && t(filters.extras), app.name, app.id].join(" "),
      href: `/apps/${app.id}`,
    }));
  const results = query.trim() ? searchSite(query, entries) : entries;

  return (
    <main className={styles.store} id="main-content">
      <header className={styles.heading}>
        <h1><Trans i18nKey="Hallo Inge <part0>App-Store</part0>" components={{ part0: <span /> }} /></h1>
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

      {!query.trim() && (
        <section className={styles.highlights} aria-label={t("Im Fokus")}>
          {highlights.map(({ id, title, image }) => {
            const app = apps.find(item => item.id === id)!;
            return (
              <Link key={id} href={`/apps/${id}`}>
                <Image src={image} alt="" fill unoptimized loading="eager" />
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
        <h2><span role="status">{t(results.length === 1 ? "1 App" : "{{total}} Apps", { total: results.length })}</span></h2>
        {filtered && (
          <button type="button" onClick={() => { update("", "all"); input.current?.focus(); }}>
            {t("Alle Apps anzeigen")}
          </button>
        )}
      </div>
      {results.length ? (
        <ul className={styles.grid}>
          {results.map(({ app, href, title, text }) => (
            <li key={href}>
              <Link href={href}>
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
      ) : (
        <p className={styles.empty}>{t("Keine passende App gefunden. Ändere den Suchbegriff oder die Kategorie.")}</p>
      )}
      <aside className={styles.help}>
        <h2>{t("Wie kommen die Apps aufs Gerät?")}</h2>
        <p>{t("In der Companion App wählst du unter „Apps → Hauptmenü“ die sichtbaren Apps aus. Erweiterungen findest du unter „Apps → App-Store“.")}</p>
        <Link href="/installation#companion">{t("Companion App einrichten")} <ChevronArrow /></Link>
      </aside>
    </main>
  );
}
