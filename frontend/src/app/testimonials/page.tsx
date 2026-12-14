import React from "react";
import Navbar from "@/components/layout/Navbar";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowUpRight, Star, Quote, Sparkles, TrendingUp, Award, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Client Stories & Proven Impact | ANRIKA DIGITAL INNOVATION",
  description:
    "Explore perspectives from founders, brand directors, and entrepreneurs who transformed their business through Anrika Digital Innovation.",
};

const CASE_STORIES = [
  {
    quote:
      "Anrika completely reimagined our digital presence. Within 60 days of deploying the new Next.js flagship, our direct-to-consumer conversion rate spiked by 215%, and our brand reputation elevated into global luxury tiers.",
    author: "Elena Rostova",
    role: "Founder & Creative Director",
    company: "Maison Rostova Fine Jewelry",
    metric: "+215% Conversion Rate",
    service: "Website Architecture & Art Direction",
  },
  {
    quote:
      "Their Meta advertising strategy was an absolute revelation. Rather than throwing money at vanity impressions, Anrika built an algorithmic funnel that delivered 4.8X ROAS consistently across our Q4 peak campaign.",
    author: "Julian Sterling",
    role: "Chief Operating Officer",
    company: "Vanguard Tech Hardware",
    metric: "4.8X ROAS Return",
    service: "Meta Ads & Performance Scaling",
  },
  {
    quote:
      "The cinematic video and studio photography produced by Anrika gave our hospitality portfolio the exact tactile, editorial weight it needed to secure flagship sovereign wealth investors.",
    author: "Marcus Thorne",
    role: "Managing Partner",
    company: "Aetheria Luxury Villas",
    metric: "$4.2M Capital Secured",
    service: "Commercial Photography & Cinema",
  },
  {
    quote:
      "Finding an agency that combines world-class aesthetic taste with rock-solid engineering is extraordinarily rare. Anrika delivered our custom web platform on schedule with a 99 Google PageSpeed score.",
    author: "Dr. Sofia Al-Mansoor",
    role: "Chief Executive Officer",
    company: "Kinetix Bio-Diagnostics",
    metric: "99/100 PageSpeed Velocity",
    service: "Custom Web Application",
  },
  {
    quote:
      "Working with their team was seamless. The level of care, responsiveness, and strategic guidance exceeded all expectations. We won't use anyone else for digital innovation.",
    author: "Harrison Blake",
    role: "Vice President of Marketing",
    company: "Nordic Heritage Spirits",
    metric: "3.2X Organic Acquisition",
    service: "Brand Identity & Web Flagship",
  },
  {
    quote:
      "They aren't just vendors; they think like co-founders. Anrika took our obscure niche concept and crafted a digital narrative that immediately captured market attention.",
    author: "Priya Nair",
    role: "Co-Founder",
    company: "Terra Botanics",
    metric: "+180% Lead Volume",
    service: "Full Atelier Transformation",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12 border-b border-[#722F37]/15 bg-white/40">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CLIENT STORIES & TESTIMONIALS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#342A29] leading-[1.1]">
            Voices of <br />
            <span className="text-[#722F37] italic font-serif font-normal">Commercial Elevation.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#342A29]/80 max-w-2xl mx-auto leading-relaxed">
            Discover how visionary founders, enterprise directors, and luxury brands achieved measurable breakthroughs partnering with Anrika Digital Innovation.
          </p>
        </div>
      </section>

      {/* Interactive Carousel Testimonials Component */}
      <div className="border-b border-[#722F37]/15">
        <Testimonials />
      </div>

      {/* Comprehensive Grid of Client Stories */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              VERIFIED SUCCESS STORIES
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Curated Client Perspectives
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              Every partnership is measured by tangible market dominance and client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CASE_STORIES.map((story, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#F5EBDD]/40 border border-[#722F37]/15 hover:border-[#722F37]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Rating Stars + Metric Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#722F37]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current text-[#722F37]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#722F37] text-white font-mono">
                      {story.metric}
                    </span>
                  </div>

                  <Quote className="w-8 h-8 text-[#722F37]/25" />

                  <p className="text-sm text-[#342A29]/85 leading-relaxed font-normal italic">
                    "{story.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#722F37]/15 space-y-1">
                  <div className="font-bold text-sm text-[#342A29]">{story.author}</div>
                  <div className="text-xs text-[#722F37] font-medium">{story.role}</div>
                  <div className="text-xs text-[#342A29]/65">{story.company}</div>
                  <div className="text-[10px] tracking-wider uppercase text-[#342A29]/50 pt-1 font-semibold">
                    {story.service}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F5EBDD]/60 border-t border-[#722F37]/15 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
            Ready to become our next success story?
          </h2>
          <p className="text-sm sm:text-base text-[#342A29]/75">
            Partner with an atelier dedicated to elevating your digital presence, revenue velocity, and market position.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-sm font-semibold tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>Start Your Transformation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
