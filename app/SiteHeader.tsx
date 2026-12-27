"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChatsCircleIcon,
  GithubLogoIcon,
  ListIcon,
  XIcon,
  CaretDownIcon,
  SquaresFourIcon,
  HandTapIcon,
  UsersIcon,
  VideoCameraIcon,
  ImagesIcon,
  HeartbeatIcon,
  HouseLineIcon,
  ScalesIcon,
  type Icon,
} from "@phosphor-icons/react";
import Link from "./LocaleLink";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchModal from "./SearchModal";
import { translatedSearchEntries } from "./searchIndex";
import ChevronArrow from "@/app/components/ChevronArrow";
import OmatMark from "./OmatMark";
import styles from "./Site.module.css";
import { functionNavigation } from "./siteNavigation";
import { discussionsUrl, repositoryUrl } from "@/lib/github";

const functionIcons: Record<string, Icon> = {
  "/funktionen": SquaresFourIcon,
  "/bedienung": HandTapIcon,
  "/angehoerige": UsersIcon,
  "/funktionen/videoanrufe": VideoCameraIcon,
  "/funktionen/fotos-musik-radio": ImagesIcon,
  "/funktionen/gesundheit-alltag": HeartbeatIcon,
  "/funktionen/smart-home": HouseLineIcon,
  "/funktionen/vergleich": ScalesIcon,
};

function Brand({ home, onClick }: { home: boolean; onClick?: () => void }) {
  const { t } = useTranslation();
  return (
    <Link
      className={styles.brand}
      href={home ? "#top" : "/"}
      onClick={onClick}
      aria-label={t("Hallo Inge – Startseite")}
    >
      <OmatMark /> Hallo Inge
    </Link>
  );
}

export default function SiteHeader({ path }: { path: string }) {
  const { t } = useTranslation();
  const home = path === "/";
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [featuresPath, setFeaturesPath] = useState<string | null>(null);
  const open = menuPath === path;
  const expanded = featuresPath === path;
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const featureToggle = useRef<HTMLButtonElement>(null);
  const entries = useMemo(() => translatedSearchEntries(t), [t]);
  function close() {
    setMenuPath(null);
    setFeaturesPath(null);
  }

  useEffect(() => {
    if (!open && !expanded) return;
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest("dialog") &&
        !header.current?.contains(event.target)
      )
        close();
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open, expanded]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("Zum Inhalt")}
      </a>
      <header
        className={styles.header}
        ref={header}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || (event.target instanceof Element && event.target.closest("dialog")))
            return;
          if (expanded) {
            setFeaturesPath(null);
            featureToggle.current?.focus();
          } else if (open) {
            close();
            toggle.current?.focus();
          }
        }}
      >
        <div className={styles.bar}>
          <Brand home={home} onClick={close} />
          <button
            type="button"
            ref={toggle}
            className={styles.menu}
            aria-expanded={open}
            aria-controls="site-navigation"
            aria-label={t(open ? "Menü schließen" : "Menü öffnen")}
            onClick={() => (open ? close() : setMenuPath(path))}
          >
            {open ? <XIcon size={27} /> : <ListIcon size={27} />}
          </button>
          <nav className={styles.nav} id="site-navigation" data-open={open} aria-label={t("Hauptnavigation")}>
            <div
              className={styles.features}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFeaturesPath(null);
              }}
            >
              <button
                type="button"
                ref={featureToggle}
                aria-expanded={expanded}
                aria-controls="feature-links"
                onClick={() => setFeaturesPath(expanded ? null : path)}
                data-active={functionNavigation.some(({ href }) => href === path) || path.startsWith("/funktionen/")}
              >
                {t("Funktionen")} <CaretDownIcon aria-hidden="true" />
              </button>
              <div id="feature-links" className={styles.panel} hidden={!expanded}>
                {functionNavigation.map((entry) => {
                  const Icon = functionIcons[entry.href] ?? SquaresFourIcon;
                  return (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      aria-current={path === entry.href ? "page" : undefined}
                      onClick={close}
                    >
                      <Icon size={23} aria-hidden="true" />
                      <strong>{t(entry.title)}</strong>
                    </Link>
                  );
                })}
              </div>
            </div>
            <Link
              onClick={close}
              href="/apps"
              aria-current={path === "/apps" || path.startsWith("/apps/") ? "page" : undefined}
            >
              {t("Anwendungen")}
            </Link>
            <Link
              onClick={close}
              href="/geraete"
              aria-current={path === "/geraete" || path === "/hardware" ? "page" : undefined}
            >
              {t("Geräte")}
            </Link>
            <Link onClick={close} href="/roadmap" aria-current={path === "/roadmap" ? "page" : undefined}>
              {t("Roadmap")}
            </Link>
            <Link
              onClick={close}
              href="/betrieb"
              aria-current={path === "/betrieb" ? "page" : undefined}
            >
              {t("Open Source")}
            </Link>
            <div className={styles.tools}>
              <LanguageSwitcher onNavigate={close} />
              <SearchModal entries={entries} onNavigate={close} />
            </div>
          </nav>
          <Link className={styles.primary} href="/installation" onClick={close}>
            {t("Einrichten")} <ChevronArrow variant="button" />
          </Link>
        </div>
      </header>
    </>
  );
}

function ProjectLinks({ home }: { home: boolean }) {
  const { t } = useTranslation();
  const linkStyle = home ? styles.textLink : undefined;
  const size = home ? 21 : 19;
  return (
    <div className={styles.projectLinks}>
      <a href={repositoryUrl} className={linkStyle}>
        <GithubLogoIcon size={size} aria-hidden="true" />
        {t(home ? "Zum Projekt auf GitHub" : "Quellcode auf GitHub")}
        {home && <ChevronArrow />}
      </a>
      <a href={discussionsUrl} className={linkStyle}>
        <ChatsCircleIcon size={size} aria-hidden="true" />
        {t("GitHub Discussions")}
        {home && <ChevronArrow />}
      </a>
    </div>
  );
}

export function SiteFooter({ home }: { home: boolean }) {
  const { t } = useTranslation();
  return (
    <footer className={styles.footer} id={home ? "open-source" : undefined}>
      <div className={styles.inner}>
        {home && (
          <div className={styles.more}>
            <h2>{t("Hallo Inge ist Open Source.")}</h2>
            <p>
              {t("Du kannst den Quellcode ansehen, Hallo Inge selbst betreiben und bei der Entwicklung mitmachen.")}
            </p>
            <ProjectLinks home />
          </div>
        )}
        <div className={styles.bottom}>
          <Brand home={home} />
          <nav aria-label={t("Seitennavigation im Fußbereich")}>
            <Link href="/bedienung">{t("Bedienung")}</Link>
            <Link href="/funktionen">{t("Alle Funktionen")}</Link>
            <Link href="/apps">{t("Anwendungen")}</Link>
            <Link href="/roadmap">{t("Roadmap")}</Link>
            <Link href="/installation">{t("Installation")}</Link>
            <Link href="/betrieb">{t("Betrieb & Datenschutz")}</Link>
            <Link href="/docs">{t("Dokumentation")}</Link>
            <Link href="/designsystem">{t("Designsystem")}</Link>
          </nav>
        </div>
        {!home && (
          <div className={styles.meta}>
            <span>© {new Date().getFullYear()} Polyxo Studios GmbH</span>
            <ProjectLinks home={false} />
          </div>
        )}
      </div>
    </footer>
  );
}
