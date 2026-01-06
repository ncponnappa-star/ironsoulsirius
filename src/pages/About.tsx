import { Layout } from "@/components/layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Brain, Heart, Target } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Evidence-Based Training",
    description: "Every recommendation is grounded in sports science and proven methodology. No broscience, no fads — just what works.",
  },
  {
    icon: Target,
    title: "Long-Term Focus",
    description: "We're not interested in quick transformations that fade. We build systems designed for years of sustainable progress.",
  },
  {
    icon: Brain,
    title: "Mental Resilience",
    description: "Physical strength is built through mental discipline. We emphasize consistency, patience, and the mindset required for lasting change.",
  },
  {
    icon: Heart,
    title: "Honest Coaching",
    description: "No hype, no shortcuts, no empty promises. Just clear guidance, realistic expectations, and genuine support for your journey.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
              Strength is built.{" "}
              <span className="text-gradient">Discipline is practiced.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              ironsoul.sirius was founded on a simple belief: sustainable fitness comes from structured training, intelligent nutrition, and unwavering consistency — not trends, tricks, or shortcuts.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                  The Philosophy
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We've seen the fitness industry promise miracle transformations, push unsustainable diets, and promote training methods that lead nowhere. We built ironsoul.sirius as the antidote.
                  </p>
                  <p>
                    Our approach is simple: understand your unique situation, build a structured plan that fits your life, and guide you through consistent execution. No magic, no secrets — just proven principles applied with precision.
                  </p>
                  <p>
                    The name "ironsoul" represents the inner strength required to show up day after day. "Sirius" — the brightest star — symbolizes the clarity and direction we bring to your fitness journey.
                  </p>
                </div>
              </div>
              <div className="bg-secondary/30 rounded-xl p-8 border border-border">
                <blockquote className="text-xl md:text-2xl font-display text-foreground italic leading-relaxed">
                  "The iron never lies. It doesn't care about your excuses or your feelings. It simply demands that you show up and do the work."
                </blockquote>
                <p className="mt-4 text-sm text-primary">— The ironsoul.sirius Philosophy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              What We Stand For
            </h2>
            <p className="text-muted-foreground">
              These principles guide everything we do at ironsoul.sirius.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Ready to train with purpose?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Take the first step. Complete your intake questionnaire and discover what structured, sustainable fitness looks like.
            </p>
            <Link to="/intake">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Build My Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
