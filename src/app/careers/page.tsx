"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Briefcase,
  Code2,
  Palette,
  TrendingUp,
  Camera,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  MapPin,
  Send,
  HeartHandshake,
  Laptop,
  GraduationCap,
  Award,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ExternalLink,
  Lock,
  DollarSign,
  AlertCircle,
  Loader2,
  UploadCloud,
  FileText,
  X,
} from "lucide-react";
import { JobOpening } from "@/types/careers";

const PERKS = [
  {
    icon: Laptop,
    title: "Premium Tech Arsenal",
    desc: "Top-tier M3/M4 MacBook Pros, 4K displays, and full software subscriptions to craft at your absolute peak.",
  },
  {
    icon: Clock,
    title: "Asynchronous Freedom",
    desc: "Flexible hours built around deep focus blocks. We judge outcomes, craftsmanship, and velocity — never seat time.",
  },
  {
    icon: Award,
    title: "Performance Royalties",
    desc: "Competitive compensation complemented by performance profit shares on client campaign victories.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning Fund",
    desc: "Annual educational budget for design masterclasses, developer summits, books, and creative courses.",
  },
  {
    icon: HeartHandshake,
    title: "Curated Client Roster",
    desc: "Work on ambitious, inspiring projects with visionary founders who value luxury craft and groundbreaking design.",
  },
  {
    icon: Sparkles,
    title: "Culture of Mastery",
    desc: "A collaborative atelier where engineers think like artists, and designers appreciate clean architecture.",
  },
];

