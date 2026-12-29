import * as React from "react";
import { Inbox, BarChart2, HeartPulse } from "lucide-react";

const ICONS: Record<string, React.ElementType> = {
  inbox: Inbox,
  chart: BarChart2,
  heart: HeartPulse,
};

interface EmptyStateProps {
  icon?: keyof typeof ICONS;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon = "inbox", title, description, action }: EmptyStateProps) {
  const Icon = ICONS[icon] ?? Inbox;
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-carbon-500/10 mb-4">
        <Icon className="h-6 w-6 text-carbon-500" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-muted-foreground max-w-xs">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
