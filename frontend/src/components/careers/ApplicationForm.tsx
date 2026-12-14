"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  UploadCloud,
  FileText,
  X,
  ShieldCheck,
} from "lucide-react";
import { JobOpening, WorkMode } from "@/types/careers";
import { submitCareerApplication } from "@/services/career.service";

interface ApplicationFormProps {
  jobs: JobOpening[];
  selectedRole: string;
  selectedJobId: string;
  onRoleChange?: (roleTitle: string, jobId: string) => void;
}

const EXPERIENCE_LEVELS = [
  "Fresher",
  "0 - 1 Year",
  "1 - 2 Years",
  "2 - 4 Years",
  "4+ Years",
];

export default function ApplicationForm({
  jobs,
  selectedRole,
  selectedJobId,
  onRoleChange,
}: ApplicationFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [appliedRole, setAppliedRole] = useState(selectedRole || "Telecaller");
  const [appliedJobId, setAppliedJobId] = useState(selectedJobId || "telecaller");
  const [preferredWorkMode, setPreferredWorkMode] = useState<WorkMode>("Remote");
  const [experience, setExperience] = useState("Fresher");
  const [education, setEducation] = useState("");
  const [technicalSkills, setTechnicalSkills] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedRole) {
      setAppliedRole(selectedRole);
      setAppliedJobId(selectedJobId || "general-application");
      setSubmittedAppId(null);
    }
  }, [selectedRole, selectedJobId]);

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

  const validateForm = (): string | null => {
    if (!fullName.trim()) return "Please enter your full name.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    const phoneDigits = phone.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      return "Please provide a valid mobile number (8 to 15 digits).";
    }
    if (!currentLocation.trim()) {
      return "Please enter your current city or location.";
    }
    if (!education.trim()) {
      return "Please enter your educational qualification.";
    }
    if (!resumeFile) {
      return "Please upload your Resume / CV (PDF, DOC, or DOCX).";
    }
    if (!privacyConsent) {
      return "Please confirm the Privacy Consent checkbox before submitting.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("jobId", appliedJobId || "general-application");
      formData.append("jobTitle", appliedRole || "General Application");
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("currentLocation", currentLocation.trim());
      formData.append("preferredWorkMode", preferredWorkMode);
      formData.append("experience", experience);
      formData.append("education", education.trim());
      formData.append("technicalSkills", technicalSkills.trim());
      formData.append("linkedinUrl", linkedinUrl.trim());
      formData.append("portfolio", portfolio.trim());
      formData.append("coverNote", coverNote.trim());
      formData.append("privacyConsent", String(privacyConsent));

      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const result = await submitCareerApplication(formData);
      if (result.success) {
        setSubmittedAppId(result.applicationId || result.data?.applicationCode || "APP-CONFIRMED");
        setResumeFile(null);
        setFileError(null);
      } else {
        setErrorMessage(result.error || "Failed to submit application. Please verify your details.");
      }
    } catch {
      setErrorMessage("Network connection error. Please try again or email support@anrika.co.in.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedAppId(null);
    setFullName("");
    setEmail("");
    setPhone("");
    setCurrentLocation("");
    setPreferredWorkMode("Remote");
    setExperience("Fresher");
    setEducation("");
    setTechnicalSkills("");
    setLinkedinUrl("");
    setPortfolio("");
    setCoverNote("");
    setPrivacyConsent(false);
    setResumeFile(null);
    setFileError(null);
    setErrorMessage(null);
  };

  const positionOptions = jobs.length > 0 ? jobs : [];

  return (
    <section
      id="application-form"
      className="py-16 md:py-24 px-6 md:px-12 bg-white border-t border-[#722F37]/15"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#722F37]">
            APPLICATION FORM
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#342A29] tracking-tight">
            Apply Without Creating an Account
          </h2>
          <p className="text-sm sm:text-base text-[#342A29]/75 max-w-2xl mx-auto">
            Complete the form below to apply for an open role or submit a General Application. You will receive an immediate reference number upon submission.
          </p>
        </div>

        {submittedAppId ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-[#F5EBDD] border border-[#722F37]/30 text-center space-y-5 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#722F37] text-white flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#342A29]">
              Application Submitted Successfully
            </h3>
            <p className="text-sm sm:text-base text-[#342A29]/80 max-w-lg mx-auto">
              Thank you for applying for <strong className="text-[#722F37]">{appliedRole}</strong> ({preferredWorkMode} preference).
            </p>
            <div className="inline-block px-5 py-2.5 rounded-xl bg-white border border-[#722F37]/25 font-mono text-xs sm:text-sm text-[#722F37] font-bold shadow-sm">
              Application Reference Number: {submittedAppId}
            </div>
            <p className="text-xs sm:text-sm text-[#342A29]/70 max-w-md mx-auto">
              A confirmation email has been dispatched to your inbox, and our recruitment team will review your application carefully.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-7 py-3 rounded-full bg-[#722F37] text-white text-xs sm:text-sm font-semibold tracking-wider hover:bg-[#581d22] transition-colors shadow-sm"
              >
                Submit Another Application
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 bg-[#F5EBDD]/40 p-6 sm:p-10 rounded-3xl border border-[#722F37]/15 shadow-sm"
          >
            {errorMessage && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>
            </div>

            {/* Row 2: Mobile Number & Current Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Current Location *
                </label>
                <input
                  type="text"
                  required
                  value={currentLocation}
                  onChange={(e) => setCurrentLocation(e.target.value)}
                  placeholder="City, State"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>
            </div>

            {/* Row 3: Position Applied For & Preferred Work Mode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Position Applied For *
                </label>
                <select
                  value={appliedRole}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setAppliedRole(nextTitle);
                    const matched = positionOptions.find((j) => j.title === nextTitle);
                    const nextId =
                      nextTitle === "General Application"
                        ? "general-application"
                        : matched?.id || "general-application";
                    setAppliedJobId(nextId);
                    onRoleChange?.(nextTitle, nextId);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] text-sm outline-none focus:border-[#722F37] transition-colors"
                >
                  {positionOptions.map((j) => (
                    <option key={j.id} value={j.title}>
                      {j.title} ({j.department})
                    </option>
                  ))}
                  {positionOptions.length === 0 && (
                    <>
                      <option value="Telecaller">Telecaller</option>
                      <option value="CRM Executive">CRM Executive</option>
                    </>
                  )}
                  <option value="General Application">General Application</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Preferred Work Mode *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(["Remote", "Onsite"] as WorkMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreferredWorkMode(mode)}
                      className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                        preferredWorkMode === mode
                          ? "bg-[#722F37] text-white border-[#722F37] shadow-sm"
                          : "bg-white text-[#342A29] border-[#722F37]/20 hover:border-[#722F37]/50"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 4: Experience Level & Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Experience Level *
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] text-sm outline-none focus:border-[#722F37] transition-colors"
                >
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Education *
                </label>
                <input
                  type="text"
                  required
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.Com / B.Sc / BBA / Diploma"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>
            </div>

            {/* Row 5: Technical Skills */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                Technical Skills & Languages
              </label>
              <input
                type="text"
                value={technicalSkills}
                onChange={(e) => setTechnicalSkills(e.target.value)}
                placeholder="e.g. Excel, Google Sheets, CRM Tools, Tamil & English Communication"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
              />
            </div>

            {/* Row 6: LinkedIn & Portfolio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  LinkedIn Profile (Optional)
                </label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Portfolio URL (Optional)
                </label>
                <input
                  type="url"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="https://yourportfolio.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors"
                />
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                  Resume Upload (PDF, DOC, DOCX up to 10MB) *
                </label>
              </div>

              {!resumeFile ? (
                <label className="border-2 border-dashed border-[#722F37]/30 hover:border-[#722F37] rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-white/80 hover:bg-white transition-all group">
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
                    Click to select your Resume / CV
                  </span>
                  <span className="text-[11px] text-[#342A29]/60 mt-1">
                    Supported formats: PDF, DOC, DOCX (Max 10MB)
                  </span>
                </label>
              ) : (
                <div className="p-4 rounded-xl bg-white border border-[#722F37]/30 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#722F37]/10 text-[#722F37] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#342A29] truncate max-w-[200px] sm:max-w-xs">
                        {resumeFile.name}
                      </p>
                      <p className="text-[11px] text-[#342A29]/60">
                        {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to upload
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
                <p className="text-xs text-red-600 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{fileError}</span>
                </p>
              )}
            </div>

            {/* Cover Letter */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#342A29] uppercase tracking-wider block">
                Cover Letter (Optional)
              </label>
              <textarea
                rows={4}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="Share why you are interested in this role at Anrika Digital Innovation..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#722F37]/20 text-[#342A29] placeholder-[#342A29]/40 text-sm outline-none focus:border-[#722F37] transition-colors resize-none"
              />
            </div>

            {/* Privacy Consent */}
            <div className="p-4 rounded-xl bg-white/80 border border-[#722F37]/15">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#722F37] rounded cursor-pointer shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#342A29]/80 leading-relaxed">
                  I consent to Anrika Digital Innovation storing and reviewing my application information and resume strictly for recruitment evaluation in accordance with our{" "}
                  <Link href="/privacy" className="text-[#722F37] font-semibold underline">
                    Privacy Policy
                  </Link>
                  . *
                </span>
              </label>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#342A29]/65">
                <ShieldCheck className="w-4 h-4 text-[#722F37] shrink-0" />
                <span>Direct & secure submission • No candidate login needed</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#722F37] hover:bg-[#581d22] disabled:opacity-60 text-[#F5EBDD] hover:text-white text-sm font-semibold tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Recruitment Contact */}
        <div className="mt-10 text-center p-5 rounded-2xl border border-dashed border-[#722F37]/25 bg-[#F5EBDD]/30">
          <p className="text-xs sm:text-sm text-[#342A29]/75">
            Questions about Careers? Email{" "}
            <a
              href="mailto:support@anrika.co.in"
              className="font-bold text-[#722F37] underline underline-offset-2"
            >
              support@anrika.co.in
            </a>{" "}
            or reach our desk on WhatsApp at{" "}
            <a
              href="https://wa.me/917845985551?text=Hello%20ANRIKA%20Recruitment%20Team"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#722F37] underline underline-offset-2"
            >
              +91 78459 85551
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
