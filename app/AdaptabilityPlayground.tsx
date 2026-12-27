"use client";
import Image from "next/image";
import "./adaptability-photos.css";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import {
  BluetoothIcon,
  CalendarBlankIcon,
  CloudSunIcon,
  ImagesIcon,
  MusicNotesIcon,
  PersonSimpleWalkIcon,
  PhoneCallIcon,
  RadioIcon,
  SpeakerHighIcon,
  SquaresFourIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react";

const apps = [
  { id: "anrufen", label: "Anna anrufen", icon: PhoneCallIcon },
  { id: "fotos", label: "Fotos", icon: ImagesIcon },
  { id: "radio", label: "Radio", icon: RadioIcon },
  { id: "kalender", label: "Kalender", icon: CalendarBlankIcon },
  { id: "bewegung", label: "Bewegung", icon: PersonSimpleWalkIcon },
  { id: "wetter", label: "Wetter", icon: CloudSunIcon },
  { id: "musik", label: "Musik", icon: MusicNotesIcon },
  { id: "video", label: "Video", icon: VideoCameraIcon },
];

const modes = [
  {
    id: "one-button",
    tab: "Ein Knopf",
    eyebrow: "Eine Aktion",
    title: "Eine einzelne Aktion",
    text: "Wenn mehr nicht gebraucht wird, zeigt Hallo Inge genau eine vertraute Aktion – zum Beispiel Anna anrufen. Diese Aktion kann auch auf einem externen Knopf liegen.",
    appIds: ["anrufen"],
    hardwareAction: "Anna anrufen",
  },
  {
    id: "favorites",
    tab: "Lieblingsdinge",
    eyebrow: "Drei klare Möglichkeiten",
    title: "Drei ausgewählte Funktionen",
    text: "Anrufen, Fotos und Radio stehen groß bereit. Alles andere bleibt verborgen und kann später jederzeit ergänzt werden.",
    appIds: ["anrufen", "fotos", "radio"],
    hardwareAction: "Auswahl öffnen",
  },
  {
    id: "everyday",
    tab: "Mein Alltag",
    eyebrow: "Mehr Unterstützung",
    title: "Der Tag auf einen Blick.",
    text: "Vertraute Funktionen kommen hinzu, ohne dass die Oberfläche unruhig wird. Reihenfolge und Auswahl bleiben persönlich.",
    appIds: ["anrufen", "fotos", "radio", "kalender", "bewegung", "wetter"],
    hardwareAction: "Lautstärke ändern",
  },
  {
    id: "full-tablet",
    tab: "Ganzes Tablet",
    eyebrow: "Alle Funktionen",
    title: "Alle eingerichteten Funktionen",
    text: "Wer sich sicher fühlt, nutzt Hallo Inge mit der ganzen Auswahl – wie ein vollwertiges Tablet, nur weiterhin groß, klar und persönlich sortiert.",
    appIds: apps.map((app) => app.id),
    hardwareAction: "Im Menü navigieren",
  },
];

const examples = [
  { photo: "/videochat/videochat-ein-knopf.webp", alt: "Eine Seniorin startet einen Anruf mit einem externen Knopf.", screenshot: "/screenshots/omat-anrufen.webp", caption: "Einblick in die App: Anrufen" },
  { photo: "/bedienung/lieblingsdinge-radio-v1.webp", alt: "Ein Senior wählt zu Hause einen Radiosender auf seinem Tablet.", screenshot: "/screenshots/omat-radio.webp", caption: "Einblick in die App: Radio" },
  { photo: "/bedienung/mein-alltag-kalender-v1.webp", alt: "Eine Seniorin schaut am Esstisch auf ihre Termine im Kalender von Hallo Inge.", screenshot: "/screenshots/omat-kalender.webp", caption: "Einblick in die App: Kalender" },
  { photo: "/lifestyle/hauptmenue-am-kuechentisch.webp", alt: "Eine Seniorin bedient das Menü von Hallo Inge am Küchentisch.", screenshot: "/screenshots/omat-menue.webp", caption: "Einblick in die App: Hauptmenü" },
];

export default function AdaptabilityPlayground({ compact = false, photoExamples = false }: { compact?: boolean; photoExamples?: boolean }) {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [buttonPressed, setButtonPressed] = useState(false);
  const [volume, setVolume] = useState(55);
  const active = modes[activeIndex];
  const example = examples[activeIndex];
  const visibleApps = apps.filter((app) => active.appIds.includes(app.id));

  const selectMode = (index: number) => {
    setActiveIndex(index);
    setButtonPressed(false);
  };

  return (
    <section
      className={`adaptability-section${photoExamples ? " adaptability-photographic" : ""}`}
      id="anpassung"
      aria-labelledby="adaptability-title"
    >
      <div className="adaptability-heading section-shell">
        <p className="section-label">{t("Bedienungsbeispiele")}</p>
        <div>
          <h2 id="adaptability-title">
            {t("So viel Auswahl, wie gebraucht wird.")}</h2>
          <p>
            {t("Von einem Knopf bis zum ganzen Menü. Probiere die Beispielansichten aus.")}</p>
        </div>
      </div>

      <div className="adaptability-playground">
        <div
          className="adaptability-tabs"
          role="tablist"
          aria-label={t("Umfang der Bedienung auswählen")}
        >
          {modes.map((mode, index) => (
            <button
              aria-controls="adaptability-panel"
              aria-selected={index === activeIndex}
              className={index === activeIndex ? "is-active" : undefined}
              id={`adaptability-tab-${mode.id}`}
              key={mode.id}
              onClick={() => selectMode(index)}
              role="tab"
              type="button"
            >
              <span>{t(String(index + 1).padStart(2, "0"))}</span>
              {t(mode.tab)}
            </button>
          ))}
        </div>

        <div
          aria-labelledby={`adaptability-tab-${active.id}`}
          className="adaptability-panel"
          id="adaptability-panel"
          key={active.id}
          role="tabpanel"
        >
          <div className="adaptability-copy">
            <p>{t(active.eyebrow)}</p>
            <h3>{t(active.title)}</h3>
            <p>{t(active.text)}</p>
            <div className="adaptability-scale" aria-hidden="true">
              <span>{t("Ganz einfach")}</span>
              <div>
                {modes.map((mode, index) => (
                  <i
                    className={index <= activeIndex ? "is-filled" : undefined}
                    key={mode.id}
                  />
                ))}
              </div>
              <span>{t("Alles drin")}</span>
            </div>
          </div>

          {photoExamples ? (
            <div className="adaptability-media">
              <Image className="adaptability-photo" src={example.photo} alt={t(example.alt)} width={1536} height={1024} sizes="(max-width: 900px) 100vw, 60vw" />
              <figure className="adaptability-screen">
                <a href={example.screenshot} target="_blank" rel="noopener noreferrer" aria-label={t("{{caption}} – Screenshot vergrößern", { caption: t(example.caption) })}>
                  <Image src={example.screenshot} alt={t(example.caption)} width={1440} height={900} sizes="(max-width: 600px) 90vw, 360px" />
                </a>
                <figcaption>
                  <span>{t(example.caption)}</span>
                  <a href={example.screenshot} target="_blank" rel="noopener noreferrer">{t("Vergrößern")} ↗</a>
                </figcaption>
              </figure>
            </div>
          ) : <div className={`adaptability-device mode-${active.id}`}>
            <div className="adaptability-device-bar">
              <span>{t("Guten Morgen, Inge")}</span>
              <span>10:32</span>
            </div>
            <div className="adaptability-app-grid">
              {visibleApps.map((app) => {
                const AppIcon = app.icon;

                return (
                  <div className="adaptability-app" key={app.id}>
                    <AppIcon aria-hidden="true" weight="light" />
                    <strong>{t(app.label)}</strong>
                  </div>
                );
              })}
            </div>
            <p className="adaptability-device-note">
              {t(visibleApps.length === 1
                ? t("Mehr muss Inge hier nicht tun.")
                : t("{{count}} vertraute Funktionen. Sonst nichts.", { count: visibleApps.length }))}
            </p>
          </div>}
        </div>

        {!compact && <div className="adaptability-accessories">
          <article className="external-control-card">
            <div className="accessory-heading">
              <p>{t("Optionaler externer Knopf")}</p>
              <h3>{t("Taste und Drehrad. Frei belegt.")}</h3>
            </div>
            <div className="external-control-demo">
              <button
                aria-pressed={buttonPressed}
                className={buttonPressed ? "is-pressed" : undefined}
                onClick={() => setButtonPressed((pressed) => !pressed)}
                type="button"
              >
                <span />
                <strong>{t("Drücken")}</strong>
              </button>
              <label>
                <span>{t("Lautstärke")}{volume}%</span>
                <input
                  aria-label={t("Beispiel-Lautstärke am Drehrad")}
                  max="100"
                  min="0"
                  onChange={(event) => setVolume(Number(event.target.value))}
                  type="range"
                  value={volume}
                />
              </label>
            </div>
            <p className="accessory-status" aria-live="polite">
              {t(buttonPressed
                ? t("Ausgelöst: {{action}}", { action: t(active.hardwareAction) })
                : t("Eingerichtet für: {{action}}", { action: t(active.hardwareAction) }))}
            </p>
            <p>
              {t("Ein einzelner externer Knopf kann eine Lieblingsfunktion starten. Das Drehrad kann zum Beispiel Lautstärke oder Auswahl steuern – bequem in der Companion App konfiguriert.")}</p>
          </article>

          <article className="bluetooth-card">
            <div className="accessory-heading">
              <p>{t("Ton, der gut ankommt")}</p>
              <h3>{t("Bluetooth-Lautsprecher einfach verbinden.")}</h3>
            </div>
            <div className="bluetooth-device">
              <span className="bluetooth-icon-wrap">
                <SpeakerHighIcon aria-hidden="true" weight="light" />
              </span>
              <div>
                <strong>{t("Wohnzimmer-Lautsprecher")}</strong>
                <span>
                  <BluetoothIcon aria-hidden="true" /> {t("Verbunden")}</span>
              </div>
            </div>
            <p>
              {t("Auf unterstützten Geräten lassen sich Lautsprecher suchen, verbinden und auswählen. Die Einrichtung übernehmen Angehörige – komplizierte Systemmenüs bleiben Oma und Opa erspart.")}</p>
            <div className="bluetooth-footnote">
              <SquaresFourIcon aria-hidden="true" weight="light" />
              <span>{t("Alles an einem Ort in der Companion App")}</span>
            </div>
          </article>
        </div>}
      </div>
    </section>
  );
}
