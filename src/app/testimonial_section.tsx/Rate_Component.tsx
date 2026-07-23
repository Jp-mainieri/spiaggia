import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { CardContent } from "@/src/ui/card";
import { GlassCard } from "@/src/ui/glasscn/glass-card";
import { Star } from "lucide-react";

export interface Rating {
  avatar: string;
  name: string;
  stars: number;
  message: string;
  period: string;
}

interface RatingProps {
  rating: Rating;
  className?: string;
}

export default function RateComponent({ rating, className }: RatingProps) {
  return (
    <GlassCard className={`${className}`} glassVariant="liquid">
      <CardContent>
        <div className="flex gap-5">
          <Avatar size="lg">
            <AvatarImage
              src={rating.avatar}
              alt={`@${rating.name}`}
            ></AvatarImage>
          </Avatar>
          <div className="flex flex-1 flex-col">
            <h1 className="text-lg font-medium font-neue-haas">
              {rating.name}
            </h1>
            <div className="flex gap-2 w-full items-center">
              <div className="flex">
                <Star size={9} fill="#"></Star>
                <Star size={9} fill="#"></Star>
                <Star size={9} fill="#"></Star>
                <Star size={9} fill="#"></Star>
                <Star size={9} fill="#"></Star>
              </div>
              <p className="text-xs text-mist-600 font-neue-haas">•</p>
              <p className="text-xs text-mist-600 font-neue-haas">
                {rating.period}
              </p>
            </div>
          </div>
        </div>
        <p className="font-neue-haas font-me mt-2">{rating.message}</p>
      </CardContent>
    </GlassCard>
  );
}
