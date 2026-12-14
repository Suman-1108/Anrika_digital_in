import { apiClient } from "@/lib/api-client";

export async function getPortfolioProjects(params?: Record<string, string | number | boolean>) {
  const { data } = await apiClient.get("/projects", { params });
  return data;
}

export async function getPortfolioProjectById(idOrSlug: string) {
  const { data } = await apiClient.get(`/projects/${idOrSlug}`);
  return data;
}

export async function createPortfolioProject(payload: Record<string, unknown>) {
  const { data } = await apiClient.post("/projects", payload);
  return data;
}

export async function updatePortfolioProject(id: string, payload: Record<string, unknown>) {
  const { data } = await apiClient.put(`/projects/${id}`, payload);
  return data;
}

export async function deletePortfolioProject(id: string) {
  const { data } = await apiClient.delete(`/projects/${id}`);
  return data;
}
