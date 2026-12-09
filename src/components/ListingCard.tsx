import React from 'react';
import {
  ArrowRight,
  Building2,
  Car,
  Check,
  Clock,
  MapPin,
  Plus,
  Star,
  Utensils,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Listing } from '../types/booking';
import { BubbleRating } from './BubbleRating';
import { ListingArtwork } from './ListingArtwork';

interface ListingCardProps {
  listing: Listing;
  isInTrip: boolean;
  onOpenDetail: (listing: Listing) => void;
  onQuickAdd: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  isInTrip,
  onOpenDetail,
  onQuickAdd,
}) => {
  const categorySpecificLine = () => {
    switch (listing.category) {
      case 'accommodation':
        if (listing.benefits && listing.benefits.length > 0) {
          return listing.benefits.join(' · ');
        }
        if (listing.isIndicativeRate) {
          return `${listing.subcategory} · Indicative nightly rate`;
        }
        return `${listing.subcategory} · ${listing.roomOptions?.length || 1} room/pitch options`;
      case 'transport':
        return `${listing.routeSummary || listing.subcategory} · ${listing.passengerCapacity} pax`;
      case 'restaurants':
        return `${listing.cuisine || listing.subcategory} · ${listing.timeSlots?.length || 3} seatings`;
      case 'events':
        return `${listing.venueCapacity || 'Custom event setup'} · ${listing.duration || 'Full day'}`;
      default:
        return listing.duration || listing.subcategory;
    }
  };

  return (
    <article className="group bg-white rounded-[12px] border border-black/[0.09] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image / Bespoke Artwork Area */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenDetail(listing)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(listing);
          }
        }}
        className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00AA6C]"
        aria-label={`View details for ${listing.title}`}
      >
        <ListingArtwork listing={listing} aspectClass="aspect-[4/3]" />
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex items-center flex-wrap gap-1.5 text-xs font-medium text-[#002B11]/60 mb-1.5">
            <span className="text-[#00AA6C] font-semibold">
              {CATEGORY_LABELS[listing.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 shrink-0" />
              {listing.city}
            </span>
            {typeof listing.bestValueRank === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#002B11] tabular-nums">
                  #{listing.bestValueRank} Best Value
                </span>
              </>
            )}
            {typeof listing.officialStarRating === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-0.5 text-[#002B11] tabular-nums">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />
                  {listing.officialStarRating}-Star
                </span>
              </>
            )}
            {listing.freeCancellation && (
              <>
                <span aria-hidden="true">·</span>
                <span>Free cancellation</span>
              </>
            )}
          </div>

          {/* Title */}
          <h3
            onClick={() => onOpenDetail(listing)}
            className="text-[17px] font-display font-bold text-[#002B11] leading-snug cursor-pointer group-hover:text-[#00AA6C] transition-colors line-clamp-2"
          >
            {listing.title}
          </h3>

          {/* Bubble Rating */}
          <div className="mt-2">
            <BubbleRating
              rating={listing.rating}
              reviewCount={listing.reviewCount}
              size="sm"
            />
          </div>

          {/* Subtitle / Category Spec */}
          <p className="mt-2.5 text-[13px] text-[#002B11]/70 line-clamp-2 leading-relaxed">
            {listing.subtitle}
          </p>

          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#002B11]/60">
            {listing.category === 'transport' ? (
              <Car className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            ) : listing.category === 'restaurants' ? (
              <Utensils className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            ) : listing.category === 'events' ? (
              <Building2 className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            )}
            <span className="truncate">{categorySpecificLine()}</span>
          </div>
        </div>

        {/* Footer: Transparent Pricing + Add to Trip CTA */}
        <div className="pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-medium text-[#002B11]/55">
              {listing.category === 'transport' && !listing.isCarHire
                ? 'From (one-way)'
                : 'From'}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-display font-extrabold text-[#002B11] tabular-nums">
                ${listing.basePrice}
              </span>
              <span className="text-xs text-[#002B11]/60">
                / {listing.priceUnitLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDetail(listing)}
              className="px-3 py-2 rounded-full text-xs font-semibold text-[#002B11] hover:bg-[#F2F2F2] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onQuickAdd(listing)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] focus-visible:ring-offset-1 ${
                isInTrip
                  ? 'bg-[#002B11] text-[#34E0A1] hover:bg-[#003D18]'
                  : 'bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white'
              }`}
            >
              {isInTrip ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Add Again</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Trip</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
