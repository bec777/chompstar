import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingDisplayProps {
  rating: number;
  maxRating?: number;
  size?: number;
  className?: string;
}

export default function StarRatingDisplay({
  rating,
  maxRating = 5,
  size = 20,
  className
}: StarRatingDisplayProps) {
  const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {stars.map((starValue) => (
        <Star
          key={starValue}
          size={size}
          className={cn(
            'transition-colors',
            rating >= starValue ? 'text-accent fill-accent' : 'text-muted-foreground/30'
          )}
        />
      ))}
    </div>
  );
}
