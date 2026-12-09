import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { DiscoveryArtworkKey } from '../data/discoveryData';

interface DiscoveryArtworkProps {
  title: string;
  imageUrl?: string;
  artworkKey?: DiscoveryArtworkKey;
  aspectClass?: string;
  className?: string;
}

const renderLandmarkArtwork = (key: DiscoveryArtworkKey, title: string) => {
  switch (key) {
    case 'shiwa-ngandu':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#DDE8DF] via-[#EEF3EC] to-[#C8D9CB] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            <circle cx="320" cy="62" r="28" fill="#F59E0B" fillOpacity="0.28" />
            {/* Northern hills */}
            <path d="M0 175 Q100 130 210 165 T400 155 L400 220 L0 220 Z" fill="#1F4D32" fillOpacity="0.22" />
            {/* Historic red-brick English-style manor facade */}
            <rect x="70" y="128" width="260" height="82" fill="#8C3F2F" />
            <path d="M56 128 L120 92 L280 92 L344 128 Z" fill="#002B11" />
            <rect x="172" y="102" width="56" height="108" fill="#9E4A38" />
            <path d="M166 102 L200 76 L234 102 Z" fill="#002B11" />
            {/* Arched colonnade windows */}
            {[90, 125, 245, 280].map((x) => (
              <rect key={x} x={x} y="150" width="18" height="32" rx="9" fill="#FAF6EE" fillOpacity="0.9" />
            ))}
            <rect x="190" y="164" width="20" height="46" rx="10" fill="#FAF6EE" />
            {/* Lake Shiwa reflection */}
            <rect x="0" y="210" width="400" height="90" fill="#1C5A46" fillOpacity="0.72" />
            <line x1="80" y1="238" x2="290" y2="238" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'cathedral-lusaka':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#CFE6F5] via-[#E8F3F8] to-[#D8E7DC] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            <circle cx="90" cy="64" r="30" fill="#FBBF24" fillOpacity="0.35" />
            {/* Soaring concrete parabolic arches of Cathedral of the Holy Cross */}
            <path d="M110 230 Q200 28 290 230 Z" fill="#FFFFFF" stroke="#002B11" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M145 230 Q200 75 255 230 Z" fill="#002B11" fillOpacity="0.86" />
            <rect x="196" y="42" width="8" height="34" fill="#00AA6C" />
            <rect x="184" y="54" width="32" height="7" fill="#00AA6C" />
            {/* Stained glass ribs */}
            <line x1="200" y1="108" x2="200" y2="230" stroke="#34E0A1" strokeWidth="3" strokeOpacity="0.8" />
            <line x1="176" y1="145" x2="176" y2="230" stroke="#F59E0B" strokeWidth="2.5" strokeOpacity="0.75" />
            <line x1="224" y1="145" x2="224" y2="230" stroke="#F59E0B" strokeWidth="2.5" strokeOpacity="0.75" />
            <rect x="0" y="230" width="400" height="70" fill="#00AA6C" fillOpacity="0.25" />
          </svg>
        </div>
      );

    case 'dag-memorial':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#E5EFE7] via-[#D4E6D8] to-[#B7D1BE] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            {/* Miombo woodland canopy */}
            <ellipse cx="70" cy="110" rx="68" ry="42" fill="#002B11" fillOpacity="0.18" />
            <ellipse cx="330" cy="100" rx="74" ry="44" fill="#002B11" fillOpacity="0.18" />
            {/* Stepped stone plaza & monument cairn */}
            <rect x="90" y="220" width="220" height="16" rx="2" fill="#FFFFFF" />
            <rect x="125" y="204" width="150" height="16" rx="2" fill="#E8ECE9" />
            <path d="M172 204 L185 88 L215 88 L228 204 Z" fill="#002B11" />
            <rect x="188" y="122" width="24" height="32" rx="2" fill="#D97706" fillOpacity="0.85" />
            {/* Peace rays */}
            <circle cx="200" cy="62" r="14" fill="#34E0A1" fillOpacity="0.65" />
            <rect x="0" y="236" width="400" height="64" fill="#00AA6C" fillOpacity="0.3" />
          </svg>
        </div>
      );

    case 'lake-bangweulu':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#FDE7C3] via-[#F9D59E] to-[#3B8472] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            {/* Sun meeting water */}
            <circle cx="200" cy="158" r="46" fill="#F59E0B" fillOpacity="0.65" />
            {/* Water horizon */}
            <rect x="0" y="160" width="400" height="140" fill="#0E5A4C" fillOpacity="0.88" />
            {/* Papyrus reeds */}
            <path d="M24 300 L38 145 M44 300 L56 155 M356 300 L342 150 M374 300 L364 162" stroke="#002B11" strokeWidth="4" strokeLinecap="round" />
            {/* Mokoro dugout canoe */}
            <path d="M120 218 Q200 242 288 214 Q238 228 120 218 Z" fill="#001D0C" />
            <line x1="168" y1="224" x2="184" y2="174" stroke="#001D0C" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="185" cy="168" r="6" fill="#001D0C" />
            {/* Reflection */}
            <line x1="150" y1="176" x2="250" y2="176" stroke="#FDE7C3" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'chilenje-house':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#E7F0EB] via-[#F2F6F3] to-[#DCE8E0] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            <circle cx="320" cy="64" r="28" fill="#34E0A1" fillOpacity="0.28" />
            {/* Heritage cottage #394 */}
            <path d="M68 134 L200 78 L332 134 Z" fill="#00AA6C" />
            <rect x="86" y="134" width="228" height="92" fill="#FFFFFF" stroke="#002B11" strokeOpacity="0.16" strokeWidth="2" />
            {/* Veranda pillars & windows */}
            <rect x="112" y="156" width="44" height="34" rx="2" fill="#D5EAE0" />
            <rect x="244" y="156" width="44" height="34" rx="2" fill="#D5EAE0" />
            <rect x="182" y="152" width="36" height="74" fill="#002B11" />
            <rect x="0" y="226" width="400" height="74" fill="#00AA6C" fillOpacity="0.22" />
          </svg>
        </div>
      );

    case 'chaminuka-reserve':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#F5E7CE] via-[#E8D7B4] to-[#C2D8C8] relative overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            <circle cx="290" cy="70" r="36" fill="#F59E0B" fillOpacity="0.32" />
            {/* Acacia trees */}
            <ellipse cx="110" cy="135" rx="76" ry="20" fill="#002B11" fillOpacity="0.72" />
            <path d="M110 150 L110 218" stroke="#002B11" strokeWidth="6" />
            {/* Lake & savanna grass */}
            <path d="M0 218 Q200 198 400 218 L400 300 L0 300 Z" fill="#00AA6C" fillOpacity="0.4" />
            <rect x="180" y="230" width="220" height="45" rx="22" fill="#0E5A4C" fillOpacity="0.55" />
          </svg>
        </div>
      );

    case 'ndola-city':
    case 'kitwe-city':
    case 'kabwe-city':
    case 'solwezi-city':
    default: {
      const palette =
        key === 'ndola-city'
          ? { top: '#DCECE4', mid: '#ECF4EE', accent: '#00AA6C' }
          : key === 'kitwe-city'
            ? { top: '#D8E7EC', mid: '#EAF2F4', accent: '#0D735D' }
            : key === 'kabwe-city'
              ? { top: '#EDE7D8', mid: '#F5F0E4', accent: '#B45309' }
              : { top: '#DCEBE2', mid: '#E9F3EC', accent: '#15803D' };

      return (
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${palette.top} 0%, ${palette.mid} 100%)`,
          }}
        >
          <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
            <circle cx="315" cy="65" r="32" fill={palette.accent} fillOpacity="0.2" />
            {/* Hills & Skyline silhouette */}
            <path
              d="M0 195 Q110 140 220 178 T400 162 L400 300 L0 300 Z"
              fill={palette.accent}
              fillOpacity="0.25"
            />
            <rect x="65" y="138" width="48" height="92" rx="4" fill="#002B11" fillOpacity="0.82" />
            <rect x="122" y="112" width="60" height="118" rx="4" fill="#002B11" />
            <rect x="192" y="148" width="54" height="82" rx="4" fill={palette.accent} fillOpacity="0.85" />
            <rect x="256" y="126" width="64" height="104" rx="4" fill="#002B11" fillOpacity="0.72" />
            {/* Foreground greenery */}
            <path d="M0 230 Q200 206 400 230 L400 300 L0 300 Z" fill="#002B11" fillOpacity="0.88" />
          </svg>
        </div>
      );
    }
  }
};

export const DiscoveryArtwork: React.FC<DiscoveryArtworkProps> = ({
  title,
  imageUrl,
  artworkKey,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#E9EFEA] ${aspectClass} ${className}`}
    >
      {imageUrl && !imgFailed ? (
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      ) : artworkKey ? (
        renderLandmarkArtwork(artworkKey, title)
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EDF5F0] to-[#DCE9E1] p-6 text-center">
          <Compass className="w-8 h-8 text-[#00AA6C]" />
          <span className="mt-2 text-xs font-semibold text-[#002B11]/75">{title}</span>
        </div>
      )}
    </div>
  );
};
