import { loader } from "fumadocs-core/source";
import { help } from "@/.source/server";
import { source } from "@/lib/source";
import { ideas, stages } from "@/app/roadmap/milestones";
import type { SearchEntry } from "@/app/search";
import en from "@/locales/en.json";

// Build once from the same public content as the pages. A visitor's search
// terms stay in the browser, and Fumadocs keeps its own /api/search endpoint.
export const dynamic = "force-static";
const guides = loader({ baseUrl: "/hilfe", source: help.toFumadocsSource() });

function indexPage(data: ReturnType<typeof source.getPages>[number]["data"]) {
  const { headings, contents } = data.structuredData;
  return {
    title: data.title,
    text: data.description ?? headings[0]?.content ?? "",
    keywords: [...headings, ...contents].map(item => item.content).join(" "),
  };
}

export function GET() {
  const entries = source.getPages().map(({ url, data }): SearchEntry => ({
    ...indexPage(data),
    source: "docs",
    category: url.startsWith("/api") ? "API" : "Docs",
    href: url === "/" ? "/docs" : "/docs" + url,
  }));
  for (const { slugs, data } of guides.getPages()) {
    const [language, ...path] = slugs;
    entries.push({
      ...indexPage(data),
      source: "site", category: language === "de" ? "Hilfe" : "Help",
      language, href: "/hilfe/" + path.join("/"),
    });
  }
  for (const language of ["de", "en"]) {
    const translate = (key: string) => language === "en" ? en[key as keyof typeof en] ?? key : key;
    for (const item of [...stages, ...ideas]) {
      entries.push({
        source: "site", category: "Roadmap", language,
        href: "/roadmap#" + item.id,
        title: translate(item.title), text: translate(item.text),
        keywords: [item.version, ...item.items.map(translate)].join(" "),
      });
    }
  }
  return Response.json(entries);
}
