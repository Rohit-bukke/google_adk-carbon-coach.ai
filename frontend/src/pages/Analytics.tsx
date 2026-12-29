import * as React from "react";
import { useUserSummary, useUserActivities } from "@/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCo2e, toTitleCase, CATEGORY_META, EMISSION_CATEGORIES } from "@/lib/constants";
import { ANALYTICS_PERIODS } from "@/lib/constants";
import { EmptyState } from "@/components/common/EmptyState";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUserStore } from "@/store/useUserStore";

export function Analytics() {
  const userId = useUserStore((state) => state.userId);
  const [period, setPeriod] = React.useState<"today" | "week" | "month" | "all">("week");

  const { data: summary, isPending } = useUserSummary(period);
  const { data: activities } = useUserActivities(undefined, 200);

  if (isPending && !summary) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="text-muted-foreground">Loading analytics…</div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="rounded-2xl p-8 text-center">
        <EmptyState icon="chart" title="No analytics yet" description="Start logging activities to see trends and insights." />
      </div>
    );
  }

  const total = summary.total_kg_co2e;
  const byCategory = summary.by_category;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics</h2>
          <p className="text-muted-foreground">Detailed breakdown of your emissions over {period}.</p>
        </div>
        <Select value={period} onValueChange={(v) => setPeriod(v as any)}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Period" />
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

      <div className="grid gap-4 md:grid-cols-4">
        {EMISSION_CATEGORIES.map((cat) => {
          const value = byCategory[cat] ?? 0;
          const meta = CATEGORY_META[cat];
          return (
            <Card key={cat} className="rounded-2xl shadow-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{meta.label}</p>
                  <p className="text-xl font-bold text-foreground">{value.toFixed(2)} kg CO2e</p>
                </div>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${meta.color}`}>
                  <span className="text-white font-bold text-xs">{meta.label.charAt(0)}</span>
                </div>
              </div>
              <div className="mt-3 h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full"
                  style={{ backgroundColor: meta.color === "bg-blue-500" ? "#3b82f6" : meta.color === "bg-amber-500" ? "#f59e0b" : meta.color === "bg-indigo-500" ? "#6366f1" : meta.color === "bg-emerald-500" ? "#10b981" : "#f43f5e", width: `${Math.min((value / Math.max(total, 1)) * 100, 100)}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {total > 0 ? `${((value / total) * 100).toFixed(1)}% of total` : "0% of total"}
              </p>
            </Card>
          );
        })}
      </div>

      <Card className="rounded-2xl shadow-card">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardContent className="p-0 pt-4">
          {!activities?.activities?.length ? (
            <div className="p-8 text-center text-muted-foreground text-sm">No recent activities.</div>
          ) : (
            <div className="divide-y divide-input">
              {activities.activities.slice(0, 10).map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full flex items-center justify-center bg-carbon-500/10">
                      <span className="text-carbon-600 font-medium text-xs">
                        {activity.category.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{toTitleCase(activity.category)}</p>
                      <p className="text-xs text-muted-foreground">{activity.activity_date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">{activity.kg_co2e.toFixed(2)} kg CO2e</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
