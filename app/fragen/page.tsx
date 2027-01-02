import { redirect } from "next/navigation";
import { getTranslation } from "@/lib/i18n-server";

export default async function Page() {
  redirect((await getTranslation()).href("/hilfe"));
}
