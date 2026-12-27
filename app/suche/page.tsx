import { getTranslation } from "@/lib/i18n-server";
import { redirect } from "next/navigation";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  redirect((await getTranslation()).href(`/?suche=${encodeURIComponent(typeof q === "string" ? q.slice(0, 120) : "")}`));
}
