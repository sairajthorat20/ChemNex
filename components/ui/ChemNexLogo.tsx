import React from 'react';

interface ChemNexLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
}

const iconSizeMap = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-11 h-11',
};

const wordmarkSizeMap = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
};

export const ChemNexLogo: React.FC<ChemNexLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  subtitle,
  className = '',
}) => {
  const isDarkSurface = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-2.5 group ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizeMap[size]} shrink-0 transition-transform duration-200 group-hover:scale-105`}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isDarkSurface ? '#C6F432' : '#0B0B0C'}
        />
        {!isDarkSurface && (
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="12"
            stroke="#C6F432"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
        )}
        {/* Outer Benzene Hexagon */}
        <path
          d="M32 12L49.5 22V42L32 52L14.5 42V22L32 12Z"
          stroke={isDarkSurface ? '#0B0B0C' : '#C6F432'}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Inner Molecular Nexus Bonds */}
        <path
          d="M32 23V32M32 32L40 37M32 32L24 37"
          stroke={isDarkSurface ? '#0B0B0C' : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Nexus Nodes */}
        <circle
          cx="32"
          cy="32"
          r="4.2"
          fill={isDarkSurface ? '#0B0B0C' : '#C6F432'}
        />
        <circle
          cx="32"
          cy="21.5"
          r="2.8"
          fill={isDarkSurface ? '#0B0B0C' : '#FFFFFF'}
        />
        <circle
          cx="41.2"
          cy="37.5"
          r="2.8"
          fill={isDarkSurface ? '#0B0B0C' : '#FFFFFF'}
        />
        <circle
          cx="22.8"
          cy="37.5"
          r="2.8"
          fill={isDarkSurface ? '#0B0B0C' : '#FFFFFF'}
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col">
          <span
            className={`font-extrabold tracking-tight leading-none flex items-center ${wordmarkSizeMap[size]} ${
              isDarkSurface ? 'text-white' : 'text-primary'
            }`}
          >
            Chem
            <span className={isDarkSurface ? 'text-accent' : 'text-emerald-700'}>
              Nex
            </span>
          </span>
          {subtitle && (
            <span
              className={`text-[9px] uppercase tracking-widest mt-0.5 font-mono leading-none ${
                isDarkSurface ? 'text-slate-400' : 'text-secondary'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ChemNexLogo;
