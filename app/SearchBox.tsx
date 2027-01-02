"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import Link from "./LocaleLink";
import { searchSite, type SearchEntry, type SearchSource } from "./search";
import { translatedSearchEntries } from "./searchIndex";
import styles from "./SearchBox.module.css";

const filters = { site: "Website & Hilfe", all: "Alle Quellen", docs: "Docs", issues: "Issues", discussions: "Discussions" };
type Filter = keyof typeof filters;
type Index = { entries: SearchEntry[]; unavailable: SearchSource[] };
const sources = { docs: ["docs"], community: ["issues", "discussions"] } as const;

async function getIndex(name: keyof typeof sources): Promise<Index> {
  try {
    const response = await fetch("/api/search/" + name, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Index unavailable");
    const result = await response.json();
    return name === "docs" ? { entries: result, unavailable: [] } : result;
  } catch {
    return { entries: [], unavailable: [...sources[name]] };
  }
}

function useIndex(name: keyof typeof sources, enabled: boolean) {
  const [index, setIndex] = useState<Index>();
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    getIndex(name).then(data => { if (active) setIndex(data); });
    return () => { active = false; };
  }, [enabled, name]);
  return index;
}

type Props = { initialQuery?: string; onNavigate?: () => void };

export default function SearchBox({ initialQuery = "", onNavigate }: Props) {
  const { t, i18n } = useTranslation();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>("site");
  const [limit, setLimit] = useState(8);
  const phrase = query.trim();
  const enabled = !!phrase;
  const docs = useIndex("docs", enabled);
  const community = useIndex("community", enabled && filter !== "site" && filter !== "docs");
  const site = useMemo(() => translatedSearchEntries(t), [t]);
  const hits = useMemo(() => searchSite(phrase, [
    ...site, ...(docs?.entries.filter(entry => !entry.language || entry.language === i18n.language) ?? []),
    ...(community?.entries ?? []),
  ]), [phrase, site, docs, community, i18n.language]);
  const results = filter === "all" ? hits : hits.filter(hit =>
    hit.source === filter && (filter !== "site" || !hit.href.startsWith("/roadmap"))
  );
  const relevant = (source: SearchSource) => filter === "all" || filter === source;
  const loading = (!docs && (relevant("docs") || relevant("site"))) || (!community && (relevant("issues") || relevant("discussions")));
  const unavailable = [...(docs?.unavailable ?? []), ...(community?.unavailable ?? [])].filter(relevant);

  const noThreads = (filter === "issues" || filter === "discussions") &&
    !community?.entries.some(entry => entry.source === filter) && !unavailable.length;

  function change(value: string) {
    setQuery(value);
    setLimit(8);
    if (!value.trim()) setFilter("site");
  }

  function follow(entry: Pick<SearchEntry, "href">) {
    change("");
    onNavigate?.();
    // Same-page navigation via Next may change the URL without a hashchange event.
    if (entry.href.startsWith("/hilfe#")) {
      const details = document.getElementById(entry.href.split("#")[1]);
      if (details instanceof HTMLDetailsElement) {
        details.open = true;
        requestAnimationFrame(() => {
          details.scrollIntoView();
          details.querySelector("summary")?.focus({ preventScroll: true });
        });
      }
    }
  }

  return (
    <div className={styles.search}>
      <form role="search" onSubmit={event => event.preventDefault()}>
        <label htmlFor={id} className="sr-only">{t("Hallo Inge durchsuchen")}</label>
        <div className={styles.field}>
          <MagnifyingGlassIcon size={24} aria-hidden />
          <input
            id={id} ref={input} type="search" autoComplete="off" maxLength={120} value={query}
            placeholder={t("Frage oder Suchbegriff eingeben")}
            onChange={event => change(event.target.value)}
          />
          {query && (
            <button type="button" aria-label={t("Suche löschen")} onClick={() => { change(""); input.current?.focus(); }}>
              <XIcon size={21} aria-hidden />
            </button>
          )}
        </div>
      </form>
      {!phrase ? (
        <div className={styles.suggestions}>
          {["Handy verbinden", "Fotos schicken", "Kosten", "Videoanruf"].map(label => (
            <button key={label} type="button" onClick={() => { change(t(label)); input.current?.focus(); }}>{t(label)}</button>
          ))}
        </div>
      ) : (
        <>
          <div className={styles.sourceRow}>
            <select aria-label={t("Quellen filtern")} value={filter}
              onChange={event => { setFilter(event.target.value as Filter); setLimit(8); }}>
              <option value="site">{t(filters.site)}</option>
              <option value="all">{t(filters.all)}</option>
              <optgroup label={t("Für Entwickler")}>
                <option value="docs">{t(filters.docs)}</option>
                <option value="issues">{t(filters.issues)}</option>
                <option value="discussions">{t(filters.discussions)}</option>
              </optgroup>
            </select>
            <div role="status" className={styles.status}>
              {results.length} {t(results.length === 1 ? "Ergebnis" : "Ergebnisse")}
              {loading && " · " + t("Weitere Quellen werden durchsucht …")}
              {unavailable.length > 0 && <p>{t("Ergebnisse für {{sources}} sind möglicherweise unvollständig.", {
                sources: unavailable.map(key => t(filters[key])).join(", "),
              })}</p>}
            </div>
          </div>
          {results.length > 0 ? (
            <ul className={styles.results} aria-label={t("Suchergebnisse")}>
              {results.slice(0, limit).map(entry => (
                <li key={entry.href}>
                  <Link href={entry.href} arrow="text" prefetch={false} onNavigate={() => follow(entry)}>
                    <div>
                      <span>{entry.source === "docs" ? t("Dokumentation auf Englisch") : entry.category}</span>
                      <strong>{entry.title}</strong>
                      <p>{entry.text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : !loading && (
            <div className={styles.empty}>
              <p>{noThreads
                ? t("Im Projekt gibt es derzeit keine öffentlichen GitHub {{source}}.", { source: t(filters[filter]) })
                : t("Kein Treffer. Probiere einen anderen Begriff.")}</p>
              {filter === "site" && <div className={styles.suggestions}>
                {[["Bild oder Ton prüfen", "kamera"], ["Handy verbinden", "qr-code"], ["Tablet startet nicht", "startproblem"]].map(([label, answer]) =>
                  <Link href={"/hilfe#" + answer} key={label} onNavigate={() => follow({ href: "/hilfe#" + answer })}>{t(label)}</Link>
                )}
              </div>}
              {filter !== "all"
                ? <button type="button" onClick={() => setFilter("all")}>{t("Alle Quellen durchsuchen")}</button>
                : <Link href="/hilfe" onClick={() => { change(""); onNavigate?.(); }}>{t("Häufige Fragen ansehen")}</Link>}
            </div>
          )}
          {results.length > limit && (
            <button type="button" className={styles.more} onClick={() => setLimit(limit + 8)}>{t("Weitere Ergebnisse")}</button>
          )}
        </>
      )}
    </div>
  );
}
