import * as React from "react";
import { useUserActivities } from "@/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCo2e, toTitleCase } from "@/lib/utils";
import { EmptyState } from "@/components/common/EmptyState";
import { useUserStore } from "@/store/useUserStore";

export function Activities() {
  const userId = useUserStore((state) => state.userId);
  const { data: activities, isPending, error } = useUserActivities(undefined, 100);

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h3 className="font-semibold mb-2">Failed to load activities</h3>
        <p className="text-sm">{error.message}</p>
      </div>
    );
  }

  if (isPending && !activities) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="text-muted-foreground">Loading activities…</div>
      </div>
    );
  }

  const items = activities?.activities ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Activity History</h2>
          <p className="text-muted-foreground">All logged activities for user <span className="font-medium">{userId}</span>.</p>
        </div>
      </div>

      <div className="rounded-2xl shadow-card overflow-hidden">
        <CardHeader>
          <CardTitle>{items.length} activity{items.length !== 1 ? "ies" : ""} logged</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="p-8 text-center">
              <EmptyState icon="inbox" title="No activities logged" description="Chat with Carbon Coach to log your first activity." />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Emissions</TableHead>
                  <TableHead className="text-right hidden md:table-cell">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">
                      {new Date(activity.activity_date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <span className="text-carbon-600">{activity.category.charAt(0).toUpperCase()}</span>
                        <span className="text-sm text-muted-foreground">{toTitleCase(activity.category)}</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCo2e(activity.kg_co2e, 2)}
                    </TableCell>
                    <TableCell className="text-right hidden md:table-cell text-xs text-muted-foreground truncate max-w-xs">
                      {JSON.stringify(activity.details)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </div>
    </div>
  );
}
