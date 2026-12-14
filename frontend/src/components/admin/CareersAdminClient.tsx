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
  Calendar,
  Globe,
  Building2,
} from "lucide-react";
import {
  APPLICATION_STATUS_OPTIONS,
  ApplicationStatus,
  InterviewSchedule,
  JobApplication,
  JobDepartment,
  JobOpening,
  JobStatus,
  WorkMode,
} from "@/types/careers";
import { loginAdmin, logoutAdmin, getCurrentAdmin } from "@/services/auth.service";
import {
  createCareerJob,
  deleteCareerApplication,
  deleteCareerJob,
  getCareerApplications,
  getCareerJobs,
  getSecureResumeDownloadUrl,
  updateCareerApplication,
  updateCareerJob,
} from "@/services/career.service";

interface CareersAdminClientProps {
  adminSlug: string;
}

const DEPARTMENT_OPTIONS: JobDepartment[] = [
  "Sales & Business Development",
  "Customer Relationship Management",
  "Engineering",
  "Design",
  "Growth",
  "Media",
  "Operations",
  "Strategy",
];

function getStatusBadgeClasses(status: ApplicationStatus): string {
  switch (status) {
    case "Applied":
    case "new":
      return "bg-amber-100 text-amber-900 border-amber-300";
    case "Under Review":
    case "reviewing":
      return "bg-blue-100 text-blue-900 border-blue-300";
    case "Shortlisted":
    case "shortlisted":
      return "bg-purple-100 text-purple-900 border-purple-300";
    case "Interview Scheduled":
      return "bg-indigo-100 text-indigo-900 border-indigo-300";
    case "Interview Completed":
      return "bg-cyan-100 text-cyan-900 border-cyan-300";
    case "Selected":
    case "Hired":
    case "hired":
      return "bg-emerald-100 text-emerald-900 border-emerald-300";
    case "Rejected":
    case "rejected":
      return "bg-red-50 text-red-700 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-300";
  }
}