export default function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [appliedRole, setAppliedRole] = useState<string>("Senior Full-Stack Web Architect");
  const [appliedJobId, setAppliedJobId] = useState<string>("");

  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [experience, setExperience] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Fetch active jobs from live API
  useEffect(() => {
    async function loadJobs() {
      try {
        const res = await fetch("/api/careers/jobs");
        const data = await res.json();
        if (data.success && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
          if (data.jobs.length > 0) {
            setExpandedJob(data.jobs[0].id);
            setAppliedRole(data.jobs[0].title);
            setAppliedJobId(data.jobs[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load jobs from API, running with defaults:", err);
      } finally {
        setLoadingJobs(false);
      }
    }
    loadJobs();
  }, []);

  const departments = ["All", "Engineering", "Design", "Growth", "Media", "Strategy"];

  const filteredJobs =
    selectedDept === "All"
      ? jobs
      : jobs.filter((job) => job.department === selectedDept);

  const handleApplyClick = (job: JobOpening) => {
    setAppliedRole(job.title);
    setAppliedJobId(job.id);
    const formElement = document.getElementById("application-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setFileError("File exceeds 10MB limit. Please upload a smaller document.");
      return;
    }

    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
      setFileError("Invalid format. Please upload PDF, DOC, or DOCX files.");
      return;
    }

    setResumeFile(file);
  };

  const removeFile = () => {
    setResumeFile(null);
    setFileError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !portfolio) {
      setErrorMessage("Please complete all required fields (Name, Email, and Portfolio/GitHub URL).");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const formData = new FormData();
      formData.append("jobId", appliedJobId || "general-application");
      formData.append("jobTitle", appliedRole);
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("portfolio", portfolio);
      formData.append("experience", experience);
      formData.append("coverNote", coverNote);
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setSubmittedAppId(result.applicationId);
        setResumeFile(null);
        setFileError(null);
      } else {
        setErrorMessage(result.error || "Failed to submit application. Please verify details.");
      }
    } catch (err) {
      setErrorMessage("Network connection error. Please try again or email careers@anrikadigital.com.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 border-b border-[#722F37]/15 relative overflow-hidden bg-white/40">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#722F37]/10 border border-[#722F37]/20 text-[#722F37] text-xs font-semibold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ATELIER CAREERS • EST. 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#342A29] leading-[1.08] max-w-4xl mx-auto">
            Build The Future of <br className="hidden sm:inline" />
            <span className="text-[#722F37] italic font-serif font-normal">Digital Innovation.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#342A29]/80 max-w-2xl mx-auto leading-relaxed">
            We are assembling a collective of passionate software architects, art directors, performance strategists, and cinematic visual artists who believe in creating extraordinary work.
          </p>

          {/* Quick Metrics */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="p-4 rounded-xl bg-white/70 border border-[#722F37]/15 text-center">
              <span className="block text-2xl sm:text-3xl font-black text-[#722F37]">100%</span>
              <span className="text-[11px] uppercase tracking-wider text-[#342A29]/70 font-semibold">Remote & Hybrid</span>
            </div>
            <div className="p-4 rounded-xl bg-white/70 border border-[#722F37]/15 text-center">
              <span className="block text-2xl sm:text-3xl font-black text-[#722F37]">Zero</span>
              <span className="text-[11px] uppercase tracking-wider text-[#342A29]/70 font-semibold">Mediocre Projects</span>
            </div>
            <div className="p-4 rounded-xl bg-white/70 border border-[#722F37]/15 text-center">
              <span className="block text-2xl sm:text-3xl font-black text-[#722F37]">Top 5%</span>
              <span className="text-[11px] uppercase tracking-wider text-[#342A29]/70 font-semibold">Quality Standard</span>
            </div>
            <div className="p-4 rounded-xl bg-white/70 border border-[#722F37]/15 text-center">
              <span className="block text-2xl sm:text-3xl font-black text-[#722F37]">4.9★</span>
              <span className="text-[11px] uppercase tracking-wider text-[#342A29]/70 font-semibold">Atelier Culture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Culture & Perks Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/60 border-b border-[#722F37]/15">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              LIFE AT THE ATELIER
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#342A29]">
              Designed For High Performers
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              We empower craftspeople with autonomy, state-of-the-art tools, and room to produce their career-defining portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm hover:shadow-md transition-all space-y-3 group hover:border-[#722F37]/40"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#722F37]/10 flex items-center justify-center text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#342A29] pt-1">{perk.title}</h3>
                  <p className="text-sm text-[#342A29]/70 leading-relaxed">{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="openings" className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#722F37]/15">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
                  ACTIVE OPPORTUNITIES
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#722F37]/10 text-[#722F37] text-[10px] font-bold">
                  {jobs.length} Positions Available
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
                Explore Open Positions
              </h2>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
                    selectedDept === dept
                      ? "bg-[#722F37] text-white shadow-sm"
                      : "bg-white/80 hover:bg-white text-[#342A29] border border-[#722F37]/20"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Listings Accordion/Cards */}
          <div className="space-y-4">
            {loadingJobs ? (
              <div className="flex items-center justify-center py-16 bg-white/40 rounded-2xl border border-[#722F37]/15">
                <div className="flex items-center gap-3 text-[#722F37]">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm font-semibold tracking-wider">Synchronizing Atelier Positions...</span>
                </div>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-12 bg-white/50 rounded-2xl border border-[#722F37]/15 p-8">
                <p className="text-[#342A29]/70 text-sm">
                  No open positions currently listed under this discipline. You can always submit a spontaneous application below!
                </p>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isExpanded = expandedJob === job.id;
                return (
                  <div
                    key={job.id}
                    className="bg-white rounded-2xl border border-[#722F37]/15 shadow-sm overflow-hidden transition-all duration-200"
                  >
                    {/* Header bar */}
                    <div
                      onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                      className="p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F5EBDD]/30 transition-colors"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-lg sm:text-xl font-bold text-[#342A29]">
                            {job.title}
                          </span>
                          <span className="text-[10px] font-semibold tracking-wider px-2.5 py-0.5 rounded-full bg-[#722F37]/10 text-[#722F37] uppercase">
                            {job.department}
                          </span>
                          {job.salary && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {job.salary}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-[#342A29]/65">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#722F37]" /> {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#722F37]" /> {job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-[#722F37]" /> {job.experience}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplyClick(job);
                          }}
                          className="px-4 py-2 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs font-semibold tracking-wider shadow-sm transition-all"
                        >
                          Apply Now
                        </button>
                        <div className="p-2 text-[#722F37]">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expanded details */}
                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#722F37]/10 bg-[#F5EBDD]/20 space-y-6">
                        <p className="text-sm text-[#342A29]/80 leading-relaxed font-normal">
                          {job.summary}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                              What You Will Lead
                            </h4>
                            <ul className="space-y-2 text-xs text-[#342A29]/80">
                              {job.responsibilities.map((res, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37] shrink-0 mt-0.5" />
                                  <span>{res}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                              What We Expect
                            </h4>
                            <ul className="space-y-2 text-xs text-[#342A29]/80">
                              {job.requirements.map((req, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#722F37] shrink-0 mt-0.5" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleApplyClick(job)}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white text-xs font-semibold tracking-wider transition-all"
                          >
                            <span>Proceed With Application</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="application-form" className="py-16 md:py-24 px-6 md:px-12 bg-white border-t border-[#722F37]/15">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              APPLICATION DOSSIER
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Submit Your Candidacy
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75 max-w-xl mx-auto">
              Share your background, GitHub/portfolio links, and what drives you. We review every application personally within 3 business days.
            </p>
          </div>

          {submittedAppId ? (
            <div className="p-8 sm:p-12 rounded-2xl bg-[#F5EBDD] border border-[#722F37]/30 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#722F37] text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#342A29]">Dossier Received Successfully!</h3>
              <p className="text-sm text-[#342A29]/80 max-w-md mx-auto">
                Thank you for applying for the <strong className="text-[#722F37]">{appliedRole}</strong> position.
              </p>
              <div className="inline-block px-4 py-2 rounded-lg bg-white border border-[#722F37]/20 font-mono text-xs text-[#722F37] font-bold">
                Application Tracking ID: {submittedAppId}
              </div>
              <p className="text-xs text-[#342A29]/65">
                Our talent acquisition team will review your portfolio and dossier within 3 business days.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedAppId(null);
                    setFullName("");
                    setEmail("");
                    setPhone("");
                    setPortfolio("");
                    setExperience("");
                    setCoverNote("");
                    setResumeFile(null);
                    setFileError(null);
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#722F37] text-white text-xs font-semibold tracking-wider hover:bg-[#581d22] transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 bg-[#F5EBDD]/40 p-6 sm:p-10 rounded-2xl border border-[#722F37]/15">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Elena Vance"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Target Role
                  </label>
                  <select
                    value={appliedRole}
                    onChange={(e) => {
                      setAppliedRole(e.target.value);
                      const matchingJob = jobs.find((j) => j.title === e.target.value);
                      if (matchingJob) setAppliedJobId(matchingJob.id);
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] text-sm outline-none focus:border-[#722F37] transition-colors"
                  >
                    {jobs.map((j) => (
                      <option key={j.id} value={j.title}>
                        {j.title} ({j.department})
                      </option>
                    ))}
                    <option value="Spontaneous Application">
                      Spontaneous Application (Other Discipline)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Portfolio / GitHub / LinkedIn URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                    placeholder="https://yourportfolio.com or https://github.com/username"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Years of Relevant Experience
                  </label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 3.5 Years"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  />
                </div>
              </div>

              {/* Resume / CV Upload Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                    Curriculum Vitae / Resume (PDF, DOC, DOCX up to 10MB)
                  </label>
                  <span className="text-[11px] text-[#722F37] font-semibold">Recommended</span>
                </div>

                {!resumeFile ? (
                  <label className="border-2 border-dashed border-[#722F37]/30 hover:border-[#722F37] rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-white/70 hover:bg-white transition-all group">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="w-12 h-12 rounded-full bg-[#722F37]/10 text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white flex items-center justify-center mb-2 transition-colors">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#342A29]">
                      Click to upload resume or drag and drop
                    </span>
                    <span className="text-[11px] text-[#342A29]/60 mt-1">
                      PDF, DOC, or DOCX documents up to 10MB
                    </span>
                  </label>
                ) : (
                  <div className="p-4 rounded-xl bg-white border border-[#722F37]/30 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#722F37]/10 text-[#722F37] flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#342A29] truncate max-w-[200px] sm:max-w-xs">
                          {resumeFile.name}
                        </p>
                        <p className="text-[10px] text-[#342A29]/60">
                          {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for transmission
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="p-1.5 rounded-lg text-[#342A29]/60 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {fileError && (
                  <p className="text-xs text-red-600 flex items-center gap-1.5 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{fileError}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Cover Note / Introduction
                </label>
                <textarea
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Tell us what draws you to Anrika Digital Innovation, your proudest technical or creative achievements, and how you see yourself contributing..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] disabled:opacity-60 text-[#F5EBDD] hover:text-white text-sm font-semibold tracking-wider transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Dossier...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Application</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Direct recruitment contact note */}
          <div className="mt-12 text-center p-6 rounded-2xl border border-dashed border-[#722F37]/25 bg-white/50">
            <p className="text-xs text-[#342A29]/75">
              Direct recruitment questions or portfolio inquiries? Reach out to{" "}
              <a
                href="mailto:careers@anrikadigital.com"
                className="font-bold text-[#722F37] underline decoration-1 hover:text-[#581d22]"
              >
                careers@anrikadigital.com
              </a>{" "}
              or WhatsApp us at{" "}
              <a
                href="https://wa.me/917845985551?text=Hello%20ANRIKA%20Talent%20Team"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#722F37] underline decoration-1 hover:text-[#581d22]"
              >
                +91 78459 85551
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
