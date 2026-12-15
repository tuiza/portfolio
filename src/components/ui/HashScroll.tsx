"use client";

import { useEffect } from "react";

/**
 * Scrolls to the element matching window.location.hash on mount.
 * Needed because Next.js App Router doesn't auto-scroll to hash on client navigation.
 */
export function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    // Small delay to let the page render before scrolling
    const t = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => clearTimeout(t);
  }, []);

  return null;
}
