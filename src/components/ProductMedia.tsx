import React, { useState } from 'react';

interface ProductMediaProps {
  imageUrl?: string;
  title: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
}

export const ProductMedia: React.FC<ProductMediaProps> = ({
  imageUrl,
  title,
  subtitle = 'GOD\'S LOV8 · Made to Order',
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE6DE] ${aspectClass} ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#EAE6DE] px-6 py-8 text-center ${aspectClass} ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="mb-4 h-16 w-16 text-[#111110]/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
      >
        <path d="M36 42 C36 24, 84 24, 84 42" />
        <rect x="24" y="42" width="72" height="58" rx="1.5" />
        <line x1="24" y1="54" x2="96" y2="54" strokeDasharray="3 3" />
        <text
          x="60"
          y="76"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="9"
          letterSpacing="2"
          fontFamily="Georgia, serif"
        >
          LOV8
        </text>
      </svg>
      <p className="font-display text-lg font-medium tracking-wide text-[#111110]">
        {title}
      </p>
      <p className="mt-1 text-xs text-[#575550]">{subtitle}</p>
    </div>
  );
};
