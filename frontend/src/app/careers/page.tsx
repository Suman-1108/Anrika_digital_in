"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Briefcase,
  TrendingUp,
  BookOpen,
  Users,
  Sparkles,
  Clock,
  Globe,
  Building2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Eye,
  Instagram,
  ExternalLink,
  Laptop,
  MessageSquare,
  FileCheck2,
  Award,
  UserPlus,
  Loader2,
  Send,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CornerOrnament } from "@/components/cinematic/BotanicalDecorations";
import JobDetailModal from "@/components/careers/JobDetailModal";
import InstagramSection from "@/components/careers/InstagramSection";
import ApplicationForm from "@/components/careers/ApplicationForm";
import {
  CAREERS_FAQS,
  CULTURE_PILLARS,
  INITIAL_FALLBACK_JOBS,
  LIFE_AT_ANRIKA_GALLERY,
  OFFICIAL_INSTAGRAM_URL,
  RECRUITMENT_STEPS,
  WHY_WORK_CARDS,
} from "@/components/careers/CareersData";
import { JobOpening } from "@/types/careers";
import { getCareerJobs } from "@/services/career.service";

type FilterOption =
  | "All Positions"
  | "Sales & Business Development"
  | "Customer Relationship Management"
  | "Remote"
  | "Onsite";

const FILTER_TABS: FilterOption[] = [
  "All Positions",
  "Sales & Business Development",
  "Customer Relationship Management",
  "Remote",
  "Onsite",
];

const WHY_ICONS = [TrendingUp, BookOpen, Users, Sparkles];
const PROCESS_ICONS = [Send, FileCheck2, MessageSquare, Award, UserPlus];

