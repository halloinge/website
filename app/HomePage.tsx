import LegacyHashRedirect from "./LegacyHashRedirect";
import HomeHero from "./HomeHero";
import { HomeCompanion } from "./HomeSections";
import NextStep from "./components/NextStep";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <main data-home="" id="main-content" className={styles.page}>
      <LegacyHashRedirect />
      <HomeHero />
      <HomeCompanion />
      <NextStep
        id="geraete"
        title="Schon ein Tablet zu Hause?"
        href="/geraete"
        action="Passende Geräte finden"
      />
    </main>
  );
}
