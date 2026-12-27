import { pageMetadata } from "@/lib/i18n-server";
import HomePage from './HomePage';
export async function generateMetadata() {
  return pageMetadata({});
}
export default function Home() { return <HomePage />; }
