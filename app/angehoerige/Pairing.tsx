"use client";

import ExternalLink from "@/app/components/ExternalLink";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AndroidLogoIcon, UsbIcon } from "@phosphor-icons/react";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import styles from "./family.module.css";

const options = [
  {
    label: "Android-Tablet",
    icon: AndroidLogoIcon,
    steps: [
      "Wähle am Tablet „Mit dem Handy“ oder „Handy verbinden“.",
      "Scanne den QR-Code mit der Handykamera und öffne den Link.",
      "Vergleiche die Zahlen auf beiden Geräten. Stimmen sie überein, tippe am Tablet auf „Ja, verbinden“.",
    ],
    guide: "/hilfe/family-setup#connect-your-phone",
    url: "https://web.halloinge.com/android/",
  },
  {
    label: "Dell mit USB-Stick",
    icon: UsbIcon,
    steps: [
      "Öffne am Tablet „Einstellungen → Fernzugriff“. Wähle das Heimnetz oder richte den Zugriff von unterwegs ein.",
      "Scanne den QR-Code auf dem Tablet mit deinem Handy.",
      "Wenn beide Zahlen übereinstimmen, bestätige am Tablet. Melde dich anschließend am Handy an.",
    ],
    guide: "/installation#companion",
    url: "https://web.halloinge.com/",
  },
];

export default function Pairing({ first = false }: { first?: boolean }) {
  const { t } = useTranslation();
  const Heading = first ? "h2" : "h3";
  const [selected, setSelected] = useState(options[0]);
  return (
    <div className={styles.guide}>
      <Heading id="device-question" className={styles.guideTitle}>{t("Welches Tablet nutzt ihr?")}</Heading>
      <div role="group" aria-labelledby="device-question" className={styles.devices}>
        {options.map(option => (
          <button type="button" key={option.label} onClick={() => setSelected(option)} aria-pressed={option === selected}>
            <option.icon aria-hidden size={23} /> {t(option.label)}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <ol>{selected.steps.map(step => <li key={step}>{t(step)}</li>)}</ol>
        <Link href={selected.guide} className={site.textLink}>
          {t("Zur ausführlichen Anleitung")} <ChevronArrow />
        </Link>
        <div className={styles.access}>
          <strong>{t("Bereits verbunden?")}</strong>
          <ExternalLink href={selected.url} className={site.primary}>
            {t("App für Angehörige öffnen")}
          </ExternalLink>
        </div>
      </div>
      <p>{t("Bei einem eigenen Server öffnest du die gespeicherte Adresse.")}</p>
    </div>
  );
}
