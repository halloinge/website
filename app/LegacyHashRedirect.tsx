"use client";

import { localizedHref, languageFromPath } from "@/lib/i18n-routing";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { legacyDestinations } from "./siteNavigation";

export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      const destination = legacyDestinations[window.location.hash.slice(1)];
      if (destination) router.replace(localizedHref(destination, languageFromPath(window.location.pathname)));
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);
  return null;
}
