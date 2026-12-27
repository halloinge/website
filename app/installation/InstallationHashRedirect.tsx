"use client";

import { localizedHref, languageFromPath } from "@/lib/i18n-routing";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function InstallationHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      if (window.location.hash === "#balena") router.replace(localizedHref("/installation/balena", languageFromPath(window.location.pathname)));
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);
  return null;
}
