import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  light?: boolean;
}

export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 38, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Rajmunni Healthcare Emblem"
    >
      <circle cx="24" cy="24" r="22" fill="#F1F8EF" stroke="#075B35" strokeWidth="1.5" />
      {/* Subtle medical cross background accent in soft blue */}
      <rect x="22" y="11" width="4" height="26" rx="2" fill="#0756A5" opacity="0.25" />
      <rect x="11" y="22" width="26" height="4" rx="2" fill="#0756A5" opacity="0.25" />
      
      {/* Stylized human figure in dynamic wellness & movement posture */}
      <circle cx="24" cy="14" r="3.2" fill="#075B35" />
      {/* Dynamic torso with arch representing spinal mobility */}
      <path
        d="M24 18.5C21 21.5 20 27 24 33"
        stroke="#075B35"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Uplifting movement arm */}
      <path
        d="M23 21C26.5 19 31 19.5 33 22.5"
        stroke="#075B35"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Botanical healing leaves cradling the figure */}
      <path
        d="M15 29C15 22 21 20 23.5 21C21 24.5 19.5 29 15 29Z"
        fill="#5EBC45"
      />
      <path
        d="M17 34C17 29 23 27 25 28C23 31.5 21 34.5 17 34Z"
        fill="#087A43"
      />
      <path
        d="M33 30C32.5 25 28 24 26 25C27.5 28 29.5 30.5 33 30Z"
        fill="#5EBC45"
        opacity="0.9"
      />
      
      {/* Center medical core dot */}
      <circle cx="24" cy="24" r="1.5" fill="#0756A5" />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
  light = false
}) => {
  const iconSizes = {
    sm: 32,
    md: 40,
    lg: 48
  };

  return (
    <div className={`flex items-center gap-2 sm:gap-3 min-w-0 ${className}`}>
      <LogoMark size={iconSizes[size]} />
      <div className="flex flex-col leading-none min-w-0">
        <span
          className={`font-extrabold tracking-tight truncate ${
            light ? 'text-white' : 'text-[#075B35]'
          } ${size === 'sm' ? 'text-sm sm:text-base' : size === 'lg' ? 'text-xl sm:text-2xl' : 'text-sm sm:text-lg'}`}
        >
          Rajmunni Healthcare
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] sm:text-[10px] tracking-wider uppercase font-medium mt-1 truncate ${
              light ? 'text-emerald-100' : 'text-[#0756A5]'
            }`}
          >
            Physiotherapy &amp; Naturopathy Hospital
          </span>
        )}
      </div>
    </div>
  );
};
