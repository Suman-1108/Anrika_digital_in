"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Instagram,
  ExternalLink,
  Megaphone,
  Briefcase,
  Users,
  Newspaper,
} from "lucide-react";
import {
  OFFICIAL_INSTAGRAM_HANDLE,
  OFFICIAL_INSTAGRAM_URL,
} from "./CareersData";

const INSTAGRAM_HIGHLIGHTS = [
  { label: "Latest company updates", icon: Megaphone },
  { label: "Hiring announcements", icon: Briefcase },
  { label: "Team activities", icon: Users },
  { label: "Company news", icon: Newspaper },
];

export default function InstagramSection() {
  return (
    <section
      id="instagram"
      className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/60 border-t border-[#722F37]/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-[#722F37]/20 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7 p-8 sm:p-10 md:p-12 space-y-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold tracking-[0.2em] uppercase w-fit">
              <Instagram className="w-4 h-4" />
              <span>Follow Our Journey</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
                Connect With Anrika on Instagram
              </h2>
              <p className="text-sm sm:text-base text-[#342A29]/75 leading-relaxed max-w-xl">
                Stay informed with official updates from our studio team—covering open roles, creative milestones, and behind-the-scenes culture at{" "}
                <span className="font-semibold text-[#722F37]">
                  {OFFICIAL_INSTAGRAM_HANDLE}
                </span>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {INSTAGRAM_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5EBDD]/50 border border-[#722F37]/15"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#722F37]/10 text-[#722F37] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#342A29]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href={OFFICIAL_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs sm:text-sm font-semibold tracking-wider transition-all shadow-md"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>

          {/* Right Official Profile Preview Card */}
          <div className="lg:col-span-5 bg-[#722F37] text-[#F5EBDD] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-14 -top-14 w-48 h-48 rounded-full border border-[#E8DCC6]/15 pointer-events-none" />
            <div className="absolute -left-10 -bottom-12 w-36 h-36 rounded-full border border-[#E8DCC6]/10 pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8DCC6] text-[#722F37] flex items-center justify-center shadow-sm">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#E8DCC6]/75 font-semibold">
                      Official Account
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white">
                      {OFFICIAL_INSTAGRAM_HANDLE}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/10 border border-[#E8DCC6]/20 space-y-2.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#E8DCC6]/80 font-semibold">
                  ANRIKA DIGITAL INNOVATION
                </p>
                <p className="text-sm text-[#F5EBDD]/90 leading-relaxed">
                  Digital Creative Agency • Website Development, Performance Marketing & Brand Storytelling. Follow us for studio announcements and recruitment calls.
                </p>
              </div>
            </div>

            <div className="pt-8 relative z-10 flex items-center justify-between text-xs border-t border-[#E8DCC6]/20 mt-6">
              <span className="text-[#E8DCC6]/80">instagram.com/anrika_dig_innovation</span>
              <Link
                href={OFFICIAL_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white underline underline-offset-4 hover:text-[#E8DCC6] inline-flex items-center gap-1"
              >
                <span>Open Profile</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
