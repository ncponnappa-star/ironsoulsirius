import { Target, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ClientCardProps {
  name: string;
  goal: string;
  experience: string;
  location: string;
  avatar: string;
  preferredTime: string;
  budget: string;
}

export const ClientCard = ({
  name,
  goal,
  experience,
  location,
  avatar,
  preferredTime,
  budget,
}: ClientCardProps) => {
  return (
    <div className="group relative flex-shrink-0 w-64 rounded-xl bg-card border border-border p-5 hover:border-primary/40 transition-all duration-300 cursor-pointer">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden ring-2 ring-border group-hover:ring-primary/40 transition-all">
          <img
            src={avatar}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-base font-display font-semibold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-xs text-muted-foreground">{experience}</p>
        </div>
      </div>

      {/* Goal */}
      <div className="flex items-start gap-2 mb-3 p-3 rounded-lg bg-secondary/50">
        <Target className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
        <p className="text-sm text-foreground leading-snug">{goal}</p>
      </div>

      {/* Details */}
      <div className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" />
          <span>{preferredTime}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" />
          <span>{location}</span>
        </div>
      </div>

      {/* Budget Badge */}
      <div className="mt-4">
        <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
          Budget: {budget}
        </Badge>
      </div>
    </div>
  );
};