export default function CareersAdminClient({ adminSlug }: CareersAdminClientProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loginMode, setLoginMode] = useState<"passcode" | "credentials">("passcode");
  const [adminEmail, setAdminEmail] = useState("");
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
  const [jobWorkModeFilter, setJobWorkModeFilter] = useState<string>("All");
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
  const [formDept, setFormDept] = useState<JobDepartment>("Sales & Business Development");
  const [formWorkModes, setFormWorkModes] = useState<WorkMode[]>(["Remote", "Onsite"]);
  const [formLocation, setFormLocation] = useState("Remote / Onsite");
  const [formType, setFormType] = useState("Full-time");
  const [formExperience, setFormExperience] = useState("Freshers may apply");
  const [formSalary, setFormSalary] = useState("");
  const [formOpeningsCount, setFormOpeningsCount] = useState("");
  const [formDeadline, setFormDeadline] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formResponsibilities, setFormResponsibilities] = useState("");
  const [formRequirements, setFormRequirements] = useState("");
  const [formSkills, setFormSkills] = useState("");
  const [formStatus, setFormStatus] = useState<JobStatus>("active");

  // Expandable state for candidate dossier, interview scheduling & HR notes
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
  const [adminNotesMap, setAdminNotesMap] = useState<Record<string, string>>({});
  const [interviewMap, setInterviewMap] = useState<Record<string, InterviewSchedule>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [savingInterviewId, setSavingInterviewId] = useState<string | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Verify live HTTP-only session cookie with Express auth
  useEffect(() => {
    let active = true;
    async function verifySession() {
      const user = await getCurrentAdmin();
      if (active && user) {
        setIsAuthenticated(true);
      } else if (active) {
        sessionStorage.removeItem(`anrika_auth_${adminSlug}`);
        setIsAuthenticated(false);
      }
    }
    verifySession();
    return () => {
      active = false;
    };
  }, [adminSlug]);

  // Fetch data from Express API
  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobsData, appsData] = await Promise.all([
        getCareerJobs(true),
        getCareerApplications(),
      ]);

      if (jobsData.success) {
        setJobs(jobsData.jobs || []);
      }
      if (appsData.success) {
        const list = appsData.applications || [];
        setApplications(list);

        const noteObj: Record<string, string> = {};
        const ivObj: Record<string, InterviewSchedule> = {};
        list.forEach((app: JobApplication) => {
          noteObj[app.id] = app.adminNotes || "";
          ivObj[app.id] = {
            date: app.interviewSchedule?.date || "",
            time: app.interviewSchedule?.time || "",
            mode: app.interviewSchedule?.mode || "Online",
            meetingLinkOrLocation: app.interviewSchedule?.meetingLinkOrLocation || "",
            notes: app.interviewSchedule?.notes || "",
          };
        });
        setAdminNotesMap(noteObj);
        setInterviewMap(ivObj);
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
    if (loginMode === "passcode" && !passcode) {
      setAuthError("Please enter the admin passcode.");
      return;
    }
    if (loginMode === "credentials" && (!adminEmail || !passcode)) {
      setAuthError("Please enter both admin email and password.");
      return;
    }

    setAuthLoading(true);
    setAuthError("");

    try {
      const result = await loginAdmin(
        loginMode === "credentials"
          ? { email: adminEmail, password: passcode }
          : { passcode }
      );
      if (result.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem(`anrika_auth_${adminSlug}`, "true");
        setAuthError("");
      } else {
        setAuthError(result.error || "Invalid credentials.");
      }
    } catch {
      setAuthError("Network connection error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setIsAuthenticated(false);
    setPasscode("");
    sessionStorage.removeItem(`anrika_auth_${adminSlug}`);
  };

  const toggleFormWorkMode = (mode: WorkMode) => {
    setFormWorkModes((prev) => {
      if (prev.includes(mode)) {
        if (prev.length === 1) return prev; // Keep at least one selected
        const next = prev.filter((m) => m !== mode);
        setFormLocation(next.join(" / "));
        return next;
      }
      const next = [...prev, mode];
      setFormLocation(next.join(" / "));
      return next;
    });
  };

  // Modal Open for Create
  const openCreateJobModal = () => {
    setEditingJob(null);
    setFormTitle("");
    setFormDept("Sales & Business Development");
    setFormWorkModes(["Remote", "Onsite"]);
    setFormLocation("Remote / Onsite");
    setFormType("Full-time");
    setFormExperience("Freshers may apply");
    setFormSalary("");
    setFormOpeningsCount("");
    setFormDeadline("");
    setFormSummary("");
    setFormResponsibilities("");
    setFormRequirements("");
    setFormSkills("");
    setFormStatus("active");
    setModalError(null);
    setIsJobModalOpen(true);
  };

  // Modal Open for Edit
  const openEditJobModal = (job: JobOpening) => {
    setEditingJob(job);
    setFormTitle(job.title);
    setFormDept(job.department);
    const modes: WorkMode[] =
      Array.isArray(job.workModes) && job.workModes.length > 0
        ? job.workModes
        : ["Remote", "Onsite"];
    setFormWorkModes(modes);
    setFormLocation(job.location || modes.join(" / "));
    setFormType(job.type);
    setFormExperience(job.experience || "");
    setFormSalary(job.salary || "");
    setFormOpeningsCount(job.openingsCount ? String(job.openingsCount) : "");
    setFormDeadline(
      job.applicationDeadline ? String(job.applicationDeadline).slice(0, 10) : ""
    );
    setFormSummary(job.summary);
    setFormResponsibilities((job.responsibilities || []).join("\n"));
    setFormRequirements((job.requirements || []).join("\n"));
    setFormSkills((job.preferredSkills || []).join(", "));
    setFormStatus(job.status);
    setModalError(null);
    setIsJobModalOpen(true);
  };

  // Submit Job (Create or Edit)
  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim()) {
      setModalError("Position Title and Description are required.");
      return;
    }

    setModalLoading(true);
    setModalError(null);

    const payload: Partial<JobOpening> = {
      title: formTitle.trim(),
      department: formDept,
      workModes: formWorkModes,
      location: formLocation.trim() || formWorkModes.join(" / "),
      type: formType,
      experience: formExperience.trim(),
      salary: formSalary.trim(),
      openingsCount: formOpeningsCount.trim() ? Number(formOpeningsCount) : null,
      applicationDeadline: formDeadline.trim() || null,
      summary: formSummary.trim(),
      responsibilities: formResponsibilities
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean),
      requirements: formRequirements
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean),
      preferredSkills: formSkills
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean),
      status: formStatus,
    };

    try {
      if (editingJob) {
        const result = await updateCareerJob(editingJob.id, payload);
        if (result.success) {
          showToast(`Position '${formTitle}' updated successfully.`);
          setIsJobModalOpen(false);
          fetchData();
        } else {
          setModalError(result.error || "Failed to update position.");
        }
      } else {
        const result = await createCareerJob(payload);
        if (result.success) {
          showToast(`Position '${formTitle}' created successfully.`);
          setIsJobModalOpen(false);
          fetchData();
        } else {
          setModalError(result.error || "Failed to create position.");
        }
      }
    } catch {
      setModalError("Server communication error. Please try again.");
    } finally {
      setModalLoading(false);
    }
  };

  // Publish / Unpublish toggle
  const handleToggleJobStatus = async (job: JobOpening) => {
    const nextStatus: JobStatus = job.status === "active" ? "draft" : "active";
    try {
      const res = await updateCareerJob(job.id, { status: nextStatus });
      if (res.success) {
        showToast(
          `Position '${job.title}' ${nextStatus === "active" ? "published" : "unpublished"}.`
        );
        fetchData();
      }
    } catch {
      showToast("Failed to update publish status.");
    }
  };

  // Delete Job
  const handleDeleteJob = async (job: JobOpening) => {
    if (!confirm(`Are you certain you want to permanently delete '${job.title}'?`)) return;

    try {
      const res = await deleteCareerJob(job.id);
      if (res.success) {
        showToast(`Position '${job.title}' deleted.`);
        fetchData();
      }
    } catch {
      showToast("Failed to delete position.");
    }
  };

  // Update Application Status
  const handleUpdateAppStatus = async (id: string, newStatus: ApplicationStatus) => {
    try {
      const res = await updateCareerApplication(id, { status: newStatus });
      if (res.success) {
        showToast(`Candidate status updated to '${newStatus}'.`);
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
        );
      }
    } catch {
      showToast("Failed to update candidate status.");
    }
  };

  // Save Internal HR Notes
  const handleSaveAdminNote = async (id: string) => {
    setSavingNoteId(id);
    try {
      const note = adminNotesMap[id] || "";
      const res = await updateCareerApplication(id, { adminNotes: note });
      if (res.success) {
        showToast("Internal HR notes saved.");
      }
    } catch {
      showToast("Failed to save HR notes.");
    } finally {
      setSavingNoteId(null);
    }
  };

  // Save Interview Schedule
  const handleSaveInterviewSchedule = async (id: string) => {
    setSavingInterviewId(id);
    try {
      const schedule = interviewMap[id] || {};
      const res = await updateCareerApplication(id, {
        interviewSchedule: schedule,
      });
      if (res.success) {
        showToast("Interview schedule saved.");
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? { ...a, interviewSchedule: schedule } : a))
        );
      }
    } catch {
      showToast("Failed to save interview schedule.");
    } finally {
      setSavingInterviewId(null);
    }
  };

  // Delete Application
  const handleDeleteApplication = async (app: JobApplication) => {
    if (!confirm(`Permanently delete dossier for candidate ${app.fullName}?`)) return;

    try {
      const res = await deleteCareerApplication(app.id);
      if (res.success) {
        showToast("Candidate application deleted.");
        setApplications((prev) => prev.filter((a) => a.id !== app.id));
      }
    } catch {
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
      "Reference ID",
      "Candidate Name",
      "Email",
      "Mobile Number",
      "Location",
      "Target Position",
      "Work Mode",
      "Experience",
      "Education",
      "Skills",
      "Status",
      "Interview Date",
      "Submitted At",
      "HR Notes",
    ];

    const rows = applications.map((a) => [
      `"${a.id}"`,
      `"${a.fullName.replace(/"/g, '""')}"`,
      `"${a.email}"`,
      `"${a.phone || ""}"`,
      `"${(a.currentLocation || "").replace(/"/g, '""')}"`,
      `"${a.jobTitle.replace(/"/g, '""')}"`,
      `"${a.preferredWorkMode || "Remote"}"`,
      `"${(a.experience || "").replace(/"/g, '""')}"`,
      `"${(a.education || "").replace(/"/g, '""')}"`,
      `"${(a.technicalSkills || "").replace(/"/g, '""')}"`,
      `"${a.status}"`,
      `"${a.interviewSchedule?.date ? `${a.interviewSchedule.date} ${a.interviewSchedule.time || ""}` : ""}"`,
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
    const matchesWorkMode =
      jobWorkModeFilter === "All" ||
      (Array.isArray(job.workModes) && job.workModes.includes(jobWorkModeFilter as WorkMode)) ||
      job.location.toLowerCase().includes(jobWorkModeFilter.toLowerCase());
    const matchesStatus = jobStatusFilter === "All" || job.status === jobStatusFilter;
    return matchesSearch && matchesDept && matchesWorkMode && matchesStatus;
  });

  const filteredApplications = applications.filter((app) => {
    const q = appSearch.toLowerCase();
    const matchesSearch =
      app.fullName.toLowerCase().includes(q) ||
      app.email.toLowerCase().includes(q) ||
      app.jobTitle.toLowerCase().includes(q) ||
      (app.currentLocation || "").toLowerCase().includes(q) ||
      app.id.toLowerCase().includes(q);
    const matchesStatus = appStatusFilter === "All" || app.status === appStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Recruitment Statistics
  const totalJobsCount = jobs.length;
  const activeJobsCount = jobs.filter((j) => j.status === "active").length;
  const totalAppsCount = applications.length;
  const newAppsCount = applications.filter(
    (a) => a.status === "Applied" || a.status === "Under Review" || a.status === "new" || a.status === "reviewing"
  ).length;
  const interviewCount = applications.filter(
    (a) => a.status === "Interview Scheduled" || a.status === "Interview Completed"
  ).length;
  const selectedHiredCount = applications.filter(
    (a) =>
      a.status === "Shortlisted" ||
      a.status === "Selected" ||
      a.status === "Hired" ||
      a.status === "shortlisted" ||
      a.status === "hired"
  ).length;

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
              Private gateway for authorized leadership & HR management.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F5EBDD]/60 border border-[#722F37]/15 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  setLoginMode("passcode");
                  setAuthError("");
                }}
                className={`py-1.5 rounded-lg transition-all ${
                  loginMode === "passcode"
                    ? "bg-[#722F37] text-white shadow-sm"
                    : "text-[#342A29]/70 hover:text-[#722F37]"
                }`}
              >
                Passcode
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginMode("credentials");
                  setAuthError("");
                }}
                className={`py-1.5 rounded-lg transition-all ${
                  loginMode === "credentials"
                    ? "bg-[#722F37] text-white shadow-sm"
                    : "text-[#342A29]/70 hover:text-[#722F37]"
                }`}
              >
                Email & Password
              </button>
            </div>

            {loginMode === "credentials" && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@anrika.co.in"
                  className="w-full px-4 py-3 rounded-xl bg-[#F5EBDD]/40 border border-[#722F37]/25 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                {loginMode === "credentials" ? "Admin Password" : "Atelier Passcode"}
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={loginMode === "credentials" ? "Enter password..." : "Enter passcode..."}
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
                  CAREERS MANAGEMENT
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
        {/* Recruitment Overview Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Published Openings</span>
              <Briefcase className="w-4 h-4 text-[#722F37]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#722F37]">
              {activeJobsCount}{" "}
              <span className="text-xs font-normal text-[#342A29]/60">/ {totalJobsCount} total</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Total Applications</span>
              <Users className="w-4 h-4 text-[#722F37]" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#342A29]">{totalAppsCount}</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Pending / In Review</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-700">{newAppsCount}</div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-[#342A29]/65 font-semibold uppercase tracking-wider">
              <span>Interviews & Shortlists</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700">
              {selectedHiredCount + interviewCount}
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
              <span>Job Openings ({jobs.length})</span>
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
              <span>Add New Job</span>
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
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#722F37]/50 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search jobs by title, department, or description..."
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs sm:text-sm text-[#342A29] placeholder-[#342A29]/40 outline-none focus:border-[#722F37]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <select
                  value={jobDeptFilter}
                  onChange={(e) => setJobDeptFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
                >
                  <option value="All">All Departments</option>
                  {DEPARTMENT_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>

                <select
                  value={jobWorkModeFilter}
                  onChange={(e) => setJobWorkModeFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
                >
                  <option value="All">All Work Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="Onsite">Onsite</option>
                </select>

                <select
                  value={jobStatusFilter}
                  onChange={(e) => setJobStatusFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-white border border-[#722F37]/20 text-xs text-[#342A29] outline-none focus:border-[#722F37]"
                >
                  <option value="All">All Statuses</option>
                  <option value="active">Published (Active)</option>
                  <option value="draft">Unpublished (Draft)</option>
                  <option value="closed">Closed</option>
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
                <p className="text-sm text-[#342A29]/70">No openings match your filters.</p>
                <button
                  onClick={openCreateJobModal}
                  className="px-4 py-2 rounded-full bg-[#722F37] text-white text-xs font-semibold"
                >
                  Create Position
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredJobs.map((job) => {
                  const modes =
                    Array.isArray(job.workModes) && job.workModes.length > 0
                      ? job.workModes
                      : ["Remote", "Onsite"];

                  return (
                    <div
                      key={job.id}
                      className="p-5 sm:p-6 rounded-2xl bg-white border border-[#722F37]/15 shadow-sm hover:border-[#722F37]/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-2 max-w-2xl">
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
                            {job.status === "active" ? "Published" : job.status}
                          </span>
                        </div>

                        <p className="text-xs text-[#342A29]/75 line-clamp-2">{job.summary}</p>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#342A29]/65 pt-0.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#722F37]" /> {job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <Globe className="w-3.5 h-3.5 text-[#722F37]" /> {modes.join(" / ")}
                          </span>
                          {job.experience && (
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5 text-[#722F37]" /> {job.experience}
                            </span>
                          )}
                          {job.openingsCount ? (
                            <span>Openings: {job.openingsCount}</span>
                          ) : null}
                          {job.salary ? (
                            <span className="text-emerald-700 font-medium">{job.salary}</span>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end lg:self-center pt-2 lg:pt-0 border-t lg:border-t-0 border-[#722F37]/10 w-full lg:w-auto justify-end">
                        <button
                          onClick={() => handleToggleJobStatus(job)}
                          className="px-3.5 py-1.5 rounded-lg border border-[#722F37]/25 text-xs font-semibold hover:bg-[#F5EBDD] text-[#342A29] transition-colors"
                          title="Publish or Unpublish Position"
                        >
                          {job.status === "active" ? "Unpublish" : "Publish"}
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
                  );
                })}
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
                <Search className="w-4 h-4 text-[#722F37]/50 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search applicants by name, email, role, location, or reference ID..."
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
                <option value="All">All Application Statuses</option>
                {APPLICATION_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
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
                <p className="text-sm font-semibold text-[#342A29]">No candidate applications found.</p>
                <p className="text-xs text-[#342A29]/60">
                  Applications submitted via the Careers page appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((app) => {
                  const isExpanded = expandedAppId === app.id;
                  const schedule = interviewMap[app.id] || {};

                  return (
                    <div
                      key={app.id}
                      className="rounded-2xl bg-white border border-[#722F37]/15 shadow-sm overflow-hidden transition-all"
                    >
                      {/* Summary Row */}
                      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-2 max-w-2xl">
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
                            {app.preferredWorkMode && (
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#722F37]/20 text-[#342A29] inline-flex items-center gap-1">
                                {app.preferredWorkMode === "Remote" ? (
                                  <Globe className="w-3 h-3 text-[#722F37]" />
                                ) : (
                                  <Building2 className="w-3 h-3 text-[#722F37]" />
                                )}
                                {app.preferredWorkMode}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#342A29]/75">
                            <span>
                              <strong>Email:</strong>{" "}
                              <a href={`mailto:${app.email}`} className="text-[#722F37] hover:underline">
                                {app.email}
                              </a>
                            </span>
                            {app.phone && (
                              <span>
                                <strong>Mobile:</strong> {app.phone}
                              </span>
                            )}
                            {app.currentLocation && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#722F37]" />
                                {app.currentLocation}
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

                          <div className="pt-1 flex flex-wrap items-center gap-3">
                            {app.linkedinUrl && (
                              <a
                                href={
                                  app.linkedinUrl.startsWith("http")
                                    ? app.linkedinUrl
                                    : `https://${app.linkedinUrl}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-[#722F37] font-semibold hover:underline bg-[#722F37]/5 px-2.5 py-1 rounded-md border border-[#722F37]/15"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>LinkedIn</span>
                              </a>
                            )}

                            {app.portfolio && (
                              <a
                                href={
                                  app.portfolio.startsWith("http")
                                    ? app.portfolio
                                    : `https://${app.portfolio}`
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-[#722F37] font-semibold hover:underline bg-[#722F37]/5 px-2.5 py-1 rounded-md border border-[#722F37]/15"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Portfolio</span>
                              </a>
                            )}

                            {app.resumeUrl && (
                              <a
                                href={getSecureResumeDownloadUrl(app.id)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#722F37] hover:bg-[#581d22] text-[#F5EBDD] hover:text-white text-xs font-semibold shadow-sm transition-all"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>
                                  Secure Resume Download {app.resumeName ? `(${app.resumeName})` : ""}
                                </span>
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
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold outline-none cursor-pointer border ${getStatusBadgeClasses(
                                app.status
                              )}`}
                            >
                              {APPLICATION_STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <button
                            onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                            className="p-2 rounded-lg bg-[#722F37]/10 hover:bg-[#722F37] text-[#722F37] hover:text-white transition-colors"
                            title={isExpanded ? "Collapse Details" : "View Full Candidate Details, Interview & HR Notes"}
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

                      {/* Expandable Details, Interview Schedule & Internal HR Notes */}
                      {isExpanded && (
                        <div className="p-6 bg-[#F5EBDD]/30 border-t border-[#722F37]/15 space-y-6">
                          {/* Education & Skills */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                            <div className="p-4 rounded-xl bg-white border border-[#722F37]/15 space-y-1">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#722F37] block">
                                Education
                              </span>
                              <span className="text-[#342A29]">
                                {app.education || "Not provided"}
                              </span>
                            </div>
                            <div className="p-4 rounded-xl bg-white border border-[#722F37]/15 space-y-1">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#722F37] block">
                                Technical Skills & Languages
                              </span>
                              <span className="text-[#342A29]">
                                {app.technicalSkills || "Not specified"}
                              </span>
                            </div>
                          </div>

                          {/* Cover Letter */}
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                              Cover Letter / Introduction
                            </h4>
                            <p className="text-xs sm:text-sm text-[#342A29]/80 bg-white p-4 rounded-xl border border-[#722F37]/15 whitespace-pre-wrap leading-relaxed">
                              {app.coverNote || "No cover letter provided."}
                            </p>
                          </div>

                          {/* Interview Scheduling */}
                          <div className="p-5 rounded-2xl bg-white border border-[#722F37]/15 space-y-4">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37] flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                <span>Interview Scheduling</span>
                              </h4>
                              <button
                                type="button"
                                disabled={savingInterviewId === app.id}
                                onClick={() => handleSaveInterviewSchedule(app.id)}
                                className="px-4 py-1.5 rounded-lg bg-[#722F37] hover:bg-[#581d22] text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
                              >
                                {savingInterviewId === app.id && (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                )}
                                <span>Save Interview Schedule</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                              <div>
                                <label className="font-semibold text-[#342A29]/75 block mb-1">
                                  Interview Date
                                </label>
                                <input
                                  type="date"
                                  value={schedule.date || ""}
                                  onChange={(e) =>
                                    setInterviewMap({
                                      ...interviewMap,
                                      [app.id]: { ...schedule, date: e.target.value },
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg border border-[#722F37]/20 bg-[#F5EBDD]/20 outline-none focus:border-[#722F37]"
                                />
                              </div>
                              <div>
                                <label className="font-semibold text-[#342A29]/75 block mb-1">
                                  Time (IST)
                                </label>
                                <input
                                  type="time"
                                  value={schedule.time || ""}
                                  onChange={(e) =>
                                    setInterviewMap({
                                      ...interviewMap,
                                      [app.id]: { ...schedule, time: e.target.value },
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg border border-[#722F37]/20 bg-[#F5EBDD]/20 outline-none focus:border-[#722F37]"
                                />
                              </div>
                              <div>
                                <label className="font-semibold text-[#342A29]/75 block mb-1">
                                  Interview Mode
                                </label>
                                <select
                                  value={schedule.mode || "Online"}
                                  onChange={(e) =>
                                    setInterviewMap({
                                      ...interviewMap,
                                      [app.id]: { ...schedule, mode: e.target.value },
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg border border-[#722F37]/20 bg-[#F5EBDD]/20 outline-none focus:border-[#722F37]"
                                >
                                  <option value="Online">Online / Video Call</option>
                                  <option value="Phone Screening">Phone Screening</option>
                                  <option value="Onsite Office">Onsite Office</option>
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div>
                                <label className="font-semibold text-[#342A29]/75 block mb-1">
                                  Meeting Link or Office Location
                                </label>
                                <input
                                  type="text"
                                  value={schedule.meetingLinkOrLocation || ""}
                                  onChange={(e) =>
                                    setInterviewMap({
                                      ...interviewMap,
                                      [app.id]: {
                                        ...schedule,
                                        meetingLinkOrLocation: e.target.value,
                                      },
                                    })
                                  }
                                  placeholder="Google Meet URL or office address"
                                  className="w-full px-3 py-2 rounded-lg border border-[#722F37]/20 bg-[#F5EBDD]/20 outline-none focus:border-[#722F37]"
                                />
                              </div>
                              <div>
                                <label className="font-semibold text-[#342A29]/75 block mb-1">
                                  Interview Panel Notes
                                </label>
                                <input
                                  type="text"
                                  value={schedule.notes || ""}
                                  onChange={(e) =>
                                    setInterviewMap({
                                      ...interviewMap,
                                      [app.id]: { ...schedule, notes: e.target.value },
                                    })
                                  }
                                  placeholder="Interviewer details or discussion focus"
                                  className="w-full px-3 py-2 rounded-lg border border-[#722F37]/20 bg-[#F5EBDD]/20 outline-none focus:border-[#722F37]"
                                />
                              </div>
                            </div>
                          </div>

                          {/* Internal HR Notes */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-bold tracking-wider uppercase text-[#722F37]">
                                Internal HR Notes (Private)
                              </h4>
                              <button
                                type="button"
                                disabled={savingNoteId === app.id}
                                onClick={() => handleSaveAdminNote(app.id)}
                                className="px-3.5 py-1.5 rounded-lg bg-[#722F37] hover:bg-[#581d22] text-white text-[11px] font-semibold transition-colors flex items-center gap-1"
                              >
                                {savingNoteId === app.id && <Loader2 className="w-3 h-3 animate-spin" />}
                                <span>Save HR Note</span>
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={adminNotesMap[app.id] ?? (app.adminNotes || "")}
                              onChange={(e) =>
                                setAdminNotesMap({ ...adminNotesMap, [app.id]: e.target.value })
                              }
                              placeholder="Record screening remarks, communication rating, or follow-up notes here..."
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
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#722F37]/25 shadow-2xl p-6 sm:p-8 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#722F37]/15">
              <div>
                <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#722F37]">
                  ANRIKA CAREERS MANAGEMENT
                </span>
                <h3 className="text-xl font-bold text-[#342A29]">
                  {editingJob ? "Edit Job Position" : "Add New Job Opening"}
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
                    Job Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Telecaller"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Department *
                  </label>
                  <select
                    value={formDept}
                    onChange={(e) => setFormDept(e.target.value as JobDepartment)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  >
                    {DEPARTMENT_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Employment Type
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Experience Info
                  </label>
                  <input
                    type="text"
                    value={formExperience}
                    onChange={(e) => setFormExperience(e.target.value)}
                    placeholder="Freshers may apply"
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
                    <option value="active">Published (Active)</option>
                    <option value="draft">Unpublished (Draft)</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              {/* Work Modes + Configurable Optional Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Available Work Modes *
                  </label>
                  <div className="flex gap-3 pt-1">
                    {(["Remote", "Onsite"] as WorkMode[]).map((mode) => (
                      <label
                        key={mode}
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#722F37]/25 bg-[#F5EBDD]/30 cursor-pointer text-xs font-semibold"
                      >
                        <input
                          type="checkbox"
                          checked={formWorkModes.includes(mode)}
                          onChange={() => toggleFormWorkMode(mode)}
                          className="accent-[#722F37]"
                        />
                        <span>{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Location Label
                  </label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Remote / Onsite"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Salary (Optional)
                  </label>
                  <input
                    type="text"
                    value={formSalary}
                    onChange={(e) => setFormSalary(e.target.value)}
                    placeholder="Leave blank if undisclosed"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Openings Count (Optional)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formOpeningsCount}
                    onChange={(e) => setFormOpeningsCount(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                    Deadline (Optional)
                  </label>
                  <input
                    type="date"
                    value={formDeadline}
                    onChange={(e) => setFormDeadline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Job Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Provide an accurate role overview..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Responsibilities (One per line)
                </label>
                <textarea
                  rows={3}
                  value={formResponsibilities}
                  onChange={(e) => setFormResponsibilities(e.target.value)}
                  placeholder="Make outbound calls to prospective customers."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none font-mono text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Requirements (One per line)
                </label>
                <textarea
                  rows={3}
                  value={formRequirements}
                  onChange={(e) => setFormRequirements(e.target.value)}
                  placeholder="Good verbal communication."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37] resize-none font-mono text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-[#342A29] uppercase tracking-wider block text-xs">
                  Preferred Skills (Comma-separated)
                </label>
                <input
                  type="text"
                  value={formSkills}
                  onChange={(e) => setFormSkills(e.target.value)}
                  placeholder="Communication, Lead generation, Customer handling"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5EBDD]/30 border border-[#722F37]/25 text-[#342A29] outline-none focus:border-[#722F37]"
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
                  <span>{editingJob ? "Save Changes" : "Publish Job"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
