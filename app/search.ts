export type SearchEntry = { title: string; text: string; href: string; category: string; keywords?: string; values?: Record<string, string> };

function normalize(value: string) {
  return value.toLocaleLowerCase("de").normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/ß/g, "ss");
}

export function searchSite<T extends SearchEntry>(query: string, entries: T[]): T[] {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .filter((entry) => words.every((word) => normalize(`${entry.title} ${entry.text} ${entry.category} ${entry.keywords ?? ""}`).includes(word)))
    .map((entry) => ({ entry, score: words.filter((word) => normalize(entry.title).includes(word)).length }))
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
}
