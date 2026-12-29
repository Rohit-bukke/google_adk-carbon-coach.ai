import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { EMISSION_CATEGORIES, CATEGORY_META } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CategoryBreakdownProps {
  byCategory: Record<string, number>;
  total: number;
}

const COLORS = ["#22c55e", "#f59e0b", "#6366f1", "#10b981", "#f43f5e"];

export function CategoryBreakdown({ byCategory, total }: CategoryBreakdownProps) {
  const data = EMISSION_CATEGORIES.map((cat, i) => ({
    name: CATEGORY_META[cat].label,
    value: Math.max(byCategory[cat] ?? 0, 0),
    color: COLORS[i % COLORS.length],
  }));

  const hasData = data.some((d) => d.value > 0);

  return (
    <Card className="rounded-2xl shadow-card">
      <CardHeader>
        <CardTitle>Emissions by Category</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 min-h-[300px]">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Tooltip
                  content={({ active, payload, label }: any) => {
                    if (active && payload && payload.length) {
                      const [item] = payload;
                      const pct = total > 0 ? ((item.value as number) / total) * 100 : 0;
                      return (
                        <div className="p-3 text-sm">
                          <p className="font-medium">{label}</p>
                          <p className="text-muted-foreground">
                            {item.value.toFixed(2)} kg CO2e ({pct.toFixed(1)}%)
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                >
                  {(props: any) => {
                    if (props.active && props.payload && props.payload.length) {
                      const [item] = props.payload;
                      const pct = total > 0 ? ((item.value as number) / total) * 100 : 0;
                      return (
                        <div className="p-3 text-sm">
                          <p className="font-medium">{props.label}</p>
                          <p className="text-muted-foreground">
                            {item.value.toFixed(2)} kg CO2e ({pct.toFixed(1)}%)
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                </Tooltip>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  fill="#8884d8"
                  label
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="md:col-span-5 space-y-3">
            {!hasData ? (
              <div className="text-center py-8 text-sm text-muted-foreground">
                No emissions data yet. Start tracking in the chat.
              </div>
            ) : (
              data
                .filter((d) => d.value > 0)
                .sort((a, b) => b.value - a.value)
                .map((d) => {
                  const pct = total > 0 ? (d.value / total) * 100 : 0;
                  return (
                    <div key={d.name} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground">{d.name}</span>
                        <span className="text-muted-foreground">{pct.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            backgroundColor: d.color,
                            width: `${Math.min(pct, 100)}%`,
                          }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {d.value.toFixed(2)} kg CO2e
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
