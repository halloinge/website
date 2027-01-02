import { pageMetadata } from "@/lib/i18n-server";
import AppCatalog from "./AppCatalog";

export async function generateMetadata() {
  return pageMetadata({
    title: "Anwendungen",
    description: "Entdecke die Apps für dein Gerät mit Hallo Inge und erfahre, wie du sie in der Companion App einrichtest.",
  });
}

export default function Page() {
  return <AppCatalog />;
}
