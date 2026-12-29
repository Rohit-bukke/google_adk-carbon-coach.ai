import * as React from "react";
import { useUserSummary } from "@/hooks";
import { StatCard } from "@/components/dashboard/StatCard";
import { CategoryBreakdown } from "@/components/dashboard/CategoryBreakdown";
import { EmptyState } from "@/components/common/EmptyState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCo2e, formatNumber } from "@/lib/utils";
import { ANALYTICS_PERIODS } from "@/lib/constants";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUserStore } from "@/store/useUserStore";

export function Dashboard() {
  const { data: summary, isPending, error } = useUserSummary("week");
  const { language } = useUserStore();

  const [period, setPeriod] = React.useState<"today" | "week" | "month" | "all">("week");

  const total = summary?.total_kg_co2e ?? 0;
  const previous = summary?.previous_period_kg_co2e;
  const changePct = summary?.change_vs_previous_pct;
  const topCategory = summary?.top_category;

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h3 className="font-semibold mb-2">Failed to load dashboard</h3>
        <p className="text-sm">{error.message}</p>
      </div>
    );
  }

  if (isPending && !summary) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="text-muted-foreground">Loading your dashboard…</div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="rounded-2xl p-8 text-center">
        <EmptyState icon="chart" title="No data yet" description="Start a conversation with Carbon Coach to log your first activity." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          <p className="text-muted-foreground">Your carbon footprint overview for {period}.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Period</span>
          <Select
            value={period}
            onValueChange={(value) => setPeriod(value as any)}
          >
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              {ANALYTICS_PERIODS.map((p) => (
                <SelectItem key={p.value} value={p.value as string}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Emissions"
          value={formatCo2e(total)}
          subtitle="This period"
          change={
            changePct != null && previous != null
              ? { value: `${Math.abs(changePct).toFixed(1)}%`, positive: changePct <= 0 }
              : undefined
          }
        />
        <StatCard
          title="Benchmark"
          value={formatCo2e(summary.benchmark.benchmark_kg_co2e, 1)}
          subtitle={summary.benchmark.label}
        />
        <StatCard
          title="Difference vs Benchmark"
          value={formatCo2e(summary.benchmark.difference_kg_co2e, 1)}
          subtitle={summary.total_kg_co2e <= summary.benchmark.benchmark_kg_co2e ? "Below average" : "Above average"}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <CategoryBreakdown byCategory={summary.by_category} total={total} />
        <Card className="rounded-2xl shadow-card flex flex-col">
          <CardHeader>
            <CardTitle>Top Category</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center text-center py-4">
            <div className="text-3xl font-bold">{formatCo2e(summary.by_category[topCategory ?? "travel"] ?? 0)}</div>
            <p className="text-sm text-muted-foreground mt-2">
              {topCategory ? `${topCategory.charAt(0).toUpperCase() + topCategory.slice(1)} is your largest source` : "—"}
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-card flex flex-col">
          <CardHeader>
            <CardTitle>Change vs Previous</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center text-center py-4">
            <div className={changePct != null ? `text-3xl font-bold ${changePct <= 0 ? "text-carbon-600" : "text-red-500"}` : "text-3xl font-bold text-muted-foreground"}>
              {changePct != null ? `${changePct > 0 ? "+" : ""}${changePct.toFixed(1)}%` : "—"}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {previous != null ? `vs ${formatCo2e(previous)} last period` : "No prior data"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
