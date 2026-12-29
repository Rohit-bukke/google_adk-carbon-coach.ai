import * as React from "react";
import { Send, Mic, Attach } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({ onSend, disabled = false, placeholder }: ChatInputProps) {
  const [value, setValue] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full items-end gap-2 border-t border-input pt-4 bg-background">
      <Input
        className="flex-1 resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm focus:ring-2 focus:ring-carbon-600 disabled:opacity-60"
        placeholder={placeholder ?? "Share your daily activity… (e.g. \"I took the bus 12 km and ran the AC for 3 hours\")"}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
        maxRows={4}
        spellCheck
        autoComplete="off"
      />
      <Button
        type="submit"
        disabled={disabled || !value.trim()}
        className="rounded-xl px-6"
      >
        <Send className="h-5 w-5" />
      </Button>
    </form>
  );
}
