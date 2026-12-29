import { useQuery } from "@tanstack/react-query";
import { getUserActivities } from "@/api";
import type { ActivitiesListResponse } from "@/types/api";
import { useUserStore } from "@/store/useUserStore";

export function useUserActivities(category?: string, limit = 50, enabled = true) {
  const userId = useUserStore((state) => state.userId);

  return useQuery<ActivitiesListResponse, Error>({
    queryKey: ["activities", userId, category, limit],
    queryFn: () => getUserActivities(userId, { category, limit }),
    enabled: enabled && Boolean(userId),
    staleTime: 60_000,
  });
}
