import { useQuery } from "@tanstack/react-query";
import { getCampusLeaderboard } from "@/api";
import type { LeaderboardResponse } from "@/types/api";

export function useCampusLeaderboard(
  groupBy: "hostel" | "department" = "hostel",
  period: "today" | "week" | "month" | "all" = "week",
  enabled = true
) {
  return useQuery<LeaderboardResponse, Error>({
    queryKey: ["leaderboard", groupBy, period],
    queryFn: () => getCampusLeaderboard({ group_by: groupBy, period }),
    enabled,
    staleTime: 60_000,
  });
}
