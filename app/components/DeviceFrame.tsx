import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./DeviceFrame.module.css";

const frames = {
  tablet: { src: "/devices/omat-tablet-nah.webp", width: 1412, height: 901 },
  phone: { src: "/devices/companion-smartphone.webp", width: 851, height: 1847 },
};

export default function DeviceFrame({ device, sizes, children }: {
  device: keyof typeof frames;
  sizes: string;
  children: ReactNode;
}) {
  return (
    <span className={styles.frame}>
      <Image {...frames[device]} alt="" sizes={sizes} className={styles.shell} />
      <span className={styles[device]}>{children}</span>
    </span>
  );
}
