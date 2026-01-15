import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { User, Bot, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { format } from "date-fns";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  createdAt?: string | Date;
  isStreaming?: boolean;
}

export function MessageBubble({ role, content, createdAt, isStreaming }: MessageBubbleProps) {
  const isUser = role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex w-full gap-4 p-4 md:p-6 mb-2 rounded-2xl group transition-colors",
        isUser ? "bg-muted/30" : "bg-transparent"
      )}
    >
      <div className={cn(
        "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-lg border shadow-sm",
        isUser ? "bg-background border-border" : "bg-primary text-primary-foreground border-primary"
      )}>
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div className="flex-1 space-y-2 overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            {isUser ? "You" : "Flan T-5 AI"}
          </span>
          {createdAt && (
            <span className="text-xs text-muted-foreground">
              {format(new Date(createdAt), "h:mm a")}
            </span>
          )}
        </div>

        <div className={cn(
          "prose prose-invert prose-p:leading-relaxed prose-pre:bg-muted/50 prose-pre:border prose-pre:border-border max-w-none text-sm md:text-base",
          isStreaming && "after:content-['▋'] after:ml-1 after:animate-pulse after:text-primary"
        )}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        {!isUser && !isStreaming && (
          <div className="flex items-center pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
