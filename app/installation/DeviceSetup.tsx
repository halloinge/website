
import { getTranslation } from "@/lib/i18n-server";
import ChevronArrow from "@/app/components/ChevronArrow";
import Link from "@/app/LocaleLink";

export default async function DeviceSetup() {
  const { t } = await getTranslation();
  return (
    <section id="companion"><p className="section-label">{t("Nach der Installation")}</p><h2>{t("Gemeinsam einrichten")}</h2><ol className="device-setup-steps"><li>{t("Gerät mit der Companion App koppeln.")}</li><li>{t("Kontakte, Fotos und wenige passende Apps auswählen.")}</li><li>{t("Kamera, Mikrofon und einen ersten Videoanruf testen.")}</li></ol><Link className="text-link" href="/funktionen">{t("Apps & Funktionen")} <ChevronArrow /></Link></section>
  );
}
