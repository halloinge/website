"use client";

import { CardsIcon, DeviceTabletIcon, HandTapIcon, LampPendantIcon, MicrophoneIcon, PhoneDisconnectIcon, PhoneIcon, PottedPlantIcon, TelevisionIcon, UserSquareIcon, VinylRecordIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { initialRoom, matchesCommand, updateRoom } from "./livingRoomState";
import styles from "./LivingRoom.module.css";

const controls = [
  ["touch", "Touch", HandTapIcon],
  ["voice", "Sprache", MicrophoneIcon],
  ["dial", "Drehregler", VinylRecordIcon],
  ["photo", "Fototaste", UserSquareIcon],
  ["card", "NFC-Karte", CardsIcon],
] as const;
function FamilyPhoto({ small = false }: { small?: boolean }) {
  return (
    <span className={styles.photo} aria-hidden>
      <Image src="/videochat/videochat-tablet-nahaufnahme.webp" alt="" fill sizes={small ? "180px" : "(max-width: 800px) 170vw, 1100px"} />
    </span>
  );
}

type Recognition = {
  lang: string;
  processLocally?: boolean;
  start(): void;
  abort(): void;
  onresult: (event: { results: { transcript: string }[][] }) => void;
  onend: () => void;
  onerror: () => void;
};

function VoiceControl({ start }: { start: () => void }) {
  const { t, i18n } = useTranslation();
  const recognition = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => () => {
    const current = recognition.current;
    recognition.current = null;
    current?.abort();
  }, []);

  function listen() {
    // Never use a cloud-based speech service for the practice call.
    const browser = window as Window & { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Speech = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    try {
      const session = Speech && new Speech();
      if (!session || !("processLocally" in session)) return setError(true);
      session.processLocally = true;
      session.lang = i18n.language === "de" ? "de-DE" : "en-US";
      recognition.current = session;
      setListening(true);
      setError(false);
      session.onend = session.onerror = () => {
        if (recognition.current !== session) return;
        recognition.current = null;
        setListening(false);
        setError(true);
      };
      session.onresult = ({ results }) => {
        if (recognition.current === session && matchesCommand(results[0]?.[0]?.transcript ?? "")) start();
      };
      session.start();
    } catch {
      recognition.current = null;
      setListening(false);
      setError(true);
    }
  }

  return <>
    <p role="status">{t(error ? "Das hat nicht geklappt. Probiere den Beispielbefehl aus." : "Sag „Anna anrufen“ oder tippe auf den Beispielbefehl.")}</p>
    <button type="button" disabled={listening} onClick={listen}><MicrophoneIcon aria-hidden />{t(listening ? "Ich höre zu …" : "Lokal zuhören")}</button>
    <button type="button" onClick={start}>{t("„Anna anrufen“")}</button>
  </>;
}

export default function LivingRoom({ tvStart }: { tvStart: boolean }) {
  const { t } = useTranslation();
  const [{ device, control, calling, dialSelected }, dispatch] = useReducer(updateRoom, tvStart ? initialRoom : { ...initialRoom, device: "tablet", control: "touch" });
  const tv = device === "tv";
  const start = () => dispatch({ type: "start", control });
  const end = () => dispatch({ type: "end" });
  const programme = tv ? "Im Fernsehen läuft „Am See“." : "Das Tablet zeigt das Fotoalbum.";
  const status = calling ? "Probeanruf mit Anna" : programme;

  return (
    <section id="wohnzimmer" aria-labelledby="room-title" className={styles.demo}>
      <p className="section-label">{t("Interaktive Wohnzimmer-Demo")}</p>
      <h2 id="room-title">{t("Wie möchtest du Anna anrufen?")}</h2>
      <p className={styles.intro}>{t("Probiere fünf Wege vom Sofa aus. Der Anruf ist simuliert. Niemand wird kontaktiert.")}</p>
      <div className={styles.layout}>
        <div className={styles.scene}>
          <div className={styles.devices} role="group" aria-label={t("Gerät auswählen")}>
            <button type="button" aria-pressed={tv} onClick={() => dispatch({ type: "device", device: "tv" })}><TelevisionIcon aria-hidden />{t("Am Fernseher")}</button>
            <button type="button" aria-pressed={!tv} onClick={() => dispatch({ type: "device", device: "tablet" })}><DeviceTabletIcon aria-hidden />{t("Am Tablet")}</button>
          </div>
          <div className={styles.room}>
            <LampPendantIcon className={styles.lamp} weight="duotone" aria-hidden />
            <PottedPlantIcon className={styles.plant} weight="duotone" aria-hidden />
            <div className={tv ? styles.tv : styles.tablet}>
              {calling ? <FamilyPhoto /> : (
                <Image
                  src={tv ? "/editorial/omat-see-illustration.webp" : "/lifestyle/omat-hero-familienfoto.webp"}
                  alt="" fill sizes="(max-width: 800px) 85vw, 520px"
                />
              )}
              <span role="status">{t(status)}</span>
              {control === "touch" && (
                <button type="button" onClick={calling ? end : start}>
                  {calling ? <PhoneDisconnectIcon aria-hidden /> : <PhoneIcon aria-hidden />}
                  {t(calling ? "Auflegen" : "Anna anrufen")}
                </button>
              )}
            </div>
          </div>
        </div>
        <div>
          <div className={styles.options} role="group" aria-label={t("Bedienweg auswählen")}>
            {controls.map(([id, label, Icon]) => (
              <button type="button" key={id} disabled={calling} aria-pressed={control === id} onClick={() => dispatch({ type: "control", control: id })}>
                <Icon aria-hidden />{t(label)}
              </button>
            ))}
          </div>
          <div className={styles.action}>
            {control === "card" ? (
              <>
                <p>{t(calling ? "Nimm die Karte vom Leser, um zurückzukehren." : "Lege Annas Karte auf den Leser.")}</p>
                <button type="button" onClick={calling ? end : start}>
                  <span className={styles.reader} data-placed={calling} aria-hidden><FamilyPhoto small /></span>
                  {t(calling ? "Karte abnehmen" : "Karte auflegen")}
                </button>
              </>
            ) : control === "touch" ? <p>{t(calling ? "Tippe im Bild auf „Auflegen“." : "Tippe im Bild auf „Anna anrufen“.")}</p>
              : calling ? <button type="button" onClick={end}><PhoneDisconnectIcon aria-hidden />{t("Auflegen")}</button>
              : control === "voice" ? <VoiceControl start={start} />
              : control === "photo" ? <button type="button" onClick={start}><FamilyPhoto small />{t("Anna anrufen")}</button>
              : <>
                <p role="status">{t(dialSelected ? "Anna ist ausgewählt. Drücke auf den Regler." : "Drehe den Regler, um Anna auszuwählen.")}</p>
                <button type="button" onClick={() => dispatch({ type: "turn" })}><VinylRecordIcon aria-hidden weight="duotone" />{t("Drehen")}</button>
                <button type="button" onClick={start} disabled={!dialSelected}>{t("Drücken")}</button>
              </>}
          </div>
        </div>
      </div>
    </section>
  );
}
