import React from "react";
import Navbar from "@/components/layout/Navbar";
import Process from "@/components/home/Process";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap, Compass, Layers } from "lucide-react";

export const metadata = {
  title: "Our Process & Execution Architecture | ANRIKA DIGITAL INNOVATION",
  description:
    "Explore how Anrika Digital Innovation sculpts digital flagships through our proven 4-stage methodology: Discovery, Art Direction, Engineering, and Algorithmic Scale.",
};

export default function ProcessPage() {
  const PHASES = [
    {
      num: "01",
      title: "Discovery & Architectural Blueprint",
      duration: "Week 01",
      subtitle: "Deconstructing Brand DNA & Market Arbitrage",
      desc: "We initiate every commission with rigorous technical discovery, competitor benchmark audits, and user journey roadmapping to define precise conversion targets.",
      deliverables: [
        "Brand Strategy & Positioning Dossier",
        "Technical Stack & Architecture Specification",
        "Interactive Wireframe Architecture",
        "Conversion Funnel & Tracking Schema",
      ],
      icon: Compass,
    },
    {
      num: "02",
      title: "Bespoke Editorial Art Direction",
      duration: "Weeks 02-03",
      subtitle: "Haute Couture Visual Monograph",
      desc: "Our design atelier establishes custom typography pairings, editorial grid structures, 3D asset viewports, and micro-interaction prototypes in Figma before writing a line of code.",
      deliverables: [
        "Luxury Typographic & Color Hierarchy",
        "Full-Fidelity Interactive Figma Prototypes",
        "Custom 3D / WebGL Interaction Storyboards",
        "Design Token Library & Component System",
      ],
      icon: Layers,
    },
    {
      num: "03",
      title: "High-Velocity Engineering & Motion",
      duration: "Weeks 04-05",
      subtitle: "Sub-Second Edge Deployment",
      desc: "Engineered on Next.js 15, React 19, and Tailwind CSS. We craft fluid GSAP/Framer animations, WebGL canvasses, and optimize every asset for 95+ Google Lighthouse ratings.",
      deliverables: [
        "Production Next.js 15 Application",
        "Sub-Second Edge Server Response Times",
        "Accessible WCAG 2.1 AA Compliance",
        "Seamless Headless CMS / E-Commerce Rigging",
      ],
      icon: Zap,
    },
    {
      num: "04",
      title: "Algorithmic Meta Acquisition & Scaling",
      duration: "Ongoing",
      subtitle: "Predictive Creative Testing & ROAS Multipliers",
      desc: "Launch is only the starting point. We configure Meta Pixel & CAPI tracking pipelines, deploy multivariate creative hooks, and scale paid revenue funnels systematically.",
      deliverables: [
        "Meta Ads Manager & CAPI Tracking Setup",
        "Predictive Creative Matrix & Video Hooks",
        "Retargeting & Lookalike Audience Segments",
        "Weekly Attribution & Revenue Dashboard",
      ],
      icon: ShieldCheck,
    },
  ];

  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12 border-b border-[#722F37]/15 bg-white/40">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <span>METHODOLOGY & EXECUTION</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#342A29] leading-[1.1]">
            How We Sculpt <br />
            <span className="text-[#722F37] italic font-serif font-normal">Digital Excellence.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#342A29]/80 max-w-2xl mx-auto leading-relaxed">
            A battle-tested, four-phase execution framework designed to eliminate guesswork, accelerate launch velocity, and deliver measurable commercial results.
          </p>
        </div>
      </section>

      {/* Process Interactive / Visual Component */}
      <div className="border-b border-[#722F37]/15">
        <Process />
      </div>

      {/* Detailed Phase Breakdown */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/40">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              DELIVERABLE ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Phase-by-Phase Roadmap
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              Clear milestones, constant visibility, and zero surprises from concept to deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PHASES.map((phase) => {
              const Icon = phase.icon;
              return (
                <div
                  key={phase.num}
                  className="p-8 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-5 hover:shadow-md transition-shadow relative overflow-hidden group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-black text-[#722F37]/25 font-mono">
                      {phase.num}
                    </span>
                    <span className="text-xs font-semibold tracking-wider px-3 py-1 rounded-full bg-[#722F37]/10 text-[#722F37]">
                      {phase.duration}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-[#722F37]" />
                      <h3 className="text-xl font-bold text-[#342A29]">{phase.title}</h3>
                    </div>
                    <span className="text-xs font-medium tracking-wide uppercase text-[#722F37] block">
                      {phase.subtitle}
                    </span>
                  </div>

                  <p className="text-sm text-[#342A29]/75 leading-relaxed">{phase.desc}</p>

                  <div className="pt-2 border-t border-[#722F37]/10 space-y-2">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-[#342A29]/60 block">
                      Key Deliverables:
                    </span>
                    <ul className="space-y-1.5 text-xs text-[#342A29]/80">
                      {phase.deliverables.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white border-t border-[#722F37]/15 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
            Ready to initiate phase 01 with our team?
          </h2>
          <p className="text-sm sm:text-base text-[#342A29]/75">
            Book a complimentary strategy consultation to explore your project scope, timeline, and architectural requirements.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-sm font-semibold tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>Schedule Strategic Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
