"use client";
import { useTranslation } from "react-i18next";
import SearchBox from "./SearchBox";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";

export default function SearchModal({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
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
    dialog?.querySelector("input")?.focus();
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const navigate = () => { setOpen(false); onNavigate(); };

  return (
    <>
      <button ref={triggerRef} type="button" className="navigation-search" aria-haspopup="dialog"
        onClick={() => { setQuery(""); setOpen(true); }}>
        <MagnifyingGlassIcon size={21} aria-hidden="true" />
        <span>{t("Suche")}</span>
      </button>
      {open && createPortal(
        <dialog
          ref={dialogRef}
          className="search-modal"
          aria-labelledby="search-modal-title"
          onCancel={() => setOpen(false)}
          onKeyDown={event => {
            if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
            }
          }}
          onClick={event => {
            if (event.target !== event.currentTarget) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false);
          }}
        >
          <div className="search-modal-heading">
            <h2 id="search-modal-title">{t("Hallo Inge durchsuchen")}</h2>
            <button type="button" className="search-close" aria-label={t("Suche schließen")} onClick={() => setOpen(false)}>
              <XIcon size={24} aria-hidden="true" />
            </button>
          </div>
          <SearchBox initialQuery={query} onNavigate={navigate} />
          <p className="search-modal-hint">{t("Esc zum Schließen")}</p>
        </dialog>,
        document.body,
      )}
    </>
  );
}
