import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useUserSummary } from "./useSummary";
import { getUserSummary } from "@/api";
import { useUserStore } from "@/store/useUserStore";

vi.mock("@/api", () => ({
  getUserSummary: vi.fn(),
}));

vi.mock("@/store/useUserStore", () => ({
  useUserStore: vi.fn(),
}));

const mockGetUserSummary = vi.mocked(getUserSummary);
const mockUseUserStore = vi.mocked(useUserStore);

describe("useUserSummary", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseUserStore.mockImplementation((selector) => selector({ userId: "user_1" } as any));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches summary with userId and period", async () => {
    const mockData = {
      status: "success",
      user_id: "user_1",
      period: "week",
      date_range: { start: null, end: null },
      total_kg_co2e: 12.5,
      by_category: { travel: 5.0, food: 7.5 },
      top_category: "food",
      benchmark: { benchmark_kg_co2e: 20.0, difference_kg_co2e: -7.5, label: "Below average", source: "CEA" },
    } as any;
    mockGetUserSummary.mockResolvedValue(mockData);

    const { result } = renderHook(() => useUserSummary("week"));

    await act(async () => {
      await result.current.refetch?.();
    });

    expect(mockGetUserSummary).toHaveBeenCalledWith("user_1", "week", undefined);
    expect(result.current.data?.total_kg_co2e).toBe(12.5);
  });

  it("is disabled when no userId", () => {
    mockUseUserStore.mockImplementation((selector) => selector({ userId: "" } as any));
    const { result } = renderHook(() => useUserSummary("week"));
    expect(result.current.isPending).toBe(false);
    expect(result.current.data).toBeUndefined();
  });
});
