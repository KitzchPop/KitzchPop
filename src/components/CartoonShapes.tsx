import React from 'react';

interface ShapeProps {
  className?: string;
  fill?: string;
  size?: number;
}

export const StarShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#f9f653',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 2.5L25.1 13.8L37.4 14.9L28 23.1L30.8 35.1L20 28.7L9.2 35.1L12 23.1L2.6 14.9L14.9 13.8L20 2.5Z"
      fill={fill}
    />
    <path
      d="M20 7.2L22.6 13.4L20 19.6L14.8 14.2L20 7.2Z"
      fill="rgba(255,255,255,0.32)"
    />
  </svg>
);

export const SparkleShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#f9f653',
  size = 24,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 1C19.6 10.6 25.4 16.4 35 18C25.4 19.6 19.6 25.4 18 35C16.4 25.4 10.6 19.6 1 18C10.6 16.4 16.4 10.6 18 1Z"
      fill={fill}
    />
  </svg>
);

export const SnowflakeShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#d9ecff',
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g stroke={fill} strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 24 24)`}>
          <line x1="24" y1="5" x2="24" y2="43" strokeWidth="4.2" />
          <polyline points="18,12 24,18 30,12" strokeWidth="3.2" />
          <polyline points="18,36 24,30 30,36" strokeWidth="3.2" />
        </g>
      ))}
    </g>
    <circle cx="24" cy="24" r="4.5" fill="#fbfaff" />
  </svg>
);

export const CrownShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#f9f653',
  size = 34,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M5 30L2 10L15 18L24 4L33 18L46 10L43 30C43 31.1 42.1 32 41 32H7C5.9 32 5 31.1 5 30Z"
      fill={fill}
    />
    <path d="M5 26H43V30C43 31.1 42.1 32 41 32H7C5.9 32 5 31.1 5 30V26Z" fill="rgba(42,36,82,0.08)" />
    <circle cx="14" cy="22" r="2.6" fill="#ba3237" />
    <circle cx="24" cy="20" r="3" fill="#37997b" />
    <circle cx="34" cy="22" r="2.6" fill="#847ec4" />
  </svg>
);

export const HeartButtonShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#deb9d8',
  size = 30,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 36"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 33C20 33 4 23.2 4 12.2C4 6.8 8.3 3 13 3C16.2 3 18.8 4.8 20 7.3C21.2 4.8 23.8 3 27 3C31.7 3 36 6.8 36 12.2C36 23.2 20 33 20 33Z"
      fill={fill}
    />
    <circle cx="17" cy="14" r="1.8" fill="rgba(255,255,255,0.85)" />
    <circle cx="23" cy="14" r="1.8" fill="rgba(255,255,255,0.85)" />
    <circle cx="17" cy="20" r="1.8" fill="rgba(255,255,255,0.85)" />
    <circle cx="23" cy="20" r="1.8" fill="rgba(255,255,255,0.85)" />
  </svg>
);

export const BaubleShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#ba3237',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 42"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="18" cy="5" r="3" stroke="#f9f653" strokeWidth="2.2" fill="none" />
    <rect x="13" y="7" width="10" height="5" rx="2" fill="#f9f653" />
    <circle cx="18" cy="25" r="13.5" fill={fill} />
    <path
      d="M6.5 22Q18 16 29.5 22"
      stroke="#f9f653"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M6.5 28Q18 33 29.5 28"
      stroke="#fbfaff"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="12" cy="19" r="2.6" fill="rgba(255,255,255,0.55)" />
  </svg>
);

export const HollyShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#37997b',
  size = 34,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 18C14 9 7 8 2 12C5 18 4 24 11 27C15 24 17 21 20 18Z" fill={fill} />
    <path d="M24 18C30 9 37 8 42 12C39 18 40 24 33 27C29 24 27 21 24 18Z" fill={fill} />
    <circle cx="22" cy="17" r="4.5" fill="#ba3237" />
    <circle cx="17.5" cy="22" r="3.8" fill="#ba3237" />
    <circle cx="26.5" cy="22" r="3.8" fill="#ba3237" />
    <circle cx="20.5" cy="15.5" r="1.2" fill="rgba(255,255,255,0.5)" />
  </svg>
);

export const WandShape: React.FC<ShapeProps> = ({
  className = '',
  fill = '#f9f653',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <line x1="7" y1="34" x2="25" y2="16" stroke="#2a2452" strokeWidth="5" strokeLinecap="round" />
    <line x1="12" y1="29" x2="20" y2="21" stroke="#deb9d8" strokeWidth="5" strokeLinecap="round" />
    <path
      d="M27 3L30.2 10.6L38.2 11.4L32.1 16.8L33.9 24.6L27 20.5L20.1 24.6L21.9 16.8L15.8 11.4L23.8 10.6L27 3Z"
      fill={fill}
    />
  </svg>
);

export const HeroCrownSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative select-none pointer-events-none ${className}`}
    aria-label="the universe of gen z"
  >
    <svg
      viewBox="0 0 180 128"
      className="w-full h-full drop-shadow-[0_10px_18px_rgba(42,36,82,0.22)]"
      fill="none"
    >
      <path
        d="M16 112L8 26L56 58L90 10L124 58L172 26L164 112C163.5 116 160 119 156 119H24C20 119 16.5 116 16 112Z"
        fill="#f9f653"
      />
      <path
        d="M16 102H164L164 112C163.5 116 160 119 156 119H24C20 119 16.5 116 16 112V102Z"
        fill="rgba(42,36,82,0.08)"
      />
      <circle cx="52" cy="108" r="4" fill="#ba3237" />
      <circle cx="90" cy="108" r="4.5" fill="#37997b" />
      <circle cx="128" cy="108" r="4" fill="#847ec4" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 leading-[1.04] font-display font-bold text-[#2a2452] text-center">
      <span className="text-[11px] sm:text-[12px] opacity-80">the</span>
      <span className="text-[12px] sm:text-[14px] tracking-tight">universe</span>
      <span className="text-[12px] sm:text-[14px] tracking-tight">of gen z</span>
    </div>
  </div>
);

