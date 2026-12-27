import type { ComponentProps } from "react";
import Link from "../LocaleLink";
import ChevronArrow from "./ChevronArrow";
import styles from "./ChevronLink.module.css";

type ChevronLinkProps = ComponentProps<typeof Link> & { variant?: "button" | "text" };

export default function ChevronLink({ variant = "button", children, className = "", ...props }: ChevronLinkProps) {
  const appearance = variant === "button" ? "button button-dark" : "text-link";
  return (
    <Link {...props} className={`${appearance} ${styles.link} ${className}`.trim()}>
      {children}
      <ChevronArrow variant={variant} />
    </Link>
  );
}
