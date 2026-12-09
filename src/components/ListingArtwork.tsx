import React, { useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Briefcase,
  Building2,
  Car,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Plane,
  Sparkles,
  Users,
  Utensils,
  ArrowRight,
} from 'lucide-react';
import { ArtworkVariant, BookingCategory, Listing } from '../types/booking';
import { IllustrativePropertyVisual } from './IllustrativePropertyVisual';

interface ListingArtworkProps {
  listing: Listing;
  className?: string;
  aspectClass?: string;
}

const CategoryFallbackIcon: Record<BookingCategory, React.ReactNode> = {
  accommodation: <BedDouble className="w-8 h-8 text-[#00AA6C]" />,
  transport: <Car className="w-8 h-8 text-[#00AA6C]" />,
  'tours-safaris': <Compass className="w-8 h-8 text-[#00AA6C]" />,
  restaurants: <Utensils className="w-8 h-8 text-[#00AA6C]" />,
  adventure: <Mountain className="w-8 h-8 text-[#00AA6C]" />,
  wildlife: <Binoculars className="w-8 h-8 text-[#00AA6C]" />,
  attractions: <MapPin className="w-8 h-8 text-[#00AA6C]" />,
  culture: <Landmark className="w-8 h-8 text-[#00AA6C]" />,
  events: <Building2 className="w-8 h-8 text-[#00AA6C]" />,
  wellness: <Sparkles className="w-8 h-8 text-[#00AA6C]" />,
};

