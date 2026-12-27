import Image from "next/image";
import { PlugsConnectedIcon, ArrowsOutIcon, CoinsIcon } from "@phosphor-icons/react/ssr";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./advantages.module.css";

const benefits = [
  { icon: PlugsConnectedIcon, title: "Hersteller frei wählen", text: "Licht, Heizung und Sensoren verschiedener Marken verbinden. Hallo Inge ist nicht auf ein eigenes Sortiment spezieller Senioren-Geräte beschränkt." },
  { icon: ArrowsOutIcon, title: "Offen für morgen", text: "Mit einem Raum beginnen und später erweitern. Die offene, von einer großen Community weiterentwickelte Basis schafft Spielraum für neue Geräte und Bedürfnisse." },
  { icon: CoinsIcon, title: "Preiswert zusammenstellen", text: "Kompatible Geräte weiterverwenden und günstige Standardsensoren auswählen. So lässt sich die Ausstattung an Bedarf und Budget anpassen." },
];

export default async function IntegrationAdvantages() {
  const { t } = await getTranslation();
  return <section id="offenes-system" className={styles.advantages} aria-labelledby="open-system-title">
    <div className={styles.intro}>
      <div>
        <Image src="/brands/home-assistant/wordmark.svg" alt="Home Assistant" width={1705} height={241} className={styles.logo} />
        <h2 id="open-system-title">{t("Große Auswahl. Offenes System.")}</h2>
        <p>{t("Die Stärke der Home-Assistant-Anbindung: eine herstellerübergreifende Gerätewelt, die mit deinen Anforderungen wachsen kann. Hallo Inge macht daraus eine einfache Bedienung für ältere Menschen.")}</p>
      </div>
      <div className={styles.stat}>
        <strong>{t("1.500+")}</strong>
        <span>{t("Integrationen für Geräte und Dienste")}</span>
        <a href="https://www.home-assistant.io/">{t("Quelle: Home Assistant · September 2026 ↗")}</a>
      </div>
    </div>
    <div className={styles.benefits}>{benefits.map(({ icon: Icon, title, text }) => <article key={title}>
      <Icon aria-hidden="true" weight="regular" />
      <h3>{t(title)}</h3><p>{t(text)}</p>
    </article>)}</div>
    <div className={styles.footer}>
      <a href="https://www.home-assistant.io/integrations/">{t("Passende Geräte und Integrationen entdecken ↗")}</a>
      <p>{t("Die Zahl gibt an, wie viele Integrationen es gibt. Einzelne Geräte und für Hallo Inge geprüfte Modelle werden dabei nicht gezählt. Verfügbare Funktionen und Kosten hängen von Hardware, Einrichtung und gewählten Diensten ab.")}</p>
    </div>
  </section>;
}
