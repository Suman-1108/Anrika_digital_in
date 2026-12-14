export type JobDepartment =
  | "Sales & Business Development"
  | "Customer Relationship Management"
  | "Engineering"
  | "Design"
  | "Growth"
  | "Media"
  | "Operations"
  | "Strategy"
  | string;

export type WorkMode = "Remote" | "Onsite";

export type JobStatus = "active" | "draft" | "closed";

export type ApplicationStatus =
  | "Applied"
  | "Under Review"
  | "Shortlisted"
  | "Interview Scheduled"
  | "Interview Completed"
  | "Selected"
  | "Rejected"
  | "Hired"
  | "new"
  | "reviewing"
  | "shortlisted"
  | "rejected"
  | "hired";

export const APPLICATION_STATUS_OPTIONS: Array<{
  value: ApplicationStatus;
  label: string;
}> = [
  { value: "Applied", label: "Applied" },
  { value: "Under Review", label: "Under Review" },
  { value: "Shortlisted", label: "Shortlisted" },
  { value: "Interview Scheduled", label: "Interview Scheduled" },
  { value: "Interview Completed", label: "Interview Completed" },
  { value: "Selected", label: "Selected" },
  { value: "Hired", label: "Hired" },
  { value: "Rejected", label: "Rejected" },
];

export interface InterviewSchedule {
  date?: string;
  time?: string;
  mode?: string;
  meetingLinkOrLocation?: string;
  notes?: string;
}

export interface JobOpening {
  id: string;
  slug?: string;
  title: string;
  department: JobDepartment;
  location: string;
  workModes?: WorkMode[];
  type: string;
  experience: string;
  salary?: string;
  openingsCount?: number | null;
  applicationDeadline?: string | null;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  preferredSkills?: string[];
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  currentLocation?: string;
  preferredWorkMode?: WorkMode;
  experience?: string;
  education?: string;
  technicalSkills?: string;
  linkedinUrl?: string;
  portfolio?: string;
  coverNote: string;
  privacyConsent?: boolean;
  resumeUrl?: string;
  resumeName?: string;
  status: ApplicationStatus;
  interviewSchedule?: InterviewSchedule;
  adminNotes?: string;
  createdAt: string;
}

export interface CareersDataStore {
  jobs: JobOpening[];
  applications: JobApplication[];
}
