"use client";
import Image from "next/image";
import { screenshotPath } from "@/app/screenshots";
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
    title: "Anna anrufen",
    text: "Ein Tipp auf Annas Foto startet den Anruf. Alternativ kannst du dafür einen Knopf neben das Tablet legen.",
    appIds: ["anrufen"],
    hardwareAction: "Anna anrufen",
  },
  {
    id: "favorites",
    tab: "Drei Favoriten",
    title: "Anrufen, Fotos und Radio",
    text: "Diese drei Apps haben jeweils eine große Taste. In der App für Angehörige kannst du später weitere hinzufügen.",
    appIds: ["anrufen", "fotos", "radio"],
    hardwareAction: "Auswahl öffnen",
  },
  {
    id: "everyday",
    tab: "Mein Alltag",
    title: "Wann ist der nächste Termin?",
    text: "Neben den drei Favoriten stehen jetzt auch Kalender, Bewegung und Wetter im Menü.",
    appIds: ["anrufen", "fotos", "radio", "kalender", "bewegung", "wetter"],
    hardwareAction: "Lautstärke ändern",
  },
  {
    id: "full-tablet",
    tab: "Alle Apps",
    title: "Das ganze Menü",
    text: "Auch Musik und Videos sind dabei. Was du häufig nutzt, kannst du im Menü nach vorn holen.",
    appIds: apps.map((app) => app.id),
    hardwareAction: "Im Menü navigieren",
  },
];

const examples = [
  {
    photo: "/videochat/videochat-ein-knopf.webp",
    alt: "Eine Seniorin startet einen Anruf mit einem externen Knopf.",
    screenshot: "/screenshots/omat-anrufen.webp",
    caption: "Einblick in die App: Anrufen",
  },
  {
    photo: "/bedienung/lieblingsdinge-radio-v1.webp",
    alt: "Ein Senior wählt zu Hause einen Radiosender auf seinem Tablet.",
    screenshot: "/screenshots/omat-radio.webp",
    caption: "Einblick in die App: Radio",
  },
  {
    photo: "/bedienung/mein-alltag-kalender-v1.webp",
    alt: "Eine Seniorin schaut am Esstisch auf ihre Termine im Kalender von Hallo Inge.",
    screenshot: "/screenshots/omat-kalender.webp",
    caption: "Einblick in die App: Kalender",
  },
  {
    photo: "/lifestyle/hauptmenue-am-kuechentisch.webp",
    alt: "Eine Seniorin bedient das Menü von Hallo Inge am Küchentisch.",
    screenshot: "/screenshots/omat-menue.webp",
    caption: "Einblick in die App: Hauptmenü",
  },
];

export default function AdaptabilityPlayground({
  compact = false,
  photoExamples = false,
}: {
  compact?: boolean;
  photoExamples?: boolean;
}) {
  const { t, i18n } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [buttonPressed, setButtonPressed] = useState(false);
  const [volume, setVolume] = useState(55);
  const active = modes[activeIndex];
  const example = examples[activeIndex];
  const screenshot = screenshotPath(example.screenshot, i18n.language);
  const visibleApps = apps.filter((app) => active.appIds.includes(app.id));

  const selectMode = (index: number) => {
    setActiveIndex(index);
    setButtonPressed(false);
  };

  return (
    <section
      className={`adaptability-section${photoExamples ? " adaptability-photographic" : ""}`}
      id="anpassung"
      aria-label={t("Bedienungsbeispiele")}
    >
      <div className="adaptability-playground">
        <div className="adaptability-tabs" role="tablist" aria-label={t("Umfang der Bedienung auswählen")}>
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
            <h2>{t(active.title)}</h2>
            <p>{t(active.text)}</p>
          </div>

          {photoExamples ? (
            <div className="adaptability-media">
              <Image
                className="adaptability-photo"
                src={example.photo}
                alt={t(example.alt)}
                width={1536}
                height={1024}
                sizes="(max-width: 900px) 100vw, 60vw"
              />
              {active.id !== "one-button" && (
                <figure className="adaptability-screen">
                  <a
                    href={screenshot}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("{{caption}} – Screenshot vergrößern", { caption: t(example.caption) })}
                  >
                    <Image
                      src={screenshot}
                      alt={t(example.caption)}
                      width={1440}
                      height={900}
                      sizes="(max-width: 600px) 90vw, 360px"
                    />
                  </a>
                  <figcaption>
                    <span>{t(example.caption)}</span>
                    <a href={screenshot} target="_blank" rel="noopener noreferrer">
                      {t("Vergrößern")} ↗
                    </a>
                  </figcaption>
                </figure>
              )}
            </div>
          ) : (
            <div className={`adaptability-device mode-${active.id}`}>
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
                {t(
                  visibleApps.length === 1
                    ? t("Mehr muss Inge hier nicht tun.")
                    : t("{{count}} vertraute Funktionen. Sonst nichts.", { count: visibleApps.length }),
                )}
              </p>
            </div>
          )}
        </div>

        {!compact && (
          <div className="adaptability-accessories">
            <article className="external-control-card">
              <div className="accessory-heading">
                <h3>{t("Knopf und Drehrad")}</h3>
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
                  <span>
                    {t("Lautstärke")} {volume}%
                  </span>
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
                {buttonPressed
                  ? t("Ausgelöst: {{action}}", { action: t(active.hardwareAction) })
                  : t("Eingerichtet für: {{action}}", { action: t(active.hardwareAction) })}
              </p>
              <p>
                {t(
                  "Probiere den Knopf aus und ändere die Lautstärke. Welche Aufgabe der Knopf im Alltag hat, legst du in der App für Angehörige fest.",
                )}
              </p>
            </article>

            <article className="bluetooth-card">
              <div className="accessory-heading">
                <h3>{t("Bluetooth-Lautsprecher")}</h3>
              </div>
              <div className="bluetooth-device">
                <span className="bluetooth-icon-wrap">
                  <SpeakerHighIcon aria-hidden="true" weight="light" />
                </span>
                <div>
                  <strong>{t("Wohnzimmer-Lautsprecher")}</strong>
                  <span>
                    <BluetoothIcon aria-hidden="true" /> {t("Verbunden")}
                  </span>
                </div>
              </div>
              <p>
                {t(
                  "Wenn dein Gerät es unterstützt, kann deine Familie einen Lautsprecher über die App verbinden. Dann hörst du Anrufe und Radio über diesen Lautsprecher.",
                )}
              </p>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
