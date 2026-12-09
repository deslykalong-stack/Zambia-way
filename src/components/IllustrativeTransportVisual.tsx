import React from 'react';
import { TransportProviderRecord } from '../data/transportData';

interface IllustrativeTransportVisualProps {
  name: string;
  locationLabel: string;
  categoryLabel: string;
  vehicleKind: TransportProviderRecord['visualVehicleKind'];
  seed: string;
  compact?: boolean;
}

const SCENES = [
  {
    skyTop: '#E5F2EB',
    skyBottom: '#CFE6D9',
    horizon: '#8FB9A1',
    road: '#34423A',
    stripe: '#F4E4B4',
    accent: '#00AA6C',
    vehicleBody: '#183C29',
    vehicleTrim: '#34E0A1',
    sunColor: '#FDE68A',
  },
  {
    skyTop: '#EEF4F9',
    skyBottom: '#D6E4F0',
    horizon: '#99B4C9',
    road: '#3B4652',
    stripe: '#E2E8F0',
    accent: '#0F766E',
    vehicleBody: '#1E3A5F',
    vehicleTrim: '#93C5FD',
    sunColor: '#FEF3C7',
  },
  {
    skyTop: '#F8EFE6',
    skyBottom: '#EAD8C3',
    horizon: '#BFA181',
    road: '#4A3F35',
    stripe: '#FDE68A',
    accent: '#B45309',
    vehicleBody: '#292524',
    vehicleTrim: '#F59E0B',
    sunColor: '#FDE047',
  },
  {
    skyTop: '#EDF6F3',
    skyBottom: '#D3EAE2',
    horizon: '#87B5A5',
    road: '#2E3B35',
    stripe: '#D1FAE5',
    accent: '#059669',
    vehicleBody: '#064E3B',
    vehicleTrim: '#6EE7B7',
    sunColor: '#FEF08A',
  },
  {
    skyTop: '#F2F3F7',
    skyBottom: '#DFE3EC',
    horizon: '#9CA6BA',
    road: '#363C4A',
    stripe: '#E5E7EB',
    accent: '#0284C7',
    vehicleBody: '#334155',
    vehicleTrim: '#38BDF8',
    sunColor: '#FEF9C3',
  },
  {
    skyTop: '#F5F4EC',
    skyBottom: '#E4E2CE',
    horizon: '#A8AD8B',
    road: '#3E4235',
    stripe: '#F5E7B2',
    accent: '#15803D',
    vehicleBody: '#3F4726',
    vehicleTrim: '#A3E635',
    sunColor: '#FDE68A',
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

export const IllustrativeTransportVisual: React.FC<
  IllustrativeTransportVisualProps
> = ({ name, locationLabel, categoryLabel, vehicleKind, seed, compact = false }) => {
  const hash = hashSeed(seed || name);
  const scene = SCENES[hash % SCENES.length];
  const sunX = 70 + (hash % 250);
  const sunY = 42 + ((hash >> 2) % 30);
  const hillShift = (hash >> 4) % 36;
  const isAviation =
    vehicleKind === 'air-charter' ||
    vehicleKind === 'bush-plane' ||
    vehicleKind === 'helicopter' ||
    vehicleKind === 'airliner';
  const isLimoOrSedan = vehicleKind === 'sedan' || vehicleKind === 'limo' || vehicleKind === 'taxi';
  const isShuttle = vehicleKind === 'shuttle';

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: `linear-gradient(170deg, ${scene.skyTop} 0%, ${scene.skyBottom} 100%)`,
      }}
      role="img"
      aria-label={`Illustrative transport scene for ${name} in ${locationLabel}`}
    >
      <svg
        viewBox="0 0 400 250"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Sky & Warm Sun */}
        <circle cx={sunX} cy={sunY} r="20" fill={scene.sunColor} opacity="0.85" />
        <ellipse
          cx={sunX + 75}
          cy={38}
          rx="36"
          ry="10"
          fill="#FFFFFF"
          opacity="0.55"
        />
        <ellipse
          cx={Math.max(40, sunX - 95)}
          cy={54}
          rx="28"
          ry="8"
          fill="#FFFFFF"
          opacity="0.45"
        />

        {/* Zambian Escarpment & Acacia Horizon */}
        <path
          d={`M0 158 Q ${90 + hillShift} 122, 200 148 T 400 138 L 400 185 L 0 185 Z`}
          fill={scene.horizon}
          opacity="0.52"
        />
        <path
          d={`M0 168 Q ${130 - hillShift / 2} 145, 250 164 T 400 156 L 400 190 L 0 190 Z`}
          fill={scene.horizon}
          opacity="0.82"
        />

        {/* Stylized Flat-Topped Acacia Trees */}
        <g opacity="0.85" fill="#1E4D35">
          <rect x={42 + (hash % 18)} y="138" width="4" height="24" rx="1" />
          <ellipse cx={44 + (hash % 18)} cy="136" rx="22" ry="7" />
          <rect x={335 - (hash % 22)} y="134" width="4" height="26" rx="1" />
          <ellipse cx={337 - (hash % 22)} cy="132" rx="26" ry="8" />
        </g>

        {/* Ground / Tarmac / Runway Surface */}
        <rect x="0" y="176" width="400" height="74" fill={scene.road} />
        <line
          x1="0"
          y1="212"
          x2="400"
          y2="212"
          stroke={scene.stripe}
          strokeWidth="3"
          strokeDasharray={isAviation ? '24 18' : '16 14'}
          opacity="0.82"
        />

        {/* Vehicle / Aircraft Silhouette by Service Category */}
        {isAviation ? (
          <g transform="translate(88, 68)">
            {/* Regional Jet / Charter Turboprop */}
            <ellipse cx="118" cy="128" rx="72" ry="7" fill="#000000" opacity="0.2" />
            <path
              d="M42 66 L18 32 L38 32 L72 60 L166 56 C192 56, 212 64, 218 72 C212 80, 192 84, 166 84 L58 82 Z"
              fill="#FFFFFF"
              stroke={scene.vehicleBody}
              strokeWidth="2.5"
            />
            <path
              d="M72 68 L188 68"
              stroke={scene.accent}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M110 72 L152 102 L134 102 L86 72 Z"
              fill={scene.vehicleBody}
              opacity="0.9"
            />
            <circle cx="96" cy="64" r="3" fill={scene.vehicleBody} />
            <circle cx="110" cy="64" r="3" fill={scene.vehicleBody} />
            <circle cx="124" cy="64" r="3" fill={scene.vehicleBody} />
            <circle cx="138" cy="64" r="3" fill={scene.vehicleBody} />
            <circle cx="152" cy="64" r="3" fill={scene.vehicleBody} />
            <path d="M180 60 L198 66 L180 68 Z" fill={scene.vehicleTrim} />
          </g>
        ) : isShuttle ? (
          <g transform="translate(84, 118)">
            {/* Executive Minibus / Intercity Shuttle */}
            <ellipse cx="116" cy="84" rx="96" ry="8" fill="#000000" opacity="0.25" />
            <rect
              x="16"
              y="18"
              width="196"
              height="56"
              rx="14"
              fill="#FFFFFF"
              stroke={scene.vehicleBody}
              strokeWidth="2.5"
            />
            <path
              d="M28 28 H186 C196 28, 204 34, 206 46 H28 Z"
              fill={scene.vehicleBody}
              opacity="0.88"
            />
            <rect x="34" y="31" width="32" height="12" rx="2" fill="#E2EFE8" opacity="0.85" />
            <rect x="72" y="31" width="32" height="12" rx="2" fill="#E2EFE8" opacity="0.85" />
            <rect x="110" y="31" width="32" height="12" rx="2" fill="#E2EFE8" opacity="0.85" />
            <rect x="148" y="31" width="32" height="12" rx="2" fill="#E2EFE8" opacity="0.85" />
            <rect x="20" y="54" width="188" height="6" fill={scene.accent} />
            <circle cx="58" cy="74" r="14" fill="#1F2937" />
            <circle cx="58" cy="74" r="6" fill="#D1D5DB" />
            <circle cx="168" cy="74" r="14" fill="#1F2937" />
            <circle cx="168" cy="74" r="6" fill="#D1D5DB" />
          </g>
        ) : isLimoOrSedan ? (
          <g transform="translate(76, 130)">
            {/* Executive Sedan / Limousine */}
            <ellipse cx="124" cy="72" rx="108" ry="8" fill="#000000" opacity="0.25" />
            <path
              d={
                vehicleKind === 'limo'
                  ? 'M16 48 L36 22 L182 22 L212 44 L234 48 L234 62 L14 62 Z'
                  : 'M24 46 L56 20 L158 20 L192 42 L222 48 L222 62 L22 62 Z'
              }
              fill={scene.vehicleBody}
            />
            <path
              d={
                vehicleKind === 'limo'
                  ? 'M46 27 H176 L196 42 H36 Z'
                  : 'M64 25 H150 L176 41 H46 Z'
              }
              fill="#DCEAE2"
              opacity="0.9"
            />
            <rect x="28" y="49" width="184" height="3" fill={scene.vehicleTrim} opacity="0.7" />
            <circle cx="64" cy="63" r="13" fill="#111827" />
            <circle cx="64" cy="63" r="6" fill="#E5E7EB" />
            <circle cx="182" cy="63" r="13" fill="#111827" />
            <circle cx="182" cy="63" r="6" fill="#E5E7EB" />
          </g>
        ) : (
          <g transform="translate(80, 120)">
            {/* 4x4 SUV / Safari Land Cruiser */}
            <ellipse cx="120" cy="82" rx="98" ry="8" fill="#000000" opacity="0.25" />
            <rect x="34" y="14" width="102" height="5" rx="2" fill={scene.vehicleBody} />
            <path
              d="M24 22 H144 L172 44 L212 48 L212 68 H24 Z"
              fill={scene.vehicleBody}
            />
            <rect x="34" y="28" width="44" height="16" rx="2" fill="#DCEAE2" opacity="0.9" />
            <rect x="84" y="28" width="44" height="16" rx="2" fill="#DCEAE2" opacity="0.9" />
            <path d="M134 28 H150 L166 44 H134 Z" fill="#DCEAE2" opacity="0.9" />
            <rect x="12" y="34" width="12" height="24" rx="4" fill="#111827" />
            <rect x="26" y="50" width="182" height="4" fill={scene.vehicleTrim} opacity="0.75" />
            <circle cx="62" cy="70" r="15" fill="#111827" />
            <circle cx="62" cy="70" r="7" fill="#D1D5DB" />
            <circle cx="174" cy="70" r="15" fill="#111827" />
            <circle cx="174" cy="70" r="7" fill="#D1D5DB" />
          </g>
        )}
      </svg>

      {/* Quiet bottom-left attribution indicating illustrative scene */}
      {!compact && (
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-medium backdrop-blur-xs">
          {categoryLabel} · Illustrative scene
        </div>
      )}
    </div>
  );
};
