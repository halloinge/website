import { pageMetadata } from "@/lib/i18n-server";

import { CatalogSection, ShowcaseSection } from "../ContentSections";
import { TopicPage, RelatedLinks } from "../TopicPage";

export async function generateMetadata() {
  return pageMetadata({ title: "Apps & Funktionen", description: "Videoanrufe, Fotos, Radio und mehr: Apps für Hallo Inge und die zugehörige Companion App entdecken." });
}

export default async function Page({ searchParams }: { searchParams: Promise<{ bereich?: string }> }) {
  const { bereich } = await searchParams;
  const expandedGroup = bereich !== undefined && /^\d+$/.test(bereich) ? Number(bereich) : undefined;
  return <TopicPage title="Apps & <part0>Funktionen</part0>" intro="Du wählst aus, was sichtbar ist. Angehörige verwalten die Inhalte in der Companion App.">
    <ShowcaseSection />
    <CatalogSection expandedGroup={expandedGroup} />
    <RelatedLinks items={[
      {href:"/funktionen/fotos-musik-radio",title:"Fotos, Musik & Radio",text:"Persönliche Bilder, Lieblingssender und Musik entdecken."},
      {href:"/funktionen/gesundheit-alltag",title:"Gesundheit & Alltag",text:"Kalender, Erinnerungen, Routinen und Bewegung."},
      {href:"/funktionen/videoanrufe",title:"Videoanrufe",text:"Anrufen, gemeinsam spielen und den Bildschirm teilen."},
      {href:"/funktionen/smart-home",title:"Smart Home & Sensoren",text:"Geräte bedienen und Sensoren mit Home Assistant nutzen."},
      {href:"/funktionen/vergleich",title:"Gerätekonzepte vergleichen",text:"Hallo Inge und weitere Senioren-Tablet-Angebote einordnen."}
    ]} />
  </TopicPage>;
}
