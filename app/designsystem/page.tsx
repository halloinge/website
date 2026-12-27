import { pageMetadata } from "@/lib/i18n-server";
import DesignGuide from "./DesignGuide";

export async function generateMetadata() {
  return pageMetadata({ title: "Designsystem", description: "Farben, Schrift und Bausteine der Website von Hallo Inge." });
}

export default function DesignSystemPage() {
  return <DesignGuide />;
}
