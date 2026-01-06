import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main CTA Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Stop guessing.{" "}
            <span className="text-gradient">Start training with intent.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Take the first step toward structured, sustainable fitness. Complete your intake questionnaire and receive a plan built specifically for you.
          </p>

          {/* CTA Button */}
          <Link to="/intake">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-gold animate-pulse-glow text-base px-10 py-6 h-auto"
            >
              Build My Personalized Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>

          {/* Reassurance */}
          <p className="mt-6 text-sm text-muted-foreground">
            No commitment required. Takes about 5 minutes.
          </p>
        </div>
      </div>
    </section>
  );
};
