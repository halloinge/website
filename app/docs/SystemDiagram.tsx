"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon, BrowserIcon, CodeIcon, DatabaseIcon, GlobeIcon,
  HardDrivesIcon, LockSimpleIcon, MonitorIcon, WifiHighIcon,
} from "@phosphor-icons/react/ssr";
import OmatMark from "../OmatMark";
import styles from "./SystemDiagram.module.css";

const connections = {
  remote: {
    label: "Remote access", icon: GlobeIcon, section: "remote-access",
    caption: "The tablet opens a tunnel to the relay. The phone loads the app through that tunnel, with TLS terminating on the tablet.",
  },
  local: {
    label: "Local network", icon: WifiHighIcon, section: "local-network",
    caption: "The phone connects directly to the tablet on the same local network. The tablet serves the companion app and API without a relay.",
  },
  hosted: {
    label: "Hosted API", icon: HardDrivesIcon, section: "hosted-api",
    caption: "The tablet syncs with the Companion API on the server. The phone loads the app from the same server. Neither needs a relay.",
  },
};

type Mode = keyof typeof connections;

function CompanionServices({ mode }: { mode: Mode }) {
  const hosted = mode === "hosted";
  return (
    <>
      <Link href={`/technical/architecture#${connections[mode].section}`}>
        <BrowserIcon size={20} weight="duotone" aria-hidden />
        <b>Companion UI</b>
        <span>Web app files</span>
      </Link>
      <Link href="/api/companion">
        <CodeIcon size={20} weight="duotone" aria-hidden />
        <b>Companion API</b>
        <span>HTTP & WebSockets</span>
      </Link>
      <Link href={hosted ? "/technical/architecture#hosted-api" : "/technical/architecture#services"}>
        <DatabaseIcon size={20} weight="duotone" aria-hidden />
        <b>MongoDB</b>
        <span>{hosted ? "Private database" : "Local database"}</span>
      </Link>
    </>
  );
}

function Tablet({ mode }: { mode: Mode }) {
  const hosted = mode === "hosted";
  return (
    <div className={styles.tablet}>
      <div className={styles.screen}>
        <strong><OmatMark /> Hallo Inge device</strong>
        <div className={styles.services}>
          <Link href="/api/device-app">
            <MonitorIcon size={hosted ? 36 : 20} weight="duotone" aria-hidden />
            <b>Device app</b>
            <span>{hosted ? "Local UI & Express" : "Kiosk & Express"}</span>
          </Link>
          {!hosted && <CompanionServices mode={mode} />}
        </div>
      </div>
    </div>
  );
}

function CompanionServer() {
  return (
    <div className={styles.server}>
      <Link href="/technical/architecture#hosted-api">
        <HardDrivesIcon size={21} weight="duotone" aria-hidden />
        Companion server
        <ArrowRightIcon size={15} aria-hidden />
      </Link>
      <div className={styles.services}>
        <CompanionServices mode="hosted" />
      </div>
    </div>
  );
}

function Relay() {
  return (
    <Link href="/technical/relay" className={styles.node}>
      <svg className={styles.relay} viewBox="0 0 102 102" fill="none" aria-hidden="true">
        <circle cx="51" cy="51" r="50" fill="#184582" stroke="#5286c9" strokeDasharray="3 5" />
        <circle cx="51" cy="51" r="41" fill="#143667" stroke="#447cba" />
        {[29, 55].map(y => (
          <g key={y} transform={`translate(22 ${y})`}>
            <rect width="58" height="19" rx="5" fill="#225291" stroke="#9ed7ff" strokeWidth="1.6" />
            <circle cx="10" cy="9.5" r="2.6" fill="#67e8cb" />
            <path d="M37 7v5m6-5v5m6-5v5" stroke="#bce2ff" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <span><b>Relay</b><small>Default or self-hosted</small></span>
    </Link>
  );
}

function Phone({ mode }: { mode: Mode }) {
  return (
    <Link className={styles.node} href={`/technical/architecture#${connections[mode].section}`}>
      <span className={styles.phone} aria-hidden="true">
        <OmatMark />
        <svg viewBox="0 0 64 68" fill="none">
          <rect x="3" y="2" width="58" height="26" rx="5" fill="#e1eeff" />
          <circle cx="16" cy="12" r="4" fill="#6099e1" />
          <path d="M9 22a7 6 0 0 1 14 0" fill="#6099e1" />
          <path d="M29 12h22m-22 6h13" stroke="#7ea2da" strokeWidth="3" strokeLinecap="round" />
          {["#2464d1", "#14a599", "#ee9d35"].map((fill, i) => (
            <g key={fill} transform={`translate(4 ${34 + 12 * i})`}>
              <rect width="8" height="8" rx="2.5" fill={fill} />
              <path d="M15 4h27" stroke="#b1c6e4" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="53" cy="4" r="2" fill="#b1c6e4" />
            </g>
          ))}
        </svg>
      </span>
      <span><b>Companion app</b><small>Phone browser</small></span>
    </Link>
  );
}

export function SystemDiagram() {
  const [mode, setMode] = useState<Mode>("remote");
  return (
    <figure className={styles.diagram} aria-label="Hallo Inge architecture">
      <div className={styles.toolbar}>
        <Link href={mode === "hosted" ? "/technical/architecture#hosted-api" : "/technical/architecture"}>
          {mode === "hosted" ? "Hosted Companion" : "Hallo Inge Universal"} <ArrowRightIcon size={16} aria-hidden />
        </Link>
        <div className={styles.switch} role="group" aria-label="Show connection type">
          {(Object.keys(connections) as Mode[]).map(key => {
            const { icon: Icon, label } = connections[key];
            return (
              <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>
                <Icon aria-hidden /> <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className={styles.network} data-mode={mode}>
        <Tablet mode={mode} />
        {mode === "remote" && (
          <>
            <div className={styles.route}>
              <span className={`${styles.line} ${styles.tunnel}`}><span>Opens tunnel</span></span>
              <span className={styles.line}><span>HTTPS in tunnel</span></span>
            </div>
            <Relay />
          </>
        )}
        {mode === "hosted" && (
          <>
            <span className={`${styles.line} ${styles.outbound}`}><span>HTTPS + WSS</span></span>
            <CompanionServer />
          </>
        )}
        <span className={styles.line}><span><LockSimpleIcon aria-hidden />{mode === "local" ? "Direct HTTPS" : "HTTPS"}</span></span>
        <Phone mode={mode} />
      </div>
      <figcaption aria-live="polite">{connections[mode].caption}</figcaption>
    </figure>
  );
}
