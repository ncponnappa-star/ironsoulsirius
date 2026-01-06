import { Layout } from "@/components/layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Program Access",
    price: "₹2,999",
    period: "/month",
    description: "Self-guided training with personalized plans",
    features: [
      "Personalized training plan",
      "Nutrition targets & guidelines",
      "Member dashboard access",
      "Exercise demonstration library",
      "Progress tracking tools",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Pro Coaching",
    price: "₹5,999",
    period: "/month",
    description: "Guided coaching with regular check-ins",
    features: [
      "Everything in Program Access",
      "Monthly video check-ins",
      "Plan adjustments & refinements",
      "Direct coach feedback",
      "Priority email support",
      "Nutrition plan updates",
    ],
    highlighted: true,
    cta: "Start Pro Coaching",
  },
  {
    name: "1:1 Coaching",
    price: "₹12,999",
    period: "/month",
    description: "Fully personalized, hands-on coaching",
    features: [
      "Everything in Pro Coaching",
      "Weekly video check-ins",
      "Fully customized training & nutrition",
      "Real-time plan modifications",
      "Priority support (WhatsApp)",
      "Limited availability",
    ],
    highlighted: false,
    cta: "Apply Now",
    badge: "Limited Spots",
  },
];

const Pricing = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Transparent pricing.{" "}
              <span className="text-gradient">Real value.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose the level of support that matches your needs. No hidden fees, no long-term contracts, cancel anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-8 md:py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 rounded-xl border transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-card border-primary shadow-gold scale-[1.02]"
                    : "bg-card border-border hover:border-primary/30"
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-display font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link to="/intake">
                  <Button
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / Reassurance */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-6">
              Not sure which plan is right for you?
            </h2>
            <p className="text-muted-foreground mb-8">
              Complete the intake questionnaire first — it's free and helps us understand your needs. We'll recommend the best option during your consultation.
            </p>
            <Link to="/intake">
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
                Start with the Questionnaire
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
