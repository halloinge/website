import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CaretLeftIcon, CaretRightIcon, MapPinIcon, PhoneDisconnectIcon, VideoCameraIcon,
} from "@phosphor-icons/react";
import { Back, Navigation, type ScreenProps } from "./Controls";
import s from "./Screens.module.css";

const contacts = ["Anna", "Thomas", "Ingrid"];
const portrait = (name: string) => "/tablet/" + name.toLowerCase() + ".webp";

export function Calls({ onBack, direct, onHangUp }: ScreenProps & {
  direct: boolean;
  onHangUp: () => void;
}) {
  const { t } = useTranslation();
  const [person, setPerson] = useState(direct ? contacts[0] : "");
  const hangUp = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    hangUp.current?.focus({ preventScroll: true });
  }, [person]);

  if (person) return (
    <div className={s.call}>
      <Image src={portrait(person)} width={860} height={860} alt="" unoptimized />
      <div role="status">{t("Beispielanruf")}<strong>{person}</strong></div>
      <button type="button" onClick={onHangUp} ref={hangUp}>
        <PhoneDisconnectIcon weight="fill" aria-hidden />{t("Auflegen")}
      </button>
    </div>
  );

  return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <strong className={s.heading}>{t("Wen möchten Sie anrufen?")}</strong>
      <div className={s.cards}>
        {contacts.map(name => (
          <button type="button" key={name} onClick={() => setPerson(name)}>
            <Image src={portrait(name)} width={860} height={860} alt="" unoptimized />
            {name}
            <small><VideoCameraIcon aria-hidden />{t("Videoanruf")}</small>
          </button>
        ))}
      </div>
      <small>{t("Beispielanruf ohne Kamera und Mikrofon")}</small>
    </div>
  );
}

const photos = [
  ["bergsee", "Unser Ausflug zum See"],
  ["katze", "Kater Felix"],
  ["blumengarten", "Im Garten"],
];

export function Photos({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const [src, title] = photos[index];
  return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <div className={s.photo}>
        <Image src={`/tablet/${src}.webp`} fill alt={t(title)} unoptimized />
      </div>
      <Navigation title={t(title)} index={index} total={photos.length} onChange={setIndex}
        previous={t("Voriges Foto")} next={t("Nächstes Foto")} />
    </div>
  );
}

const days = [
  { date: "Donnerstag, 17. Juni", events: [
    { time: "09:30", title: "Wochenmarkt", place: "Marktplatz" },
    { time: "16:00", title: "Besuch von Ingrid", place: "Im Garten" },
  ] },
  { date: "Freitag, 18. Juni", events: [
    { time: "11:00", title: "Spaziergang", place: "Stadtpark" },
    { time: "15:30", title: "Kaffee mit Anna", place: "Auf der Terrasse" },
    { time: "18:00", title: "Familienanruf", place: "Wohnzimmer" },
  ] },
  { date: "Samstag, 19. Juni", events: [
    { time: "10:00", title: "Frühstück mit Thomas", place: "Café am Park" },
    { time: "14:00", title: "Ausflug zum See", place: "Am Bootshaus" },
  ] },
];

export function Calendar({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const [day, setDay] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const { date, events } = days[day];

  if (selected !== null) {
    const event = events[selected];
    return (
      <div className={s.detail}>
        <Back onBack={() => setSelected(null)} />
        {t(date)}
        <strong>{event.time} · {t(event.title)}</strong>
        <span><MapPinIcon aria-hidden />{t(event.place)}</span>
      </div>
    );
  }
  return (
    <div className={s.screen}>
      <Back onBack={onBack} />
      <strong className={s.heading} aria-live="polite">{t(date)}</strong>
      <div className={s.agenda}>
        {events.map(({ time, title, place }, i) => (
          <button key={title} type="button" onClick={() => setSelected(i)}>
            <time>{time}</time>
            <span>{t(title)}<small><MapPinIcon aria-hidden />{t(place)}</small></span>
            <span>{t("Ansehen")}</span>
          </button>
        ))}
      </div>
      <div className={s.navigation}>
        <button type="button" onClick={() => setDay(day - 1)} disabled={day === 0}>
          <CaretLeftIcon aria-hidden />{t("Vortag")}
        </button>
        <button type="button" onClick={() => setDay(day + 1)} disabled={day === days.length - 1}>
          {t("Nächster Tag")}<CaretRightIcon aria-hidden />
        </button>
      </div>
    </div>
  );
}

const weather = [
  { time: "Jetzt", temp: 23, image: "partly-cloudy-day", label: "Leicht bewölkt" },
  { time: "Heute Abend", temp: 17, image: "rain", label: "Regenschauer" },
  { time: "Morgen", temp: 25, image: "clear-day", label: "Sonnig" },
];

export function Weather({ onBack }: ScreenProps) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const { time, temp, image, label } = weather[index];
  return (
    <div className={`${s.screen} ${s.weather}`}>
      <Back onBack={onBack} />
      <strong className={s.heading}><MapPinIcon aria-hidden />Leipzig</strong>
      <div className={s.forecast} aria-live="polite">
        <Image src={`/tablet/${image}.webp`} width={480} height={480} alt="" unoptimized />
        <span><strong>{temp}°</strong>{t(label)}</span>
      </div>
      <Navigation index={index} title={t(time)} total={weather.length} onChange={setIndex} />
    </div>
  );
}
