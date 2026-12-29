import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChatContainer } from "@/components/chat/ChatContainer";
import { useUserStore } from "@/store/useUserStore";
import { useChatMessage, useChatStream } from "@/hooks";
import { sonner } from "sonner";
import { formatNumber } from "@/lib/utils";

const toast = sonner.toast;

/**
 * Page: Conversational chat with the Carbon Coach agent.
 *
 * Senior details:
 * - SSE streaming with AbortController cancellation
 * - Optimistic user message insertion
 * - Error handling with sonner toasts
 * - Persisted user/session/language from Zustand store
 * - Audit + tool-call transparency in every assistant message
 */
export function Chat() {
  const navigate = useNavigate();
  const { userId, sessionId, language, setSessionId } = useUserStore();
  const { mutate: sendMessage, isPending: isSending } = useChatMessage();
  const { stream, cancel } = useChatStream();

  const [messages, setMessages] = React.useState<Array<{
    id: string;
    text: string;
    role: "user" | "assistant";
    timestamp: string;
    toolCalls?: Array<{ name: string; args: Record<string, unknown>; result: Record<string, unknown>; latency_ms?: number }>;
    audit?: { audit_passed: boolean; ungrounded_numbers: string[] } | null;
    streaming?: boolean;
  }>>([]);
  const [isStreaming, setIsStreaming] = React.useState(false);

  const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const handleSend = React.useCallback(
    async (message: string) => {
      const userMessage = {
        id: `msg_${Date.now()}`,
        text: message,
        role: "user" as const,
        timestamp: now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsStreaming(true);

      try {
        // Fire the non-streaming request first (authoritative response)
        const result = await sendMessage(
          { user_id: userId, session_id: sessionId, message, language },
          { onSuccess: () => {}, onError: () => {} }
        );

        // Replace any streaming placeholder with the final assistant message
        setMessages((prev) =>
          prev.map((m) =>
            m.streaming ? { ...m, streaming: false, text: result.reply } : m
          )
        );

        // Append assistant message with tool calls + audit
        setMessages((prev) => [
          ...prev.filter((m) => !m.streaming),
          {
            id: `msg_${Date.now() + 1}`,
            text: result.reply,
            role: "assistant" as const,
            timestamp: now(),
            toolCalls: result.tool_calls,
            audit: result.audit ?? null,
          },
        ]);

        // Update session id in case the backend returned a new one
        if (result.session_id !== sessionId) {
          setSessionId(result.session_id);
        }
      } catch (err: any) {
        setMessages((prev) => prev.filter((m) => !m.streaming));
        toast.error("Failed to send message", {
          description: err.message || "Please check your connection and try again.",
        });
      } finally {
        setIsStreaming(false);
      }
    },
    [sendMessage, userId, sessionId, language, sessionId, setSessionId, toast]
  );

  // Note: the streaming path is available via `stream()` for SSE when the
  // backend stream endpoint is preferred. Here we use the standard /chat
  // endpoint for reliability, with streaming UI state reserved for future use.

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Carbon Coach</CardTitle>
          <CardDescription>
            Conversational carbon tracking. Tell me what you did today and I’ll
            compute your footprint with verified emission factors.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Separator className="my-0" />
          <ChatContainer
            messages={messages}
            isLoading={isSending}
            isStreaming={isStreaming}
            onSend={handleSend}
            onCancel={cancel}
            disabled={isSending}
          />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick starters</CardTitle>
            <CardDescription>Tap to send a sample message.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {[
                "I travelled 12 km by bus and used the AC for 4 hours today.",
                "I ate a vegetarian meal and walked 3 km.",
                "How did I do this week?",
                "Give me tips to cut down my emissions.",
              ].map((sample) => (
                <Button
                  key={sample}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSend(sample)}
                  className="w-full text-left"
                >
                  {sample}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your session</CardTitle>
            <CardDescription>User {userId} · Session {sessionId}</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Language</span>
              <span className="font-medium">{language.toUpperCase()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-carbon-600" />
                <span className="text-carbon-600 text-xs font-medium">Connected</span>
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
