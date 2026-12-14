"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  X,
  Briefcase,
  Clock,
  Globe,
  Building2,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Calendar,
  Users,
} from "lucide-react";
import { JobOpening } from "@/types/careers";

interface JobDetailModalProps {
  job: JobOpening | null;
  onClose: () => void;
  onApply: (job: JobOpening) => void;
}

export default function JobDetailModal({ job, onClose, onApply }: JobDetailModalProps) {
  useEffect(() => {
    if (!job) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [job, onClose]);

  if (!job) return null;

  const workModes =
    Array.isArray(job.workModes) && job.workModes.length > 0
      ? job.workModes
      : (["Remote", "Onsite"] as const);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-white rounded-3xl border border-[#722F37]/25 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 sm:p-8 bg-[#F5EBDD]/50 border-b border-[#722F37]/15 flex items-start justify-between gap-4">
          <div className="space-y-2.5">
            <span className="inline-block text-[11px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-[#722F37]/10 text-[#722F37]">
              {job.department}
            </span>
            <h2
              id="job-modal-title"
              className="text-2xl sm:text-3xl font-bold text-[#342A29] tracking-tight"
            >
              {job.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#342A29]/75 pt-1">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#722F37]" />
                {job.type}
              </span>
              {workModes.includes("Remote") && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#722F37]/20 font-medium">
                  <Globe className="w-3 h-3 text-[#722F37]" />
                  Remote Available
                </span>
              )}
              {workModes.includes("Onsite") && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#722F37]/20 font-medium">
                  <Building2 className="w-3 h-3 text-[#722F37]" />
                  Onsite Available
                </span>
              )}
              {job.experience && (
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Briefcase className="w-3.5 h-3.5 text-[#722F37]" />
                  {job.experience}
                </span>
              )}
              {job.openingsCount ? (
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Users className="w-3.5 h-3.5 text-[#722F37]" />
                  {job.openingsCount} Opening{job.openingsCount > 1 ? "s" : ""}
                </span>
              ) : null}
              {job.applicationDeadline ? (
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#722F37]" />
                  Apply by {new Date(job.applicationDeadline).toLocaleDateString()}
                </span>
              ) : null}
              {job.salary ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                  {job.salary}
                </span>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white border border-[#722F37]/15 text-[#722F37] hover:bg-[#722F37] hover:text-white transition-colors shrink-0"
            aria-label="Close job details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 text-sm text-[#342A29]/85">
          {/* Job Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
              Job Description
            </h3>
            <p className="leading-relaxed text-sm sm:text-base text-[#342A29]">{job.summary}</p>
          </div>

          {/* Responsibilities & Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-[#F5EBDD]/35 border border-[#722F37]/15 space-y-3">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                Responsibilities
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {job.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#F5EBDD]/35 border border-[#722F37]/15 space-y-3">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                Requirements
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {job.requirements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Preferred Skills */}
          {Array.isArray(job.preferredSkills) && job.preferredSkills.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
                Preferred Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.preferredSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white border border-[#722F37]/20 text-xs font-semibold text-[#342A29]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Application Instructions */}
          <div className="p-5 rounded-2xl bg-white border border-dashed border-[#722F37]/30 space-y-1.5">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#722F37]">
              Application Instructions
            </h3>
            <p className="text-xs sm:text-sm text-[#342A29]/75 leading-relaxed">
              Submit your profile directly via the application form on this page (no account required). Indicate your preferred work mode ({workModes.join(" or ")}), attach your updated resume in PDF/DOC/DOCX format, and retain your Application Reference Number for status enquiries.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:px-8 bg-[#F5EBDD]/40 border-t border-[#722F37]/15 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/careers/${encodeURIComponent(job.slug || job.id)}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline"
          >
            <span>Open Dedicated Role Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#722F37]/25 text-xs font-semibold text-[#342A29] hover:bg-white transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(job);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white text-xs font-semibold tracking-wider shadow-sm transition-all"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
