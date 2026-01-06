import { Briefcase, Users, TrendingUp, Sparkles } from "lucide-react";

const audiences = [
  {
    icon: Briefcase,
    title: "Busy Professionals",
    description: "You don't have hours to waste in the gym. You need efficient, effective training that fits your schedule and delivers results without becoming a second job.",
  },
  {
    icon: Users,
    title: "Beginners Seeking Clarity",
    description: "The fitness world is overwhelming. You want a clear path forward — not endless conflicting advice. We cut through the noise with structured guidance.",
  },
  {
    icon: TrendingUp,
    title: "Intermediate Trainees at a Plateau",
    description: "You've made progress but hit a wall. Random workouts aren't cutting it anymore. You need intelligent programming to break through.",
  },
  {
    icon: Sparkles,
    title: "Anyone Tired of Hype",
    description: "You've seen the influencer transformations, the magic supplements, the 30-day fixes. You want something real — evidence-based, sustainable, and honest.",
  },
];

export const WhoItsFor = () => {
  return (
    <section className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Is This You?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Who This Is For
          </h2>
          <p className="text-lg text-muted-foreground">
            ironsoul.sirius is built for those who value discipline over shortcuts and results over hype.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="p-8 rounded-lg bg-background border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <audience.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
