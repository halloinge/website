import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import styles from "./Screens.module.css";

export type ScreenProps = { onBack: () => void };

export function Back({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    button.current?.focus({ preventScroll: true });
  }, []);

  return (
    <button className={styles.back} type="button" ref={button} onClick={onBack}>
      <CaretLeftIcon aria-hidden weight="bold" />{t("Zurück")}
    </button>
  );
}

export function Navigation({ index, total, title, onChange, previous, next }: {
  index: number;
  total: number;
  title: string;
  onChange: (index: number) => void;
  previous?: string;
  next?: string;
}) {
  const { t } = useTranslation();
  return (
    <div className={styles.navigation}>
      <button type="button" onClick={() => onChange((index + total - 1) % total)}>
        <CaretLeftIcon aria-hidden weight="bold" />{previous ?? t("Vorher")}
      </button>
      <span aria-live="polite">
        {title}
        <small>{t("{{position}} von {{total}}", { position: index + 1, total })}</small>
      </span>
      <button type="button" onClick={() => onChange((index + 1) % total)}>
        {next ?? t("Weiter")}<CaretRightIcon aria-hidden weight="bold" />
      </button>
    </div>
  );
}
