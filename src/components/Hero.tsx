import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface HeroProps {
  onStartChat: () => void;
}

const Hero = ({ onStartChat }: HeroProps) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero opacity-10 animate-pulse" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">Powered by Popa API</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold">
          <span className="bg-gradient-to-r from-primary via-blue-500 to-pink-500 bg-clip-text text-transparent">
            POPA AI
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          Your intelligent companion for conversations, creativity, and problem-solving.
          Experience the future of AI chat.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Button
            onClick={onStartChat}
            size="lg"
            className="gradient-primary text-white hover:opacity-90 transition-opacity shadow-glow text-lg px-8 py-6"
          >
            Start Chatting
          </Button>
        </div>
        
        <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground pt-8">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Real-time responses</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Advanced AI</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Always available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
