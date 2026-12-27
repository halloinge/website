import { pageMetadata } from "@/lib/i18n-server";

import { getTranslation } from "@/lib/i18n-server";
import AppShowcaseCarousel from '../../AppShowcaseCarousel';
import { featureGroups } from '../../ContentSections';
import { RelatedLinks, TopicPage } from '../../TopicPage';

export async function generateMetadata() {
  return pageMetadata({
  title: 'Fotos, Musik & Radio',
  description: 'Persönliche Fotos, Lieblingssender und Spotify-Playlists mit Hallo Inge nutzen und in der Companion App vorbereiten.',
});
}

export default async function Page() {
  const { t } = await getTranslation();
  const media = featureGroups.find(group => group.title === 'Medien & Beschäftigung')!;
  const photos = featureGroups.flatMap(group => group.items).find(([title]) => title === 'Fotos aus der Familie')!;
  return <TopicPage title="Fotos, Musik & <part0>Radio</part0>" intro="Vertraute Bilder, Lieblingsmusik und ausgewählte Radiosender. Angehörige bereiten die Inhalte vor, am Tablet mit Hallo Inge bleibt die Auswahl einfach." parent={{ href: '/funktionen', title: 'Apps & Funktionen' }}>
    <section className="apps-preview" aria-label={t("Einblicke in Fotos, Musik und Radio")}><AppShowcaseCarousel appIds={['fotos', 'musik', 'radio']} /></section>
    <section className="function-catalog" aria-labelledby="media-features-title">
      <h2 id="media-features-title">{t("Medien und gemeinsame Beschäftigung")}</h2>
      <p>{t("Fotos teilen, Radio hören oder zusammen kreativ werden: Du wählst aus, welche Angebote sichtbar sind.")}</p>
      <div className="function-groups"><dl>{[photos, ...media.items].map(([title, text]) => <div key={title}><dt>{t(title)}</dt><dd>{t(text)}</dd></div>)}</dl></div>
      <p className="reading-footnote">{t("Die verfügbaren Medienfunktionen hängen von der Konfiguration und den angebundenen Diensten ab.")}</p>
    </section>
    <RelatedLinks items={[
      { href: '/angehoerige', title: 'Inhalte vorbereiten', text: 'Fotos, Sender und Playlists in der Companion App verwalten.' },
      { href: '/funktionen/videoanrufe', title: 'Gemeinsam im Videoanruf', text: 'Anrufen, spielen und musizieren.' },
      { href: '/bedienung', title: 'Bedienung anpassen', text: 'Eine passende Auswahl und einfache Bedienelemente einrichten.' },
    ]} />
  </TopicPage>;
}
