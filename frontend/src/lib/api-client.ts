import axios, { AxiosError, AxiosInstance } from "axios";

const DEFAULT_LOCAL_SERVER_API_URL = "http://localhost:5000/api";

/**
 * Resolves the Express backend base URL at runtime:
 * - Browser: uses same-origin `/api` under Vercel Services rewrites (or explicit `NEXT_PUBLIC_API_URL` for standalone dev).
 * - Server (SSR / functions): prefers Vercel's runtime-injected service binding `BACKEND_URL` (`new URL("/api", process.env.BACKEND_URL)`).
 */
export function getRuntimeApiBaseUrl(): string {
  const configuredPublicUrl = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");

  if (typeof window !== "undefined") {
    const isLocalHost =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

    if (configuredPublicUrl) {
      // Guard deployed browsers against accidentally built localhost URLs
      if (!isLocalHost && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configuredPublicUrl)) {
        return "/api";
      }
      return configuredPublicUrl;
    }

    return "/api";
  }

  // Server runtime: read Vercel Service Binding (`BACKEND_URL`) dynamically at request time
  const boundBackendUrl = (process.env.BACKEND_URL || "").trim();
  if (boundBackendUrl) {
    return new URL("/api", boundBackendUrl).toString().replace(/\/+$/, "");
  }

  if (configuredPublicUrl && /^https?:\/\//i.test(configuredPublicUrl)) {
    return configuredPublicUrl;
  }

  return DEFAULT_LOCAL_SERVER_API_URL;
}

export const API_BASE_URL = getRuntimeApiBaseUrl();

/**
 * Shared Axios HTTP client routed to the Express `backend` service.
 * Evaluates `baseURL` per request so runtime bindings (`BACKEND_URL`) resolve outside build time.
 * Sends `withCredentials: true` for HTTP-only authentication cookies.
 */
export const apiClient: AxiosInstance = axios.create({
  withCredentials: true,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (!config.baseURL) {
    config.baseURL = getRuntimeApiBaseUrl();
  }
  return config;
});

/**
 * Extracts a clean, user-friendly error message from Axios or standard errors.
 */
export function extractApiError(error: unknown, fallback = "Unable to complete request."): string {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ error?: string; message?: string }>;
    return (
      axiosErr.response?.data?.error ||
      axiosErr.response?.data?.message ||
      axiosErr.message ||
      fallback
    );
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}
