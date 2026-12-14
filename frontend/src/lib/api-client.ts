import axios, { AxiosError, AxiosInstance } from "axios";

const DEFAULT_BACKEND_API_URL = "http://localhost:5000/api";

export const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || DEFAULT_BACKEND_API_URL).replace(/\/+$/, "");

/**
 * Shared Axios HTTP client pointing to the Express backend (`NEXT_PUBLIC_API_URL`).
 * Uses `withCredentials: true` so HTTP-only authentication cookies are sent seamlessly.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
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
