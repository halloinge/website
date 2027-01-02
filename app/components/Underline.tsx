import type { ReactNode } from "react";
import styles from "./Underline.module.css";

export default function Underline({ children }: { children?: ReactNode }) {
  return (
    <span className={styles.underline}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none">
        <path
          d="M1 7 C52 1 133 0 199 8"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
