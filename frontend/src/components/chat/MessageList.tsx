import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "@/components/chat/ChatMessage";
import type { ToolCallTrace, AuditReport } from "@/types/api";

interface Message {
  id: string;
  text: string;
  role: "user" | "assistant";
  timestamp: string;
  toolCalls?: ToolCallTrace[];
  audit?: AuditReport | null;
  streaming?: boolean;
}

interface MessageListProps {
  messages: Message[];
}

export function MessageList({ messages }: MessageListProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const scrollToBottom = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    };
    scrollToBottom();
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages]);

  return (
    <ScrollArea className="flex-1 min-h-0">
      <div ref={scrollRef} className="p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={`${message.id}-${index}`}>
            <ChatMessage
              text={message.text}
              role={message.role}
              timestamp={message.timestamp}
              toolCalls={message.toolCalls}
              audit={message.audit}
            />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
