import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Gold accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Evidence-based coaching for lasting results</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] tracking-tight mb-6 animate-fade-up delay-100">
            Train with structure.{" "}
            <br className="hidden sm:block" />
            <span className="text-gradient">Eat with clarity.</span>{" "}
            <br className="hidden sm:block" />
            Build strength that lasts.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
            ironsoul.sirius delivers personalized training and nutrition systems designed around your body, lifestyle, and goals — not generic plans or short-term fixes.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Link to="/intake">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-gold text-base px-8 py-6 h-auto">
                Build My Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/programs">
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary text-base px-8 py-6 h-auto">
                View Programs
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50 animate-fade-up delay-400">
            <p className="text-sm text-muted-foreground mb-4">Trusted by professionals who value discipline over shortcuts</p>
            <div className="flex items-center justify-center gap-8 text-muted-foreground/50">
              <span className="text-2xl font-display">500+</span>
              <span className="text-sm">Active Members</span>
              <span className="w-px h-6 bg-border" />
              <span className="text-2xl font-display">4.9</span>
              <span className="text-sm">Avg Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
