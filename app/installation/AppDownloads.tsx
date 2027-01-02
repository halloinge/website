import Image from "next/image";
import { screenshotPath } from "@/app/screenshots";
import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { getTranslation } from "@/lib/i18n-server";
import Link from "@/app/LocaleLink";
import type { getAppDownloads } from "./downloads";

export default async function AppDownloads({ apps }: { apps: Awaited<ReturnType<typeof getAppDownloads>> }) {
  const { t, language } = await getTranslation();
  return (
    <section id="downloads">
      <div className="app-download-grid">
        {apps.map(app => (
          <article key={app.title}>
            <div><h3>{t(app.title)}</h3><span>{t(app.note)}</span></div>
            <p>{t(app.steps)}</p>
            {app.title === "Android" && <p>{t("Für die lokalen Apps wähle „Direkt am Gerät“. Videoanrufe und Fernzugriff brauchen Internet.")}</p>}
            <div className="app-download-actions">
              {app.links.map(link => link.available ? (
                <Link href={link.href} key={link.key} download prefetch={false}>
                  <DownloadSimpleIcon size={18} aria-hidden="true" />
                  <span>{t(link.label)}{link.size && " · " + (link.size / 1e6).toLocaleString(language, { maximumFractionDigits: 1 }) + " MB"}</span>
                </Link>
              ) : (
                <span className="download-unavailable" key={link.key}>
                  {t("{{download}} derzeit nicht verfügbar", { download: t(link.label) })}
                </span>
              ))}
            </div>
          </article>
        ))}
        {apps.length === 1 && apps[0].title === "Android" && (
          <Image
            src={screenshotPath("/screenshots/hallo-inge-android.png", language)}
            alt={t("Hauptmenü der Android-App mit Anrufen, Fotoalbum, Kalender, Radio, Uhr, Musizieren, Sudoku und Helligkeit.")}
            width={1920}
            height={1200}
            sizes="(max-width: 800px) 90vw, 46vw"
          />
        )}
      </div>
      <Link href="/betrieb#datenschutz" className="text-link">{t("Wo liegen meine Daten?")}</Link>
      {apps.some(app => app.title !== "Android") && (
        <details className="installation-extra">
          <summary>{t("Apps mit dem eigenen Server verbinden")}</summary>
          <p>{t("Setze vor dem Start der Desktop-App die Umgebungsvariable AVATARMEDIKI_APP_URL auf die Adresse deines Servers. Alternativ öffne die Adresse im Browser.")}</p>
        </details>
      )}
    </section>
  );
}
