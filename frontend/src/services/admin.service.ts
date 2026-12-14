import { apiClient } from "@/lib/api-client";

export async function getAdminDashboardStats() {
  const { data } = await apiClient.get("/admin/dashboard");
  return data;
}

export async function uploadAdminMedia(file: File, folder = "media") {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const { data } = await apiClient.post("/admin/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function getAdminSettings() {
  const { data } = await apiClient.get("/settings");
  return data;
}

export async function saveAdminSetting(key: string, value: unknown, description?: string) {
  const { data } = await apiClient.put(`/settings/${key}`, { key, value, description });
  return data;
}
