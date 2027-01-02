"use client";
import ExternalLink from "@/app/components/ExternalLink";
import { Trans } from "react-i18next/TransWithoutContext";

import { useTranslation } from "react-i18next";


import { useState } from "react";
import { CopyIcon, CheckIcon, DownloadSimpleIcon } from "@phosphor-icons/react";

import { repositoryUrl as repo } from "@/lib/github";

const runtime = `PORT=3000
AUTH_MODE=memo-api-key
MEMO_API_URL=https://your-companion-api.example/v1
MEMO_API_KEY=replace_with_your_device_key
ENABLE_WIFI_CONTROL=false`;
const platforms = [
  { id: "dokploy", label: "Dokploy", kind: "Docker Compose", file: "docker-compose.dokploy.yml", port: "web · 3000", docs: "https://docs.dokploy.com/docs/core/docker-compose" },
  { id: "coolify", label: "Coolify", kind: "Dockerfile", file: "Dockerfile", port: "3000", docs: "https://coolify.io/docs/applications/build-packs/dockerfile" },
];

function CopyButton({ value, label }: { value: string; label: string }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState("");
  return <button className="copy-button" type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(value); setStatus("Kopiert"); }
    catch { setStatus("Bitte Text markieren und kopieren"); }
  }}>{status === "Kopiert" ? <CheckIcon size={18} aria-hidden="true" /> : <CopyIcon size={18} aria-hidden="true" />}<span aria-live="polite">{t(status || label)}</span></button>;
}

export default function InstallationGuide({ platform }: { platform: "dokploy" | "coolify" }) {
  const { t, i18n } = useTranslation();
  const active = platforms.find((item) => item.id === platform)!;
  return <div className="installation-guide">
    <div>
      <ol className="docker-steps">
        <li><h3>{t("Repository verbinden")}</h3><p>{t(active.id === "dokploy" ? "Im Projekt einen Docker-Compose-Dienst anlegen und das Repository von Hallo Inge verbinden. Docker Compose wählen, nicht Swarm." : "Im Projekt eine neue Ressource aus dem Repository von Hallo Inge anlegen. Für ein privates Repository GitHub App oder Deploy Key verwenden.")}</p><div className="installation-repository"><code>{repo}</code><CopyButton value={repo} label={t("URL kopieren")} /></div></li>
        <li><h3>{t("Konfiguration übernehmen")}</h3><dl className="installation-settings"><div><dt>{t("Build-Methode")}</dt><dd>{t(active.kind)}</dd></div><div><dt>{t("Datei")}</dt><dd><code>{active.file}</code></dd></div><div><dt>{t("Basisverzeichnis")}</dt><dd>{t("Repository-Wurzel /")}</dd></div><div><dt>{t("Dienst / Port")}</dt><dd>{t(active.port)}</dd></div></dl></li>
        <li><h3>{t("Zugänge und Domain eintragen")}</h3><p>{t("Die Werte deiner Companion API in den Umgebungsvariablen einsetzen und eine HTTPS-Domain zuweisen.")}</p><div className="installation-code"><pre><code>{runtime}{`
YOLO_URL=${active.id === "dokploy" ? "http://yolo:8000" : "http://127.0.0.1:8000"}`}</code></pre><CopyButton value={`${runtime}\nYOLO_URL=${active.id === "dokploy" ? "http://yolo:8000" : "http://127.0.0.1:8000"}`} label={t("Vorlage kopieren")} /></div><p className="installation-caption"><Trans i18n={i18n} t={t} i18nKey="Die Beispielwerte ersetzen. Für KI-Funktionen zusätzlich <part0>OPENAI_API_KEY</part0> setzen." components={{ part0: <code /> }} /></p></li>
        <li><h3>{t("Deploy starten")}</h3><p><Trans i18n={i18n} t={t} i18nKey="In {{value0}} auf <part0>Deploy</part0> klicken. Sobald der Dienst bereit ist, die eigene Domain öffnen. Der Status ist unter <part1>/healthz</part1> erreichbar." components={{ part0: <strong />, part1: <code /> }} values={{ value0: t(active.label) }} /></p></li>
      </ol>
      <div className="installation-actions"><a className="button button-dark" href="/installation/omat-docker-konfiguration.zip" download><DownloadSimpleIcon size={19} aria-hidden="true" />  {t("Docker-Konfiguration laden")}</a><ExternalLink className="text-link" href={active.docs}>{t("Dokumentation von {{platform}}", { platform: active.label })}</ExternalLink></div>
    </div>
  </div>;
}
