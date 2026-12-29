import * as React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: { value: string; positive: boolean };
  icon?: React.ElementType;
}

export function StatCard({ title, value, subtitle, change, icon: Icon }: StatCardProps) {
  return (
    <Card className="rounded-2xl shadow-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && <p className={cn("text-sm text-muted-foreground", subtitle)}>{subtitle}</p>}
      </CardContent>
      {change && (
        <CardFooter>
          <CardDescription className={`flex items-center gap-1 text-xs font-medium ${change.positive ? "text-carbon-600" : "text-red-500"}`}>
            {change.positive ? "▲" : "▼"} {change.value} vs last period
          </CardDescription>
        </CardFooter>
      )}
    </Card>
  );
}
