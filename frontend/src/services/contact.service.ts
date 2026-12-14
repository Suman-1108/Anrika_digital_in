import { apiClient, extractApiError } from "@/lib/api-client";

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  description: string;
}

export async function submitContactEnquiry(payload: ContactEnquiryPayload) {
  try {
    const { data } = await apiClient.post("/contact", payload);
    return data;
  } catch (err) {
    return {
      success: false,
      error: extractApiError(err, "Failed to submit enquiry. Please try again."),
    };
  }
}

export async function getContactEnquiries(params?: Record<string, string | number>) {
  const { data } = await apiClient.get("/contact", { params });
  return data;
}

export async function updateContactEnquiry(
  id: string,
  payload: { status?: string; adminNotes?: string }
) {
  const { data } = await apiClient.patch(`/contact/${id}`, payload);
  return data;
}

export async function deleteContactEnquiry(id: string) {
  const { data } = await apiClient.delete(`/contact/${id}`);
  return data;
}
