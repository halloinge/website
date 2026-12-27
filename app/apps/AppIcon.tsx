import Image from "next/image";
import call from "@/public/menu-icons/call.png";
import music from "@/public/menu-icons/spotify.png";
import type { StoreApp } from "./catalog";
import styles from "./store.module.css";

// Static imports give the revised illustrations content-specific URLs.
export function menuIconSource(id: string) {
  if (id === "call") return call.src;
  if (id === "spotify") return music.src;
  return `/menu-icons/${id}.png`;
}

export default function AppIcon({ app }: { app: StoreApp }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <Image src={menuIconSource(app.id)} width={112} height={112} alt="" />
    </span>
  );
}
