import { ClipboardList, Dumbbell, RefreshCw } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Complete Your Intake",
    description: "Answer detailed questions about your goals, training history, injuries, lifestyle, and preferences. This isn't a quiz — it's the foundation of your personalized system.",
  },
  {
    number: "02",
    icon: Dumbbell,
    title: "Receive Your Plan",
    description: "Based on your responses, we assign a training and nutrition plan tailored specifically to you. Clear structure, no guesswork, ready to execute.",
  },
  {
    number: "03",
    icon: RefreshCw,
    title: "Execute & Refine",
    description: "Train with purpose, track your progress, and refine your approach over time. Your plan evolves as you do — through check-ins and continuous feedback.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            The Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            A simple, structured approach to building your personalized fitness system.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex gap-6 md:gap-10 pb-12 last:pb-0"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 md:left-10 top-20 w-px h-[calc(100%-5rem)] bg-gradient-to-b from-primary/50 to-border" />
              )}

              {/* Step Number & Icon */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center relative">
                  <span className="text-lg md:text-2xl font-display font-bold text-primary">
                    {step.number}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1 md:pt-4">
                <div className="flex items-center gap-3 mb-3">
                  <step.icon className="w-5 h-5 text-primary" />
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
