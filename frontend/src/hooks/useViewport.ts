"use client";

import { useEffect, useState } from "react";

export type ViewportSize = "mobile" | "tablet" | "desktop";

/**
 * Tracks responsive viewport breakpoints consistently across client components.
 */
export function useViewport(): ViewportSize {
  const [viewport, setViewport] = useState<ViewportSize>("desktop");

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 640) setViewport("mobile");
      else if (w < 1024) setViewport("tablet");
      else setViewport("desktop");
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return viewport;
}
