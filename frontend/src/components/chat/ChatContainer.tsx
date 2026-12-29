import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

interface ChatContainerProps {
  messages: Array<{
    id: string;
    text: string;
    role: "user" | "assistant";
    timestamp: string;
    toolCalls?: Array<{ name: string; args: Record<string, unknown>; result: Record<string, unknown>; latency_ms?: number }>;
    audit?: { audit_passed: boolean; ungrounded_numbers: string[] } | null;
    streaming?: boolean;
  }>;
  isLoading: boolean;
  isStreaming: boolean;
  onSend: (message: string) => void;
  onCancel?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  disabled?: boolean;
}

export function ChatContainer({
  messages,
  isLoading,
  isStreaming,
  onSend,
  onCancel,
  emptyTitle = "Start a conversation",
  emptyDescription = "Tell Carbon Coach about your day — travel, meals, energy use, or waste. I’ll calculate your footprint and suggest ways to reduce it.",
  disabled = false,
}: ChatContainerProps) {
  return (
    <Card className="flex flex-col h-full border border-input shadow-card">
      <CardContent className="flex-1 flex flex-col min-h-0">
        {messages.length === 0 && !isLoading && !isStreaming ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <EmptyState icon="heart" title={emptyTitle} description={emptyDescription} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <MessageList messages={messages} />
            {isLoading && (
              <div className="p-4 flex items-center gap-3 text-sm text-muted-foreground">
                <LoadingSpinner size={18} />
                <span>Carbon Coach is thinking…</span>
              </div>
            )}
            {isStreaming && (
              <div className="p-3 flex items-center gap-3 text-sm text-carbon-600 border-t border-input">
                <LoadingSpinner size={16} className="animate-spin" />
                <span>Streaming response…</span>
                {onCancel && (
                  <Button variant="ghost" size="sm" onClick={onCancel} className="ml-auto p-1">
                    Cancel
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
      <ChatInput onSend={onSend} disabled={disabled || isStreaming} />
    </Card>
  );
}
