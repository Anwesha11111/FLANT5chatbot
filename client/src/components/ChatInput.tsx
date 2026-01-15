import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, StopCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  onStop: () => void;
  isStreaming: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, onStop, isStreaming, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!input.trim() || disabled) return;
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "inherit";
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  }, [input]);

  return (
    <div className="relative max-w-4xl mx-auto w-full p-4 md:p-6">
      <div className="relative group bg-muted/30 backdrop-blur-lg rounded-3xl border border-border/50 shadow-2xl focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all duration-300">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Flan T-5..."
          rows={1}
          className="min-h-[60px] max-h-[200px] w-full resize-none border-0 bg-transparent py-4 pl-6 pr-16 text-base placeholder:text-muted-foreground focus-visible:ring-0"
          disabled={disabled || isStreaming}
        />
        
        <div className="absolute right-3 bottom-3">
          {isStreaming ? (
            <Button
              size="icon"
              variant="destructive"
              className="h-10 w-10 rounded-full shadow-lg hover:scale-105 transition-transform"
              onClick={onStop}
            >
              <StopCircle className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              size="icon"
              className={cn(
                "h-10 w-10 rounded-full transition-all duration-300 shadow-lg",
                input.trim() 
                  ? "bg-primary hover:bg-primary/90 hover:scale-105 hover:shadow-primary/25" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80 cursor-not-allowed"
              )}
              disabled={!input.trim() || disabled}
              onClick={handleSubmit}
            >
              {input.trim() ? <Send className="h-5 w-5" /> : <Sparkles className="h-5 w-5 opacity-50" />}
            </Button>
          )}
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground mt-3 font-medium opacity-60">
        AI can make mistakes. Consider checking important information.
      </p>
    </div>
  );
}
