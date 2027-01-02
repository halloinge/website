import { localizedHref, opensInNewTab } from "@/lib/i18n-routing";
import { ExternalLinkIcon } from "./ExternalLink";
import styles from "./ChevronArrow.module.css";

type ChevronArrowProps = { variant?: "button" | "text"; href?: string };

/** The enclosing link or button triggers the animation, even on a whole card. */
export default function ChevronArrow({ variant = "text", href }: ChevronArrowProps) {
  if (href && opensInNewTab(localizedHref(href, "en"))) return <ExternalLinkIcon />;
  return (
    <svg
      className={styles.arrow}
      aria-hidden="true"
      viewBox="0 0 10 10"
      width="0.8em"
      height="0.8em"
      fill="none"
      stroke="currentColor"
      strokeWidth={variant === "button" ? 2 : 1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className={styles.line} d="M0 5h7" />
      <path className={styles.tip} d="M1 1l4 4-4 4" />
    </svg>
  );
}
