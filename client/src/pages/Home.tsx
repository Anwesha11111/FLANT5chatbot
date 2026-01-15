import { useCreateConversation } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { ArrowRight, MessageSquarePlus, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const createMutation = useCreateConversation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCreate = () => {
    createMutation.mutate("New Chat", {
      onSuccess: (newChat) => {
        setLocation(`/chat/${newChat.id}`);
      },
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground selection:bg-primary/20">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[300px] flex-shrink-0 h-full">
        <Sidebar className="h-full border-r border-border" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-sm z-50">
          <div className="font-display font-bold text-lg flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" /> Flan T-5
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

        <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative max-w-2xl text-center space-y-10 z-10"
          >
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/40">
                Next Gen AI
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-lg mx-auto">
                Experience the power of simulated large language models with a premium, responsive interface.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                onClick={handleCreate}
                disabled={createMutation.isPending}
                className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
              >
                {createMutation.isPending ? "Initializing..." : "Start Conversation"}
                {!createMutation.isPending && <ArrowRight className="ml-2 h-5 w-5" />}
              </Button>
            </div>
          </motion.div>

          {/* Decorative Features Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 md:mt-32 max-w-5xl w-full px-4"
          >
            {[
              { title: "Smart Context", desc: "Remembers previous turns in the conversation." },
              { title: "Real-time Streaming", desc: "Watch the AI think and type response token by token." },
              { title: "Secure & Private", desc: "Your conversations are stored locally in the secure database." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-sm text-center">
                <h3 className="font-display font-bold text-lg mb-2 text-foreground/90">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
