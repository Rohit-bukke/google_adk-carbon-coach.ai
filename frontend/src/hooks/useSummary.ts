import { useQuery } from "@tanstack/react-query";
import { getUserSummary } from "@/api";
import type { SummaryResponse } from "@/types/api";
import { useUserStore } from "@/store/useUserStore";

export function useUserSummary(period: "today" | "week" | "month" | "all" = "week", enabled = true) {
  const userId = useUserStore((state) => state.userId);

  return useQuery<SummaryResponse, Error>({
    queryKey: ["summary", userId, period],
    queryFn: () => getUserSummary(userId, period),
    enabled: enabled && Boolean(userId),
    staleTime: 60_000,
  });
}
