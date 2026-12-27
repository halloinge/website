import { Trans } from "react-i18next/TransWithoutContext";

import { getTranslation } from "@/lib/i18n-server";
import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { getAppDownloads } from "./downloads";

export default async function AppDownloads({ platform }: { platform: string }) {
  const { t, i18n } = await getTranslation();
  const apps = await getAppDownloads(platform);
  return (
    <section id="downloads"><p className="section-label">{t("Auf dem Tablet oder Computer")}</p><h2>{t("App herunterladen")}</h2><p className="installation-intro">{t("Die App-Dateien heißen derzeit „AvatarMediKi“. Die Pakete verbinden sich standardmäßig mit omat.wirewire.de.")}</p><div className="app-download-grid">{apps.map((app) => <article key={app.title}><div><h3>{t(app.title)}</h3><span>{t(app.note)}</span></div><p>{t(app.steps)}</p><div className="app-download-actions">{app.links.map((link) => link.available ? <a href={link.href} key={link.key}><DownloadSimpleIcon size={18} aria-hidden="true" />{t(link.label)}</a> : <span className="download-unavailable" key={link.key}>{app.links.length === 1 ? t("Download derzeit nicht verfügbar") : t("{{download}} derzeit nicht verfügbar", { download: t(link.label) })}</span>)}</div></article>)}</div><details className="installation-extra"><summary>{t("Apps mit dem eigenen Server verbinden")}</summary><p><Trans i18n={i18n} t={t} i18nKey="Die Desktop-App übernimmt vor dem Start die Umgebungsvariable <part0>AVATARMEDIKI_APP_URL</part0>. Bei Android wird die Serveradresse beim Erstellen der APK mit <part1>-PappUrl=https://deine-domain.example/</part1> gesetzt. Alternativ lässt sich die eigene Serveradresse direkt im Browser öffnen." components={{ part0: <code />, part1: <code /> }} /></p></details></section>
  );
}
