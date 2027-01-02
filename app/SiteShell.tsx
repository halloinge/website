"use client";

import { languageFromPath, stripLanguage } from "@/lib/i18n-routing";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import I18nProvider from "./I18nProvider";
import SiteHeader, { SiteFooter } from "./SiteHeader";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const language = languageFromPath(pathname);
  const path = stripLanguage(pathname);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  if (path === "/demo") return <I18nProvider key={language} language={language}>{children}</I18nProvider>;
  return (
    <I18nProvider key={language} language={language}>
      <SiteHeader path={path} />
      {children}
      <SiteFooter home={path === "/"} />
    </I18nProvider>
  );
}
