import React from "react";
import Navbar from "@/components/layout/Navbar";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowUpRight, Check, X, Sparkles, Shield, Cpu, Target } from "lucide-react";

export const metadata = {
  title: "Why Choose Us | ANRIKA DIGITAL INNOVATION — The Atelier Difference",
  description:
    "Discover the Anrika standard: bespoke haute couture design, Next.js 15 sub-second engineering, and algorithmic Meta performance multipliers.",
};

const COMPARISONS = [
  {
    feature: "Design Approach",
    traditional: "Recycled WordPress / Webflow templates with generic stock photography.",
    anrika: "100% custom haute couture art direction, editorial typography, and bespoke 3D canvasses.",
  },
  {
    feature: "Code & Engineering",
    traditional: "Bloated page builders, slow load times, fragile plugins, and poor PageSpeed scores.",
    anrika: "Modern Next.js 15, React 19, TypeScript, sub-second edge deployment, and 95+ Lighthouse rating.",
  },
  {
    feature: "Meta Paid Advertising",
    traditional: "Basic boosted posts, superficial vanity impressions, and untracked ad budgets.",
    anrika: "Precision Meta CAPI pipelines, predictive creative testing, and multi-tier ROAS funnels.",
  },
  {
    feature: "Commercial Photography & Media",
    traditional: "Outsourced third parties, mismatched visual language, and disjointed brand voice.",
    anrika: "In-house commercial studio, 4K cinema cameras, and color-graded brand storytelling.",
  },
  {
    feature: "Ownership & Code Rights",
    traditional: "Proprietary lock-in, vendor dependency, and hidden maintenance fees.",
    anrika: "Complete source code, design assets, and intellectual property ownership handed to you.",
  },
  {
    feature: "Communication & Velocity",
    traditional: "Slow account managers, bureaucratic delays, and weeks between simple updates.",
    anrika: "Direct access to lead architects and directors with rapid turnaround cycles.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12 border-b border-[#722F37]/15 bg-white/40">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE ATELIER STANDARD</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#342A29] leading-[1.1]">
            Why Visionary Brands <br />
            <span className="text-[#722F37] italic font-serif font-normal">Choose Anrika.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#342A29]/80 max-w-2xl mx-auto leading-relaxed">
            We operate at the convergence of luxury art direction and relentless software performance — engineered specifically for businesses that refuse the ordinary.
          </p>
        </div>
      </section>

      {/* Pillars Component */}
      <div className="border-b border-[#722F37]/15">
        <WhyChooseUs />
      </div>

      {/* Comparative Matrix Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              BENCHMARK COMPARISON
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Standard Agencies vs. Anrika Atelier
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              Experience the distinction in every phase of execution and technical fidelity.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[640px] border border-[#722F37]/15 rounded-2xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-12 bg-[#722F37] text-white p-4 sm:p-5 text-xs sm:text-sm font-bold tracking-wider uppercase">
                <div className="col-span-4">Execution Dimension</div>
                <div className="col-span-4 text-white/70">Conventional Agencies</div>
                <div className="col-span-4 text-[#F5EBDD] font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E06D7A]" />
                  <span>Anrika Digital Innovation</span>
                </div>
              </div>

              <div className="divide-y divide-[#722F37]/10 bg-white text-xs sm:text-sm">
                {COMPARISONS.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 p-4 sm:p-5 items-center gap-3 hover:bg-[#F5EBDD]/20 transition-colors"
                  >
                    <div className="col-span-4 font-bold text-[#342A29]">{row.feature}</div>
                    <div className="col-span-4 text-[#342A29]/65 flex items-start gap-2">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="col-span-4 font-medium text-[#722F37] flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{row.anrika}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee & CTA */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F5EBDD]/50 border-t border-[#722F37]/15 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-full bg-[#722F37]/10 text-[#722F37] flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
            Our Uncompromising Quality Guarantee
          </h2>
          <p className="text-sm sm:text-base text-[#342A29]/75 leading-relaxed">
            Every digital experience we build is backed by our guarantee of 95+ performance scores, clean semantic code, and rigorous post-launch support.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-sm font-semibold tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>Initiate Your Transformation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
