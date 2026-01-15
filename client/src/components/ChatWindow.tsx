import { useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import { type Message } from "@shared/models/chat";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

interface ChatWindowProps {
  messages: Message[];
  streamedContent?: string;
  isStreaming?: boolean;
}

export function ChatWindow({ messages, streamedContent, isStreaming }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollViewportRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new content
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamedContent]);

  if (messages.length === 0 && !streamedContent) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md space-y-8"
        >
          <div className="relative mx-auto h-24 w-24 flex items-center justify-center rounded-3xl bg-gradient-to-tr from-primary to-violet-500 shadow-2xl shadow-primary/20">
            <Cpu className="h-12 w-12 text-white" />
            <div className="absolute inset-0 bg-white/20 blur-xl rounded-full opacity-50 animate-pulse" />
          </div>
          
          <div className="space-y-3">
            <h2 className="text-3xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
              How can I help you today?
            </h2>
            <p className="text-muted-foreground text-lg">
              I'm Flan T-5, an advanced AI model simulated for your assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-left">
            {["Explain quantum computing", "Write a poem about rain", "Debug my Python code", "Plan a healthy dinner"].map((suggestion, i) => (
              <div 
                key={i} 
                className="p-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-all cursor-not-allowed opacity-70"
              >
                {suggestion}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full px-4 md:px-0">
      <div className="max-w-4xl mx-auto py-8 space-y-6">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            role={msg.role as "user" | "assistant"}
            content={msg.content}
            createdAt={msg.createdAt}
          />
        ))}
        
        {isStreaming && streamedContent && (
          <MessageBubble
            role="assistant"
            content={streamedContent}
            isStreaming={true}
          />
        )}
        
        {/* Invisible element to scroll to */}
        <div ref={bottomRef} className="h-4" />
      </div>
    </ScrollArea>
  );
}