export default function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>(INITIAL_FALLBACK_JOBS);
  const [loadingJobs, setLoadingJobs] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Positions");
  const [detailJob, setDetailJob] = useState<JobOpening | null>(null);
  const [appliedRole, setAppliedRole] = useState<string>("Telecaller");
  const [appliedJobId, setAppliedJobId] = useState<string>("telecaller");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    let mounted = true;
    async function loadJobs() {
      try {
        const data = await getCareerJobs(false);
        if (mounted && data.success && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
          if (data.jobs.length > 0) {
            setAppliedRole(data.jobs[0].title);
            setAppliedJobId(data.jobs[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to fetch jobs from backend API:", err);
      } finally {
        if (mounted) setLoadingJobs(false);
      }
    }
    loadJobs();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredJobs = useMemo(() => {
    if (activeFilter === "All Positions") return jobs;
    if (activeFilter === "Remote" || activeFilter === "Onsite") {
      return jobs.filter((job) => {
        const modes =
          Array.isArray(job.workModes) && job.workModes.length > 0
            ? job.workModes
            : job.location
                .split("/")
                .map((m) => m.trim())
                .filter(Boolean);
        return (
          modes.some((m) => m.toLowerCase() === activeFilter.toLowerCase()) ||
          job.location.toLowerCase().includes(activeFilter.toLowerCase())
        );
      });
    }
    return jobs.filter((job) => job.department === activeFilter);
  }, [jobs, activeFilter]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleApplyForJob = (job: JobOpening) => {
    setAppliedRole(job.title);
    setAppliedJobId(job.id);
    scrollToElement("application-form");
  };

  const handleGeneralApplication = () => {
    setAppliedRole("General Application");
    setAppliedJobId("general-application");
    scrollToElement("application-form");
  };

  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6]">
      <Navbar />

      {/* ================= SECTION 1 – HERO ================= */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-24 px-6 md:px-12 bg-[#F5EBDD]/70 border-b border-[#722F37]/15 relative overflow-hidden">
        {/* Subtle Architectural Watermark & Corner Ornaments */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 w-[560px] h-[560px] rounded-full border border-[#722F37]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[420px] h-[420px] rounded-full border border-dashed border-[#722F37]/15"
        />
        <CornerOrnament position="top-left" className="hidden md:block absolute top-24 left-8" />
        <CornerOrnament position="top-right" className="hidden md:block absolute top-24 right-8" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-12 md:space-y-14">
          {/* Editorial Masthead */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-4xl mx-auto space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#722F37]/20 text-[#722F37] text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CAREERS AT ANRIKA DIGITAL INNOVATION</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#342A29] leading-[1.06]">
              Build Your Future{" "}
              <span className="relative inline-block text-[#722F37] italic font-serif font-normal">
                With Anrika.
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-full bg-[#722F37]/35 mt-1 rounded-full"
                />
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#342A29]/80 max-w-2xl mx-auto leading-relaxed">
              Be part of a growing team where innovation, creativity and collaboration create opportunities to build meaningful digital experiences.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToElement("openings")}
                className="px-7 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs sm:text-sm font-semibold tracking-wider transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Explore Open Positions</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToElement("work-culture")}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-[#E8DCC6]/50 border border-[#722F37]/30 text-[#722F37] text-xs sm:text-sm font-semibold tracking-wider transition-all"
              >
                Discover Our Culture
              </button>
            </div>
          </motion.div>

          {/* Architectural 3-Panel Studio Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-end max-w-6xl mx-auto"
          >
            {/* Left Editorial Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block md:col-span-3"
            >
              <div className="p-2 rounded-3xl bg-white border border-[#722F37]/20 shadow-md">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#342A29]/10">
                  <Image
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1000&auto=format&fit=crop"
                    alt="Digital team collaboration workspace"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-2.5 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold text-[#342A29]/75">
                  <span>Collaboration</span>
                  <span className="text-[#722F37]">Remote & Onsite</span>
                </div>
              </div>
            </motion.div>

            {/* Center Arched Hero Frame */}
            <div className="md:col-span-6">
              <div className="p-2.5 sm:p-3 rounded-t-[10rem] rounded-b-3xl bg-white border border-[#722F37]/25 shadow-xl relative">
                <div className="relative aspect-[16/11] sm:aspect-[16/10] rounded-t-[9.25rem] rounded-b-2xl overflow-hidden bg-[#342A29]/10">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop"
                    alt="Creative studio collaboration session at Anrika Digital Innovation"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#342A29]/70 via-[#342A29]/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 text-white">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#E8DCC6]">
                        CURRENTLY HIRING
                      </p>
                      <p className="text-sm sm:text-base font-bold">
                        Telecaller & CRM Executive
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToElement("openings")}
                      className="px-4 py-1.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] text-xs font-bold tracking-wider transition-colors shadow-sm"
                    >
                      {jobs.length} Open Role{jobs.length === 1 ? "" : "s"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Card */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block md:col-span-3"
            >
              <div className="p-2 rounded-3xl bg-[#722F37] border border-[#722F37] shadow-md text-[#F5EBDD]">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#342A29]/20">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop"
                    alt="Modern studio office environment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="px-2.5 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold">
                  <span>Flexible Modes</span>
                  <span className="text-[#E8DCC6]">Full-Time</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 2 – WHY WORK WITH US ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/60 border-b border-[#722F37]/15">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              WHY WORK WITH US
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#342A29]">
              Growing Together With Purpose
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              We focus on clear communication, supportive mentorship, and meaningful client work across our growing digital teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_WORK_CARDS.map((card, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm hover:shadow-md hover:border-[#722F37]/35 transition-all space-y-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#722F37]/10 text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#342A29]">{card.title}</h3>
                  <p className="text-sm text-[#342A29]/75 leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 3 – OUR WORK CULTURE ================= */}
      <section
        id="work-culture"
        className="py-16 md:py-24 px-6 md:px-12 bg-white border-b border-[#722F37]/15"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#722F37]/20 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
                alt="Modern digital workspace and collaborative studio culture"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
                OUR WORK CULTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#342A29]">
                Built Around Collaboration, Clarity, and Respect
              </h2>
              <p className="text-sm sm:text-base text-[#342A29]/75 leading-relaxed">
                At Anrika Digital Innovation, strong client partnerships begin with dependable internal habits. Every role contributes to how we communicate, learn, and deliver digital services.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CULTURE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={`p-5 rounded-2xl bg-[#F5EBDD]/45 border border-[#722F37]/15 space-y-2 ${
                    idx === CULTURE_PILLARS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                    <h3 className="text-base font-bold text-[#342A29]">{pillar.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#342A29]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4 – LIFE AT ANRIKA ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#E8DCC6] border-b border-[#722F37]/15">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
                LIFE AT ANRIKA
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
                Inside Our Studio Environment
              </h2>
            </div>
            <p className="text-sm text-[#342A29]/75 max-w-md">
              Visual glimpses showcasing the creative spaces, collaborative workflows, and daily focus behind our studio environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIFE_AT_ANRIKA_GALLERY.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group rounded-2xl overflow-hidden bg-white border border-[#722F37]/15 shadow-sm flex flex-col ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-[#342A29]/10">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <h3 className="text-base font-bold text-[#342A29]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#342A29]/70">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5 – CURRENT JOB OPENINGS ================= */}
      <section
        id="openings"
        className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/60 border-b border-[#722F37]/15"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#722F37]/15">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
                  CURRENT JOB OPENINGS
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#722F37]/10 text-[#722F37] text-xs font-bold">
                  {filteredJobs.length} Opening{filteredJobs.length === 1 ? "" : "s"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
                Explore Open Positions
              </h2>
            </div>

            {/* Job Filters */}
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                    activeFilter === tab
                      ? "bg-[#722F37] text-white shadow-sm"
                      : "bg-white hover:bg-white/90 text-[#342A29] border border-[#722F37]/20 hover:border-[#722F37]/50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loadingJobs ? (
            <div className="flex items-center justify-center py-16 bg-white/60 rounded-2xl border border-[#722F37]/15">
              <div className="flex items-center gap-3 text-[#722F37]">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-sm font-semibold tracking-wide">
                  Loading Open Positions...
                </span>
              </div>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-14 px-6 bg-white rounded-2xl border border-[#722F37]/15 space-y-4">
              <p className="text-sm sm:text-base text-[#342A29]/75">
                No positions currently match the selected filter. You can view all positions or submit a General Application below.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("All Positions")}
                className="px-6 py-2.5 rounded-full bg-[#722F37] text-white text-xs font-semibold tracking-wider"
              >
                Show All Positions
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => {
                const workModes =
                  Array.isArray(job.workModes) && job.workModes.length > 0
                    ? job.workModes
                    : (["Remote", "Onsite"] as const);
                const skills = Array.isArray(job.preferredSkills)
                  ? job.preferredSkills
                  : [];

                return (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4 }}
                    className="p-6 sm:p-8 rounded-3xl bg-white border border-[#722F37]/20 shadow-sm hover:shadow-md hover:border-[#722F37]/40 transition-all flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      {/* Title & Department */}
                      <div className="space-y-2">
                        <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#722F37]/10 text-[#722F37]">
                          {job.department}
                        </span>
                        <h3 className="text-2xl font-bold text-[#342A29] tracking-tight">
                          {job.title}
                        </h3>
                      </div>

                      {/* Metadata Badges */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#342A29]/80">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBDD]/60 border border-[#722F37]/15 font-medium">
                          <Clock className="w-3.5 h-3.5 text-[#722F37]" />
                          {job.type}
                        </span>
                        {workModes.includes("Remote") && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBDD]/60 border border-[#722F37]/15 font-medium">
                            <Globe className="w-3.5 h-3.5 text-[#722F37]" />
                            Remote
                          </span>
                        )}
                        {workModes.includes("Onsite") && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EBDD]/60 border border-[#722F37]/15 font-medium">
                            <Building2 className="w-3.5 h-3.5 text-[#722F37]" />
                            Onsite
                          </span>
                        )}
                        {job.experience && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#722F37]/20 font-medium">
                            <Briefcase className="w-3.5 h-3.5 text-[#722F37]" />
                            {job.experience}
                          </span>
                        )}
                      </div>

                      {/* Short Description */}
                      <p className="text-sm text-[#342A29]/80 leading-relaxed">
                        {job.summary}
                      </p>

                      {/* Skills */}
                      {skills.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <p className="text-[11px] font-bold tracking-wider uppercase text-[#722F37]">
                            Key Skills
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {skills.map((skill, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-lg bg-[#F5EBDD]/50 border border-[#722F37]/15 text-xs text-[#342A29] font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-[#722F37]/10 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setDetailJob(job)}
                        className="flex-1 min-w-[140px] px-4 py-2.5 rounded-full bg-white hover:bg-[#F5EBDD] border border-[#722F37]/30 text-[#722F37] text-xs font-semibold tracking-wider transition-colors inline-flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleApplyForJob(job)}
                        className="flex-1 min-w-[140px] px-5 py-2.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white text-xs font-semibold tracking-wider transition-all shadow-sm inline-flex items-center justify-center gap-1.5"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= SECTION 7 – REMOTE & ONSITE WORK OPTIONS ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-white border-b border-[#722F37]/15">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              WORK ARRANGEMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Remote & Onsite Work Options
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              Choose the work mode that fits your situation best—both arrangements maintain clear communication and team coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-[#F5EBDD]/45 border border-[#722F37]/20 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#722F37] text-white flex items-center justify-center">
                <Laptop className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#342A29]">Remote</h3>
                <p className="text-sm text-[#342A29]/75">
                  Structured remote coordination enabling productive collaboration from your location.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-[#342A29]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Remote work opportunities</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Digital communication</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Online collaboration</span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5EBDD]/45 border border-[#722F37]/20 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#342A29] text-[#E8DCC6] flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#342A29]">Onsite</h3>
                <p className="text-sm text-[#342A29]/75">
                  In-person coordination alongside our team for hands-on daily collaboration.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-[#342A29]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Office-based work</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Team interaction</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#722F37] shrink-0" />
                  <span>Direct collaboration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 8 – RECRUITMENT PROCESS ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#E8DCC6]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              RECRUITMENT PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              From Application to Onboarding
            </h2>
            <p className="text-sm sm:text-base text-[#342A29]/75">
              A clear, five-step evaluation process built to help you showcase your strengths respectfully and transparently.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {RECRUITMENT_STEPS.map((item, idx) => {
              const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="p-6 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm flex flex-col justify-between gap-4 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#722F37]/10 text-[#722F37]">
                      STEP {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#F5EBDD] text-[#722F37] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#342A29]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#342A29]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 9 – INSTAGRAM INTEGRATION ================= */}
      <InstagramSection />

      {/* ================= SECTION 10 – GENERAL APPLICATION CALLOUT ================= */}
      <section className="py-12 px-6 md:px-12 bg-white border-t border-[#722F37]/15">
        <div className="max-w-4xl mx-auto p-7 sm:p-9 rounded-3xl bg-[#F5EBDD]/55 border border-[#722F37]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#722F37]">
              GENERAL APPLICATION
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#342A29]">
              Do Not See Your Exact Role Listed Yet?
            </h3>
            <p className="text-sm text-[#342A29]/75 leading-relaxed">
              Submit your profile and resume under our General Application track so our recruitment team can consider you for upcoming roles.
            </p>
          </div>
          <button
            type="button"
            onClick={handleGeneralApplication}
            className="px-6 py-3 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white text-xs sm:text-sm font-semibold tracking-wider transition-all shadow-sm shrink-0 inline-flex items-center gap-2"
          >
            <span>Submit General Profile</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ================= SECTION 3 / FORM – APPLICATION FORM ================= */}
      <ApplicationForm
        jobs={jobs}
        selectedRole={appliedRole}
        selectedJobId={appliedJobId}
        onRoleChange={(roleTitle, jobId) => {
          setAppliedRole(roleTitle);
          setAppliedJobId(jobId);
        }}
      />

      {/* ================= SECTION 11 – CAREERS FAQ ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#F5EBDD]/60 border-t border-[#722F37]/15">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
              CAREERS FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {CAREERS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-[#722F37]/15 shadow-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5EBDD]/25 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#342A29]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#722F37] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#722F37] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#342A29]/80 leading-relaxed border-t border-[#722F37]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 12 – FINAL CTA ================= */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#722F37] text-[#F5EBDD]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-[#E8DCC6]/80">
            ANRIKA CAREERS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your Next Opportunity Starts Here.
          </h2>
          <p className="text-sm sm:text-base text-[#F5EBDD]/85 max-w-xl mx-auto">
            Ready to bring your communication, organization, and collaborative energy to Anrika Digital Innovation?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollToElement("application-form")}
              className="px-7 py-3.5 rounded-full bg-[#E8DCC6] hover:bg-white text-[#722F37] text-xs sm:text-sm font-bold tracking-wider transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={OFFICIAL_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full border border-[#E8DCC6]/50 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold tracking-wider transition-all inline-flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Us on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6 – INDIVIDUAL JOB DETAIL MODAL ================= */}
      <JobDetailModal
        job={detailJob}
        onClose={() => setDetailJob(null)}
        onApply={handleApplyForJob}
      />

      <Footer />
    </main>
  );
}
