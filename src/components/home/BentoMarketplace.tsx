import { useNavigate } from "react-router-dom";
import { BentoCarousel } from "./BentoCarousel";
import { TrainerCard } from "./TrainerCard";
import { ClientCard } from "./ClientCard";
import { Dumbbell, Users, Zap, Shield, Star, TrendingUp } from "lucide-react";

// Mock data - replace with real data from Supabase
const featuredTrainers = [
  {
    name: "Arjun Mehta",
    specialty: "Strength & Conditioning",
    rating: 4.9,
    reviews: 127,
    location: "Mumbai, MH",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop&crop=face",
    certifications: ["NSCA-CSCS", "Precision Nutrition"],
    hourlyRate: 2500,
  },
  {
    name: "Priya Sharma",
    specialty: "Yoga & Mobility",
    rating: 5.0,
    reviews: 89,
    location: "Delhi, DL",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop&crop=face",
    certifications: ["RYT-500", "FRC"],
    hourlyRate: 1800,
  },
  {
    name: "Vikram Singh",
    specialty: "CrossFit & HIIT",
    rating: 4.8,
    reviews: 203,
    location: "Bangalore, KA",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=400&fit=crop&crop=face",
    certifications: ["CF-L3", "ACE-CPT"],
    hourlyRate: 2200,
  },
  {
    name: "Neha Kapoor",
    specialty: "Weight Loss & Nutrition",
    rating: 4.9,
    reviews: 156,
    location: "Pune, MH",
    image: "https://images.unsplash.com/photo-1609899464726-209befab4e60?w=400&h=400&fit=crop&crop=face",
    certifications: ["PN Level 2", "ISSA"],
    hourlyRate: 2000,
  },
  {
    name: "Rahul Desai",
    specialty: "Bodybuilding & Physique",
    rating: 4.7,
    reviews: 78,
    location: "Hyderabad, TS",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop&crop=face",
    certifications: ["NASM-CPT", "IFBB Pro"],
    hourlyRate: 3000,
  },
];

const activeClients = [
  {
    name: "Ananya R.",
    goal: "Lose 15kg and build sustainable habits",
    experience: "Beginner",
    location: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    preferredTime: "Morning (6-9 AM)",
    budget: "₹1,500-2,500/hr",
  },
  {
    name: "Karan M.",
    goal: "Gain muscle mass and improve strength",
    experience: "Intermediate",
    location: "Delhi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    preferredTime: "Evening (5-8 PM)",
    budget: "₹2,000-3,000/hr",
  },
  {
    name: "Shreya P.",
    goal: "Marathon preparation and endurance",
    experience: "Advanced",
    location: "Bangalore",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    preferredTime: "Flexible",
    budget: "₹2,500-4,000/hr",
  },
  {
    name: "Aditya S.",
    goal: "Post-injury rehabilitation and recovery",
    experience: "Beginner",
    location: "Chennai",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    preferredTime: "Afternoon (12-3 PM)",
    budget: "₹1,800-2,800/hr",
  },
  {
    name: "Meera K.",
    goal: "Prenatal fitness and wellness",
    experience: "Intermediate",
    location: "Pune",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    preferredTime: "Morning (8-11 AM)",
    budget: "₹2,000-3,500/hr",
  },
];

const features = [
  {
    icon: Shield,
    title: "Verified Professionals",
    description: "All trainers are certified and background-verified",
  },
  {
    icon: Star,
    title: "Authentic Reviews",
    description: "Real feedback from real training sessions",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book sessions directly through the platform",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Built-in tools to measure your transformation",
  },
];

export const BentoMarketplace = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Featured Trainers - Large Card */}
          <div className="lg:col-span-8 p-6 md:p-8 rounded-2xl bg-card border border-border">
            <BentoCarousel
              title="Featured Trainers"
              subtitle="Top-rated fitness professionals ready to guide you"
              ctaText="View All"
              onCtaClick={() => navigate("/trainers")}
            >
              {featuredTrainers.map((trainer) => (
                <TrainerCard key={trainer.name} {...trainer} />
              ))}
            </BentoCarousel>
          </div>

          {/* Quick Stats - Side Card */}
          <div className="lg:col-span-4 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-card to-secondary/30 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground">
                Why ironsoul?
              </h3>
            </div>
            <div className="space-y-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-3 p-3 rounded-lg bg-background/50 hover:bg-background transition-colors"
                >
                  <feature.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-0.5">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Clients Looking for Trainers - Full Width */}
          <div className="lg:col-span-12 p-6 md:p-8 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                For Trainers
              </span>
            </div>
            <BentoCarousel
              title="Clients Looking for Trainers"
              subtitle="Connect with motivated individuals ready to start their journey"
              ctaText="Browse All"
              onCtaClick={() => navigate("/clients")}
            >
              {activeClients.map((client) => (
                <ClientCard key={client.name} {...client} />
              ))}
            </BentoCarousel>
          </div>

          {/* Category Quick Links - Bottom Row */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all cursor-pointer group">
            <h4 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              Strength Training
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Build muscle, increase power
            </p>
            <span className="text-xs text-primary">45 trainers available →</span>
          </div>

          <div className="lg:col-span-4 p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all cursor-pointer group">
            <h4 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              Weight Loss
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Sustainable fat loss coaching
            </p>
            <span className="text-xs text-primary">62 trainers available →</span>
          </div>

          <div className="lg:col-span-4 p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all cursor-pointer group">
            <h4 className="text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              Yoga & Mobility
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Flexibility, balance, mindfulness
            </p>
            <span className="text-xs text-primary">38 trainers available →</span>
          </div>
        </div>
      </div>
    </section>
  );
};
