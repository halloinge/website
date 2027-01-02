import type { SearchEntry } from "../app/search.ts";
import { repositoryUrl } from "./github.ts";

type Feed = "issues" | "discussions";
type Thread = {
  number: number;
  title: string;
  body?: string | null;
  pull_request?: unknown;
  state: string;
  comments: number;
  labels?: { name: string }[];
  category?: { name: string };
};
type Comment = { body?: string | null; issue_url?: string };
type Result = { entries: SearchEntry[]; unavailable: boolean };

const api = repositoryUrl.replace("https://github.com/", "https://api.github.com/repos/");
const refreshMs = 15 * 60_000;

function plainText(markdown = "") {
  return markdown.replace(/<!--[\s\S]*?-->/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]*>/g, " ")
    .replace(/[*#\x60]+/g, "").replace(/\s+/g, " ").trim();
}

export async function fetchFeed(kind: Feed, request = fetch): Promise<Result> {
  const signal = AbortSignal.timeout(8000);
  // Only fixed repository paths are requested. Never follow URLs supplied in posts.
  async function list<T>(path: string): Promise<T[]> {
    const rows: T[] = [];
    for (let page = 1; ; page++) {
      const response = await request(api + "/" + path + "?state=all&per_page=100&page=" + page, {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "HalloInge-Website" },
        cache: "no-store", signal,
      });
      if (!response.ok) throw new Error("GitHub " + response.status);
      const data: T[] = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid GitHub response");
      rows.push(...data);
      if (!response.headers.get("link")?.includes('rel="next"')) return rows;
    }
  }

  const threads = (await list<Thread>(kind)).filter(item =>
    !item.pull_request && Number.isSafeInteger(item.number) && item.number > 0 && typeof item.title === "string"
  );
  let unavailable = false;
  const replies = new Map<number, string[]>();
  if (threads.some(row => row.comments > 0)) {
    try {
      if (kind === "issues") {
        for (const comment of await list<Comment>("issues/comments")) {
          const number = Number(comment.issue_url?.split("/").pop());
          if (!replies.has(number)) replies.set(number, []);
          replies.get(number)!.push(comment.body ?? "");
        }
      } else {
        for (const row of threads.filter(thread => thread.comments > 0)) {
          const comments = await list<Comment>("discussions/" + row.number + "/comments");
          replies.set(row.number, comments.map(comment => comment.body ?? ""));
        }
      }
    } catch {
      // If GitHub throttles comments, titles and opening posts remain searchable.
      unavailable = true;
    }
  }

  const entries = threads.map((row): SearchEntry => {
    const body = plainText(row.body ?? "");
    const type = kind === "issues" ? "Issue" : "Discussion";
    return {
      source: kind,
      href: repositoryUrl + "/" + kind + "/" + row.number,
      title: row.title,
      category: "GitHub " + type + " #" + row.number,
      text: body.length > 200 ? body.slice(0, 197) + "…" : body,
      keywords: [row.state, row.category?.name, ...(row.labels ?? []).map(label => label.name),
        body, plainText(replies.get(row.number)?.join(" "))].join(" "),
    };
  });
  return { entries, unavailable };
}

// Share in-flight requests across users and keep the last successful public data
// during short outages. Each feed can recover independently.
export function cachedFeed(kind: Feed, load = fetchFeed) {
  let pending: Promise<Result> | undefined;
  let last: Result | undefined;
  let expires = 0;
  let success = 0;
  return async () => {
    if (last && Date.now() < expires) return last;
    pending ??= load(kind).then(result => {
      success = Date.now();
      expires = success + refreshMs;
      return last = result;
    }).catch(() => {
      expires = Date.now() + 120_000;
      const entries = last && Date.now() - success < 3600_000 ? last.entries : [];
      return last = { entries, unavailable: true };
    }).finally(() => { pending = undefined; });
    return pending;
  };
}