export const FairyLightsGarland: React.FC = () => {
  const bulbs = [
    '#ba3237',
    '#f9f653',
    '#37997b',
    '#deb9d8',
    '#847ec4',
    '#f9f653',
    '#ba3237',
    '#37997b',
    '#deb9d8',
    '#f9f653',
    '#847ec4',
    '#ba3237',
    '#37997b',
    '#f9f653',
  ];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div className="relative h-8 flex items-start justify-around px-2">
        <svg
          className="absolute inset-x-0 top-0 w-full h-4"
          viewBox="0 0 1000 32"
          preserveAspectRatio="none"
        >
          <path
            d="M0 8 Q70 26 140 8 T280 8 T420 8 T560 8 T700 8 T840 8 T1000 8"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="2"
          />
        </svg>
        {bulbs.map((color, idx) => (
          <div
            key={idx}
            className="relative z-10 flex flex-col items-center kp-twinkle"
            style={{
              marginTop: idx % 2 === 0 ? '6px' : '11px',
              animationDelay: `${idx * 0.22}s`,
            }}
          >
            <div className="w-2 h-1.5 bg-white/80 rounded-t-[2px]" />
            <div
              className="w-3 h-3.5 rounded-b-full rounded-t-[3px]"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 12px ${color}cc`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const ScallopedDivider: React.FC<{ color?: string; className?: string }> = ({
  color = '#deb9d8',
  className = '',
}) => (
  <svg
    className={`w-full h-4 block ${className}`}
    viewBox="0 0 1200 24"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 24 V10 C20 24 40 24 60 10 C80 24 100 24 120 10 C140 24 160 24 180 10 C200 24 220 24 240 10 C260 24 280 24 300 10 C320 24 340 24 360 10 C380 24 400 24 420 10 C440 24 460 24 480 10 C500 24 520 24 540 10 C560 24 580 24 600 10 C620 24 640 24 660 10 C680 24 700 24 720 10 C740 24 760 24 780 10 C800 24 820 24 840 10 C860 24 880 24 900 10 C920 24 940 24 960 10 C980 24 1000 24 1020 10 C1040 24 1060 24 1080 10 C1100 24 1120 24 1140 10 C1160 24 1180 24 1200 10 V24 Z"
      fill={color}
    />
  </svg>
);

export const MemberOrnamentIcon: React.FC<{
  type: 'star' | 'snowflake' | 'crown' | 'heart' | 'bauble' | 'holly' | 'wand';
  color?: string;
  size?: number;
}> = ({ type, color = '#f9f653', size = 24 }) => {
  switch (type) {
    case 'snowflake':
      return <SnowflakeShape fill={color} size={size} />;
    case 'crown':
      return <CrownShape fill={color} size={size} />;
    case 'heart':
      return <HeartButtonShape fill={color} size={size} />;
    case 'bauble':
      return <BaubleShape fill={color} size={size} />;
    case 'holly':
      return <HollyShape fill={color} size={size} />;
    case 'wand':
      return <WandShape fill={color} size={size} />;
    case 'star':
    default:
      return <StarShape fill={color} size={size} />;
  }
};
