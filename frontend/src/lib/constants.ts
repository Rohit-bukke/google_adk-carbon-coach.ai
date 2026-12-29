/**
 * Application-wide constants.
 * Centralized in one place so environment-driven values are easy to audit.
 */

export const APP_NAME = "Carbon Coach";
export const APP_VERSION = "1.0.0";

/** Default pagination limits */
export const DEFAULT_LIMIT = 50;
export const MAX_LIMIT = 200;

/** Supported languages mirroring the backend ChatRequest schema */
export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
] as const;

export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

/** Analytics periods matching the backend schema */
export const ANALYTICS_PERIODS = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", "label": "This Month" },
  { value: "all", label: "All Time" },
] as const;

export type AnalyticsPeriod = (typeof ANALYTICS_PERIODS)[number]["value"];

/** Leaderboard grouping options */
export const LEADERBOARD_GROUPS = [
  { value: "hostel", label: "Hostel" },
  { value: "department", label: "Department" },
] as const;

export type LeaderboardGroup = (typeof LEADERBOARD_GROUPS)[number]["value"];

/** Emission categories used across the app */
export const EMISSION_CATEGORIES = [
  "travel",
  "electricity",
  "appliance",
  "food",
  "waste",
] as const;

export type EmissionCategory = (typeof EMISSION_CATEGORIES)[number];

/** Category display metadata (color, icon hint, label) */
export const CATEGORY_META: Record<EmissionCategory, { label: string; color: string; icon: string }> = {
  travel: { label: "Travel", color: "bg-blue-500", icon: "Car" },
  electricity: { label: "Electricity", color: "bg-amber-500", icon: "Zap" },
  appliance: { label: "Appliances", color: "bg-indigo-500", icon: "Settings" },
  food: { label: "Food", color: "bg-emerald-500", icon: "Leaf" },
  waste: { label: "Waste", color: "bg-rose-500", icon: "Trash2" },
};

/** Local storage keys */
export const STORAGE_KEYS = {
  USER_ID: "carbon_coach_user_id",
  SESSION_ID: "carbon_coach_session_id",
  LANGUAGE: "carbon_coach_language",
  THEME: "carbon_coach_theme",
  GROUP_ID: "carbon_coach_group_id",
} as const;

/** Default values */
export const DEFAULTS = {
  userId: "default_user",
  sessionId: "default_session",
  language: "en" as SupportedLanguageCode,
  groupId: "campus_general",
} as const;

/** Route paths */
export const ROUTES = {
  HOME: "/",
  CHAT: "/chat",
  DASHBOARD: "/dashboard",
  ANALYTICS: "/analytics",
  LEADERBOARD: "/leaderboard",
  ACTIVITIES: "/activities",
  SETTINGS: "/settings",
  NOT_FOUND: "*",
} as const;
