"use client";

import { useEffect } from "react";

export default function HelpAnchors() {
  useEffect(() => {
    function showAnswer() {
      const item = document.getElementById(location.hash.slice(1));
      if (item instanceof HTMLDetailsElement) {
        item.open = true;
        item.scrollIntoView();
        item.querySelector("summary")?.focus({ preventScroll: true });
      }
    }
    showAnswer();
    window.addEventListener("hashchange", showAnswer);
    return () => window.removeEventListener("hashchange", showAnswer);
  }, []);
  return null;
}
