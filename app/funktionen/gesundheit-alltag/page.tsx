import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import AppShowcaseCarousel from '../../AppShowcaseCarousel';
import { featureGroups } from '../../ContentSections';
import { RelatedLinks, TopicPage } from '../../TopicPage';

export async function generateMetadata() {
  return pageMetadata({
  title: 'Gesundheit & Alltag',
  description: 'Kalender, Erinnerungen, Tagesroutinen und Bewegungsangebote: So unterstützt Hallo Inge im Alltag.',
});
}

export default async function Page() {
  const { t } = await getTranslation();
  const group = featureGroups.find(group => group.title === 'Gesundheit & Alltag')!;
  return <TopicPage title="Gesundheit & <part0>Alltag</part0>" intro="Hallo Inge erinnert dich an Termine und zeigt dir, was heute ansteht. Angehörige können den Kalender von ihrem Handy aus pflegen." parent={{ href: '/funktionen', title: 'Apps & Funktionen' }}>
    <section className="apps-preview" aria-label={t("Einblicke in Kalender, Bewegung und Wetter")}><AppShowcaseCarousel appIds={['kalender', 'bewegung', 'wetter']} /></section>
    <section className="function-catalog" aria-labelledby="daily-features-title">
      <h2 id="daily-features-title">{t("Unterstützung im Tagesablauf")}</h2>
      <p>{t("Die Auswahl richtet sich nach der Person, ihrem Alltag und den verfügbaren Geräten.")}</p>
      <div className="function-groups"><dl>{group.items.map(([title, text]) => <div key={title}><dt>{t(title)}</dt><dd>{t(text)}</dd></div>)}</dl></div>
      <p className="reading-footnote">{t("Der konkrete Funktionsumfang hängt von Hardware, Konfiguration und angebundenen Diensten ab. Assistenzfunktionen ersetzen keine medizinische Betreuung und keinen zertifizierten Hausnotruf.")}</p>
    </section>
    <RelatedLinks items={[
      { href: '/angehoerige', title: 'Gemeinsam vorbereiten', text: 'Termine und Einstellungen aus der Ferne verwalten.' },
      { href: '/funktionen/smart-home', title: 'Smart Home & Sensoren', text: 'Geräte bedienen und Sensoren mit Home Assistant nutzen.' },
    ]} />
  </TopicPage>;
}
