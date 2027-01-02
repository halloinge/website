import ExternalLink from "@/app/components/ExternalLink";
import Image from "next/image";
import { screenshotPath } from "@/app/screenshots";
import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { appIcons } from "@/lib/brand";
import { repositoryUrl } from "@/lib/github";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import { pressMockups, pressScreenshots } from "@/lib/press-screenshots";
import ContactDetails from "../ContactDetails";
import Link from "../LocaleLink";
import ChevronLink from "../components/ChevronLink";
import styles from "./press.module.css";

const description = "Kurztext, Logo, App-Icons, Mockups und Screenshots für die Berichterstattung über Hallo Inge.";
const shortText = "Hallo Inge ist eine Open-Source-Software, die Tablets für ältere Menschen leichter bedienbar macht. Wer vor allem die Familie anrufen möchte, kann den Startbildschirm auf eine einzige große Taste reduzieren. Daneben lassen sich etwa ein Fotoalbum, ein Kalender oder das Lieblingsradio einrichten. Angehörige können über die Companion App Kontakte pflegen, Fotos teilen und die Oberfläche aus der Ferne anpassen. Hallo Inge lässt sich auf eigener Infrastruktur betreiben.";

export async function generateMetadata() {
  return pageMetadata({ title: "Presse", description });
}

async function Asset({ file, name, logo = false }: { file: string; name: string; logo?: boolean }) {
  const { t } = await getTranslation();
  return (
    <figure className={styles.asset}>
      <div className={styles.preview}>
        <Image src={`/presse/${file}.svg`} alt="" width={logo ? 5722 : 1024} height={logo ? 1100 : 1024} className={logo ? styles.logo : styles.icon} />
      </div>
      <figcaption>
        <strong>{t(name)}</strong>
        <span>
          {["svg", "png"].map(extension => (
            <a key={extension} href={`/presse/${file}.${extension}`} download
              aria-label={t("{{name}} als {{format}} herunterladen", { name: t(name), format: extension.toUpperCase() })}>
              {extension.toUpperCase()} <DownloadSimpleIcon size={16} aria-hidden />
            </a>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

type PressImageProps = {
  href: string;
  app?: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
};

async function PressImage({ href, app, title, alt, width, height, sizes }: PressImageProps) {
  const { t } = await getTranslation();
  const name = app ? `${t(app)} – ${t(title)}` : t(title);
  return (
    <figure className={styles.asset}>
      <a className={styles.zoom} href={href} aria-label={t("{{name}} in Originalgröße öffnen", { name })}>
        <Image src={href} width={width} height={height} alt={t(alt)} sizes={sizes} />
      </a>
      <figcaption>
        <div>
          <strong>{t(title)}</strong>
          {!app && <small>{width} × {height} px</small>}
        </div>
        <a href={href} download aria-label={t("{{name}} als {{format}} herunterladen", { name, format: "PNG" })}>
          PNG <DownloadSimpleIcon size={16} aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}

async function Mockups() {
  const { t, language } = await getTranslation();
  return (
    <section id="mockups" className={styles.mockups}>
      <h2>{t("Mockups")}</h2>
      <p>{t("Die PNGs mit transparentem Hintergrund findest du auch im Pressepaket.")}</p>
      <div className={styles.assets}>
        {pressMockups.map(({ file, ...image }) => (
          <PressImage key={file} {...image} href={screenshotPath(`/presse/mockups/${file}`, language)}
            sizes={image.width > image.height ? "(max-width: 760px) 81vw, (max-width: 1410px) 50vw, 700px" : "210px"} />
        ))}
      </div>
    </section>
  );
}

async function Screenshots() {
  const { t, language } = await getTranslation();
  return (
    <section id="screenshots" className={styles.screenshots}>
      <h2>{t("Screenshots")}</h2>
      <p>{t("Die Aufnahmen zeigen die Apps auf Deutsch mit Beispieldaten. Du kannst jedes Bild in Originalgröße öffnen oder alle PNGs im Pressepaket herunterladen.")}</p>
      {pressScreenshots.map(({ app, icon, width, height, images }) => (
        <section key={icon} className={styles.gallery} data-orientation={width > height ? "landscape" : "portrait"}>
          <h3>
            <Image src={`/presse/${icon}.svg`} alt="" width={32} height={32} />
            {t(app)}
            <span>{width} × {height} px</span>
          </h3>
          <div className={styles.assets}>
            {images.map(({ file, title, alt }) => (
              <PressImage key={file} href={screenshotPath(`/presse/screenshots/${file}`, language)} app={app} title={title} alt={alt}
                width={width} height={height} sizes={width > height ? "(max-width: 660px) 89vw, (max-width: 1410px) 29vw, 403px" : "220px"} />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}

export default async function PressPage() {
  const { t, language } = await getTranslation();
  return (
    <main id="main-content" className={styles.press}>
      <header className={styles.hero}>
        <div>
          <h1>{t("Presse")}</h1>
          <p>{t(description)}</p>
          <div className={styles.actions}>
            <a className="button button-dark" href={language === "en" ? "/presse/hallo-inge-press-en.zip" : "/presse/hallo-inge-presse.zip"} download>
              {t("Pressepaket laden (ZIP)")} <DownloadSimpleIcon size={21} aria-hidden />
            </a>
            <div className={styles.jumpLinks}>
              <a href="#mockups" className="text-link">{t("Mockups")}</a>
              <a href="#screenshots" className="text-link">{t("Screenshots")}</a>
              <a href="#kontakt" className="text-link">{t("Pressekontakt")}</a>
            </div>
          </div>
        </div>
        <Asset file="hallo-inge-logo" name="Wortbildmarke" logo />
      </header>
      <div className={styles.overview}>
        <section>
          <h2>{t("Über Hallo Inge")}</h2>
          <p>{t(shortText)}</p>
          <div className={styles.actions}>
            <a className="text-link" href={`/presse/hallo-inge-${language}.txt`} download>
              {t("Kurztext laden (TXT)")}
            </a>
            <ExternalLink className="text-link" href={repositoryUrl}>{t("Quellcode auf GitHub")}</ExternalLink>
          </div>
        </section>
        <aside id="kontakt">
          <h2>{t("Pressekontakt")}</h2>
          <ContactDetails compact />
          <Link className="text-link" href="/impressum">{t("Postanschrift im Impressum")}</Link>
        </aside>
      </div>
      <Mockups />
      <Screenshots />
      <section id="icons">
        <h2>{t("Das „Hi“ auf der Website und in den Apps")}</h2>
        <p>{t("Das blaue „Hi“ steht für Hallo Inge und die Companion App, das grüne für die Geräte-App. Bitte behalte die Farben und Proportionen bei.")}</p>
        <div className={styles.assets}>
          <Asset file="hallo-inge-hi" name="Website und Favicon" />
          {appIcons.map(({ file, name }) => <Asset key={file} file={file} name={name} />)}
        </div>
        <ChevronLink href="/designsystem#logo" variant="text">{t("Farben und Einsatz der Icons im Designsystem")}</ChevronLink>
      </section>
    </main>
  );
}
