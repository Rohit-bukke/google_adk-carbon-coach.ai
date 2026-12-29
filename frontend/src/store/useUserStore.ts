import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { SupportedLanguageCode } from "@/lib/constants";
import { DEFAULTS, STORAGE_KEYS } from "@/lib/constants";

interface UserState {
  userId: string;
  sessionId: string;
  language: SupportedLanguageCode;
  groupId: string;
  setUserId: (userId: string) => void;
  setSessionId: (sessionId: string) => void;
  setLanguage: (language: SupportedLanguageCode) => void;
  setGroupId: (groupId: string) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: DEFAULTS.userId,
      sessionId: DEFAULTS.sessionId,
      language: DEFAULTS.language,
      groupId: DEFAULTS.groupId,
      setUserId: (userId) => set({ userId }),
      setSessionId: (sessionId) => set({ sessionId }),
      setLanguage: (language) => set({ language }),
      setGroupId: (groupId) => set({ groupId }),
      reset: () => set({
        userId: DEFAULTS.userId,
        sessionId: DEFAULTS.sessionId,
        language: DEFAULTS.language,
        groupId: DEFAULTS.groupId,
      }),
    }),
    {
      name: "carbon_coach_user",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        userId: state.userId,
        sessionId: state.sessionId,
        language: state.language,
        groupId: state.groupId,
      }),
    }
  )
);
