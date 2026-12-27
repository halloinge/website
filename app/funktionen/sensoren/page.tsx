import { getTranslation } from "@/lib/i18n-server";
import { permanentRedirect } from "next/navigation";

export default async function Page() {
  permanentRedirect((await getTranslation()).href("/funktionen/smart-home"));
}
