import ExternalLink from "@/app/components/ExternalLink";
import { getTranslation } from "@/lib/i18n-server";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "@/app/LocaleLink";

export default async function DeviceSetup({ android = false }: { android?: boolean }) {
  const { t } = await getTranslation();
  return (
    <section id="companion">
      <p className="section-label">{t("Nach der Installation")}</p>
      <h2>{t("Gemeinsam einrichten")}</h2>
      <ol className="device-setup-steps">
        <li>
          {android && <ExternalLink href="https://web.halloinge.com/android/" className="text-link">
            {t("App für Angehörige öffnen")}
          </ExternalLink>}
          <p>{android ? t("Wähle „Mit dem Handy“ oder „Handy verbinden“. Scanne den QR-Code und bestätige am Tablet die gleiche Zahl. Für jede weitere Person wähle „Verbundene Handys → Weiteres Handy verbinden“.") : t("Melde dich an und wähle in deiner Gruppe „Geräte → Gerät hinzufügen“. Scanne den QR-Code vom Tablet oder gib den Verbindungscode ein.")}</p>
        </li>
        {android ? <li>{t("Erlaube Benachrichtigungen. Tippe auf „Dauerbetrieb erlauben“ und bestätige die Android-Abfrage. Lass das Tablet am Strom und online.")}</li>
          : <li><Link href="/hilfe#kontakte" className="text-link">{t("Am Handy einen Kontakt mit Foto anlegen")} <ChevronArrow /></Link></li>}
        <li>{android ? t("Öffne am Handy die App für Angehörige. Erlaube auf beiden Geräten Kamera und Mikrofon und teste den Videoanruf.") : <Link href="/hilfe#probeanruf" className="text-link">{t("Am Tablet anrufen und Bild und Ton prüfen")} <ChevronArrow /></Link>}</li>
      </ol>
      <Link className="text-link" href="/hilfe/troubleshooting">
        {t("Häufige Probleme lösen")} <ChevronArrow />
      </Link>
    </section>
  );
}
