import * as React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: boolean | string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-muted",
        typeof className === "string" ? className : ""
      )}
    />
  );
}
