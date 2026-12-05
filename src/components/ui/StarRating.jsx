import { Star } from 'lucide-react';

export default function StarRating({ value = 5, className = '', size = 'h-4 w-4' }) {
  const rounded = Math.round(value);

  return (
    <span
      className={`inline-flex items-center gap-1 text-gold-400 ${className}`}
      role="img"
      aria-label={`${value.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`${size} ${index < rounded ? 'fill-current' : 'opacity-30'}`}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}
