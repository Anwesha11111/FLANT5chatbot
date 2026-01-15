import { useConversations, useCreateConversation, useDeleteConversation } from "@/hooks/use-chat";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Plus, MessageSquare, Trash2, Ghost } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

export function Sidebar({ className }: { className?: string }) {
  const [location, setLocation] = useLocation();
  const { data: conversations, isLoading } = useConversations();
  const createMutation = useCreateConversation();
  const deleteMutation = useDeleteConversation();
  const [conversationToDelete, setConversationToDelete] = useState<number | null>(null);

  const handleCreate = () => {
    createMutation.mutate("New Chat", {
      onSuccess: (newChat) => {
        setLocation(`/chat/${newChat.id}`);
      },
    });
  };

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setConversationToDelete(id);
  };

  const confirmDelete = () => {
    if (conversationToDelete) {
      deleteMutation.mutate(conversationToDelete, {
        onSuccess: () => {
          if (location.includes(`/chat/${conversationToDelete}`)) {
            setLocation("/");
          }
          setConversationToDelete(null);
        }
      });
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-card/50 border-r border-border backdrop-blur-sm", className)}>
      <div className="p-4 border-b border-border/50">
        <Button 
          onClick={handleCreate} 
          className="w-full justify-start gap-2 font-display font-medium bg-primary/90 hover:bg-primary shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          disabled={createMutation.isPending}
        >
          {createMutation.isPending ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          New Chat
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-4">
        <div className="space-y-1">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-muted/50 animate-pulse mx-2 mb-2" />
            ))
          ) : conversations?.length === 0 ? (
            <div className="text-center py-10 px-4 text-muted-foreground/50">
              <Ghost className="h-10 w-10 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No conversations yet.</p>
              <p className="text-xs mt-1">Start a new chat to begin.</p>
            </div>
          ) : (
            conversations?.map((chat) => {
              const isActive = location === `/chat/${chat.id}`;
              return (
                <Link 
                  key={chat.id} 
                  href={`/chat/${chat.id}`}
                  className={cn(
                    "group flex items-center justify-between p-3 rounded-xl text-sm transition-all duration-200 cursor-pointer border border-transparent",
                    isActive 
                      ? "bg-primary/10 text-primary-foreground border-primary/20 font-medium shadow-sm" 
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground hover:border-border/50"
                  )}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <MessageSquare className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "text-muted-foreground/70")} />
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate">{chat.title}</span>
                      <span className="text-[10px] opacity-60 truncate font-normal">
                        {formatDistanceToNow(new Date(chat.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={(e) => handleDelete(e, chat.id)}
                    className={cn(
                      "p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive",
                      isActive && "opacity-100"
                    )}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </Link>
              );
            })
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border/50 text-xs text-center text-muted-foreground/50 font-mono">
        FLAN-T5 AI System v1.0
      </div>

      <AlertDialog open={!!conversationToDelete} onOpenChange={(open) => !open && setConversationToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete conversation?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the conversation history.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
