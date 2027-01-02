import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowDownIcon, PlusIcon, UsersThreeIcon } from "@phosphor-icons/react/ssr";
import { Trans } from "react-i18next/TransWithoutContext";
import { getTranslation } from "@/lib/i18n-server";
import Link from "../LocaleLink";
import ChevronArrow from "../components/ChevronArrow";
import site from "../Site.module.css";
import FamilyDemo from "./FamilyDemo";
import Everyday from "./Everyday";
import GuidedCall from "./GuidedCall";
import FamilyPaper from "./FamilyPaper";
import Pairing from "./Pairing";
import Underline from "@/app/components/Underline";
import styles from "./preview.module.css";

const questions = [
  {
    question: "Wie kommt ein Kontakt ins Startmenü?",
    answer: "Richte einen Kontakt mit Foto ein und wähle „Anrufen“ fürs Startmenü. Wenn ihr immer dieselbe Person anruft, könnt ihr dafür auch eine einzelne Taste einrichten.",
    href: "/bedienung",
    link: "Startmenü ausprobieren",
  },
  {
    question: "Können mehrere Angehörige mithelfen?",
    answer: "Auf Android könnt ihr bis zu acht Handys verbinden. Wählt am Tablet „Verbundene Handys → Weiteres Handy verbinden“. Jede Person scannt ihren eigenen Code.",
    href: "/hilfe/family-setup#connect-your-phone",
    link: "Weitere Handys verbinden",
  },
  {
    question: "Wie helfe ich, wenn jemand nicht weiterkommt?",
    answer: "Auf unterstützten Geräten könnt ihr im Videoanruf den Bildschirm teilen. Erst nach einer zweiten Freigabe am Tablet kannst du selbst tippen und scrollen. Beim Auflegen enden beide Freigaben.",
    href: "/funktionen/videoanrufe#unterstuetzung",
    link: "So funktioniert die Freigabe",
  },
  {
    question: "Was lässt sich noch anpassen?",
    answer: "Vom Handy oder Laptop aus kannst du Apps im Startmenü sortieren, Musik auswählen und festlegen, wen ein externer Knopf anruft. Welche Einstellungen verfügbar sind, hängt vom Gerät ab.",
    href: "/hilfe/family-setup#configure-accessories",
    link: "Zubehör einrichten",
  },
];

async function Story() {
  const { t, i18n } = await getTranslation();
  return (
    <header className={styles.story}>
      <div>
        <p className={styles.label}><UsersThreeIcon weight="duotone" size={24} aria-hidden />{t("Für Angehörige")}</p>
        <h1>
          <Trans t={t} i18n={i18n} i18nKey="Nah bleiben. <part0>Auch aus der Ferne.</part0>" components={{ part0: <Underline /> }} />
        </h1>
        <p className={styles.intro}>
          {t("Mit Hallo Inge schickst du Fotos vom Handy aufs Tablet, trägst deinen nächsten Besuch ein oder rufst per Video an.")}
        </p>
        <div className={styles.actions}>
          <a className={site.primary} href="#companion">{t("Handy verbinden")} <ChevronArrow variant="button" /></a>
          <a className={site.textLink} href="#fernzugriff">{t("Demo ausprobieren")} <ArrowDownIcon weight="bold" aria-hidden /></a>
        </div>
      </div>
      <div className={styles.scene}>
        <Image src="/lifestyle/fotos-kommen-an.webp" width={1536} height={1024} loading="eager"
          sizes="(max-width: 840px) 90vw, 46vw" alt={t("Eine Frau schaut sich auf ihrem Tablet die neuen Familienfotos an.")} />
        <figure>
          <Image src="/lifestyle/omat-hero-familienfoto.webp" width={1200} height={676} loading="eager"
            sizes="(max-width: 840px) 36vw, 18vw" alt={t("Ein Großvater und seine Enkelin lachen gemeinsam am Seeufer.")} />
          <figcaption>
            {t("Sonntag am See")}
            <svg viewBox="0 0 42 38" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" aria-hidden>
              <path d="M17 33C11 27-1 9 5 5c6-4 12 7 13 13C23 8 34 0 38 6c5 7-11 20-21 27Z" />
            </svg>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}

async function Setup({ first, intro }: { first: boolean; intro?: string }) {
  const { t, i18n } = await getTranslation();
  const Title = first ? "h1" : "h2";
  return (
    <section className={styles.setup} id="companion" aria-labelledby="setup-title">
      <div>
        <p className={styles.label}><UsersThreeIcon weight="duotone" size={24} aria-hidden />{t("App für Angehörige")}</p>
        <Title id="setup-title">
          <Trans t={t} i18n={i18n} i18nKey="Handy und Tablet <part0>verbinden.</part0>" components={{ part0: <Underline /> }} />
        </Title>
        <p className={styles.intro}>
          {t(intro ?? "Legt beide Geräte nebeneinander. Nach dem Verbinden kannst du von unterwegs Fotos schicken, Termine eintragen und das Startmenü anpassen.")}
        </p>
        <Link href="/installation" className={site.textLink}>{t("Hallo Inge zuerst installieren")} <ChevronArrow /></Link>
      </div>
      <Pairing first={first} />
    </section>
  );
}

async function Questions() {
  const { t } = await getTranslation();
  return (
    <section className={styles.questions} aria-labelledby="questions-title">
      <Image src="/videochat/videochat-gemeinsam.webp" width={1536} height={1024}
        sizes="(max-width: 840px) 90vw, 42vw" alt={t("Ein älteres Paar spricht am Küchentisch per Videoanruf mit Tochter und Enkelkind.")} />
      <div>
        <h2 id="questions-title">{t("Fragen aus dem Alltag")}</h2>
        {questions.map(({ question, answer, href, link }) => (
          <details key={question}>
            <summary>{t(question)} <PlusIcon size={22} aria-hidden /></summary>
            <p>{t(answer)}</p>
            <Link href={href} className={site.textLink}>{t(link)} <ChevronArrow /></Link>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function FamilyPreview({ variant, children }: {
  variant: "familie" | "demo" | "verbinden" | "alltag" | "anruf" | "zeitung";
  children: ReactNode;
}) {
  const firstRound = variant === "familie" || variant === "demo" || variant === "verbinden";
  return (
    <main id="main-content" className={styles.page}>
      {variant === "alltag" && <Everyday />}
      {variant === "anruf" && <GuidedCall />}
      {variant === "zeitung" && <FamilyPaper />}
      {variant === "familie" && <Story />}
      {variant === "verbinden" && <Setup first />}
      {firstRound && <FamilyDemo first={variant === "demo"} />}
      {variant !== "verbinden" && (
        <Setup first={false} intro={firstRound ? undefined : "Legt für die Einrichtung beide Geräte nebeneinander. Wenn mehrere von euch mithelfen, verbindet jede Person ihr eigenes Handy."} />
      )}
      {firstRound && <Questions />}
      {children}
    </main>
  );
}
