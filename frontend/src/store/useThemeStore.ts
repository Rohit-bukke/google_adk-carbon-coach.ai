import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { SupportedLanguageCode } from "@/lib/constants";
import { STORAGE_KEYS } from "@/lib/constants";

export type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: STORAGE_KEYS.THEME,
      storage: createJSONStorage(() => localStorage),
    }
  )
);

/**
 * Resolves the actual document theme ("light" | "dark") from the stored theme
 * preference, respecting the system color scheme when set to "system".
 */
export function resolveTheme(stored: Theme): "light" | "dark" {
  if (stored === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return stored;
}
