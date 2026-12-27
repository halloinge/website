import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "@/lib/source";
import OmatMark from "../OmatMark";
import "./docs.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="omat-docs" lang="en">
      <RootProvider theme={{ enabled: false }}>
        <DocsLayout
          tree={source.pageTree}
          nav={{
            title: (
              <span className="docs-brand">
                <OmatMark />
                Hallo Inge <span>/ Docs</span>
              </span>
            ),
            url: "/docs",
          }}
          links={[
            { text: "Website (DE)", url: "/de" },
            { text: "Website (EN)", url: "/" },
            { text: "API Reference", url: "/docs/api" },
          ]}
          themeSwitch={{ enabled: false }}
        >
          {children}
        </DocsLayout>
      </RootProvider>
    </div>
  );
}
