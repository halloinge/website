import { contact } from "@/lib/contact";
import { getTranslation } from "@/lib/i18n-server";

export default async function ContactDetails({ compact = false }: { compact?: boolean }) {
  const { t } = await getTranslation();
  return (
    <address className="not-italic">
      <strong>{contact.name}</strong>{!compact && <> {t("(privat)")}</>}
      {!compact && contact.address.map(line => <div key={line}>{line}</div>)}
      {!compact && <div>{t("Deutschland")}</div>}
      <div><a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a></div>
    </address>
  );
}
