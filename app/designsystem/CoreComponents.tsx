"use client";

import { AndroidLogoIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { localizedHref } from "@/lib/i18n-routing";
import ChevronLink from "@/app/components/ChevronLink";
import Link from "../LocaleLink";
import FaqItem from "../components/FaqItem";
import LinkCard from "../components/LinkCard";
import { installationMethods } from "../installation/methods";
import styles from "./guide.module.css";

const android = installationMethods.find(method => method.slug === "android")!;

export default function CoreComponents() {
  const { t, i18n } = useTranslation();
  return (
    <section className={styles.section} id="kernkomponenten" aria-labelledby="core-title">
      <h2 id="core-title">{t("Kernkomponenten")}</h2>
      <div className={styles.specimens}>
        <article id="chevron-button">
          <h3>{t("Chevron-Button und Textlink")}</h3>
          <p>{t("Beim Überfahren oder beim Fokus per Tastatur wird die Spitze zum Pfeil. Beide Varianten führen zur verlinkten Seite.")}</p>
          <div className={styles.actionSample}>
            <ChevronLink href="/installation">{t("Mit Hallo Inge starten")}</ChevronLink>
            <ChevronLink variant="text" href="/funktionen">{t("Apps entdecken")}</ChevronLink>
          </div>
        </article>
        <article>
          <h3>{t("Suchfeld")}</h3>
          <p>{t("Ein Suchbegriff öffnet die passenden Treffer der Website.")}</p>
          <form role="search" aria-label={t("Hallo Inge durchsuchen")} className="site-search-form" method="get"
            action={localizedHref("/", i18n.language === "de" ? "de" : "en")}>
            <label htmlFor="guide-query">{t("Apps, Geräte und Anleitungen")}</label>
            <div><MagnifyingGlassIcon size={22} aria-hidden="true" />
              <input id="guide-query" name="suche" type="search" maxLength={120} required placeholder={t("Zum Beispiel Radio")} />
              <button type="submit">{t("Suchen")}</button>
            </div>
          </form>
        </article>
        <article>
          <h3>{t("Navigationskarte")}</h3>
          <p>{t("Symbol, Titel und Kurzbeschreibung bilden eine einzige verlinkte Fläche.")}</p>
          <LinkCard heading="h4" href={`/installation/${android.slug}`} icon={<AndroidLogoIcon size={34} weight="duotone" />}
            label={t(android.label)} title={t(android.title)} text={t(android.text)} action={t("Zur Anleitung")} />
        </article>
        <article>
          <h3>{t("Aufklappbare Fragen")}</h3>
          <p>{t("Jede Frage lässt sich einzeln öffnen und wieder schließen.")}</p>
          <div className="faq-list">
            <FaqItem question={t("Wer richtet Hallo Inge ein?")} answer={t("Angehörige können über die Companion-App Kontakte, Fotos und Termine für das Tablet vorbereiten.")} />
            <FaqItem question={t("Müssen alle Funktionen sichtbar sein?")} answer={t("Du kannst die angezeigten Funktionen an die Person anpassen, die das Tablet benutzt.")} />
          </div>
        </article>
        <article>
          <h3>{t("Pfadnavigation")}</h3>
          <p>{t("Der Pfad zeigt die aktuelle Position und führt zur übergeordneten Seite zurück.")}</p>
          <nav className={styles.breadcrumbs} aria-label={t("Brotkrümelnavigation")}>
            <Link href="/">{t("Startseite")}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{t("Designsystem")}</span>
          </nav>
        </article>
        <article>
          <h3>{t("Hinweisfeld")}</h3>
          <p>{t("Ein farbiger Rand hebt ergänzende Informationen zu einem Arbeitsschritt hervor.")}</p>
          <aside className="installation-status">{t("Gerät mit der Companion App koppeln.")}</aside>
        </article>
      </div>
    </section>
  );
}
