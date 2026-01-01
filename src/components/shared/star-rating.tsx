'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  count?: number;
  value: number;
  onChange: (value: number) => void;
  size?: number;
  className?: string;
}

export default function StarRating({ count = 5, value, onChange, size = 32, className }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);
  const stars = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {stars.map((starValue) => (
        <button
          key={starValue}
          type="button"
          onClick={() => onChange(starValue)}
          onMouseEnter={() => setHoverValue(starValue)}
          onMouseLeave={() => setHoverValue(undefined)}
          className="cursor-pointer"
          aria-label={`Rate ${starValue} stars`}
        >
          <Star
            size={size}
            className={cn(
              'transition-colors',
              (hoverValue || value) >= starValue
                ? 'text-accent fill-accent'
                : 'text-muted-foreground/50'
            )}
          />
        </button>
      ))}
    </div>
  );
}
