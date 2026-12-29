import { useQuery } from "@tanstack/react-query";
import { getHealth, getReadiness } from "@/api";
import type { HealthResponse, ReadyResponse } from "@/types/api";

export function useHealth(enabled = true) {
  return useQuery<HealthResponse, Error>({
    queryKey: ["health"],
    queryFn: () => getHealth(),
    enabled,
    staleTime: 30_000,
    refetchInterval: 60_000,
  });
}

export function useReadiness(enabled = true) {
  return useQuery<ReadyResponse, Error>({
    queryKey: ["ready"],
    queryFn: () => getReadiness(),
    enabled,
    staleTime: 30_000,
  });
}
