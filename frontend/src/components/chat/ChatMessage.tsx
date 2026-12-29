import * as React from "react";
import { ChevronRight, Clock, ShieldCheck, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ToolCallTrace, AuditReport } from "@/types/api";

interface ChatMessageProps {
  text: string;
  role: "user" | "assistant";
  timestamp?: string;
  toolCalls?: ToolCallTrace[];
  audit?: AuditReport | null;
}

export function ChatMessage({ text, role, timestamp, toolCalls, audit }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={cn("flex w-full flex-col gap-2 px-4", isUser ? "justify-end" : "justify-start")}>
      {isUser ? (
        <div className="flex w-full max-w-[80%] flex-col gap-1.5">
          <div className="rounded-2xl bg-carbon-600 p-4 text-white shadow-soft">
            <p className="text-sm leading-relaxed">{text}</p>
          </div>
          {timestamp && (
            <span className="text-xs text-muted-foreground text-right">{timestamp}</span>
          )}
        </div>
      ) : (
        <div className="flex w-full max-w-[80%] flex-col gap-1.5">
          <div className="rounded-2xl border border-input bg-background p-4 shadow-card">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-carbon-100 dark:bg-carbon-900 shrink-0">
                <span className="text-carbon-600 dark:text-carbon-400 font-bold">C</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm leading-relaxed text-foreground">{text}</p>
                {timestamp && (
                  <span className="mt-1 text-xs text-muted-foreground">{timestamp}</span>
                )}
              </div>
            </div>

            {audit && (
              <Card className="mt-3 border-t-0 rounded-b-xl" variant="default">
                <CardHeader className="px-4 py-2 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  <CardTitle className="text-xs">Audit: {audit.audit_passed ? "Passed" : "Failed"}</CardTitle>
                  <Badge
                    variant={audit.audit_passed ? "default" : "destructive"}
                    className="ml-auto text-[10px]"
                  >
                    {audit.audit_passed ? "Grounded" : "Ungrounded"}
                  </Badge>
                </CardHeader>
                {!audit.audit_passed && audit.ungrounded_numbers.length > 0 && (
                  <CardContent className="px-4 py-2">
                    <CardDescription className="text-xs">
                      Ungrounded numbers: {audit.ungrounded_numbers.join(", ")}
                    </CardDescription>
                  </CardContent>
                )}
              </Card>
            )}

            {toolCalls && toolCalls.length > 0 && (
              <CardFooter className="px-4 py-2 border-t">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px]">
                    {toolCalls.length} tool call{toolCalls.length > 1 ? "s" : ""}
                  </Badge>
                  {toolCalls.map((tc) => (
                    <span key={tc.name} className="text-[10px] text-muted-foreground truncate max-w-xs">
                      {tc.name}
                    </span>
                  ))}
                </div>
              </CardFooter>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
