/**
 * Shared API types.
 * These mirror the Pydantic v2 schemas in `api/schemas.py` so the frontend
 * and backend stay in sync. When the backend changes, update these types here.
 */

export type Language = "en" | "hi" | "te" | "hindi" | "telugu";

export interface ToolCallTrace {
  name: string;
  args: Record<string, unknown>;
  result: Record<string, unknown>;
  latency_ms?: number;
}

export interface AuditReport {
  audit_passed: boolean;
  extracted_numbers: string[];
  grounded_numbers: string[];
  ungrounded_numbers: string[];
  found_numbers: string[];
  flagged_numbers: string[];
  total_checked: number;
  audit_latency_ms: number;
  first_pass_audit_passed?: boolean;
  repair_triggered: boolean;
  post_repair_grounded?: boolean;
  notes?: string;
}

export interface ChatRequest {
  user_id?: string;
  session_id?: string;
  message: string;
  language?: Language;
  group_id?: string;
}

export interface ChatResponse {
  reply: string;
  tool_calls: ToolCallTrace[];
  session_id: string;
  user_id: string;
  audit: AuditReport | null;
}

export interface ActivityItem {
  id: number;
  user_id: string;
  category: string;
  details: Record<string, unknown>;
  kg_co2e: number;
  activity_date: string;
  group_id?: string;
  created_at?: string;
}

export interface ActivitiesListResponse {
  status: string;
  user_id: string;
  total_count: number;
  activities: ActivityItem[];
}

export interface BenchmarkDetail {
  benchmark_kg_co2e: number;
  difference_kg_co2e: number;
  label: string;
  source: string;
}

export interface SummaryResponse {
  status: string;
  user_id: string;
  period: string;
  date_range: { [key: string]: string | null };
  total_kg_co2e: number;
  by_category: Record<string, number>;
  top_category?: string;
  previous_period_kg_co2e?: number;
  change_vs_previous_pct?: number;
  benchmark: BenchmarkDetail;
}

export interface LeaderboardRankItem {
  rank: number;
  group_name: string;
  total_emissions_kg: number;
  active_members: number;
  per_capita_kg_co2e: number;
  total_activities: number;
}

export interface LeaderboardResponse {
  status: string;
  period: string;
  date_range: { [key: string]: string | null };
  leaderboard: LeaderboardRankItem[];
  metric: string;
}

export interface IngestRequest {
  knowledge_dir?: string;
}

export interface IngestResponse {
  status: string;
  files_indexed: number;
  chunks_indexed: number;
  collection_name: string;
  persist_dir: string;
}

export interface HealthResponse {
  status: string;
  version: string;
  agent_mode: string;
  storage: string;
  gemini_key_configured: boolean;
}

export interface ReadyCheckDetail {
  ok: boolean;
  detail?: string;
}

export interface ReadyResponse {
  status: string;
  checks: Record<string, ReadyCheckDetail>;
}

export interface ErrorResponse {
  error: string;
  detail: unknown;
  request_id?: string;
}

/** Streamed chat event types for SSE */
export type StreamEvent =
  | { type: "text"; delta: string }
  | { type: "done"; reply: string }
  | { type: "error"; message: string };
