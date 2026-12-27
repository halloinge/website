"use client";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { useRef, useState } from "react";
import { showcaseApps, type ShowcaseApp } from "./showcaseApps";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d={direction === "left" ? "m15 18-6-6 6-6" : "m9 6 6 6-6 6"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function AppShowcaseCarousel({ appIds, compactTitles = false }: { appIds?: string[]; compactTitles?: boolean } = {}) {
  const selectedApps = appIds?.flatMap(id => showcaseApps.filter(app => app.id === id));
  const apps = selectedApps?.length ? selectedApps : showcaseApps;
  const { t } = useTranslation();
  const [screens, setScreens] = useState([{ index: 0, revision: 0 }]);
  const currentScreen = screens[screens.length - 1];
  const activeIndex = currentScreen.index;
  const requestedIndex = useRef(0);

  const appName = (app: ShowcaseApp) => compactTitles ? app.shortName ?? app.name : app.name;
  const tabletSizes = compactTitles
    ? "(max-width: 600px) 98vw, (max-width: 900px) 72vw, (max-width: 1632px) 60vw, 960px"
    : "(max-width: 600px) 90vw, (max-width: 900px) 62vw, 50vw";

  const select = async (index: number) => {
    const next = (index + apps.length) % apps.length;
    requestedIndex.current = next;

    // Keep both current screens visible until their replacements can be painted.
    const app = apps[next];
    await Promise.allSettled([app.tabletImage, app.companionImage].map(src => {
      const image = new window.Image();
      image.src = src;
      return image.decode();
    }));
    if (requestedIndex.current !== next) return;
    setScreens(layers => {
      const current = layers[layers.length - 1];
      if (current.index === next) return layers;
      return [...layers, { index: next, revision: current.revision + 1 }];
    });
  };

  function textLayers(value: (app: ShowcaseApp) => string) {
    return apps.map((app, index) => (
      <span className="app-carousel-layer" aria-hidden={index !== activeIndex} key={app.id}>
        {t(value(app))}
      </span>
    ));
  }

  function screenImages(device: "tablet" | "companion") {
    return screens.map(({ index, revision }) => (
      <Image
        key={revision}
        className={revision > 0 ? "app-carousel-screen-enter" : undefined}
        aria-hidden={revision !== currentScreen.revision}
        alt={t(apps[index][`${device}Alt`])}
        fill
        loading={revision === 0 ? "lazy" : "eager"}
        onAnimationEnd={device === "tablet" ? () => {
          // A fully opaque screen now covers every older layer, even after rapid clicks.
          setScreens(layers => layers.filter(layer => layer.revision >= revision));
        } : undefined}
        sizes={device === "tablet" ? tabletSizes : "(max-width: 720px) 48vw, 220px"}
        src={apps[index][`${device}Image`]}
        unoptimized
      />
    ));
  }

  return (
    <div className="app-carousel" aria-roledescription={t("Karussell")}>
      <div className="app-carousel-tabs" aria-label={t("Anwendung auswählen")}>
        {apps.map((app, index) => (
          <button
            aria-current={index === activeIndex ? "true" : undefined}
            className={index === activeIndex ? "is-active" : undefined}
            key={app.id}
            onClick={() => select(index)}
            type="button"
          >
            {t(appName(app))}
          </button>
        ))}
      </div>

      <article className="app-carousel-slide">
        <div className="app-carousel-copy">
          {!compactTitles && <p className="app-carousel-eyebrow app-carousel-text">{textLayers(app => app.eyebrow)}</p>}
          <h3 className="app-carousel-text" aria-live="polite" aria-atomic="true">{textLayers(app => compactTitles ? appName(app) : app.title)}</h3>
          <p className="app-carousel-summary app-carousel-text">{textLayers(app => app.summary)}</p>

          <div className="app-carousel-perspectives">
            <div>
              <span>{t("Vor Ort auf dem Tablet mit Hallo Inge")}</span>
              <p className="app-carousel-text">{textLayers(app => app.tabletText)}</p>
            </div>
            <div>
              <span>{t("Aus der Ferne in der Companion App")}</span>
              <p className="app-carousel-text">{textLayers(app => app.companionText)}</p>
            </div>
          </div>

          <div className="app-carousel-controls">
            <button
              aria-label={t("Vorherige Anwendung")}
              onClick={() => select(requestedIndex.current - 1)}
              type="button"
            >
              <Arrow direction="left" />
            </button>
            <span aria-label={t("Anwendung {{index}} von {{total}}", { index: activeIndex + 1, total: apps.length })}>
              {t(String(activeIndex + 1).padStart(2, "0"))} / {t(String(apps.length).padStart(2, "0"))}
            </span>
            <button
              aria-label={t("Nächste Anwendung")}
              onClick={() => select(requestedIndex.current + 1)}
              type="button"
            >
              <Arrow direction="right" />
            </button>
          </div>
        </div>

        <div className="app-carousel-devices">
          <div className="showcase-location showcase-location-tablet">
            <div className="showcase-location-heading">
              <span>{t("Vor Ort")}</span>
              <strong>{t("Bei deiner Oma")}</strong>
            </div>
            <figure className="showcase-tablet">
              <Image className="showcase-tablet-frame" src="/devices/omat-tablet-nah.webp"
                alt="" width={1412} height={901}
                sizes={tabletSizes} />
              <div className="showcase-tablet-screen">
                {screenImages("tablet")}
              </div>
              <figcaption>{t("Tablet mit Hallo Inge")}</figcaption>
            </figure>
          </div>

          <div className="showcase-remote-connection">
            <span>{t("Aus der Ferne steuern")}</span>
            <svg aria-hidden="true" viewBox="0 0 100 20">
              <circle cx="96" cy="10" r="3" />
              <path d="M92 10H8m0 0 9-7M8 10l9 7" />
            </svg>
          </div>

          <div className="showcase-location showcase-location-companion">
            <div className="showcase-location-heading">
              <span>{t("Von überall")}</span>
              <strong>{t("Bei den Angehörigen")}</strong>
            </div>
            <figure className="showcase-phone">
              <Image
                alt=""
                className="showcase-phone-frame"
                height={1847}
                sizes="(max-width: 720px) 56vw, 225px"
                src="/devices/companion-smartphone.webp"
                width={851}
              />
              <div className="showcase-phone-screen">
                {screenImages("companion")}
              </div>
              <figcaption>{t("Companion App")}</figcaption>
            </figure>
          </div>
        </div>
      </article>
    </div>
  );
}
