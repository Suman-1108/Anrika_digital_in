"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Instagram, Mail, Linkedin, Check, MessageCircle } from "lucide-react";

interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  isHead?: boolean;
  renderLandmark: () => React.ReactNode;
}

const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    city: "Thoothukudi",
    role: "(HEAD OFFICE)",
    address: "58 Arokiyapuram Main, Arokiyapuram, Thoothukudi - 628002",
    isHead: true,
    renderLandmark: () => (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-32 h-24 sm:w-36 sm:h-28 text-[#342A29] mx-auto"
        aria-hidden="true"
      >
        {/* Fine etched Basilica Twin-Spire Cathedral (Thoothukudi landmark) */}
        <path
          d="M20 110 H140 M36 110 V62 L45 50 L54 62 V110 M106 110 V62 L115 50 L124 62 V110 M54 110 V64 L80 42 L106 64 V110"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Twin Spires & Cross Finials */}
        <path
          d="M41 54 L45 18 L49 54 M45 18 V10 M42 13 H48 M111 54 L115 18 L119 54 M115 18 V10 M112 13 H118"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Central Gable & Rose Window */}
        <path
          d="M80 42 V34 M77 37 H83 M62 110 V76 C62 66 98 66 98 76 V110"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <circle cx="80" cy="60" r="6" stroke="currentColor" strokeWidth="1.15" />
        <circle cx="80" cy="60" r="2.2" stroke="currentColor" strokeWidth="1" />
        {/* Gothic Arches & Doors */}
        <path
          d="M72 110 V88 C72 80 88 80 88 88 V110 M41 110 V86 C41 81 49 81 49 86 V110 M111 110 V86 C111 81 119 81 119 86 V110"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        {/* Vertical Architectural Hatch Lines */}
        <path
          d="M41 68 V78 M49 68 V78 M111 68 V78 M119 68 V78 M67 92 V110 M93 92 V110 M28 110 V94 H36 M124 94 H132 V110"
          stroke="currentColor"
          strokeWidth="0.95"
          opacity="0.7"
        />
      </svg>
    ),
  },
  {
    city: "Trichy",
    role: "(REGIONAL OFFICE)",
    address: "No. 10, Thiruvallur Salai, Opposite Register Office, Trichy - 620007",
    renderLandmark: () => (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-32 h-24 sm:w-36 sm:h-28 text-[#342A29] mx-auto"
        aria-hidden="true"
      >
        {/* Fine etched Trichy Rockfort & Terraced Sanctuary */}
        <path
          d="M16 110 H144 M24 110 C28 90 38 78 52 72 C62 66 72 52 80 48 C90 52 100 66 112 74 C126 82 134 96 138 110"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Summit Mandapam & Vimanam */}
        <path
          d="M66 56 V40 H94 V56 M71 40 L74 26 H86 L89 40 M76 26 L80 14 L84 26 M80 14 V9"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Hillside Terraced Steps & Corridor Pillars */}
        <path
          d="M44 110 V88 H116 V110 M54 88 V76 H106 V88 M60 88 V110 M70 88 V110 M80 88 V110 M90 88 V110 M100 88 V110"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        {/* Central Gateway & Rock Etching Lines */}
        <path
          d="M75 110 V96 C75 92 85 92 85 96 V110 M62 76 V88 M74 76 V88 M86 76 V88 M98 76 V88 M36 96 L50 86 M110 86 L124 96"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.75"
        />
      </svg>
    ),
  },
  {
    city: "Karur",
    role: "(BRANCH OFFICE)",
    address: "Karur Branch Studio, Karur, Tamil Nadu",
    renderLandmark: () => (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-32 h-24 sm:w-36 sm:h-28 text-[#342A29] mx-auto"
        aria-hidden="true"
      >
        {/* Fine etched Karur Heritage Gopuram Landmark */}
        <path
          d="M18 110 H142 M40 110 V86 H120 V110 M50 86 L55 70 H105 L110 86 M58 70 L62 54 H98 L102 70 M65 54 L69 38 H91 L95 54 M71 38 L80 20 L89 38"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Kalasam Finials along Summit */}
        <path
          d="M74 22 V16 M80 20 V13 M86 22 V16"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Central Temple Entrance & Stepped Pillars */}
        <path
          d="M72 110 V92 C72 87 88 87 88 92 V110 M54 86 V110 M62 86 V110 M98 86 V110 M106 86 V110"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        {/* Tiered Gopuram Motif Etching */}
        <path
          d="M64 70 V84 M75 70 V84 M85 70 V84 M96 70 V84 M70 54 V68 M80 54 V68 M90 54 V68 M75 38 V52 M85 38 V52"
          stroke="currentColor"
          strokeWidth="0.95"
          opacity="0.7"
        />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail("");
    }, 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#E8DCC6] text-[#342A29] pt-10 sm:pt-12 md:pt-14 pb-6 sm:pb-8 border-t border-[#722F37]/20 relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Office Locations Architectural Landmark Strip (Top of Footer) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-[#722F37]/15">
          {OFFICE_LOCATIONS.map((office) => (
            <div
              key={office.city}
              className="text-center flex flex-col items-center space-y-2.5"
            >
              {office.renderLandmark()}
              <span
                className={`w-6 h-[2px] rounded-full mt-1 ${
                  office.isHead ? "bg-[#722F37]" : "bg-[#342A29]/45"
                }`}
              />
              <div className="space-y-1">
                <h3
                  className={`text-lg sm:text-xl font-bold tracking-tight ${
                    office.isHead ? "text-[#722F37]" : "text-[#342A29]"
                  }`}
                >
                  {office.city}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#722F37]">
                  {office.role}
                </p>
              </div>
              <p className="text-xs text-[#342A29]/75 leading-relaxed max-w-[260px]">
                {office.address}
              </p>
            </div>
          ))}
        </div>

        {/* Middle Tier: Left Column (Vision + Newsletter + Socials) & Right Columns (Nav) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start pb-8 sm:pb-10 border-b border-[#722F37]/15">
          
          {/* Left Column: Brand Vision + Newsletter + Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-sm border border-[#722F37]/30 shrink-0 bg-[#722F37] ring-2 ring-[#722F37]/15">
                <Image
                  src="/images/logo_emblem.png"
                  alt="ANRIKA Crest"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-[#342A29] text-base sm:text-lg font-semibold tracking-tight">
                  Create Different <span className="text-xs text-[#722F37] align-top font-normal">™</span>
                </h3>
                <p className="text-xs text-[#342A29]/70 mt-0.5">
                  Luxury Digital Innovation Studio — Est. 2026
                </p>
              </div>
            </div>

            {/* Email Subscription Bar in Site Brand Colors (Burgundy Button) */}
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center gap-2 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@gmail.com"
                  required
                  className="flex-1 bg-white/70 border border-[#722F37]/25 hover:border-[#722F37]/50 focus:border-[#722F37] text-[#342A29] placeholder-[#342A29]/50 text-xs sm:text-sm px-4 py-3 rounded-lg outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] font-semibold text-xs sm:text-sm px-5 py-3 rounded-lg whitespace-nowrap transition-all shadow-sm active:scale-95"
                >
                  {subscribed ? "Subscribed!" : "Join for free"}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#722F37] flex items-center gap-1.5 pt-1 font-medium">
                  <Check className="w-3.5 h-3.5" /> Welcome to Anrika Digital Innovation.
                </p>
              )}
            </form>

            {/* Direct WhatsApp & Support Email Callout */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#342A29]/80 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse shrink-0" />
                <span>Studio WhatsApp:</span>
                <a
                  href="https://wa.me/917845985551?text=Hello%20ANRIKA%20DIGITAL%20INNOVATION"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#722F37] hover:underline"
                >
                  +91 78459 85551
                </a>
              </div>
              <span className="text-[#722F37]/30 hidden sm:inline">•</span>
              <a
                href="mailto:support@anrika.co.in"
                className="font-semibold text-[#342A29] hover:text-[#722F37] transition-colors"
              >
                support@anrika.co.in
              </a>
            </div>

            {/* Circular Social Outline Buttons in Site Brand Colors */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://wa.me/917845985551?text=Hello%20ANRIKA%20DIGITAL%20INNOVATION"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp: +91 78459 85551"
                title="Chat on WhatsApp (+91 78459 85551)"
                className="w-10 h-10 rounded-full border border-[#722F37]/25 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white text-[#722F37] flex items-center justify-center transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#722F37]/25 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#F5EBDD] text-[#722F37] flex items-center justify-center transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="w-10 h-10 rounded-full border border-[#722F37]/25 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#F5EBDD] text-[#722F37] flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="mailto:support@anrika.co.in"
                aria-label="Email Us at support@anrika.co.in"
                className="w-10 h-10 rounded-full border border-[#722F37]/25 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#F5EBDD] text-[#722F37] flex items-center justify-center transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-[#722F37]/25 hover:border-[#722F37] hover:bg-[#722F37] hover:text-[#F5EBDD] text-[#722F37] flex items-center justify-center transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Columns: 3 Navigation Link Columns with Working Links in Site Colors */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-10">
            {/* Column 1: Services */}
            <div className="space-y-4">
              <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#342A29]">
                Find Work
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#342A29]/75">
                <li>
                  <Link href="/services" className="hover:text-[#722F37] transition-colors block">
                    Explore Services
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#722F37] transition-colors block">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#722F37] transition-colors block">
                    Meta Ads & Growth
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-[#722F37] transition-colors block">
                    Browse Collections
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Discover & Process */}
            <div className="space-y-4">
              <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#342A29]">
                Find People
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#342A29]/75">
                <li>
                  <Link href="/about" className="hover:text-[#722F37] transition-colors block">
                    Learn More
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#722F37] transition-colors block">
                    Sign up
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-[#722F37] transition-colors block">
                    Our Process
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="hover:text-[#722F37] transition-colors block">
                    Client Stories
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#342A29]">
                Company
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#342A29]/75">
                <li>
                  <Link href="/about" className="hover:text-[#722F37] transition-colors block">
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-[#722F37] transition-colors block">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#722F37] transition-colors block">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/why-choose-us" className="hover:text-[#722F37] transition-colors block">
                    Why Choose Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Giant Title Case Wordmark: "Anrika" (Tight, Compact Spacing without Unwanted Gaps) */}
        <div className="w-full py-2 sm:py-3 md:py-4 select-none overflow-hidden text-center pointer-events-none">
          <h2 className="text-[17vw] sm:text-[18vw] font-bold text-[#722F37] tracking-tight leading-[0.75] select-none block m-0 p-0 whitespace-nowrap">
            Anrika
          </h2>
        </div>

        {/* Bottom Bar: Brand Logo & Legal Links in Site Colors */}
        <div className="pt-4 sm:pt-5 border-t border-[#722F37]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#342A29]/70 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#722F37]/30 shrink-0 bg-[#722F37]">
              <Image
                src="/images/logo_emblem.png"
                alt="ANRIKA Logo"
                fill
                sizes="24px"
                className="object-cover"
              />
            </div>
            <span className="font-bold tracking-widest uppercase text-[#722F37] text-sm">
              ANRIKA
            </span>
            <span className="text-[#722F37]/40">•</span>
            <span>© 2026 ANRIKA DIGITAL INNOVATION. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-5 sm:gap-6">
            <Link href="/about" className="hover:text-[#722F37] transition-colors">
              About Anrika
            </Link>
            <Link href="/services" className="hover:text-[#722F37] transition-colors">
              Services
            </Link>
            <Link href="/privacy" className="hover:text-[#722F37] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#722F37] transition-colors">
              Terms
            </Link>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full border border-[#722F37]/25 hover:bg-[#722F37] hover:text-[#F5EBDD] text-[#722F37] transition-colors flex items-center justify-center ml-2"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
