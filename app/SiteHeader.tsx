"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChatsCircleIcon,
  GithubLogoIcon,
  ListIcon,
  XIcon,
  CaretDownIcon,
  SquaresFourIcon,
  HandTapIcon,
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
import ChevronArrow from "@/app/components/ChevronArrow";
import OmatMark from "./OmatMark";
import styles from "./Site.module.css";
import { functionNavigation } from "./siteNavigation";
import { discussionsUrl, repositoryUrl } from "@/lib/github";

const functionIcons: Record<string, Icon> = {
  "/funktionen": SquaresFourIcon,
  "/bedienung": HandTapIcon,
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
          <LanguageSwitcher compact onNavigate={close} />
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
                // Moving focus to a sibling during a tap must not move that link before click.
                if (!open && !event.currentTarget.contains(event.relatedTarget)) setFeaturesPath(null);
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
            <Link onClick={close} href="/angehoerige" aria-current={path === "/angehoerige" ? "page" : undefined}>
              {t("Für Angehörige")}
            </Link>
            <Link
              onClick={close}
              href="/geraete"
              aria-current={path === "/geraete" || path === "/hardware" ? "page" : undefined}
            >
              {t("Geräte")}
            </Link>
            <Link
              onClick={close}
              href="/betrieb"
              aria-current={path === "/betrieb" ? "page" : undefined}
            >
              {t("Datenschutz")}
            </Link>
            <Link onClick={close} href="/hilfe" aria-current={path === "/hilfe" ? "page" : path.startsWith("/hilfe/") ? "location" : undefined}>
              {t("Hilfe")}
            </Link>
            <div className={styles.tools}>
              <LanguageSwitcher onNavigate={close} />
              <SearchModal onNavigate={close} />
              <Link href={repositoryUrl} onClick={close} title={t("Quellcode auf GitHub")}>
                <GithubLogoIcon size={23} weight="fill" aria-hidden="true" />
                <span>{t("GitHub")}</span>
              </Link>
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
      <Link href={repositoryUrl} className={linkStyle}>
        <GithubLogoIcon size={size} aria-hidden="true" />
        {t(home ? "Zum Projekt auf GitHub" : "Quellcode auf GitHub")}
      </Link>
      <Link href={discussionsUrl} className={linkStyle}>
        <ChatsCircleIcon size={size} aria-hidden="true" />
        {t("GitHub Discussions")}
      </Link>
    </div>
  );
}

function Sparrow() {
  return (
    <>
      <path
        fill="currentColor"
        d="M1 29L15 21Q18 19 21 13Q29 9 38 15Q37 27 27 29Q20 30 14 26L4 32L8 27Z"
      />
      <g className={styles.sparrowHead}>
        <path fill="currentColor" d="M20 15Q24 6 30 6Q36 6 38 11L45 13L38 15Q37 21 30 21Z" />
        <circle className={styles.sparrowEye} cx="33.5" cy="10.9" r="1.2" fill="var(--ink)" />
      </g>
      <path d="M23 27L21 34H24M28 27L30 34H33" stroke="currentColor" strokeWidth="1.35" fill="none" />
      <path d="M17 22Q24 25 29 18" stroke="var(--ink)" strokeWidth="1.25" fill="none" />
    </>
  );
}

function FooterDedication() {
  const birds = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (!birds.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.9;
      setVisible(inView);
      if (inView) setArrived(true);
    }, { threshold: 0.9 });
    observer.observe(birds.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.dedication} lang="de">
      <svg
        ref={birds}
        data-visible={visible}
        data-arrived={arrived}
        width="86"
        height="35"
        viewBox="0 0 86 35"
        aria-hidden="true"
      >
        <Sparrow />
        <g className={styles.littleSparrow}>
          <g transform="translate(86 4.55) scale(-0.87 0.87)">
            <Sparrow />
          </g>
        </g>
      </svg>
      <span>für Oma Inge &amp; Evi</span>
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
            <div>
              <h2>{t("Tablet")}</h2>
              <Link href="/funktionen">{t("Alle Funktionen")}</Link>
              <Link href="/bedienung">{t("Bedienung")}</Link>
              <Link href="/apps">{t("Anwendungen")}</Link>
            </div>
            <div>
              <h2>{t("Einrichtung")}</h2>
              <Link href="/installation">{t("Installation")}</Link>
              <Link href="/betrieb">{t("Betrieb & Datenschutz")}</Link>
              <Link href="/hilfe">{t("Hilfe")}</Link>
            </div>
            <div>
              <h2>{t("Projekt")}</h2>
              <Link href="/roadmap">{t("Roadmap")}</Link>
              <Link href="/docs">{t("Entwickler-Doku")}</Link>
              <Link href="/designsystem">{t("Designsystem")}</Link>
            </div>
          </nav>
        </div>
        <FooterDedication />
        <div className={styles.meta}>
          {!home && <ProjectLinks home={false} />}
          <nav className={styles.projectLinks} aria-label={t("Presse und Rechtliches")}>
            <Link href="/presse">{t("Presse")}</Link>
            <Link href="/impressum">{t("Impressum")}</Link>
            <Link href="/datenschutz">{t("Datenschutzerklärung")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
