"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

/**
 * Full-page scroll indication:
 * 1. Top hairline progress bar synchronized 1:1 with page scroll depth.
 * 2. Floating bottom-center "Scroll Down" button that hides automatically near the footer.
 * Uses Framer Motion GPU transforms with zero scroll-driven React re-renders.
 */
export default function ScrollDownIndicator() {
  const { scrollYProgress } = useScroll();

  const pillOpacity = useTransform(scrollYProgress, [0, 0.9, 0.96, 1], [1, 1, 0, 0]);
  const pillY = useTransform(scrollYProgress, [0, 0.9, 0.97, 1], [0, 0, 14, 14]);
  const pillPointer = useTransform(
    scrollYProgress,
    [0, 0.94, 0.95, 1],
    ["auto", "auto", "none", "none"]
  );

  const handleScrollDown = () => {
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.8),
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Full-page top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#722F37] via-[#9A515A] to-[#D9822B] will-change-transform"
        />
      </div>

      {/* Floating full-page Scroll Down indicator pill */}
      <div className="fixed inset-x-0 bottom-4 sm:bottom-5 z-40 flex justify-center pointer-events-none px-4">
        <motion.button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll down"
          style={{
            opacity: pillOpacity,
            y: pillY,
            pointerEvents: pillPointer,
          }}
          className="group inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#342A29]/90 hover:bg-[#722F37] text-[#F5EBDD] border border-[#E8DCC6]/25 shadow-[0_10px_28px_-6px_rgba(52,42,41,0.45)] transition-colors duration-200 cursor-pointer active:scale-95 will-change-[transform,opacity]"
        >
          <span className="relative flex items-center justify-center w-3.5 h-5 rounded-full border border-[#E8DCC6]/60">
            <span className="anrika-float-y mt-1.5 w-1 h-1.5 rounded-full bg-[#E8DCC6]" />
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap">
            Scroll Down
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#E8DCC6] transition-transform duration-200 group-hover:translate-y-0.5" />
        </motion.button>
      </div>
    </>
  );
}
