"use client";
import { useTranslation } from "react-i18next";
import Link from "@/app/LocaleLink";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { MagnifyingGlassIcon, XIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { searchSite, type SearchEntry } from "./search";

export default function SearchModal({ entries, onNavigate }: { entries: SearchEntry[]; onNavigate: () => void }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const normalizedQuery = query.trim();
  const results = searchSite(normalizedQuery, entries);

  useEffect(() => {
    const openLegacySearch = () => {
      const url = new URL(window.location.href);
      if (!url.searchParams.has("suche")) return;
      setQuery((url.searchParams.get("suche") ?? "").slice(0, 120));
      setOpen(true);
      url.searchParams.delete("suche");
      window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    };
    openLegacySearch();
    window.addEventListener("popstate", openLegacySearch);
    return () => window.removeEventListener("popstate", openLegacySearch);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const navigate = () => { setOpen(false); onNavigate(); };

  return <>
    <button ref={triggerRef} type="button" className="navigation-search" aria-haspopup="dialog" onClick={() => setOpen(true)}><MagnifyingGlassIcon size={21} aria-hidden="true" /><span>{t("Suche")}</span></button>
    {open && createPortal(<dialog ref={dialogRef} className="search-modal" aria-labelledby="search-modal-title" onCancel={() => setOpen(false)} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false);
    }}>
      <div className="search-modal-heading"><h2 id="search-modal-title">{t("Hallo Inge durchsuchen")}</h2><button type="button" className="search-close" aria-label={t("Suche schließen")} onClick={() => setOpen(false)}><XIcon size={24} aria-hidden="true" /></button></div>
      <form className="site-search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="site-query">{t("Apps, Geräte und Anleitungen")}</label>
        <div><MagnifyingGlassIcon size={24} aria-hidden="true" /><input ref={inputRef} id="site-query" name="q" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("Zum Beispiel: Kamera, Radio oder Zigbee")} maxLength={120} autoComplete="off" /></div>
      </form>
      <div className="search-modal-content">
        {normalizedQuery ? <section className="search-results" aria-label={t("Suchergebnisse")}>
          <p className="search-result-count" role="status">{results.length} {t(results.length === 1 ? "Ergebnis" : "Ergebnisse")}</p>
          {results.length ? <ul>{results.map((entry) => <li key={`${entry.href}-${entry.title}`}><Link href={entry.href} onClick={navigate}><div><span className="search-category">{t(entry.category)}</span><h3>{t(entry.title)}</h3><p>{t(entry.text)}</p></div><ArrowUpRightIcon size={22} aria-hidden="true" /></Link></li>)}</ul> : <p>{t("Kein passender Eintrag. Probiere einen kürzeren Begriff oder öffne")}<Link href="/funktionen" onClick={navigate}>{t("Apps & Funktionen")}</Link>.</p>}
        </section> : <div className="search-suggestions"><span>{t("Häufig gesucht")}</span>{["Videoanrufe", "Installation", "Kamera", "Zigbee"].map((term) => <button type="button" key={term} onClick={() => { setQuery(i18n.language === "en" ? t(term) : term); inputRef.current?.focus(); }}>{t(term)}</button>)}</div>}
      </div>
      <p className="search-modal-hint">{t("Esc zum Schließen")}</p>
    </dialog>, document.body)}
  </>;
}
