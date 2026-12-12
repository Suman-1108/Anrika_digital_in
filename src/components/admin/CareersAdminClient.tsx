"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  Users,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  MapPin,
  ExternalLink,
  Lock,
  Unlock,
  Search,
  Download,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  X,
  Loader2,
  Sparkles,
  Shield,
  KeyRound,
  FileText,
} from "lucide-react";
import { JobOpening, JobApplication, JobDepartment, JobStatus, ApplicationStatus } from "@/types/careers";

interface CareersAdminClientProps {
  adminSlug: string;
}

export default function CareersAdminClient({ adminSlug }: CareersAdminClientProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"jobs" | "applications">("jobs");
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters & Search
  const [jobSearch, setJobSearch] = useState("");
  const [jobDeptFilter, setJobDeptFilter] = useState<string>("All");
  const [jobStatusFilter, setJobStatusFilter] = useState<string>("All");

  const [appSearch, setAppSearch] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState<string>("All");

  // Job Modal State
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobOpening | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Job Form Fields
  const [formTitle, setFormTitle] = useState("");
  const [formDept, setFormDept] = useState<JobDepartment>("Engineering");
  const [formLocation, setFormLocation] = useState("Remote / Hybrid");
  const [formType, setFormType] = useState("Full-Time");
  const [formExperience, setFormExperience] = useState("2+ Years");
  const [formSalary, setFormSalary] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formResponsibilities, setFormResponsibilities] = useState("");
  const [formRequirements, setFormRequirements] = useState("");
  const [formStatus, setFormStatus] = useState<JobStatus>("active");

  // Expandable state for candidate cover notes & internal notes
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
  const [adminNotesMap, setAdminNotesMap] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Check authentication from session
  useEffect(() => {
    const saved = sessionStorage.getItem(`anrika_auth_${adminSlug}`);
    if (saved === "true") {
      setIsAuthenticated(true);
    }
  }, [adminSlug]);

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobsRes, appsRes] = await Promise.all([
        fetch("/api/careers/jobs?all=true"),
        fetch("/api/careers/applications"),
      ]);

      const jobsData = await jobsRes.json();
      const appsData = await appsRes.json();

      if (jobsData.success) {
        setJobs(jobsData.jobs || []);
      }
      if (appsData.success) {
        setApplications(appsData.applications || []);
        const noteObj: Record<string, string> = {};
        (appsData.applications || []).forEach((app: JobApplication) => {
          noteObj[app.id] = app.adminNotes || "";
        });
        setAdminNotesMap(noteObj);
      }
    } catch (err) {
      console.error("Error loading admin data:", err);
      showToast("Error connecting to server. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode) {
      setAuthError("Please enter the admin passcode.");
      return;
    }

    setAuthLoading(true);
    setAuthError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem(`anrika_auth_${adminSlug}`, "true");
        setAuthError("");
      } else {
        setAuthError(data.error || "Incorrect Atelier Passcode.");
      }
    } catch (err) {
      setAuthError("Network connection error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem(`anrika_auth_${adminSlug}`);
  };

  // Modal Open for Create
  const openCreateJobModal = () => {
    setEditingJob(null);
    setFormTitle("");
    setFormDept("Engineering");
    setFormLocation("Remote / Hybrid");
    setFormType("Full-Time");
    setFormExperience("2+ Years");
    setFormSalary("$85,000 - $120,000");
    setFormSummary("");
    setFormResponsibilities("");
    setFormRequirements("");
    setFormStatus("active");
    setModalError(null);
    setIsJobModalOpen(true);
  };

  // Modal Open for Edit
  const openEditJobModal = (job: JobOpening) => {
    setEditingJob(job);
    setFormTitle(job.title);
    setFormDept(job.department);
    setFormLocation(job.location);
    setFormType(job.type);
    setFormExperience(job.experience);
    setFormSalary(job.salary || "");
    setFormSummary(job.summary);
    setFormResponsibilities(job.responsibilities.join("\n"));
    setFormRequirements(job.requirements.join("\n"));
    setFormStatus(job.status);
    setModalError(null);
    setIsJobModalOpen(true);
  };

  // Submit Job (Create or Edit)
  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formSummary) {
      setModalError("Position Title and Summary are required.");
      return;
    }

    setModalLoading(true);
    setModalError(null);

    const payload = {
      title: formTitle,
      department: formDept,
      location: formLocation,
      type: formType,
      experience: formExperience,
      salary: formSalary,
      summary: formSummary,
      responsibilities: formResponsibilities.split("\n").filter((r) => r.trim().length > 0),
      requirements: formRequirements.split("\n").filter((r) => r.trim().length > 0),
      status: formStatus,
    };

    try {
      if (editingJob) {
        const res = await fetch(`/api/careers/jobs/${editingJob.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (res.ok && result.success) {
          showToast(`Position '${formTitle}' updated successfully.`);
          setIsJobModalOpen(false);
          fetchData();
        } else {
          setModalError(result.error || "Failed to update position.");
        }
      } else {
        const res = await fetch("/api/careers/jobs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (res.ok && result.success) {
          showToast(`Position '${formTitle}' published successfully.`);
          setIsJobModalOpen(false);
          fetchData();
        } else {
          setModalError(result.error || "Failed to create position.");
        }
      }
    } catch (err) {
      setModalError("Server communication error. Please try again.");
    } finally {
      setModalLoading(false);
    }
  };

  // Toggle Job Status (active <-> draft)
  const handleToggleJobStatus = async (job: JobOpening) => {
    const nextStatus: JobStatus = job.status === "active" ? "draft" : "active";
    try {
      const res = await fetch(`/api/careers/jobs/${job.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        showToast(`Position '${job.title}' marked as ${nextStatus.toUpperCase()}.`);
        fetchData();
      }
    } catch (err) {
      showToast("Failed to change position status.");
    }
  };

  // Delete Job
  const handleDeleteJob = async (job: JobOpening) => {
    if (!confirm(`Are you certain you want to permanently delete '${job.title}'?`)) return;

    try {
      const res = await fetch(`/api/careers/jobs/${job.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToast(`Position '${job.title}' deleted.`);
        fetchData();
      }
    } catch (err) {
      showToast("Failed to delete position.");
    }
  };

  // Update Application Status
  const handleUpdateAppStatus = async (id: string, newStatus: ApplicationStatus) => {
    try {
      const res = await fetch(`/api/careers/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        showToast(`Candidate status updated to '${newStatus.toUpperCase()}'.`);
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
        );
      }
    } catch (err) {
      showToast("Failed to update candidate status.");
    }
  };

  // Save Admin Internal Note
  const handleSaveAdminNote = async (id: string) => {
    setSavingNoteId(id);
    try {
      const note = adminNotesMap[id] || "";
      const res = await fetch(`/api/careers/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: note }),
      });
      if (res.ok) {
        showToast("Reviewer notes saved.");
      }
    } catch (err) {
      showToast("Failed to save reviewer notes.");
    } finally {
      setSavingNoteId(null);
    }
  };

  // Delete Application
  const handleDeleteApplication = async (app: JobApplication) => {
    if (!confirm(`Permanently delete dossier for candidate ${app.fullName}?`)) return;

    try {
      const res = await fetch(`/api/careers/applications/${app.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToast("Candidate application deleted.");
        setApplications((prev) => prev.filter((a) => a.id !== app.id));
      }
    } catch (err) {
      showToast("Failed to delete dossier.");
    }
  };

  // Export Applications to CSV
  const handleExportCSV = () => {
    if (applications.length === 0) {
      showToast("No candidate applications available to export.");
      return;
    }

    const headers = [
      "Application ID",
      "Candidate Name",
      "Email Address",
      "Phone",
      "Target Role",
      "Status",
      "Portfolio Link",
      "Experience",
      "Submitted At",
      "Reviewer Notes",
    ];

    const rows = applications.map((a) => [
      `"${a.id}"`,
      `"${a.fullName.replace(/"/g, '""')}"`,
      `"${a.email}"`,
      `"${a.phone || ""}"`,
      `"${a.jobTitle.replace(/"/g, '""')}"`,
      `"${a.status}"`,
      `"${a.portfolio || ""}"`,
      `"${a.experience || ""}"`,
      `"${new Date(a.createdAt).toLocaleString()}"`,
      `"${(a.adminNotes || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `anrika_candidates_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Candidate database exported to CSV.");
  };

  // Filtered lists
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
      job.summary.toLowerCase().includes(jobSearch.toLowerCase()) ||
      job.department.toLowerCase().includes(jobSearch.toLowerCase());
    const matchesDept = jobDeptFilter === "All" || job.department === jobDeptFilter;
    const matchesStatus = jobStatusFilter === "All" || job.status === jobStatusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.fullName.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.email.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(appSearch.toLowerCase());
    const matchesStatus = appStatusFilter === "All" || app.status === appStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Analytics Metrics
  const totalJobsCount = jobs.length;
  const activeJobsCount = jobs.filter((j) => j.status === "active").length;
  const totalAppsCount = applications.length;
  const newAppsCount = applications.filter((a) => a.status === "new").length;
  const shortlistedCount = applications.filter((a) => a.status === "shortlisted").length;

  // ---------------- AUTHENTICATION GATE ---------------- //
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] flex items-center justify-center p-6 selection:bg-[#722F37] selection:text-[#E8DCC6]">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#722F37]/20 p-8 sm:p-10 shadow-2xl space-y-6 text-center">
          <div className="relative w-14 h-14 mx-auto rounded-full overflow-hidden shadow-sm border border-[#722F37]/30 bg-[#722F37] ring-4 ring-[#722F37]/15 flex items-center justify-center">
            <Image
              src="/images/logo_emblem.png"
              alt="ANRIKA Crest"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#722F37]">
              ATELIER TALENT PORTAL
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-[#342A29]">
              Careers Admin Console
            </h1>
            <p className="text-xs text-[#342A29]/70">
              Private gateway for authorized atelier leadership.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                Atelier Passcode
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode..."
                  className="w-full px-4 py-3 rounded-xl bg-[#F5EBDD]/40 border border-[#722F37]/25 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                  autoFocus
                />
                <Lock className="w-4 h-4 text-[#722F37]/50 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] disabled:opacity-60 text-[#F5EBDD] font-semibold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Unlock Console</span>
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-[#722F37]/10">
            <Link
              href="/careers"
              className="text-xs text-[#722F37] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>← Return to Public Site</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ---------------- AUTHENTICATED ADMIN DASHBOARD ---------------- //
  return (
    <main className="min-h-screen bg-[#E8DCC6] text-[#342A29] selection:bg-[#722F37] selection:text-[#E8DCC6] pb-24">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-[#722F37] text-white text-xs font-semibold shadow-2xl flex items-center gap-2 border border-white/20 animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#E06D7A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#722F37]/15 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden shadow-sm border border-[#722F37]/30 bg-[#722F37] shrink-0">
              <Image
                src="/images/logo_emblem.png"
                alt="ANRIKA"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-wider text-base sm:text-lg text-[#722F37] uppercase">
                  ANRIKA
                </span>
                <span className="text-[10px] tracking-widest px-2 py-0.5 rounded-full bg-[#722F37]/10 text-[#722F37] font-mono font-bold uppercase">
                  CAREERS VAULT
                </span>
              </div>
              <p className="text-[11px] text-[#342A29]/70 hidden sm:block">
                Secret Path: <code className="bg-[#722F37]/10 px-1 py-0.5 rounded font-mono font-semibold">/{adminSlug}/careers</code>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/careers"
              target="_blank"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#722F37]/25 hover:border-[#722F37] text-xs text-[#342A29] font-medium transition-colors flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#722F37]" />
              <span className="hidden sm:inline">View Public Careers</span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 sm:px-4 sm:py-1.5 rounded-full bg-[#722F37]/10 hover:bg-[#722F37] hover:text-white text-xs font-semibold text-[#722F37] transition-all flex items-center gap-1.5"
              title="Lock Admin Session"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock Console</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 space-y-8">
        {/* Metric Cards Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Active Postings</span>
              <Briefcase className="w-4 h-4 text-[#722F37]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#722F37]">
              {activeJobsCount} <span className="text-xs font-normal text-[#342A29]/60">/ {totalJobsCount} total</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Total Dossiers</span>
              <Users className="w-4 h-4 text-[#722F37]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#342A29]">
              {totalAppsCount}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Unreviewed</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-700">
              {newAppsCount}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Shortlisted</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700">
              {shortlistedCount}
            </div>
          </div>
        </div>

        {/* Navigation Tabs & Actions Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#722F37]/15">
          <div className="flex items-center gap-2 p-1 bg-white/70 rounded-full border border-[#722F37]/15 w-fit">
            <button
              onClick={() => setActiveTab("jobs")}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all flex items-center gap-2 ${
                activeTab === "jobs"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#342A29] hover:text-[#722F37]"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Job Postings ({jobs.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("applications")}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all flex items-center gap-2 ${
                activeTab === "applications"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#342A29] hover:text-[#722F37]"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Candidate Applications ({applications.length})</span>
              {newAppsCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              )}
            </button>
          </div>

          {activeTab === "jobs" ? (
            <button
              onClick={openCreateJobModal}
              className="px-5 py-2.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs font-semibold tracking-wider transition-all shadow-sm flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Publish New Opening</span>
            </button>
          ) : (
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F5EBDD] border border-[#722F37]/25 text-[#722F37] text-xs font-semibold tracking-wider transition-all shadow-sm flex items-center gap-2 self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Candidates (CSV)</span>
            </button>
          )}
        </div>

        {/* ---------------- TAB 1: JOBS MANAGEMENT ---------------- */}
        {activeTab === "jobs" && (
          <div className="space-y-6">
            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#722F37]/50 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Search openings by title, discipline, or keywords..."
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs sm:text-sm text-[#342A29] placeholder-[#342A29]/40 outline-none focus:border-[#722F37]"
                />
              </div>

              <div className="flex gap-2">
                <select
                  value={jobDeptFilter}
                  onChange={(e) => setJobDeptFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
                >
                  <option value="All">All Disciplines</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Growth">Growth</option>
                  <option value="Media">Media</option>
                  <option value="Strategy">Strategy</option>
                  <option value="Operations">Operations</option>
                </select>

                <select
                  value={jobStatusFilter}
                  onChange={(e) => setJobStatusFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
                >
                  <option value="All">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="draft">Drafts Only</option>
                  <option value="closed">Closed Only</option>
                </select>
              </div>
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="flex justify-center py-20 bg-white/50 rounded-2xl border border-[#722F37]/15">
                <Loader2 className="w-6 h-6 animate-spin text-[#722F37]" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-[#722F37]/15 space-y-3">
                <p className="text-sm text-[#342A29]/70">No openings match your criteria.</p>
                <button
                  onClick={openCreateJobModal}
                  className="px-4 py-2 rounded-full bg-[#722F37] text-white text-xs font-semibold"
                >
                  Create First Position
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm hover:border-[#722F37]/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-base sm:text-lg text-[#342A29]">
                          {job.title}
                        </span>
                        <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#722F37]/10 text-[#722F37]">
                          {job.department}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            job.status === "active"
                              ? "bg-emerald-100 text-emerald-800"
                              : job.status === "draft"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </div>

                      <p className="text-xs text-[#342A29]/75 line-clamp-2">
                        {job.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#342A29]/60 pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#722F37]" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#722F37]" /> {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#722F37]" /> {job.experience}
                        </span>
                        {job.salary && (
                          <span className="text-emerald-700 font-medium">
                            {job.salary}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end lg:self-center pt-2 lg:pt-0 border-t lg:border-t-0 border-[#722F37]/10 w-full lg:w-auto justify-end">
                      <button
                        onClick={() => handleToggleJobStatus(job)}
                        className="px-3 py-1.5 rounded-lg border border-[#722F37]/20 text-xs font-semibold hover:bg-[#F5EBDD] text-[#342A29] transition-colors"
                        title="Toggle Active / Draft"
                      >
                        {job.status === "active" ? "Set Draft" : "Set Active"}
                      </button>

                      <button
                        onClick={() => openEditJobModal(job)}
                        className="p-2 rounded-lg bg-[#722F37]/10 hover:bg-[#722F37] text-[#722F37] hover:text-white transition-colors"
                        title="Edit Position"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDeleteJob(job)}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-colors"
                        title="Delete Position"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ---------------- TAB 2: CANDIDATE APPLICATIONS INBOX ---------------- */}
        {activeTab === "applications" && (
          <div className="space-y-6">
            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#722F37]/50 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Search applicants by name, email, or role..."
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs sm:text-sm text-[#342A29] placeholder-[#342A29]/40 outline-none focus:border-[#722F37]"
                />
              </div>

              <select
                value={appStatusFilter}
                onChange={(e) => setAppStatusFilter(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
              >
                <option value="All">All Applicant Statuses</option>
                <option value="new">New (Unreviewed)</option>
                <option value="reviewing">In Review</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Applications List */}
            {loading ? (
              <div className="flex justify-center py-20 bg-white/50 rounded-2xl border border-[#722F37]/15">
                <Loader2 className="w-6 h-6 animate-spin text-[#722F37]" />
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-[#722F37]/15 space-y-2">
                <Users className="w-8 h-8 text-[#722F37]/30 mx-auto" />
                <p className="text-sm font-semibold text-[#342A29]">No candidate dossiers found.</p>
                <p className="text-xs text-[#342A29]/60">
                  New applications submitted via the public careers page will appear here instantly.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((app) => {
                  const isExpanded = expandedAppId === app.id;
                  return (
                    <div
                      key={app.id}
                      className="rounded-2xl bg-white border border-[#722F37]/15 shadow-sm overflow-hidden transition-all"
                    >
                      {/* Summary Row */}
                      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-bold text-base sm:text-lg text-[#342A29]">
                              {app.fullName}
                            </span>
                            <span className="text-[11px] font-mono font-bold text-[#722F37] px-2 py-0.5 rounded bg-[#722F37]/10">
                              {app.id}
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5EBDD] text-[#722F37] border border-[#722F37]/20">
                              {app.jobTitle}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#342A29]/70">
                            <span>
                              <strong>Email:</strong>{" "}
                              <a href={`mailto:${app.email}`} className="text-[#722F37] hover:underline">
                                {app.email}
                              </a>
                            </span>
                            {app.phone && (
                              <span>
                                <strong>Phone:</strong> {app.phone}
                              </span>
                            )}
                            {app.experience && (
                              <span>
                                <strong>Experience:</strong> {app.experience}
                              </span>
                            )}
                            <span>
                              <strong>Applied:</strong> {new Date(app.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            {app.portfolio && (
                              <a
                                href={app.portfolio.startsWith("http") ? app.portfolio : `https://${app.portfolio}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-[#722F37] font-semibold hover:underline bg-[#722F37]/5 px-2.5 py-1 rounded-md border border-[#722F37]/15"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Portfolio / GitHub</span>
                              </a>
                            )}

                            {app.resumeUrl && (
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                download={app.resumeName || "resume.pdf"}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs font-semibold shadow-sm transition-all"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Download Resume {app.resumeName ? `(${app.resumeName})` : ""}</span>
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Status selector & Actions */}
                        <div className="flex flex-wrap items-center gap-3 shrink-0 self-end lg:self-center">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#342A29]/70">Status:</span>
                            <select
                              value={app.status}
                              onChange={(e) =>
                                handleUpdateAppStatus(app.id, e.target.value as ApplicationStatus)
                              }
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold outline-none cursor-pointer border ${
                                app.status === "new"
                                  ? "bg-amber-100 text-amber-900 border-amber-300"
                                  : app.status === "reviewing"
                                  ? "bg-blue-100 text-blue-900 border-blue-300"
                                  : app.status === "shortlisted"
                                  ? "bg-purple-100 text-purple-900 border-purple-300"
                                  : app.status === "hired"
                                  ? "bg-emerald-100 text-emerald-900 border-emerald-300"
                                  : "bg-red-50 text-red-700 border-red-200"
                              }`}
                            >
                              <option value="new">NEW (Unreviewed)</option>
                              <option value="reviewing">IN REVIEW</option>
                              <option value="shortlisted">SHORTLISTED</option>
                              <option value="hired">HIRED</option>
                              <option value="rejected">REJECTED</option>
                            </select>
                          </div>

                          <button
                            onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                            className="p-2 rounded-lg bg-[#722F37]/10 hover:bg-[#722F37] text-[#722F37] hover:text-white transition-colors"
                            title={isExpanded ? "Collapse Details" : "View Cover Note & Notes"}
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>

                          <button
                            onClick={() => handleDeleteApplication(app)}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white transition-colors"
                            title="Delete Application"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Expandable Cover Note & Reviewer Notes */}
                      {isExpanded && (
                        <div className="p-6 bg-[#F5EBDD]/30 border-t border-[#722F37]/15 space-y-4">
                          {app.coverNote ? (
                            <div className="space-y-1">
                              <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                                Candidate Introduction / Cover Note
                              </h4>
                              <p className="text-xs sm:text-sm text-[#342A29]/80 bg-white p-4 rounded-xl border border-[#722F37]/15 whitespace-pre-wrap leading-relaxed">
                                {app.coverNote}
                              </p>
                            </div>
                          ) : (
                            <p className="text-xs text-[#342A29]/50 italic">
                              No cover note was provided by candidate.
                            </p>
                          )}

                          {/* Private Reviewer Notes */}
                          <div className="space-y-2 pt-2">
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                                Internal Reviewer Notes (Private)
                              </h4>
                              <button
                                type="button"
                                disabled={savingNoteId === app.id}
                                onClick={() => handleSaveAdminNote(app.id)}
                                className="px-3 py-1 rounded-md bg-[#722F37] hover:bg-[#581d22] text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
                              >
                                {savingNoteId === app.id && <Loader2 className="w-3 h-3 animate-spin" />}
                                <span>Save Note</span>
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={adminNotesMap[app.id] ?? (app.adminNotes || "")}
                              onChange={(e) =>
                                setAdminNotesMap({ ...adminNotesMap, [app.id]: e.target.value })
                              }
                              placeholder="Record interview notes, compensation requests, or assessment feedback here..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] placeholder-[#342A29]/40 outline-none focus:border-[#722F37] resize-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ---------------- MODAL: CREATE / EDIT JOB OPENING ---------------- */}
      {isJobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#722F37]/25 shadow-2xl p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#722F37]/15">
              <div>
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#722F37]">
                  ATELIER RECRUITMENT SPECIFICATION
                </span>
                <h3 className="text-xl font-bold text-[#342A29]">
                  {editingJob ? "Edit Position Details" : "Publish New Job Opening"}
                </h3>
              </div>
              <button
                onClick={() => setIsJobModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#722F37]/10 text-[#722F37]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleSaveJob} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Position Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Senior Creative Technologist"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Discipline / Department
                  </label>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value as JobDepartment)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Growth">Growth</option>
                    <option value="Media">Media</option>
                    <option value="Strategy">Strategy</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Remote / Hybrid"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Contract Type
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Project">Project Based</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={formExperience}
                    onChange={(e) => setFormExperience(e.target.value)}
                    placeholder="3+ Years"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Salary / Compensation (Optional)
                  </label>
                  <input
                    type="text"
                    value={formSalary}
                    onChange={(e) => setFormSalary(e.target.value)}
                    placeholder="$80,000 - $110,000 + Royalties"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Publish Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as JobStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  >
                    <option value="active">Active (Visible to public)</option>
                    <option value="draft">Draft (Private)</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Summary / Elevator Pitch *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Describe the mandate and significance of this position..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Key Responsibilities (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={formResponsibilities}
                  onChange={(e) => setFormResponsibilities(e.target.value)}
                  placeholder="Architect high-performance web applications with Next.js 15&#10;Lead client technical roadmap consultations&#10;Implement 3D WebGL shader transitions"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none font-mono text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Requirements & Profile (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={formRequirements}
                  onChange={(e) => setFormRequirements(e.target.value)}
                  placeholder="3+ years of enterprise Next.js and TypeScript experience&#10;Deep mastery of web performance and Core Web Vitals&#10;Obsession with high-fashion typography and editorial motion"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none font-mono text-xs"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#722F37]/15">
                <button
                  type="button"
                  onClick={() => setIsJobModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#722F37]/20 text-[#342A29] hover:bg-[#F5EBDD] font-semibold text-xs transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={modalLoading}
                  className="px-6 py-2.5 rounded-full bg-[#722F37] hover:bg-[#581d22] text-white font-semibold text-xs transition-all shadow-md flex items-center gap-2"
                >
                  {modalLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingJob ? "Save Changes" : "Publish Position"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
