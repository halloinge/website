import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowCounterClockwiseIcon, CheckIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Back, type ScreenProps } from "./Controls";
import s from "./Screens.module.css";

const exercises = [
  ["star-reach", "Sterne sammeln"],
  ["wing-lift", "Flügel heben"],
  ["chair-march", "Sitzender Marsch"],
];

export function Movement({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const [exercise, setExercise] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  if (exercise === null) return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <strong className={s.heading}>{t("Worauf haben Sie Lust?")}</strong>
      <div className={s.cards}>
        {exercises.map(([src, title], index) => (
          <button type="button" className={s.exercise} key={src} onClick={() => setExercise(index)}>
            <Image src={`/tablet/${src}.webp`} width={400} height={400} alt="" unoptimized />
            {t(title)}
            <small><PlayIcon weight="fill" aria-hidden />{t("Ansehen")}</small>
          </button>
        ))}
      </div>
    </div>
  );

  const [src, title] = exercises[exercise];
  return (
    <div className={s.video}>
      <Back onBack={() => setExercise(null)} />
      <video ref={video} src={`/tablet/${src}.mp4`} poster={`/tablet/${src}.webp`} muted playsInline autoPlay loop
        aria-label={t(title)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={() => playing ? video.current?.pause() : video.current?.play()}>
        {playing ? <PauseIcon aria-hidden weight="fill" /> : <PlayIcon aria-hidden weight="fill" />}
        {t(playing ? "Pause" : "Abspielen")}
      </button>
    </div>
  );
}

const bars = [
  ["C", 0], ["D", 2], ["E", 4], ["F", 5], ["G", 7], ["A", 9], ["H", 11], ["C", 12],
] as const;

export function Music({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => () => { void audio.current?.close(); }, []);

  function strike(semitones: number) {
    const context = audio.current ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;
    const frequency = 440 * 2 ** ((semitones - 9) / 12);
    for (const harmonic of [1, 3]) {
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.value = frequency * harmonic;
      gain.gain.setValueAtTime(0.13 / harmonic, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4 / harmonic);
      tone.connect(gain).connect(context.destination);
      tone.start();
      tone.stop(now + 1.4);
    }
  }

  return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <strong className={s.heading}>{t("Glockenspiel")}</strong>
      <div className={s.bars}>
        {bars.map(([note, semitones]) => (
          <button type="button" key={semitones} style={{ height: `${100 - semitones * 3}%` }}
            aria-label={`${note === "H" ? t("H") : note} ${semitones === 12 ? 5 : 4}`}
            onPointerDown={event => {
              if (event.button === 0) strike(semitones);
            }}
            onClick={event => { if (!event.detail) strike(semitones); }}>
            {note === "H" ? t("H") : note}
          </button>
        ))}
      </div>
    </div>
  );
}

const palette = [
  ["Rot", "#ec5161"], ["Orange", "#ff9141"], ["Gelb", "#ffcf3d"], ["Grün", "#48ad6b"],
  ["Blau", "#508de8"], ["Lila", "#936eda"], ["Rosa", "#f384b2"], ["Weiß", "#ffffff"],
];
const shapes = [
  { label: "Sonne", path: "M320 16a22 22 0 1 1 0 44a22 22 0 1 1 0-44", color: 2 },
  { label: "Stiel", path: "M169 120h22v107h-22Z", color: 3 },
  { label: "Linkes Blatt", path: "M169 206Q110 218 96 167Q156 155 169 206Z", color: 3 },
  { label: "Rechtes Blatt", path: "M191 212Q258 216 264 174Q210 160 191 212Z", color: 7 },
  { label: "Blumentopf", path: "M122 219h116l-16 51h-84Z", color: 4 },
  ...[0, 6, 7, 6, 0, 7].map((color, i) => ({
    label: "Blütenblatt", path: "M180 99C126 59 162 13 180 10C198 13 234 59 180 99Z",
    transform: `rotate(${i * 60} 180 99)`, color,
  })),
  { label: "Blütenmitte", path: "M180 70a29 29 0 1 1 0 58a29 29 0 1 1 0-58", color: 2 },
];

export function Painting({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const [color, setColor] = useState(5);
  const [history, setHistory] = useState([shapes.map(shape => shape.color)]);
  const picture = history[history.length - 1];

  function paint(index: number) {
    if (picture[index] === color) return;
    const next = [...picture];
    next[index] = color;
    setHistory([...history.slice(-50), next]);
  }

  return (
    <div className={s.paint}>
      <Back onBack={onBack} />
      <div className={s.palette} role="group" aria-label={t("Farbe auswählen")}>
        {palette.map(([name, value], i) => (
          <button type="button" key={name} style={{ backgroundColor: value }} aria-pressed={i === color}
            aria-label={t(name)} onClick={() => setColor(i)}>
            {color === i && <CheckIcon weight="bold" aria-hidden />}
          </button>
        ))}
      </div>
      <button type="button" disabled={history.length === 1} onClick={() => setHistory(history.slice(0, -1))}>
        <ArrowCounterClockwiseIcon aria-hidden />{t("Rückgängig")}
      </button>
      <svg viewBox="0 0 360 285" role="group" aria-label={t("Blume ausmalen")} stroke="#243449" strokeWidth="3" strokeLinejoin="round">
        {shapes.map((shape, i) => (
          <path key={i} d={shape.path} transform={"transform" in shape ? shape.transform : undefined}
            role="button" tabIndex={0} fill={palette[picture[i]][1]}
            aria-label={`${t(shape.label)}${shape.label === "Blütenblatt" ? " " + (i - 4) : ""}, ${t(palette[picture[i]][0])}`}
            onClick={() => paint(i)} onKeyDown={event => {
              if (event.key === " " || event.key === "Enter") {
                event.preventDefault();
                paint(i);
              }
            }} />
        ))}
      </svg>
    </div>
  );
}
