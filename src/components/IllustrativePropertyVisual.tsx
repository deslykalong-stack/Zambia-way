import React from 'react';
import { Sparkles } from 'lucide-react';

interface IllustrativePropertyVisualProps {
  name: string;
  city: string;
  subtypeLabel?: string;
  starClass?: number | null;
  seed: string;
  compact?: boolean;
}

const PALETTES = [
  {
    skyFrom: '#E8F3EC',
    skyTo: '#D2E6DA',
    hill: '#B6D4C2',
    wall: '#FAF8F3',
    accent: '#00AA6C',
    roof: '#1F4B34',
    trim: '#002B11',
  },
  {
    skyFrom: '#F7EFE5',
    skyTo: '#EADBC8',
    hill: '#D9C3A8',
    wall: '#FFFDF9',
    accent: '#B45309',
    roof: '#78350F',
    trim: '#2D1A0E',
  },
  {
    skyFrom: '#EDF2F7',
    skyTo: '#D8E3EE',
    hill: '#BCCDDD',
    wall: '#FFFFFF',
    accent: '#0F766E',
    roof: '#1E3A4C',
    trim: '#0F2937',
  },
  {
    skyFrom: '#F4F0F7',
    skyTo: '#E4DCF0',
    hill: '#C9BFE0',
    wall: '#FCFBFD',
    accent: '#6D28D9',
    roof: '#2E1A47',
    trim: '#1E1130',
  },
  {
    skyFrom: '#EEF5EC',
    skyTo: '#DCEBD8',
    hill: '#BBD5B4',
    wall: '#FBFBF7',
    accent: '#15803D',
    roof: '#365314',
    trim: '#1A2E05',
  },
  {
    skyFrom: '#F8F2EC',
    skyTo: '#ECDFD1',
    hill: '#D6C2AD',
    wall: '#FFFDFB',
    accent: '#9A3412',
    roof: '#431407',
    trim: '#290D05',
  },
  {
    skyFrom: '#EAF4F6',
    skyTo: '#D4E9EE',
    hill: '#B3D7E0',
    wall: '#FAFCFD',
    accent: '#0284C7',
    roof: '#0C4A6E',
    trim: '#082F49',
  },
  {
    skyFrom: '#FBF3E8',
    skyTo: '#F3E2CA',
    hill: '#E0C7A4',
    wall: '#FFFDF8',
    accent: '#D97706',
    roof: '#713F12',
    trim: '#422006',
  },
  {
    skyFrom: '#F2F4EC',
    skyTo: '#E0E6D3',
    hill: '#C3CEAD',
    wall: '#FDFDF9',
    accent: '#4D7C0F',
    roof: '#365314',
    trim: '#1A2E05',
  },
  {
    skyFrom: '#F5EFEF',
    skyTo: '#E9DBDC',
    hill: '#D1BCBE',
    wall: '#FFFCFC',
    accent: '#9F1239',
    roof: '#4C0519',
    trim: '#2D0410',
  },
];

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

