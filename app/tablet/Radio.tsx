import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PlayIcon, StopIcon } from "@phosphor-icons/react";
import { Back, Navigation, type ScreenProps } from "./Controls";
import s from "./Screens.module.css";

const stations = [
  {
    id: "deutschlandfunk", name: "Deutschlandfunk", description: "Nachrichten und Wissen",
    sample: "Das Wetter in Leipzig. Heute gibt es Sonne und Wolken bei 23 Grad. Am Abend ziehen einzelne Schauer auf.",
  },
  {
    id: "deutschlandfunk-kultur", name: "DLF Kultur", description: "Kultur und Musik",
    sample: "Unser Kulturtipp fürs Wochenende. Am Samstag öffnet die Stadtbibliothek ihren Garten für eine Lesung unter freiem Himmel.",
  },
  {
    id: "wdr-2", name: "WDR 2", description: "Musik und Region",
    sample: "Heute geht es an den See. Wir nehmen euch mit auf eine Radtour von der alten Mühle bis zum Bootshaus.",
  },
];

export default function Radio({ onBack }: ScreenProps) {
  const { t, i18n } = useTranslation();
  const [index, setIndex] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [textOnly, setTextOnly] = useState(false);
  const waiting = useRef<AbortController | null>(null);
  const speech = useRef<SpeechSynthesisUtterance | null>(null);

  function stop() {
    waiting.current?.abort();
    if (speech.current) {
      speech.current = null;
      window.speechSynthesis.cancel();
    }
  }

  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return stop;
  }, []);

  function play(position: number) {
    stop();
    setIndex(position);
    setPlaying(false);
    // Read a fictional excerpt using only a voice installed on this device.
    const engine = window.speechSynthesis;
    const voices = engine?.getVoices() ?? [];
    const voice = voices.find(v => v.localService && v.lang.startsWith(i18n.language));
    setTextOnly(!voice);
    if (!voice) {
      // Chrome may deliver the first list asynchronously after the tap.
      if (engine && !voices.length) {
        const pending = new AbortController();
        waiting.current = pending;
        engine.addEventListener("voiceschanged", () => play(position), {
          once: true, signal: pending.signal,
        });
        window.setTimeout(() => pending.abort(), 1500);
      }
      return;
    }
    const excerpt = new SpeechSynthesisUtterance(t(stations[position].sample));
    speech.current = excerpt;
    excerpt.voice = voice;
    excerpt.lang = voice.lang;
    const finish = (event: SpeechSynthesisEvent) => {
      if (speech.current !== excerpt) return;
      speech.current = null;
      setPlaying(false);
      if (event.type === "error") setTextOnly(true);
    };
    excerpt.onend = finish;
    excerpt.onerror = finish;
    setPlaying(true);
    window.speechSynthesis.speak(excerpt);
  }

  if (index === null) return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <strong className={s.heading}>{t("Radiosender auswählen")}</strong>
      <div className={s.cards}>
        {stations.map(({ id, name, description }, i) => (
          <button type="button" key={id} onClick={() => play(i)}>
            <Image src={`/tablet/radio/${id}.svg`} alt="" width={300} height={300} unoptimized />
            {name}
            <small>{t(description)}</small>
          </button>
        ))}
      </div>
      <small>{t("Hörproben mit Beispieltexten")}</small>
    </div>
  );

  const station = stations[index];
  return (
    <div className={s.screen}>
      <Back key="player" onBack={() => { stop(); setIndex(null); }} />
      <strong className={s.heading}>{t("Radio-Vorschau")}</strong>
      <div className={s.broadcast}>
        <Image src={`/tablet/radio/${station.id}.svg`} width={300} height={300} alt="" unoptimized />
        <div>
          <span>{t(station.sample)}</span>
          {textOnly ? <small>{t("Keine lokale Vorlesestimme verfügbar")}</small> :
            <button type="button" onClick={() => {
              if (playing) {
                stop();
                setPlaying(false);
              } else play(index);
            }}>
              {playing ? <StopIcon weight="fill" aria-hidden /> : <PlayIcon weight="fill" aria-hidden />}
              {t(playing ? "Stoppen" : "Anhören")}
            </button>}
        </div>
      </div>
      <Navigation title={station.name} index={index} total={stations.length} onChange={play}
        previous={t("Voriger Sender")} next={t("Nächster Sender")} />
    </div>
  );
}
