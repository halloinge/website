"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { CaretDownIcon, PrinterIcon } from "@phosphor-icons/react";
import styles from "./roadmap.module.css";

type Group = {
  id: string;
  title: string;
  preparation: string;
  tasks: { id: string; title: string; detail: string; result: string }[];
};

// Store only checked task IDs, independently of the public verification status.
const storageKey = "halloinge.roadmap.checks.2026-12-27";
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(storageKey, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(storageKey, notify);
  };
}
function getSaved() {
  try { return localStorage.getItem(storageKey) ?? ""; }
  catch { return ""; }
}

export default function PracticeChecklist({ groups }: { groups: Group[] }) {
  const { t } = useTranslation();
  const saved = useSyncExternalStore(subscribe, getSaved, () => "");
  const [temporary, setTemporary] = useState<string>();
  const tasks = groups.flatMap(group => group.tasks);
  const selected = (temporary ?? saved).split(",");
  const done = new Set(tasks.filter(task => selected.includes(task.id)).map(task => task.id));

  function toggle(id: string) {
    if (done.has(id)) done.delete(id);
    else done.add(id);
    const value = Array.from(done).join(",");
    try {
      localStorage.setItem(storageKey, value);
      setTemporary(undefined);
      window.dispatchEvent(new Event(storageKey));
    } catch { setTemporary(value); }
  }

  return (
    <div className={styles.practice}>
      <div className={styles.tools}>
        <div>
          <strong aria-live="polite">{t("{{done}} von {{total}} selbst geprüft", { done: done.size, total: tasks.length })}</strong>
          <progress value={done.size} max={tasks.length} aria-label={t("Dein Fortschritt")} />
        </div>
        <button type="button" onClick={() => window.print()}><PrinterIcon size={20} aria-hidden />{t("Liste drucken")}</button>
      </div>
      {temporary !== undefined && <p role="status">{t("Deine Häkchen können in diesem Browser gerade nicht gespeichert werden.")}</p>}
      <p className={styles.printHint}>{t("Nur mit Testdaten prüfen. Notiere bei Fehlern Gerät, App-Version und den beobachteten Ablauf.")}</p>
      {groups.map((group, index) => (
        <section key={group.id} id={group.id} aria-labelledby={group.id + "-title"}>
          <h3 id={group.id + "-title"}><span>{index + 1}</span>{t(group.title)}</h3>
          <p>{t(group.preparation)}</p>
          <ul>
            {group.tasks.map(task => (
              <li key={task.id} id={task.id}>
                <label>
                  <input type="checkbox" checked={done.has(task.id)} onChange={() => toggle(task.id)} aria-describedby={task.id + "-task"} />
                  {t(task.title)}
                </label>
                <p id={task.id + "-task"}>{t(task.detail)}</p>
                <details>
                  <summary>{t("Lokal geprüft")} <CaretDownIcon className={styles.caret} size={16} aria-hidden /></summary>
                  <p>{t(task.result)}</p>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
