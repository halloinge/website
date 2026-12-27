import { getTranslation } from "@/lib/i18n-server";
import { redirect } from "next/navigation";

export default async function Page() { redirect((await getTranslation()).href("/funktionen/vergleich")); }
