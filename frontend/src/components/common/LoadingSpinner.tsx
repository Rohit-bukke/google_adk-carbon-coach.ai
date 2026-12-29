import * as React from "react";
import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number | string;
  className?: string;
  label?: string;
}

export function LoadingSpinner({ size = 24, className, label }: LoadingSpinnerProps) {
  return (
    <div className={React.useMemo(() => ["flex flex-col items-center justify-center gap-3", className].filter(Boolean).join(" "), [className])}>
      <Loader2 className={`animate-spin h-${typeof size === "number" ? size : size} w-${typeof size === "number" ? size : size} text-carbon-600`} />
      {label && <span className="text-sm text-muted-foreground">{label}</span>}
    </div>
  );
}
