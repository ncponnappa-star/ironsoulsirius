import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Dumbbell, Search } from "lucide-react";

export const MarketplaceHero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gold accent glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">
              India's Premium Fitness Marketplace
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] tracking-tight mb-6 animate-fade-up delay-100">
            Connect with{" "}
            <span className="text-gradient">elite trainers.</span>
            <br className="hidden sm:block" />
            Find clients who{" "}
            <span className="text-gradient">value results.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up delay-200">
            Whether you're a certified fitness professional seeking clients or
            someone ready to transform — ironsoul.sirius brings discipline and
            results together.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Link to="/signup?role=trainer">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-gold text-base px-8 py-6 h-auto w-full sm:w-auto"
              >
                <Dumbbell className="mr-2 h-5 w-5" />
                I'm a Trainer
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/signup?role=client">
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-secondary text-base px-8 py-6 h-auto w-full sm:w-auto"
              >
                <Users className="mr-2 h-5 w-5" />
                I'm Looking for a Trainer
              </Button>
            </Link>
          </div>

          {/* Search bar preview */}
          <div className="mt-12 max-w-2xl mx-auto animate-fade-up delay-400">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search trainers by specialty, location, or name..."
                className="w-full h-14 pl-12 pr-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
              />
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50 animate-fade-up delay-500">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display text-foreground">200+</span>
                <span className="text-sm">Verified Trainers</span>
              </div>
              <span className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display text-foreground">5,000+</span>
                <span className="text-sm">Active Members</span>
              </div>
              <span className="hidden sm:block w-px h-6 bg-border" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display text-foreground">50+</span>
                <span className="text-sm">Cities Covered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
