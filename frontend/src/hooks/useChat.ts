import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { sendChatMessage } from "@/api";
import type { ChatRequest, ChatResponse } from "@/types/api";

export function useChatMessage(
  options?: Omit<
    UseMutationOptions<ChatResponse, { message: string; requestId?: string }, ChatRequest>,
    "mutationFn"
  >
) {
  return useMutation<ChatResponse, { message: string; requestId?: string }, ChatRequest>({
    mutationFn: (payload: ChatRequest) => sendChatMessage(payload),
    ...options,
  });
}

/**
 * Hook for SSE streaming chat. Returns a function that initiates a stream
 * and calls back with each text event. Manages AbortController for cancellation.
 */
export function useChatStream() {
  const controllerRef = React.useRef<AbortController | null>(null);

  const stream = async (
    payload: ChatRequest,
    onEvent: (event: { type: string; data: string }) => void
  ): Promise<void> => {
    // Cancel any in-flight stream before starting a new one
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
    const controller = new AbortController();
    controllerRef.current = controller;

    const { streamChatMessage } = await import("@/api");
    await streamChatMessage(payload, onEvent, { signal: controller.signal });
  };

  const cancel = React.useCallback(() => {
    if (controllerRef.current) {
      controllerRef.current.abort();
      controllerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => cancel();
  }, [cancel]);

  return { stream, cancel };
}

import * as React from "react";
