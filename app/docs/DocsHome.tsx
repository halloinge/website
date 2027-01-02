import Link from "next/link";
import { SystemDiagram } from "./SystemDiagram";
import LegacyHelpRedirect from "./LegacyHelpRedirect";
import {
  ArrowRightIcon, BracketsCurlyIcon, CloudArrowUpIcon, DevicesIcon, DownloadSimpleIcon,
  KeyIcon, PlugsConnectedIcon, ShareNetworkIcon,
  SlidersHorizontalIcon, StackIcon,
} from "@phosphor-icons/react/ssr";

export function DocsHero({ description }: { description?: string }) {
  return (
    <header className="docs-hero">
      <LegacyHelpRedirect />
      <div>
        <h1>Developer docs</h1>
        <p>{description}</p>
      </div>
      <div className="docs-actions">
        <Link href="/technical/development">Local setup <ArrowRightIcon aria-hidden /></Link>
        <Link href="/api">API reference <ArrowRightIcon aria-hidden /></Link>
      </div>
      <SystemDiagram />
    </header>
  );
}

const references = [
  { title: "Architecture", href: "/technical/architecture", icon: StackIcon },
  { title: "Device app HTTP API", href: "/api/device-app", icon: DevicesIcon },
  { title: "Companion API", href: "/api/companion", icon: BracketsCurlyIcon },
  { title: "Authentication", href: "/api/authentication", icon: KeyIcon },
  { title: "WebSockets", href: "/api/websockets", icon: PlugsConnectedIcon },
  { title: "OpenAPI JSON", href: "/openapi/companion.json", icon: DownloadSimpleIcon, download: true },
];

const hosting = [
  { title: "Deployment", href: "/technical/deployment", icon: CloudArrowUpIcon },
  { title: "Runtime configuration", href: "/technical/configuration", icon: SlidersHorizontalIcon },
  { title: "Self-hosted relay", href: "/technical/relay", icon: ShareNetworkIcon },
];

export function ReferenceLinks({ group }: { group: "api" | "hosting" }) {
  const links = group === "api" ? references : hosting;
  return (
    <div className="docs-technical not-prose">
      {links.map(({ title, href, icon: Icon, ...props }) => (
        <Link key={href} href={href} {...props}>
          <Icon aria-hidden weight="duotone" /> {title} <ArrowRightIcon aria-hidden />
        </Link>
      ))}
    </div>
  );
}
