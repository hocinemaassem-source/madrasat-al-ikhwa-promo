import React from "react";
import { COLORS } from "../styles/theme";

interface IconProps {
  size?: number;
  color?: string;
}

export const AppEmblemIcon: React.FC<{ size?: number }> = ({ size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
    <defs>
      <linearGradient id="emblemGold" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="50%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id="emblemGreen" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#059669" />
        <stop offset="100%" stopColor="#022C22" />
      </linearGradient>
    </defs>
    {/* Rounded app icon tile */}
    <rect x="8" y="8" width="164" height="164" rx="40" fill="url(#emblemGreen)" stroke="url(#emblemGold)" strokeWidth="6" />
    {/* Twin stars representing Adam & Abderrahmane */}
    <path
      d="M66 44L69.5 52.5L78.5 53.5L71.5 59.5L73.5 68.5L66 63.8L58.5 68.5L60.5 59.5L53.5 53.5L62.5 52.5L66 44Z"
      fill="#FDE68A"
    />
    <path
      d="M114 44L117.5 52.5L126.5 53.5L119.5 59.5L121.5 68.5L114 63.8L106.5 68.5L108.5 59.5L101.5 53.5L110.5 52.5L114 44Z"
      fill="#FBBF24"
    />
    {/* Open textbook */}
    <path
      d="M38 86C38 81.5 41.8 78 46.5 78H68C79 78 86.5 82.5 90 89.5C93.5 82.5 101 78 112 78H133.5C138.2 78 142 81.5 142 86V128C142 132.5 138.2 136 133.5 136H111C101 136 93.8 139.8 90 145C86.2 139.8 79 136 69 136H46.5C41.8 136 38 132.5 38 128V86Z"
      fill="#FFFFFF"
    />
    <path d="M90 89V144" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
    <path d="M52 96H76" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M52 110H76" stroke="#A7F3D0" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M104 96H128" stroke="#059669" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M104 110H128" stroke="#A7F3D0" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M52 123H70" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M104 123H122" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

export const GraduationCapIcon: React.FC<IconProps> = ({ size = 88, color = COLORS.goldLight }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M32 10L4 24L32 38L60 24L32 10Z" fill={color} />
    <path
      d="M14 31V44.5C14 48.5 22 53 32 53C42 53 50 48.5 50 44.5V31L32 40L14 31Z"
      fill="#FFFFFF"
      fillOpacity="0.95"
    />
    <path d="M55 26.5V43" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <circle cx="55" cy="46" r="4" fill={color} />
  </svg>
);

export const BooksStackIcon: React.FC<IconProps> = ({ size = 64, color = COLORS.emeraldPrimary }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="8" y="10" width="44" height="12" rx="4" fill={color} />
    <rect x="14" y="26" width="42" height="12" rx="4" fill={COLORS.goldBright} />
    <rect x="8" y="42" width="46" height="12" rx="4" fill={COLORS.emeraldDark} />
    <line x1="18" y1="16" x2="36" y2="16" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    <line x1="24" y1="32" x2="42" y2="32" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
    <line x1="18" y1="48" x2="38" y2="48" stroke="#FDE68A" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const AudioWaveIcon: React.FC<IconProps & { pulse?: number }> = ({
  size = 64,
  color = COLORS.emeraldPrimary,
  pulse = 0,
}) => {
  const barHeights = [
    18 + Math.sin(pulse) * 6,
    34 + Math.cos(pulse * 1.2) * 8,
    46 + Math.sin(pulse * 1.5) * 6,
    30 + Math.cos(pulse * 0.9) * 8,
    20 + Math.sin(pulse * 1.3) * 6,
  ];
  const xs = [12, 22, 32, 42, 52];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {barHeights.map((h, i) => (
        <rect
          key={i}
          x={xs[i] - 3.5}
          y={32 - h / 2}
          width={7}
          height={h}
          rx={3.5}
          fill={i === 2 ? COLORS.goldBright : color}
        />
      ))}
    </svg>
  );
};

export const QuizTrophyIcon: React.FC<IconProps> = ({ size = 64, color = COLORS.emeraldPrimary }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="8" width="44" height="48" rx="10" fill={COLORS.emeraldTint} stroke={color} strokeWidth="3.5" />
    <path d="M21 24L25.5 28.5L34 19.5" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="39" y1="24" x2="46" y2="24" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M21 39L25.5 43.5L34 34.5" stroke={COLORS.goldBright} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="39" y1="39" x2="46" y2="39" stroke={COLORS.goldBright} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const OfflineIcon: React.FC<IconProps> = ({ size = 62, color = COLORS.goldLight }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M11 26C22.5 16 41.5 16 53 26"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      opacity="0.45"
    />
    <path
      d="M19 35C26.5 28.5 37.5 28.5 45 35"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      opacity="0.65"
    />
    <circle cx="32" cy="46" r="4.5" fill={color} />
    <line x1="12" y1="12" x2="52" y2="52" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
    <circle cx="50" cy="18" r="10" fill={COLORS.emeraldBright} />
    <path d="M45.5 18L48.5 21L54.5 15" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FreeGiftIcon: React.FC<IconProps> = ({ size = 62, color = COLORS.goldLight }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="25" width="44" height="10" rx="3" fill={color} />
    <rect x="14" y="35" width="36" height="21" rx="4" fill="#FFFFFF" />
    <rect x="29" y="25" width="6" height="31" fill={COLORS.emeraldPrimary} />
    <path
      d="M32 25C32 25 22 24 20 18C18.5 13.5 23 10 27 12.5C30 14.5 32 21 32 25Z"
      stroke={color}
      strokeWidth="3.5"
      fill="none"
    />
    <path
      d="M32 25C32 25 42 24 44 18C45.5 13.5 41 10 37 12.5C34 14.5 32 21 32 25Z"
      stroke={color}
      strokeWidth="3.5"
      fill="none"
    />
  </svg>
);

export const ChildSafeShieldIcon: React.FC<IconProps> = ({ size = 62, color = COLORS.emeraldBright }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path
      d="M32 7L12 15V31C12 44.5 20.6 54.4 32 58C43.4 54.4 52 44.5 52 31V15L32 7Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="3"
    />
    <path
      d="M22.5 32.5L29 39L42.5 25"
      stroke="#FFFFFF"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DownloadIcon: React.FC<IconProps> = ({ size = 50, color = COLORS.emeraldDarkest }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M24 8V30" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <path d="M14 21L24 31L34 21" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 38H38" stroke={color} strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const AlgeriaRibbonEmblem: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <clipPath id="dzCircle">
      <circle cx="24" cy="24" r="20" />
    </clipPath>
    <g clipPath="url(#dzCircle)">
      <rect x="4" y="4" width="20" height="40" fill="#006233" />
      <rect x="24" y="4" width="20" height="40" fill="#FFFFFF" />
      <path
        d="M27.8 16.5C23.5 14.3 18.2 16.3 16.4 20.8C14.7 25.3 17 30.4 21.5 32C24.2 33 27 32.3 29 30.6C26.5 31.1 23.8 30.1 22.3 27.9C20.4 25.1 21 21.2 23.8 19.2C25.1 18.2 26.5 17.8 27.8 16.5Z"
        fill={COLORS.algeriaRed}
      />
      <path
        d="M28.5 20.5L29.6 23.1L32.4 23.3L30.2 25.1L30.9 27.8L28.5 26.4L26.1 27.8L26.8 25.1L24.6 23.3L27.4 23.1L28.5 20.5Z"
        fill={COLORS.algeriaRed}
      />
    </g>
    <circle cx="24" cy="24" r="20" stroke={COLORS.goldLight} strokeWidth="2.5" />
  </svg>
);
