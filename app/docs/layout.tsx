import ExternalLink from "@/app/components/ExternalLink";
import { CaretDownIcon, ChatsCircleIcon, QuestionIcon, GithubLogoIcon, GlobeIcon } from "@phosphor-icons/react/ssr";
import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { headers } from "next/headers";
import { productOrigin } from "@/lib/docs-routing";
import { discussionsUrl, repositoryUrl } from "@/lib/github";
import { docsTree } from "./navigation";
import OmatMark from "../OmatMark";
import "./docs.css";

async function SidebarFooter() {
  const websiteOrigin = productOrigin((await headers()).get("host") ?? "");
  return (
    <nav className="docs-links" aria-label="Community and website">
      <ExternalLink href={repositoryUrl}>
        <GithubLogoIcon weight="fill" aria-hidden /> GitHub repository
      </ExternalLink>
      <ExternalLink href={websiteOrigin + "/hilfe"}>
        <QuestionIcon aria-hidden /> Product help
      </ExternalLink>
      <details>
        <summary><GlobeIcon aria-hidden /> More links <CaretDownIcon aria-hidden /></summary>
        <ExternalLink href={discussionsUrl}>
          <ChatsCircleIcon aria-hidden /> Discussions
        </ExternalLink>
        <div className="docs-website">
          <ExternalLink href={websiteOrigin}>halloinge.com</ExternalLink>
          <ExternalLink href={websiteOrigin + "/de"} lang="de">Deutsch</ExternalLink>
        </div>
        <div className="docs-legal">
          <ExternalLink href={websiteOrigin + "/presse"}>Press</ExternalLink>
          <ExternalLink href={websiteOrigin + "/impressum"}>Legal notice</ExternalLink>
          <ExternalLink href={websiteOrigin + "/datenschutz"}>Privacy policy</ExternalLink>
        </div>
      </details>
    </nav>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="omat-docs" lang="en">
      <RootProvider theme={{ enabled: false }}>
        <DocsLayout
          tree={docsTree}
          tabs={false}
          sidebar={{ defaultOpenLevel: 0, prefetch: false, footer: <SidebarFooter /> }}
          nav={{
            title: (
              <span className="docs-brand">
                <OmatMark />
                Hallo Inge <span>Docs</span>
              </span>
            ),
            url: "/",
          }}
          themeSwitch={{ enabled: false }}
        >
          {children}
        </DocsLayout>
      </RootProvider>
    </div>
  );
}
