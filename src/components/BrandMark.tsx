import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { DietaryType } from '../types/menu';

interface BrandStarProps {
  className?: string;
}

export function BrandStar({ className = 'w-6 h-6' }: BrandStarProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 2L21.2 14.8L34 18L21.2 21.2L18 34L14.8 21.2L2 18L14.8 14.8L18 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

interface DietaryMarkProps {
  type: DietaryType;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function DietaryMark({ type, showLabel = false, size = 'sm' }: DietaryMarkProps) {
  const isVeg = type === 'veg';
  const boxSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0"
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`${boxSize} inline-flex items-center justify-center rounded-[3px] border ${
          isVeg ? 'border-[#54A476]/85' : 'border-[#C65858]/85'
        }`}
      >
        <span
          className={`${dotSize} rounded-full ${isVeg ? 'bg-[#54A476]' : 'bg-[#C65858]'}`}
        />
      </span>
      {showLabel && (
        <span
          className={`text-[12px] tracking-[0.02em] ${
            isVeg ? 'text-[#7BC49A]' : 'text-[#DE7A7A]'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}

interface DishImageProps {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  className?: string;
  priority?: boolean;
}

export function DishImage({
  src,
  alt,
  objectPosition = '50% 50%',
  scale = 1,
  className = '',
  priority = false,
}: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1C21] via-[#141417] to-[#0D0D0F] text-[#C9A96E]/60 px-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 mb-2 stroke-[1.2]" />
        <span className="font-display text-sm tracking-[0.08em] text-[#A9A295]">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.045]"
      style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover select-none ${className}`}
      />
    </div>
  );
}