export const IllustrativePropertyVisual: React.FC<IllustrativePropertyVisualProps> = ({
  name,
  city,
  subtypeLabel,
  starClass,
  seed,
  compact = false,
}) => {
  const hash = hashSeed(seed || name);
  const palette = PALETTES[hash % PALETTES.length];
  const sunX = 68 + (hash % 240);
  const sunY = 44 + ((hash >> 3) % 34);
  const treeOffset = (hash >> 5) % 28;
  const lowerSubtype = (subtypeLabel || '').toLowerCase();

  const isMultiStorey =
    lowerSubtype.includes('hotel') ||
    lowerSubtype.includes('condominium') ||
    lowerSubtype.includes('limited service') ||
    lowerSubtype.includes('apartment') ||
    lowerSubtype.includes('motel') ||
    lowerSubtype.includes('resort') ||
    lowerSubtype.includes('convention');
  const isLodgeOrBush =
    lowerSubtype.includes('lodge') ||
    lowerSubtype.includes('inn') ||
    lowerSubtype.includes('hostel') ||
    lowerSubtype.includes('cabin') ||
    lowerSubtype.includes('camp') ||
    lowerSubtype.includes('ranch');

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between"
      style={{
        background: `linear-gradient(160deg, ${palette.skyFrom} 0%, ${palette.skyTo} 100%)`,
      }}
    >
      {/* Bespoke architectural SVG scene */}
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <circle cx={sunX} cy={sunY} r="22" fill="#FFFFFF" fillOpacity="0.55" />
        <path
          d="M0 198 Q110 166 225 190 T400 178 L400 260 L0 260 Z"
          fill={palette.hill}
          fillOpacity="0.65"
        />
        <rect x="0" y="212" width="400" height="48" fill={palette.roof} fillOpacity="0.14" />

        {/* Foliage */}
        <circle
          cx={58 + treeOffset}
          cy="176"
          r="24"
          fill={palette.accent}
          fillOpacity="0.32"
        />
        <circle
          cx={340 - treeOffset}
          cy="178"
          r="28"
          fill={palette.accent}
          fillOpacity="0.28"
        />

        {isMultiStorey ? (
          <g>
            {/* Modern multi-storey hotel / condominium / resort facade */}
            <rect
              x="102"
              y="88"
              width="196"
              height="128"
              rx="4"
              fill={palette.wall}
              stroke={palette.trim}
              strokeOpacity="0.2"
              strokeWidth="2"
            />
            <rect x="96" y="80" width="208" height="12" rx="3" fill={palette.roof} />
            <rect x="174" y="168" width="52" height="48" rx="3" fill={palette.accent} fillOpacity="0.85" />
            {[118, 150, 224, 256].map((wx) => (
              <React.Fragment key={wx}>
                <rect x={wx} y="106" width="22" height="20" rx="2" fill={palette.roof} fillOpacity="0.22" />
                <rect x={wx} y="138" width="22" height="20" rx="2" fill={palette.roof} fillOpacity="0.22" />
              </React.Fragment>
            ))}
          </g>
        ) : isLodgeOrBush ? (
          <g>
            {/* Zambian pitched-roof lodge / inn / camp chalets */}
            <rect
              x="92"
              y="142"
              width="110"
              height="72"
              rx="3"
              fill={palette.wall}
              stroke={palette.trim}
              strokeOpacity="0.2"
              strokeWidth="2"
            />
            <polygon points="80,144 147,96 214,144" fill={palette.roof} />
            <rect x="135" y="168" width="24" height="46" rx="2" fill={palette.accent} fillOpacity="0.82" />
            <rect x="104" y="160" width="20" height="20" rx="2" fill={palette.roof} fillOpacity="0.25" />

            <rect
              x="212"
              y="152"
              width="98"
              height="62"
              rx="3"
              fill={palette.wall}
              stroke={palette.trim}
              strokeOpacity="0.2"
              strokeWidth="2"
            />
            <polygon points="202,154 261,110 320,154" fill={palette.roof} fillOpacity="0.9" />
            <rect x="249" y="176" width="22" height="38" rx="2" fill={palette.accent} fillOpacity="0.82" />
          </g>
        ) : (
          <g>
            {/* Garden cottage / guest house / villa */}
            <rect
              x="98"
              y="132"
              width="204"
              height="84"
              rx="4"
              fill={palette.wall}
              stroke={palette.trim}
              strokeOpacity="0.2"
              strokeWidth="2"
            />
            <polygon points="84,134 200,86 316,134" fill={palette.roof} />
            <rect x="184" y="162" width="32" height="54" rx="16" fill={palette.accent} fillOpacity="0.85" />
            <rect x="122" y="154" width="36" height="28" rx="3" fill={palette.roof} fillOpacity="0.24" />
            <rect x="242" y="154" width="36" height="28" rx="3" fill={palette.roof} fillOpacity="0.24" />
          </g>
        )}
      </svg>

      {/* Top row: Illustrative badge */}
      {!compact && (
        <div className="relative z-10 p-3 flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/90 border border-black/10 text-[10px] font-bold uppercase tracking-wider text-[#002B11]">
            <Sparkles className="w-2.5 h-2.5 text-[#00AA6C]" />
            Illustrative visual
          </span>
        </div>
      )}

      {/* Bottom caption strip */}
      <div className="relative z-10 mt-auto p-3 bg-gradient-to-t from-black/70 via-black/40 to-transparent text-white text-left">
        <p className={`${compact ? 'text-[10px]' : 'text-xs'} font-display font-bold leading-snug line-clamp-1`}>
          {name}
        </p>
        {!compact && (
          <p className="text-[11px] text-white/85 font-medium line-clamp-1">
            {subtypeLabel || 'Accommodation'} · {city}, Zambia
            {typeof starClass === 'number' ? ` · ${starClass}★` : ''}
          </p>
        )}
      </div>
    </div>
  );
};
