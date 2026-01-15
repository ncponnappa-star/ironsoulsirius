import { Star, MapPin, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TrainerCardProps {
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  location: string;
  image: string;
  certifications: string[];
  hourlyRate: number;
}

export const TrainerCard = ({
  name,
  specialty,
  rating,
  reviews,
  location,
  image,
  certifications,
  hourlyRate,
}: TrainerCardProps) => {
  return (
    <div className="group relative flex-shrink-0 w-72 rounded-xl bg-card border border-border overflow-hidden hover:border-primary/40 transition-all duration-300 cursor-pointer">
      {/* Image */}
      <div className="relative h-48 bg-secondary overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="absolute top-3 right-3">
          <Badge className="bg-primary text-primary-foreground text-xs">
            ₹{hourlyRate}/hr
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="text-sm font-medium text-foreground">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviews} reviews)</span>
        </div>

        <h3 className="text-lg font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-primary font-medium mb-2">{specialty}</p>

        <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span>{location}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {certifications.slice(0, 2).map((cert) => (
            <Badge key={cert} variant="secondary" className="text-[10px] px-2 py-0.5">
              <Award className="w-3 h-3 mr-1" />
              {cert}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};
