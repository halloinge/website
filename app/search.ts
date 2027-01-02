export type SearchSource = "site" | "docs" | "issues" | "discussions";

export type SearchEntry = {
  title: string;
  text: string;
  href: string;
  category: string;
  source?: SearchSource;
  language?: string;
  keywords?: string;
  values?: Record<string, string>;
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/ß/g, "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

// Expand query terms rather than indexing every inflection on every page.
const synonyms = [
  ["foto", "fotos", "bild", "bilder", "photo", "photos", "pictures"],
  ["schicken", "schicke", "senden", "hochladen", "teilen", "teile", "send", "share", "upload"],
  ["handy", "smartphone", "phone"],
  ["koppeln", "verbinden", "verbinde", "kopplung", "pair", "pairing", "connect"],
  ["kosten", "kostet", "preis", "preise", "kostenlos", "price", "cost", "pricing"],
  ["wlan", "wifi", "wi fi"], ["verbindung", "connection"],
  ["anmelden", "anmeldung", "login", "sign in"],
  ["kamera", "camera"], ["mikrofon", "microphone"],
  ["hilfe", "help"], ["anruf", "videoanruf", "call"],
  ["einrichten", "einrichtung", "setup"], ["zugriff", "access"],
  ["termin", "kalender", "calendar"], ["fehler", "problem", "error", "troubleshooting"],
  ["kontakte", "contacts"], ["angehorige", "family"], ["gerat", "device"],
];
const aliases = new Map(synonyms.flatMap(group => group.map(word => [word, group] as const)));
const filler = new Set("wie wo was wer warum kann wenn mache ich man wir du die den das der ein eine mein meine meinem auf im am ist und fur mit von zu an mir sich es bitte how what where do does can i my a the to is on in for".split(" "));

export function appKeywords(id: string) {
  return id === "photos" ? "Fotos schicken Bilder schicken Bilder senden Fotos vom Handy schicken Fotos teilen send photos from phone share pictures" : "";
}

export function searchSite<T extends SearchEntry>(query: string, entries: T[]): T[] {
  const phrase = normalize(query);
  if (!phrase) return [];
  const number = query.trim().match(/^#([0-9]+)$/)?.[1];
  if (number) return entries.filter(entry =>
    (entry.source === "issues" || entry.source === "discussions") && entry.category.endsWith("#" + number)
  );
  const words = phrase.split(" ");
  const important = words.filter(word => !filler.has(word) && !["hallo", "inge"].includes(word));
  const terms = [...new Set(important.length ? important : words)];
  const hits: { entry: T; score: number }[] = [];
  for (const entry of entries) {
    const title = normalize(entry.title);
    const description = normalize(entry.text);
    const extra = normalize([entry.keywords, entry.category].join(" "));
    const exact = title === phrase;
    let score = exact ? 100 : title.includes(phrase) ? 35 : 0;
    if (terms.length > 1 && extra.includes(phrase)) score += 12;
    const match = (word: string) => title.includes(word) ? 12 : description.includes(word) ? 6 : extra.includes(word) ? 3 : 0;
    // Match synonyms as words. For example, "send" must not match "Radiosender".
    const related = (word: string) => {
      const token = " " + word + " ";
      if ((" " + title + " ").includes(token)) return 8;
      if ((" " + description + " ").includes(token)) return 4;
      return (" " + extra + " ").includes(token) ? 2 : 0;
    };
    for (const term of terms) {
      const direct = term === "send" || term === "senden" ? related(term) : match(term);
      const weight = direct || Math.max(0, ...(aliases.get(term) ?? []).map(related));
      if (!weight) { score = -1; break; }
      score += weight;
    }
    if (score < 0) continue;
    if (entry.href.startsWith("/hilfe")) score += 4;
    if (entry.category === "Roadmap") score -= 3;
    if (entry.source === "docs" && entry.href.startsWith("/docs/api/") && !exact) score -= 5;
    hits.push({ entry, score });
  }
  const seen = new Set<string>();
  return hits.sort((a, b) => b.score - a.score).flatMap(({ entry }) => {
    if (seen.has(entry.href)) return [];
    seen.add(entry.href);
    return [entry];
  });
}
