import { apiClient } from "@/lib/api-client";

export async function getServices(params?: Record<string, string | number | boolean>) {
  const { data } = await apiClient.get("/services", { params });
  return data;
}

export async function getServiceById(idOrSlug: string) {
  const { data } = await apiClient.get(`/services/${idOrSlug}`);
  return data;
}

export async function createService(payload: Record<string, unknown>) {
  const { data } = await apiClient.post("/services", payload);
  return data;
}

export async function updateService(id: string, payload: Record<string, unknown>) {
  const { data } = await apiClient.put(`/services/${id}`, payload);
  return data;
}

export async function deleteService(id: string) {
  const { data } = await apiClient.delete(`/services/${id}`);
  return data;
}
