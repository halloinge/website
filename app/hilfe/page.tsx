import { Trans } from "react-i18next/TransWithoutContext";
import {
  EnvelopeIcon, CaretDownIcon, ChatsCircleIcon,
  DeviceMobileIcon, DevicesIcon, ImagesIcon, VideoCameraIcon, BugIcon,
} from "@phosphor-icons/react/ssr";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import { contact } from "@/lib/contact";
import { discussionsUrl, repositoryUrl } from "@/lib/github";
import Link from "../LocaleLink";
import SearchBox from "../SearchBox";
import ChevronArrow from "../components/ChevronArrow";
import Image from "next/image";
import { helpGuides } from "./guides";
import { helpGroups } from "./questions";
import HelpAnchors from "./HelpAnchors";
import Underline from "@/app/components/Underline";
import styles from "./help.module.css";

export function generateMetadata() {
  return pageMetadata({
    title: "Hilfe",
    description: "Hilfe beim Einrichten von Hallo Inge, beim Verbinden deines Handys und bei Fragen zu Fotos, Apps und Videoanrufen.",
  });
}

const icons = [DeviceMobileIcon, ImagesIcon, VideoCameraIcon, DevicesIcon];

export default async function Page() {
  const { t, i18n } = await getTranslation();
  return (
    <main id="main-content" className={styles.page}>
      <HelpAnchors />
      <header className={styles.header}>
        <h1><Trans t={t} i18n={i18n} i18nKey="Wie können wir <part0>helfen?</part0>" components={{ part0: <Underline /> }} /></h1>
        <SearchBox />
      </header>
      <nav id="anleitungen" className={styles.guides} aria-label={t("Anleitungen")}>
        {helpGuides.map(({ title, href, image, text }) => (
          <Link href={href} key={href}>
            <Image src={image} alt="" width={144} height={144} sizes="210px" />
            <span>
              <strong>{t(title)} <ChevronArrow /></strong>
              {t(text)}
            </span>
          </Link>
        ))}
      </nav>
      <div id="fragen" className={styles.layout}>
        <div>
          {helpGroups.map((group, i) => {
            const Icon = icons[i];
            return (
              <section key={group.title} className={styles.group}>
                <h2><Icon size={28} weight="duotone" aria-hidden />{t(group.title)}</h2>
                {group.questions.map(item => (
                  <details key={item.id} id={item.id}>
                    <summary>{t(item.question)} <CaretDownIcon size={20} aria-hidden /></summary>
                    <div className={styles.answer}>
                      <p>{t(item.answer)}</p>
                      <Link href={item.href} arrow="text">{t(item.action)}</Link>
                    </div>
                  </details>
                ))}
              </section>
            );
          })}
        </div>
        <aside>
          <div className={styles.shortcuts}>
            <h2>{t("Direkt zu")}</h2>
            <Link href="/installation">{t("Hallo Inge einrichten")} <ChevronArrow /></Link>
            <Link href="/installation#companion">{t("Handy verbinden")} <ChevronArrow /></Link>
            <Link href="https://web.halloinge.com/">{t("App für Angehörige öffnen")}</Link>
            <Link href="/bedienung#wohnzimmer">{t("Anruf in der Demo testen")} <ChevronArrow /></Link>
          </div>
          <div className={styles.more}>
            <h2>{t("Noch Fragen?")}</h2>
            <a href={"mailto:" + contact.email}><EnvelopeIcon size={22} aria-hidden />{contact.email}</a>
            <Link href={discussionsUrl}><ChatsCircleIcon size={22} aria-hidden />{t("Frage auf GitHub stellen")}</Link>
            <Link href={repositoryUrl + "/issues"}><BugIcon size={22} aria-hidden />{t("Fehler auf GitHub melden")}</Link>
            <p>{t("Beiträge auf GitHub sind öffentlich. Teile dort keine persönlichen Daten oder Zugangscodes.")}</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
