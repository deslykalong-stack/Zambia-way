import React from 'react';

interface BubbleRatingProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
  showNumeric?: boolean;
}

export const BubbleRating: React.FC<BubbleRatingProps> = ({
  rating,
  reviewCount,
  size = 'sm',
  showNumeric = true,
}) => {
  const dotSize = size === 'sm' ? 12 : 15;
  const totalBubbles = 5;

  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Rated ${rating.toFixed(1)} out of 5${reviewCount ? ` from ${reviewCount} reviews` : ''}`}
    >
      <div className="inline-flex items-center gap-[3px]" aria-hidden="true">
        {Array.from({ length: totalBubbles }).map((_, index) => {
          const fillRatio = Math.max(0, Math.min(1, rating - index));
          const isFull = fillRatio >= 0.75;
          const isHalf = fillRatio >= 0.25 && fillRatio < 0.75;

          return (
            <svg
              key={index}
              width={dotSize}
              height={dotSize}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              {/* Outer ring */}
              <circle
                cx="8"
                cy="8"
                r="6.75"
                stroke="#00AA6C"
                strokeWidth="1.5"
                fill={isFull ? '#00AA6C' : 'transparent'}
              />
              {/* Half fill using left semicircle path */}
              {isHalf && (
                <path
                  d="M8 1.25A6.75 6.75 0 0 0 8 14.75V1.25Z"
                  fill="#00AA6C"
                />
              )}
            </svg>
          );
        })}
      </div>

      {showNumeric && (
        <span className="text-[13px] font-semibold text-[#002B11] tabular-nums leading-none">
          {rating.toFixed(1)}
        </span>
      )}

      {typeof reviewCount === 'number' && (
        <span className="text-[12px] text-[#002B11]/60 tabular-nums leading-none">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
};
