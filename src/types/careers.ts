export type JobDepartment =
  | "Engineering"
  | "Design"
  | "Growth"
  | "Media"
  | "Operations"
  | "Strategy";

export type JobStatus = "active" | "draft" | "closed";

export type ApplicationStatus =
  | "new"
  | "reviewing"
  | "shortlisted"
  | "rejected"
  | "hired";

export interface JobOpening {
  id: string;
  title: string;
  department: JobDepartment;
  location: string;
  type: string;
  experience: string;
  salary?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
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
  portfolio: string;
  experience?: string;
  coverNote: string;
  resumeUrl?: string;
  resumeName?: string;
  status: ApplicationStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface CareersDataStore {
  jobs: JobOpening[];
  applications: JobApplication[];
}
