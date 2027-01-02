import ExternalLink from "@/app/components/ExternalLink";
import Image from "next/image";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./advantages.module.css";

export default async function IntegrationAdvantages() {
  const { t } = await getTranslation();
  return (
    <section id="offenes-system" className={styles.overview} aria-labelledby="open-system-title">
      <div>
        <Image
          src="/brands/home-assistant/wordmark.svg"
          alt="Home Assistant"
          width={1705}
          height={241}
          className={styles.logo}
        />
        <h2 id="open-system-title">{t("Was brauche ich dafür?")}</h2>
        <p>
          {t(
            "Du brauchst eine laufende Home-Assistant-Installation und passende Geräte. Verbinde zum Beispiel eine Lampe mit Home Assistant und gib sie für Hallo Inge frei. Dann kannst du sie am Tablet ein- und ausschalten.",
          )}
        </p>
        <ExternalLink href="https://www.home-assistant.io/integrations/">
          {t("Kompatibilität bei Home Assistant prüfen")}
        </ExternalLink>
      </div>
      <aside>
        <h3>{t("Was heute schon geht")}</h3>
        <p>
          {t(
            "Das Tablet zeigt freigegebene Messwerte und Warnungen an. Du kannst Licht, Rollläden und gespeicherte Szenen steuern.",
          )}
        </p>
        <h3>{t("Was noch geplant ist")}</h3>
        <p>
          {t(
            "Dass ein Sensor ein Gespräch, eine persönliche Erinnerung oder eine Nachricht an Angehörige auslöst, ist bisher eine Idee.",
          )}
        </p>
      </aside>
    </section>
  );
}
