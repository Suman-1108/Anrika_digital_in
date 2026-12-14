import { apiClient, extractApiError } from "@/lib/api-client";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  lastLoginAt?: string;
}

export interface LoginPayload {
  email?: string;
  password?: string;
  passcode?: string;
}

export async function loginAdmin(payload: LoginPayload): Promise<{
  success: boolean;
  user?: AdminUser;
  error?: string;
}> {
  try {
    const { data } = await apiClient.post("/auth/login", payload);
    return {
      success: Boolean(data?.success),
      user: data?.data?.user,
      error: data?.error,
    };
  } catch (err) {
    return {
      success: false,
      error: extractApiError(err, "Authentication failed."),
    };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiClient.post("/auth/logout");
  } catch {
    // Ignore logout network issues; clear local state cleanly
  }
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  try {
    const { data } = await apiClient.get("/auth/me");
    return data?.data?.user || null;
  } catch {
    return null;
  }
}

export async function changeAdminPassword(currentPassword: string, newPassword: string) {
  const { data } = await apiClient.patch("/auth/password", { currentPassword, newPassword });
  return data;
}
