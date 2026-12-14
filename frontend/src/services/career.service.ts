import { apiClient, extractApiError, getRuntimeApiBaseUrl } from "@/lib/api-client";
import { ApplicationStatus, InterviewSchedule, JobApplication, JobOpening } from "@/types/careers";

export async function getCareerJobs(
  all = false,
  filters?: { department?: string; workMode?: string; search?: string }
): Promise<{
  success: boolean;
  jobs: JobOpening[];
}> {
  const params: Record<string, string | number> = { limit: 100 };
  if (all) params.all = "true";
  if (filters?.department && filters.department !== "All" && filters.department !== "All Positions") {
    params.department = filters.department;
  }
  if (filters?.workMode && (filters.workMode === "Remote" || filters.workMode === "Onsite")) {
    params.workMode = filters.workMode;
  }
  if (filters?.search) {
    params.search = filters.search;
  }

  const { data } = await apiClient.get("/careers", { params });
  return {
    success: Boolean(data?.success),
    jobs: data?.jobs || data?.data || [],
  };
}

export async function getCareerJobBySlug(slug: string): Promise<{
  success: boolean;
  job?: JobOpening;
  error?: string;
}> {
  try {
    const { data } = await apiClient.get(`/careers/${encodeURIComponent(slug)}`);
    return {
      success: Boolean(data?.success),
      job: data?.job || data?.data,
    };
  } catch (err) {
    return {
      success: false,
      error: extractApiError(err, "Unable to find the requested position."),
    };
  }
}

export async function createCareerJob(payload: Partial<JobOpening>) {
  try {
    const { data } = await apiClient.post("/careers", payload);
    return data;
  } catch (err) {
    return { success: false, error: extractApiError(err, "Failed to create position.") };
  }
}

export async function updateCareerJob(id: string, payload: Partial<JobOpening>) {
  try {
    const { data } = await apiClient.put(`/careers/${encodeURIComponent(id)}`, payload);
    return data;
  } catch (err) {
    return { success: false, error: extractApiError(err, "Failed to update position.") };
  }
}

export async function deleteCareerJob(id: string) {
  try {
    const { data } = await apiClient.delete(`/careers/${encodeURIComponent(id)}`);
    return data;
  } catch (err) {
    return { success: false, error: extractApiError(err, "Failed to delete position.") };
  }
}

export async function submitCareerApplication(formData: FormData) {
  try {
    const { data } = await apiClient.post("/applications", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  } catch (err) {
    return {
      success: false,
      error: extractApiError(err, "Unable to submit application. Please try again."),
    };
  }
}

export async function getCareerApplications(): Promise<{
  success: boolean;
  applications: JobApplication[];
}> {
  const { data } = await apiClient.get("/applications", { params: { limit: 100 } });
  return {
    success: Boolean(data?.success),
    applications: data?.applications || data?.data || [],
  };
}

export async function updateCareerApplication(
  id: string,
  payload: {
    status?: ApplicationStatus;
    adminNotes?: string;
    interviewSchedule?: InterviewSchedule;
  }
) {
  const { data } = await apiClient.patch(`/applications/${encodeURIComponent(id)}`, payload);
  return data;
}

export async function deleteCareerApplication(id: string) {
  const { data } = await apiClient.delete(`/applications/${encodeURIComponent(id)}`);
  return data;
}

export function getSecureResumeDownloadUrl(applicationId: string): string {
  return `${getRuntimeApiBaseUrl()}/applications/${encodeURIComponent(applicationId)}/resume`;
}
