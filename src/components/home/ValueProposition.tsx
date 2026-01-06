import { Target, Utensils, TrendingUp, BookOpen } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Training adapted to you",
    description: "Programs tailored to your goals, injuries, schedule, and available equipment. No cookie-cutter templates.",
  },
  {
    icon: Utensils,
    title: "Nutrition that fits real life",
    description: "Flexible eating strategies that work with your preferences, culture, and lifestyle — not against them.",
  },
  {
    icon: TrendingUp,
    title: "Clear progression",
    description: "Structured periodization with measurable milestones. Know exactly where you are and where you're headed.",
  },
  {
    icon: BookOpen,
    title: "Education-first approach",
    description: "Understand the why behind every recommendation. Build knowledge that lasts beyond any program.",
  },
];

export const ValueProposition = () => {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            This is not another fitness app.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We build systems, not quick fixes. Every plan is crafted with intention, backed by evidence, and designed to evolve with you. No algorithms guessing at your needs — just intelligent, personalized coaching.
          </p>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group p-8 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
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
  );
};
