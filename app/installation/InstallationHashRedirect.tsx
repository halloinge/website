"use client";

import { localizedHref, languageFromPath } from "@/lib/i18n-routing";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function InstallationHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const showSection = () => {
      const { hash, pathname } = window.location;
      if (hash === "#balena") {
        router.replace(localizedHref("/installation/balena", languageFromPath(pathname)));
        return;
      }
      const section = document.getElementById(hash.slice(1));
      const details = section?.closest("details");
      if (details && section) {
        details.open = true;
        section.scrollIntoView();
      }
    };
    showSection();
    window.addEventListener("hashchange", showSection);
    return () => window.removeEventListener("hashchange", showSection);
  }, [router]);
  return null;
}
