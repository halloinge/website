import type { ReactNode } from "react";
import ChevronArrow from "./ChevronArrow";
import Link from "../LocaleLink";
import styles from "./LinkCard.module.css";

type LinkCardProps = {
  href: string;
  icon: ReactNode;
  label: string;
  title: string;
  text: string;
  action: string;
  heading?: "h3" | "h4";
};

export default function LinkCard({ href, icon, label, title, text, action, heading: Heading = "h3" }: LinkCardProps) {
  return (
    <Link className={styles.card} href={href} arrow="nested">
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <span className={styles.label}>{label}</span>
      <Heading className={styles.title}>{title}</Heading>
      <p className={styles.description}>{text}</p>
      <span className={styles.action}>{action}<ChevronArrow href={href} /></span>
    </Link>
  );
}