const renderCustomArtwork = (variant: ArtworkVariant, listing: Listing) => {
  switch (variant) {
    case 'transfer-lun':
    case 'transfer-mfu':
    case 'car-hire-4x4': {
      const isCarHire = variant === 'car-hire-4x4';
      const bgTint = isCarHire
        ? 'from-[#F1F6F3] to-[#E0EDE6]'
        : 'from-[#F2F4F3] to-[#E4EAE6]';

      return (
        <div
          className={`w-full h-full bg-gradient-to-br ${bgTint} p-5 flex flex-col justify-between relative overflow-hidden`}
        >
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
            viewBox="0 0 400 300"
            fill="none"
          >
            <path
              d="M-20 220 C80 180, 140 250, 240 160 C320 90, 380 120, 440 60"
              stroke="#002B11"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <circle cx="340" cy="70" r="90" stroke="#002B11" strokeWidth="1" />
          </svg>

          <div className="relative z-10 flex items-center justify-between text-xs font-medium text-[#002B11]/70">
            <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider">
              {isCarHire ? (
                <Car className="w-3.5 h-3.5 text-[#00AA6C]" />
              ) : (
                <Plane className="w-3.5 h-3.5 text-[#00AA6C]" />
              )}
              {isCarHire ? 'Self-Drive 4x4 Hire' : 'Verified Airport Transfer'}
            </span>
            <span className="font-mono text-[11px] text-[#002B11]/60 tabular-nums">
              {listing.city}
            </span>
          </div>

          <div className="relative z-10 my-auto py-3">
            {isCarHire ? (
              <div className="flex items-center justify-between gap-4 bg-white/80 rounded-xl p-3.5 border border-black/[0.06]">
                <div>
                  <div className="text-lg font-display font-extrabold text-[#002B11]">
                    Hilux / Prado 4x4
                  </div>
                  <div className="text-[11px] text-[#002B11]/65 font-medium mt-0.5">
                    Unlimited km · Full Insurance
                  </div>
                </div>
                <div className="text-right font-mono text-xs font-bold text-[#00AA6C] tabular-nums">
                  LUN · LVI
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-2xl font-display font-extrabold tracking-tight tabular-nums text-[#002B11]">
                    {listing.airportCode || 'LUN'}
                  </div>
                  <div className="text-[11px] text-[#002B11]/65 font-medium">
                    Arrivals Terminal
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-1.5 px-2">
                  <span className="w-2 h-2 rounded-full bg-[#00AA6C] shrink-0" />
                  <div className="h-[2px] flex-1 bg-gradient-to-r from-[#00AA6C] to-[#002B11]/30 relative">
                    <ArrowRight className="w-3.5 h-3.5 text-[#002B11] absolute -right-1 -top-[6px]" />
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-base font-display font-bold text-[#002B11] leading-tight">
                    {listing.destinationShort || listing.city}
                  </div>
                  <div className="text-[11px] text-[#002B11]/65 font-medium">
                    Hotel Doorstep
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative z-10 pt-3 border-t border-[#002B11]/10 flex items-center justify-between text-xs text-[#002B11]/80">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
              Up to {listing.passengerCapacity} passengers
            </span>
            <span className="inline-flex items-center gap-1.5 truncate max-w-[55%]">
              <Briefcase className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
              <span className="truncate">{listing.luggageCapacity}</span>
            </span>
          </div>
        </div>
      );
    }

    case 'hotel-lusaka':
    case 'guesthouse-lusaka': {
      const isGuestHouse = variant === 'guesthouse-lusaka';
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F2F5F3] via-[#E9EFEA] to-[#DCE6DF] relative overflow-hidden flex items-end p-5">
          <svg
            viewBox="0 0 400 280"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <circle cx="320" cy="68" r="34" fill="#34E0A1" fillOpacity="0.22" />
            <rect x="44" y="92" width="312" height="132" rx="4" fill="#FFFFFF" />
            <rect x="44" y="92" width="312" height="14" fill="#002B11" />
            <rect x="68" y="122" width="76" height="86" rx="2" fill="#E8F3EE" />
            <rect x="162" y="122" width="76" height="86" rx="2" fill="#E8F3EE" />
            <rect
              x="256"
              y="122"
              width="76"
              height="86"
              rx="2"
              fill={isGuestHouse ? '#D97706' : '#00AA6C'}
              fillOpacity="0.18"
            />
            <rect x="28" y="232" width="344" height="32" rx="4" fill="#00AA6C" fillOpacity="0.24" />
          </svg>
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-medium text-[#002B11]">
            <span className="bg-white/90 px-2.5 py-1 rounded-md shadow-xs">
              {listing.neighborhood}
            </span>
            <span className="bg-white/90 px-2.5 py-1 rounded-md shadow-xs font-mono tabular-nums">
              {listing.subcategory}
            </span>
          </div>
        </div>
      );
    }

    case 'tour-kafue-package':
    case 'hiking-batoka':
    case 'devils-pool-falls':
    case 'lusaka-park':
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#EBF5F0] via-[#DCEEE4] to-[#CBE4D6] relative overflow-hidden flex items-end p-5">
          <svg
            viewBox="0 0 400 280"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <circle cx="310" cy="64" r="32" fill="#34E0A1" fillOpacity="0.3" />
            <path d="M0 215 L95 120 L175 185 L265 95 L400 200 L400 280 L0 280 Z" fill="#002B11" fillOpacity="0.84" />
            <path d="M0 232 Q120 205 240 232 T400 225 L400 280 L0 280 Z" fill="#00AA6C" fillOpacity="0.45" />
          </svg>
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-medium text-[#002B11]">
            <span className="bg-white/95 px-2.5 py-1 rounded-md shadow-xs">
              {listing.neighborhood}
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded-md shadow-xs tabular-nums">
              {listing.duration?.split('·')[0].trim()}
            </span>
          </div>
        </div>
      );

    case 'walking-safari':
    case 'safari-luangwa':
    case 'stargazing-retreat':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#1F3A2B] via-[#0B2818] to-[#001D0C] relative overflow-hidden flex items-end p-5 text-white">
          <svg
            viewBox="0 0 400 280"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <circle cx="88" cy="56" r="2" fill="#34E0A1" opacity="0.85" />
            <circle cx="148" cy="42" r="1.5" fill="#FFFFFF" opacity="0.7" />
            <circle cx="240" cy="64" r="2" fill="#FFFFFF" opacity="0.65" />
            <circle cx="315" cy="48" r="1.8" fill="#34E0A1" opacity="0.85" />
            <circle cx="290" cy="128" r="46" fill="#F59E0B" fillOpacity="0.22" />
            <ellipse cx="145" cy="148" rx="92" ry="18" fill="#000000" fillOpacity="0.45" />
            <path
              d="M145 160 L145 235 M145 185 L112 162 M145 182 L180 162"
              stroke="#000000"
              strokeOpacity="0.55"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M0 232 Q180 212 400 230 L400 280 L0 280 Z" fill="#00AA6C" fillOpacity="0.24" />
          </svg>
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-medium">
            <span className="text-[#34E0A1] font-mono uppercase tracking-wider">
              {listing.subcategory}
            </span>
            <span className="text-white/80 tabular-nums">{listing.city}</span>
          </div>
        </div>
      );

    case 'boma-livingstone':
      return (
        <div className="w-full h-full bg-gradient-to-b from-[#2A1F17] via-[#1C140E] to-[#120D09] relative overflow-hidden flex items-end p-5 text-white">
          <svg
            viewBox="0 0 400 280"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <circle cx="200" cy="210" r="88" fill="#F59E0B" fillOpacity="0.22" />
            <circle cx="200" cy="210" r="44" fill="#FBBF24" fillOpacity="0.35" />
            <line x1="95" y1="0" x2="95" y2="72" stroke="#FBBF24" strokeOpacity="0.4" strokeWidth="2" />
            <ellipse cx="95" cy="84" rx="14" ry="18" fill="#F59E0B" fillOpacity="0.85" />
            <line x1="200" y1="0" x2="200" y2="56" stroke="#FBBF24" strokeOpacity="0.4" strokeWidth="2" />
            <ellipse cx="200" cy="70" rx="16" ry="20" fill="#FBBF24" fillOpacity="0.9" />
            <line x1="305" y1="0" x2="305" y2="78" stroke="#FBBF24" strokeOpacity="0.4" strokeWidth="2" />
            <ellipse cx="305" cy="90" rx="14" ry="18" fill="#F59E0B" fillOpacity="0.85" />
          </svg>
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-medium">
            <span className="text-amber-300 font-mono uppercase tracking-wider">
              Starlit Open-Hearth Boma
            </span>
            <span className="text-white/80">Livingstone</span>
          </div>
        </div>
      );

    case 'museum-livingstone':
    case 'conference-mulungushi':
    case 'cafe-lusaka':
    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F6F4EE] via-[#ECE7DA] to-[#E1DAC8] relative overflow-hidden flex items-end p-5">
          <svg
            viewBox="0 0 400 280"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <rect x="64" y="72" width="272" height="148" rx="8" fill="#FFFFFF" stroke="#002B11" strokeOpacity="0.12" strokeWidth="2" />
            <rect x="92" y="102" width="52" height="88" rx="26" fill="#002B11" fillOpacity="0.84" />
            <rect x="174" y="88" width="52" height="102" rx="26" fill="#00AA6C" fillOpacity="0.84" />
            <rect x="256" y="108" width="52" height="82" rx="26" fill="#D97706" fillOpacity="0.72" />
          </svg>
          <div className="relative z-10 flex items-center justify-between w-full text-xs font-medium text-[#002B11]">
            <span className="bg-white/95 px-2.5 py-1 rounded-md shadow-xs">
              {listing.neighborhood}
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded-md shadow-xs">
              {listing.subcategory}
            </span>
          </div>
        </div>
      );
  }
};

export const ListingArtwork: React.FC<ListingArtworkProps> = ({
  listing,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F2F2F2] ${aspectClass} ${className}`}
    >
      {listing.imageUrl && !imageError ? (
        <img
          src={listing.imageUrl}
          alt={`${listing.title} in ${listing.city}, Zambia`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : listing.artworkVariant ? (
        renderCustomArtwork(listing.artworkVariant, listing)
      ) : listing.category === 'accommodation' ? (
        <IllustrativePropertyVisual
          name={listing.title}
          city={listing.city}
          subtypeLabel={listing.subcategory}
          starClass={listing.officialStarRating ?? null}
          seed={listing.id}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F2F2] to-[#E5ECE8] p-6 text-center">
          {CategoryFallbackIcon[listing.category]}
          <span className="mt-2 text-xs font-semibold text-[#002B11]/70">
            {listing.city} · {listing.title}
          </span>
        </div>
      )}
    </div>
  );
};
