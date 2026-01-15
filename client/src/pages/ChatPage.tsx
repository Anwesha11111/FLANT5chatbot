import { useEffect } from "react";
import { useRoute } from "wouter";
import { Sidebar } from "@/components/Sidebar";
import { ChatWindow } from "@/components/ChatWindow";
import { ChatInput } from "@/components/ChatInput";
import { useConversation, useChatStream } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { Menu, Terminal, Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export default function ChatPage() {
  const [, params] = useRoute("/chat/:id");
  const id = params?.id ? parseInt(params.id) : null;
  
  const { data: conversation, isLoading, error } = useConversation(id);
  const { sendMessage, stopStream, isStreaming, streamedContent } = useChatStream(id!);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // If conversation fails to load or id is invalid
  if (!id) return <div>Invalid Chat ID</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[300px] flex-shrink-0 h-full">
        <Sidebar className="h-full border-r border-border" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-sm z-50">
          <div className="font-display font-bold text-lg flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" /> 
            <span className="truncate max-w-[150px]">{conversation?.title || "Chat"}</span>
          </div>
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] sm:w-[300px]">
              <Sidebar />
            </SheetContent>
          </Sheet>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-hidden relative flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : error ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <p className="text-destructive">Failed to load conversation.</p>
              <Button variant="outline" onClick={() => window.location.reload()}>Retry</Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-hidden">
                <ChatWindow 
                  messages={conversation?.messages || []} 
                  streamedContent={streamedContent}
                  isStreaming={isStreaming}
                />
              </div>
              
              <div className="flex-shrink-0 z-20 bg-gradient-to-t from-background via-background to-transparent pb-4">
                <ChatInput 
                  onSend={sendMessage} 
                  onStop={stopStream}
                  isStreaming={isStreaming}
                  disabled={isLoading}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
