import Image from "next/image";
import { getTranslation } from "@/lib/i18n-server";
import styles from "./LatitudeUsbGuide.module.css";

type Props = { src: string; alt: string; title: string; caption: string };

export default async function GuidePhoto({ src, alt, title, caption }: Props) {
  const { t } = await getTranslation();
  return <figure className={styles.photo}>
    <a className={styles.photoLink} href={src} target="_blank" rel="noreferrer" aria-label={t("Foto vergrößern: {{title}} (neuer Tab)", { title })}>
      <Image src={src} alt={alt} fill sizes="(max-width: 700px) 92vw, 960px" className={styles.photoImage} />
      <span className={styles.enlarge} aria-hidden="true">{t("Vergrößern")} ↗</span>
    </a>
    <figcaption><span>{caption}</span></figcaption>
  </figure>;
}
