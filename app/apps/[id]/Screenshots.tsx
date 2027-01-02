"use client";

import Image from "next/image";
import DeviceFrame from "@/app/components/DeviceFrame";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { MagnifyingGlassPlusIcon, XIcon } from "@phosphor-icons/react";
import styles from "./detail.module.css";

type Screenshot = { src: string; alt: string; width: number; height: number };

export default function Screenshots({ name, tablet, phone, framed = false, zoomLabels }: {
  framed?: boolean;
  zoomLabels?: { tablet: string; phone: string };
  name: string;
  tablet: Screenshot;
  phone: Screenshot;
}) {
  const { t, i18n } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const images = { tablet, phone };
  const [selected, setSelected] = useState<keyof typeof images | null>(null);
  const title = t("Screenshots von {{name}}", { name });

  return (
    <figure className={styles.preview} aria-label={title}>
      {(["tablet", "phone"] as const).map(device => (
        <button
          key={device}
          type="button"
          aria-haspopup="dialog"
          aria-label={[
            zoomLabels?.[device],
            t(device === "tablet" ? "Tabletansicht vergrößern" : "Handyansicht vergrößern"),
          ].filter(Boolean).join(" – ")}
          onClick={() => {
            setSelected(device);
            dialog.current?.showModal();
          }}
        >
          {framed ? (
            <DeviceFrame
              device={device}
              sizes={device === "tablet" ? "(max-width: 900px) 70vw, 590px" : "(max-width: 900px) 22vw, 180px"}
            >
              <Image src={images[device].src} alt={images[device].alt} fill unoptimized />
            </DeviceFrame>
          ) : (
            <Image {...images[device]} alt={images[device].alt} unoptimized />
          )}
          <span className={styles.zoomLabel}>
            <MagnifyingGlassPlusIcon size={18} aria-hidden="true" />
            {zoomLabels?.[device] ?? t(device === "tablet" ? "Tablet" : "Handy")}
          </span>
        </button>
      ))}
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={title}
        onClose={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <strong>{name} · {t(selected === "tablet" ? "Auf dem Tablet" : "Auf dem Handy")}</strong>
          <button type="button" aria-label={t("Vorschau schließen")} onClick={() => dialog.current?.close()}>
            <XIcon size={26} aria-hidden="true" />
          </button>
        </div>
        {selected && <Image {...images[selected]} alt={images[selected].alt} unoptimized />}
      </dialog>
      {i18n.language === "en" && (
        <figcaption>{t("Die Vorschauen sind übersetzt. Einige Bereiche der Apps sind derzeit nur auf Deutsch verfügbar.")}</figcaption>
      )}
    </figure>
  );
}
