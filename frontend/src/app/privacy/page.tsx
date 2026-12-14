import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Shield, Lock, FileText, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | ANRIKA DIGITAL INNOVATION",
  description:
    "Review the privacy policy and data governance practices of ANRIKA DIGITAL INNOVATION. Established 2026.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-32 pb-14 md:pt-40 md:pb-16 px-6 md:px-12 border-b border-[#722F37]/15 bg-white/40">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <Shield className="w-3.5 h-3.5" />
            <span>LEGAL & DATA GOVERNANCE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#342A29]">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-[#342A29]/70 max-w-xl mx-auto">
            Last Updated: January 2026 • ANRIKA DIGITAL INNOVATION
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-white">
        <div className="max-w-3xl mx-auto space-y-10 text-sm leading-relaxed text-[#342A29]/80 font-gill">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              1. Our Commitment to Your Privacy
            </h2>
            <p>
              At <strong>ANRIKA DIGITAL INNOVATION</strong> ("Anrika", "we", "our", or "us"), we hold your privacy and data autonomy in the highest regard. This Privacy Policy details how we collect, process, safeguard, and utilize information when you explore our digital website (anrikadigital.com), commission our creative or engineering services, or correspond with our atelier team.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              2. Information We Collect
            </h2>
            <p>
              We collect information that enables us to deliver bespoke creative and engineering services:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Client & Inquiry Information:</strong> Your full name, corporate email address, phone number, company name, project requirements, and budget parameters submitted via our inquiry forms.
              </li>
              <li>
                <strong>Candidacy & Career Information:</strong> Resumes, portfolios, LinkedIn/GitHub profiles, and professional credentials submitted through our Careers portal.
              </li>
              <li>
                <strong>Technical & Telemetry Data:</strong> IP address, browser type, operating system version, referrer URLs, page dwell times, and interaction heatmaps collected via automated session logging.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              3. Purpose & Legal Basis of Processing
            </h2>
            <p>We process collected data exclusively under the following lawful premises:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>To evaluate project proposals and formulate customized architectural blueprints.</li>
              <li>To execute contractual agreements, deliver deliverables, and process payments.</li>
              <li>To communicate studio updates, campaign reporting, and strategic milestones.</li>
              <li>To optimize website velocity, layout ergonomics, and system security.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              4. Cookies, Meta Pixel & Tracking Technologies
            </h2>
            <p>
              Our website uses essential and performance cookies, Google Analytics, and the Meta Pixel / Conversions API (CAPI). These tools help us assess traffic volume, understand user interest across our design disciplines, and serve relevant advertising on Meta platforms. You can disable non-essential cookies via your web browser settings at any time without impacting core site accessibility.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              5. Data Protection & Security Architecture
            </h2>
            <p>
              We enforce multi-tiered administrative, physical, and technical encryption standards (including TLS 1.3 in transit and AES-256 at rest) to protect your proprietary assets and client records against unauthorized breach, disclosure, or corruption.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              6. Your Rights & Data Portability
            </h2>
            <p>
              Depending on your jurisdiction (including GDPR in Europe and CCPA/CPRA in California), you maintain the right to inspect, correct, export, or request the immediate deletion of your personal records stored within our archives.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              7. Contact Our Privacy Officer
            </h2>
            <p>
              For inquiries regarding data protection or to exercise your privacy rights, please contact our legal desk directly:
            </p>
            <div className="p-5 rounded-xl bg-[#F5EBDD] border border-[#722F37]/20 space-y-1 text-xs sm:text-sm">
              <p><strong>Entity:</strong> ANRIKA DIGITAL INNOVATION</p>
              <p><strong>Email:</strong> privacy@anrikadigital.com</p>
              <p><strong>General Inquiries:</strong> support@anrika.co.in</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
