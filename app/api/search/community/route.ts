import { cachedFeed } from "@/lib/community-search";

const issues = cachedFeed("issues");
const discussions = cachedFeed("discussions");

export async function GET() {
  const [bugs, topics] = await Promise.all([issues(), discussions()]);
  return Response.json({
    entries: [...bugs.entries, ...topics.entries],
    unavailable: [
      ...(bugs.unavailable ? ["issues"] : []),
      ...(topics.unavailable ? ["discussions"] : []),
    ],
  }, { headers: { "Cache-Control": "public, max-age=120" } });
}
