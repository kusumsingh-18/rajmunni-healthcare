import React from 'react';

interface JustdialLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const JustdialLogo: React.FC<JustdialLogoProps> = ({ className = '', size = 'md' }) => {
  const heights = {
    sm: 22,
    md: 28,
    lg: 36
  };

  const h = heights[size];
  const w = Math.round(h * 3.4);

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      title="Justdial - Official Local Search"
      role="img"
      aria-label="Justdial logo"
    >
      <svg
        width={w}
        height={h}
        viewBox="0 0 112 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Rounded badge container */}
        <rect width="112" height="32" rx="6" fill="#FFFFFF" />
        <rect x="0.5" y="0.5" width="111" height="31" rx="5.5" stroke="#E2E8F0" />
        
        {/* "Just" in official brand Orange-Red */}
        <text
          x="8"
          y="22"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontWeight="900"
          fontSize="18"
          letterSpacing="-0.5px"
          fill="#EA3323"
        >
          Just
        </text>

        {/* "dial" in official brand Blue */}
        <text
          x="44"
          y="22"
          fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
          fontWeight="900"
          fontSize="18"
          letterSpacing="-0.5px"
          fill="#0076D7"
        >
          dial
        </text>

        {/* Subtle dot above the i in dial with phone accent */}
        <circle cx="83.5" cy="11.5" r="2.2" fill="#EA3323" />

        {/* Tiny verified tick accent */}
        <path
          d="M98 12L101 15L106 10"
          stroke="#0076D7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
