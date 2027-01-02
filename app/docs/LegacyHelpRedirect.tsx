"use client";

import { useEffect } from "react";
import { helpAnchor, productOrigin } from "@/lib/docs-routing";

// Fragments in old links such as /docs#fragen are only visible to the browser.
export default function LegacyHelpRedirect() {
  useEffect(() => {
    function redirect() {
      const anchor = helpAnchor(location.hash);
      if (!anchor) return;
      const origin = productOrigin(location.host);
      location.replace(origin + "/hilfe" + location.search + anchor);
    }
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);
  return null;
}
