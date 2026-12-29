import * as React from "react";
import { useCampusLeaderboard } from "@/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCo2e, toTitleCase } from "@/lib/utils";
import { ANALYTICS_PERIODS, LEADERBOARD_GROUPS } from "@/lib/constants";

export function Leaderboard() {
  const [groupBy, setGroupBy] = React.useState<"hostel" | "department">("hostel");
  const [period, setPeriod] = React.useState<"today" | "week" | "month" | "all">("week");

  const { data: leaderboard, isPending, error } = useCampusLeaderboard(groupBy, period);

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h3 className="font-semibold mb-2">Failed to load leaderboard</h3>
        <p className="text-sm">{error.message}</p>
      </div>
    );
  }

  if (isPending && !leaderboard) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="text-muted-foreground">Loading leaderboard…</div>
      </div>
    );
  }

  const rows = leaderboard?.leaderboard ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Campus Leaderboard</h2>
          <p className="text-muted-foreground">
            Per-capita emissions ranked — lower is better. Grouped by {toTitleCase(groupBy)}.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={groupBy} onValueChange={(v) => setGroupBy(v as any)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Group by" />
            </SelectTrigger>
            <SelectContent>
              {LEADERBOARD_GROUPS.map((g) => (
                <SelectItem key={g.value} value={g.value as string}>
                  {g.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl p-8 text-center">
          <EmptyState icon="users" title="No leaderboard data" description="There are no activities recorded for this period yet." />
        </div>
      ) : (
        <Card className="rounded-2xl shadow-card overflow-hidden">
          <CardHeader>
            <CardTitle>Rankings for {period}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Rank</TableHead>
                  <TableHead>{toTitleCase(groupBy)}</TableHead>
                  <TableHead className="text-right">Per Capita</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Members</TableHead>
                  <TableHead className="text-right">Activities</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.group_name}>
                    <TableCell className="font-bold">
                      <Badge variant={row.rank <= 3 ? "default" : "outline"}>
                        #{row.rank}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{row.group_name}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCo2e(row.per_capita_kg_co2e, 2)}
                    </TableCell>
                    <TableCell className="text-right">{formatCo2e(row.total_emissions_kg, 2)}</TableCell>
                    <TableCell className="text-right">{row.active_members}</TableCell>
                    <TableCell className="text-right">{row.total_activities}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
