/**
 * Typed API client for Carbon Coach.
 *
 * Every function returns the parsed response body and throws a normalized
 * `{ message, requestId? }` error on failure. Callers wrap invocations in
 * TanStack Query or try/catch as appropriate.
 *
 * Base URL and timeout are read from Vite env (VITE_API_BASE_URL, VITE_API_TIMEOUT_MS).
 */

import { apiClient, type AxiosRequestConfig, extractApiError } from "./client";

import type {
  ActivitiesListResponse,
  AuditReport,
  BenchmarkDetail,
  ChatRequest,
  ChatResponse,
  ErrorResponse,
  HealthResponse,
  LeaderboardResponse,
  ReadyResponse,
  SummaryResponse,
  ToolCallTrace,
} from "@/types/api";

/* ------------------------------------------------------------------ */
/* Chat                                                               */
/* ------------------------------------------------------------------ */

/** POST /chat — send a message to the conversational agent. */
export async function sendChatMessage(
  payload: ChatRequest,
  config?: AxiosRequestConfig
): Promise<ChatResponse> {
  const { data } = await apiClient.post<ChatResponse>("/chat", payload, config);
  return data;
}

/** POST /chat/stream — SSE stream (returns a ReadableStream of text events). */
export async function streamChatMessage(
  payload: ChatRequest,
  onEvent: (event: { type: string; data: string }) => void,
  config?: AxiosRequestConfig
): Promise<void> {
  const controller = new AbortController();
  const signal = (config?.signal ?? controller.signal) as AbortSignal;

  try {
    const response = await fetch(`${apiClient.defaults.baseURL}/chat/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        "X-Request-ID": `req_${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
      },
      body: JSON.stringify(payload),
      signal,
    });

    if (!response.ok || !response.body) {
      let detail: unknown = response.statusText;
      try {
        detail = await response.json();
      } catch {
        // ignore parse errors, use statusText
      }
      throw extractApiError({ response: { data: detail, status: response.status } } as never);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) continue;
        const eventLine = line.split("\n").find((l) => l.startsWith("data: "));
        const eventName = line.split("\n").find((l) => l.startsWith("event: "));
        if (eventLine) {
          const payload = eventLine.slice("data: ".length);
          if (payload === "[DONE]") {
            onEvent({ type: "done", data: "" });
          } else {
            onEvent({ type: eventName ? eventName.slice("event: ".length) : "message", data: payload });
          }
        }
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw { message: "Request was cancelled.", requestId: undefined };
    }
    throw err;
  }
}

/* ------------------------------------------------------------------ */
/* Analytics                                                          */
/* ------------------------------------------------------------------ */

/** GET /summary/{user_id} — user emissions summary with benchmarks. */
export async function getUserSummary(
  userId: string,
  period: "today" | "week" | "month" | "all" = "week",
  config?: AxiosRequestConfig
): Promise<SummaryResponse> {
  const { data } = await apiClient.get<SummaryResponse>(`/summary/${encodeURIComponent(userId)}`, {
    params: { period },
    ...config,
  });
  return data;
}

/** GET /activities/{user_id} — paginated activity history. */
export async function getUserActivities(
  userId: string,
  params?: { category?: string; limit?: number },
  config?: AxiosRequestConfig
): Promise<ActivitiesListResponse> {
  const { data } = await apiClient.get<ActivitiesListResponse>(
    `/activities/${encodeURIComponent(userId)}`,
    { params, ...config }
  );
  return data;
}

/** GET /leaderboard — campus per-capita leaderboard. */
export async function getCampusLeaderboard(
  params?: { group_by?: "hostel" | "department"; period?: "today" | "week" | "month" | "all" },
  config?: AxiosRequestConfig
): Promise<LeaderboardResponse> {
  const { data } = await apiClient.get<LeaderboardResponse>("/leaderboard", { params, ...config });
  return data;
}

/* ------------------------------------------------------------------ */
/* System                                                             */
/* ------------------------------------------------------------------ */

/** GET /health — liveness probe. */
export async function getHealth(config?: AxiosRequestConfig): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>("/health", config);
  return data;
}

/** GET /ready — readiness probe. */
export async function getReadiness(config?: AxiosRequestConfig): Promise<ReadyResponse> {
  const { data } = await apiClient.get<ReadyResponse>("/ready", config);
  return data;
}

/* ------------------------------------------------------------------ */
/* Admin                                                              */
/* ------------------------------------------------------------------ */

/** POST /knowledge/ingest — trigger RAG re-indexing (requires admin token). */
export async function triggerKnowledgeIngest(
  payload: { knowledge_dir?: string },
  adminToken: string,
  config?: AxiosRequestConfig
): Promise<{ status: string; files_indexed: number; chunks_indexed: number }> {
  const { data } = await apiClient.post(
    "/knowledge/ingest",
    payload,
    { headers: { "X-Admin-Token": adminToken }, ...config }
  );
  return {
    status: data.status,
    files_indexed: data.files_indexed,
    chunks_indexed: data.chunks_indexed,
  };
}

/* ------------------------------------------------------------------ */
/* Re-exports                                                         */
/* ------------------------------------------------------------------ */

export type { ChatRequest, ChatResponse, SummaryResponse, ActivitiesListResponse, LeaderboardResponse, HealthResponse, ReadyResponse, AuditReport, ToolCallTrace, BenchmarkDetail, ErrorResponse };
export { extractApiError };
