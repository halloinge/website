"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowCounterClockwiseIcon, ArrowRightIcon, PlusIcon } from "@phosphor-icons/react";
import site from "../../Site.module.css";
import styles from "./detail.module.css";

const groceries = ["Milch", "Brot", "Äpfel"];
const questions = [
  "Was gehört für dich zu einem schönen Urlaub?",
  "Welche Blumen oder Kräuter magst du besonders?",
  "Was hast du früher am liebsten zusammen mit anderen gekocht?",
];

export default function Demo({ id }: { id: string }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  return (
    <section className={styles.demo}>
      <h2>{t("Ausprobieren")}</h2>
      <p>{t("Diese Vorschau speichert keine Änderungen.")}</p>
      {id === "shopping-list" && (
        <fieldset>
          <legend>{t("In der Companion App abhaken")}</legend>
          {groceries.map(item => (
            <label key={item}><input type="checkbox" /><span>{t(item)}</span></label>
          ))}
        </fieldset>
      )}
      {id === "story-cards" && (
        <>
          <p className={styles.question} aria-live="polite">{t(questions[index])}</p>
          <button type="button" className={site.primary} onClick={() => setIndex((index + 1) % questions.length)}>
            {t("Nächste Karte")} <ArrowRightIcon aria-hidden="true" />
          </button>
        </>
      )}
      {id === "water" && (
        <>
          <output>{t(index === 1 ? "1 Glas" : "{{total}} Gläser", { total: index })}</output>
          <button type="button" className={site.primary} onClick={() => setIndex(index + 1)}>
            <PlusIcon aria-hidden="true" /> {t("Ein Glas hinzufügen")}
          </button>
          <button type="button" className={site.textLink} onClick={() => setIndex(0)}>
            <ArrowCounterClockwiseIcon aria-hidden="true" /> {t("Zurücksetzen")}
          </button>
        </>
      )}
    </section>
  );
}
