import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";

import type { ErrorResponse } from "@/types/api";

/**
 * Resolve the base URL from Vite env with a sensible fallback.
 * Vite exposes env vars prefixed with VITE_ on import.meta.env.
 */
function resolveBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  return configured ? configured.replace(/\/+$/, "") : "http://localhost:8000";
}

function resolveTimeout(): number {
  const parsed = Number(import.meta.env.VITE_API_TIMEOUT_MS);
  return Number.isFinite(parsed) ? parsed : 30000;
}

/**
 * Extract a human-readable error message from an Axios error.
 * Prefers the backend's structured ErrorResponse.detail, falls back to
 * the standard message, then a generic fallback.
 */
export function extractApiError(err: unknown): { message: string; requestId?: string } {
  const axiosErr = err as AxiosError<ErrorResponse>;

  if (axiosErr.response?.data) {
    const { error, detail, request_id } = axiosErr.response.data;
    const detailText =
      typeof detail === "string" ? detail : detail !== null && typeof detail === "object" ? JSON.stringify(detail) : String(detail ?? error);
    return { message: detailText || error || "An unexpected error occurred", requestId: request_id };
  }

  if (axiosErr.isAxiosError) {
    if (axiosErr.code === "ECONNABORTED") {
      return { message: "The request timed out. Please try again." };
    }
    if (!axiosErr.response) {
      return { message: "Unable to reach the server. Please check your connection and try again." };
    }
    return { message: `Server error (${axiosErr.response.status}). Please try again later.` };
  }

  return { message: "An unexpected error occurred. Please try again." };
}

/**
 * Creates a pre-configured Axios instance with:
 * - JSON content type
 * - Request timeout from env
 * - X-Request-ID header for tracing
 * - Response interceptor that normalizes errors
 */
export function createApiClient(baseUrl?: string): AxiosInstance {
  const client: AxiosInstance = axios.create({
    baseURL: baseUrl ?? resolveBaseUrl(),
    timeout: resolveTimeout(),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  // Request interceptor: attach tracing header
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      config.headers["X-Request-ID"] = `req_${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor: normalize error shape so callers only handle one contract
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => Promise.reject(extractApiError(error))
  );

  return client;
}

/** Default (singleton) client used by the typed API functions below. */
export const apiClient = createApiClient();

export type { AxiosRequestConfig };
