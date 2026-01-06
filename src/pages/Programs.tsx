import { Layout } from "@/components/layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight } from "lucide-react";

const whatYouGet = [
  "Personalized training program based on your goals and equipment",
  "Structured periodization with progressive overload",
  "Nutrition targets calibrated to your body and lifestyle",
  "Access to member dashboard with all your plans",
  "Weekly check-in system for tracking progress",
  "Exercise demonstration library",
  "Plan adjustments as you progress",
];

const whatThisIsNot = [
  "A one-size-fits-all template",
  "A 30-day quick fix",
  "Extreme dieting or restriction",
  "Influencer-style hype training",
  "Random workouts without purpose",
];

const Programs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
              Our Approach
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Coaching built for{" "}
              <span className="text-gradient">consistency</span>, not shortcuts.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We don't believe in quick fixes or magic solutions. ironsoul.sirius is built on the principles of structured training, sustainable nutrition, and continuous improvement — the only methods that actually work long-term.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16">
              {/* What You Get */}
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
                  What You Get
                </h2>
                <ul className="space-y-4">
                  {whatYouGet.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What This Is Not */}
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
                  What This Is Not
                </h2>
                <ul className="space-y-4">
                  {whatThisIsNot.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X className="w-4 h-4 text-destructive" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Core Principles
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-lg bg-card border border-border text-center">
              <h3 className="text-xl font-display font-semibold text-foreground mb-4">
                Structure Over Chaos
              </h3>
              <p className="text-muted-foreground">
                Random workouts lead to random results. Every session has a purpose within a larger plan.
              </p>
            </div>
            <div className="p-8 rounded-lg bg-card border border-border text-center">
              <h3 className="text-xl font-display font-semibold text-foreground mb-4">
                Progressive Overload
              </h3>
              <p className="text-muted-foreground">
                Consistent, measurable progress through intelligent load management and periodization.
              </p>
            </div>
            <div className="p-8 rounded-lg bg-card border border-border text-center">
              <h3 className="text-xl font-display font-semibold text-foreground mb-4">
                Sustainable Habits
              </h3>
              <p className="text-muted-foreground">
                Build systems that work for life, not just for 12 weeks. Real change takes time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Ready to start?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Explore our coaching plans and find the level of support that fits your needs.
            </p>
            <Link to="/pricing">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                View Pricing
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
