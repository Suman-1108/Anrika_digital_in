import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { FileText, CheckCircle2, ShieldAlert, Award } from "lucide-react";

export const metadata = {
  title: "Terms of Service | ANRIKA DIGITAL INNOVATION",
  description:
    "Review the terms of engagement and service conditions for ANRIKA DIGITAL INNOVATION. Established 2026.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-32 pb-14 md:pt-40 md:pb-16 px-6 md:px-12 border-b border-[#722F37]/15 bg-white/40">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <FileText className="w-3.5 h-3.5" />
            <span>TERMS OF ENGAGEMENT</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#342A29]">
            Terms of Service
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
              1. Acceptance & Engagement
            </h2>
            <p>
              By accessing the website of <strong>ANRIKA DIGITAL INNOVATION</strong> ("Anrika", "the Atelier"), retaining our creative agency services, or executing a Statement of Work (SOW), you agree to be bound by these Terms of Service. If you are entering into this agreement on behalf of an enterprise or legal entity, you affirm that you hold full authority to bind said entity.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              2. Scope of Services
            </h2>
            <p>
              Anrika provides bespoke digital creative services including, but not limited to: Next.js website engineering, Meta & Instagram paid advertising campaigns, commercial studio photography, cinematography, brand identity systems, and conversion rate optimization. Specific deliverables, delivery horizons, and project parameters are outlined in individual client Statements of Work.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              3. Intellectual Property Rights & Asset Ownership
            </h2>
            <p>
              We believe in total creative freedom for our clients. Upon final settlement of all invoiced fees:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Client Deliverables:</strong> 100% of final custom web code, bespoke layouts, logos, commercial photographs, and video master files transfer exclusively to the Client.
              </li>
              <li>
                <strong>Third-Party Components:</strong> Open-source libraries (e.g. React, Next.js, Tailwind CSS) remain subject to their respective standard licenses (e.g. MIT/Apache).
              </li>
              <li>
                <strong>Portfolio Showcase:</strong> Anrika retains the non-exclusive privilege to present completed designs, case studies, and visual milestones within our digital atelier portfolio.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              4. Payment Milestones & Retainers
            </h2>
            <p>
              Project engagements typically follow a structured milestone schedule (e.g., initial retainer upon signing, milestone progress disbursements, and final balance prior to server migration). Meta advertising management and monthly retainer services are invoiced at the commencement of each billing cycle.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              5. Client Responsibilities & Feedback
            </h2>
            <p>
              Timely delivery requires collaborative participation. The Client agrees to provide necessary brand assets, copywriting, credentials, and stage approvals within agreed turnaround timeframes. Delays in asset submission may shift deployment dates accordingly.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              6. Warranties & Quality Assurance
            </h2>
            <p>
              Anrika warrants that all engineering deliverables will function in substantial conformity with agreed technical specifications for a period of thirty (30) days following production launch. We will promptly rectify documented bugs or functional deviations during this warranty window at no additional cost.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              7. Governing Law
            </h2>
            <p>
              These Terms and any contractual disputes arising hereunder shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#722F37] tracking-tight">
              8. Direct Contact
            </h2>
            <p>
              For legal questions, contractual clarifications, or vendor agreements, contact:
            </p>
            <div className="p-5 rounded-xl bg-[#F5EBDD] border border-[#722F37]/20 space-y-1 text-xs sm:text-sm">
              <p><strong>Legal Desk:</strong> ANRIKA DIGITAL INNOVATION</p>
              <p><strong>Email:</strong> legal@anrikadigital.com / support@anrika.co.in</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
