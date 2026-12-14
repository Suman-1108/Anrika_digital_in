"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Users,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ApplicationForm from "@/components/careers/ApplicationForm";
import { INITIAL_FALLBACK_JOBS } from "@/components/careers/CareersData";
import { JobOpening } from "@/types/careers";
import { getCareerJobBySlug, getCareerJobs } from "@/services/career.service";

export default function CareerJobDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";

  const [job, setJob] = useState<JobOpening | null>(null);
  const [allJobs, setAllJobs] = useState<JobOpening[]>(INITIAL_FALLBACK_JOBS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [detailRes, listRes] = await Promise.all([
          getCareerJobBySlug(slug),
          getCareerJobs(false),
        ]);
        if (active && listRes.success && Array.isArray(listRes.jobs)) {
          setAllJobs(listRes.jobs);
        }
        if (active && detailRes.success && detailRes.job) {
          setJob(detailRes.job);
        } else if (active) {
          const fallbackMatch = INITIAL_FALLBACK_JOBS.find(
            (j) => j.slug === slug || j.id === slug
          );
          if (fallbackMatch) {
            setJob(fallbackMatch);
          } else {
            setError(detailRes.error || "Position not found.");
          }
        }
      } catch {
        const fallbackMatch = INITIAL_FALLBACK_JOBS.find(
          (j) => j.slug === slug || j.id === slug
        );
        if (active && fallbackMatch) {
          setJob(fallbackMatch);
        } else if (active) {
          setError("Unable to load position details.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    if (slug) load();
    return () => {
      active = false;
    };
  }, [slug]);

  const workModes =
    job && Array.isArray(job.workModes) && job.workModes.length > 0
      ? job.workModes
      : (["Remote", "Onsite"] as const);

  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      <div className="pt-28 pb-16 px-6 md:px-12 max-w-5xl mx-auto space-y-8">
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#722F37] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Careers & Open Positions</span>
        </Link>

        {loading ? (
          <div className="p-16 rounded-3xl bg-white border border-[#722F37]/15 flex items-center justify-center gap-3 text-[#722F37]">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm font-semibold">Loading Position Specification...</span>
          </div>
        ) : error || !job ? (
          <div className="p-12 rounded-3xl bg-white border border-[#722F37]/15 text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#342A29]">Position Not Found</h1>
            <p className="text-sm text-[#342A29]/70">{error || "This opening is no longer active."}</p>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#722F37] text-white text-xs font-semibold"
            >
              <span>View Current Openings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-[#722F37]/20 shadow-sm overflow-hidden">
            <div className="p-8 sm:p-10 bg-[#F5EBDD]/50 border-b border-[#722F37]/15 space-y-4">
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#722F37]/10 text-[#722F37]">
                {job.department}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#342A29]/80">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock className="w-4 h-4 text-[#722F37]" />
                  {job.type}
                </span>
                {workModes.includes("Remote") && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#722F37]/20 font-medium">
                    <Globe className="w-3.5 h-3.5 text-[#722F37]" />
                    Remote Available
                  </span>
                )}
                {workModes.includes("Onsite") && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#722F37]/20 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-[#722F37]" />
                    Onsite Available
                  </span>
                )}
                {job.experience && (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Briefcase className="w-4 h-4 text-[#722F37]" />
                    {job.experience}
                  </span>
                )}
                {job.openingsCount ? (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4 text-[#722F37]" />
                    {job.openingsCount} Opening{job.openingsCount > 1 ? "s" : ""}
                  </span>
                ) : null}
                {job.applicationDeadline ? (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-[#722F37]" />
                    Apply by {new Date(job.applicationDeadline).toLocaleDateString()}
                  </span>
                ) : null}
                {job.salary ? (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                    {job.salary}
                  </span>
                ) : null}
              </div>

              <div className="pt-2">
                <a
                  href="#application-form"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white text-xs sm:text-sm font-semibold tracking-wider transition-all shadow-sm"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-8 text-sm text-[#342A29]/85">
              <div className="space-y-2">
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                  Job Description
                </h2>
                <p className="text-base leading-relaxed text-[#342A29]">{job.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#F5EBDD]/35 border border-[#722F37]/15 space-y-3">
                  <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                    Responsibilities
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {job.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5EBDD]/35 border border-[#722F37]/15 space-y-3">
                  <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                    Requirements
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {job.requirements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {Array.isArray(job.preferredSkills) && job.preferredSkills.length > 0 && (
                <div className="space-y-2.5">
                  <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                    Preferred Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {job.preferredSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-full bg-[#F5EBDD]/50 border border-[#722F37]/20 text-xs font-semibold text-[#342A29]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-5 rounded-2xl bg-white border border-dashed border-[#722F37]/30 space-y-1.5">
                <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                  Application Instructions
                </h2>
                <p className="text-sm text-[#342A29]/75 leading-relaxed">
                  Complete the application form directly below with your resume attached (PDF, DOC, or DOCX) and select either Remote or Onsite as your preferred work mode. No candidate account is needed.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {job && (
        <ApplicationForm
          jobs={allJobs}
          selectedRole={job.title}
          selectedJobId={job.id}
        />
      )}

      <Footer />
    </main>
  );
}
